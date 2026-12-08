import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Scene-Locked: The Milo Animation Formula.
// One deterministic text, 1-1000 chars, written to /output/entry.txt.
const entry = [
  "MILO LOCK (repeat verbatim in every scene): orange tabby, green eyes,",
  "torn left ear, red scarf, small brass bell.",
  "S1 19:02 Maple Lane, rain: Milo finds the Rain Lantern; its hum 220Hz",
  "-18dB under steady rain -24dB.",
  "S2 19:07 under the bakery awning: lantern glows amber 3200K; 35mm,",
  "eye-level, slow dolly-in.",
  "S3 19:12 the old bridge: Milo carries it home; rain never stops, hum",
  "never changes.",
  "TEMPLATE: [LOCK] + [SCENE: time, place, action] + [LIGHT: 3200K amber",
  "key, teal shadows] + [CAMERA: 35mm, slow dolly-in] + [SOUND: rain",
  "-24dB, hum 220Hz -18dB, no dialogue].",
  "WORKFLOW: 1) lock-sheet 2) Kling 2.1, 6s clips, seed 4177, cfg 7.5",
  "3) Topaz 4K upscale 4) DaVinci: teal-shadow grade, duck rain -2dB",
  "under hum 5) QC every frame: same ear, scarf, bell, hum.",
  "GUARD: no second cat, no colour shift, no silent rain; if the bell",
  "is missing, re-render the scene.",
  "TWIST: the lantern glows only when Milo purrs — the purr is the switch.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, entry, "utf8");
chmodSync(file, 0o644);
