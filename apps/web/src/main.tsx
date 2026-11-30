import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import './styles.css';
import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initAI } from './firebase';
import { Capacitor } from '@capacitor/core';
import { purgeExpiredVaults, useExternalKey } from '@clause-guard/privacy-engine/vault';
import { NativeBridge, nativeVaultKey, scanContract } from './nativeBridge';
import { WebBridge } from './webBridge';
import { CloudChatBridge } from './cloudChat';
import { followThemeForSystemBars } from './nativeSystemBars';

function start(): ReactNode {
  try {
    // Phones reach Firebase through the native plugin, so the web SDK is only set up in browsers.
    const native = Capacitor.isNativePlatform();
    // The vault key lives in the phone's keystore: WebViews can't store a CryptoKey in IndexedDB.
    if (native) useExternalKey(nativeVaultKey);
    // Vaults from earlier visits can't be read again, so their real values are deleted once they expire.
    void purgeExpiredVaults().catch(() => undefined);
    if (native) followThemeForSystemBars();
    const ai = native ? undefined : initAI();
    const bridge = ai ? new WebBridge(ai) : new NativeBridge();
    const chatBridge = ai ? new CloudChatBridge(ai) : undefined;
    // Camera scanning reads text with the phone's own recognizer, so only the native apps offer it.
    return <App bridge={bridge} chatBridge={chatBridge} scan={native ? scanContract : undefined} />;
  } catch (error) {
    return (
      <main className="setup-error">
        <h1>Firebase isn't configured</h1>
        <p>{error instanceof Error ? error.message : String(error)}</p>
      </main>
    );
  }
}

createRoot(document.getElementById('root')!).render(<StrictMode>{start()}</StrictMode>);
