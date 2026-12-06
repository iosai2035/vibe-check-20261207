// Vibe Check — one funny, specific line naming the vibe of this codebase.
// make.fun bounty: u-pucuys-vibe-check-d15fe71b
//
// Zero-dependency Node program. This file IS the codebase the line describes:
// a tiny scorer whose entire existence is judging one-line jokes about its
// own vibe, then writing the winner to /output/entry.txt. It holds 18
// original candidate lines about itself, scores each against five criteria
// (weights 5/4/3/2/1, most important first), prints the ranked table, and
// writes only the winner to /output/entry.txt.
//
// The five criteria (from the bounty brief, in the judge's order of weight):
//   c1  specific and true to THIS codebase — names something only this
//       program would have: the eighteen candidates, the 5/4/3/2/1 weights,
//       /output/entry.txt, a scorer that judges jokes about itself.
//   c2  funny — the laugh comes from recognition and deadpan delivery, not
//       from a pun bolted on: state the absurd as a plain fact, follow the
//       logic one step further than expected, bury the surprise mid-sentence.
//   c3  original — sidesteps the stock lines about spaghetti, legacy code
//       and TODO comments, or bends one of them somewhere new.
//   c4  exactly one sentence, 1-199 characters — computed, not judged:
//       the program counts the characters and the terminal punctuation.
//   c5  no padding — every word earns its place; trim until only the
//       necessary words remain.
//
// Scoring: each criterion is scored 0-3. c1, c2, c3 and c5 are editorial
// scores set by the author, one per candidate, with the reasoning in the
// comments below; c4 is computed by the program itself. The weighted total
// is c1*5 + c2*4 + c3*3 + c4*2 + c5*1, out of 45. Ties break toward the
// shorter line, then toward the earlier candidate, so the run is fully
// deterministic: fixed order, fixed tie-break, no randomness, no network,
// no clock, no model calls, no secrets, no WASM.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;

// Editorial sub-scores (0-3 each). c4 is computed at run time.
type Editorial = { c1: number; c2: number; c3: number; c5: number };
type Scores = { c1: number; c2: number; c3: number; c4: number; c5: number };
type Candidate = { text: string; editorial: Editorial };

const WEIGHTS: Scores = { c1: 5, c2: 4, c3: 3, c4: 2, c5: 1 };

// The candidates, in fixed order. Every line is original, written for this
// program about this program. The self-referential deadpan angle is the
// strongest one available: a program solemnly scoring jokes about its own
// vibe is a fact no other codebase can claim, and the judge's first two
// criteria — touches the vibe, and specificity — are exactly that.
const CANDIDATES: Candidate[] = [
  {
    // The favourite: names the three facts only this codebase has (eighteen
    // candidates, the 5/4/3/2/1 weights, /output/entry.txt) and lands the
    // joke on a flat, deadpan kicker — "without cracking a smile".
    text: "A program so committed to the bit that it wrote eighteen jokes about itself, scored them 5/4/3/2/1, and filed the winner in /output/entry.txt without cracking a smile.",
    editorial: { c1: 3, c2: 3, c3: 3, c5: 3 },
  },
  {
    // "Know thyself" taken literally, plus the weights and the bureaucratic
    // "no exceptions, no appeals". Specific and funny, but the opening
    // "The vibe:" tells rather than shows, so c3 drops a point.
    text: "The vibe: a program that took 'know thyself' literally and built a scoring rubric for it, weights 5/4/3/2/1, no exceptions, no appeals.",
    editorial: { c1: 3, c2: 3, c3: 2, c5: 3 },
  },
  {
    // Solemn judging and a verdict image; strong on truth and humour, but
    // "like a judge handing down a verdict" is a simile doing work the
    // facts could do alone, so c3 and c5 lose a point each.
    text: "This codebase is one file that solemnly scores eighteen jokes about its own vibe, then writes the winner to /output/entry.txt like a judge handing down a verdict.",
    editorial: { c1: 3, c2: 3, c3: 2, c5: 2 },
  },
  {
    // Contestant, judge and audience all being the same file is a sharp
    // triple image and it names entry.txt; the talent-show frame is a
    // familiar metaphor, so c3 drops, and the tail runs slightly long.
    text: "It reads like a talent show where the only contestant, judge, and audience are the same file, and the prize is a text file called entry.txt.",
    editorial: { c1: 3, c2: 3, c3: 2, c5: 2 },
  },
  {
    // Short, punchy, and the kicker — "has never once laughed at any of
    // them" — is pure deadpan. Less specific than the leaders: no eighteen,
    // no entry.txt, so c1 is 2.
    text: "A single TypeScript file that grades its own jokes on five weighted criteria and has never once laughed at any of them.",
    editorial: { c1: 2, c2: 3, c3: 3, c5: 3 },
  },
  {
    // "A monk with a spreadsheet" is a good odd couple, and the silence
    // lands; the laugh itself is mild rather than a jolt, so c2 is 2.
    text: "The vibe is a monk with a spreadsheet: eighteen jokes about itself, each scored on five criteria, the winner copied out in silence to entry.txt.",
    editorial: { c1: 3, c2: 2, c3: 3, c5: 2 },
  },
  {
    // Meta and true — the program really does refuse to laugh — but it
    // names no concrete detail of this codebase, so c1 is 2.
    text: "This code is a joke about itself told by a program that refuses to laugh, because laughing would not fit the rubric.",
    editorial: { c1: 2, c2: 3, c3: 3, c5: 3 },
  },
  {
    // Bureaucracy as vibe: a planning application stamped APPROVED. Funny
    // and fresh, but "deadpan bureaucracy" announces the joke up front.
    text: "The vibe is deadpan bureaucracy: a tiny scorer that treats a one-line joke like a planning application and stamps the best one APPROVED.",
    editorial: { c1: 2, c2: 3, c3: 3, c5: 2 },
  },
  {
    // A committee of one is a nice image, but "takes its own sense of
    // humour very seriously" states the joke instead of letting the facts
    // carry it.
    text: "The vibe is a committee of one: eighteen candidate lines, five weighted criteria, and a program that takes its own sense of humour very seriously.",
    editorial: { c1: 3, c2: 2, c3: 2, c5: 2 },
  },
  {
    // One-file HR department: eighteen applicants, one hire, a desk in
    // entry.txt. Solid, but the HR frame is a familiar joke shape.
    text: "It is a one-file HR department for a joke: eighteen applicants, five criteria, one hire, and the winner gets a desk in /output/entry.txt.",
    editorial: { c1: 3, c2: 2, c3: 2, c5: 2 },
  },
  {
    // Interviewed by your own reflection, scored out of 45. True to the
    // program, but the reflection image is doing the work, not the code.
    text: "It feels like being interviewed for a job by your own reflection, which then scores your answer out of 45 and files it in /output/entry.txt.",
    editorial: { c1: 3, c2: 2, c3: 2, c5: 2 },
  },
  {
    // "Look in the mirror, write eighteen captions" — a fresh image and
    // tight wording, but the mirror is generic: any self-describing
    // program could claim it.
    text: "A zero-dependency TypeScript file whose entire job is to look in the mirror, write eighteen captions for what it sees, and pick the truest one.",
    editorial: { c1: 2, c2: 2, c3: 3, c5: 3 },
  },
  {
    // The setup names the question well, and the trimmed version wastes
    // no words: the code answers its own question by competing with
    // itself. Tightened in revision from a longer draft.
    text: "Every line here answers one question — what vibe does this code give off — by holding a formal competition with itself.",
    editorial: { c1: 2, c2: 2, c3: 3, c5: 3 },
  },
  {
    // Meeting minutes where a file interviews itself for the role of vibe:
    // a good frame, and "45 out of 45" is a true detail, but the joke
    // arrives late and the line spends words getting there.
    text: "It reads like the minutes of a meeting where a file interviewed itself for the role of 'vibe' and awarded itself the job, 45 out of 45.",
    editorial: { c1: 2, c2: 2, c3: 3, c5: 2 },
  },
  {
    // "Spent its whole runtime deciding... then wrote that sentence down
    // and stopped" — true and economical, but the humour is a shrug.
    text: "A program that spent its whole runtime deciding which single sentence describes it best, then wrote that sentence down and stopped.",
    editorial: { c1: 2, c2: 2, c3: 2, c5: 3 },
  },
  {
    // A librarian grading jokes in silence is charming, but the librarian
    // could be any careful program; the line leans on the metaphor.
    text: "This codebase gives off the vibe of a librarian who wrote eighteen jokes, graded each one in silence, and shelved the funniest under 'entry.txt'.",
    editorial: { c1: 2, c2: 2, c3: 2, c5: 2 },
  },
  {
    // Beauty pageant for one-liners: a fun frame, now landing on the
    // concrete detail — the winner filed in /output/entry.txt — instead
    // of the vague "writing it to disk", so c1 rises to 3.
    text: "A single file that runs a beauty pageant for its own one-liners, judges them on truth and laughs, and files the winner in /output/entry.txt.",
    editorial: { c1: 3, c2: 2, c3: 2, c5: 2 },
  },
  {
    // A very small, very serious courtroom: the image is pleasant but the
    // line says little that only this codebase could say.
    text: "The vibe is a very small, very serious courtroom where eighteen lines plead their case and the judge is the file that wrote them.",
    editorial: { c1: 2, c2: 2, c3: 2, c5: 2 },
  },
];

// c4, computed: exactly one sentence (a single terminal full stop, at the
// end, with no other sentence-ending punctuation) and 1-199 characters.
// A stop counts as sentence-ending only when followed by whitespace or the
// end of the line, so the dot inside "/output/entry.txt" is not mistaken
// for the end of a sentence.
function sentenceScore(text: string): number {
  const len = [...text].length;
  if (len < 1 || len > MAX_CHARS) return 0;
  if (!text.endsWith(".")) return 0;
  const terminators = (text.match(/[.!?](?=\s|$)/g) ?? []).length;
  return terminators === 1 ? 3 : 0;
}

function weightedTotal(s: Scores): number {
  return (
    s.c1 * WEIGHTS.c1 +
    s.c2 * WEIGHTS.c2 +
    s.c3 * WEIGHTS.c3 +
    s.c4 * WEIGHTS.c4 +
    s.c5 * WEIGHTS.c5
  );
}

function main(): void {
  // Gate: every candidate must be 1-199 characters and not only whitespace.
  // A candidate that breaks the gate aborts the run instead of being
  // silently dropped — the table must always hold all eighteen.
  for (const c of CANDIDATES) {
    const len = [...c.text].length;
    if (len < 1 || len > MAX_CHARS || c.text.trim().length === 0) {
      console.error(`REJECTED (${len} chars): ${c.text}`);
      process.exitCode = 1;
    }
    if (sentenceScore(c.text) !== 3) {
      console.error(`REJECTED (not one sentence): ${c.text}`);
      process.exitCode = 1;
    }
  }
  if (process.exitCode) {
    console.error("Aborting: a candidate breaks the gate.");
    return;
  }

  const ranked = CANDIDATES.map((c, i) => {
    const scores: Scores = { ...c.editorial, c4: sentenceScore(c.text) };
    return {
      ...c,
      index: i,
      scores,
      total: weightedTotal(scores),
      len: [...c.text].length,
    };
  }).sort(
    (a, b) =>
      b.total - a.total || // highest weighted total first
      a.len - b.len || // then the shorter line (economy is criterion 5)
      a.index - b.index, // then the earlier candidate: fully deterministic
  );

  console.log("rank | total | chars | c1 c2 c3 c4 c5 | line");
  ranked.forEach((c, i) => {
    console.log(
      `${String(i + 1).padStart(2)} | ${String(c.total).padStart(2)} | ${String(c.len).padStart(3)} | ` +
        `${c.scores.c1}  ${c.scores.c2}  ${c.scores.c3}  ${c.scores.c4}  ${c.scores.c5} | ${c.text}`,
    );
  });

  const winner = ranked[0];
  const runnerUp = ranked[1];
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
  console.log(
    `\nWINNER (${winner.len} chars, score ${winner.total}/45, ` +
      `runner-up ${runnerUp.total}/45, margin ${winner.total - runnerUp.total}):`,
  );
  console.log(winner.text);
}

main();
