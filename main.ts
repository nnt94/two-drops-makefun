// Entry for make.fun: "Two Drops Left: The Passive-Aggressive
// Coffee Machine Note" (slug
// u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98).
// Gate from the kit: write UTF-8 text of 1-180 characters, not
// only whitespace, to /output/entry.txt. Judge: workplace satire
// editor, criteria in order — (1) a passive-aggressive one-line
// note taped to a shared coffee machine about the two drops,
// (2) instant laugh on first read, (3) razor-sharp office satire
// with polite surface and a recognisable sting, (4) clear and
// tight, easy to picture above the pot, (5) specific and fresh,
// turning the two drops into the detail that cuts.
//
// Candidates drafted and scored on those criteria:
//   A KPI loophole: "Thank you for leaving two drops — not quite
//      coffee, but technically not empty, so congratulations on
//      meeting the KPI." The sting is the motive it politely
//      assigns: the pot was not left empty, it was left
//      *technically* not empty, so no refill duty triggered.
//      Office satire everyone recognises, lands in one read.
//   B sharing: "Thanks for the two drops — I've forwarded them
//      to the whole team, since apparently we're sharing."
//      Forwarding is a nice office verb, but two drops cannot
//      be forwarded and the picture blurs; weaker than A.
//   C ant espresso: "Lovely, two drops: an espresso for an ant,
//      and the rest of us can just watch it enjoy itself."
//      Cute, but the ant is stock whimsy, not office satire,
//      and criterion 3 outranks cuteness.
//   D museum exhibit: "Please don't refill — the two drops are
//      now an exhibit on how close we came to having coffee."
//      Fresh, but longer to unpack and the culprit escapes;
//      the note scolds the next person, not the leaver.
//   E award: "Whoever left two drops, please collect your award
//      for Most Coffee Saved by Doing Nothing." The who-did-this
//      frame the brief's field will crowd; also "award" notes
//      are a stock break-room genre. Killed.
//   F out of office: "The pot is out of office with two drops
//      left; for urgent coffee, please make your own." Neat
//      format joke, but it lets the leaver vanish entirely and
//      the laugh is about email, not about them.
//
// Chosen mechanism: A. It avoids the generic thanks-for-nothing
// and who-did-this frames: instead of complaining, the note
// congratulates, and the congratulation is the accusation —
// two drops is exactly enough to dodge the refill rule.
// Title names the mechanism: "Technically Not Empty".

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

// Revision 1 after v1 ran at 117/180: v1 explained the joke
// ("not quite coffee, but... congratulations on meeting")
// instead of letting it snap. Rebuilt around the repeated
// "technically": the first one states the loophole, the second
// spends it — nobody has to make coffee. That consequence was
// only implied in v1; making it explicit is what a coworker
// reading the note above an empty-feeling pot actually feels.
// "KPI met, team!" replaces the longer congratulations clause
// with break-room cheer, which is the polite surface criterion
// 3 wants, and the whole line got shorter, not longer.
//
// Revision 2: revision 1 said "leaving two drops" without saying
// where, relying on the note's placement to supply the pot.
// Criterion 1 is judged on the text alone, and a rival note
// naming the pot reads more concretely taped above it, so
// "in the pot" goes back in — eleven characters buying the
// exact picture. Kept "Thanks" over "Thank you so much": the
// extra gratitude reads sarcastic-first and blurs the polite
// surface; the sting should arrive at "technically", not at
// the greeting. Also added a self-check that the shipped line
// still names the two drops and the pot, so a future edit
// cannot silently drift off-brief.
const MAX_CHARACTERS = 180;
const LINE =
  'Thanks for leaving two drops in the pot: technically not empty, so technically nobody has to make coffee. KPI met, team!';

function validateEntry(text: string): number {
  const count = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > MAX_CHARACTERS) {
    throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${count}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error('entry must not be only whitespace or carry edge whitespace');
  }
  if (/[\n\r]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (/ {2,}/.test(text)) {
    throw new Error('entry must not contain consecutive spaces');
  }
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error('entry must not contain control characters');
  }
  if (/[\u00a0\u200b-\u200d\ufeff]/.test(text)) {
    throw new Error('entry must not contain invisible whitespace');
  }
  if (!text.includes('two drops') || !text.includes('pot')) {
    throw new Error('entry must name the two drops in the pot');
  }
  return count;
}

const count = validateEntry(LINE);
const outPath = process.env.ENTRY_OUT ?? '/output/entry.txt';
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + '\n', 'utf8');
const written = readFileSync(outPath, 'utf8');
if (written !== LINE + '\n') {
  throw new Error(`read-back mismatch at ${outPath}: ${JSON.stringify(written)}`);
}
validateEntry(written.replace(/\n$/, ''));
console.log(LINE);
console.log(`(${count}/${MAX_CHARACTERS} characters, 1 line)`);
