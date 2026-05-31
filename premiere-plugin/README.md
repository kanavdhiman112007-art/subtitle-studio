# Subtitle Studio – Premiere Pro Panel

A CEP panel that embeds the Subtitle Studio web app inside Premiere Pro and lets you import generated SRT files directly into your timeline.

## Setup

### 1. Start the local server

```powershell
cd "E:\assemblyai-srt-app\assemblyai-srt-app"
npm run dev
```

### 2. Copy the plugin to Adobe's CEP extensions folder

```powershell
xcopy /E /I /Y "E:\assemblyai-srt-app\assemblyai-srt-app\premiere-plugin" "C:\Program Files (x86)\Common Files\Adobe\CEP\extensions\SubtitleStudio"
```

### 3. Enable unsigned CEP panels (one-time, run as Administrator)

```powershell
reg add "HKCU\Software\Adobe\CSXS.11" /v PlayerDebugMode /t REG_SZ /d 1 /f
reg add "HKCU\Software\Adobe\CSXS.12" /v PlayerDebugMode /t REG_SZ /d 1 /f
reg add "HKCU\Software\Adobe\CSXS.13" /v PlayerDebugMode /t REG_SZ /d 1 /f
reg add "HKCU\Software\Adobe\CSXS.14" /v PlayerDebugMode /t REG_SZ /d 1 /f
reg add "HKCU\Software\Adobe\CSXS.15" /v PlayerDebugMode /t REG_SZ /d 1 /f
```

### 4. Restart Premiere Pro, then open the panel

```
Window > Extensions > Subtitle Studio
```

---

## Using the Import SRT feature

1. Generate subtitles in the panel (or download them anywhere on disk).
2. Click **Browse** in the panel's top bar and select your `.srt` file, **or** paste the full path manually.
3. Click **Import** — the SRT is added to your project's root bin as a caption clip ready to drag onto the timeline.

> The embedded web app can also push the SRT path automatically after download by calling:
> ```js
> window.parent.postMessage({ type: 'srt-ready', path: 'C:\\...\\output.srt' }, '*');
> ```

---

## Notes

- The server must be running at `http://localhost:3000` (default port).
- Changing `PORT` in the server will require updating `APP_URL` in `js/panel.js`.
- This plugin uses ExtendScript (`jsx/hostscript.jsx`) — no Node.js bundled into Premiere.
- Tested with Premiere Pro 2024 (v24) and CSXS 11–15.
