import assert from "node:assert/strict";
import { it } from "node:test";
import "./setup.mjs";

const { hashTarget } = await import("../lib/hashTarget.ts");

it("finds the section an address points at, and nothing when the address is not valid", () => {
  const sections = { faq: {}, "köln": {} };
  globalThis.document = { getElementById: (id) => sections[id] ?? null };
  assert.equal(hashTarget("#faq"), sections.faq);
  assert.equal(hashTarget("#k%C3%B6ln"), sections["köln"]);
  for (const hash of ["", "#", "#other", "#%", "#%E0%A4%A"]) assert.equal(hashTarget(hash), null, hash);
});
