import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "Name the Robot Band" (make.fun):
// one funny robot band name plus a few words on its hit song.
// The line was drafted with Grok (x.com/i/grok); this program only
// copies it to /output/entry.txt, after checking the gate:
// UTF-8 text of 1-200 characters, not only white space.
const dir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(dir, "entry.txt"), "utf8");

const text = entry.replace(/\r\n/g, "\n");
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote ${text.length} characters to /output/entry.txt`);
