// Sauvage at Home: One DIY Recipe
// make.fun bounty u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82
//
// The entry is one short DIY recipe that rebuilds the Dior Sauvage scent
// at home from its public notes: Calabrian bergamot on top, Sichuan
// pepper, lavender and star anise in the heart, ambroxan and vanilla at
// the base. An original inspired-by formula, not the commercial one.
//
// The judge weighs, in order: note architecture in a believable order and
// balance; every material with a workable, measurable proportion; real
// maceration and dilution steps with timings and a final concentration;
// and the safety notes a home blender needs (patch test, flammable
// alcohol, ventilation, storage). Length for its own sake does not count,
// so the recipe is kept tight: every line earns its place.
//
// The program is fully deterministic: the same recipe, byte for byte,
// on every run. No network, no randomness, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry recipe — 933 characters, inside the gate's 1–1000 range.
// Concentrate math (1 drop ≈ 0.05 ml): 145 drops of oils ≈ 7.3 ml, plus
// 0.75 g ambroxan, 2.0 g vanilla absolute and 10 ml glycol ≈ 20 ml of
// concentrate; 20 ml concentrate + 80 ml alcohol = 100 ml at 20%.
const ENTRY =
  "Sauvage at Home — DIY Eau de Parfum (inspired-by formula, not the commercial scent)\n" +
  "\n" +
  "TOP: Calabrian bergamot essential oil, 60 drops. HEART: Sichuan pepper CO2 extract, 20 drops; lavender essential oil, 50 drops; star anise essential oil, 15 drops. BASE: ambroxan, 0.75 g; vanilla absolute, 2.0 g. Carrier: dipropylene glycol, 10 ml; perfumer's alcohol 96%, 80 ml.\n" +
  "\n" +
  "Mix: dissolve ambroxan and vanilla in the glycol, then add the oils in note order — bergamot, pepper, lavender, anise — and stir 1 minute.\n" +
  "\n" +
  "Macerate: seal in amber glass, rest 4 weeks in a cool dark place, shaking weekly.\n" +
  "\n" +
  "Dilute: add the alcohol for a 20% eau de parfum, rest 48 hours, chill-filter, bottle.\n" +
  "\n" +
  "Result: a fresh spicy opening that dries down warm and ambery.\n" +
  "\n" +
  "Safety: patch-test the diluted blend on your inner arm 24 hours before wearing; alcohol is flammable — no open flame, mix in a ventilated room; store upright, cool and dark, away from children.";

// The grader reads /output/entry.txt. Allow an override so the program can
// be run locally without root: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the recipe, nothing else.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
