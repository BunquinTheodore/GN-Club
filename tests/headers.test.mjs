import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { it } from "node:test";
import "./setup.mjs";

const { default: config } = await import("../next.config.ts");
const { media } = await import("../lib/media.ts").then((module) => ({ media: Object.values(module.media ?? {}) }));
const rules = await config.headers();
const header = Object.fromEntries(rules[0].headers.map(({ key, value }) => [key.toLowerCase(), value]));
const policy = Object.fromEntries(
  header["content-security-policy"].split(";").map((directive) => {
    const [name, ...sources] = directive.trim().split(/\s+/);
    return [name, sources];
  }),
);
const code = globSync("{app,components,lib}/**/*.{ts,tsx,css}").map((file) => ({ file, text: readFileSync(file, "utf8") }));

// Addresses the site links to or names, and never loads anything from.
const ONLY_LINKED = ["www.gnclubs.events", "facebook.com", "instagram.com", "x.com", "www.w3.org"];

it("sends the security headers with every response", () => {
  assert.deepEqual(rules.map(({ source }) => source), ["/:path*"]);
  assert.equal(config.poweredByHeader, false);
  assert.equal(header["x-frame-options"], "DENY");
  assert.equal(header["x-content-type-options"], "nosniff");
  assert.equal(header["cross-origin-opener-policy"], "same-origin");
  assert.equal(header["referrer-policy"], "strict-origin-when-cross-origin");
  assert.match(header["permissions-policy"], /^([a-z-]+=\(\)(, |$))+$/);
  assert.match(header["strict-transport-security"], /^max-age=63072000/);
});

it("names exact sources in the policy", () => {
  assert.deepEqual(policy["default-src"], ["'self'"]);
  for (const name of ["script-src-attr", "frame-src", "worker-src", "object-src", "base-uri", "form-action", "frame-ancestors"]) {
    assert.deepEqual(policy[name], ["'none'"], name);
  }
  assert.deepEqual(policy["script-src"], ["'self'", "'unsafe-inline'"]);
  assert.deepEqual(policy["style-src"], ["'self'", "'unsafe-inline'"]);
  for (const [name, sources] of Object.entries(policy)) {
    for (const source of sources) {
      const known = /^'(self|none|unsafe-inline)'$/.test(source) || /^https:\/\/[a-z\d-]+(\.[a-z\d-]+)+$/.test(source);
      assert.ok(known || (name === "img-src" && source === "data:"), `${name} ${source}`);
    }
  }
});

it("allows every outside host the site loads from, and no other", () => {
  const used = new Set();
  for (const { file, text } of code) {
    for (const [, host] of text.matchAll(/(?:https?:)?\/\/((?:[a-z\d-]+\.)+[a-z]{2,})(?=[/"'`?#:)\s])/gi)) {
      if (ONLY_LINKED.includes(host)) continue;
      used.add(host);
      const allowed = Object.values(policy).flat().includes(`https://${host}`);
      assert.ok(allowed, `${file} uses ${host}: add it to the policy in next.config.ts, or to ONLY_LINKED here if nothing is loaded from it`);
    }
  }
  const listed = Object.values(policy).flat().filter((source) => source.startsWith("https://"));
  assert.deepEqual(listed.map((source) => source.slice("https://".length)).sort(), [...used].sort());
});

it("allows every picture in lib/media.ts", () => {
  assert.ok(media.length > 50);
  for (const picture of media) {
    if (!picture.startsWith("/")) assert.ok(policy["img-src"].includes(new URL(picture).origin), picture);
  }
});

it("has a source for everything the pages embed", () => {
  const needs = {
    "frame-src": /<iframe\b/,
    "object-src": /<(object|embed)\b/,
    "worker-src": /new (Shared)?Worker\(|serviceWorker/,
    "form-action": /<form\b[^>]*\s(action|method)=/,
    "script-src-attr": /\son[a-z]+=\\?["']/,
  };
  for (const [name, pattern] of Object.entries(needs)) {
    const user = code.find(({ text }) => pattern.test(text));
    assert.ok(!user || policy[name][0] !== "'none'", `${user?.file} needs ${name} in next.config.ts`);
  }
});

it("resizes our own pictures only, under their own plain name, and keeps them for a month", async () => {
  const { hasLocalMatch } = await import("next/dist/shared/lib/match-local-pattern.js");
  const accepts = (address) => hasLocalMatch(config.images.localPatterns, address);
  const pictures = globSync("public/**/*.{png,jpg,jpeg,webp,avif}").map((file) => file.replaceAll("\\", "/").slice("public".length));
  assert.ok(pictures.length > 50);
  for (const picture of [...pictures, "/icon.png"]) assert.ok(accepts(picture), `${picture}: use only letters, digits, - and _ in the name`);
  for (const address of ["/%6Cogo.jpg", "/images%2Flogo.jpg", "/logo.jpg?v=2", "/logo.jpg/"]) assert.ok(!accepts(address), address);
  assert.equal(config.images.minimumCacheTTL, 31 * 24 * 60 * 60);
  assert.equal(config.images.remotePatterns, undefined);
  assert.equal(config.images.dangerouslyAllowSVG, undefined);
});
