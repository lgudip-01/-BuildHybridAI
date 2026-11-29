// @vitest-environment happy-dom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { ChatPanel } from './ReviewChat';
import type { ChatConversation } from './chatFlow';

async function withCitations(check: (host: HTMLDivElement) => void) {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const snapshot = { phase: 'editing' as const, question: '', messages: [{
    question: 'When is payment due?', answer: 'Within 30 days.',
    status: 'answered' as const, citations: ['c2'], ranOn: 'cloud' as const,
  }] };
  // Display-only answer fixture: no engine authority, transport or provider calls.
  const conversation = { getSnapshot: () => snapshot, subscribe: () => () => {} } as unknown as ChatConversation;
  const host = document.createElement('div'); document.body.append(host);
  const root = createRoot(host);
  try {
    await act(() => root.render(<>
      <ChatPanel conversation={conversation} citationPrefix="chat-source-" />
      <details id="chat-source-c1"><summary>Clause c1</summary><p>Another source.</p></details>
      <details id="chat-source-c2" tabIndex={-1}><summary>Clause c2</summary><p>Pay [AMOUNT_1] within 30 days.</p></details>
    </>));
    check(host);
  } finally { await act(() => root.unmount()); host.remove(); vi.unstubAllGlobals(); }
}

it('opens the cited collapsed source while retaining native fragment navigation', async () => {
  await withCitations(host => {
    const link = host.querySelector<HTMLAnchorElement>('a')!;
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    expect(link.getAttribute('href')).toBe('#chat-source-c2');
    link.dispatchEvent(click);
    expect(host.querySelector<HTMLDetailsElement>('#chat-source-c2')!.open).toBe(true);
    expect(host.querySelector<HTMLDetailsElement>('#chat-source-c1')!.open).toBe(false);
    expect(click.defaultPrevented).toBe(false);
  });
});

it.each(['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const)('preserves modified navigation without expanding the current page: %s', async modifier => {
  await withCitations(host => {
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, [modifier]: true });
    host.querySelector<HTMLAnchorElement>('a')!.dispatchEvent(click);
    expect(host.querySelector<HTMLDetailsElement>('#chat-source-c2')!.open).toBe(false);
    expect(click.defaultPrevented).toBe(false);
  });
});
