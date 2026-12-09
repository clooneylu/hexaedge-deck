# HexaEdge deck: "Start with your top 15% of customers"

A 10-minute, six-presenter HTML presentation for the CMO and the Webmaster (14 main slides + 5 appendix slides), plus `deck.pdf` for course submission.

## Online version

- Slide deck: https://clooneylu.github.io/hexaedge-deck/
- Presenter script, 11 minutes: https://clooneylu.github.io/hexaedge-deck/HexaEdge_presenter_script_11min.html
- Numbers explained: https://clooneylu.github.io/hexaedge-deck/HexaEdge_numbers_explained.html
- Presenter script, 12 minutes: https://clooneylu.github.io/hexaedge-deck/HexaEdge_presenter_script.html
- PDF: https://clooneylu.github.io/hexaedge-deck/deck.pdf

## Presenting

Open `index.html` in Chrome (double-click works: it runs from `file://`, fully offline). Or serve the folder:

```bash
npx serve .
```

Press **F** for fullscreen. The stage is a fixed 1600×900 canvas that scales to any screen.

| Key | Action |
|---|---|
| → / Space / Enter / click | Next step (the first press finishes a running animation), then the next slide |
| ← | Previous step (jumps straight to that step's end state) |
| N | Speaker notes: speaker label, step name, suggested time |
| F | Fullscreen |
| G | Overview of all slides, including the appendix (click a card to jump) |
| Home / End | First slide / last main slide |
| Esc | Close the overview |

The main deck stops at slide 14. Appendix slides 15-19 are not presented; open them from the overview (G).

Interactive elements do not advance the slide when clicked:
- slide 7: click a band to open or close it;
- slide 9: drag the lift slider (10%, 15%, 20%); click the teal bar to show the arithmetic;
- slide 10: click "Monthly job" for the fallback;
- slide 11: click the switch on the mock page.

### Slide 4, Customer A (5 steps, about 2 minutes)

Persona → one press for the whole scene (about 9 s): a camera move over three stills (she stands at her desk, later sits at her laptop, close-up of the screen), a search page where "yourstore" is typed, the "today" page loads on the screen and the camera moves into it → hit-rate bar 0.36% → tiles flip to her own items, 3.33%, "about 9×", title appears → sales chart. Press → once per step; a press during the scene jumps to its end.

### URL options

| URL | What it does |
|---|---|
| `index.html?slide=7&step=end` | Deep link (steps count from 1; `end` = final state). The address bar updates as you go, so reloading keeps your place. |
| `index.html?print` | Every slide in its final state, stacked, no animation (this is what the PDF uses) |
| `index.html?reduced` | Same as the OS "reduce motion" setting: every step jumps to its end state |

## Team documents

Open these in any browser (they work offline):
- `HexaEdge_presenter_script.html`: what to say on each slide, about 12 minutes in total, with a cue for every press of → that starts the next animation, the optional on-screen clicks (slides 7, 9, 10, 11), a running clock, and a short Q&A map to the appendix slides.
- `HexaEdge_presenter_script_11min.html`: the same script cut to about 11 minutes, with the current speaker split: Speaker 1 slides 1 to 3, Speaker 2 slides 4 and 5, Speaker 3 slides 6 and 7, Speaker 4 slides 8 and 9, Speaker 5 slides 10 and 11, Speaker 6 slides 12 to 14. The speaker labels in the deck's notes (N) follow this split. The 12-minute file keeps the earlier split (Speaker 2 slide 4 only, Speaker 3 slides 5 and 6, Speaker 4 slides 7 to 9).
- `HexaEdge_numbers_explained.html`: every number on the slides, how it is calculated, where its inputs come from, and why we chose it.

## Slide 4 camera (the three stills)

Slide 4 no longer uses video. `assets/web/shot3.jpg`, `shot4.jpg` and `shot5w.jpg` (the close-up, widened with blurred margins) are moved with CSS transforms; the screen corners in `shot4` and `shot5w` and the camera path are set at the top of `js/slides.js` (`CAM4`). If you replace the images, update those corner coordinates. The original videos are still in `asset/` but are not published.

## Exporting the PDF

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
node export_pdf.mjs
```

This writes `deck.pdf` (one 1600×900 page per slide, 22 pages: slide 4 is exported as four keyframes, 4a-4d, so a reader can follow the story) and refreshes the overview thumbnails in `assets/thumbs/`. Add `--offline` to block every network request during export and list any that were attempted. `node_modules/` is only needed for exporting; you can delete it afterwards.

## Filling in the placeholders

Placeholders are shown in square brackets with a dashed outline. They are deliberately visible.

| Placeholder | Where | How to fill |
|---|---|---|
| `[Speaker 1]` … `[Speaker 6]` | notes panel only | Edit `speaker:` in `js/slides.js` |
| `[timing to confirm]`, `[change owner: name]`, `[owner]`, `[draft]` | slide 12 | Edit `index.html` (section 12) |
| `[limit to confirm]`, `[list to confirm]` | slide 11 | Edit `index.html` (section 11) |
| `[proposed fallback, to confirm]`, `[proposal, to confirm]` | slide 10 | Edit `index.html` (section 10) |
| `[to confirm]` | appendix 18 | matching rule |
| `[result to add]` | appendix 19 | planned check: pick on 2021, measure 2022 |
| heatmap | appendix 16 | Drop `assets/stability.png` in; it appears automatically next to the three numbers |

The logo and the six team photos are filled in (taken from slide 2 of the team's PowerPoint; see `assets/manifest.json`). To replace one, overwrite `assets/logo.png` or `assets/team/<name>.jpg` (a `.png` with the same name also works; a missing file falls back to the `[photo]` / `[HexaEdge logo]` placeholder).

After any change, re-run `node export_pdf.mjs` to refresh the PDF. Before publishing a change, also bump the `?v=` tag on the CSS and script links at the top and bottom of `index.html`, so browsers that cached the old files load the new ones.

## Files

```
index.html            the deck (all 19 slides)
css/deck.css          design tokens ("Night shift") and layout
js/engine.js          slide engine: steps, keys, notes, overview, deep links, print mode
js/slides.js          per-slide motion (GSAP timelines), speaker notes, charts
js/field.js           the 200-dot customer field (1 dot = 5,000 customers), GSAP Flip
js/homography.js      4-point homography → CSS matrix3d for the laptop screen
js/art.js             generic product drawings (from reference/opening_sequence_preview.html)
vendor/               gsap 3.15.1 (+ Flip), echarts 6.1.0, copied from npm
fonts/                Sora 600/700, DM Sans 400/500/700 (woff2, from @fontsource, OFL)
assets/               images, web/ (deck-sized copies and the slide 4 stills), team/, manifest.json, thumbs/
export_pdf.mjs        Playwright PDF export
deck.pdf              exported deck
numbers.md            every number on every slide with its source line
HexaEdge_numbers_explained.html   team guide: how every number is calculated, where its inputs come from, and why we use it
HexaEdge_presenter_script.html    12-minute presenter script with every click cue (type speaker names at the top)
HexaEdge_presenter_script_11min.html  11-minute version, current speaker split
asset/                the original files as delivered (untouched; assets/ holds copies)
```

## Notes on the assets

See `assets/manifest.json`. In short: all images are square (1:1), not 16:9. On slide 4 they fill the stage and the camera pushes in; the close-up of the screen is widened with blurred margins so it covers the stage. The standing shot is in daylight and the seated shots at night, in a different-looking room; the crossfade covers this. `img2_room.png` shows a different room and is not used.
