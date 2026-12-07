import { DemoError, waitForServer } from './demo-api';

/**
 * Waits for the demo server, showing the DemoWaking overlay inside root while
 * it wakes. Returns false (with the reason in status) if it never answers.
 */
export async function whenAwake(root: HTMLElement, status: HTMLElement): Promise<boolean> {
  const overlay = root.querySelector<HTMLElement>('[data-waking]')!;
  const elapsed = root.querySelector<HTMLElement>('[data-elapsed]')!;
  try {
    await waitForServer((seconds) => {
      overlay.hidden = false;
      elapsed.textContent = String(seconds);
      status.textContent = 'The demo server sleeps when nobody is using it.';
    });
    return true;
  } catch (err) {
    status.textContent = err instanceof DemoError ? err.message : 'Something went wrong.';
    status.classList.add('error');
    return false;
  } finally {
    overlay.hidden = true;
  }
}
