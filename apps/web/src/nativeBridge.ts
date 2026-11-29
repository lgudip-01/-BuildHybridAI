import { assertApproved } from './approvalGuard';
import { Capacitor, registerPlugin } from '@capacitor/core';
import type { AiBridge, AnalyzeResult, ApprovedBatch, OnDeviceStatus } from '@clause-guard/core/types';
import { AnalysisTimeout, analyzeApprovedNative, type AnalysisPlugin, type ClauseResponse } from './nativeAnalyzer';
import { ScanError, scannedText, type ScanPage } from './scanText';

/** Native plugin implemented in Kotlin (Android) and Swift (iOS): apps/mobile/plugins/clause-guard-ai. */
interface ClauseGuardAIPlugin extends AnalysisPlugin {
  onDeviceStatus(): Promise<{ status: OnDeviceStatus }>;
  /** Starts the model download if needed. Resolves when it is available. Progress arrives as 'downloadProgress' events. */
  downloadModel(): Promise<void>;
  /** The only call that carries raw contract text. Runs ONLY_ON_DEVICE. */
  onDevice(options: { prompt: string; schema?: object }): Promise<{ text: string }>;
  // analyzeClause(request): one masked clause through Firebase AI Logic (cloud first, then on-device). See AnalysisPlugin.
  /** The vault's AES key as base64 (32 bytes). Created on first use and kept in the iOS Keychain or Android Keystore. */
  vaultKey(): Promise<{ key: string }>;
  /**
   * Opens the system document scanner and reads each page's text on the phone. Returns text and line boxes only:
   * page images stay in native memory or the app's cache and are deleted before this resolves or rejects.
   * Rejects with code CANCELED, UNAVAILABLE, PERMISSION_DENIED or SCAN_FAILED.
   */
  scanDocument(): Promise<{ pages: ScanPage[] }>;
  addListener(event: 'downloadProgress', cb: (e: { fraction: number }) => void): Promise<{ remove(): Promise<void> }>;
}

const Native = registerPlugin<ClauseGuardAIPlugin>('ClauseGuardAI');

const LOCAL_READ_DEADLINE_MS = 30_000;
// Slack on top of the native per-attempt timeouts before the caller gives up on an analysis call.
const ANALYSIS_DEADLINE_GRACE_MS = 15_000;
// The plugin is shared across bridge instances. Keep the fence until the native
// request actually settles: a caller timeout does not cancel Apple/Nano work.
// An abandoned analysis call that may be on the on-device model holds it too.
let pendingLocalRead: Promise<unknown> | undefined;

class LocalReadUnavailable extends Error {
  constructor(readonly code: 'local_read_timeout' | 'local_read_busy') {
    super(code === 'local_read_timeout'
      ? 'The on-device model did not finish in time.'
      : 'The on-device model is still finishing an earlier read.');
    this.name = 'LocalReadUnavailable';
  }
}

/** The vault key from the device keystore, for `useExternalKey` in the privacy engine. */
export async function nativeVaultKey(): Promise<Uint8Array> {
  const { key } = await Native.vaultKey();
  return Uint8Array.from(atob(key), (c) => c.charCodeAt(0));
}

/**
 * Scans a paper contract with the phone's camera. Resolves with its text, or null when the user cancels.
 * Fixed messages only: native errors never carry recognized text.
 */
export async function scanContract(): Promise<string | null> {
  let pages: ScanPage[];
  try {
    ({ pages } = await Native.scanDocument());
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error ? error.code : undefined;
    if (code === 'CANCELED') return null;
    if (code === 'UNAVAILABLE') {
      throw new ScanError('unavailable', Capacitor.getPlatform() === 'ios'
        ? "This device can't run the document scanner. It needs a camera."
        : "Scanning needs Google Play services, which this phone doesn't have or couldn't start.");
    }
    if (code === 'PERMISSION_DENIED') {
      throw new ScanError('permission', 'Camera access is off for Clause Guard. Turn it on in Settings to scan a contract.');
    }
    throw new ScanError('failed', "The scan couldn't be read. Try again.");
  }
  return scannedText(Array.isArray(pages) ? pages : []);
}

/**
 * The plugin's analyzeClause with a caller deadline. Native tries each allowed source with its own `timeoutMs`
 * (cloud, then on-device), so the caller waits for every attempt plus slack, and no longer.
 */
const boundedAnalysis: AnalysisPlugin = {
  analyzeClause(request) {
    if (pendingLocalRead) {
      // A stuck on-device call still holds the model. Never queue analysis behind it.
      if (request.pin === 'device') return Promise.reject(new LocalReadUnavailable('local_read_busy'));
      request = { ...request, allowDeviceFallback: false };
    }
    const fallback = request.pin === null && request.allowDeviceFallback;
    const mayUseDevice = request.pin === 'device' || fallback;
    let call: Promise<ClauseResponse>;
    try {
      call = Native.analyzeClause(request);
    } catch (error) {
      return Promise.reject(error);
    }
    return new Promise<ClauseResponse>((resolve, reject) => {
      const timer = setTimeout(() => {
        // The abandoned call may still be on the on-device model: fence local reads until it settles.
        if (mayUseDevice) {
          // Another read or abandoned analysis may already own the fence.
          // Keep both: settling the earlier operation must not expose a model
          // still occupied by this abandoned call. Rejections release it too.
          const outstanding = pendingLocalRead ? [pendingLocalRead, call] : [call];
          const fence = Promise.allSettled(outstanding).then(() => undefined);
          pendingLocalRead = fence;
          void fence.then(() => { if (pendingLocalRead === fence) pendingLocalRead = undefined; });
        }
        reject(new AnalysisTimeout());
      }, (fallback ? 2 : 1) * request.timeoutMs + ANALYSIS_DEADLINE_GRACE_MS);
      call.then(reply => { clearTimeout(timer); resolve(reply); }, error => { clearTimeout(timer); reject(error); });
    });
  },
};

/** AiBridge for the Android and iOS apps. Same contract as WebBridge, backed by the native plugin. */
export class NativeBridge implements AiBridge {
  async onDeviceStatus(): Promise<OnDeviceStatus> {
    if (pendingLocalRead) return 'unavailable';
    const { status } = await Native.onDeviceStatus();
    return pendingLocalRead ? 'unavailable' : status;
  }

  async downloadModel(onProgress: (fraction: number) => void): Promise<void> {
    const sub = await Native.addListener('downloadProgress', (e) => onProgress(e.fraction));
    try {
      await Native.downloadModel();
    } finally {
      await sub.remove();
    }
  }

  async onDevice(prompt: string, schema?: object): Promise<string> {
    if (pendingLocalRead) throw new LocalReadUnavailable('local_read_busy');
    const request = Native.onDevice({ prompt, schema });
    pendingLocalRead = request;
    return new Promise<string>((resolve, reject) => {
      const timer = setTimeout(() => reject(new LocalReadUnavailable('local_read_timeout')), LOCAL_READ_DEADLINE_MS);
      const finished = () => {
        clearTimeout(timer);
        if (pendingLocalRead === request) pendingLocalRead = undefined;
      };
      request.then(reply => {
        finished();
        if (typeof reply?.text !== 'string') reject(new Error('The on-device model returned an invalid reply.'));
        else resolve(reply.text);
      }, error => {
        finished();
        reject(error);
      });
    });
  }

  /** PREFER_IN_CLOUD in effect: cloud first, then on-device when allowed. Approval is checked around every native call. */
  analyze(batch: ApprovedBatch): Promise<AnalyzeResult> {
    return analyzeApprovedNative(boundedAnalysis, batch);
  }
}
