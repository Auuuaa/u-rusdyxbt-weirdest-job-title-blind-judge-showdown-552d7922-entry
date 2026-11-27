// Weirdest Job Title: Blind Judge Showdown
// Writes a single job title (60 chars max, nothing else) to /output/entry.txt.
// The title: a real-sounding job with one gloriously specific twist —
// professional line-standing exists, and doing it for billionaires is the joke.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Professional Line Stander for Billionaires";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate only accepts 1-60 characters of non-whitespace text.
if (TITLE.length === 0 || TITLE.length > 60 || TITLE.trim().length === 0) {
  throw new Error(`Title must be 1-60 characters, got ${TITLE.length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, TITLE, "utf8");
