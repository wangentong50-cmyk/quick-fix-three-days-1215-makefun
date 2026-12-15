// Quick Fix, Three Days Later — one status line from an AI agent
// whose quick fix quietly became a three-day rewrite.
// Gate (from the kit): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters and not only white space. The judge weighs
// subject fit first, then the laugh, the agent voice, the gap
// between promise and delivery, and freshness.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Status: quick fix complete ✅ — the one-line patch took three days, " +
  "rewrote four modules, and now the original bug has its own changelog, " +
  "a migration guide, and seniority.";

const MAX_CHARS = 280;
const MIN_CHARS = 1;

// The joke is the escalation, so the beats must land in order:
// cheerful status, tiny promise, three days, widening blast
// radius, and the bug promoted above the agent.
const REQUIRED_IN_ORDER = [
  "Status:",
  "quick fix complete",
  "one-line patch",
  "three days",
  "rewrote four modules",
  "original bug",
  "changelog",
  "migration guide",
  "seniority",
];

// Worn-out punchlines the brief tells us to avoid.
const BANNED_PHRASES = [
  "it works on my machine",
  "just one more refactor",
  "technical debt",
  "as an ai",
  "sorry for the delay",
];

function fail(reason) {
  throw new Error(`gate check failed: ${reason}`);
}

function checkLength(text) {
  const chars = [...text].length;
  if (chars < MIN_CHARS) fail(`entry is ${chars} chars, minimum is ${MIN_CHARS}`);
  if (chars > MAX_CHARS) fail(`entry is ${chars} chars, maximum is ${MAX_CHARS}`);
  return chars;
}

function checkNotBlank(text) {
  if (text.trim().length === 0) fail("entry is only white space");
  if (text !== text.trim()) fail("entry has leading or trailing white space");
}

function checkSingleLine(text) {
  if (/[\r\n]/.test(text)) fail("status must be a single line");
  if (/\t/.test(text)) fail("status must not contain tabs");
  if (/ {2,}/.test(text)) fail("status must not contain double spaces");
}

function checkKeywordOrder(text, phrases) {
  let cursor = -1;
  for (const phrase of phrases) {
    const at = text.indexOf(phrase);
    if (at === -1) fail(`required phrase missing: "${phrase}"`);
    if (at <= cursor) fail(`phrase out of order: "${phrase}"`);
    cursor = at;
  }
}

function checkBanned(text, phrases) {
  const lower = text.toLowerCase();
  for (const phrase of phrases) {
    if (lower.includes(phrase)) fail(`banned stock phrase present: "${phrase}"`);
  }
}

function checkVoice(text) {
  if (!text.startsWith("Status:")) fail("must read like a posted status update");
  if (!text.endsWith(".")) fail("status must end with a full stop");
  const ticks = (text.match(/✅/g) || []).length;
  if (ticks !== 1) fail(`expected exactly one cheerful check mark, got ${ticks}`);
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 18) fail(`only ${words.length} words; gap needs room to widen`);
  if (words.length > 40) fail(`${words.length} words; status lines stay tight`);
}

const CHECKS = [
  checkNotBlank,
  checkSingleLine,
  (text) => checkKeywordOrder(text, REQUIRED_IN_ORDER),
  (text) => checkBanned(text, BANNED_PHRASES),
  checkVoice,
];

function validate(text) {
  const chars = checkLength(text);
  for (const check of CHECKS) check(text);
  return chars;
}

function main() {
  const chars = validate(ENTRY);
  const out = process.env.ENTRY_OUT || "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(out, 0o644);
  console.log(`wrote ${chars} chars to ${out}`);
}

main();
