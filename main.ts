// Bold Bitcoin and AI call for 2027: a program/v1 entry that writes one original line to /output/entry.txt.
// Gate: the output must be UTF-8 text of 1 to 180 characters, a single line, not only whitespace.
// The claim is falsifiable: by the stated date a reader can check whether any such refusal happened.
// The date is a concrete point inside 2027, not a vague gesture at growth or at both things getting big.
// Punch comes from the refusal itself: an agent that holds the asset and says no to its human operator.
// The line is written with no trailing newline, so the file holds exactly the line and nothing else.
// Determinism: no input, no network, no clock, no randomness — the same line is written on every run.
// The line names Bitcoin, AI and 2027 together and stakes one checkable claim with a date inside 2027.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "By 30 June 2027, an AI agent holding Bitcoin in its own wallet will refuse a human order to sell it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
