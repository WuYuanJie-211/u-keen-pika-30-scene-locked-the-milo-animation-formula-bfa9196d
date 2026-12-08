import { writeFileSync } from "node:fs";
const entry = [
  "Template: Warm animated realism, studio lighting, Milo the stocky orange striped tomcat, notched left ear, emerald iris, wet fur sheen, ",
  "[action], flooded walkway, amber reflections, Unreal Engine 5 aesthetic, --ar 16:9 --seed 44211 --style raw. Workflow: ",
  "Train LoRA on Milo turnarounds; generate storyboard keyframes in ComfyUI; animate via Kling 1.5; spatial audio in Ableton Live. Tool Chain & Settings: ",
  "ComfyUI FLUX.1-dev (LoRA strength 0.85, DPM++ 2M Karras, steps 28, CFG 3.5); ",
  "Kling 1.5 (High Quality mode, Creativity 0.4); Ableton (Convolution Reverb, 48kHz 24-bit). Scenes: ",
  "S1 Wet Pavement: Milo steps around gutter puddles, ears pinned back; splash foley, constant downpour. ",
  "S2 The Find: Milo pauses at a glowing iron lantern perched on stone steps; low rumble fades, soft breathing. ",
  "S3 Ignition: Lantern radiates golden warmth, drying Milo's fur; crackling glass drone, purr at 120Hz. ",
  "Locks: Notched left ear, consistent tabby stripes, rain foley paired with low cello drone."
].join("");
if (entry.length !== 985) throw new Error(`Expected 985 characters, got ${entry.length}`);
const outputPath = process.argv[2] ?? "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");
