import assert from "node:assert/strict";
import { beforeEach, it, mock } from "node:test";
import "./setup.mjs";

const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Ana" }) };

let copies = 0;
let form;
let calls;
let tokens;
let answers;
let hiddenField;

// A small stand-in for the browser and for /api/contact. Time only moves when a test moves it.
beforeEach(async () => {
  mock.timers.reset();
  mock.timers.enable({ apis: ["setTimeout"] });
  let now = 0;
  calls = [];
  tokens = 0;
  answers = [];
  hiddenField = { value: "" };
  globalThis.tick = async (ms) => {
    for (let i = 0; i < 20; i++) await null;
    now += ms;
    mock.timers.tick(ms);
    for (let i = 0; i < 20; i++) await null;
  };
  mock.method(performance, "now", () => now);
  globalThis.document = { querySelector: () => hiddenField };
  globalThis.fetch = async (url, options = {}) => {
    const post = options.method === "POST";
    calls.push({ url, post, at: now, signal: options.signal, body: post ? JSON.parse(options.body) : undefined });
    if (post) return Response.json({}, { status: answers.shift() ?? 200 });
    if (form.offline) throw new TypeError("Failed to fetch");
    return form.old ? Response.json({}, { status: 405 }) : Response.json({ token: `token-${++tokens}` });
  };
  form = await import(`../lib/contactFetch.ts?copy=${++copies}`).then((module) => ({ ...module }));
});

const sent = () => calls.filter((call) => call.post);

it("sends the message with the token that was collected when the visitor started", async () => {
  form.prepareToken();
  form.prepareToken();
  await tick(20_000);
  const response = await form.contactFetch("/api/contact", init);
  assert.equal(response.status, 200);
  assert.deepEqual(calls.map(({ url, post, at }) => [url, post, at]), [["/api/contact", false, 0], ["/api/contact", true, 20_000]]);
  assert.deepEqual(sent()[0].body, { name: "Ana", token: "token-1", website: "", failures: 0 });
});

it("waits until the token is old enough for the server", async () => {
  const response = form.contactFetch("/api/contact", init);
  await tick(3_000);
  assert.equal(sent().length, 0);
  await tick(500);
  assert.equal((await response).status, 200);
  assert.equal(sent().length, 1);
});

it("gets a new token and tries once more when the server does not take the first", async () => {
  answers = [403, 200];
  form.prepareToken();
  await tick(10_000);
  const response = form.contactFetch("/api/contact", init);
  await tick(0);
  await tick(3_500);
  assert.equal((await response).status, 200);
  assert.deepEqual(sent().map((call) => call.body.token), ["token-1", "token-2"]);
});

it("does not keep trying, and hands any other answer to the form", async () => {
  answers = [403, 403, 200];
  const refused = form.contactFetch("/api/contact", init);
  await tick(3_500);
  await tick(3_500);
  assert.equal((await refused).status, 403);
  assert.equal(sent().length, 2);
  answers = [429];
  const limited = form.contactFetch("/api/contact", init);
  await tick(3_500);
  assert.equal((await limited).status, 429);
  assert.equal(sent().length, 3);
});

it("tells the server when sending failed before, so that the next try can go through", async () => {
  answers = [502, 403, 502, 200];
  for (const failures of [0, 1, 2]) {
    form.prepareToken();
    await tick(10_000);
    const response = form.contactFetch("/api/contact", init);
    await tick(3_500);
    await response;
    assert.equal(sent().at(-1).body.failures, failures);
  }
});

it("uses a new token for every message", async () => {
  for (const token of ["token-1", "token-2"]) {
    form.prepareToken();
    await tick(10_000);
    await form.contactFetch("/api/contact", init);
    assert.equal(sent().at(-1).body.token, token);
  }
});

it("reports a lost connection to the form, and works again once it is back", async () => {
  form.offline = true;
  form.prepareToken();
  await tick(0);
  await assert.rejects(form.contactFetch("/api/contact", init), TypeError);
  form.offline = false;
  const response = form.contactFetch("/api/contact", init);
  await tick(3_500);
  assert.equal((await response).status, 200);
});

it("still sends when the server hands out no tokens", async () => {
  form.old = true;
  assert.equal((await form.contactFetch("/api/contact", init)).status, 200);
});

it("passes on the hidden field and the form's own time limit", async () => {
  hiddenField.value = "filled in by a program";
  form.prepareToken();
  await tick(10_000);
  const { signal } = new AbortController();
  await form.contactFetch("/api/contact", { ...init, signal });
  assert.equal(sent()[0].body.website, "filled in by a program");
  assert.equal(sent()[0].signal, signal);
});
