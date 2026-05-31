// export-selected-as-mogrt.jsx
//
// PURPOSE
//   Premiere-native MOGRT authoring path (option 2). Run this from
//   Premiere's File → Scripts → Run Script File…, with a single graphic
//   clip selected on the timeline. The script exports that graphic clip
//   as a `.mogrt` into the Subtitle Studio mogrt-authoring/output folder.
//
//   This is the "no After Effects required" path — Premiere builds a
//   lightweight MOGRT from any title/graphic clip you've already created
//   manually in the Essential Graphics panel.
//
// WORKFLOW (manual, then export)
//   1. In Premiere, use the Type tool (T) to create a caption-style title
//      on the timeline. Style it (font, color, position).
//   2. Open Window → Essential Graphics → Edit tab. Drag the controls you
//      want exposed (Font, Color, etc.) into the "Edit" panel via the +
//      icons next to each property.
//   3. Select that single graphic clip on the timeline.
//   4. Run this script. The .mogrt lands in the output folder.
//   5. Copy/move it to %APPDATA%\Adobe\Common\Motion Graphics Templates\
//      and add to STYLE_PRESETS.
//
// API REFERENCE
//   `Sequence.exportAsMotionGraphicsTemplate(outputPath, sourceTrackOrClip,
//     destination?, isOverwrite?, getResult?)`
//   Behaviour varies by Premiere version. PP 2022+ accepts a folder path
//   and uses the clip name as the file basename.

(function () {
  if (!app || !app.project) { alert("No Premiere project open."); return; }
  var seq = app.project.activeSequence;
  if (!seq) { alert("No active sequence."); return; }

  // ── Find the single selected clip ─────────────────────────────────────
  var sel = [];
  try { sel = seq.getSelection() || []; } catch (e) {}
  if (sel.length === 0) {
    alert("Select one graphic clip on the timeline, then run again.");
    return;
  }
  if (sel.length > 1) {
    alert("Select exactly ONE graphic clip (you selected " + sel.length + ").");
    return;
  }
  var clip = sel[0];

  // ── Find which video track the clip lives on (1-based) ────────────────
  var trackIndex = -1;
  for (var t = 0; t < seq.videoTracks.numTracks; t++) {
    var tr = seq.videoTracks[t];
    if (!tr || !tr.clips) continue;
    for (var c = 0; c < tr.clips.numItems; c++) {
      if (tr.clips[c] === clip) { trackIndex = t; break; }
    }
    if (trackIndex >= 0) break;
  }
  if (trackIndex < 0) { alert("Selected clip isn't on a video track."); return; }

  // ── Output path ───────────────────────────────────────────────────────
  var outDir = "E:/AgentHub/projects/subtitle-studio/mogrt-authoring/output";
  var outFolder = new Folder(outDir);
  if (!outFolder.exists) outFolder.create();

  // Sanitize clip name into a filename
  var baseName = String(clip.name || "Untitled").replace(/[\\\/:*?"<>|]/g, "_");
  var outFile  = outDir + "/" + baseName + ".mogrt";

  // ── Export ────────────────────────────────────────────────────────────
  try {
    if (typeof seq.exportAsMotionGraphicsTemplate !== "function") {
      alert("This Premiere version doesn't expose exportAsMotionGraphicsTemplate.\n" +
            "Use the Essential Graphics panel: right-click the graphic clip and pick\n" +
            "'Export as Motion Graphics Template…' manually.");
      return;
    }
    // Newer API: (filePath, sourceClip, overwrite, getResult)
    var ok = false;
    try {
      ok = seq.exportAsMotionGraphicsTemplate(outFile, clip, true, true);
    } catch (e1) {
      // Older API: (filePath, sourceTrackIndex, isLocal, ...)
      try {
        ok = seq.exportAsMotionGraphicsTemplate(outFile, trackIndex, true);
      } catch (e2) {
        alert("Export failed (both API signatures): " + e1 + " / " + e2);
        return;
      }
    }
    if (ok) {
      alert("Exported MOGRT:\n" + outFile +
            "\n\nNext: copy it to %APPDATA%\\Adobe\\Common\\Motion Graphics Templates\\" +
            "Subtitle Studio\\ and add it to STYLE_PRESETS in styles-tab.js.");
    } else {
      alert("Export returned false. Check that the clip has at least one\n" +
            "property exposed in the Essential Graphics > Edit panel.");
    }
  } catch (e) {
    alert("Export threw: " + e.toString());
  }
})();
