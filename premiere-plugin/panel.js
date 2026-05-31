/* ─────────────────────────────────────────────────────────────────────────
   Subtitle Studio – Premiere Pro panel
   ───────────────────────────────────────────────────────────────────────── */

const API_BASE = 'https://subtitle-studio-app.vercel.app';

// ── Host bridge (CSInterface) or browser-preview mock ───────────────────────
let cs = null;
let IS_CEP = false;
try {
  cs = new CSInterface();
  IS_CEP = true;
} catch (e) { /* browser preview mode */ }

const MOCK_SEQUENCE = {
  ok: true,
  name: 'Demo Sequence · Episode 03',
  fps: 23.976,
  durationSec: 8 * 60 + 14,
  clipCount: 7,
  longestMediaPath: 'C:\\Demo\\interview-main.mp4',
  longestDurationSec: 8 * 60 + 14,
  tracks: [
    { index: 0, label: 'A1', name: 'Audio 1 (dialog)', clipCount: 4, muted: false, longestMediaPath: 'C:\\Demo\\interview-main.mp4', longestDurationSec: 8 * 60 + 14 },
    { index: 1, label: 'A2', name: 'Audio 2 (b-roll)',  clipCount: 2, muted: false, longestMediaPath: 'C:\\Demo\\b-roll.mp4',         longestDurationSec: 60 },
    { index: 2, label: 'A3', name: 'Audio 3 (music)',   clipCount: 1, muted: true,  longestMediaPath: 'C:\\Demo\\music.mp3',         longestDurationSec: 120 }
  ],
  captionTracks: [
    { index: 0, label: 'C1', name: 'Captions 1' }
  ],
  inOut: { hasInOut: true, inSec: 60, outSec: 180 },
  selectedClips: []
};

function evalJSX(expr) {
  return new Promise((resolve) => {
    if (!IS_CEP) {
      resolve(null);
      return;
    }
    cs.evalScript(expr, (result) => {
      try { resolve(JSON.parse(result)); }
      catch { resolve({ ok: false, error: result || 'No response from host.' }); }
    });
  });
}

// ── DOM refs ────────────────────────────────────────────────────────────────
const el = (id) => document.getElementById(id);
const $body = document.body;
const $hostBadge = el('hostBadge');
const $seqContent = el('seqContent');
const $seqEmpty = el('seqEmpty');
const $seqSkeleton = el('seqSkeleton');
const $seqName = el('seqName');
const $seqFps = el('seqFps');
const $seqDuration = el('seqDuration');
const $seqClipCount = el('seqClipCount');
const $refreshBtn = el('refreshSeqBtn');
const $openWebBtn = el('openWebBtn');
const $transcribeBtn = el('transcribeBtn');
const $primaryHint = el('primaryHint');
const $progress = el('progress');
const $progressFill = el('progressFill');
const $progressText = el('progressText');
const $outputCard = el('outputCard');
const $outputKicker = el('outputKicker');
const $srtEditor = el('srtEditor');
const $editorHint = el('editorHint');
const $clearOutputBtn = el('clearOutputBtn');
const $copyBtn = el('copyBtn');
const $downloadBtn = el('downloadBtn');
const $hinglishBtn = el('hinglishBtn');
const $outputMeta = el('outputMeta');
const $toast = el('toast');
const $hinglishToggle = el('hinglishToggle');
const $optionsToggle = el('optionsToggle');
const $optionsBody = el('optionsBody');
const $hinglishBoost = el('hinglishBoost');
const $openChatGPTBtn = el('openChatGPTBtn');
const $openClaudeBtn = el('openClaudeBtn');
const $viewTabs = document.querySelectorAll('.viewTab');
const $undoBar = el('undoBar');
const $undoConvertBtn = el('undoConvertBtn');
const $undoDismissBtn = el('undoDismissBtn');
const $shortCaptionsToggle = el('shortCaptionsToggle');
const $audioSourceField = el('audioSourceField');
const $audioSourceDropdown = el('audioSourceDropdown');
const $useInOutToggle = el('useInOutToggle');
const $inOutHint = el('inOutHint');
const $selectedClipRow = el('selectedClipRow');
const $useSelectedClipToggle = el('useSelectedClipToggle');
const $selectedClipHint = el('selectedClipHint');

// ── Host badge ──────────────────────────────────────────────────────────────
if (IS_CEP) {
  $hostBadge.textContent = 'Premiere Pro';
  $hostBadge.classList.remove('mock');
  $hostBadge.classList.add('cep');
} else {
  $hostBadge.textContent = 'Browser preview';
}

// ── State ───────────────────────────────────────────────────────────────────
const state = {
  sequence: null,
  srt: '',          // current SRT (editable)
  transcript: '',   // current transcript (editable)
  fileName: 'subtitles.srt',
  view: 'srt',      // default tab is SRT
  previousSrt: null,// saved before Hinglish conversion so it can be undone
  // Word-level timestamps from AssemblyAI — array of { text, start, end } in
  // milliseconds. Used to drive word-by-word highlight (AEJuice Line-by-Line
  // Captions Word Start Time controls). Empty if transcription didn't return
  // them, or after a paste-back replaces the SRT.
  words: []
};

// ── Toast ───────────────────────────────────────────────────────────────────
let toastTimer = null;
function toast(message, kind = 'ok') {
  $toast.textContent = message;
  $toast.dataset.kind = kind;
  $toast.hidden = false;
  $toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $toast.classList.remove('visible');
    setTimeout(() => { $toast.hidden = true; }, 250);
  }, 3500);
}

// ── Utility ─────────────────────────────────────────────────────────────────
function formatDuration(secs) {
  if (!secs || secs < 0) return '00:00';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  return h
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
}

function setState(name) {
  $body.classList.remove('state-loading', 'state-empty', 'state-ready');
  $body.classList.add(`state-${name}`);
  if ($seqContent)  $seqContent.hidden  = name !== 'ready';
  if ($seqEmpty)    $seqEmpty.hidden    = name !== 'empty';
  if ($seqSkeleton) $seqSkeleton.hidden = name !== 'loading';
}

function withTimeout(promise, ms, fallback) {
  return new Promise((resolve) => {
    let done = false;
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      resolve(typeof fallback === 'function' ? fallback() : fallback);
    }, ms);
    promise.then((value) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve(value);
    }).catch((err) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve({ ok: false, error: (err && err.message) || String(err) });
    });
  });
}

function setProgress(percent, text) {
  $progress.hidden = false;
  if (percent === null || percent === undefined) {
    $progressFill.style.width = '';
    $progressFill.classList.add('indeterminate');
  } else {
    $progressFill.classList.remove('indeterminate');
    $progressFill.style.width = Math.max(0, Math.min(100, percent)) + '%';
  }
  if (text) $progressText.textContent = text;
}

function clearProgress() {
  $progress.hidden = true;
  $progressFill.style.width = '0';
  $progressFill.classList.remove('indeterminate');
}

function containsHindi(text) {
  // Devanagari Unicode block: U+0900 – U+097F
  return /[ऀ-ॿ]/.test(text || '');
}

// ── Custom dropdown wiring ──────────────────────────────────────────────────
function initDropdowns() {
  document.querySelectorAll('.dropdown').forEach((dd) => {
    const btn = dd.querySelector('.dropdownBtn');
    const menu = dd.querySelector('.dropdownMenu');
    const valueLabel = dd.querySelector('.dropdownValue');

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('open');
      // Close any other open dropdowns first
      document.querySelectorAll('.dropdown.open').forEach((other) => {
        if (other !== dd) {
          other.classList.remove('open');
          const m = other.querySelector('.dropdownMenu');
          if (m) m.hidden = true;
          const b = other.querySelector('.dropdownBtn');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      dd.classList.toggle('open', willOpen);
      menu.hidden = !willOpen;
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    // Prevent wheel events from bubbling to .panel so the list scrolls, not the page
    menu.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });

    menu.querySelectorAll('li[role="option"]').forEach((li) => bindDropdownOption(dd, li));
  });

  // Click outside closes any open dropdown
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.dropdown.open').forEach((dd) => {
      if (!dd.contains(e.target)) {
        dd.classList.remove('open');
        const m = dd.querySelector('.dropdownMenu');
        if (m) m.hidden = true;
        const b = dd.querySelector('.dropdownBtn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Esc closes any open dropdown
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.dropdown.open').forEach((dd) => {
      dd.classList.remove('open');
      const m = dd.querySelector('.dropdownMenu');
      if (m) m.hidden = true;
      const b = dd.querySelector('.dropdownBtn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });
}

function getOption(name) {
  const dd = document.querySelector(`.dropdown[data-name="${name}"]`);
  return dd ? dd.dataset.value : null;
}

// Wire a single <li role="option"> inside a dropdown so it updates the dd value
// and the visible label, closes the menu, and fires a `change` event.
function bindDropdownOption(dd, li) {
  if (li.dataset.bound === '1') return;
  li.dataset.bound = '1';
  const btn = dd.querySelector('.dropdownBtn');
  const valueLabel = dd.querySelector('.dropdownValue');
  const menu = dd.querySelector('.dropdownMenu');
  li.addEventListener('click', () => {
    const val = li.dataset.value;
    dd.dataset.value = val;
    valueLabel.textContent = li.textContent;
    menu.querySelectorAll('li').forEach((x) => x.classList.remove('active'));
    li.classList.add('active');
    dd.classList.remove('open');
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    dd.dispatchEvent(new CustomEvent('change', { detail: { value: val } }));
  });
}

// Update in/out toggle hint and selected-clip UI based on sequence info.
function updateScopeControls(info) {
  // In/Out range hint
  const inOut = info && info.inOut;
  if ($useInOutToggle && $inOutHint) {
    if (inOut && inOut.hasInOut) {
      const dur = (inOut.outSec - inOut.inSec);
      $inOutHint.textContent = `(${formatDuration(inOut.inSec)} → ${formatDuration(inOut.outSec)} · ${dur.toFixed(1)} s)`;
      $useInOutToggle.disabled = false;
      $useInOutToggle.parentElement.style.opacity = '';
    } else {
      $inOutHint.textContent = '(no in/out points set in Premiere)';
      $useInOutToggle.disabled = true;
      $useInOutToggle.checked = false;
      $useInOutToggle.parentElement.style.opacity = '0.5';
    }
  }

  // Selected-clip toggle: only show row if a clip is currently selected
  const selected = (info && info.selectedClips) || [];
  if ($selectedClipRow && $useSelectedClipToggle && $selectedClipHint) {
    if (selected.length > 0) {
      $selectedClipRow.hidden = false;
      const first = selected[0];
      const baseName = (first.path || '').split(/[\\/]/).pop() || 'clip';
      $selectedClipHint.textContent =
        `(${selected.length} clip${selected.length === 1 ? '' : 's'}: ${baseName}${selected.length > 1 ? ', …' : ''})`;
      // Auto-tick if the user just made a fresh selection
    } else {
      $selectedClipRow.hidden = true;
      $useSelectedClipToggle.checked = false;
    }
  }
}

// Rebuild the Audio source dropdown from a list of tracks returned by the host.
// trackList is the `tracks` array from getSequenceInfo. -1 = All tracks.
function populateAudioSourceDropdown(trackList) {
  if (!$audioSourceDropdown || !$audioSourceField) return;
  const menu = $audioSourceDropdown.querySelector('.dropdownMenu');
  const valueLabel = $audioSourceDropdown.querySelector('.dropdownValue');
  if (!menu || !valueLabel) return;

  // Filter out tracks that have no clips — no point offering them
  const usable = (trackList || []).filter((t) => t && t.clipCount > 0 && t.longestMediaPath);

  // Hide the picker entirely if there is 0 or 1 usable track — no choice to make
  if (usable.length <= 1) {
    $audioSourceField.hidden = true;
    $audioSourceDropdown.dataset.value = '-1';
    valueLabel.textContent = 'All audio tracks';
    menu.innerHTML = '<li role="option" data-value="-1" class="active">All audio tracks</li>';
    menu.querySelectorAll('li[role="option"]').forEach((li) => bindDropdownOption($audioSourceDropdown, li));
    return;
  }

  $audioSourceField.hidden = false;

  // Reset to "All audio tracks" by default whenever a sequence changes
  $audioSourceDropdown.dataset.value = '-1';
  valueLabel.textContent = 'All audio tracks';

  // Build the menu: "All tracks" first, then one row per track
  let html = '<li role="option" data-value="-1" class="active">All audio tracks</li>';
  usable.forEach((t) => {
    const label = `${t.label} · ${t.name}${t.muted ? ' (muted)' : ''} · ${t.clipCount} clip${t.clipCount === 1 ? '' : 's'}`;
    html += `<li role="option" data-value="${t.index}">${label}</li>`;
  });
  menu.innerHTML = html;
  menu.querySelectorAll('li[role="option"]').forEach((li) => bindDropdownOption($audioSourceDropdown, li));
}

// ── Collapsible "Additional settings" ───────────────────────────────────────
function initCollapsibleOptions() {
  $optionsToggle.addEventListener('click', () => {
    const expanded = $optionsToggle.getAttribute('aria-expanded') === 'true';
    $optionsToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    $optionsBody.hidden = expanded;
  });
}

// ── Caption mode (Smart / Fixed) ────────────────────────────────────────────
function setCaptionMode(mode) {
  document.querySelectorAll('#captionModeToggle .capModeBtn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  el('smartCapField').hidden  = mode !== 'smart';
  el('fixedWordsField').hidden = mode !== 'fixed';
}

function initCaptionMode() {
  document.querySelectorAll('#captionModeToggle .capModeBtn').forEach((b) => {
    b.addEventListener('click', () => setCaptionMode(b.dataset.mode));
  });
  setCaptionMode('smart'); // default matches browser default
}

// ── View toggle (SRT / Transcript) ─────────────────────────────────────────
function setView(view) {
  state.view = view;
  $viewTabs.forEach((t) => {
    const active = t.dataset.view === view;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  if (view === 'srt') {
    $srtEditor.value = state.srt;
    $srtEditor.placeholder = 'Your SRT will appear here.';
    $outputKicker.textContent = 'Generated SRT';
    $editorHint.textContent = 'Edits save automatically. Switch to Transcript to edit the plain text.';
  } else {
    $srtEditor.value = state.transcript;
    $srtEditor.placeholder = 'Plain transcript (no timestamps) will appear here.';
    $outputKicker.textContent = 'Transcript';
    $editorHint.textContent = 'Edits save automatically. Switch to SRT to edit the timestamped captions.';
  }
  updateHinglishBoostState();
}

function initViewToggle() {
  $viewTabs.forEach((t) => {
    t.addEventListener('click', () => setView(t.dataset.view));
  });
  // Default = SRT
  setView('srt');
}

// ── Editable textarea sync ──────────────────────────────────────────────────
function initEditorSync() {
  $srtEditor.addEventListener('input', () => {
    if (state.view === 'srt') {
      state.srt = $srtEditor.value;
    } else {
      state.transcript = $srtEditor.value;
    }
    updateHinglishBoostState();
  });
}

// ── Sequence loading ────────────────────────────────────────────────────────
// getSequenceInfo() walks every audio clip and calls getMediaPath() — this
// can take 10–20 s on busy sequences or when Premiere is indexing media.
// Give it a generous timeout, and auto-retry once before showing the error.
const SEQ_CHECK_TIMEOUT_MS = 18000; // 18 s per attempt
const SEQ_CHECK_RETRIES    = 1;     // retry once if first attempt times out
const SEQ_CHECK_RETRY_DELAY = 2500; // 2.5 s between attempts

let loadSequenceRunId = 0;
async function loadSequence() {
  const runId = ++loadSequenceRunId;
  setState('loading');
  $transcribeBtn.disabled = true;
  $primaryHint.textContent = 'Checking…';

  let info;
  if (IS_CEP) {
    // Attempt the JSX call up to (1 + SEQ_CHECK_RETRIES) times before giving up.
    for (let attempt = 0; attempt <= SEQ_CHECK_RETRIES; attempt++) {
      if (runId !== loadSequenceRunId) return; // superseded while waiting
      if (attempt > 0) {
        $primaryHint.textContent = `Premiere slow to respond — retrying… (${attempt}/${SEQ_CHECK_RETRIES})`;
        await new Promise((r) => setTimeout(r, SEQ_CHECK_RETRY_DELAY));
        if (runId !== loadSequenceRunId) return;
      }
      info = await withTimeout(
        evalJSX('getSequenceInfo()'),
        SEQ_CHECK_TIMEOUT_MS,
        { ok: false, _timedOut: true,
          error: 'Premiere did not answer the sequence check. Try the refresh button or reopen the panel.' }
      );
      if (runId !== loadSequenceRunId) return;
      // If we got a real response (ok or a real error), stop retrying.
      if (info && !info._timedOut) break;
    }
  } else {
    await new Promise((r) => setTimeout(r, 600));
    info = MOCK_SEQUENCE;
  }
  if (runId !== loadSequenceRunId) return;

  if (!info || !info.ok) {
    const errText = info && info.error ? String(info.error) : '';
    if (state.sequence && /no active sequence/i.test(errText)) {
      setState('ready');
      $transcribeBtn.disabled = false;
      $primaryHint.textContent = 'Keeping last active sequence; Premiere briefly reported no active sequence.';
      return;
    }
    state.sequence = null;
    setState('empty');
    $transcribeBtn.disabled = true;
    $primaryHint.textContent = errText || 'Open a sequence first';
    return;
  }

  state.sequence = info;
  $seqName.textContent = info.name || 'Untitled sequence';
  $seqFps.textContent = info.fps ? `${info.fps} fps` : '— fps';
  $seqDuration.textContent = formatDuration(info.durationSec || 0);
  $seqClipCount.textContent = `${info.clipCount || 0} clip${info.clipCount === 1 ? '' : 's'}`;
  populateAudioSourceDropdown(info.tracks);
  updateScopeControls(info);
  // Keep the Styles tab track label in sync
  if (typeof syncStylesTrackLabel === 'function') syncStylesTrackLabel();
  setState('ready');
  $transcribeBtn.disabled = false;
  $primaryHint.textContent = '';
}

// ── Audio extraction (16 kHz mono PCM WAV) ─────────────────────────────────
const LOCAL_AUDIO_SAMPLE_RATE = 16000;
const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

function audioBufferToMono16kWav(buffer) {
  const sourceRate = buffer.sampleRate;
  const sourceLen = buffer.length;
  const channels = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) channels.push(buffer.getChannelData(c));
  const mono = new Float32Array(sourceLen);
  for (let i = 0; i < sourceLen; i++) {
    let sum = 0;
    for (let c = 0; c < channels.length; c++) sum += channels[c][i];
    mono[i] = sum / channels.length;
  }
  const ratio = sourceRate / LOCAL_AUDIO_SAMPLE_RATE;
  const newLen = Math.floor(sourceLen / ratio);
  const resampled = new Float32Array(newLen);
  for (let i = 0; i < newLen; i++) {
    const idx = i * ratio;
    const i0 = Math.floor(idx);
    const i1 = Math.min(i0 + 1, sourceLen - 1);
    const frac = idx - i0;
    resampled[i] = mono[i0] * (1 - frac) + mono[i1] * frac;
  }
  const dataSize = resampled.length * 2;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);
  let p = 0;
  const writeStr = (s) => { for (let i = 0; i < s.length; i++) view.setUint8(p++, s.charCodeAt(i)); };
  writeStr('RIFF');
  view.setUint32(p, 36 + dataSize, true); p += 4;
  writeStr('WAVE'); writeStr('fmt ');
  view.setUint32(p, 16, true); p += 4;
  view.setUint16(p, 1, true); p += 2;
  view.setUint16(p, 1, true); p += 2;
  view.setUint32(p, LOCAL_AUDIO_SAMPLE_RATE, true); p += 4;
  view.setUint32(p, LOCAL_AUDIO_SAMPLE_RATE * 2, true); p += 4;
  view.setUint16(p, 2, true); p += 2;
  view.setUint16(p, 16, true); p += 2;
  writeStr('data');
  view.setUint32(p, dataSize, true); p += 4;
  for (let i = 0; i < resampled.length; i++) {
    const s = Math.max(-1, Math.min(1, resampled[i]));
    view.setInt16(p, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    p += 2;
  }
  return new Blob([buf], { type: 'audio/wav' });
}

async function decodeFileToAudioBuffer(fileBuffer) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) throw new Error('No AudioContext available.');
  const ctx = new AC();
  try {
    const audioBuffer = await ctx.decodeAudioData(fileBuffer.slice(0));
    await ctx.close();
    return audioBuffer;
  } catch (e) {
    try { await ctx.close(); } catch {}
    throw new Error('Could not decode that media. Try a clip with AAC / Opus audio.');
  }
}

// Slice an AudioBuffer to [startSec, endSec]. Returns a new AudioBuffer.
// Clamps to [0, original.duration] so out-of-range inputs don't error.
function sliceAudioBuffer(audioBuffer, startSec, endSec) {
  const rate = audioBuffer.sampleRate;
  const total = audioBuffer.length;
  const s = Math.max(0, Math.floor((startSec || 0) * rate));
  const e = Math.min(total, Math.floor((endSec || audioBuffer.duration) * rate));
  if (e <= s) throw new Error('Selected range is empty.');
  const newLen = e - s;
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();
  const sliced = ctx.createBuffer(audioBuffer.numberOfChannels, newLen, rate);
  for (let c = 0; c < audioBuffer.numberOfChannels; c += 1) {
    const src = audioBuffer.getChannelData(c);
    sliced.copyToChannel(src.subarray(s, e), c);
  }
  ctx.close().catch(() => {});
  return sliced;
}

function readLocalFileAsBuffer(path) {
  if (!IS_CEP) throw new Error('Cannot read local files in browser preview.');
  // CEP exposes Node either as global `require` (mixed-context) or via window.cep_node.require
  const nodeRequire = (typeof require === 'function')
    ? require
    : (window.cep_node && window.cep_node.require);
  if (!nodeRequire) {
    throw new Error('Node.js integration not available. The plugin needs to be reloaded after enabling --enable-nodejs in the manifest.');
  }
  const fs = nodeRequire('fs');
  const buf = fs.readFileSync(path);
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

// ── Transcribe active sequence ──────────────────────────────────────────────
async function transcribeActiveSequence() {
  if (!state.sequence) {
    toast('No active sequence found.', 'err');
    return;
  }

  $transcribeBtn.disabled = true;
  $outputCard.hidden = true;
  state.previousSrt = null;
  hideUndoBar();
  setProgress(null, 'Locating sequence audio…');

  try {
    // ── Determine scope: selected clip / in-out range / whole sequence ────
    const useSelectedClip = $useSelectedClipToggle && $useSelectedClipToggle.checked;
    const useInOut = $useInOutToggle && $useInOutToggle.checked;
    const selectedClips = (state.sequence.selectedClips) || [];
    const inOut = state.sequence.inOut || { hasInOut: false };
    let sliceRangeSec = null;
    let scopeLabel = '';

    let mediaPath = state.sequence.longestMediaPath;

    if (useSelectedClip && selectedClips.length > 0) {
      // Selected clip path takes priority over the audio source dropdown
      mediaPath = selectedClips[0].path;
      scopeLabel = ` · selected clip: ${(mediaPath.split(/[\\/]/).pop() || 'clip')}`;
    } else {
      // Audio source dropdown — -1 / unset = global longest
      const selectedTrack = $audioSourceDropdown ? $audioSourceDropdown.dataset.value : '-1';
      if (selectedTrack && selectedTrack !== '-1' && IS_CEP) {
        setProgress(5, `Picking audio track ${parseInt(selectedTrack, 10) + 1}…`);
        const trackInfo = await evalJSX(`getMediaPathForTrack(${parseInt(selectedTrack, 10)})`);
        if (!trackInfo || !trackInfo.ok) {
          throw new Error((trackInfo && trackInfo.error) || 'Could not locate audio on the selected track.');
        }
        mediaPath = trackInfo.longestMediaPath;
      }
      // In/Out range only applies when not using a specific selected clip
      if (useInOut && inOut.hasInOut) {
        sliceRangeSec = { start: inOut.inSec, end: inOut.outSec };
        scopeLabel = ` · in/out ${formatDuration(inOut.inSec)}–${formatDuration(inOut.outSec)}`;
      }
    }
    if (!mediaPath) throw new Error('No audio clip found in this sequence.');

    let fileBuffer;
    if (IS_CEP) {
      setProgress(10, 'Reading media file…');
      fileBuffer = readLocalFileAsBuffer(mediaPath);
    } else {
      setProgress(15, 'Reading media file…');
      await new Promise((r) => setTimeout(r, 500));
      setProgress(40, 'Extracting audio…');
      await new Promise((r) => setTimeout(r, 700));
      setProgress(70, 'Uploading to AssemblyAI…');
      await new Promise((r) => setTimeout(r, 900));
      setProgress(100, 'Done.');
      finishWithMock();
      return;
    }

    setProgress(40, `Extracting audio locally…${scopeLabel}`);
    let audioBuffer = await decodeFileToAudioBuffer(fileBuffer);

    if (sliceRangeSec) {
      setProgress(55, `Trimming to in/out range…${scopeLabel}`);
      audioBuffer = sliceAudioBuffer(audioBuffer, sliceRangeSec.start, sliceRangeSec.end);
    }

    setProgress(60, 'Encoding 16 kHz mono WAV…');
    const wavBlob = audioBufferToMono16kWav(audioBuffer);

    if (wavBlob.size > MAX_UPLOAD_BYTES) {
      const mb = (wavBlob.size / 1024 / 1024).toFixed(1);
      throw new Error(`Audio is ${mb} MB after extraction (cap: 25 MB). Use a shorter clip.`);
    }

    const language        = getOption('language');
    const captionMode     = document.querySelector('#captionModeToggle .capModeBtn.active')?.dataset.mode || 'smart';
    const smartMax        = getOption('smartMaxWords')   || '4';
    const fixedWords      = getOption('wordsPerCaption') || '3';
    const shortCaps       = $shortCaptionsToggle ? $shortCaptionsToggle.checked : true;
    const referenceScript = (el('referenceScript')?.value || '').trim();
    const wordBoost       = (el('wordBoost')?.value       || '').trim();
    const charsPerCaption = el('charsPerCaption')?.value  || '42';
    const forceLangDetect = el('languageDetectionToggle')?.checked || false;
    const speakerLabels   = el('speakerLabelsToggle')?.checked     || false;

    setProgress(75, 'Uploading to AssemblyAI…');
    const baseName = (mediaPath.split(/[\\/]/).pop() || 'sequence').replace(/\.[^/.]+$/, '');
    const form = new FormData();
    form.set('audio', new File([wavBlob], `${baseName}.wav`, { type: 'audio/wav' }));
    form.set('apiKeyMode', 'app');
    // Language detection: auto if dropdown says auto OR force-detect is checked
    const useLangDetect = language === 'auto' || forceLangDetect;
    form.set('languageDetection', useLangDetect ? 'true' : 'false');
    if (!useLangDetect) form.set('language', language);
    form.set('hinglishOutput', $hinglishToggle.checked ? 'true' : 'false');
    form.set('captionMode', captionMode);
    form.set('shortCaptions', shortCaps ? 'true' : 'false');
    form.set('charsPerCaption', charsPerCaption);
    if (captionMode === 'smart')  form.set('smartMaxWords',   smartMax);
    if (captionMode === 'fixed')  form.set('wordsPerCaption', fixedWords);
    if (speakerLabels)            form.set('speakerLabels',   'true');
    if (referenceScript)          form.set('referenceScript', referenceScript);
    if (wordBoost)                form.set('wordBoost',       wordBoost);

    const res = await fetch(`${API_BASE}/api/transcribe`, {
      method: 'POST',
      body: form,
      headers: { 'X-Subtitle-Studio-Plugin': '1' }
    });

    if (!res.ok) {
      const text = await res.text();
      let msg = `Server returned ${res.status}`;
      try { msg = JSON.parse(text).error || msg; } catch {}
      throw new Error(msg);
    }

    const data = await res.json();
    // If we transcribed a trimmed in/out slice, the returned SRT starts at 00:00.
    // Shift every timestamp by sliceRangeSec.start so the captions line up with
    // the original sequence timeline when added back.
    if (sliceRangeSec && data && typeof data.srt === 'string') {
      data.srt = shiftSrtTimestamps(data.srt, sliceRangeSec.start);
    }
    setProgress(100, 'Done.');
    finishWithResult(data, `${baseName}.srt`);

  } catch (e) {
    clearProgress();
    toast(e.message || 'Transcription failed.', 'err');
    $transcribeBtn.disabled = false;
  }
}

// Map an SRT into [{start, end}] entry ranges (seconds), then bucket the
// flat words[] array from AssemblyAI into one bucket per entry. Each output
// bucket holds [{ text, t }, …] where t = word.start - entry.start in
// seconds (clip-local time). Used to drive Word Start Time N controls on
// word-by-word highlight MOGRTs.
function sliceWordsForSrtEntries(srt, words) {
  if (!srt || !Array.isArray(words) || words.length === 0) return [];
  const tsRe = /(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})/g;
  const ranges = [];
  let m;
  while ((m = tsRe.exec(srt)) !== null) {
    const startSec =
      (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + (+m[4]) / 1000;
    const endSec =
      (+m[5]) * 3600 + (+m[6]) * 60 + (+m[7]) + (+m[8]) / 1000;
    ranges.push({ start: startSec, end: endSec });
  }
  if (ranges.length === 0) return [];

  return ranges.map((r) => {
    const rStartMs = r.start * 1000;
    const rEndMs   = r.end   * 1000;
    // Pick words whose midpoint falls inside the entry's time range.
    // Cap at 12 (AEJuice MOGRT's max).
    const bucket = [];
    for (let i = 0; i < words.length && bucket.length < 12; i++) {
      const w = words[i];
      if (typeof w.start !== 'number' || typeof w.end !== 'number') continue;
      const mid = (w.start + w.end) / 2;
      if (mid >= rStartMs && mid < rEndMs) {
        bucket.push({
          text: String(w.text || ''),
          t: Math.max(0, (w.start - rStartMs) / 1000) // clip-local seconds
        });
      }
    }
    return bucket;
  });
}

// Shift every "HH:MM:SS,mmm --> HH:MM:SS,mmm" line in an SRT by N seconds.
function shiftSrtTimestamps(srt, offsetSec) {
  if (!offsetSec || offsetSec <= 0) return srt;
  const offsetMs = Math.round(offsetSec * 1000);
  const toMs = (h, m, s, ms) => ((+h) * 3600 + (+m) * 60 + (+s)) * 1000 + (+ms);
  const fmt = (ms) => {
    const h = String(Math.floor(ms / 3600000)).padStart(2, '0');
    ms %= 3600000;
    const m = String(Math.floor(ms / 60000)).padStart(2, '0');
    ms %= 60000;
    const s = String(Math.floor(ms / 1000)).padStart(2, '0');
    const z = String(ms % 1000).padStart(3, '0');
    return `${h}:${m}:${s},${z}`;
  };
  return srt.replace(
    /(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})/g,
    (_, h1, m1, s1, ms1, h2, m2, s2, ms2) => {
      const start = toMs(h1, m1, s1, ms1) + offsetMs;
      const end   = toMs(h2, m2, s2, ms2) + offsetMs;
      return `${fmt(start)} --> ${fmt(end)}`;
    }
  );
}

async function finishWithResult(data, fileName) {
  state.srt = data.srt || '';
  state.transcript = data.text || '';
  state.fileName = fileName || 'subtitles.srt';
  // Capture per-word timings (server returns ms-based start/end). Used by
  // Place Captions to set Word Start Time N controls on word-by-word
  // highlight MOGRTs. Defensive — older server builds may omit this field.
  state.words = Array.isArray(data.words) ? data.words : [];
  showOutput();
  const lang = getOption('language');
  setOutputMeta(`Transcribed in ${lang === 'auto' ? 'auto-detected language' : lang.toUpperCase()}.`);
  toast('Transcription complete.', 'ok');

  if ($hinglishToggle.checked && state.srt) {
    await convertToHinglish({ silent: true });
  }
}

async function finishWithMock() {
  state.srt = `1
00:00:00,500 --> 00:00:03,200
This is a browser preview of the panel.

2
00:00:03,300 --> 00:00:06,400
Install into Premiere Pro to transcribe a real sequence.

3
00:00:06,500 --> 00:00:09,800
Layout, theme, and flow are exactly what you'll see in the panel.
`;
  state.transcript = 'This is a browser preview of the panel. Install into Premiere Pro to transcribe a real sequence. Layout, theme, and flow are exactly what you\'ll see in the panel.';
  state.fileName = 'demo-sequence.srt';
  showOutput();
  setOutputMeta('Mock transcription · preview mode.');
  toast('Mock transcription complete (preview mode).', 'info');

  if ($hinglishToggle.checked) {
    await convertToHinglish({ silent: true });
  }
}

function showOutput() {
  // Default view to SRT each time new output is produced
  state.view = 'srt';
  setView('srt');
  $outputCard.hidden = false;
  setTimeout(() => { clearProgress(); $transcribeBtn.disabled = false; }, 350);
}

function setOutputMeta(html) {
  if (!html) {
    $outputMeta.hidden = true;
    $outputMeta.innerHTML = '';
  } else {
    $outputMeta.hidden = false;
    $outputMeta.innerHTML = html;
  }
}

// ── Naive Devanagari → Latin mock (browser preview only) ───────────────────
// A rough character-level transliteration so the preview visibly demonstrates
// the Hinglish conversion — not linguistically perfect, just demonstrative.
function naiveDevanagariToLatin(text) {
  // Word-level overrides for extremely common words first
  const words = {
    'नमस्ते':'namaste','दुनिया':'duniya','प्यार':'pyaar','करता':'karta',
    'हूँ':'hoon','हूं':'hoon','मैं':'main','तुम':'tum','हम':'hum',
    'है':'hai','हैं':'hain','था':'tha','थे':'the','नहीं':'nahi',
    'और':'aur','भी':'bhi','पर':'par','से':'se','को':'ko','का':'ka',
    'की':'ki','के':'ke','में':'mein','यह':'yeh','वह':'woh','जो':'jo',
    'कि':'ki','अब':'ab','तो':'to','हो':'ho','हा':'ha','आ':'aa',
    'जा':'ja','रहा':'raha','रही':'rahi','कर':'kar','ने':'ne',
    'लिए':'liye','साथ':'saath','जैसे':'jaise','बड़ा':'bada',
    'बहुत':'bahut','अच्छा':'achha','ठीक':'theek','सब':'sab',
  };
  // Character map (consonants + vowel signs)
  const chars = {
    'ा':'a','ि':'i','ी':'ee','ु':'u','ू':'oo','े':'e','ै':'ai',
    'ो':'o','ौ':'au','ं':'n','ँ':'n','ः':'h','्':'','़':'',
    'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ए':'e',
    'ऐ':'ai','ओ':'o','औ':'au','ऋ':'ri',
    'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ng',
    'च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n',
    'ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n',
    'त':'t','थ':'th','द':'d','ध':'dh','न':'n',
    'प':'p','फ':'f','ब':'b','भ':'bh','म':'m',
    'य':'y','र':'r','ल':'l','व':'v',
    'श':'sh','ष':'sh','स':'s','ह':'h',
    'क्ष':'ksh','त्र':'tr','ज्ञ':'gya',
    '।':'.','॥':'..','ॐ':'Om',
  };
  // Replace word tokens first, then remaining chars
  let out = text;
  for (const [hi, en] of Object.entries(words)) {
    out = out.replace(new RegExp(hi, 'g'), `\x00${en}\x00`);
  }
  // Replace remaining Devanagari chars
  out = out.replace(/[^\x00\n\t\r\x20-\x7E]/g, (ch) => chars[ch] || '');
  // Remove placeholder markers
  out = out.replace(/\x00/g, '');
  // Collapse repeated vowels from adjacent consonant+vowel patterns
  return out.replace(/([aeiou])\1{2,}/g, '$1$1');
}

// ── Undo bar helpers ────────────────────────────────────────────────────────
function showUndoBar() { $undoBar.hidden = false; }
function hideUndoBar() { $undoBar.hidden = true; }

function applyUndo() {
  if (state.previousSrt === null) return;
  state.srt = state.previousSrt;
  state.previousSrt = null;
  if (state.view === 'srt') $srtEditor.value = state.srt;
  updateHinglishBoostState();
  hideUndoBar();
  setOutputMeta('');
  toast('Reverted to original SRT.', 'ok');
}

$undoConvertBtn.addEventListener('click', applyUndo);
$undoDismissBtn.addEventListener('click', hideUndoBar);

// ── Hindi → Hinglish via OpenRouter ────────────────────────────────────────
async function convertToHinglish({ silent = false } = {}) {
  if (!state.srt) {
    toast('No SRT to convert.', 'err');
    return;
  }

  // Save a snapshot so the user can undo
  state.previousSrt = state.srt;
  hideUndoBar();

  $hinglishBtn.disabled = true;
  $hinglishBtn.classList.add('busy');
  // Swap the button label so the user clearly sees that work is in progress.
  const hinglishLabelEl = $hinglishBtn.querySelector('.hinglishLabel');
  const originalLabel = hinglishLabelEl ? hinglishLabelEl.textContent : 'Convert to Hinglish';
  if (hinglishLabelEl) hinglishLabelEl.textContent = 'Converting to Hinglish…';
  if (!silent) toast('Converting to Hinglish…', 'info');
  setOutputMeta('Converting to Hinglish… <em>(this can take up to 30 s)</em>');

  // Browser preview: use a visible mock conversion
  if (!IS_CEP) {
    await new Promise((r) => setTimeout(r, 1200));
    if (containsHindi(state.srt)) {
      // Devanagari input → demonstrate the transliteration visually
      state.srt = naiveDevanagariToLatin(state.srt);
    } else {
      // English mock SRT → replace with Hinglish-looking phrases
      state.srt = state.srt
        .replace(/This is a browser preview of the panel\./g, 'Yeh panel ka browser preview hai.')
        .replace(/Install into Premiere Pro to transcribe a real sequence\./g, 'Premiere Pro mein install karke real sequence transcribe karo.')
        .replace(/Layout, theme, and flow are exactly what you'll see in the panel\./g, 'Layout, theme aur flow exactly wahi dikhega jo panel mein hoga.');
    }
    $srtEditor.value = state.srt;
    setOutputMeta('Converted with <strong>mock transliterator</strong> · preview only.');
    toast('Hinglish (mock) ready.', 'ok');
    showUndoBar();
    $hinglishBtn.disabled = false;
    $hinglishBtn.classList.remove('busy');
    if (hinglishLabelEl) hinglishLabelEl.textContent = originalLabel;
    updateHinglishBoostState();
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/hinglish-fix`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Subtitle-Studio-Plugin': '1'
      },
      body: JSON.stringify({ srt: state.srt })
    });

    // Read as text first so we can give a meaningful error when the server returns
    // a plain-text error page (e.g. Vercel "A server error has occurred" on timeout)
    // rather than a confusing "Unexpected token A in JSON at position 0".
    const rawText = await res.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch (_) {
      const snippet = (rawText || '').trim().slice(0, 140);
      if (res.status === 504 || /server error|timed? ?out|gateway/i.test(rawText)) {
        highlightBoostFallback();
        throw new Error('Free AI models are busy. Use the ChatGPT or Claude button below for the best Hinglish — the prompt is copied automatically.');
      }
      throw new Error(`Conversion failed (${res.status}): ${snippet || 'no response body'}`);
    }
    if (!res.ok || !data.ok) {
      if (data && data.busy) highlightBoostFallback();
      throw new Error(data.error || `Server returned ${res.status}`);
    }
    state.srt = data.srt;
    $srtEditor.value = state.srt;    // always update regardless of active view
    // SECURITY: sanitize server-returned model name before DOM injection (VULN-012)
    const modelLabel = (data.model || '').replace(':free', '').split('/').pop()
      .replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;' })[c]);
    setOutputMeta(`Converted to Hinglish via <strong>${modelLabel}</strong>.`);
    toast('Hinglish ready.', 'ok');
    showUndoBar();
  } catch (e) {
    // Conversion failed — discard the pre-save since SRT is unchanged
    state.previousSrt = null;
    setOutputMeta('');
    toast(e.message || 'Hinglish conversion failed.', 'err');
  } finally {
    $hinglishBtn.disabled = false;
    $hinglishBtn.classList.remove('busy');
    if (hinglishLabelEl) hinglishLabelEl.textContent = originalLabel;
    updateHinglishBoostState();
  }
}

// ── Best Hinglish output (ChatGPT / Claude redirect) ───────────────────────
function buildHinglishPrompt(srt) {
  return [
    'Convert this Hindi SRT to Hinglish (Roman script transliteration).',
    '',
    'Rules:',
    '1. Keep every timestamp and subtitle index exactly as-is.',
    '2. Only transliterate Devanagari text into natural Hinglish (Roman script).',
    '3. Do NOT translate to English — just romanize the Hindi sounds.',
    '4. Keep any English words already in the captions exactly as they are.',
    '5. Output the SRT only, no commentary, no code fences.',
    '',
    '--- BEGIN SRT ---',
    srt,
    '--- END SRT ---'
  ].join('\n');
}

function openExternal(url) {
  if (cs && cs.openURLInDefaultBrowser) cs.openURLInDefaultBrowser(url);
  else window.open(url, '_blank');
}

function updateHinglishBoostState() {
  if (!$hinglishBoost) return;
  const hasHindi = containsHindi(state.srt);
  $hinglishBoost.classList.toggle('disabled', !hasHindi);
  // Keep buttons enabled — we want them to fire the explanatory error toast
  // when the SRT is not Hindi, so the user understands why.
}

// Flash + scroll the "Use this for best Hinglish output" section so the user
// notices it when the free AI tier is busy and the in-app conversion fails.
function highlightBoostFallback() {
  if (!$hinglishBoost) return;
  $hinglishBoost.classList.add('flash');
  try { $hinglishBoost.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
  setTimeout(() => $hinglishBoost.classList.remove('flash'), 2400);
}

async function sendToChatBot(target) {
  if (!state.srt) {
    toast('Generate an SRT first.', 'err');
    return;
  }
  if (!containsHindi(state.srt)) {
    toast('Only works when the SRT is in Hindi (Devanagari).', 'err');
    return;
  }

  const prompt = buildHinglishPrompt(state.srt);

  // Auto-copy the prompt so the user only needs to paste in the chat box
  try {
    await navigator.clipboard.writeText(prompt);
  } catch (e) {
    // Fall back to a hidden textarea + execCommand (CEP supports this)
    try {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      document.execCommand('copy');
      ta.remove();
    } catch (e2) {
      toast('Could not copy the prompt — paste manually after the page opens.', 'err');
    }
  }

  if (target === 'chatgpt') {
    openExternal('https://chatgpt.com/');
    toast('Prompt copied · ChatGPT opened. Paste it in the chat.', 'ok');
  } else if (target === 'claude') {
    openExternal('https://claude.ai/new');
    toast('Prompt copied · Claude opened. Paste it in the chat.', 'ok');
  }
}

$openChatGPTBtn.addEventListener('click', () => sendToChatBot('chatgpt'));
$openClaudeBtn.addEventListener('click', () => sendToChatBot('claude'));

// ── Hinglish paste-back (modal) ────────────────────────────────────────────
// Trigger button opens a modal with textarea. Paste LLM result → Apply → SRT
// replaced + undo bar shown. Close button (×), backdrop click, or Escape
// dismisses without applying. Textarea content persists in localStorage so
// the paste survives a panel reload / Premiere tab change.
const $hinglishPasteOpenBtn  = el('hinglishPasteOpenBtn');
const $hinglishPasteModal    = el('hinglishPasteModal');
const $hinglishPasteArea     = el('hinglishPasteArea');
const $hinglishPasteCloseBtn = el('hinglishPasteCloseBtn');
const $hinglishPasteApplyBtn = el('hinglishPasteApplyBtn');
const $hinglishPasteCancelBtn = el('hinglishPasteCancelBtn');

const HINGLISH_PASTE_KEY = 'ss_hinglish_paste_buffer';

function openHinglishPasteModal() {
  if (!$hinglishPasteModal) return;
  // Restore last buffered text so a re-open doesn't lose work
  try {
    const stored = localStorage.getItem(HINGLISH_PASTE_KEY);
    if (stored && $hinglishPasteArea) $hinglishPasteArea.value = stored;
  } catch (e) {}
  $hinglishPasteModal.hidden = false;
  // Focus the textarea so the user can paste immediately
  setTimeout(() => { if ($hinglishPasteArea) $hinglishPasteArea.focus(); }, 30);
}

function closeHinglishPasteModal() {
  if (!$hinglishPasteModal) return;
  $hinglishPasteModal.hidden = true;
}

if ($hinglishPasteOpenBtn) {
  $hinglishPasteOpenBtn.addEventListener('click', openHinglishPasteModal);
}
if ($hinglishPasteCloseBtn) {
  $hinglishPasteCloseBtn.addEventListener('click', closeHinglishPasteModal);
}
// Backdrop click (clicking the dimmed area outside the card) closes the modal
if ($hinglishPasteModal) {
  $hinglishPasteModal.addEventListener('click', (e) => {
    if (e.target === $hinglishPasteModal) closeHinglishPasteModal();
  });
}
// Escape to close
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $hinglishPasteModal && !$hinglishPasteModal.hidden) {
    closeHinglishPasteModal();
  }
});

// Persist textarea content as user types
if ($hinglishPasteArea) {
  $hinglishPasteArea.addEventListener('input', () => {
    try { localStorage.setItem(HINGLISH_PASTE_KEY, $hinglishPasteArea.value); } catch (e) {}
  });
}

if ($hinglishPasteCancelBtn) {
  $hinglishPasteCancelBtn.addEventListener('click', () => {
    if (!$hinglishPasteArea) return;
    $hinglishPasteArea.value = '';
    try { localStorage.removeItem(HINGLISH_PASTE_KEY); } catch (e) {}
    $hinglishPasteArea.focus();
  });
}

if ($hinglishPasteApplyBtn) {
  $hinglishPasteApplyBtn.addEventListener('click', () => {
    const pasted = ($hinglishPasteArea && $hinglishPasteArea.value || '').trim();
    if (!pasted) { toast('Paste the LLM-returned SRT first.', 'err'); return; }
    if (pasted.indexOf('-->') < 0) {
      toast('Doesn\'t look like an SRT — needs --> timing lines.', 'err');
      return;
    }
    state.previousSrt = state.srt;
    hideUndoBar();
    state.srt = pasted;
    // Paste-back SRT has no per-word timings — disable word-by-word highlight
    // for placements off this SRT.
    state.words = [];
    if (state.view === 'srt') $srtEditor.value = state.srt;
    setOutputMeta('Applied pasted <strong>Hinglish SRT</strong> from your LLM session.');
    showUndoBar();
    updateHinglishBoostState();
    toast('Hinglish SRT applied.', 'ok');
    // Clear the buffer — the SRT now lives in state.srt — and close modal
    try { localStorage.removeItem(HINGLISH_PASTE_KEY); } catch (e) {}
    if ($hinglishPasteArea) $hinglishPasteArea.value = '';
    closeHinglishPasteModal();
  });
}

$hinglishBtn.addEventListener('click', () => convertToHinglish());

// ── Offline Hinglish (instant, no API) ────────────────────────────────────
const $hinglishOfflineBtn = el('hinglishOfflineBtn');
if ($hinglishOfflineBtn) {
  $hinglishOfflineBtn.addEventListener('click', () => {
    if (!state.srt) { toast('No SRT to convert.', 'err'); return; }
    if (!containsHindi(state.srt)) { toast('No Devanagari text detected in the SRT.', 'err'); return; }
    state.previousSrt = state.srt;
    hideUndoBar();
    state.srt = naiveDevanagariToLatin(state.srt);
    if (state.view === 'srt') $srtEditor.value = state.srt;
    setOutputMeta('Converted with <strong>offline transliterator</strong> · instant, no API used.');
    showUndoBar();
    updateHinglishBoostState();
    toast('Offline Hinglish done.', 'ok');
  });
}

// ── Output actions ─────────────────────────────────────────────────────────
$copyBtn.addEventListener('click', async () => {
  const text = state.view === 'srt' ? state.srt : state.transcript;
  try {
    await navigator.clipboard.writeText(text);
    toast(`${state.view === 'srt' ? 'SRT' : 'Transcript'} copied.`, 'ok');
  } catch {
    toast('Copy failed.', 'err');
  }
});

$downloadBtn.addEventListener('click', () => {
  const blob = new Blob([state.srt], { type: 'application/x-subrip;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = state.fileName;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
  toast('SRT saved.', 'ok');
});

// Populate the graphics style dropdown from STYLE_PRESETS (defined in styles-tab.js).
function populateGraphicsStyleDropdown() {
  const dd = document.getElementById('graphicsStyleDropdown');
  if (!dd || typeof STYLE_PRESETS === 'undefined') return;
  const menu = dd.querySelector('.dropdownMenu');
  const valueLabel = dd.querySelector('.dropdownValue');
  if (!menu || !valueLabel) return;

  // Default to Plain Text (blank), fallback to first preset
  const defaultPreset = STYLE_PRESETS.find((p) => p.id === 'blank') || STYLE_PRESETS[0];
  dd.dataset.value = defaultPreset.id;
  valueLabel.textContent = defaultPreset.name;

  let html = '';
  STYLE_PRESETS.forEach((p) => {
    const cls = (p.id === defaultPreset.id) ? ' class="active"' : '';
    html += `<li role="option" data-value="${p.id}"${cls}>${p.name}</li>`;
  });
  menu.innerHTML = html;
  menu.querySelectorAll('li[role="option"]').forEach((li) => bindDropdownOption(dd, li));
}

// Build a human-readable dump of a probe / textDiag payload for the guide card.
function _formatMogrtPropDump(payload) {
  if (!payload) return 'No diagnostic available.';
  const lines = [];
  if (Array.isArray(payload.components)) {
    payload.components.forEach((c) => {
      lines.push(`▸ ${c.source}  (${c.displayName || '—'})`);
      (c.props || []).forEach((p) => {
        const dn = p.dn || '∅';
        const nm = p.name ? ` / ${p.name}` : '';
        const tp = p.type ? ` [type ${p.type}]` : '';
        const vl = p.value ? `  = "${p.value}"` : '';
        lines.push(`    [${p.i}] ${dn}${nm}${tp}${vl}`);
      });
    });
  } else if (Array.isArray(payload.props)) {
    payload.props.forEach((p) => {
      const flag = p.set ? '✓' : '·';
      lines.push(`${flag} ${p.label || ''} type=${p.type || '?'}`);
    });
  }
  return lines.length ? lines.join('\n') : 'No properties enumerated.';
}

// Probe a single MOGRT instance and dump every property to a guide card.
async function runMogrtProbe() {
  if (!IS_CEP) return toast('Open inside Premiere Pro to probe.', 'info');
  const dd = document.getElementById('graphicsStyleDropdown') || document.getElementById('editStyleDropdown');
  const styleId = dd && dd.dataset.value;
  const preset =
    typeof STYLE_PRESETS !== 'undefined' &&
    STYLE_PRESETS.find((p) => p.id === styleId);
  if (!preset) return toast('Pick a style first.', 'err');

  const encodedMogrt = encodeURIComponent(preset.file);
  toast(`Probing ${preset.name}…`, 'info');
  const res = await evalJSX(`probeMogrtProperties("${encodedMogrt}", -1)`);
  if (!res || !res.ok) {
    toast((res && res.error) || 'Probe failed.', 'err');
    return;
  }
  showTimelineGuide(
    `Probe: ${res.mogrtName}`,
    'One test clip was placed on V' +
      ((res.trackIndex || 0) + 1) +
      '. Property dump:\n\n' +
      _formatMogrtPropDump(res) +
      '\n\nCopy this and send it back so the property name can be hard-mapped.'
  );
}

// Motion Captions handler — places SRT as MOGRT clips on a video track.
async function handlePlaceCaptions() {
  if (!state.srt) return toast('No SRT generated yet.', 'err');
  if (!IS_CEP) return toast('Open inside Premiere Pro to import.', 'info');

  const dd = document.getElementById('graphicsStyleDropdown');
  const styleId = (dd && dd.dataset.value) || 'blank';
  const preset = (typeof STYLE_PRESETS !== 'undefined')
    ? STYLE_PRESETS.find((p) => p.id === styleId)
    : null;
  if (!preset) {
    toast('Pick a style first.', 'err');
    return;
  }

  const btn = document.getElementById('placeCaptionsBtn');
  if (btn) btn.disabled = true;
  toast(`Placing ${preset.name} Motion Captions…`, 'info');

  const encodedSrt = encodeURIComponent(state.srt);
  const encodedMogrt = encodeURIComponent(preset.file);
  const fitToggle = document.getElementById('autoFitWidthToggle');
  const autoFit   = fitToggle ? !!fitToggle.checked : true;

  // Build a per-entry word-timing array if we have word-level data. Each
  // outer array index corresponds to one SRT entry (by start-time match).
  // Inner array: [{ text, t }, …] where t = word.start - entry.start in
  // seconds (clip-local). Empty array if no words for that entry.
  const wordsByEntry = sliceWordsForSrtEntries(state.srt, state.words);
  const encodedWords = encodeURIComponent(JSON.stringify(wordsByEntry));

  // If the user picked a word-by-word-capable style but state.words is
  // empty (old SRT pre-deploy, paste-back SRT, or transcription that didn't
  // return word timings), warn so they know the per-word reveal won't kick
  // in. Heuristic: a style that exposes Word Start Time N controls (or has
  // "captions"/"line by line"/"karaoke" in its name).
  const styleName = (preset && (preset.name || '') + '').toLowerCase();
  const looksWordByWord =
    styleName.indexOf('line-by-line') >= 0 ||
    styleName.indexOf('line by line') >= 0 ||
    styleName.indexOf('karaoke')       >= 0 ||
    styleName.indexOf('beast')         >= 0 ||
    (preset && preset.id === 'blank');
  if (looksWordByWord && (!state.words || state.words.length === 0)) {
    toast(
      'No word timings available — re-transcribe to enable per-word reveal.',
      'info'
    );
  }

  const res = await evalJSX(
    `placeSrtAsGraphics("${encodedSrt}", "${encodedMogrt}", -1, ${autoFit ? 'true' : 'false'}, "${encodedWords}")`
  );

  if (btn) btn.disabled = false;

  if (!res || !res.ok) {
    toast((res && res.error) || 'Could not place Motion Captions.', 'err');
    return;
  }

  const trackLabel = `V${(res.trackIndex || 0) + 1}`;
  const all = res.placed === res.total;

  if (res.textsApplied === 0 && res.placed > 0) {
    toast(`Placed ${res.placed} clips but text didn't populate.`, 'err');
    showTimelineGuide(
      'Text didn\'t populate — property names to map',
      `Style: ${res.mogrtName}\n` +
        `Placed ${res.placed}/${res.total} on ${trackLabel}.\n\n` +
        `These properties were tried (✓ = setValue succeeded, · = failed):\n\n` +
        _formatMogrtPropDump(res.textDiag) +
        `\n\nAlt+click the “Place Captions” button to run a deeper probe and dump every component's full property list. Send that back and the property name can be hard-mapped for this MOGRT.`
    );
    return;
  }

  if (all && res.textsApplied === res.placed) {
    toast(`Placed all ${res.placed} Motion Captions on ${trackLabel} ✓`, 'ok');
  } else if (all) {
    toast(`Placed all ${res.placed} on ${trackLabel}. Text on ${res.textsApplied}.`, 'info');
  } else {
    toast(
      `Placed ${res.placed} of ${res.total} on ${trackLabel}. Text on ${res.textsApplied}.`,
      'info'
    );
  }
}

const $placeCaptionsBtn = el('placeCaptionsBtn');
if ($placeCaptionsBtn) {
  $placeCaptionsBtn.addEventListener('click', (e) => {
    if (e && e.altKey) {
      runMogrtProbe();
      return;
    }
    handlePlaceCaptions();
  });
  $placeCaptionsBtn.title =
    'Place captions as Motion Caption MOGRT clips on a video track (Alt+click to probe MOGRT properties)';
}

// (Caption-track import removed — Motion Captions MOGRT path is the only workflow.)

// ── Inline guide card for timeline errors ─────────────────────────────────────
function showTimelineGuide(title, body) {
  const prev = document.getElementById('timelineGuideCard');
  if (prev) prev.remove();

  const card = document.createElement('div');
  card.id = 'timelineGuideCard';
  card.className = 'styleGuideCard';   // reuse the same CSS we built for Styles tab
  card.style.marginBottom = '0';

  const header = document.createElement('div');
  header.className = 'styleGuideHeader';

  const titleEl = document.createElement('strong');
  titleEl.textContent = title;

  const copyBtn = document.createElement('button');
  copyBtn.className = 'iconBtn ghost';
  copyBtn.type = 'button';
  copyBtn.setAttribute('aria-label', 'Copy probe output');
  copyBtn.title = 'Copy';
  copyBtn.innerHTML = '<span class="material-symbols-outlined">content_copy</span>';

  const closeBtn = document.createElement('button');
  closeBtn.className = 'iconBtn ghost';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Dismiss');
  closeBtn.title = 'Dismiss';
  closeBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
  closeBtn.addEventListener('click', () => card.remove());

  header.appendChild(titleEl);
  header.appendChild(copyBtn);
  header.appendChild(closeBtn);

  const bodyEl = document.createElement('pre');
  bodyEl.className = 'styleGuideBody';
  bodyEl.textContent = body;

  // Wire up the copy button — copy the full "title\n\nbody" to clipboard.
  // CEP panels are Chromium so navigator.clipboard works when available; we
  // fall back to a hidden textarea + execCommand for older builds.
  copyBtn.addEventListener('click', async () => {
    const payload = String(title || '') + '\n\n' + String(body || '');
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(payload);
        copied = true;
      }
    } catch (e) { /* fall through to legacy path */ }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = payload;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.pointerEvents = 'none';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) {}
    }

    // Brief visual confirmation on the button itself
    const orig = copyBtn.innerHTML;
    copyBtn.innerHTML = copied
      ? '<span class="material-symbols-outlined">check</span>'
      : '<span class="material-symbols-outlined">error</span>';
    setTimeout(() => { copyBtn.innerHTML = orig; }, 1200);

    if (typeof toast === 'function') {
      toast(copied ? 'Probe output copied.' : 'Copy failed.', copied ? 'ok' : 'err');
    }
  });

  card.appendChild(header);
  card.appendChild(bodyEl);

  // Insert just before the "Add to Timeline" button row so it's visible
  const outputActions = document.querySelector('.outputActions');
  if (outputActions) {
    outputActions.insertBefore(card, outputActions.firstChild);
  }
}

$clearOutputBtn.addEventListener('click', () => {
  state.srt = ''; state.transcript = ''; state.previousSrt = null;
  $srtEditor.value = '';
  $outputCard.hidden = true;
  hideUndoBar();
  updateHinglishBoostState();
});

// ── Toolbar actions ────────────────────────────────────────────────────────
// Normal click → reload sequence info.
// Alt+click → run caption track diagnostic (so we can see which API surface works).
$refreshBtn.addEventListener('click', (e) => {
  if (e.altKey) {
    runCaptionTrackDiagnostic();
  } else {
    loadSequence();
  }
});
$transcribeBtn.addEventListener('click', transcribeActiveSequence);

// ── Caption track diagnostic ──────────────────────────────────────────────────
async function runCaptionTrackDiagnostic() {
  if (!IS_CEP) {
    toast('Diagnostic only works inside Premiere.', 'info');
    return;
  }
  toast('Running diagnostic…', 'info');
  const res = await evalJSX('debugCaptionTracks()');

  // Render in a guide card so the user can copy the JSON for us
  const json = JSON.stringify(res, null, 2);

  const prev = document.getElementById('captionDiagCard');
  if (prev) prev.remove();

  const card = document.createElement('div');
  card.id = 'captionDiagCard';
  card.className = 'styleGuideCard';

  const header = document.createElement('div');
  header.className = 'styleGuideHeader';

  const titleEl = document.createElement('strong');
  titleEl.textContent = 'Caption track diagnostic';

  const copyBtn = document.createElement('button');
  copyBtn.className = 'iconBtn ghost';
  copyBtn.type = 'button';
  copyBtn.title = 'Copy diagnostic JSON';
  copyBtn.setAttribute('aria-label', 'Copy diagnostic');
  copyBtn.innerHTML = '<span class="material-symbols-outlined">content_copy</span>';
  copyBtn.addEventListener('click', () => {
    try {
      navigator.clipboard.writeText(json);
      toast('Diagnostic copied ✓', 'ok');
    } catch { toast('Copy failed.', 'err'); }
  });

  const closeBtn = document.createElement('button');
  closeBtn.className = 'iconBtn ghost';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Dismiss');
  closeBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
  closeBtn.addEventListener('click', () => card.remove());

  const btnRow = document.createElement('div');
  btnRow.style.display = 'flex';
  btnRow.style.gap = '4px';
  btnRow.appendChild(copyBtn);
  btnRow.appendChild(closeBtn);

  header.appendChild(titleEl);
  header.appendChild(btnRow);

  const bodyEl = document.createElement('pre');
  bodyEl.className = 'styleGuideBody';
  bodyEl.style.maxHeight = '300px';
  bodyEl.style.overflow = 'auto';
  bodyEl.style.fontFamily = 'Consolas, "SFMono-Regular", monospace';
  bodyEl.style.fontSize = '10px';
  bodyEl.textContent = json;

  card.appendChild(header);
  card.appendChild(bodyEl);

  const transcribePanel = document.getElementById('transcribePanel');
  if (transcribePanel) {
    transcribePanel.insertBefore(card, transcribePanel.firstChild);
    transcribePanel.scrollTop = 0;
  }
}
$openWebBtn.addEventListener('click', () => {
  openExternal(API_BASE + '/');
});

// ── Language dropdown → sync Force auto detection toggle ───────────────────
function syncForceDetectToggle() {
  const langToggle = el('languageDetectionToggle');
  const langRow    = langToggle ? langToggle.closest('.fieldRow') : null;
  if (!langToggle || !langRow) return;
  const isAuto = getOption('language') === 'auto';
  langToggle.disabled = isAuto;
  langRow.style.opacity = isAuto ? '0.4' : '';
  langRow.title = isAuto ? 'Already using Auto detect — this toggle has no effect' : '';
}

// ── Init ───────────────────────────────────────────────────────────────────
initDropdowns();
initCollapsibleOptions();
initCaptionMode();
initViewToggle();
initEditorSync();
// populateGraphicsStyleDropdown() is invoked from styles-tab.js AFTER it defines
// STYLE_PRESETS — calling it here runs too early (STYLE_PRESETS still undefined).
updateHinglishBoostState();
loadSequence();

// Auto-fit-width toggle: restore last state (default on), persist on change.
(function initAutoFitWidthToggle() {
  const cb = document.getElementById('autoFitWidthToggle');
  if (!cb) return;
  const KEY = 'ss_autofit_width';
  try {
    const stored = localStorage.getItem(KEY);
    if (stored !== null) cb.checked = stored === '1';
  } catch (e) {}
  cb.addEventListener('change', () => {
    try { localStorage.setItem(KEY, cb.checked ? '1' : '0'); } catch (e) {}
  });
})();

// Auto-refresh Edit Selected panel when user focuses back on the CEP panel
if (IS_CEP && cs && cs.addEventListener) {
  try {
    cs.addEventListener('com.adobe.csxs.events.ApplicationActivate', function () {
      if (typeof refreshEditSelection === 'function') refreshEditSelection();
    });
  } catch (e) {}
}

// Wire language dropdown change → update force-detect toggle state
const $langDropdown = document.querySelector('.dropdown[data-name="language"]');
if ($langDropdown) {
  $langDropdown.addEventListener('change', syncForceDetectToggle);
}
syncForceDetectToggle(); // set correct state on load

// Mutual exclusion between In/Out range and Selected-clip toggles
if ($useInOutToggle && $useSelectedClipToggle) {
  $useInOutToggle.addEventListener('change', () => {
    if ($useInOutToggle.checked) $useSelectedClipToggle.checked = false;
  });
  $useSelectedClipToggle.addEventListener('change', () => {
    if ($useSelectedClipToggle.checked) $useInOutToggle.checked = false;
  });
}
