import { WAKE_LIMIT_MS, waitForServer } from './demo-api';

// "Still waking up" after 75 seconds of the 3-minute limit.
const SLOW_AFTER_SECONDS = Math.round((WAKE_LIMIT_MS / 1000) * (75 / 180));

/**
 * Waits for the demo server, then calls start(). While it wakes, the
 * DemoWaking overlay inside root shows a timer. If it never answers within
 * WAKE_LIMIT_MS, the overlay says the demo isn't available and offers Try
 * again; nothing more is sent until the visitor presses it.
 */
export function startWhenAwake(root: HTMLElement, status: HTMLElement, start: () => Promise<void> | void): void {
  const overlay = root.querySelector<HTMLElement>('[data-waking]')!;
  const progress = root.querySelector<HTMLElement>('[data-waking-progress]')!;
  const title = root.querySelector<HTMLElement>('[data-waking-title]')!;
  const elapsed = root.querySelector<HTMLElement>('[data-elapsed]')!;
  const unavailable = root.querySelector<HTMLElement>('[data-waking-unavailable]')!;
  const retry = root.querySelector<HTMLButtonElement>('[data-waking-retry]')!;

  async function attempt() {
    status.classList.remove('error');
    progress.hidden = false;
    unavailable.hidden = true;
    title.textContent = 'Waking up the demo server, up to a minute';
    try {
      await waitForServer((seconds) => {
        overlay.hidden = false;
        elapsed.textContent = String(seconds);
        if (seconds >= SLOW_AFTER_SECONDS) {
          title.textContent = 'Still waking up. This can take a couple of minutes';
          status.textContent = `Free servers are sometimes slow to start; it gives up after ${Math.round(WAKE_LIMIT_MS / 60_000)} minutes.`;
        } else {
          status.textContent = 'The demo server sleeps when nobody is using it.';
        }
      });
    } catch {
      overlay.hidden = false;
      progress.hidden = true;
      unavailable.hidden = false;
      status.textContent = '';
      retry.focus();
      return;
    }
    overlay.hidden = true;
    await start();
  }

  retry.addEventListener('click', attempt);
  attempt();
}
