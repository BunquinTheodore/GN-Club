// Shared by the tests: runs the app's TypeScript as it is, and stands in for the email service.
import { statSync } from "node:fs";
import { createServer } from "node:http";
import { registerHooks } from "node:module";

// As on the live site; the email library also writes to the log in development.
process.env.NODE_ENV = "production";

const root = new URL("../", import.meta.url);

// "@/x" and imports without an extension resolve like they do in Next. "?server=2" on an import loads a second copy of
// the app's modules with its own memory, which is what a second server is.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const parent = context.parentURL ?? "";
    const own = parent.startsWith(root.href) && !parent.includes("/node_modules/");
    if (own && /^(@\/|\.)/.test(specifier)) {
      const url = specifier.startsWith("@/") ? new URL(specifier.slice(2), root) : new URL(specifier, parent);
      for (const extension of ["", ".ts"]) {
        const file = new URL(url.pathname + extension, url);
        if (statSync(file, { throwIfNoEntry: false })?.isFile()) {
          file.search = url.search || new URL(parent).search;
          return { url: file.href, format: file.pathname.endsWith(".ts") ? "module-typescript" : undefined, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

// Nothing in the tests may leave this machine.
const realFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const { hostname } = new URL(input.url ?? input);
  if (hostname !== "127.0.0.1") throw new Error(`The tests tried to reach ${hostname}`);
  return realFetch(input, init);
};

/**
 * A local stand-in for Resend, following its documentation on idempotency keys: the same key with the same email gives the
 * first answer again and sends nothing, the same key with another email is refused. Set `mode` to make it fail. Whether a
 * failed request uses up its key is not documented, so here it does, which is the harder case.
 */
export async function startEmailService() {
  const service = { sent: [], calls: 0, mode: "ok", keys: new Map() };
  const server = createServer(async (request, response) => {
    let body = "";
    for await (const chunk of request) body += chunk;
    service.calls++;
    const answer = (status, content) => response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(content));
    if (service.mode === "silent") return;

    const key = request.headers["idempotency-key"];
    const known = service.keys.get(key);
    if (known && known.body !== body) return answer(409, { statusCode: 409, name: "invalid_idempotent_request", message: "Key in use" });
    if (known) return answer(...known.answer);
    const failure = service.mode !== "ok" && { statusCode: 500, name: service.mode, message: "Detail that stays on the server" };
    const first = failure ? [500, failure] : [200, { id: `email-${service.sent.length + 1}` }];
    if (key) service.keys.set(key, { body, answer: first });
    if (!failure) service.sent.push({ ...JSON.parse(body), key, authorization: request.headers.authorization });
    answer(...first);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  process.env.RESEND_BASE_URL = `http://127.0.0.1:${server.address().port}`;
  service.close = () => (server.closeAllConnections(), server.close());
  return service;
}
