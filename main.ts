// Your Session Has Expired: The One-Line Version That Hurts
// Writes exactly one line (1-199 characters, no trailing newline) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired; please log in again. Your unsaved work was deleted for your security, and the only thing we kept was this screen.";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 199) {
  console.error(`gate failed: line is ${chars.length} characters, must be 1-199`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE !== LINE.trim()) {
  console.error("gate failed: line must be non-whitespace with no leading/trailing space");
  process.exit(1);
}
if (/[\n\r\x00-\x1f\x7f]/.test(LINE)) {
  console.error("gate failed: line must be exactly one line with no control characters");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  console.error("verification failed: file contents do not match the line");
  process.exit(1);
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  console.error("verification failed: byte length mismatch after round-trip");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to /output/entry.txt`);
