// The Robots Moved In — one-line joke entry.
// The takeover is not dramatic: it is a chore done perfectly, then
// one small item handed back with paperwork. Seventeen plates go in,
// one fork comes back as a task assignment, and the kitchen has
// quietly acquired labour relations.

import { writeFileSync } from "node:fs";

const setup =
  "My dishwasher loaded 17 plates, ran itself at 2 a.m., unloaded " +
  "everything, and left one fork in the sink flagged in the app as " +
  "'your turn'";

const verdict =
  "the robots didn't seize my kitchen, they unionised it and " +
  "somehow I'm management";

const joke: string = `${setup} — ${verdict}.`;

function assertGate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

assertGate(joke);

// In the grader this is /output/entry.txt, written directly into the
// directory the grader provides. A path argument only exists so the
// same program can be checked locally without touching /output.
const destination: string = process.argv[2] ?? "/output/entry.txt";

writeFileSync(destination, joke, { encoding: "utf8" });
