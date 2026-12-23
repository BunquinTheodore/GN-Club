import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { it } from "node:test";

/** The parts of a picture file, besides the picture, that can hold a name, a place or an editing history. */
function hiddenParts(bytes) {
  const text = (start, end) => bytes.toString("latin1", start, end);
  const found = [];
  if (text(1, 4) === "PNG") {
    for (let i = 8; i < bytes.length; i += 12 + bytes.readUInt32BE(i)) {
      if (/^(eXIf|[itz]TXt)$/.test(text(i + 4, i + 8))) found.push(text(i + 4, i + 8));
    }
  } else if (bytes.readUInt16BE(0) === 0xffd8) {
    for (let i = 2; bytes[i] === 0xff && bytes[i + 1] !== 0xda; i += 2 + bytes.readUInt16BE(i + 2)) {
      if (bytes[i + 1] === 0xe1) found.push("Exif or XMP");
    }
  } else if (text(8, 12) === "WEBP") {
    for (let i = 12; i < bytes.length; i += 8 + bytes.readUInt32LE(i + 4) + (bytes.readUInt32LE(i + 4) % 2)) {
      if (/^(EXIF|XMP )$/.test(text(i, i + 4))) found.push(text(i, i + 4));
    }
  }
  return found;
}

it("published pictures carry no location, author or editing history", () => {
  const pictures = globSync("{public,app}/**/*.{png,jpg,jpeg,webp}");
  assert.ok(pictures.length > 50);
  const problems = pictures.map((file) => [file, hiddenParts(readFileSync(file))]).filter(([, parts]) => parts.length);
  assert.deepEqual(problems, [], "Export these again without metadata");
});
