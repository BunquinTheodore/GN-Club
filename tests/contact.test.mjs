import assert from "node:assert/strict";
import { after, beforeEach, describe, it, mock } from "node:test";
import { startEmailService } from "./setup.mjs";

const service = await startEmailService();
after(service.close);

const SITE = "www.gnclubs.events";
const TEAM = "gnclub.contactus@gmail.com";
const ana = {
  name: "Ana Cruz",
  email: "ana@example.com",
  phone: "",
  company: "Acme",
  service: "Digital",
  message: "Hello\nthere",
};

let copies = 0;
/** A server that has just started: the same code with empty memory. */
const startServer = () => import(`../app/api/contact/route.ts?server=${++copies}`);

let server;
let visitors = 0;
beforeEach(async () => {
  mock.timers.reset();
  mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-01T08:00:00Z") });
  process.env.RESEND_API_KEY = "re_test_key";
  process.env.RESEND_FROM = "GN Club <website@example.com>";
  Object.assign(service, { sent: [], calls: 0, mode: "ok", keys: new Map() });
  server = await startServer();
});

const url = `https://${SITE}/api/contact`;
const newVisitor = () => `203.0.${Math.floor(++visitors / 250)}.${(visitors % 250) + 1}`;

async function getToken(on = server, headers = {}) {
  const response = await on.GET(new Request(url, { headers: { host: SITE, ...headers } }));
  return (await response.json()).token;
}

function post(body, { headers = {}, ip = newVisitor(), on = server } = {}) {
  return on.POST(
    new Request(url, {
      method: "POST",
      headers: { "content-type": "application/json", host: SITE, origin: `https://${SITE}`, "x-real-ip": ip, ...headers },
      body: typeof body === "string" || body instanceof ReadableStream || body instanceof Uint8Array ? body : JSON.stringify(body),
      duplex: "half",
    }),
  );
}

/** What the form does: collect a token, let the visitor type for a while, send. */
async function send(fields, options = {}) {
  const token = await getToken(options.on);
  mock.timers.tick(10_000);
  return post({ ...ana, ...fields, token }, options);
}

describe("the email", () => {
  it("goes to the team and nobody else, with the visitor's address to reply to", async () => {
    const response = await send({});
    assert.deepEqual([response.status, await response.json()], [200, { ok: true }]);
    const [{ key, authorization, text, ...email }] = service.sent;
    assert.deepEqual(email, {
      from: "GN Club <website@example.com>",
      to: TEAM,
      reply_to: "ana@example.com",
      subject: "New inquiry from Ana Cruz (Acme)",
    });
    assert.match(text, /^Name: Ana Cruz\nEmail: ana@example\.com\nCompany \/ brand: Acme\nService: Digital\n\n/);
    assert.match(text, /\n\nMessage:\nHello\nthere$/);
    assert.equal(authorization, "Bearer re_test_key");
    assert.ok(key);
  });

  it("ignores every field the form does not have", async () => {
    await send({ to: "x@example.net", cc: "x@example.net", bcc: ["x@example.net"], from: "x@example.net", html: "<b>x</b>", subject: "x" });
    const [email] = service.sent;
    assert.equal(email.to, TEAM);
    assert.equal(email.from, "GN Club <website@example.com>");
    for (const field of ["cc", "bcc", "html", "headers", "attachments"]) assert.equal(email[field], undefined);
  });

  it("keeps each short field on its own line", async () => {
    await send({ name: "Ana\r\nBcc: x@example.net\nEmail: x@example.net", company: "A\u2028B\u0085C\tD    E", phone: "1\n2" });
    const [{ subject, text }] = service.sent;
    assert.equal(subject, "New inquiry from Ana Bcc: x@example.net Email: x@example.net (A B C D E)");
    assert.equal(text.split("\n").filter((line) => line.startsWith("Email: ")).length, 1);
    assert.match(text, /^Phone: 1 2$/m);
  });

  it("leaves out characters nobody can see", async () => {
    await send({ name: "Ana\u202Efdp\u200b\u2066\ud800", message: "a\u0000b\u001b[31m\u200b\u{e0041}\r\nc\u2029d\te" });
    const [{ subject, text }] = service.sent;
    assert.equal(subject, "New inquiry from Anafdp (Acme)");
    assert.ok(text.endsWith("Message:\nab[31m\nc\nd\te"), JSON.stringify(text));
  });

  it("keeps accents, other scripts and emoji as they were typed", async () => {
    const name = "José Ñuñez-O’Brien می‌خواهم 林";
    await send({ name, message: "👨‍👩‍👧 ❤️ <b>1 & 2</b>" });
    const [{ subject, text }] = service.sent;
    assert.equal(subject, `New inquiry from ${name} (Acme)`);
    assert.ok(text.endsWith("\n👨‍👩‍👧 ❤️ <b>1 & 2</b>"));
  });

  it("marks a service that is not on our list", async () => {
    await send({ service: "Something else" });
    assert.match(service.sent[0].text, /^Service: Something else \(not on our list\)$/m);
  });

  it("still sends when a setting ends with a line break", async () => {
    process.env.RESEND_API_KEY = "re_test_key\n";
    process.env.RESEND_FROM = "GN Club <website@example.com>\r\n";
    assert.equal((await send({})).status, 200);
    assert.equal(service.sent[0].from, "GN Club <website@example.com>");
    assert.equal(service.sent[0].authorization, "Bearer re_test_key");
  });
});

describe("what the visitor typed", () => {
  it("accepts the addresses people have", async () => {
    const addresses = {
      "ana.cruz+events@mail.example.com.ph": undefined,
      "o'brien_1@example.co": undefined,
      " Ana@Example.COM ": "Ana@example.com",
      "ana@example.com.": "ana@example.com",
      "ana@español.com": "ana@xn--espaol-zwa.com",
      "a@例え.jp": "a@xn--r8jz45g.jp",
      [`${"a".repeat(64)}@example.com`]: undefined,
    };
    for (const [typed, expected = typed] of Object.entries(addresses)) {
      assert.equal((await send({ email: typed })).status, 200, typed);
      assert.equal(service.sent.at(-1).reply_to, expected);
    }
  });

  it("refuses what is not one address", async () => {
    for (const email of [
      "", "ana", "example.com", "@example.com", "ana@", "ana@example", "ana@@example.com", "ana@example..com", ".ana@example.com",
      "ana.@example.com", "a..b@example.com", "ana@example.com,x@example.net", "ana@example.com;x@example.net", "ana@example.com x@example.net",
      "Ana <ana@example.com>", "ana@example.com\nBcc: x@example.net", '"a b"@example.com', "ana@[127.0.0.1]", "ana@127.0.0.1",
      "ana@exa%2emple.com", "ana@-example.com", `${"a".repeat(65)}@example.com`, `ana@${"a".repeat(260)}.com`, "josé@example.com",
    ]) {
      assert.equal((await send({ email })).status, 400, email);
    }
    assert.equal(service.calls, 0);
  });

  it("refuses fields that are missing, too long or not text", async () => {
    const wrong = [
      { name: "" }, { name: " \n " }, { name: "\u200b\u200d" }, { message: "" }, { message: "\u3164" }, { name: undefined }, { message: null },
      { name: "a".repeat(101) }, { company: "a".repeat(151) }, { phone: "1".repeat(41) }, { service: "a".repeat(101) }, { message: "a".repeat(5001) },
      { name: ["Ana"] }, { name: { toString: "Ana" } }, { name: 1 }, { message: true }, { phone: 5 },
    ];
    for (const fields of wrong) assert.equal((await send(fields)).status, 400, JSON.stringify(fields));
    for (const body of ["", "{", "null", "[]", '"text"', "1", "{}"]) assert.equal((await post(body)).status >= 400, true, body);
    assert.equal(service.calls, 0);
  });

  it("accepts every field at its full length", async () => {
    const fields = { name: "ñ".repeat(100), company: "林".repeat(150), phone: "1".repeat(40), message: "林".repeat(5000) };
    assert.equal((await send(fields)).status, 200);
  });
});

describe("the request", () => {
  it("has to be JSON", async () => {
    const token = await getToken();
    mock.timers.tick(10_000);
    for (const type of ["text/plain", "application/x-www-form-urlencoded", "multipart/form-data; boundary=x", "application/jsonp", "text/plain; application/json", ""]) {
      assert.equal((await post({ ...ana, token }, { headers: { "content-type": type } })).status, 415, type);
    }
    assert.equal((await post({ ...ana, token }, { headers: { "content-type": "Application/JSON; charset=utf-8" } })).status, 200);
  });

  it("has to be small and readable", async () => {
    assert.equal((await post({ ...ana, extra: "a".repeat(33_000) })).status, 413);
    const endless = new ReadableStream({ pull: (controller) => controller.enqueue(new Uint8Array(8_000).fill(32)) });
    assert.equal((await post(endless)).status, 413);
    assert.equal((await post(new Uint8Array([0x7b, 0x22, 0xff, 0xfe, 0x22, 0x7d]))).status, 400);
    const broken = new ReadableStream({ pull: (controller) => controller.error(new Error("connection lost")) });
    assert.equal((await post(broken)).status, 400);
  });

  it("is accepted from every address the site answers on", async () => {
    for (const host of [SITE, "gnclubs.events", "gn-club-git-branch.vercel.app", "localhost:3000"]) {
      const headers = { host, origin: `${host.startsWith("localhost") ? "http" : "https"}://${host}` };
      assert.equal((await send({}, { headers })).status, 200, host);
    }
    assert.equal((await send({}, { headers: { host: "GNCLUBS.events:443", origin: "https://gnclubs.events" } })).status, 200);
    assert.equal((await send({}, { headers: { host: "internal", "x-forwarded-host": SITE } })).status, 200);
  });

  it("is refused when a browser says it comes from another website", async () => {
    const token = await getToken();
    mock.timers.tick(10_000);
    for (const origin of ["https://example.net", "null", "https://gnclubs.events.example.net", "https://example.net/www.gnclubs.events", "www.gnclubs.events"]) {
      assert.equal((await post({ ...ana, token }, { headers: { origin } })).status, 403, origin);
    }
    const noOrigin = (site) => new Request(url, { headers: { host: SITE, "sec-fetch-site": site } });
    assert.equal((await server.GET(noOrigin("cross-site"))).status, 403);
    assert.equal((await server.GET(noOrigin("same-origin"))).status, 200);
    assert.equal(service.calls, 0);
  });
});

describe("the form token", () => {
  it("is needed, and has to be ours", async () => {
    const token = await getToken();
    mock.timers.tick(10_000);
    const [issued, id, signature] = token.split(".");
    for (const wrong of [
      undefined, "", 5, {}, [token], "a.b.c", `${issued}.${id}`, `${token}.x`, `${issued}.${id}.${"é".repeat(signature.length)}`,
      `${issued}.${id}x.${signature}`, `${(parseInt(issued, 36) + 1).toString(36)}.${id}.${signature}`,
    ]) {
      assert.equal((await post({ ...ana, token: wrong })).status, 403, String(wrong));
    }
    assert.equal(service.calls, 0);
    assert.equal((await post({ ...ana, token })).status, 200);
  });

  it("works after three seconds, for two hours, once", async () => {
    const [early, late, once] = [await getToken(), await getToken(), await getToken()];
    mock.timers.tick(2_900);
    assert.equal((await post({ ...ana, token: early })).status, 403);
    mock.timers.tick(200);
    assert.equal((await post({ ...ana, token: once })).status, 200);
    assert.equal((await post({ ...ana, token: once, message: "Another" })).status, 403);
    mock.timers.tick(2 * 60 * 60 * 1000);
    assert.equal((await post({ ...ana, token: late })).status, 403);
    assert.equal(service.sent.length, 1);
  });

  it("works on every server, is never stored and stops working when the key changes", async () => {
    const response = await server.GET(new Request(url, { headers: { host: SITE } }));
    assert.equal(response.headers.get("cache-control"), "no-store");
    const { token } = await response.json();
    assert.ok(!token.includes("re_test_key"));
    mock.timers.tick(10_000);
    const other = await startServer();
    process.env.RESEND_API_KEY = "re_new_key";
    assert.equal((await post({ ...ana, token }, { on: other })).status, 403);
    process.env.RESEND_API_KEY = "re_test_key";
    assert.equal((await post({ ...ana, token }, { on: other })).status, 200);
  });
});

describe("how often", () => {
  const inquiry = (n) => ({ message: `Message ${n}` });

  it("takes five messages in ten minutes from one address, then more later", async () => {
    const ip = "198.51.100.7";
    const answers = [];
    for (let n = 0; n < 7; n++) answers.push((await send(inquiry(n), { ip })).status);
    assert.deepEqual(answers, [200, 200, 200, 200, 200, 429, 429]);
    assert.equal((await send(inquiry(8))).status, 200, "somebody else can still write");
    const refused = await send(inquiry(9), { ip });
    assert.equal(refused.headers.get("retry-after"), "600");
    mock.timers.tick(10 * 60 * 1000);
    assert.equal((await send(inquiry(10), { ip })).status, 200);
  });

  it("does not count a mistake in the form as a message, but limits the attempts", async () => {
    const ip = "198.51.100.8";
    for (let n = 0; n < 6; n++) assert.equal((await send({ email: "ana" }, { ip })).status, 400);
    assert.equal((await send({}, { ip })).status, 200);
    let refused = 0;
    for (let n = 0; n < 30; n++) refused += (await post("{", { ip })).status === 429;
    assert.equal(refused, 17);
  });

  it("counts a whole home or office network with IPv6 as one address", async () => {
    let delivered = 0;
    for (let n = 1; n <= 12; n++) delivered += (await send(inquiry(n), { ip: `2001:db8:1:2:${n.toString(16)}::${n.toString(16)}` })).status === 200;
    assert.equal(delivered, 5);
    assert.equal((await send({}, { ip: "2001:db8:1:3::1" })).status, 200, "the network next door is another one");
  });

  it("reads the address the hosting reports before any other", async () => {
    let delivered = 0;
    for (let n = 0; n < 8; n++) {
      const headers = { "x-vercel-forwarded-for": "198.51.100.9", "x-forwarded-for": newVisitor() };
      delivered += (await send(inquiry(n), { headers })).status === 200;
    }
    assert.equal(delivered, 5);
  });

  it("holds across servers: one address reaches the inbox at most twenty times a day", async () => {
    const ip = "198.51.100.10";
    for (let n = 0; n < 60; n++) await send(inquiry(n), { ip, on: await startServer() });
    assert.ok(service.sent.length >= 18 && service.sent.length <= 20, `${service.sent.length} arrived`);
    assert.ok(service.calls <= 60 * 8);
    const refused = await send(inquiry(61), { ip, on: await startServer() });
    if (refused.status !== 200) assert.equal(refused.status, 429);

    const before = service.sent.length;
    assert.equal((await send(inquiry(62), { on: await startServer() })).status, 200, "somebody else can still write");
    mock.timers.tick(24 * 60 * 60 * 1000);
    assert.equal((await send(inquiry(63), { ip, on: await startServer() })).status, 200, "and so can they, the next day");
    assert.equal(service.sent.length, before + 2);
  });

  it("lets everybody through on a busy shared connection until most of the twenty are used", async () => {
    for (let place = 1; place <= 6; place++) {
      for (let n = 1; n <= 12; n++) {
        const { status } = await send(inquiry(place * 100 + n), { ip: `198.51.100.${100 + place}`, on: await startServer() });
        assert.equal(status, 200, `message ${n} from connection ${place}`);
      }
    }
  });

  it("delivers the same message once, however often it is sent", async () => {
    const ip = "198.51.100.11";
    for (let n = 0; n < 4; n++) assert.equal((await send({}, { ip, on: await startServer() })).status, 200);
    assert.equal(service.sent.length, 1);
  });

  it("never shows the email service an address of a visitor", async () => {
    await send({}, { ip: "198.51.100.12" });
    assert.ok(!JSON.stringify(service.sent).includes("198.51.100.12"));
  });

  it("slows down when many addresses write at once", async () => {
    let delivered = 0;
    for (let n = 0; n < 40; n++) delivered += (await send(inquiry(n))).status === 200;
    assert.equal(delivered, 30);
  });
});

it("a message with the hidden field filled in is not sent", async () => {
  assert.equal((await send({ website: "https://example.net" })).status, 400);
  assert.equal(service.calls, 0);
  assert.equal((await send({ website: "" })).status, 200);
});

describe("when something is wrong on our side", () => {
  it("still takes the message when the visitor tries again", async () => {
    const log = mock.method(console, "error", () => {});
    const ip = newVisitor();
    service.mode = "internal_server_error";
    assert.equal((await send({ failures: 0 }, { ip })).status, 502);
    service.mode = "ok";
    assert.equal((await send({ failures: 1 }, { ip })).status, 200);
    assert.equal(service.sent.length, 1);
    log.mock.restore();
  });

  it("does not trip over an odd count of earlier failures", async () => {
    for (const failures of ["1", null, {}, "[".repeat(9_000) + "]".repeat(9_000), JSON.parse("[".repeat(9_000) + "]".repeat(9_000))]) {
      assert.equal((await send({ failures })).status, 200);
    }
  });

  it("says so without details, and never logs what the visitor typed", async () => {
    const log = mock.method(console, "error", () => {});
    try {
      service.mode = "daily_quota_exceeded";
      const failed = await send({});
      assert.equal(failed.status, 502);
      service.mode = "ok";
      const token = await getToken();
      mock.timers.tick(10_000);
      process.env.RESEND_API_KEY = "";
      const unset = [await post({ ...ana, token }), await server.GET(new Request(url, { headers: { host: SITE } }))];
      for (const response of unset) assert.equal(response.status, 503);

      for (const response of [failed, ...unset]) assert.doesNotMatch(await response.text(), /resend|api.?key|quota|detail|config/i);
      const logged = JSON.stringify(log.mock.calls.map((call) => call.arguments));
      assert.match(logged, /daily_quota_exceeded/);
      assert.match(logged, /RESEND_API_KEY is not set/);
      assert.doesNotMatch(logged, /Ana|example\.com|Acme|Hello|re_test_key/);
    } finally {
      log.mock.restore();
    }
  });
});
