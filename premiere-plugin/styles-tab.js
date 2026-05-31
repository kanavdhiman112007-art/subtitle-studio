/* ─────────────────────────────────────────────────────────────────────────
   Subtitle Studio – Styles Tab  v2.0.0
   Motion Captions preset browser + Edit Selected panel.
   Depends on: panel.js (IS_CEP, evalJSX, cs, toast, bindDropdownOption, state)
   ───────────────────────────────────────────────────────────────────────── */

// ── Preset definitions ───────────────────────────────────────────────────────
// file: path relative to %APPDATA%\Adobe\Common\Motion Graphics Templates\
// anim: CSS class suffix that maps to a @keyframes in panel.css
const STYLE_PRESETS = [

  // ── Plain text (default — resolves to best caption MOGRT on this machine) ─
  {
    id: 'blank',
    name: 'Plain Text',
    desc: 'Auto-picks the best installed caption MOGRT',
    category: 'captions',
    file: '__blank__',
    anim: 'fade',
  },

  // ── Our own MOGRT, authored via AE script (mogrt-authoring/ae-scripts) ──
  // Lives in %APPDATA%\Adobe\Common\Motion Graphics Templates\Subtitle Studio\.
  // Exposes Caption Text + Font Size + Primary Color + Highlight Color + Bold + Italic.
  {
    id: 'ss-caption',
    name: 'Studio Caption',
    desc: 'Our own MOGRT — font, size, color, bold, italic all editable',
    category: 'captions',
    file: 'Subtitle Studio/SubtitleStudioCaption.mogrt',
    anim: 'fade',
  },

  // ── Line-by-line caption styles (rely on user-installed MOGRT files) ─────
  {
    id: 'line-captions',
    name: 'Line-by-line Captions',
    desc: 'Word-by-word reveal — needs the matching MOGRT installed',
    category: 'captions',
    file: 'Line by line Captions 02.mogrt',
    anim: 'kinetic',
  },
  {
    id: 'line-beast',
    name: 'Beast Captions',
    desc: 'Bold viral-style captions — needs the matching MOGRT installed',
    category: 'captions',
    file: 'Line by line Beast 01.mogrt',
    anim: 'kinetic',
  },

  // ── Slide presets ─────────────────────────────────────────────────────────
  {
    id: 'rtl',
    name: 'Slide R→L',
    desc: 'Right to left',
    category: 'slides',
    file: 'Sliding_Right_To_Left.mogrt',
    anim: 'slideRTL',
  },
  {
    id: 'btu',
    name: 'Slide ↑',
    desc: 'Bottom to top',
    category: 'slides',
    file: 'Sliding_Bottom_To_Up.mogrt',
    anim: 'slideUp',
  },
  {
    id: 'smooth',
    name: 'Smooth ←',
    desc: 'Smooth slide left',
    category: 'slides',
    file: 'Smooth_Slide_Left.mogrt',
    anim: 'smoothSlide',
  },

  // ── Other effects ─────────────────────────────────────────────────────────
  {
    id: 'spread',
    name: 'Spread In',
    desc: 'Text expands to reveal',
    category: 'other',
    file: 'ANIMATED #1 (Spread in).mogrt',
    anim: 'spreadIn',
  },
  {
    id: 'slide1',
    name: 'Slide #1',
    desc: 'Classic title slide',
    category: 'other',
    file: 'SLIDE #1.mogrt',
    anim: 'kinetic',
  },
  {
    id: 'distort',
    name: 'Distort',
    desc: 'Warp & glitch effect',
    category: 'other',
    file: 'DISTORT (Warp).mogrt',
    anim: 'distort',
  },

  // ── Built-in Premiere captions ────────────────────────────────────────────
  {
    id: 'bold-web',
    name: 'Bold',
    desc: 'Bold caption style',
    category: 'captions',
    file: 'Captions and Subtitles/Bold Web Caption.mogrt',
    anim: 'beast',
  },
  {
    id: 'modern-web',
    name: 'Modern',
    desc: 'Modern clean style',
    category: 'captions',
    file: 'Captions and Subtitles/Modern Web Caption.mogrt',
    anim: 'kinetic',
  },
  {
    id: 'classic-web',
    name: 'Classic',
    desc: 'Classic subtitle look',
    category: 'captions',
    file: 'Captions and Subtitles/Classic Web Caption.mogrt',
    anim: 'slideUp',
  },
  {
    id: 'film-web',
    name: 'Film',
    desc: 'Cinematic style',
    category: 'captions',
    file: 'Captions and Subtitles/Film Web Caption.mogrt',
    anim: 'smoothSlide',
  },
  {
    id: 'simple-web',
    name: 'Simple',
    desc: 'Minimal clean',
    category: 'captions',
    file: 'Captions and Subtitles/Simple Web Caption.mogrt',
    anim: 'fade',
  },
];

// ── Tab switching ────────────────────────────────────────────────────────────
function initPanelTabs() {
  const transcribePanel = document.getElementById('transcribePanel');
  const stylesPanel     = document.getElementById('stylesPanel');

  document.querySelectorAll('.panelTab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update tab buttons
      document.querySelectorAll('.panelTab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });

      // Swap panels
      if (transcribePanel) {
        const hide = target !== 'transcribe';
        transcribePanel.hidden = hide;
        transcribePanel.classList.toggle('panelInactive', hide);
      }
      if (stylesPanel) {
        const hide = target !== 'styles';
        stylesPanel.hidden = hide;
        stylesPanel.classList.toggle('panelInactive', hide);
      }

      // Scroll the now-active panel back to the top
      const activePanel = target === 'styles' ? stylesPanel : transcribePanel;
      if (activePanel) activePanel.scrollTop = 0;

      // Refresh Edit Selected when switching to Styles tab
      if (target === 'styles' && typeof refreshEditSelection === 'function') {
        refreshEditSelection();
      }
    });
  });

  // ── Sub-tabs inside Styles tab (Pick / Edit) ───────────────────────────────
  document.querySelectorAll('.stylesSubTab').forEach((subTab) => {
    subTab.addEventListener('click', () => {
      const target = subTab.dataset.subtab;

      // Update sub-tab buttons
      document.querySelectorAll('.stylesSubTab').forEach((t) => {
        t.classList.toggle('active', t === subTab);
        t.setAttribute('aria-selected', t === subTab ? 'true' : 'false');
      });

      // Show/hide sub-panels
      document.querySelectorAll('.stylesSubPanel').forEach((p) => {
        p.hidden = p.dataset.subpanel !== target;
      });

      // Scroll the styles panel back to the top so the switch feels instant
      if (stylesPanel) stylesPanel.scrollTop = 0;

      // Refresh Edit Selected when switching to Edit sub-tab
      if (target === 'edit' && typeof refreshEditSelection === 'function') {
        refreshEditSelection();
      }
    });
  });
}

// ── Favorites ─────────────────────────────────────────────────────────────────
const FAV_KEY = 'ss_style_favs';

function getFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); }
  catch (e) { return []; }
}
function setFavs(ids) {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(ids)); } catch (e) {}
}
function isFav(id) { return getFavs().indexOf(id) >= 0; }
function toggleFav(id, btn) {
  const favs = getFavs();
  const idx  = favs.indexOf(id);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.unshift(id);
  }
  setFavs(favs);
  // Sync all fav buttons for this id (card may appear in multiple grids)
  document.querySelectorAll('.styleFavBtn[data-id="' + id + '"]').forEach((b) => {
    const active = favs.indexOf(id) >= 0;
    b.classList.toggle('active', active);
    b.setAttribute('aria-label', active ? 'Remove from favorites' : 'Add to favorites');
  });
}

// ── Recent ────────────────────────────────────────────────────────────────────
const RECENT_KEY = 'ss_style_recent';
const RECENT_MAX = 3;

function getRecent() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); }
  catch (e) { return []; }
}
function addRecent(id) {
  if (!id) return;
  const recent = getRecent().filter((r) => r !== id);
  recent.unshift(id);
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, RECENT_MAX))); } catch (e) {}
  renderRecentRow();
}
function renderRecentRow() {
  const section = document.getElementById('recentSection');
  const grid    = document.getElementById('stylesGridRecent');
  if (!section || !grid) return;

  grid.innerHTML = '';
  const recent = getRecent();
  if (recent.length === 0) {
    section.hidden = true;
    return;
  }
  section.hidden = false;
  recent.forEach((id) => {
    const preset = STYLE_PRESETS.find((p) => p.id === id);
    if (preset) grid.appendChild(buildStyleCard(preset));
  });
}

// ── Card builder ──────────────────────────────────────────────────────────────
function buildStyleCard(preset) {
  const card = document.createElement('div');
  card.className  = 'styleCard';
  card.dataset.mogrt    = preset.file;
  card.dataset.id       = preset.id;
  card.dataset.category = preset.category;

  // Preview box with looping CSS animation
  const preview = document.createElement('div');
  preview.className = 'stylePreview';
  const anim = document.createElement('div');
  anim.className   = 'previewAnim anim-' + preset.anim;
  anim.textContent = 'CAPTION';
  preview.appendChild(anim);

  // Info
  const info = document.createElement('div');
  info.className = 'styleInfo';
  info.innerHTML =
    '<span class="styleName">' + preset.name + '</span>' +
    '<span class="styleDesc">' + preset.desc + '</span>';

  // ── Action row ────────────────────────────────────────────────────────────
  const actions = document.createElement('div');
  actions.className = 'styleCardActions';

  // Apply (full SRT) button
  const applyBtn = document.createElement('button');
  applyBtn.className   = 'styleApplyBtn';
  applyBtn.type        = 'button';
  applyBtn.textContent = 'Apply';
  applyBtn.title       = 'Place all SRT captions as Motion Captions on a video track';
  applyBtn.addEventListener('click', () => {
    addRecent(preset.id);
    handleStyleApply(preset, applyBtn);
  });

  // Drop at playhead button
  const dropBtn = document.createElement('button');
  dropBtn.className = 'styleDropBtn iconBtn ghost';
  dropBtn.type      = 'button';
  dropBtn.title     = 'Place one clip at playhead';
  dropBtn.setAttribute('aria-label', 'Place one clip at playhead');
  dropBtn.innerHTML = '<span class="material-symbols-outlined">ads_click</span>';
  dropBtn.addEventListener('click', () => {
    addRecent(preset.id);
    handleDropAtPlayhead(preset, dropBtn);
  });

  // Favorite toggle button
  const favBtn    = document.createElement('button');
  favBtn.className = 'styleFavBtn iconBtn ghost';
  favBtn.type      = 'button';
  favBtn.dataset.id = preset.id;
  const favActive  = isFav(preset.id);
  favBtn.classList.toggle('active', favActive);
  favBtn.title     = favActive ? 'Remove from favorites' : 'Add to favorites';
  favBtn.setAttribute('aria-label', favActive ? 'Remove from favorites' : 'Add to favorites');
  favBtn.innerHTML = '<span class="material-symbols-outlined">star</span>';
  favBtn.addEventListener('click', () => toggleFav(preset.id, favBtn));

  actions.appendChild(applyBtn);
  actions.appendChild(dropBtn);
  actions.appendChild(favBtn);

  card.appendChild(preview);
  card.appendChild(info);
  card.appendChild(actions);
  return card;
}

// ── Render all category grids ─────────────────────────────────────────────────
function renderStyleCards() {
  const grids = {
    slides:   document.getElementById('stylesGridSlides'),
    other:    document.getElementById('stylesGridOther'),
    captions: document.getElementById('stylesGridCaptions'),
  };

  STYLE_PRESETS.forEach((preset) => {
    const grid = grids[preset.category];
    if (!grid) return;
    grid.appendChild(buildStyleCard(preset));
  });
}

// ── Apply full SRT as Motion Captions ─────────────────────────────────────────
async function handleStyleApply(preset, btn) {
  if (!IS_CEP) {
    toast('Open inside Premiere Pro to apply styles.', 'info');
    return;
  }

  if (typeof state === 'undefined' || !state.srt) {
    showStyleGuide(
      'Generate an SRT first',
      'The Apply button drops one styled graphic clip per subtitle on a ' +
      'video track. You need an SRT before that can happen.\n\n' +
      '1. Switch to the Transcribe tab\n' +
      '2. Upload audio/video, or use the active sequence\n' +
      '3. Click Generate SRT\n' +
      '4. Come back here and click Apply again'
    );
    return;
  }

  btn.disabled    = true;
  btn.textContent = '…';

  const encodedSrt   = encodeURIComponent(state.srt);
  const encodedMogrt = encodeURIComponent(preset.file);
  const res = await evalJSX('placeSrtAsGraphics("' + encodedSrt + '", "' + encodedMogrt + '", -1)');

  btn.disabled    = false;
  btn.textContent = 'Apply';

  if (!res || !res.ok) {
    toast((res && res.error) || 'Could not apply style.', 'err');
    return;
  }

  const trackLabel = 'V' + ((res.trackIndex || 0) + 1);
  if (res.placed === res.total && res.textsApplied === res.placed) {
    toast(preset.name + ' applied — ' + res.placed + ' captions on ' + trackLabel + ' ✓', 'ok');
    return;
  }

  if (res.placed > 0 && res.textsApplied === 0) {
    showStyleGuide(
      'Placed clips but text didn\'t populate',
      res.placed + ' "' + preset.name + '" graphics were placed on ' + trackLabel + ', ' +
      'but Premiere didn\'t accept the text content for this MOGRT.\n\n' +
      'Switch to the Transcribe tab and Alt+click "Place Captions" to run a ' +
      'property probe — paste the result back so this MOGRT can be mapped.'
    );
    return;
  }

  toast(
    'Placed ' + res.placed + '/' + res.total + ' on ' + trackLabel + '. Text set on ' + res.textsApplied + '.',
    'info'
  );
}

// ── Drop one clip at playhead ─────────────────────────────────────────────────
async function handleDropAtPlayhead(preset, btn) {
  if (!IS_CEP) {
    toast('Open inside Premiere Pro to place clips.', 'info');
    return;
  }

  btn.disabled = true;
  const origHTML = btn.innerHTML;
  btn.innerHTML  = '<span class="material-symbols-outlined spin">progress_activity</span>';

  const encodedMogrt = encodeURIComponent(preset.file);
  const res = await evalJSX('placeClipAtPlayhead("' + encodedMogrt + '")');

  btn.disabled  = false;
  btn.innerHTML = origHTML;

  if (!res || !res.ok) {
    toast((res && res.error) || 'Could not place clip.', 'err');
    return;
  }

  const timeStr    = res.timecode || '';
  const trackLabel = res.trackIndex !== undefined ? 'V' + (res.trackIndex + 1) : 'video track';
  toast(
    preset.name + ' placed' + (timeStr ? ' at ' + timeStr : '') + ' on ' + trackLabel + ' ✓',
    'ok'
  );
}

// ── Edit Selected panel ───────────────────────────────────────────────────────
const editState = { clips: [], loading: false };
// Monotonic counters for stale-response detection (same pattern as panel.js loadSequence)
let _refreshEditSelRunId  = 0;
let _refreshPropEditorRunId = 0;
let _propEditorLoading = false;

const EDIT_SEL_TIMEOUT_MS  = 8000;  // 8 s before giving up on getSelectedMogrtClips
const PROP_EDITOR_TIMEOUT_MS = 10000; // 10 s before giving up on getMgtPropertiesForSelected

async function refreshEditSelection() {
  if (!IS_CEP) return;
  if (editState.loading) return;

  editState.loading = true;
  const myRun = ++_refreshEditSelRunId;

  const emptyEl  = document.getElementById('editSelectEmpty');
  const controls = document.getElementById('editControls');
  const countEl  = document.querySelector('.editSelCount');

  let res;
  try {
    res = await withTimeout(
      evalJSX('getSelectedMogrtClips()'),
      EDIT_SEL_TIMEOUT_MS,
      { ok: false, error: 'Timed out reading selection — Premiere CEP bridge unresponsive.' }
    );
  } finally {
    // Always release the lock so future refreshes aren't permanently blocked.
    if (myRun === _refreshEditSelRunId) editState.loading = false;
  }

  // Discard stale response if a newer call superseded this one.
  if (myRun !== _refreshEditSelRunId) return;

  if (!res || !res.ok) {
    // Surface the actual ExtendScript error instead of silently going empty
    editState.clips = [];
    if (emptyEl) {
      emptyEl.hidden = false;
      const pEl = emptyEl.querySelector('p');
      if (pEl) pEl.textContent = res && res.error
        ? 'Selection check failed: ' + res.error
        : 'No response from Premiere. Try restarting Premiere if you just updated the plugin.';
    }
    if (controls) controls.hidden = true;
    if (countEl)  countEl.textContent = '⚠ error';
    return;
  }

  if (!res.clips || res.clips.length === 0) {
    editState.clips = [];
    if (emptyEl) {
      emptyEl.hidden = false;
      const pEl = emptyEl.querySelector('p');
      if (pEl) pEl.textContent = 'Select Motion Caption clips on your timeline to edit them here.';
    }
    if (controls) controls.hidden = true;
    if (countEl)  countEl.textContent = '0 selected';
    return;
  }

  editState.clips = res.clips;

  if (emptyEl)  emptyEl.hidden  = true;
  if (controls) controls.hidden = false;
  if (countEl)  countEl.textContent = res.clips.length + ' selected'
                                     + (res.diag ? ' · ' + res.diag : '');

  // Populate text area: if all clips share the same text show it, else show all
  const editTextArea = document.getElementById('editTextArea');
  if (editTextArea) {
    if (res.textSkipped) {
      editTextArea.value = '';
      editTextArea.placeholder = res.clips.length > 1
        ? '(mixed — overwrite)'
        : 'Override caption text...';
    } else {
      const texts   = res.clips.map((c) => c.currentText || '');
      const unique  = texts.filter((t, i, a) => a.indexOf(t) === i);
      editTextArea.value       = unique.length === 1 ? unique[0] : texts.join('\n');
      editTextArea.placeholder = unique.length > 1
        ? '(mixed — overwrite)'
        : 'Override caption text…';

    }

    // Resize the textarea: small for a single clip, much taller when many clips
    // are selected so the user can edit each line comfortably. Cap at 14 rows so
    // it never eats the whole panel.
    const n = res.clips.length;
    let rows;
    if (n <= 1)       rows = 2;
    else if (n <= 3)  rows = 4;
    else if (n <= 6)  rows = 7;
    else if (n <= 10) rows = 10;
    else              rows = 14;
    editTextArea.rows = rows;
    editTextArea.classList.toggle('editTextArea--multi', n > 1);
  }

  // Also refresh the full property editor whenever selection changes.
  refreshPropEditor();
}

// ── Dual family + style picker (Premiere Composer-style) ───────────────────
// For properties whose value is a PostScript name like "Montserrat-Black":
//  - Left dropdown: pick the family ("Montserrat")
//  - Right dropdown: pick the style ("Black", "Regular", "Light Italic", …)
//                    only shows styles actually available for the chosen family
// Changing either dropdown writes the combined PostScript name back to the MOGRT.
function _buildFamilyStyleDualPicker(p) {
  const wrap = document.createElement('div');
  wrap.className = 'fontFamilyStyleCombo';

  const currentPS = String(p.value || '');
  let currentFamily = '';
  let currentStyle  = '';

  const familyPicker = buildSearchableFontPicker({
    currentValue: currentPS,
    options: [{ value: '__loading__', label: 'Loading fonts…', disabled: true }],
    placeholder: 'Pick a font',
    onSelect: () => {},  // wired after fonts load
  });
  const stylePicker = buildSearchableFontPicker({
    currentValue: '',
    options: [{ value: '__loading__', label: '—', disabled: true }],
    placeholder: 'Style',
    onSelect: () => {},
  });
  familyPicker.classList.add('fontPicker--family');
  stylePicker.classList.add('fontPicker--style');
  wrap.appendChild(familyPicker);
  wrap.appendChild(stylePicker);

  _loadInstalledFonts().then((cache) => {
    if (!cache || cache.unavailable || !cache.families || !cache.families.length) {
      const errMsg = (cache && cache.error) ? String(cache.error) : 'Premiere font API returned no results.';
      familyPicker._replaceOptions([{ value: '__error__', label: '⚠ ' + errMsg, disabled: true }]);
      stylePicker._replaceOptions([{ value: '__error__', label: '—', disabled: true }]);
      return;
    }

    // Locate current family + style from the PostScript name
    for (let fi = 0; fi < cache.families.length; fi++) {
      const fam = cache.families[fi];
      for (let si = 0; si < fam.styles.length; si++) {
        if (fam.styles[si].ps === currentPS) {
          currentFamily = fam.name;
          currentStyle  = fam.styles[si].style;
          break;
        }
      }
      if (currentFamily) break;
    }
    // Fallback: split on first dash
    if (!currentFamily && currentPS) {
      const idx = currentPS.indexOf('-');
      currentFamily = idx > 0 ? currentPS.substring(0, idx).replace(/([a-z])([A-Z])/g, '$1 $2') : currentPS;
      currentStyle  = idx > 0 ? currentPS.substring(idx + 1).replace(/([a-z])([A-Z])/g, '$1 $2') : 'Regular';
    }

    // Set family dropdown value + options
    const familyOptions = cache.families.map((f) => ({ value: f.name, label: f.name }));
    familyPicker._replaceOptions(familyOptions);
    if (currentFamily) {
      const lbl = familyPicker.querySelector('.fontPickerValue');
      if (lbl) lbl.textContent = currentFamily;
    }

    // Build style options for the currently-selected family
    function styleOptionsFor(famName) {
      const fam = cache.families.find((f) => f.name === famName);
      if (!fam) return [];
      return fam.styles.map((s) => ({ value: s.ps, label: s.style }));
    }

    function refreshStylesForFamily(famName, preserveStyle) {
      const opts = styleOptionsFor(famName);
      stylePicker._replaceOptions(opts.length ? opts : [{ value: '__none__', label: 'No styles', disabled: true }]);
      if (opts.length) {
        // Try to keep current style; else first
        let pick = opts.find((o) => o.label === preserveStyle);
        if (!pick) pick = opts.find((o) => /^regular$/i.test(o.label));
        if (!pick) pick = opts[0];
        currentStyle = pick.label;
        const lbl = stylePicker.querySelector('.fontPickerValue');
        if (lbl) lbl.textContent = pick.label;
        return pick.value;
      }
      return null;
    }

    refreshStylesForFamily(currentFamily, currentStyle);

    // Rewire onSelect callbacks now that we have real data
    familyPicker._onSelect = (newFamily) => {
      currentFamily = newFamily;
      const newPS = refreshStylesForFamily(newFamily, currentStyle);
      if (newPS) applyPropChange(p, newPS);
    };
    stylePicker._onSelect = (newPS) => {
      // Find the style label for display
      const fam = cache.families.find((f) => f.name === currentFamily);
      const styleObj = fam && fam.styles.find((s) => s.ps === newPS);
      if (styleObj) currentStyle = styleObj.style;
      applyPropChange(p, newPS);
    };
  });

  return wrap;
}

// ── Composer-style searchable font picker ───────────────────────────────────
// Custom dropdown widget: button → opens a panel with a search input + a
// scrollable list of options. Options can be grouped (used for PostScript
// names grouped by family). Clicking outside closes the panel.
function buildSearchableFontPicker({ currentValue, options: initialOptions, onSelect, placeholder }) {
  let options = initialOptions || [];
  const wrap = document.createElement('div');
  wrap.className = 'fontPicker';

  // Trigger button — shows the current value + chevron
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'fontPickerBtn';
  const valSpan = document.createElement('span');
  valSpan.className = 'fontPickerValue';
  valSpan.textContent = currentValue || placeholder || '(none)';
  const chev = document.createElement('span');
  chev.className = 'material-symbols-outlined fontPickerChevron';
  chev.textContent = 'expand_more';
  btn.appendChild(valSpan);
  btn.appendChild(chev);
  wrap.appendChild(btn);

  // Dropdown panel (search + list)
  const panel = document.createElement('div');
  panel.className = 'fontPickerPanel';
  panel.hidden = true;

  // Header row: search input + close button
  const header = document.createElement('div');
  header.className = 'fontPickerHeader';

  const search = document.createElement('input');
  search.type = 'text';
  search.className = 'fontPickerSearch';
  search.placeholder = 'Search fonts…';
  header.appendChild(search);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'fontPickerClose';
  closeBtn.setAttribute('aria-label', 'Close font picker');
  closeBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closePanel();
  });
  header.appendChild(closeBtn);

  panel.appendChild(header);

  const list = document.createElement('ul');
  list.className = 'fontPickerList';
  panel.appendChild(list);
  // Append to document.body (not wrap) — the .card parent uses
  // backdrop-filter, which creates a new stacking context that makes
  // position:fixed children position relative to the card instead of
  // the viewport. document.body has no such context.
  document.body.appendChild(panel);

  function renderList(filterText) {
    list.innerHTML = '';
    const f = (filterText || '').trim().toLowerCase();
    let lastGroup = null;
    let count = 0;
    const previewQueue = []; // defer font-face style to avoid blocking render
    for (const opt of options) {
      if (f) {
        const labelMatch = opt.label.toLowerCase().includes(f);
        const groupMatch = opt.group && opt.group.toLowerCase().includes(f);
        if (!labelMatch && !groupMatch) continue;
      }
      if (opt.group && opt.group !== lastGroup) {
        const h = document.createElement('li');
        h.className = 'fontPickerGroup';
        h.textContent = opt.group;
        list.appendChild(h);
        lastGroup = opt.group;
      }
      const li = document.createElement('li');
      li.className = 'fontPickerOption';
      if (opt.disabled) li.classList.add('disabled');
      li.textContent = opt.label;
      // Queue font preview — setting fontFamily on 500+ elements synchronously
      // triggers expensive style recalcs. We'll apply them in batches via rAF.
      if (!opt.group && !opt.disabled && opt.value && !opt.value.startsWith('__')) {
        previewQueue.push({ el: li, font: String(opt.value).replace(/"/g, '') });
      }
      if (opt.value === currentValue) li.classList.add('active');
      if (!opt.disabled) {
        li.addEventListener('click', () => {
          valSpan.textContent = opt.label;
          currentValue = opt.value;
          panel.hidden = true;
          document.removeEventListener('click', onOutside, true);
          // Use rewired _onSelect if set, else the original onSelect
          (wrap._onSelect || onSelect)(opt.value);
        });
      }
      list.appendChild(li);
      count++;
    }
    if (count === 0) {
      const empty = document.createElement('li');
      empty.className = 'fontPickerEmpty';
      empty.textContent = 'No fonts match "' + filterText + '".';
      list.appendChild(empty);
    }

    // Apply font-face previews in batches via requestAnimationFrame so the
    // list shows instantly and previews fill in progressively (~40 per frame).
    if (previewQueue.length) {
      const BATCH = 40;
      let idx = 0;
      function applyBatch() {
        const end = Math.min(idx + BATCH, previewQueue.length);
        for (; idx < end; idx++) {
          try { previewQueue[idx].el.style.fontFamily = '"' + previewQueue[idx].font + '", sans-serif'; } catch (e) {}
        }
        if (idx < previewQueue.length) requestAnimationFrame(applyBatch);
      }
      requestAnimationFrame(applyBatch);
    }
  }

  function positionPanel() {
    // Use the trigger button's viewport coords; the panel is position:fixed
    // so it lives in the viewport coordinate space and ignores parent overflow.
    const rect = btn.getBoundingClientRect();
    const vh   = window.innerHeight;
    const vw   = window.innerWidth;
    const minW = Math.max(rect.width, 220);
    panel.style.width = minW + 'px';

    // Horizontal: align to button left, clamp inside viewport
    let left = rect.left;
    if (left + minW > vw - 8) left = Math.max(8, vw - minW - 8);
    panel.style.left = left + 'px';

    // Vertical: prefer below the button, flip above if not enough room
    const panelMaxH = 360;
    const spaceBelow = vh - rect.bottom - 8;
    const spaceAbove = rect.top - 8;
    if (spaceBelow >= 180 || spaceBelow >= spaceAbove) {
      panel.style.top = (rect.bottom + 4) + 'px';
      panel.style.bottom = '';
      panel.style.maxHeight = Math.min(panelMaxH, spaceBelow) + 'px';
    } else {
      panel.style.bottom = (vh - rect.top + 4) + 'px';
      panel.style.top = '';
      panel.style.maxHeight = Math.min(panelMaxH, spaceAbove) + 'px';
    }
  }

  function openPanel() {
    panel.hidden = false;
    positionPanel();
    renderList('');
    search.value = '';
    setTimeout(() => search.focus(), 0);
    document.addEventListener('click',  onOutside, true);
    window.addEventListener('resize',   closePanel);
    // Close on scroll in any ancestor EXCEPT the font-picker panel itself
    // (panel is position:fixed so it doesn't follow scroll — but the user
    // must be able to scroll the font list inside the panel).
    document.addEventListener('scroll', onAncestorScroll, true);
  }
  function onAncestorScroll(e) {
    // Scroll inside the picker list is fine — only close when something
    // outside the panel scrolls (which would leave the panel stranded).
    if (panel.contains(e.target)) return;
    closePanel();
  }
  function closePanel() {
    panel.hidden = true;
    document.removeEventListener('click',  onOutside, true);
    window.removeEventListener('resize',   closePanel);
    document.removeEventListener('scroll', onAncestorScroll, true);
  }
  function onOutside(e) {
    // panel lives in document.body (not inside wrap) to escape the card's
    // backdrop-filter stacking context, so we must also check panel.contains.
    if (!wrap.contains(e.target) && !panel.contains(e.target)) closePanel();
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.hidden ? openPanel() : closePanel();
  });
  search.addEventListener('input', () => renderList(search.value));
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closePanel(); btn.focus(); }
    if (e.key === 'Enter') {
      // Pick the first visible option
      const first = list.querySelector('.fontPickerOption');
      if (first) first.click();
    }
  });

  // Public method to swap options after async loads (e.g. once font cache resolves)
  wrap._replaceOptions = (newOptions) => {
    options = newOptions || [];
    if (!panel.hidden) renderList(search.value);
  };

  return wrap;
}

// ── Installed-font cache (lazy-loaded for font dropdowns) ───────────────────
// Populated on first need so the panel doesn't pay the enumeration cost when
// the user isn't editing fonts. Cleared on demand by the Refresh button.
let _fontCache = null;        // { families: [{name, styles:[{ps,style}]}] } | { error: ... }
let _fontCacheLoading = null; // Promise while loading

async function _loadInstalledFonts() {
  if (_fontCache) return _fontCache;
  if (_fontCacheLoading) return _fontCacheLoading;
  if (!IS_CEP) {
    _fontCache = { families: [], unavailable: true };
    return _fontCache;
  }
  _fontCacheLoading = evalJSX('getInstalledFonts()').then((res) => {
    if (res && res.ok && Array.isArray(res.families)) {
      _fontCache = {
        families: res.families,
        source: res.source || res.triedSources || '',
        totalFiles: res.totalFiles,
        fontDebug: res.fontDebug || [],
      };
      if (_fontCache.fontDebug && _fontCache.fontDebug.length) {
        console.log('[SubtitleStudio] font enumeration debug', _fontCache);
      }
    } else {
      _fontCache = { families: [], unavailable: true, error: (res && res.error) || '' };
    }
    _fontCacheLoading = null;
    return _fontCache;
  });
  return _fontCacheLoading;
}

// ── Composer-style full property editor ─────────────────────────────────────
// Reads every MGT control on the first selected clip and renders an editable
// row per property. Writes apply to ALL selected clips in one call.
async function refreshPropEditor() {
  if (!IS_CEP) return;
  // Loading guard — prevents duplicate concurrent calls from hammering the
  // CEP bridge with getMgtPropertiesForSelected() (each call walks all tracks
  // and invokes getMGTComponent() on selected clips).
  if (_propEditorLoading) return;

  const card = document.getElementById('propEditorCard');
  const list = document.getElementById('propEditorList');
  if (!card || !list) return;

  // NOTE: removed the fire-and-forget _loadInstalledFonts() warm-up that used
  // to live here. ExtendScript is single-threaded on the CEP bridge: a slow
  // font scan (which can parse 700+ OpenType name tables) blocks subsequent
  // bridge calls like getSequenceInfo() → "No active sequence" timeouts.
  // The font cache will lazy-load when the user actually opens a font picker.

  // If no clips selected, hide the editor card entirely.
  if (!editState.clips || editState.clips.length === 0) {
    card.hidden = true;
    list.innerHTML = '';
    return;
  }

  _propEditorLoading = true;
  const myRun = ++_refreshPropEditorRunId;

  let res;
  try {
    res = await withTimeout(
      evalJSX('getMgtPropertiesForSelected()'),
      PROP_EDITOR_TIMEOUT_MS,
      { ok: false, error: 'Timed out reading MOGRT properties — Premiere CEP bridge unresponsive.' }
    );
  } finally {
    if (myRun === _refreshPropEditorRunId) _propEditorLoading = false;
  }

  // Discard stale response.
  if (myRun !== _refreshPropEditorRunId) return;

  if (!res || !res.ok) {
    card.hidden = true;
    list.innerHTML = '';
    return;
  }

  card.hidden = false;
  renderPropEditor(res.properties || []);
}

// ── Composer-style scrubbable number input ──────────────────────────────────
// Drag horizontally on a number input to change its value, like Premiere
// Composer / After Effects parameter scrubbing. A bare click still focuses
// the input for typing — only mouseDown-then-move triggers scrub mode.
//
// Modifier keys (held during drag):
//   Shift  → 10× speed
//   Alt    → 0.1× speed (fine adjust)
//
// onCommit fires once on mouseup (after a real drag) — that's where we send
// the final value to Premiere so we don't hammer it with one setValue per
// pixel of mouse movement.
function makeScrubbable(input, opts) {
  opts = opts || {};
  const onCommit    = opts.onCommit || null;
  const onLive      = opts.onLive   || null;     // optional live UI feedback
  const baseStep    = (opts.step != null) ? opts.step : 1;
  const sensitivity = (opts.sensitivity != null) ? opts.sensitivity : 0.5; // units / px
  const decimals    = (opts.decimals != null) ? opts.decimals : 3;

  input.classList.add('scrubInput');
  input.title = 'Drag to scrub · click to type · Shift = ×10 · Alt = ×0.1';

  let dragging = false;
  let startX = 0;
  let startValue = 0;
  let lastValue = 0;
  let moved = false;
  let armed = false;

  function round(v) {
    const m = Math.pow(10, decimals);
    return Math.round(v * m) / m;
  }

  function onMouseDown(e) {
    if (e.button !== 0) return;
    // If the input is already focused, let the user select/type normally
    if (document.activeElement === input) return;
    startX = e.clientX;
    startValue = parseFloat(input.value);
    if (isNaN(startValue)) startValue = 0;
    lastValue = startValue;
    moved = false;
    armed = true;
    dragging = true;
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup',   onMouseUp);
    // Don't focus yet — we want to know if this is a drag or a click first.
    e.preventDefault();
  }

  function onMouseMove(e) {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) < 3) return;          // dead zone — true clicks fall through
    if (!moved) {
      moved = true;
      document.body.classList.add('scrubbing');
      input.classList.add('scrubInput--active');
    }
    let step = baseStep;
    if (e.shiftKey) step *= 10;
    if (e.altKey)   step *= 0.1;
    const next = round(startValue + dx * step * sensitivity);
    if (next !== lastValue) {
      lastValue  = next;
      input.value = next;
      if (onLive) onLive(next);
    }
  }

  function onMouseUp() {
    if (!dragging) return;
    dragging = false;
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup',   onMouseUp);
    document.body.classList.remove('scrubbing');
    input.classList.remove('scrubInput--active');
    if (moved) {
      // Real drag → commit
      if (onCommit) onCommit(lastValue);
    } else if (armed) {
      // Click without drag → behave like a normal text input
      input.focus();
      input.select();
    }
    armed = false;
  }

  input.addEventListener('mousedown', onMouseDown);
}

// Pick scrub speed/precision based on what the parameter looks like. We don't
// know the underlying range, so this is a heuristic on the display name —
// font size / pixels feel right at 1 unit/2px, fractional values (Scale,
// Word Start Time) feel right finer-grained.
// Beautify raw technical displayNames (`fontFSBoldValue`, `fontEditValue`,
// `Stoke Size`, `realTimeMultilineHelper`) into user-friendly labels.
// Hint.label from the backend takes priority — this is the fallback when
// the backend didn't (or can't) provide one.
function _beautifyLabel(raw) {
  if (!raw) return '';
  let s = String(raw).trim();
  // Known AEJuice patterns first (catches the most common cases)
  const aeJuiceMap = {
    'fonteditvalue':      'Font',
    'fontstyleeditvalue': 'Style',
    'fontsizeeditvalue':  'Font size',
    'fontfsboldvalue':    'Bold',
    'fontfsitalicvalue':  'Italic',
    'fontfsunderlinevalue':       'Underline',
    'fontfsstrikevalue':          'Strikethrough',
    'fontfsstrikethroughvalue':   'Strikethrough',
    'fontfsallcapsvalue':         'All Caps',
    'fontfssmallcapsvalue':       'Small Caps',
    'fontfssubscriptvalue':       'Subscript',
    'fontfssuperscriptvalue':     'Superscript',
  };
  const k = s.toLowerCase().replace(/[\s_-]/g, '');
  if (aeJuiceMap[k]) return aeJuiceMap[k];
  // Strip common technical suffixes
  s = s.replace(/EditValue$/i, '').replace(/Value$/i, '');
  // camelCase / snake_case → spaced Title Case
  s = s.replace(/[_-]+/g, ' ')
       .replace(/([a-z])([A-Z])/g, '$1 $2')
       .replace(/\s+/g, ' ')
       .trim();
  // Fix common typos / abbreviations
  s = s.replace(/\bStoke\b/gi, 'Stroke')
       .replace(/\bFS\b/g, '')
       .replace(/\s+/g, ' ')
       .trim();
  if (!s) return raw;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function _scrubOptsForLabel(labelLc, currentValue) {
  if (/word\s*start\s*time|duration|delay|in\s*time|out\s*time/.test(labelLc)) {
    return { sensitivity: 0.05, decimals: 3 };          // seconds — fine adjust
  }
  if (/font\s*size|stroke\s*width|leading|tracking/.test(labelLc)) {
    return { sensitivity: 0.5, decimals: 1 };           // pixels — medium step
  }
  if (/scale/.test(labelLc)) {
    return { sensitivity: 0.5, decimals: 2 };           // unitless multiplier
  }
  if (/rotation|skew|angle/.test(labelLc)) {
    return { sensitivity: 1, decimals: 1 };             // degrees
  }
  // Default: scale to magnitude of current value so a value of 1000 doesn't
  // need 500 pixels of drag to move a sensible amount.
  const mag = Math.abs(Number(currentValue) || 0);
  let sensitivity = 0.5;
  if (mag >= 1000) sensitivity = 5;
  else if (mag >= 100) sensitivity = 1;
  else if (mag <= 1) sensitivity = 0.05;
  return { sensitivity: sensitivity, decimals: 3 };
}

function _formatToggleFallbackIcon(p) {
  const lbl = String(p.label || p.dn || '').toLowerCase();
  if (/small\s*caps/.test(lbl))                  return 'Tt';
  if (/all\s*caps|uppercase/.test(lbl))          return 'TT';
  if (/superscript/.test(lbl))                   return 'superscript';
  if (/subscript/.test(lbl))                     return 'subscript';
  if (/strike/.test(lbl))                        return 'format_strikethrough';
  if (/underline/.test(lbl))                     return 'format_underlined';
  if (/italic/.test(lbl))                        return 'format_italic';
  if (/bold/.test(lbl))                          return 'format_bold';
  return '';
}

function _renderPropIconToggle(p) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'propIconToggle';
  if (p.iconStyle) btn.classList.add('propIconToggle--' + p.iconStyle);

  const icon = p.icon || _formatToggleFallbackIcon(p);
  const isMaterialIcon = /^[a-z][a-z0-9_]+$/.test(icon);
  if (isMaterialIcon) {
    btn.classList.add('propIconToggle--mat');
    const ic = document.createElement('span');
    ic.className = 'material-symbols-outlined';
    ic.textContent = icon;
    btn.appendChild(ic);
  } else {
    btn.classList.add('propIconToggle--text');
    btn.textContent = icon || (_beautifyLabel(p.label || p.dn).charAt(0) || '?');
  }

  const label = _beautifyLabel(p.label || p.dn);
  btn.title = (p.value ? 'Disable ' : 'Enable ') + label;
  btn.setAttribute('aria-label', label);
  btn.classList.toggle('active', !!p.value);
  btn.setAttribute('aria-pressed', p.value ? 'true' : 'false');
  btn.addEventListener('click', () => {
    const next = !btn.classList.contains('active');
    btn.classList.toggle('active', next);
    btn.setAttribute('aria-pressed', next ? 'true' : 'false');
    btn.title = (next ? 'Disable ' : 'Enable ') + label;
    applyPropChange(p, next);
  });
  return btn;
}

// ── Composer-style property ordering ────────────────────────────────────────
// Premiere Composer groups MGT controls into logical sections (Text →
// Transform → Color → Animation → Toggles → Other). ExtendScript returns
// properties in template-author order which is rarely intuitive — we
// re-bucket here so the panel feels coherent regardless of which MOGRT is
// loaded. Group order is deterministic; within a group we keep the JSX-
// returned order.
const PROP_GROUPS = [
  { id: 'text',      label: 'Text & font',
    test: (p, n) => p.kind === 'text' || /font|size|kerning|tracking|leading|baseline|skew|stroke\s*width/.test(n) },
  { id: 'transform', label: 'Transform',
    test: (p, n) => p.kind === 'position' || /position|scale|rotation|anchor|offset/.test(n) },
  { id: 'color',     label: 'Color',
    test: (p, n) => p.kind === 'color' || p.kind === 'color_rgba' || /color|fill|highlight|shadow|background|stroke(?!\s*width)/.test(n) },
  { id: 'animation', label: 'Animation',
    test: (p, n) => /word\s*start\s*time|duration|delay|in\s*time|out\s*time|reveal|speed/.test(n) },
  { id: 'toggle',    label: 'Toggles & options',
    test: (p, n) => p.kind === 'boolean' || /^ui\s|enable|show|hide|use\s|real\s*time/.test(n) },
  { id: 'other',     label: 'Other',
    test: () => true },                                  // catch-all
];

function _groupProperties(properties) {
  const buckets = PROP_GROUPS.map((g) => ({ group: g, items: [] }));
  properties.forEach((p) => {
    const label = String(p.label || p.dn || '').toLowerCase();
    for (let i = 0; i < PROP_GROUPS.length; i++) {
      if (PROP_GROUPS[i].test(p, label)) {
        buckets[i].items.push(p);
        break;
      }
    }
  });
  return buckets.filter((b) => b.items.length > 0);
}

function _compactFontRole(p) {
  const raw = String(p.label || p.dn || '').toLowerCase();
  const label = _beautifyLabel(p.label || p.dn).toLowerCase();
  if (p.kind === 'number' && (/^font\s*size$/.test(raw) || /^font\s*size$/.test(label))) return 'size';
  if (p.kind === 'boolean' && (/(faux\s*bold|^bold$)/.test(raw) || /(faux\s*bold|^bold$)/.test(label))) return 'bold';
  if (p.kind === 'boolean' && (/(faux\s*italic|^italic$)/.test(raw) || /(faux\s*italic|^italic$)/.test(label))) return 'italic';
  if (p.kind === 'boolean' && (/underline/.test(raw) || /underline/.test(label))) return 'underline';
  if (p.kind === 'boolean' && (/strike/.test(raw) || /strike/.test(label))) return 'strike';
  if (p.kind === 'boolean' && (/all\s*caps|uppercase/.test(raw) || /all\s*caps|uppercase/.test(label))) return 'allcaps';
  if (p.kind === 'boolean' && (/small\s*caps/.test(raw) || /small\s*caps/.test(label))) return 'smallcaps';
  if (p.kind === 'boolean' && (/subscript/.test(raw) || /subscript/.test(label))) return 'subscript';
  if (p.kind === 'boolean' && (/superscript/.test(raw) || /superscript/.test(label))) return 'superscript';
  return null;
}

function _compactFontOrder(role) {
  if (role === 'size') return 0;
  if (role === 'bold') return 1;
  if (role === 'italic') return 2;
  if (role === 'underline') return 3;
  if (role === 'strike') return 4;
  if (role === 'allcaps') return 5;
  if (role === 'smallcaps') return 6;
  if (role === 'subscript') return 7;
  if (role === 'superscript') return 8;
  return 9;
}

function renderCompactFontRow(items, list) {
  const ordered = items.slice().sort((a, b) =>
    _compactFontOrder(_compactFontRole(a)) - _compactFontOrder(_compactFontRole(b))
  );
  const row = document.createElement('div');
  row.className = 'propRow propRowCompact';

  ordered.forEach((p) => {
    if (p.kind === 'number') {
      const sizeWrap = document.createElement('label');
      sizeWrap.className = 'propRowCompact__sizeWrap';
      const sizeLabel = document.createElement('span');
      sizeLabel.className = 'propRowCompact__sizeLabel';
      sizeLabel.textContent = 'Font Size:';
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.className = 'propRowCompact__sizeInput';
      inp.value = (p.value != null ? String(p.value) : '');
      inp.step = '1';
      inp.placeholder = 'Font Size';
      inp.title = _beautifyLabel(p.label || p.dn);

      let lastCommitted = parseFloat(inp.value);
      if (isNaN(lastCommitted)) lastCommitted = 0;
      const commit = () => {
        const next = parseFloat(inp.value) || 0;
        if (next === lastCommitted) return;
        lastCommitted = next;
        applyPropChange(p, next);
      };

      inp.addEventListener('change', commit);
      inp.addEventListener('blur', commit);
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') inp.blur();
      });

      const opts = _scrubOptsForLabel(String(p.label || p.dn || '').toLowerCase(), p.value);
      makeScrubbable(inp, Object.assign({}, opts, { onCommit: commit }));
      inp.title = _beautifyLabel(p.label || p.dn);
      sizeWrap.appendChild(sizeLabel);
      sizeWrap.appendChild(inp);
      row.appendChild(sizeWrap);
    } else if (p.kind === 'boolean') {
      row.appendChild(_renderPropIconToggle(p));
    }
  });

  list.appendChild(row);
}

async function renderPropEditor(properties) {
  const list = document.getElementById('propEditorList');
  if (!list) return;
  list.innerHTML = '';
  // Clean up any leaked font-picker panels from prior renders.
  // (They live on document.body to escape the .card backdrop-filter
  // stacking context, so they don't get cleared when propEditorList
  // is emptied.)
  document.querySelectorAll('.fontPickerPanel').forEach((n) => n.remove());

  // Kick off (or reuse) the font cache so dropdowns can populate lazily —
  // we don't block on it; the rows render with their current string value
  // and the dropdown swaps in once fonts arrive.
  const needsFonts = properties.some((p) =>
    p.kind === 'string' &&
    (p.subKind === 'fontFamily' || p.subKind === 'fontPostScript' || p.subKind === 'fontStyle')
  );
  if (needsFonts) _loadInstalledFonts();

  // Bucket and render with section headers
  const buckets = _groupProperties(properties);
  buckets.forEach((bucket) => {
    const header = document.createElement('div');
    header.className = 'propGroupHeader';
    header.textContent = bucket.group.label;
    list.appendChild(header);
    if (bucket.group.id === 'text' || bucket.group.id === 'toggle') {
      const compact = [];
      const rest = [];
      bucket.items.forEach((p) => {
        if (_compactFontRole(p)) compact.push(p);
        else rest.push(p);
      });

      let compactRendered = false;
      rest.forEach((p) => {
        if (!compactRendered && compact.length && (p.kind === 'text' || bucket.group.id === 'toggle')) {
          renderCompactFontRow(compact, list);
          compactRendered = true;
        }
        renderPropRow(p, list);
      });
      if (!compactRendered && compact.length) renderCompactFontRow(compact, list);
    } else {
      bucket.items.forEach((p) => renderPropRow(p, list));
    }
  });
}

function renderPropRow(p, list) {
  // Preserve the original per-row rendering — extracted into its own
  // function so the new grouping wrapper can call it.
  {
    const row = document.createElement('div');
    row.className = 'propRow';
    if (!p.editable) row.classList.add('readonly');
    row.dataset.dn   = p.dn;
    row.dataset.kind = p.kind;

    // Label + kind badge
    const labelEl = document.createElement('div');
    labelEl.className = 'propRowLabel';
    // Tooltip keeps the technical info for debugging; the visible label is
    // the friendly one (from hint.label if set, otherwise the raw displayName).
    labelEl.title = p.dn + ' · ' + p.kind + (p.subKind ? ' (' + p.subKind + ')' : '');
    labelEl.textContent = _beautifyLabel(p.label || p.dn);
    // Show a kind badge ONLY for properties we couldn't map to a friendly
    // control — i.e. unknown/uuid_ref/color (encoded integer). For known
    // user-facing controls (boolean toggles, number inputs, string dropdowns)
    // the badge is technical jargon that confuses non-developer users.
    const showBadge = !p.icon && !p.subKind && (p.kind === 'unknown' || p.kind === 'uuid_ref' || p.kind === 'color');
    if (showBadge) {
      const badge = document.createElement('span');
      badge.className = 'propKindBadge';
      badge.textContent = p.kind;
      labelEl.appendChild(badge);
    }
    row.appendChild(labelEl);

    const ctrl = document.createElement('div');
    ctrl.className = 'propRowControl';
    row.appendChild(ctrl);

    if (p.kind === 'boolean') {
      // Defensive frontend fallback: if backend didn't set p.icon (e.g. old
      // cached ExtendScript without the latest hint patterns), derive one
      // from the property's label. This keeps the panel rendering correctly
      // even before the user restarts Premiere.
      if (!p.icon) {
        p.icon = _formatToggleFallbackIcon(p);
      }
      // Format toggles (Bold / Italic / All Caps / Small Caps / Underline /
      // Strikethrough / Subscript / Superscript) get a Composer-style icon
      // button — a small square with a styled glyph that turns accent-blue
      // when active. Other booleans fall back to the slider-toggle look.
      if (p.icon) {
        ctrl.appendChild(_renderPropIconToggle(p));
      } else {
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!p.value;
        cb.addEventListener('change', () => applyPropChange(p, cb.checked));
        ctrl.appendChild(cb);
      }
    } else if (p.kind === 'number') {
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.step = 'any';
      inp.value = (p.value != null ? p.value : 0);
      const apply = document.createElement('button');
      apply.className = 'propRowApply';
      apply.type = 'button';
      apply.textContent = 'Set';
      apply.addEventListener('click', () => applyPropChange(p, parseFloat(inp.value)));
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') apply.click();
      });
      // Composer-style scrub. Pick a sensible step/sensitivity per label so
      // big-range props (Word Start Time in seconds, Position in pixels) feel
      // different from small-range ones (Scale, Tracking).
      const labelLc = String(p.label || p.dn || '').toLowerCase();
      const scrubOpts = _scrubOptsForLabel(labelLc, p.value);
      makeScrubbable(inp, Object.assign({}, scrubOpts, {
        onCommit: (v) => applyPropChange(p, v),
      }));
      ctrl.appendChild(inp);
      ctrl.appendChild(apply);
    } else if (p.kind === 'position') {
      const wrap = document.createElement('div');
      wrap.className = 'posPair';
      const xi = document.createElement('input');
      xi.type = 'number'; xi.step = 'any'; xi.placeholder = 'X';
      xi.value = (p.value && p.value.x != null ? p.value.x : 0);
      const yi = document.createElement('input');
      yi.type = 'number'; yi.step = 'any'; yi.placeholder = 'Y';
      yi.value = (p.value && p.value.y != null ? p.value.y : 0);
      wrap.appendChild(xi); wrap.appendChild(yi);
      const apply = document.createElement('button');
      apply.className = 'propRowApply';
      apply.type = 'button';
      apply.textContent = 'Set';
      const commitPos = () => applyPropChange(p, {
        x: parseFloat(xi.value) || 0,
        y: parseFloat(yi.value) || 0,
      });
      apply.addEventListener('click', commitPos);
      // Both axes scrubbable independently; Premiere takes a {x,y} object so
      // we just send whatever both inputs currently show.
      makeScrubbable(xi, { sensitivity: 1, decimals: 2, onCommit: commitPos });
      makeScrubbable(yi, { sensitivity: 1, decimals: 2, onCommit: commitPos });
      ctrl.appendChild(wrap);
      ctrl.appendChild(apply);
    } else if (p.kind === 'text') {
      // Text properties are intentionally NOT editable here — the user wants
      // text edits to happen exclusively in the Text override textarea above.
      // We still surface the current value (truncated) plus a hint so the
      // row isn't a mystery.
      const hint = document.createElement('span');
      hint.className = 'propRowTextHint';
      const preview = (p.value || '').toString().replace(/\s+/g, ' ').trim();
      hint.textContent = preview
        ? '"' + (preview.length > 40 ? preview.slice(0, 40) + '…' : preview) + '"'
        : '(empty)';
      hint.title = 'Edit text via the Text override above. Font size and other ' +
                   'properties are listed separately under Text & font.';
      ctrl.appendChild(hint);
      const tag = document.createElement('span');
      tag.className = 'propRowTextHintTag';
      tag.textContent = '↑ edit above';
      ctrl.appendChild(tag);
    } else if (p.kind === 'color') {
      // v1: show the encoded integer as a typed input + a swatch placeholder.
      // PP encodes color as a packed integer whose exact bit layout we haven't
      // confirmed; user can type a new integer if they have one. Future v2:
      // decode → RGB → HTML <input type="color">.
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.value = (p.value != null ? String(p.value) : '');
      inp.placeholder = 'Encoded color value';
      const swatch = document.createElement('span');
      swatch.className = 'colorSwatch';
      // Best-effort preview from the high bytes of the packed value
      swatch.style.background = guessSwatchFromEncodedColor(String(p.value || ''));
      const apply = document.createElement('button');
      apply.className = 'propRowApply';
      apply.type = 'button';
      apply.textContent = 'Set';
      apply.addEventListener('click', () => applyPropChange(p, inp.value));
      ctrl.appendChild(swatch);
      ctrl.appendChild(inp);
      ctrl.appendChild(apply);
    } else if (p.kind === 'color_rgba') {
      // PP stores font colors as 0-1 floats per channel (R,G,B[,A]) in a
      // per-character array. We surface a real HTML color picker for RGB
      // and keep the alpha as an editable number next to it (when present).
      const channels = Number(p.channels) || 3;
      const parts = String(p.value || '').split(',').map((s) => parseFloat(s));
      while (parts.length < channels) parts.push(channels === 4 ? 1 : 0);

      const swatch = document.createElement('input');
      swatch.type = 'color';
      swatch.className = 'propColorPicker';
      swatch.value = _rgbFloatToHex(parts[0], parts[1], parts[2]);

      const alphaInp = (channels === 4) ? document.createElement('input') : null;
      if (alphaInp) {
        alphaInp.type = 'number';
        alphaInp.step = '0.01';
        alphaInp.min = '0';
        alphaInp.max = '1';
        alphaInp.value = parts[3];
        alphaInp.title = 'Alpha (0-1)';
        alphaInp.className = 'propAlphaInput';
        makeScrubbable(alphaInp, { sensitivity: 0.005, decimals: 2, onCommit: () => apply.click() });
      }

      const apply = document.createElement('button');
      apply.className = 'propRowApply';
      apply.type = 'button';
      apply.textContent = 'Set';
      apply.addEventListener('click', () => {
        const rgb = _hexToRgbFloat(swatch.value);
        const a = alphaInp ? parseFloat(alphaInp.value) : null;
        const out = (channels === 4) ? rgb.concat([isNaN(a) ? 1 : a]) : rgb;
        applyPropChange(p, out.join(','));
      });
      // Commit immediately when the color picker is closed
      swatch.addEventListener('change', () => apply.click());

      ctrl.appendChild(swatch);
      if (alphaInp) ctrl.appendChild(alphaInp);
      ctrl.appendChild(apply);
    } else if (p.kind === 'string') {
      // Defensive frontend fallback: if backend didn't set subKind (old
      // cached JSX without the AEJuice hint patterns), derive one from the
      // property's label so the font picker still appears.
      if (!p.subKind) {
        const lbl = String(p.label || p.dn || '').toLowerCase();
        if (/font\s*style.*edit|^font\s*style$|^font\s*weight$|^weight$/.test(lbl)) p.subKind = 'fontStyle';
        else if (/font\s*(post\s*script|ps)/.test(lbl))           p.subKind = 'fontPostScript';
        else if (/^font\s*edit\s*value$|^font(\s*(name|family))?$|^typeface$|^source\s*font$|^text\s*font$/.test(lbl)) p.subKind = 'fontPostScript';
        // Last-resort: any label containing "font" or "typeface" that
        // doesn't clearly point to a non-picker property (color/size/etc.)
        else if (/font|typeface/.test(lbl) &&
                 !/color|fill|stroke|size|kern|track|lead|baseline|scale|skew|justif|align|caps|bold|italic|under|strike|sub|super|width/.test(lbl)) {
          p.subKind = 'fontPostScript';
        }
      }
      // Font-related strings (fontPostScript / fontStyle) get a Composer-style
      // searchable dropdown populated from app.fonts.  The picker UI always
      // appears immediately — if fonts fail to load later, the dropdown panel
      // shows an error inside itself (so the user can SEE something is wrong
      // rather than seeing a silent fallback that looks identical to a plain
      // text input).
      // NOTE: fontFamily is kept in the condition for backwards-compat, but all
      // new detection paths route to fontPostScript (MOGRT font props always
      // want PostScript names; sending a family display name causes mismatches).
      if (p.subKind === 'fontFamily' || p.subKind === 'fontPostScript' || p.subKind === 'fontStyle') {
        // For fontPostScript we render TWO separate dropdowns side-by-side:
        // a family picker (Inter / Roboto / Montserrat …) and a style picker
        // (Regular / Bold / Black Italic …) — Premiere Composer style. Both
        // combine into a single PostScript name when written back.
        if (p.subKind === 'fontPostScript') {
          const combo = _buildFamilyStyleDualPicker(p);
          ctrl.appendChild(combo);
        } else {
          // fontFamily and fontStyle still use a single picker
          const picker = buildSearchableFontPicker({
            currentValue: String(p.value || ''),
            options: [{ value: '__loading__', label: 'Loading installed fonts…', disabled: true }],
            placeholder: p.subKind === 'fontStyle' ? 'Pick a style' : 'Pick a font',
            onSelect: (val) => { if (val !== '__loading__' && val !== '__error__') applyPropChange(p, val); },
          });
          ctrl.appendChild(picker);

          _loadInstalledFonts().then((cache) => {
            if (!cache || cache.unavailable) {
              const errMsg = (cache && cache.error) ? String(cache.error) : 'Premiere font API returned no results.';
              picker._replaceOptions([{ value: '__error__', label: '⚠ Fonts unavailable — ' + errMsg, disabled: true }]);
              return;
            }
            let options = [];
            if (p.subKind === 'fontFamily') {
              // Safety net: even though fontFamily is no longer assigned by any
              // detection rule, if it appears, send the FIRST PostScript name
              // for the family (not the display name) so AE can resolve it.
              options = cache.families.map((fam) => {
                const ps = (fam.styles && fam.styles[0] && fam.styles[0].ps) || fam.name;
                return { value: ps, label: fam.name };
              });
            } else if (p.subKind === 'fontStyle') {
              const styles = new Set();
              cache.families.forEach((fam) => fam.styles.forEach((s) => { if (s.style) styles.add(s.style); }));
              options = [...styles].sort().map((s) => ({ value: s, label: s }));
            }
            picker._replaceOptions(options);
          });
        }
      } else {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.value = (p.value != null ? String(p.value) : '');
        const apply = document.createElement('button');
        apply.className = 'propRowApply';
        apply.type = 'button';
        apply.textContent = 'Set';
        apply.addEventListener('click', () => applyPropChange(p, inp.value));
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') apply.click();
        });
        ctrl.appendChild(inp);
        ctrl.appendChild(apply);
      }
    } else {
      // uuid_ref or unknown — read-only
      const ro = document.createElement('span');
      ro.className = 'propRowReadOnly';
      ro.textContent = p.raw || '(empty)';
      ro.title = p.raw || '';
      ctrl.appendChild(ro);
    }

    list.appendChild(row);
  }
}

// ── PP font color helpers (0–1 float channels ⇄ #RRGGBB hex) ────────────
function _rgbFloatToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round((Number(v) || 0) * 255)));
  const hex = (n) => n.toString(16).padStart(2, '0');
  return '#' + hex(clamp(r)) + hex(clamp(g)) + hex(clamp(b));
}
function _hexToRgbFloat(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ''));
  if (!m) return [1, 1, 1];
  return [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255];
}

// Best-effort guess at a color swatch from a packed PP color integer. We
// don't yet know the exact bit layout — the values we've seen are in the
// 7.2e16 range, suggesting the top byte sits in bit 56. Pick three bytes
// further down as a rough hue indicator. Pure visual hint, not authoritative.
function guessSwatchFromEncodedColor(intStr) {
  if (!intStr || !/^\d+$/.test(intStr)) return 'transparent';
  // Use BigInt where available to avoid float precision loss
  try {
    if (typeof BigInt === 'function') {
      const big = BigInt(intStr);
      // Try the low 24 bits as RGB
      const lo24 = Number(big & 0xFFFFFFn);
      if (lo24 > 0) {
        const r = (lo24 >> 16) & 0xFF;
        const g = (lo24 >> 8)  & 0xFF;
        const b = lo24 & 0xFF;
        return `rgb(${r}, ${g}, ${b})`;
      }
      // Fall back to bytes 32-55
      const mid = Number((big >> 32n) & 0xFFFFFFn);
      const r2 = (mid >> 16) & 0xFF;
      const g2 = (mid >> 8)  & 0xFF;
      const b2 = mid & 0xFF;
      return `rgb(${r2}, ${g2}, ${b2})`;
    }
  } catch (e) {}
  return 'rgba(255,255,255,.1)';
}

function _detectTextScript(text) {
  const s = String(text || '');
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c >= 0x0900 && c <= 0x097F) return 'devanagari';
    if ((c >= 0x0600 && c <= 0x06FF) ||
        (c >= 0x0750 && c <= 0x077F) ||
        (c >= 0x08A0 && c <= 0x08FF) ||
        (c >= 0xFB50 && c <= 0xFDFF) ||
        (c >= 0xFE70 && c <= 0xFEFF)) return 'arabic';
  }
  return 'latin';
}

function _currentCaptionTextForFontCheck() {
  const editTextArea = document.getElementById('editTextArea');
  if (editTextArea && editTextArea.value && editTextArea.value.trim()) {
    return editTextArea.value;
  }
  if (editState.clips && editState.clips.length === 1 && editState.clips[0].currentText) {
    return editState.clips[0].currentText;
  }
  return '';
}

function _fontSearchName(fontValue) {
  const parts = [String(fontValue || '')];
  if (_fontCache && _fontCache.families) {
    for (const fam of _fontCache.families) {
      if (!fam || !fam.styles) continue;
      for (const st of fam.styles) {
        if (st && st.ps === fontValue) {
          parts.push(fam.name || '', st.style || '');
          break;
        }
      }
    }
  }
  return parts.join(' ').toLowerCase();
}

function _fontSupportsCaptionScript(fontValue, text) {
  const script = _detectTextScript(text);
  if (script === 'latin') return true;
  const name = _fontSearchName(fontValue);
  if (script === 'devanagari') {
    return /devanagari|hindi|mangal|nirmala|kokila|aparajita|utsaa?h|sanskrit|lohit|kohinoor/.test(name);
  }
  if (script === 'arabic') {
    return /arabic|urdu|naskh|kufi|amiri|scheherazade|lateef|markazi|tajawal|cairo|almarai|noto\s*(?:naskh|kufi|sans)\s*arabic/.test(name);
  }
  return true;
}

function _isFontWrite(prop) {
  if (!prop || typeof prop === 'string') return false;
  const label = String(prop.label || prop.dn || '').toLowerCase();
  return prop.subKind === 'fontPostScript' ||
         prop.subKind === 'fontFamily' ||
         (/font|typeface/.test(label) &&
          !/style|weight|size|color|fill|stroke|tracking|kerning|leading|baseline|scale|skew|caps|bold|italic|under|strike|sub|super/.test(label));
}

// Accepts the full property object (or, for back-compat, a string dn) so
// child rows can pass parentDn + subKey through to the JSX writer.
async function applyPropChange(prop, value) {
  if (!IS_CEP) return;
  if (_isFontWrite(prop) && !_fontSupportsCaptionScript(value, _currentCaptionTextForFontCheck())) {
    toast('Font not compatible with language', 'err');
    return;
  }
  // Back-compat: legacy callers passed (dn, kind, value)
  let payloadObj;
  if (typeof prop === 'string') {
    payloadObj = { dn: prop, kind: arguments[1], value: arguments[2] };
  } else {
    payloadObj = {
      dn: prop.dn,
      kind: prop.kind,
      value: value,
      parentDn: prop.parentDn || undefined,
      subKey:   prop.subKey   || undefined,
    };
  }
  const payload = encodeURIComponent(JSON.stringify(payloadObj));
  const res = await evalJSX('setMgtPropertyOnSelectedByDn("' + payload + '")');
  if (res && res.debug) {
    console.log('[SubtitleStudio] MOGRT property write debug', res);
  }
  if (!res || !res.ok) {
    toast((res && res.error) || 'Could not apply property.', 'err');
    return;
  }
  const label = payloadObj.parentDn
    ? (payloadObj.parentDn + ' · ' + payloadObj.subKey)
    : payloadObj.dn;
  toast('Applied "' + label + '" to ' + res.applied + '/' + res.total + ' clip(s) ✓', 'ok');
}

async function handleEditUpdateText() {
  if (!IS_CEP) return;
  if (!editState.clips || editState.clips.length === 0) {
    toast('Select MOGRT clip(s) on the timeline first.', 'info');
    return;
  }

  const editTextArea = document.getElementById('editTextArea');
  const updateBtn    = document.getElementById('updateTextBtn');
  const newText      = (editTextArea && editTextArea.value) || '';

  if (updateBtn) { updateBtn.disabled = true; updateBtn.textContent = '…'; }

  const props        = '{"text":"' + newText.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n') + '"}';
  const encodedProps = encodeURIComponent(props);
  const res = await evalJSX('setPropertyOnSelectedClips("' + encodedProps + '")');

  if (updateBtn) { updateBtn.disabled = false; updateBtn.textContent = 'Update Text'; }

  if (!res || !res.ok) {
    toast((res && res.error) || 'Could not update text.', 'err');
    return;
  }
  var updatedCount = (res.updated != null) ? res.updated : editState.clips.length;
  var totalCount   = (res.total   != null) ? res.total   : editState.clips.length;
  if (updatedCount === 0) {
    toast('Text write did not confirm on ' + totalCount + ' clip(s) — try reloading the panel or reselecting the clips.', 'warn');
  } else {
    toast('Text updated on ' + updatedCount + '/' + totalCount + ' clip(s) ✓', 'ok');
  }
}

async function handleRestyleSelected() {
  if (!IS_CEP) return;
  if (!editState.clips || editState.clips.length === 0) {
    toast('Select MOGRT clip(s) on the timeline first.', 'info');
    return;
  }

  const dropdown   = document.getElementById('editStyleDropdown');
  const restyleBtn = document.getElementById('restyleSelectedBtn');

  // Support both custom dropdown (with .dropdownValue span) and native <select>
  let selectedVal = '';
  if (dropdown) {
    const valEl = dropdown.querySelector('.dropdownValue');
    selectedVal = valEl ? valEl.textContent.trim() : dropdown.value || '';
  }

  const preset   = STYLE_PRESETS.find((p) => p.name === selectedVal || p.id === selectedVal);
  const mogrtFile = preset ? preset.file : selectedVal;
  if (!mogrtFile) {
    toast('Choose a style from the dropdown first.', 'info');
    return;
  }

  if (restyleBtn) { restyleBtn.disabled = true; restyleBtn.textContent = '…'; }

  const encodedMogrt = encodeURIComponent(mogrtFile);
  const res = await evalJSX('replaceStyleOnSelectedClips("' + encodedMogrt + '")');

  if (restyleBtn) { restyleBtn.disabled = false; restyleBtn.textContent = 'Restyle'; }

  if (!res || !res.ok) {
    toast((res && res.error) || 'Could not restyle clips.', 'err');
    return;
  }

  // Track list comes back 1-based ("V4" etc); originals are kept so user can
  // verify and delete manually.
  const trackInfo = (res.targetTracks && res.targetTracks.length)
    ? ' on V' + res.targetTracks.join(', V')
    : '';
  toast(
    'Restyled ' + (res.replaced || editState.clips.length) + ' clip(s)' +
    trackInfo + ' — originals kept, delete when ready ✓',
    'ok'
  );
  if (preset) addRecent(preset.id);
  await refreshEditSelection();
}

function initEditPanel() {
  // Refresh button
  const refreshBtn = document.getElementById('refreshEditSelBtn');
  if (refreshBtn) refreshBtn.addEventListener('click', () => {
    // refreshEditSelection() already calls refreshPropEditor() at its end —
    // do NOT call refreshPropEditor() here too or we fire two concurrent
    // getMgtPropertiesForSelected() calls and can deadlock the CEP bridge.
    refreshEditSelection();
  });

  // Update Text button
  const updateTextBtn = document.getElementById('updateTextBtn');
  if (updateTextBtn) updateTextBtn.addEventListener('click', handleEditUpdateText);

  // Restyle button
  const restyleBtn = document.getElementById('restyleSelectedBtn');
  if (restyleBtn) restyleBtn.addEventListener('click', handleRestyleSelected);

  // Property editor refresh
  const propRefreshBtn = document.getElementById('propEditorRefreshBtn');
  if (propRefreshBtn) propRefreshBtn.addEventListener('click', refreshPropEditor);

  // Force-reload the panel HTML/CSS/JS without restarting Premiere. This
  // doesn't reload ExtendScript (hostscript.jsx) — that still needs a full
  // Premiere restart — but it picks up new panel UI code immediately.
  const propReloadUIBtn = document.getElementById('propEditorReloadUIBtn');
  if (propReloadUIBtn) propReloadUIBtn.addEventListener('click', () => {
    try { window.location.reload(); } catch (e) {}
  });

  // Diagnostic: dump raw MOGRT property list + first text envelope to clipboard
  const propDumpBtn = document.getElementById('propEditorDumpBtn');
  if (propDumpBtn) propDumpBtn.addEventListener('click', async () => {
    try {
      // Pull BOTH the filtered editor list AND the raw unfiltered dump so
      // the user can paste whichever is useful. dumpRawSelectedMgt walks
      // every property on every component (no displayName de-dup, no JSON
      // parsing) — the diagnostic we need to extend font-property coverage
      // for templates that don't expose canonical names.
      const filtered = await evalJSX('getMgtPropertiesForSelected()');
      const raw      = await evalJSX('dumpRawSelectedMgt()');
      const combined = '=== FILTERED (what the editor sees) ===\n'
                     + JSON.stringify(filtered, null, 2)
                     + '\n\n=== RAW (every property on every component) ===\n'
                     + JSON.stringify(raw, null, 2);
      try { await navigator.clipboard.writeText(combined); } catch (e) {}
      console.log('[MOGRT dump — filtered]', filtered);
      console.log('[MOGRT dump — raw]', raw);
      toast('MOGRT data copied to clipboard (filtered + raw). Paste it to Claude.');
    } catch (e) {
      toast('Dump failed: ' + (e && e.message ? e.message : e));
    }
  });

  // Populate editStyleDropdown (custom .dropdown widget with .dropdownMenu <ul>)
  const dropdown = document.getElementById('editStyleDropdown');
  if (dropdown) {
    const menu = dropdown.querySelector('.dropdownMenu');
    const valueLabel = dropdown.querySelector('.dropdownValue');
    if (menu && valueLabel) {
      // Default to first non-blank preset for the edit dropdown (user is restyling
      // existing clips, so Plain Text rarely makes sense as the default)
      const defaultPreset =
        STYLE_PRESETS.find((p) => p.id === dropdown.dataset.value) ||
        STYLE_PRESETS.find((p) => p.id !== 'blank') ||
        STYLE_PRESETS[0];
      dropdown.dataset.value = defaultPreset.id;
      valueLabel.textContent = defaultPreset.name;

      let html = '';
      STYLE_PRESETS.forEach((p) => {
        const cls = p.id === defaultPreset.id ? ' class="active"' : '';
        html += `<li role="option" data-value="${p.id}"${cls}>${p.name}</li>`;
      });
      menu.innerHTML = html;
      if (typeof bindDropdownOption === 'function') {
        menu.querySelectorAll('li[role="option"]').forEach((li) =>
          bindDropdownOption(dropdown, li)
        );
      }
    }
  }

  // Initial selection read
  refreshEditSelection();
}

// ── Search / filter ───────────────────────────────────────────────────────────
function initStyleSearch() {
  const input = document.getElementById('stylesSearchInput');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();

    // Show/hide individual cards
    document.querySelectorAll('.styleCard').forEach((card) => {
      const name = (card.querySelector('.styleName') || {}).textContent || '';
      const desc = (card.querySelector('.styleDesc') || {}).textContent || '';
      const match = !q || name.toLowerCase().indexOf(q) >= 0 || desc.toLowerCase().indexOf(q) >= 0;
      card.hidden = !match;
    });

    // Collapse category sections when all their cards are hidden
    document.querySelectorAll('.stylesSection').forEach((section) => {
      if (section.id === 'recentSection') return; // recent manages itself
      const anyVisible = Array.from(section.querySelectorAll('.styleCard')).some((c) => !c.hidden);
      section.hidden = !anyVisible;
    });
  });
}

// ── Inline guide card ─────────────────────────────────────────────────────────
function showStyleGuide(title, body) {
  const prev = document.getElementById('styleGuideCard');
  if (prev) prev.remove();

  const card = document.createElement('div');
  card.id        = 'styleGuideCard';
  card.className = 'styleGuideCard';

  const header = document.createElement('div');
  header.className = 'styleGuideHeader';

  const titleEl = document.createElement('strong');
  titleEl.textContent = title;

  const closeBtn = document.createElement('button');
  closeBtn.className = 'iconBtn ghost';
  closeBtn.type      = 'button';
  closeBtn.setAttribute('aria-label', 'Dismiss guide');
  closeBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
  closeBtn.addEventListener('click', () => card.remove());

  header.appendChild(titleEl);
  header.appendChild(closeBtn);

  const bodyEl = document.createElement('pre');
  bodyEl.className   = 'styleGuideBody';
  bodyEl.textContent = body;

  card.appendChild(header);
  card.appendChild(bodyEl);

  const stylesPanel = document.getElementById('stylesPanel');
  if (stylesPanel) {
    stylesPanel.insertBefore(card, stylesPanel.firstChild);
    stylesPanel.scrollTop = 0;
  }
}

// ── syncStylesTrackLabel — no-op stub (caption tracks removed in v2.0.0) ─────
function syncStylesTrackLabel() {
  // Caption track UI was removed. Stub kept to avoid errors from legacy references.
}

// ── Boot ─────────────────────────────────────────────────────────────────────

// IMPORTANT: top-level `const` declarations in a classic <script> are scoped to
// THAT script only — functions defined in panel.js cannot see this file's
// STYLE_PRESETS through the lexical chain. Explicitly expose it on `window` so
// `populateGraphicsStyleDropdown()` and `handlePlaceCaptions()` (both in
// panel.js) can resolve it via the global object.
window.STYLE_PRESETS = STYLE_PRESETS;

initPanelTabs();
renderStyleCards();
renderRecentRow();
initEditPanel();
initStyleSearch();

// Populate the Transcribe-tab dropdown now that STYLE_PRESETS exists.
// (panel.js defines populateGraphicsStyleDropdown but can't call it at its own
//  init time because this file loads after panel.js.)
if (typeof populateGraphicsStyleDropdown === 'function') {
  populateGraphicsStyleDropdown();
}
