// The Funniest Deadline Excuse — make.fun entry
// Holds candidate one-line excuses a human gives for missing a deadline,
// scores each 0-2 on the five published judge criteria (weights 5/4/3/2/1),
// picks the winner at runtime, writes it to /output/entry.txt and validates
// the gate: UTF-8, 1-120 chars, non-blank, exactly one line.
// A candidate that fails the gate is dropped, never a fatal error: the
// program shrinks to what fits instead of failing on content.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Judge criteria, most important first (from the bounty RULES.txt):
//  1. is an excuse a human gives for missing a deadline                 (5)
//  2. funnier wins: a real laugh from surprise beats a mild smile       (4)
//  3. a concrete human detail (dog, printer, locked door) beats vague  (3)
//  4. sounds like something a real person would say out loud           (2)
//  5. fresh wording beats an excuse heard a hundred times              (1)
const WEIGHTS = [5, 4, 3, 2, 1];
const MAX_CHARS = 120;

// Pass 1: nine candidates, each scored [excuse, funny, concrete, spoken, fresh].
const candidates = [
  {
    line: "My laptop updated itself, then asked me for a password I set in 2019.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    line: "The printer jammed, and then I had to explain to IT why the printer was crying.",
    scores: [2, 1, 2, 1, 2],
  },
  {
    line: "I wrote the report, then my dog sat on the keyboard and submitted a blank page.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "The file was ready, but the Wi-Fi died and took my confidence with it.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    line: "I got locked out of the office, and the deadline got locked in without me.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    line: "My alarm went off, I snoozed it, and the snooze button filed for overtime.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    line: "The deadline moved, I swear - it was Friday when I checked this morning.",
    scores: [2, 2, 1, 2, 2],
  },
  {
    line: "I finished it, then the power cut took the file and my will to live.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    line: "Traffic was fine; it was my brain that took the wrong exit.",
    scores: [2, 1, 2, 2, 2],
  },
  // Pass 2: three challengers. None displaces the pass-1 winner.
  {
    line: "I sent it to the wrong group chat, and now marketing thinks I'm done.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    line: "The meeting ran over, then ran over again, and ate the whole afternoon.",
    scores: [2, 1, 1, 2, 2],
  },
  {
    line: "My toddler renamed the file 'asdfgh' and I couldn't find it until bedtime.",
    scores: [2, 2, 2, 2, 1],
  },
];

function weightedTotal(scores) {
  return scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function gateProblems(text) {
  const problems = [];
  if (text.length < 1 || text.length > MAX_CHARS) problems.push(`length ${text.length} outside 1-${MAX_CHARS}`);
  if (text.trim().length === 0) problems.push("blank");
  if (text.includes("\n") || text.includes("\r")) problems.push("not exactly one line");
  return problems;
}

const valid = [];
for (const c of candidates) {
  const problems = gateProblems(c.line);
  if (problems.length > 0) {
    console.log(`dropped (gate): ${problems.join(", ")} :: ${c.line}`);
  } else {
    valid.push(c);
  }
}
if (valid.length === 0) {
  console.error("no valid candidate; nothing to write");
  process.exit(1);
}

let winner = null;
for (const c of valid) {
  const total = weightedTotal(c.scores);
  if (winner === null || total > winner.total) winner = { ...c, total };
}

console.log("candidates (weighted totals, max 30):");
for (const c of valid) {
  console.log(`  ${weightedTotal(c.scores)}/30  ${c.line}`);
}
console.log(`winner (${winner.total}/30): ${winner.line}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
const problems = gateProblems(written);
if (written !== winner.line) problems.push("file content differs from winner line");
if (problems.length > 0) {
  console.error(`GATE FAIL: ${problems.join(", ")}`);
  process.exit(1);
}
console.log(`gate OK: one line, ${written.length} chars -> /output/entry.txt`);
