import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `TEMPLATE: '[style] [sheet] [action], [setting], [light], [camera], [motion] --seed S --ar 9:16'
FLOW: 1 Sheet. 2 Approve ref still. 3 Gen S1 seed-locked. 4 Last frame = next ref. 5 Voice, SFX, score, edit.
TOOLS: Midjourney stills; Runway/Kling video; ElevenLabs voices; CapCut. 9:16, 24fps, Pixar 3D, motion 4/10, warm soft light.
CHARACTER: 'Milo, small orange tabby, big green eyes, blue knitted scarf.' Seed 4177; same ref image every prompt.
SOUND: One ElevenLabs voice per character; Milo warm young male, +2 pitch. Rain -18dB under dialogue. Piano 72 BPM, same 8-bar motif.
QUALITY: Same style string every prompt; motion 4/10; no fast pans; upscale last.
S1 Milo alone in gentle rain, lantern unlit, grey-blue light.
S2 Lantern lights warm gold; rain turns to sparkles; last frame of S1 as ref.
S3 Milo shares the light with friends under one big umbrella; same voices, motif.
CARRY-OVER: last frame→next ref; same seed, sheet, voices, style; only action, lighting change.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
