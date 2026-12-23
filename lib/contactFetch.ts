/**
 * `fetch` for the contact form. /api/contact takes a message only together with a form token that is a few seconds old,
 * so this collects one when the visitor starts on the form and sends it along.
 */
const TOKEN_READY_MS = 3_200;

let token: Promise<{ value?: string; readyAt: number }> | null = null;

async function loadToken() {
  const response = await fetch("/api/contact", { cache: "no-store", signal: AbortSignal.timeout(10_000) });
  const value: string | undefined = response.ok ? (await response.json()).token : undefined;
  return { value, readyAt: value ? performance.now() + TOKEN_READY_MS : 0 };
}

/** Collects the token ahead of time, so nobody has to wait for it when they press send. */
export function prepareToken() {
  if (token) return;
  const loading = loadToken();
  token = loading;
  loading.catch(() => {
    if (token === loading) token = null;
  });
}

async function send(url: string, init: RequestInit & { body: string }) {
  const current = token ?? loadToken();
  token = null;
  const { value, readyAt } = await current;
  const wait = readyAt - performance.now();
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
  const website = document.querySelector<HTMLInputElement>('input[name="website"]')?.value;
  return fetch(url, { ...init, body: JSON.stringify({ ...JSON.parse(init.body), token: value, website }) });
}

export async function contactFetch(url: string, init: RequestInit & { body: string }) {
  const response = await send(url, init);
  // The token can be too old when the page was open for hours. A new one settles that without bothering the visitor.
  return response.status === 403 ? send(url, init) : response;
}
