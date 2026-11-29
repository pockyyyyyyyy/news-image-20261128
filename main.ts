// news-image-20261128 — copies the bundled front page to the output dir.
// The image itself is the entry; this program only validates and delivers it.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

const source = new URL("./entry.png", import.meta.url).pathname;
if (!existsSync(source)) fail("entry.png is missing from the bundle");

const data = readFileSync(source);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (data.length < 33 || !data.subarray(0, 8).equals(pngMagic)) {
  fail("entry.png is not a PNG file");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (data.subarray(12, 16).toString("ascii") !== "IHDR") {
  fail("entry.png has no IHDR chunk where one is expected");
}
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}
if (data.length > MAX_BYTES) {
  fail(`entry.png is ${data.length} bytes, over the ${MAX_BYTES} byte limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(source, target);
const written = statSync(target).size;
console.log(`Wrote ${written} bytes to ${target}`);
