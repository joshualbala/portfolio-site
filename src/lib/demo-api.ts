// Talks to the private demo server. Only inputs and results cross this line;
// the project code never reaches the browser.

export const DEMO_API: string =
  import.meta.env.PUBLIC_DEMO_API ?? 'https://portfolio-demos-oygs.onrender.com';

// A sleeping free server usually wakes in about a minute; give it three. If it
// still hasn't answered, it is probably paused (the free plan's monthly
// allowance is used up) or restarting. The browser can't tell those apart
// from a slow wake: a paused server's error page carries no CORS headers, so
// it looks the same as no answer.
export const WAKE_LIMIT_MS = Number(import.meta.env.PUBLIC_DEMO_WAKE_LIMIT_MS ?? 180_000);

export class DemoError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/** Starts waking the server without waiting; every page calls this on load. */
export function nudgeServer(): void {
  fetch(`${DEMO_API}/api/health`, { cache: 'no-store' }).catch(() => {});
}

async function isAwake(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    const res = await fetch(`${DEMO_API}/api/health`, { cache: 'no-store', signal: controller.signal });
    clearTimeout(timer);
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Resolves once the server answers. Free hosting puts it to sleep after 15
 * quiet minutes, and waking takes about a minute; onWaiting is called with the
 * seconds waited so far while that happens.
 */
export async function waitForServer(onWaiting: (seconds: number) => void): Promise<void> {
  const started = Date.now();
  const tick = () => onWaiting(Math.floor((Date.now() - started) / 1000));
  let timer: ReturnType<typeof setInterval> | undefined;
  try {
    while (!(await isAwake())) {
      if (timer === undefined) {
        tick();
        timer = setInterval(tick, 1000);
      }
      if (Date.now() - started > WAKE_LIMIT_MS) {
        throw new DemoError('The live demo isn\'t available right now.', 0);
      }
      await new Promise((r) => setTimeout(r, 2000));
    }
  } finally {
    clearInterval(timer);
  }
}

export async function post<T>(path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${DEMO_API}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new DemoError('Could not reach the demo server. Check your connection and try again.', 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new DemoError(typeof data.error === 'string' ? data.error : 'Something went wrong.', res.status);
  }
  return data as T;
}
