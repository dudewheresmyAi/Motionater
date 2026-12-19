# ELiTE professional — "Beyond the Surface"

30-second flagship product film for the **ELiTE professional AI Smart Wireless Scalp Analyzer**,
built as real code: **Remotion + React Three Fiber (Three.js) + TypeScript**. Every frame, camera
move, reflection, LED, HUD line and sound cue is deterministic and frame-accurate.

- 3840×2160 · 60 fps · 1,800 frames (plus FHD, 9:16, 4:5, 1:1, 15s, 6s and a seamless hero loop)
- Procedural digital twin of the product (Mode B) — swaps to a manufacturer GLB (Mode A)
- Original procedural score, 3-note sonic mnemonic and 35 sound effects (generated locally)

Full creative treatment, storyboard, shot list, cue sheet, VO script, claims review and QA:
**[docs/PRODUCTION_BIBLE.md](docs/PRODUCTION_BIBLE.md)**

---

## Quick start

```bash
npm install
npm run audio      # synthesise score + SFX into public/audio (already committed)
npm run dev        # Remotion Studio: preview, scrub, edit
```

## Render

| Command | Output |
|---|---|
| `npm run render:4k` | 4K ProRes 422 HQ mezzanine master |
| `npm run render:4k:mp4` | 4K H.264 |
| `npm run render:fhd` | 1080p H.264 |
| `npm run render:vertical` / `render:feed` / `render:square` | 9:16 · 4:5 · 1:1 recomposed films |
| `npm run render:15s` / `render:6s` | Performance ad · bumper |
| `npm run render:loop` | Website hero loop (muted, seamless) |
| `npm run render:vo` | Version B with narration (needs `public/audio/voice-over.wav`) |

All outputs go to `renders/`. H.265: add `--codec=h265`.

**Speed:** `remotion.config.ts` uses the `swangle` (CPU) WebGL renderer so renders work anywhere,
including headless CI (~0.5–2 s/frame at 1080p). On a machine with a GPU, pass `--gl=angle` for a
large speed-up. Increase `--concurrency` to your core count.

**Loudness:** for platform delivery, normalise the final mix, e.g.

```bash
ffmpeg -i renders/elite-professional-1080p.mp4 -c:v copy -af loudnorm=I=-16:TP=-1:LRA=11 -ar 48000 renders/elite-professional-1080p-loud.mp4
```

## Project structure

```
src/
  Composition.tsx        Master timeline (6 scenes) + audio
  Root.tsx               All compositions: master formats, cutdowns, isolated scenes
  scenes/                Scene1Reveal … Scene6HeroLockup
  product/               Digital twin: body, rose-gold trim, cross buttons, branding,
                         optical head, lens, 12-LED array, WiFi LED, acrylic stand, stage
  camera/                Shot choreography, lens presets, rack focus, 3D→2D projection
  lighting/              PMREM studio of animated reflection cards, softbox rig, sweeps
  materials/             PBR definitions: pearl polymer, rose gold, optical glass, acrylic
  shaders/               Specular-sweep band, optical-coating interference
  interface/             HotMac tablet, procedural 50X scans, comparison, markers,
                         bento dashboard, gauge, radar, recommendations, callouts
  typography/            Cinematic headline, technical label, pill, brand lockup
  effects/               Grain, vignette, bloom, dust, wireless arcs, scan line
  transitions/           Optical match cut, push-through, data morph, studio light change
  audio/                 Cue sheet (single source of truth), SFX placement, master mix
  variants/              Cutdowns (15s, 6s) and hero loop
  utils/                 Timeline constants, easing curves, seeded RNG, layout, assets
scripts/generate-audio.ts  Deterministic synthesiser for score + mnemonic + SFX
docs/PRODUCTION_BIBLE.md   Treatment, storyboard, shot spec, cue sheet, VO, QA
```

Timing lives in `src/utils/constants.ts` (`SCENES`), camera moves in `src/camera/CameraPaths.ts`,
copy in `COPY` (same file), and sound in `src/audio/AudioCueSheet.ts`.

## Asset modes & replacing placeholders

| Placeholder (Mode B) | Replace with (Mode A) | Where |
|---|---|---|
| Procedural product geometry | Manufacturer GLB | `public/models/elite-analyzer.glb`, then `DEFAULT_ASSET_MODE = "production"` |
| Traced ELiTE logo (`src/branding/eliteLogo.ts`) | Master vector logo | `public/branding/` → `typography/BrandLockup.tsx`, `utils/canvasTextures.ts` |
| Illustrative procedural scans | Product-captured 50X scans | `public/scans/` → `interface/ScanComparison.tsx` |
| Demonstration analysis values | Approved sample output | `interface/BentoGrid.tsx` (`ANALYSIS`) |
| Procedural score & SFX | Licensed music / sound design | `public/audio/` (same filenames) |
| Voice-over | Recorded VO | `public/audio/voice-over.wav` |

Simulated imagery and demonstration data are **labelled on screen**. Review the claims table in the
Production Bible before publishing anything.

## Engineering rules (enforced throughout)

- All motion derives from `useCurrentFrame()`; no `useFrame`, no `Date.now()`, no `Math.random()`.
- Procedural randomness uses a seeded PRNG (`utils/seededRandom.ts`).
- The studio environment map is rebuilt from frame-derived parameters, so parallel/out-of-order
  rendering is identical to sequential playback.
- Fonts are loaded and awaited (`delayRender`) before any text is drawn into WebGL textures.
- GSAP was not needed: Remotion's `interpolate` + `Easing.bezier` provide deterministic curves.
