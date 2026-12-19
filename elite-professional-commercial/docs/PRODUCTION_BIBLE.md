# ELiTE professional — "Beyond the Surface"
## Production Bible · 30s flagship film · 3840×2160 · 60 fps · 1,800 frames

---

## 1. Executive creative treatment

An extraordinary world exists beneath the visible surface; ELiTE brings it into focus. The film moves
**mystery → clarity**, **craft → intelligence**, **observation → insight**. The analyzer is introduced
as a sculptural object in darkness, revealed as a precision optical instrument, proven as a connected
intelligent system, and finally returned to its beauty as a hero object. Restraint is the luxury:
one message per frame, the product always the hero.

| Act | Emotion | Frames | Environment |
|---|---|---|---|
| I · The Art of Precision | Intrigue | 0–239 | Obsidian |
| II · Engineered to See More | Fascination | 240–539 | Obsidian optical studio |
| III · The Invisible, Revealed | Discovery | 540–899 | Obsidian → clinical imaging |
| IV · Intelligence, Beautifully Simplified | Trust | 900–1319 | Warm alabaster |
| V · Effortless by Design | Ease | 1320–1619 | Alabaster infinity → obsidian |
| VI · The Definitive Hero | Desire | 1620–1799 | Obsidian hero |

## 2. Director's vision

- **Light describes engineering.** No global illumination flood: a travelling reflection card
  (`lighting/SpecularSweep.ts`) and a matching on-surface highlight band (`shaders/SpecularSweepShader.ts`)
  reveal form one edge at a time.
- **Motion communicates precision.** One motion language (`utils/easing.ts`): premiumReveal
  `[0.16,1,0.3,1]` for arrivals, cinematicGlide for camera, precisionExit for exits, luxurySettle for
  physical placement. No overshoot, no bounce.
- **Typography creates understanding.** Masked line reveals with focus-resolve and tracking convergence;
  3–7 frame stagger.
- **Sound creates emotion; silence communicates confidence.** Frame-accurate cue sheet; a three-note
  mnemonic (B4 → E5 → G♯5) closes the film.

## 3. Frame-accurate storyboard & shot specification

Inclusive start / exclusive end. Scene-local frames in brackets.

### Scene 01 — The Art of Precision (0–240)
| Shot | Frames | Lens | Camera | Light / FX | Copy |
|---|---|---|---|---|---|
| 01A Emerging from darkness | 0–72 [0–72] | 100mm macro | Micro slider across the optical bezel edge | Near-black key; razor champagne reflection travels the rose-gold bezel; sparse dust | — |
| 01B The signature | 72–162 [72–162] | 100mm macro | Glide from cross-button cluster down the handle | Rack focus (96–150) lands on the handle mark; narrow sweep across lettering | — |
| 01C The first reveal | 162–240 [162–240] | 50mm | Draw back to ¾ silhouette, lens-shifted right | Key builds; reflection travels upward (transition) | **Precision. / Magnified.** (176, 6-frame stagger) |

### Scene 02 — Engineered to See More (240–540)
| Shot | Frames | Lens | Camera | Action | Copy |
|---|---|---|---|---|---|
| 02A Optical architecture | 240–330 [0–90] | 70mm | Orbit around the optical head | Head detaches 0.42u along its real −Z attachment axis (268–328) revealing the bayonet mount | — |
| 02B Precision specifications | 330–420 [90–180] | 70mm | Slow orbit hold | SVG callouts anchored to projected 3D points | **50X** HD Optical Magnification · **0mm** Auto-Focus · **720P** CMOS Sensor |
| 02C Dual-spectrum | 420–502 [180–262] | 100mm | Align to optical axis | Head re-seats; 6 white LEDs light at 4-frame pitch (436–456), hold, cross to 6 UV (478–498) | **Dual-Spectrum Illumination** / 6 White LEDs · 6 UV LEDs |
| 02C Push-through | 502–540 [262–300] | 100mm | Push into the glass | Optical match cut: circular aperture from the lens reveals 50X imagery (510–540) | — |

### Scene 03 — The Invisible, Revealed (540–900)
| Shot | Frames | Camera / Layout | Action | Copy |
|---|---|---|---|---|
| 03A Connected instantly | 540–630 [0–90] | 85mm macro on handle, lens-shifted left | WiFi indicator breathes; three cyan arcs; tablet enters right and wakes | **Connected. Instantly.** / Wireless WiFi Connectivity |
| 03B Live imaging | 630–750 [90–210] | Push into tablet → full-frame app | HotMac Intelligence; white/UV split with moving divider | 50X White Light · Surface Visualization / 50X UV Light · UV Visualization |
| 03C Intelligent analysis | 750–900 [210–360] | Zoom to region of interest | Scan line (762–822); four coral rings resolve sequentially (784–820); markers morph into data points; studio warms to alabaster | **See what the eye cannot.** / AI-Powered Scalp Analysis |

### Scene 04 — Intelligence, Beautifully Simplified (900–1320)
| Shot | Frames | Action | Copy |
|---|---|---|---|
| 04A Intelligence matrix | 900–1020 [0–120] | Five cards assemble into an asymmetric bento (7-frame stagger, luxurySettle) | **Five dimensions. / One clearer picture.** |
| 04B Five-point analysis | 1020–1200 [120–300] | Oil Control radial gauge · Pore Clogging follicle field · Scalp Allergy sensitivity indicator · Hair Loss 6-session trend · Hair Density distribution; counters & line draws, 18-frame stagger | — |
| 04C Data to direction | 1200–1320 [300–420] | Cards recede; summary card (82 gauge + 5-axis radar) and recommendation panel; gauge circle expands → match cut | **Personalized Insights. / Tailored Care Recommendations.** |

### Scene 05 — Effortless by Design (1320–1620)
| Shot | Frames | Lens | Action | Copy |
|---|---|---|---|---|
| 05A Weightless elegance | 1320–1410 [0–90] | 85mm | Product floats & rotates in a warm infinity studio; grounded contact shadow | **Just 150g.** / Designed for effortless handling. |
| 05B Cordless freedom | 1410–1500 [90–180] | 85mm | Glide along the base; USB-C port | **400mAh** Rechargeable Battery · **USB Type-C** Charging |
| 05C Designed around you | 1500–1620 [180–300] | 50mm | Acrylic stand appears; analyzer descends and docks (luxurySettle, 1512–1570); light falls to obsidian (1582–1618) | 150g Lightweight · Wireless WiFi · iOS & Android |

### Scene 06 — The Definitive Hero (1620–1800)
| Shot | Frames | Lens | Action | Copy |
|---|---|---|---|---|
| 06A/B Hero portrait + lockup | 1620–1800 [0–180] | 85mm | 35° three-quarter on acrylic, imperceptible dolly-in; single champagne reflection across the handle mark (1634–1704) | **ELiTE professional** (1664) → **AI Smart Wireless Scalp Analyzer** (1690) → **See Beyond the Surface.** (1716). Hold to 1800. |

## 4. Audio timeline & SFX cue sheet

Source of truth: `src/audio/AudioCueSheet.ts` (shared by the mix and the synthesiser).
Score narrative: Act I sub-bass E1 + glass harmonics → Act II/III precise 8th-note arpeggio over
Em(add9) / Cmaj7 → Act IV warm Gmaj7 → Am9 → Act V airy Cmaj9 with air bed → Act VI E-major resolution
under the B4–E5–G♯5 mnemonic.

| Frame | Time | Cue | Note |
|---:|---:|---|---|
| 0 | 0:00.00 | sub-swell | Sub-bass from darkness |
| 8 | 0:00.13 | shimmer | First bezel reflection |
| 72 | 0:01.20 | glass-resonance | Button macro |
| 126 | 0:02.10 | logo-tone | Rack focus lands |
| 268 | 0:04.47 | mech-separate | Optical head detaches |
| 336/348/360 | 0:05.60 | ui-place ×3 | Callouts |
| 436–456 | 0:07.27 | led-tick-1…6 | White LEDs |
| 474 / 478 | 0:07.90 | spectral-sweep / led-uv | White → UV |
| 500 / 532 | 0:08.33 | lens-rise / lens-impact | Push-through |
| 548 / 558 / 610 | 0:09.13 | connect-pulse / transmission / connect-confirm | WiFi |
| 640 | 0:10.67 | whoosh-push | Into tablet |
| 762 | 0:12.70 | scan | Scan line |
| 784–820 | 0:13.07 | analysis-tone ×4 | Areas of interest |
| 858 | 0:14.30 | data-morph | Markers → data |
| 922–950 | 0:15.37 | ui-place ×5 | Cards placed |
| 1018–1090 | 0:16.97 | data-note-1…5 | Five dimensions resolve (E-major pentatonic) |
| 1226 | 0:20.43 | summary-resolve | Gauge resolves |
| 1294 | 0:21.57 | whoosh-soft | Match cut |
| 1322 / 1410 / 1512 | 0:22.03 | air-move / tactile-click / air-move | Weightless |
| 1570 | 0:26.17 | acrylic-contact | Docking |
| 1582 | 0:26.37 | transition-tone | Light change |
| 1634 | 0:27.23 | shimmer | Final reflection |
| 1664 | 0:27.73 | brand-signature | Mnemonic |

Mix: 48 kHz / 24-bit stereo. Every stem is peak-normalised (−3 dBFS) through a soft limiter;
the score is mastered to −4 dBFS peak. For broadcast delivery, loudness-normalise the final mix
(e.g. −16 LUFS integrated for digital, −1 dBTP), see README.

## 5. Voice-over (Version B — optional)

Calm, intimate, understated. Leave silence between statements.

| Timecode | Line |
|---|---|
| 00:00–00:04 | "Precision. Magnified." |
| 00:04–00:09 | "Fifty times closer. In two spectrums of light." |
| 00:09–00:15 | "Reveal details beyond the visible." |
| 00:15–00:22 | "Five dimensions of analysis. Personalized insights, beautifully simplified." |
| 00:22–00:27 | "Remarkably light. Effortlessly connected." |
| 00:27–00:30 | "ELiTE. See beyond the surface." |

Record as one 30.0 s 48 kHz WAV aligned to these timecodes → `public/audio/voice-over.wav`,
then render with `--props='{"voiceOver":true,"assetMode":"procedural"}'` (score ducks ~5 dB).

## 6. Claims & compliance review (must clear before publication)

| Item | Status in build | Action |
|---|---|---|
| 50X, 720P CMOS, 6 white + 6 UV LEDs, WiFi, iOS & Android, 150g | From supplied product cards | Verify against manufacturer spec sheet |
| "0mm Auto-Focus" | From brief | **Verify wording** with manufacturer |
| 400mAh battery, USB Type-C | From brief | Verify; fast-charging deliberately NOT claimed |
| "Scalp Allergy", "Hair Loss" feature names | Manufacturer names preserved | Visuals are non-diagnostic (sensitivity indicator, trend); legal to confirm no medical claim |
| Analysis values (62, 18 %, Mild, Stable, 142/cm², score 82) | **Demonstration data**, labelled on screen | Replace with approved sample output |
| Microscopic scalp imagery | **Illustrative / procedural**, labelled on screen | Replace with approved product-captured scans |
| ELiTE wordmark | Vector-traced from the supplied logo (`public/branding/elite-logo-source.png`) | Swap for the master vector file if the brand has one |
| HotMac Intelligence app UI | Designed interface, not screenshots | Replace with approved app screenshots or obtain sign-off |
| Product geometry | Procedural digital twin from reference photos | Replace with CAD/GLB (Mode A) |

## 7. Responsive deliverables

| Composition | Resolution | Duration | Notes |
|---|---:|---:|---|
| EliteProfessionalCommercial | 3840×2160 | 30s | Flagship master |
| EliteProfessional-FHD | 1920×1080 | 30s | |
| EliteProfessional-Vertical | 1080×1920 | 30s | Recomposed: lens shift, stacked type, 2-col bento |
| EliteProfessional-Feed | 1080×1350 | 30s | Recomposed |
| EliteProfessional-Square | 1080×1080 | 30s | Recomposed |
| EliteProfessional-15s | 1920×1080 | 15s | Reveal → LEDs → scan → dashboard → hero |
| EliteProfessional-6s-Bumper | 1920×1080 | 6s | Silhouette → dual spectrum → lockup |
| EliteProfessional-HeroLoop | 1920×1080 | 10s | Seamless turntable loop (frame 600 ≡ frame 0), muted |

Compact formats are **recomposed, not cropped**: the camera widens its vertical FOV toward the short
side (`camera/projection.ts`), uses per-shot compact lens shifts, and every overlay switches to a
stacked layout via `useLayout()`.

## 8. Quality-assurance checklist

Product fidelity
- [x] One shared digital twin (`product/EliteAnalyzer.tsx`) used in every scene — geometry cannot drift
- [x] Branding "ELiTE professional" conformed to the handle surface beneath the cross cluster; never mirrored
- [x] Exactly 12 LEDs: 6 white (even) + 6 UV (odd), 30° pitch (`product/LEDArray.tsx`)
- [x] Rose gold: metalness 1, roughness 0.2, champagne-tinted reflections; pearl: metalness 0, roughness 0.34
- [ ] Geometry signed off against CAD (Mode A)

Cinematography & motion
- [x] Every move is a named, eased shot in `camera/CameraPaths.ts`; no random spins, no roll
- [x] Rack focus (Scene 01), lens push-through (02), optical match cut (02→03), data morph (03→04), gauge match cut (04→05), studio light change (05→06)
- [x] HUD callouts project from 3D anchors every frame — they stay locked to geometry
- [x] Typography readable without pausing (≥ 1.3 s hold on every line)

Technical
- [x] `tsc` passes; all animation from `useCurrentFrame()`; no `Date.now()`, no `Math.random()` (seeded PRNG only), no `useFrame`
- [x] Environment PMREM rebuilt from frame-derived parameters → identical in sequential and parallel renders
- [x] Fonts gated with `delayRender` before any canvas texture is drawn
- [x] 1,800 frames exactly; scenes abut with no overlap or gap
- [x] Audio cues frame-aligned from a single cue sheet
- [ ] Final loudness normalisation for the destination platform
