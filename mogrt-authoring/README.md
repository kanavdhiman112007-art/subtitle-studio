# MOGRT Authoring — Subtitle Studio

We build our own caption MOGRTs to escape AEJuice limitations
(broken "Word Start Time" per-word recolor, etc.) and gain full
control over the animation + exposed properties.

## Three paths (in order of power / complexity)

### 1. Remotion (programmatic React video) — `../remotion/`
- Status: installed, not wired
- Output: rendered MP4/MOV with alpha, NOT a MOGRT
- Pros: total animation control, easy to iterate on
- Cons: text is baked into the video, no in-Premiere font editing

### 2. Premiere-native (this folder, `premiere-scripts/`)
- Status: scaffolded
- Output: lightweight `.mogrt` (no AE rendering)
- Pros: no AE needed at runtime, fast playback, native to Premiere
- Cons: limited animation system, harder to script keyframes
- API: `seq.exportAsMotionGraphicsTemplate(filePath, sourceClip)`
       + `ProjectItem.setMotionGraphicsTemplateProperty(name, value)`

### 3. After Effects scripting (this folder, `ae-scripts/`)
- Status: scaffolded (`build-caption-mogrt.jsx`)
- Output: full-featured `.mogrt` (compiled AE project)
- Pros: every animation AE supports, mature workflow
- Cons: requires AE installed at AUTHOR time (already true: AE 2023 present)
- API: `comp.exportAsMotionGraphicsTemplate(showDialog, outputPath, overwriteIfExists, addToLibrary)`

## Recommended next step

Author ONE high-quality caption MOGRT via path 3 (AE) that has:
- Text source field (the caption text)
- Font Family + Style pickers (linked to text layer's font)
- Bold / Italic toggles
- Font Size slider
- Primary text color
- Highlight color (for the currently-spoken word)
- Per-word reveal/highlight animation (driven by AE expressions that
  read per-character timing from a "Word Timings" string field)

Save as `output/SubtitleStudioCaption.mogrt`. Add it to the
Styles tab `STYLE_PRESETS` list as the new default for animated
captions, replacing the broken AEJuice templates.

## Files

- `README.md` — this file
- `ae-scripts/build-caption-mogrt.jsx` — runs in AE, builds the MOGRT
- `premiere-scripts/export-selected-as-mogrt.jsx` — helper that exports
  the currently-selected Premiere graphic clip as a .mogrt
- `output/` — generated .mogrt files land here
