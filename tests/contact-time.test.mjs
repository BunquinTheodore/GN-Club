import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { setTimeout as wait } from "node:timers/promises";
import { startEmailService } from "./setup.mjs";

const service = await startEmailService();
after(service.close);
process.env.RESEND_API_KEY = "re_test_key";

const { GET, POST } = await import("../app/api/contact/route.ts");
const url = "https://www.gnclubs.events/api/contact";
const headers = { host: "www.gnclubs.events", "content-type": "application/json" };

// These two really wait, side by side.
describe("time limits", { concurrency: true }, () => {
  it("a request that never finishes is given up", { timeout: 15_000 }, async () => {
    const body = new ReadableStream({ start: (controller) => controller.enqueue(new TextEncoder().encode('{"name":')) });
    const response = await POST(new Request(url, { method: "POST", headers, body, duplex: "half" }));
    assert.equal(response.status, 408);
  });

  it("an email service that never answers is given up", { timeout: 15_000 }, async (t) => {
    t.mock.method(console, "error", () => {});
    const { token } = await (await GET(new Request(url, { headers }))).json();
    await wait(3_100);
    service.mode = "silent";
    const body = JSON.stringify({ name: "Ana", email: "ana@example.com", message: "Hello", token });
    const response = await POST(new Request(url, { method: "POST", headers, body }));
    assert.equal(response.status, 502);
  });
});
