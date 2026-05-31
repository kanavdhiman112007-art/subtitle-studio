# Manual EG-Panel Steps — exposing Font + Size + Color to a Caption MOGRT

> Run this AFTER the rewritten `ae-scripts/build-caption-mogrt.jsx` has
> finished. The script handles everything except font-related character
> controls, which require a one-time setup via AE's Essential Graphics
> "Edit Properties" dialog.

## Why this step exists

`addToMotionGraphicsTemplate` (the AE scripting API for exposing
properties) can expose effect properties, layer transforms, animator
properties, and Source Text. It **cannot** expose individual character
properties (Font Family, Font Size, Fill Color, Faux Bold, Faux Italic)
— those live inside the TextDocument object and are only exposable via
the Essential Graphics panel's "Edit Properties" dialog (a GUI-only
flow in AE 2023).

5 minutes of clicking gets us a real font dropdown + size slider + bold
+ italic toggles that work in lightweight MOGRTs (no AE engine needed
at runtime).

> **Note:** an earlier version of this walkthrough told you to drag
> from the Character panel into Essential Graphics. That doesn't work
> in AE 2023 — the Character panel fields aren't EG-droppable targets.
> The correct workflow is below.

---

## Steps

### 1. Open the saved AE project

After the script runs, it saves:
`E:\AgentHub\projects\subtitle-studio\mogrt-authoring\output\SubtitleStudioCaption.aep`

In AE: **File → Open Project…** → pick that file.
(If AE was already open with this project, just continue.)

You should see one comp in the Project panel named **`SubtitleStudioCaption`**.

### 2. Open the comp

Double-click `SubtitleStudioCaption` in the Project panel.
The timeline opens with one layer: **`Caption Text`** (showing "Your caption here" in the Composition viewport).

### 3. Select the text layer

Click the **`Caption Text`** layer in the timeline to select it.
**Confirm:** the layer name turns light gray, and selection handles appear around the text in the viewport.

### 4. Open the Essential Graphics panel

**Window → Essential Graphics**
(If it's already open, just bring it to focus.)

A new panel appears, usually docked on the right. At the top of that panel:
- A "Master" dropdown — confirm it shows **`SubtitleStudioCaption`** (the comp name). If it doesn't, click it and pick the comp.
- Below that, a "Solo Selected Properties" area — currently empty or showing only `Caption Text` (Source Text was exposed by the script).

### 5. (Skipped — Character panel not needed)

The Character panel is not used in the corrected workflow. You can leave it closed or open; doesn't matter.

### 6. Confirm Caption Text is in Essential Graphics

The script already exposed Caption Text. Open the **Essential Graphics panel** (Window → Essential Graphics) and confirm you see a row labeled **`Caption Text`** under the comp name at top of EG.

If it's missing: the script didn't run successfully — go back and re-run it. Stop and tell Claude.

### 7. Open "Edit Properties" for Caption Text

In the Essential Graphics panel, **click on the `Caption Text` row** to select it.

At the bottom of the EG panel (or via right-click on the row), look for **"Edit Properties…"** (in some AE versions it's labeled **"Edit Properties of Source Text"**).

Click it.

A dialog box opens titled **"Source Text Properties"** with a list of checkboxes.

> WHY THIS PATH: AE 2023 does NOT let you drag from the Character panel
> directly into Essential Graphics. The Character panel fields look
> draggable but aren't EG-droppable targets. The correct workflow is via
> the "Edit Properties" dialog on the already-exposed Source Text row.

### 8. Check all three boxes and click OK

In the **Source Text Properties** dialog (AE 2023), you'll see exactly three checkboxes under "Font Properties":

- ☑ **Enable Custom Font Selection** — gives Premiere a real font-family dropdown
- ☑ **Enable Font Size Adjustment** — gives Premiere a font-size slider
- ☑ **Enable Faux Styles** — gives Premiere Faux Bold + Faux Italic toggles (both in one option)

**Check all three.** Click **OK**.

**Confirm:** the Essential Graphics panel now shows the `Caption Text` row with these new sub-controls nested under it:
- Font dropdown
- Font Size slider
- Faux Bold checkbox
- Faux Italic checkbox

> NOTE on color: There's no color checkbox in this dialog because the
> script already exposed **Primary Color** via the text Animator —
> that's exactly what you want. One color control, no duplicates.
> Primary Color also matches Highlight Color (both via animators) so
> color behavior is consistent.

> NOTE on older AE versions: AE 2024+ exposes a much larger checkbox
> list (Font Family / Style / Size / Fill / Stroke / Tracking / etc.
> as individual checkboxes). AE 2023 collapses these into 3 grouped
> toggles. Functionally equivalent for our use case.

### 9. Reorder TOP-LEVEL controls (optional)

The sub-controls under `Caption Text` (Font, Size, Color, Faux Bold,
Faux Italic) stay nested in that order — that's fine.

At the TOP level of EG, you should have three entries:

1. **Caption Text** (with the five sub-controls nested under it)
2. **Primary Color** (script-exposed animator)
3. **Highlight Color** (script-exposed animator)

If you want, drag them so the order matches. To reorder, click and
drag a row up or down in the EG panel.

### 10. Re-export as a Motion Graphics Template

At the bottom of the Essential Graphics panel, click the **Export Motion Graphics Template…** button.

A dialog opens:
- **Name:** `SubtitleStudioCaption` (should be pre-filled from the comp name; change if not)
- **Destination:** click the dropdown → **Local Templates Folder** (or pick "Local Drive" and browse to `E:\AgentHub\projects\subtitle-studio\mogrt-authoring\output\`)
- **Compatibility:** check **Keep alpha channel** if available; uncheck "Include After Effects project" (smaller file, lighter MOGRT).

Click **OK**.

**Confirm:** AE shows a "Successfully exported" toast.

### 11. Verify the new MOGRT

In File Explorer:
- If you exported to "Local Templates Folder" → check `%APPDATA%\Adobe\Common\Motion Graphics Templates\`. The new MOGRT is there directly (skip DeepSeek's install step).
- If you exported to `mogrt-authoring/output/` → the file is at `output\SubtitleStudioCaption.mogrt`. DeepSeek will move it into the right place.

Either way, file size should be ~15–30 KB (still lightweight).

### 12. Tell DeepSeek to proceed

Open OpenCode and paste:

> Read `E:\AgentHub\agents\current\for-deepseek.md` and execute the four steps. The MOGRT export from AE is done.

DeepSeek handles rename + install (if needed) + preset desc update + deploy.

---

## Troubleshooting

**"Edit Properties…" button is grayed out or missing.**
You didn't select the `Caption Text` row in EG first. Click directly on the row (the text label), THEN look for the button at the bottom of the EG panel. In some AE layouts the button is small — also try right-clicking the row.

**"Edit Properties…" dialog is empty / has no checkboxes.**
You right-clicked / opened it from the wrong row. The dialog only has font checkboxes when you opened it from a Source Text row, not from an animator/effect row.

**EG panel shows "No properties selected" or is empty.**
The Master dropdown at the top isn't set to the comp. Click it and pick `SubtitleStudioCaption`.

**Export Motion Graphics Template… button is grayed out.**
The Master dropdown isn't set, OR the EG panel has zero properties exposed. Confirm at least Caption Text is showing (Step 6) and the button activates.

**Re-exported MOGRT is huge (>1 MB).**
You left "Include After Effects project" checked in the export dialog. Re-export with it unchecked.

**The font dropdown in Premiere shows only one font.**
Premiere's MOGRT font dropdown reads from Premiere's font cache, not AE's. Restart Premiere — the cache rebuilds on launch.
