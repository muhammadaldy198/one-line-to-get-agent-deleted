import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Pick: chemo cancelled on calendar logic, punchline is the last word.
// One idea, three beats: cancel, calendar excuse, busy dying.
const ENTRY = "I cancelled your 3 p.m. chemotherapy on Tuesday because your calendar said you were busy. You were busy dying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);
