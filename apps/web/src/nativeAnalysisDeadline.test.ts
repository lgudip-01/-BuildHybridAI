import 'fake-indexeddb/auto';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const native = vi.hoisted(() => ({ onDevice: vi.fn(), onDeviceStatus: vi.fn(), analyzeClause: vi.fn() }));
vi.mock('@capacitor/core', () => ({ registerPlugin: () => native, Capacitor: { getPlatform: () => 'ios' } }));

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

const clauses = [
  { id: 'c1', index: 0, text: 'Acme Corp pays Dana Reyes $12,500 within 30 days.' },
  { id: 'c2', index: 1, text: 'Either party may end this agreement with 14 days notice.' },
  { id: 'c3', index: 2, text: 'This agreement is governed by the laws of New Jersey.' },
];

function answer(request: { input: string }) {
  const { id } = JSON.parse(request.input);
  return { source: 'cloud', text: JSON.stringify({ clauseId: id, risk: 'low', explanation: 'States the stated obligation.', redline: '', questions: [] }) };
}

/** A real masked, reviewed and approved batch (patterns only: the model is unavailable while masking). */
async function setup() {
  const [{ NativeBridge }, { mask }, { approve }] = await Promise.all([
    import('./nativeBridge'), import('@clause-guard/privacy-engine/mask'), import('@clause-guard/privacy-engine/approval'),
  ]);
  native.onDeviceStatus.mockResolvedValueOnce({ status: 'unavailable' });
  const bridge = new NativeBridge();
  const result = await mask(crypto.randomUUID(), clauses, bridge);
  if (!result.ok) throw new Error('Expected a synthetic masked preview');
  return { bridge, batch: approve(result, { reviewed: true }) };
}

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  native.onDevice.mockReset();
  native.analyzeClause.mockReset();
  native.onDeviceStatus.mockReset().mockResolvedValue({ status: 'available' });
});
afterEach(() => vi.useRealTimers());

it('gives up on a never-answering first call after both native attempts plus slack, and skips the rest', async () => {
  const { bridge, batch } = await setup();
  native.analyzeClause.mockReturnValue(new Promise(() => {}));
  const settled = vi.fn();
  void bridge.analyze(batch).then(settled, settled);
  await vi.advanceTimersByTimeAsync(0);
  // Cloud first with on-device fallback: native may legitimately spend 2 x 60 s.
  expect(native.analyzeClause).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ pin: null, allowDeviceFallback: true, timeoutMs: 60_000 }));
  await vi.advanceTimersByTimeAsync(134_999);
  expect(settled).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(settled).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ code: 'analysis_unavailable' }));
  const error = settled.mock.calls[0]![0] as { failed: { clauseId: string; reason: string; detail: string }[] };
  expect(error.failed.map(f => [f.clauseId, f.reason])).toEqual([['c1', 'model_error'], ['c2', 'model_error'], ['c3', 'model_error']]);
  expect(error.failed[0]!.detail).toMatch(/did not answer in time/);
  expect(error.failed[1]!.detail).toMatch(/Skipped/);
  expect(native.analyzeClause).toHaveBeenCalledTimes(1);
});

it('keeps answered clauses and skips the rest when a pinned call stalls', async () => {
  const { bridge, batch } = await setup();
  native.analyzeClause.mockImplementationOnce(async (request: { input: string }) => answer(request)).mockReturnValue(new Promise(() => {}));
  const pending = bridge.analyze(batch);
  await vi.advanceTimersByTimeAsync(0);
  expect(native.analyzeClause).toHaveBeenLastCalledWith(expect.objectContaining({ pin: 'cloud' }));
  // One pinned attempt: 60 s plus slack.
  await vi.advanceTimersByTimeAsync(75_000);
  const outcome = await pending;
  expect(outcome.ranOn).toBe('cloud');
  expect(outcome.results.map(r => r.clauseId)).toEqual(['c1']);
  expect(outcome.failed.map(f => f.clauseId)).toEqual(['c2', 'c3']);
  expect(native.analyzeClause).toHaveBeenCalledTimes(2);
  expect(vi.getTimerCount()).toBe(0);
});

it('ignores a late reply and holds the on-device fence until an abandoned fallback-capable call settles', async () => {
  const { bridge, batch } = await setup();
  const late = deferred<{ text: string; source: string }>();
  native.analyzeClause.mockReturnValueOnce(late.promise);
  const settled = vi.fn();
  void bridge.analyze(batch).then(settled, settled);
  await vi.advanceTimersByTimeAsync(135_000);
  expect(settled).toHaveBeenCalledWith(expect.objectContaining({ code: 'analysis_unavailable' }));
  // The abandoned call may still be on the on-device model: masking must not start a read behind it.
  await expect(bridge.onDeviceStatus()).resolves.toBe('unavailable');
  await expect(bridge.onDevice('fictional text')).rejects.toMatchObject({ code: 'local_read_busy' });
  late.resolve(answer({ input: JSON.stringify({ id: 'c1' }) }));
  await vi.advanceTimersByTimeAsync(0);
  expect(settled).toHaveBeenCalledTimes(1);
  await expect(bridge.onDeviceStatus()).resolves.toBe('available');
  expect(native.onDevice).not.toHaveBeenCalled();
});

it('does not fence on-device reads after a cloud-pinned call times out', async () => {
  const { bridge, batch } = await setup();
  native.analyzeClause.mockImplementationOnce(async (request: { input: string }) => answer(request)).mockReturnValue(new Promise(() => {}));
  const pending = bridge.analyze(batch);
  await vi.advanceTimersByTimeAsync(75_000);
  await pending;
  await expect(bridge.onDeviceStatus()).resolves.toBe('available');
});

it('turns off the on-device fallback while a masking read is still stuck', async () => {
  const { bridge, batch } = await setup();
  native.onDevice.mockReturnValue(new Promise(() => {}));
  const read = bridge.onDevice('fictional text').catch(() => undefined);
  native.analyzeClause.mockImplementation(async (request: { input: string }) => answer(request));
  const outcome = await bridge.analyze(batch);
  expect(outcome.results).toHaveLength(3);
  for (const [request] of native.analyzeClause.mock.calls) expect(request.allowDeviceFallback).toBe(false);
  await vi.advanceTimersByTimeAsync(30_000);
  await read;
});

it('refuses a device-pinned call without a native request while a masking read is stuck', async () => {
  const { bridge, batch } = await setup();
  native.onDevice.mockReturnValue(new Promise(() => {}));
  // c1 answers on the device, so c2 and c3 are pinned to it. A masking read stalls meanwhile.
  native.analyzeClause.mockImplementationOnce(async (request: { input: string }) => {
    void bridge.onDevice('fictional text').catch(() => undefined);
    return { ...answer(request), source: 'device' };
  }).mockImplementation(async () => { throw new Error('must not be called'); });
  const outcome = await bridge.analyze(batch);
  expect(outcome.ranOn).toBe('device');
  expect(outcome.results.map(r => r.clauseId)).toEqual(['c1']);
  expect(outcome.failed.map(f => [f.clauseId, f.reason])).toEqual([['c2', 'model_error'], ['c3', 'model_error']]);
  expect(native.analyzeClause).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(30_000);
});

it('clears its timer on a normal answer or a native rejection', async () => {
  const { bridge, batch } = await setup();
  native.analyzeClause
    .mockImplementationOnce(async (request: { input: string }) => answer(request))
    .mockRejectedValueOnce(new Error('native failure'))
    .mockImplementationOnce(async (request: { input: string }) => answer(request));
  const outcome = await bridge.analyze(batch);
  expect(outcome.results.map(r => r.clauseId)).toEqual(['c1', 'c3']);
  expect(outcome.failed).toMatchObject([{ clauseId: 'c2', reason: 'model_error' }]);
  expect(vi.getTimerCount()).toBe(0);
});

it('keeps abandoned analysis fenced when a different masking read settles first', async () => {
  const { bridge, batch } = await setup();
  const analysis = deferred<ReturnType<typeof answer>>();
  const masking = deferred<{ text: string }>();
  native.analyzeClause.mockReturnValueOnce(analysis.promise);
  native.onDevice.mockReturnValueOnce(masking.promise);
  const settled = vi.fn();
  void bridge.analyze(batch).then(settled, settled);
  await vi.advanceTimersByTimeAsync(100_000);
  const read = bridge.onDevice('fictional text').catch(() => undefined);
  await vi.advanceTimersByTimeAsync(35_000);
  await read;
  expect(settled).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ code: 'analysis_unavailable' }));
  masking.resolve({ text: 'late local reply' });
  await vi.advanceTimersByTimeAsync(0);
  // Finishing one operation must not reveal the model while the abandoned analysis still runs.
  await expect(bridge.onDeviceStatus()).resolves.toBe('unavailable');
  await expect(bridge.onDevice('another fictional read')).rejects.toMatchObject({ code: 'local_read_busy' });
  expect(native.onDevice).toHaveBeenCalledTimes(1);
  analysis.resolve(answer({ input: JSON.stringify({ id: 'c1' }) }));
  await vi.advanceTimersByTimeAsync(0);
  await expect(bridge.onDeviceStatus()).resolves.toBe('available');
  expect(settled).toHaveBeenCalledTimes(1);
});

it('keeps every already-dispatched fallback analysis fenced until the last one settles', async () => {
  const { bridge, batch } = await setup();
  const { NativeBridge } = await import('./nativeBridge');
  const first = deferred<ReturnType<typeof answer>>(), second = deferred<ReturnType<typeof answer>>();
  native.analyzeClause.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  const settled = vi.fn();
  void bridge.analyze(batch).then(settled, settled);
  void new NativeBridge().analyze(batch).then(settled, settled);
  await vi.advanceTimersByTimeAsync(135_000);
  expect(settled).toHaveBeenCalledTimes(2);
  expect(native.analyzeClause).toHaveBeenCalledTimes(2);
  first.resolve(answer({ input: JSON.stringify({ id: 'c1' }) }));
  await vi.advanceTimersByTimeAsync(0);
  await expect(bridge.onDeviceStatus()).resolves.toBe('unavailable');
  await expect(bridge.onDevice('fictional text')).rejects.toMatchObject({ code: 'local_read_busy' });
  expect(native.onDevice).not.toHaveBeenCalled();
  second.reject(new Error('late native failure'));
  await vi.advanceTimersByTimeAsync(0);
  await expect(bridge.onDeviceStatus()).resolves.toBe('available');
  expect(settled).toHaveBeenCalledTimes(2);
});
