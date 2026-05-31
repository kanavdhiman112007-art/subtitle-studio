/**
 * Subtitle Studio – Premiere Pro ExtendScript host functions v2.0.0
 * Called from cep-bridge.js / panel.js via CSInterface.evalScript()
 */

// ─────────────────────────────────────────────────────────────────────────────
// JSON polyfill — ExtendScript's global JSON only exists when the CC Libraries
// panel is open in some builds. Define our own so getValue()/setValue() with
// MOGRT text properties is reliable.
// ─────────────────────────────────────────────────────────────────────────────
if (typeof JSON === "undefined" || !JSON.parse || !JSON.stringify) {
  JSON = {
    parse: function (s) {
      if (s == null) return null;
      try { return eval("(" + s + ")"); } catch (e) { return null; }
    },
    stringify: function (o) {
      if (o === null) return "null";
      if (o === undefined) return undefined;
      var t = typeof o;
      if (t === "number" || t === "boolean") return String(o);
      if (t === "string") {
        return "\"" + o.replace(/\\/g, "\\\\")
                       .replace(/"/g, "\\\"")
                       .replace(/\n/g, "\\n")
                       .replace(/\r/g, "\\r")
                       .replace(/\t/g, "\\t") + "\"";
      }
      if (o instanceof Array) {
        var arr = [];
        for (var i = 0; i < o.length; i++) arr.push(JSON.stringify(o[i]));
        return "[" + arr.join(",") + "]";
      }
      if (t === "object") {
        var pairs = [];
        for (var k in o) {
          if (o.hasOwnProperty(k)) {
            var v = JSON.stringify(o[k]);
            if (v !== undefined) pairs.push(JSON.stringify(k) + ":" + v);
          }
        }
        return "{" + pairs.join(",") + "}";
      }
      return "null";
    }
  };
}

/**
 * DEPRECATED — stub returning [] so callers don't break.
 * Adobe officially confirms NO caption-track API exists in ExtendScript.
 */
function _enumCaptionTracks(seq) {
  return [];
}

/**
 * DEPRECATED — stub. Adobe confirms no caption-track API in ExtendScript.
 */
function _ensureCaptionTrack(seq) {
  return { created: false, count: 0 };
}

var _SS_LAST_ACTIVE_SEQUENCE = null;

function _getActiveSequenceSafe() {
  var seq = null;
  try {
    if (app.project && app.project.activeSequence) seq = app.project.activeSequence;
  } catch (eActive) {}
  if (seq) {
    _SS_LAST_ACTIVE_SEQUENCE = seq;
    return seq;
  }

  try {
    if (_SS_LAST_ACTIVE_SEQUENCE && (_SS_LAST_ACTIVE_SEQUENCE.audioTracks || _SS_LAST_ACTIVE_SEQUENCE.videoTracks)) {
      return _SS_LAST_ACTIVE_SEQUENCE;
    }
  } catch (eCached) {}

  return null;
}

/**
 * Diagnostic dump — Alt+click Refresh to run inside Premiere.
 * Returns JSON with every property name / accessor we tried and what it gave.
 */
function debugCaptionTracks() {
  var out = {
    ok: true,
    sequence: null,
    publicApi: {},
    qe: {},
    enumResult: []
  };
  try {
    if (!app.project) { out.error = "No project"; return JSON.stringify(out); }
    var seq = _getActiveSequenceSafe();
    if (!seq) { out.error = "No active sequence"; return JSON.stringify(out); }

    out.sequence = { name: String(seq.name || "") };

    // Public API probe
    try {
      out.publicApi.captionTracksExists = (seq.captionTracks != null);
      try { out.publicApi.numTracks = Number(seq.captionTracks.numTracks); } catch (e) { out.publicApi.numTracks = "err: " + String(e.message || e); }
      out.publicApi.indices = [];
      for (var i = 0; i < 4; i++) {
        var slot = { i: i };
        try {
          var t = seq.captionTracks[i];
          slot.exists = !!t;
          if (t) { try { slot.name = String(t.name || ""); } catch (e) { slot.name = "err"; } }
        } catch (e) { slot.err = String(e.message || e); }
        out.publicApi.indices.push(slot);
      }
    } catch (e) { out.publicApi.error = String(e.message || e); }

    // QE DOM probe
    try {
      app.enableQE();
      out.qe.enabled = (typeof qe !== "undefined" && !!qe.project);
      if (out.qe.enabled) {
        var qs = qe.project.getActiveSequence();
        out.qe.seq = !!qs;
        if (qs) {
          try { out.qe.numCaptionTracks = Number(qs.numCaptionTracks); } catch (e) { out.qe.numCaptionTracks = "err"; }
          out.qe.hasGetCaptionTrackAt = (typeof qs.getCaptionTrackAt === "function");
          out.qe.hasCaptionTracks = (qs.captionTracks != null);
          out.qe.indices = [];
          for (var j = 0; j < 4; j++) {
            var qslot = { i: j };
            try {
              var qt = (typeof qs.getCaptionTrackAt === "function") ? qs.getCaptionTrackAt(j) : null;
              qslot.viaGetAt = !!qt;
              if (qt) { try { qslot.name = String(qt.name || ""); } catch (e) {} }
            } catch (e) { qslot.getAtErr = String(e.message || e); }
            try {
              if (qs.captionTracks) {
                var qti = qs.captionTracks[j];
                qslot.viaIndex = !!qti;
              }
            } catch (e) { qslot.indexErr = String(e.message || e); }
            out.qe.indices.push(qslot);
          }
        }
      }
    } catch (e) { out.qe.error = String(e.message || e); }

    out.enumResult = _enumCaptionTracks(seq);
  } catch (e) { out.error = String(e.message || e); }

  return JSON.stringify(out);
}

/**
 * Inspect the active sequence and return its basic info + the longest source
 * media path used by its audio tracks (so the panel can transcribe that file).
 */
function getSequenceInfo() {
  try {
    if (!app.project) {
      return JSON.stringify({ ok: false, error: "No Premiere project open." });
    }
    var seq = _getActiveSequenceSafe();
    if (!seq) {
      return JSON.stringify({ ok: false, error: "No active sequence." });
    }

    var TICKS_PER_SECOND = 254016000000;
    var durationTicks = (seq.end && Number(seq.end)) || 0;
    var durationSec = durationTicks / TICKS_PER_SECOND;

    var fps = 0;
    if (seq.timebase) {
      var tpf = Number(seq.timebase);
      if (tpf > 0) fps = Math.round((TICKS_PER_SECOND / tpf) * 1000) / 1000;
    }

    var globalMediaTicks = {};
    var tracks = [];
    var totalClipCount = 0;

    // Cap per-track clip scan at 150 clips — getMediaPath() is a synchronous
    // CEP bridge call that can be very slow on large sequences. 150 clips
    // per track is enough to find the dominant audio source in any real project.
    var CLIP_SCAN_LIMIT = 150;
    if (seq.audioTracks && seq.audioTracks.numTracks) {
      for (var t = 0; t < seq.audioTracks.numTracks; t += 1) {
        var track = seq.audioTracks[t];
        if (!track) continue;

        var trackMediaTicks = {};
        var trackClipCount = 0;

        if (track.clips) {
          var numClipsInTrack = Number(track.clips.numItems) || 0;
          var clipsToScan = Math.min(numClipsInTrack, CLIP_SCAN_LIMIT);
          for (var c = 0; c < clipsToScan; c += 1) {
            var clip = track.clips[c];
            if (!clip || !clip.projectItem) continue;
            var p = "";
            try { p = clip.projectItem.getMediaPath(); } catch (e) {}
            if (!p) continue;
            trackClipCount += 1;
            totalClipCount += 1;
            var dur = (clip.duration && Number(clip.duration.ticks)) || 0;
            trackMediaTicks[p] = (trackMediaTicks[p] || 0) + dur;
            globalMediaTicks[p] = (globalMediaTicks[p] || 0) + dur;
          }
          // Count remaining clips (beyond scan limit) toward totalClipCount
          // without reading their media paths.
          if (numClipsInTrack > CLIP_SCAN_LIMIT) {
            totalClipCount += (numClipsInTrack - CLIP_SCAN_LIMIT);
          }
        }

        var trackLongestPath = null;
        var trackLongestTicks = 0;
        for (var tk in trackMediaTicks) {
          if (trackMediaTicks.hasOwnProperty(tk) && trackMediaTicks[tk] > trackLongestTicks) {
            trackLongestTicks = trackMediaTicks[tk];
            trackLongestPath = tk;
          }
        }

        var trackName = "";
        try { trackName = track.name || ("Audio " + (t + 1)); } catch (e) { trackName = "Audio " + (t + 1); }
        var muted = false;
        try { muted = !!track.isMuted(); } catch (e) {}

        tracks.push({
          index: t,
          label: "A" + (t + 1),
          name: trackName,
          clipCount: trackClipCount,
          muted: muted,
          longestMediaPath: trackLongestPath,
          longestDurationSec: trackLongestTicks / TICKS_PER_SECOND
        });
      }
    }

    var longestPath = null;
    var longestTicks = 0;
    for (var key in globalMediaTicks) {
      if (globalMediaTicks.hasOwnProperty(key) && globalMediaTicks[key] > longestTicks) {
        longestTicks = globalMediaTicks[key];
        longestPath = key;
      }
    }

    var captionTracks = _enumCaptionTracks(seq);

    var inOut = { hasInOut: false, inSec: 0, outSec: 0 };
    try {
      if (seq.getInPoint && seq.getOutPoint) {
        var inStr  = seq.getInPoint();
        var outStr = seq.getOutPoint();
        var inS  = parseFloat(inStr);
        var outS = parseFloat(outStr);
        if (!isNaN(inS) && !isNaN(outS) && outS > inS) {
          inOut.hasInOut = true;
          inOut.inSec  = inS;
          inOut.outSec = outS;
        }
      }
    } catch (e) {}

    var selectedClips = [];
    try {
      if (seq.audioTracks && seq.audioTracks.numTracks) {
        for (var ti = 0; ti < seq.audioTracks.numTracks; ti += 1) {
          var atrack = seq.audioTracks[ti];
          if (!atrack || !atrack.clips) continue;
          for (var ci = 0; ci < atrack.clips.numItems; ci += 1) {
            var aclip = atrack.clips[ci];
            if (!aclip || !aclip.isSelected || !aclip.isSelected()) continue;
            if (!aclip.projectItem) continue;
            var spath = "";
            try { spath = aclip.projectItem.getMediaPath(); } catch (e) {}
            if (!spath) continue;
            var sdur = (aclip.duration && Number(aclip.duration.ticks)) || 0;
            selectedClips.push({
              trackIndex: ti,
              path: spath,
              name: (aclip.name || ""),
              durationSec: sdur / TICKS_PER_SECOND
            });
          }
        }
      }
    } catch (e) {}

    return JSON.stringify({
      ok: true,
      name: seq.name || "Untitled sequence",
      fps: fps,
      durationSec: durationSec,
      clipCount: totalClipCount,
      longestMediaPath: longestPath,
      longestDurationSec: longestTicks / TICKS_PER_SECOND,
      tracks: tracks,
      captionTracks: captionTracks,
      inOut: inOut,
      selectedClips: selectedClips
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * Return the longest media path for a specific audio track index.
 * trackIndex = -1 means "all tracks" (returns the global longest).
 */
function getMediaPathForTrack(trackIndex) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No Premiere project open." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var TICKS_PER_SECOND = 254016000000;
    var idx = parseInt(trackIndex, 10);
    if (isNaN(idx)) idx = -1;

    var mediaTicks = {};
    if (seq.audioTracks && seq.audioTracks.numTracks) {
      var startT = (idx < 0) ? 0 : idx;
      var endT   = (idx < 0) ? seq.audioTracks.numTracks : idx + 1;
      if (startT < 0 || startT >= seq.audioTracks.numTracks) {
        return JSON.stringify({ ok: false, error: "Audio track index out of range." });
      }
      for (var t = startT; t < endT; t += 1) {
        var track = seq.audioTracks[t];
        if (!track || !track.clips) continue;
        for (var c = 0; c < track.clips.numItems; c += 1) {
          var clip = track.clips[c];
          if (!clip || !clip.projectItem) continue;
          var p = "";
          try { p = clip.projectItem.getMediaPath(); } catch (e) {}
          if (!p) continue;
          var dur = (clip.duration && Number(clip.duration.ticks)) || 0;
          mediaTicks[p] = (mediaTicks[p] || 0) + dur;
        }
      }
    }

    var longestPath = null;
    var longestTicks = 0;
    for (var key in mediaTicks) {
      if (mediaTicks.hasOwnProperty(key) && mediaTicks[key] > longestTicks) {
        longestTicks = mediaTicks[key];
        longestPath = key;
      }
    }
    if (!longestPath) {
      return JSON.stringify({ ok: false, error: "No audio clip found on the selected track." });
    }
    return JSON.stringify({
      ok: true,
      longestMediaPath: longestPath,
      longestDurationSec: longestTicks / TICKS_PER_SECOND
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * Parse SRT text into [{ startSec, endSec, text }, ...].
 * Tolerates both ',' and '.' as the milliseconds separator and CR/LF endings.
 */
function _parseSrt(srt) {
  var out = [];
  if (!srt) return out;
  var clean = String(srt).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  var blocks = clean.split(/\n\s*\n/);
  var tre = /(\d{2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[,.](\d{1,3})/;
  for (var i = 0; i < blocks.length; i++) {
    var lines = blocks[i].split("\n");
    var tIdx = -1;
    for (var li = 0; li < lines.length; li++) {
      if (tre.test(lines[li])) { tIdx = li; break; }
    }
    if (tIdx < 0) continue;
    var m = lines[tIdx].match(tre);
    if (!m) continue;
    var startSec = (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + (+m[4]) / 1000;
    var endSec   = (+m[5]) * 3600 + (+m[6]) * 60 + (+m[7]) + (+m[8]) / 1000;
    var textLines = lines.slice(tIdx + 1);
    while (textLines.length && !textLines[textLines.length - 1].replace(/\s/g, "").length) {
      textLines.pop();
    }
    var text = textLines.join("\n").replace(/<[^>]+>/g, "");
    if (!text) continue;
    out.push({ startSec: startSec, endSec: endSec, text: text });
  }
  return out;
}

/**
 * Set the text content of every text-bearing parameter on a placed MOGRT clip.
 *
 * THE KEY INSIGHT (fix for empty-text bug on Windows PP 14.1+):
 *   For AE-exported MOGRTs, the text param is stored as a JSON-serialized object.
 *   On Windows, prop.setValue("hello world") silently fails. The correct fix:
 *
 *     var json = JSON.parse(prop.getValue());
 *     json.textEditValue = "hello world";
 *     json.fontTextRunLength = ["hello world".length];  // MUST be array
 *     prop.setValue(JSON.stringify(json), true);
 */
function _setMgtText(trackItem, text, opts) {
  var result = {
    ok: false,
    attempted: 0,
    set: 0,
    props: [],
    // Display-name of the property that received the SRT text — once set,
    // any subsequent visit with the *same* name is a no-op (prevents the
    // second walk path from re-touching the same underlying property and
    // wiping it).
    firstTextSetDn: "",
    // Display-names we've already attempted (success or failure), so we
    // don't burn cycles re-trying a known-failed name on the second pass.
    seenDns: {},
    // Diagnostic — how many properties had fontSize shrunk by auto-fit.
    fontShrunk: 0
  };
  if (!trackItem) return result;
  text = String(text == null ? "" : text);
  if (!text) return result;

  opts = opts || {};
  var optAutoFit = !!opts.autoFitWidth;
  var optSeqW    = 0;
  try { if (opts.seq) optSeqW = Number(opts.seq.frameSizeHorizontal) || 0; } catch (e) {}

  // Compute a target font size given the current ORIGINAL font size that the
  // template ships with. Returns null if no change is warranted.
  //   estCharPx = origFontSize × 0.55      (rough sans-serif width-per-em)
  //   targetPx  = sequenceWidth × 0.85     (leave 7.5% margin per side)
  //   newSize   = origFontSize × targetPx / projectedPx, clamped [20, orig]
  function _autoFitFontSize(origSize, textLen) {
    if (!optAutoFit) return null;
    if (!optSeqW || optSeqW <= 0) return null;
    if (!origSize || origSize <= 0) return null;
    if (!textLen) return null;
    var estCharPx   = origSize * 0.55;
    var projectedPx = textLen * estCharPx;
    var targetPx    = optSeqW * 0.85;
    if (projectedPx <= targetPx) return null; // already fits
    var newSize = Math.round(origSize * targetPx / projectedPx);
    if (newSize > origSize) newSize = origSize;
    if (newSize < 20) newSize = 20;
    if (newSize === origSize) return null;
    return newSize;
  }

  // Decide what value to write into a text-like property based on which
  // distinct slot it is:
  //   - empty firstTextSetDn → this is the FIRST text prop we've found;
  //     write the SRT text and tag it as the main slot.
  //   - same DN as firstTextSetDn → same underlying field on a second
  //     walk path (e.g. Title 01 exposes Text 1 via both getMGTComponent
  //     and components[2]). Return null so caller skips it.
  //   - different DN AFTER firstTextSetDn was set → it's an "extra"
  //     text field on a multi-line template (Text 2/3). Blank it so we
  //     don't render the shipped placeholder.
  function _slotTextFor(dn) {
    if (!result.firstTextSetDn) return text;
    if (result.firstTextSetDn === dn) return null;
    return "";
  }

  // Verify that a setValue actually stuck by re-reading. Returns true if the
  // new text is present in the property value (in either JSON or string form).
  function _verifyTextStuck(prop, expectedText) {
    try {
      var v = prop.getValue();
      if (v == null) return false;
      var s = String(v);
      if (s.indexOf(expectedText) >= 0) return true;
      try {
        var parsed = JSON.parse(s);
        if (parsed) {
          if (parsed.textEditValue === expectedText) return true;
          if (parsed.text === expectedText) return true;
          if (parsed.value === expectedText) return true;
        }
      } catch (e) {}
    } catch (e) {}
    return false;
  }

  function setTextOnProp(prop, label) {
    result.attempted++;
    var info = { label: label, dn: "", isText: false, set: false, err: "" };
    try { info.dn = String(prop.displayName || ""); } catch (e) {}

    var raw = null;
    try { raw = prop.getValue(); } catch (e) { info.err = "getValue: " + (e.message || e); }

    // ── Attempt A: JSON textEditValue trick (Windows PP 14.1+ workaround) ───
    if (raw != null) {
      var parsed = null;
      try { parsed = JSON.parse(String(raw)); } catch (e) {}

      if (parsed && typeof parsed === "object" && parsed.textEditValue !== undefined) {
        info.isText = true;

        // Pick the slot value (SRT, blank, or skip-if-duplicate).
        var slotText = _slotTextFor(info.dn);
        if (slotText === null) {
          // Same displayName as the property we already wrote the SRT into.
          // Skip — touching it again would either no-op or wipe the value.
          info.err = "skipped (duplicate of first-text DN)";
          if (result.props.length < 40) result.props.push(info);
          return false;
        }
        // Don't even bother attempting if we already failed on this DN once.
        if (result.seenDns[info.dn]) {
          info.err = "skipped (DN already attempted)";
          if (result.props.length < 40) result.props.push(info);
          return false;
        }
        result.seenDns[info.dn] = true;

        // Build patched JSON with every text-like field updated to the new value
        try {
          parsed.textEditValue = slotText;
          parsed.fontTextRunLength = [slotText.length];
          if (parsed.text  !== undefined) parsed.text  = slotText;
          if (parsed.value !== undefined) parsed.value = slotText;

          // Auto-fit: shrink the MOGRT's font size proportionally when the
          // line would overflow horizontally. Only touches the main SRT slot
          // (not the empty Text 2/Text 3 we just blanked). Tries every
          // common field name PP/AE templates use to expose font size; only
          // patches fields that were already present in the JSON, so we
          // don't introduce a key the template doesn't know about.
          if (slotText === text) {
            // Probe current size from any of the known field shapes
            var curSize = null;
            if (typeof parsed.fontSize === "number") {
              curSize = parsed.fontSize;
            } else if (parsed.fontSize && parsed.fontSize.length > 0 &&
                       typeof parsed.fontSize[0] === "number") {
              curSize = parsed.fontSize[0];
            } else if (typeof parsed.size === "number") {
              curSize = parsed.size;
            } else if (typeof parsed.pointSize === "number") {
              curSize = parsed.pointSize;
            }

            var newSize = _autoFitFontSize(curSize, slotText.length);
            if (newSize !== null) {
              // Patch every shape we read from — don't add brand-new keys.
              if (typeof parsed.fontSize === "number") {
                parsed.fontSize = newSize;
              } else if (parsed.fontSize && parsed.fontSize.length > 0) {
                for (var fi = 0; fi < parsed.fontSize.length; fi++) {
                  parsed.fontSize[fi] = newSize;
                }
              }
              if (typeof parsed.size === "number")      parsed.size      = newSize;
              if (typeof parsed.pointSize === "number") parsed.pointSize = newSize;
              result.fontShrunk++;
            }
          }
        } catch (e) {}

        var payload = JSON.stringify(parsed);
        var setOk = false;

        // Two-shot setValue: first attempt with keyframe flag true, then verify.
        // If it didn't stick, sleep briefly and retry once more.
        var origRawA = null;
        try { origRawA = (raw == null) ? "<<SS_NULL>>" : String(raw); } catch (eOrigA) {}

        var setAttempts = [
          function () { prop.setValue(payload, true); },
          function () { $.sleep(50); prop.setValue(payload, true); },
          function () { $.sleep(100); prop.setValue(payload, false); }
        ];
        for (var a = 0; a < setAttempts.length; a++) {
          try {
            setAttempts[a]();
            if (_verifyTextStuck(prop, slotText)) { setOk = true; break; }
            // Lenient: if getValue() changed at all, assume setValue worked.
            // PP sometimes delays JSON reflection even when the write succeeded.
            try {
              var afterRawA = prop.getValue();
              var afterStrA = (afterRawA == null) ? "<<SS_NULL>>" : String(afterRawA);
              if (origRawA !== null && afterStrA !== origRawA) { setOk = true; break; }
            } catch (eLenA) {}
          } catch (e) { info.err = "setValue(JSON) attempt " + a + ": " + (e.message || e); }
        }

        if (setOk) {
          info.set = true;
          result.set++;
          result.ok = true;
          // Tag this DN as the "main" SRT slot only if we wrote the SRT
          // (not when we blanked an extra Text 2/Text 3 slot).
          if (slotText === text && !result.firstTextSetDn) {
            result.firstTextSetDn = info.dn;
          }
        } else if (!info.err) {
          info.err = "setValue(JSON) did not stick after retries";
        }

        if (result.props.length < 40) result.props.push(info);
        return info.set;
      }
    }

    // ── Attempt B: PP-native text property (e.g. Source Text on built-in
    //               caption/title MOGRTs). These don't return JSON from
    //               getValue() — they return a truncated/serialized form
    //               like "j" or "ÿ" — so we can't rely on the JSON branch
    //               above, AND we can't strictly verify by reading back.
    //               Strategy: try a constructed textEditValue JSON payload
    //               first (PP accepts that for Source Text), then fall back
    //               to plain strings, and accept the write whenever
    //               getValue() shows ANY change from the pre-set value.
    var dn = info.dn.toLowerCase();
    // Also probe prop.name — some PP-native templates set name but leave
    // displayName empty (or set it to a non-descriptive value like "TextLayer").
    var pname = "";
    try { pname = String(prop.name || "").toLowerCase(); } catch (e) {}
    var combined = dn + " " + pname;
    var looksLikeText = (combined.indexOf("text")    >= 0) ||
                        (combined.indexOf("caption") >= 0) ||
                        (combined.indexOf("title")   >= 0) ||
                        (combined.indexOf("source")  >= 0) ||
                        (combined.indexOf("layer")   >= 0);

    // Hard-exclude props that aren't a text source even if their name
    // contains a text-ish word. Covers transform/shape/vector + color/size/
    // font slots on multi-field templates like Title 01 ("Text color 1").
    var hardSkip = (dn === "path" || dn === "appearance" ||
                    dn === "position" || dn === "scale" ||
                    dn === "rotation" || dn === "opacity" ||
                    dn === "anchor point" || dn === "transform" ||
                    dn === "blend mode" || dn.indexOf("crop") === 0 ||
                    dn === "parent width" || dn === "parent height" ||
                    dn === "parent rotation" || dn === "anti-flicker filter" ||
                    dn === "scale width" || dn === "uniform scale" ||
                    dn === "horizontal scale" ||
                    dn === "start" || dn === "end" ||
                    dn === "left" || dn === "right" ||
                    dn === "top" || dn === "bottom" ||
                    dn.indexOf("color")    >= 0 ||
                    dn.indexOf("size")     >= 0 ||
                    dn.indexOf("fill")     >= 0 ||
                    dn.indexOf("stroke")   >= 0 ||
                    dn.indexOf("font")     >= 0 ||
                    dn.indexOf("style")    >= 0 ||
                    dn.indexOf("settings") >= 0 ||
                    dn.indexOf("gradient") >= 0 ||
                    dn.indexOf("glow")     >= 0 ||
                    dn.indexOf("global")   >= 0 ||
                    dn.indexOf("bg ")    === 0 ||
                    dn === "bg");

    // Additional guard: many MOGRTs (e.g. Sliding R→L) expose group/section
    // headers like "TEXT STYLE" or "COLOR SETTINGS" whose raw value is a
    // semicolon-separated list of UUIDs pointing at sub-properties — NOT a
    // text field. Reject anything whose raw value matches that shape so we
    // never write the SRT into a structural reference.
    if (!hardSkip && raw != null) {
      var rawStr = String(raw);
      if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-/i.test(rawStr)) {
        hardSkip = true;
      }
    }

    if (looksLikeText && !hardSkip) {
      info.isText = true;

      // Pick slot value (SRT, blank, or skip-if-duplicate).
      var slotText = _slotTextFor(info.dn);
      if (slotText === null) {
        info.err = "skipped (duplicate of first-text DN)";
        if (result.props.length < 40) result.props.push(info);
        return false;
      }
      if (result.seenDns[info.dn]) {
        info.err = "skipped (DN already attempted)";
        if (result.props.length < 40) result.props.push(info);
        return false;
      }
      result.seenDns[info.dn] = true;

      var origStr = (raw == null) ? "<<SS_NULL>>" : String(raw);

      // Constructed JSON textEditValue blob — the format PP-native Source
      // Text props actually accept. Includes fontTextRunLength so PP knows
      // the run length matches the new text.
      var ctorPayload = JSON.stringify({
        textEditValue: slotText,
        fontTextRunLength: [slotText.length]
      });

      var stringAttempts = [
        function () { prop.setValue(ctorPayload, true); },
        function () { prop.setValue(slotText, true); },
        function () { prop.setValue(slotText, 1); },
        function () { prop.setValue(slotText); },
        function () { $.sleep(50); prop.setValue(ctorPayload, true); },
        function () { $.sleep(50); prop.setValue(slotText, true); }
      ];
      for (var i = 0; i < stringAttempts.length; i++) {
        try {
          stringAttempts[i]();

          // Strict check — works for properties that return useful getValue
          if (_verifyTextStuck(prop, slotText)) {
            info.set = true;
            result.set++;
            result.ok = true;
            if (slotText === text && !result.firstTextSetDn) {
              result.firstTextSetDn = info.dn;
            }
            break;
          }

          // Lenient check — for PP-native props where getValue returns a
          // truncated/binary view, accept the write if the readback value
          // changed from what was there before. False positives are
          // possible but the downside is small (re-trying the same value).
          try {
            var afterRaw = prop.getValue();
            var afterStr = (afterRaw == null) ? "<<SS_NULL>>" : String(afterRaw);
            if (afterStr !== origStr) {
              info.set = true;
              result.set++;
              result.ok = true;
              if (slotText === text && !result.firstTextSetDn) {
                result.firstTextSetDn = info.dn;
              }
              break;
            }
          } catch (e) {}
        } catch (e) { info.err = "setValue(string) attempt " + i + ": " + (e.message || e); }
      }
    }

    if (result.props.length < 40) result.props.push(info);
    return info.set;
  }

  function walkProps(propList, ownerLabel, depth) {
    if (!propList) return;
    if (depth == null) depth = 0;
    if (depth > 4) return;            // safety: PP property trees are shallow
    var count = 0;
    try { count = Number(propList.numItems) || 0; } catch (e) {}
    for (var i = 0; i < count; i++) {
      try {
        var p = propList[i];
        if (!p) continue;
        var dn = ""; try { dn = String(p.displayName || ""); } catch (e) {}
        setTextOnProp(p, ownerLabel + "[" + i + "] '" + dn + "'");
        // If this prop is itself a group, recurse so nested text props get hit.
        // Group-style props expose a .properties collection with its own numItems.
        try {
          var nested = p.properties;
          if (nested) {
            var nestedCount = 0;
            try { nestedCount = Number(nested.numItems) || 0; } catch (e) {}
            if (nestedCount > 0) {
              walkProps(nested, ownerLabel + "/" + i, depth + 1);
            }
          }
        } catch (e) {}
      } catch (e) {}
    }
  }

  // Pass 1: getMGTComponent() — main MGT entry point
  try {
    if (typeof trackItem.getMGTComponent === "function") {
      var mgt = trackItem.getMGTComponent();
      if (mgt) walkProps(mgt.properties, "MGT");
    }
  } catch (e) {}

  // Pass 2: walk every component (PP-native templates expose text on child components)
  try {
    var comps = trackItem.components;
    if (comps) {
      var ccount = 0;
      try { ccount = Number(comps.numItems) || 0; } catch (e) {}
      for (var c = 0; c < ccount; c++) {
        try {
          var comp = comps[c];
          if (!comp) continue;
          var cdn = ""; try { cdn = String(comp.displayName || ""); } catch (e) {}
          walkProps(comp.properties, "C" + c + "['" + cdn + "']");
        } catch (e) {}
      }
    }
  } catch (e) {}

  return result;
}

/**
 * Set per-word reveal timings on a clip whose MOGRT exposes "Word Start
 * Time 1" .. "Word Start Time 12" controls (AEJuice line-by-line caption
 * templates). Each entry in wordTimings is { text, t } with t = clip-local
 * seconds from clip start (0 = clip begins).
 *
 * Silent no-op if the template doesn't expose those controls (e.g. Sliding
 * R→L, Adobe captions). Caps at 12 words — extras are dropped.
 *
 * @param {Object} trackItem    Clip returned by importMGT
 * @param {Array}  wordTimings  [{ text, t }, …]
 * @returns {Object}            { applied: <count of WST props set> }
 */
function _setMgtWordStartTimes(trackItem, wordTimings) {
  var result = { applied: 0, attempted: 0, realTimeEnabled: false };
  if (!trackItem || !wordTimings || !wordTimings.length) return result;

  var seen = {};

  function tryWordTimeProp(prop, dnLc) {
    // Match "Word Start Time N" where N is 1..12 (one-based to match AEJuice
    // controls). Extract N, look up wordTimings[N-1], set the t value.
    var m = /^word\s*start\s*time\s*(\d+)/.exec(dnLc);
    if (!m) return;
    var idx = parseInt(m[1], 10) - 1;
    if (isNaN(idx) || idx < 0 || idx >= wordTimings.length) return;
    var w = wordTimings[idx];
    if (!w || typeof w.t !== "number") return;

    var dn = "";
    try { dn = String(prop.displayName || ""); } catch (e) {}
    if (seen[dn]) return;
    seen[dn] = true;

    result.attempted++;
    var attempts = [
      function () { prop.setValue(w.t, true); },
      function () { prop.setValue(w.t); }
    ];
    for (var a = 0; a < attempts.length; a++) {
      try {
        attempts[a]();
        result.applied++;
        return;
      } catch (e) {}
    }
  }

  // AEJuice's caption MOGRTs gate per-word reveals on a "Real Time" toggle.
  // When OFF, the MOGRT uses its built-in fixed cadence and ignores the
  // Word Start Time inputs entirely. We need to flip it on so our values
  // actually drive the reveal timing.
  function tryRealTimeToggle(prop, dnLc) {
    if (dnLc.indexOf("real time") < 0) return;
    var dn = "";
    try { dn = String(prop.displayName || ""); } catch (e) {}
    if (seen[dn]) return;
    seen[dn] = true;
    var trueValues = [true, 1, "true", "1"];
    for (var v = 0; v < trueValues.length; v++) {
      try {
        prop.setValue(trueValues[v], true);
        result.realTimeEnabled = true;
        return;
      } catch (e) {}
      try {
        prop.setValue(trueValues[v]);
        result.realTimeEnabled = true;
        return;
      } catch (e) {}
    }
  }

  function walk(propList) {
    if (!propList) return;
    var n = 0;
    try { n = Number(propList.numItems) || 0; } catch (e) {}
    for (var i = 0; i < n; i++) {
      try {
        var p = propList[i];
        if (!p) continue;
        var dnLc = "";
        try { dnLc = String(p.displayName || "").toLowerCase(); } catch (e) {}
        if (dnLc.indexOf("word start time") === 0) tryWordTimeProp(p, dnLc);
        else if (dnLc.indexOf("word") === 0 && dnLc.indexOf("time") > 0) tryWordTimeProp(p, dnLc);
        else if (dnLc.indexOf("real time") >= 0) tryRealTimeToggle(p, dnLc);
      } catch (e) {}
    }
  }

  try {
    if (typeof trackItem.getMGTComponent === "function") {
      var mgt = trackItem.getMGTComponent();
      if (mgt) walk(mgt.properties);
    }
  } catch (e) {}

  return result;
}

/**
 * Re-center any "Position X" / "Position Y" MGT template controls that are
 * exposed at clearly-pixel-coordinate values (e.g. Title 01 ships at
 * 1920,1080 which lands on the bottom-right corner of a 1920×1080 sequence).
 *
 * Heuristic: only re-position when the current value's magnitude is > 10,
 * which strongly implies the control uses pixel coords. Normalized coords
 * (0.5,0.5) and small numeric controls are left alone.
 *
 * The clip-level Motion / Vector Motion transforms (which use normalized
 * 0.5,0.5 and are NOT MGT template controls) live outside getMGTComponent(),
 * so this walk doesn't touch them.
 *
 * @param {Object} trackItem  Clip returned by importMGT
 * @param {Object} seq        Active sequence (for frameSize lookup)
 * @returns {Object}          { centered: <count of props re-centered> }
 */
function _centerMgtPosition(trackItem, seq) {
  var result = { centered: 0, attempted: 0 };
  if (!trackItem || !seq) return result;

  var seqW = 1920, seqH = 1080;
  try { seqW = Number(seq.frameSizeHorizontal) || 1920; } catch (e) {}
  try { seqH = Number(seq.frameSizeVertical)   || 1080; } catch (e) {}

  var seen = {}; // dedup by displayName — same prop may appear twice

  function tryCenterProp(prop, axisIsX) {
    var dn = "";
    try { dn = String(prop.displayName || ""); } catch (e) {}
    if (seen[dn]) return;
    seen[dn] = true;

    result.attempted++;

    var rawVal = null;
    try { rawVal = prop.getValue(); } catch (e) { return; }
    if (rawVal == null) return;
    var current = parseFloat(String(rawVal));
    if (isNaN(current)) return;

    // Conservative centering — ONLY move the layer if it's clearly at the
    // wrong place:
    //   • |x| <= 10  → looks normalized (0..1 coords), trust it
    //   • value within the inner 20%..80% band of the sequence axis →
    //     template author already put it somewhere sensible (e.g. AEJuice
    //     MOGRTs designed for 1080-wide vertical canvases default to
    //     Position X ≈ 540, which lands in the left-center of a 1920-wide
    //     horizontal sequence — visible, so leave alone).
    //   • outside 0..20% or 80..100% → off-frame corner, re-center.
    if (Math.abs(current) <= 10) return;
    var axisSize = axisIsX ? seqW : seqH;
    if (axisSize > 0) {
      var ratio = current / axisSize;
      if (ratio >= 0.2 && ratio <= 0.8) return; // already in safe area
    }

    var target = axisIsX ? (seqW / 2) : (seqH / 2);
    var attempts = [
      function () { prop.setValue(target, true); },
      function () { prop.setValue(target); }
    ];
    for (var a = 0; a < attempts.length; a++) {
      try {
        attempts[a]();
        result.centered++;
        return;
      } catch (e) {}
    }
  }

  function walk(propList) {
    if (!propList) return;
    var n = 0;
    try { n = Number(propList.numItems) || 0; } catch (e) {}
    for (var i = 0; i < n; i++) {
      try {
        var p = propList[i];
        if (!p) continue;
        var dn = "";
        try { dn = String(p.displayName || "").toLowerCase(); } catch (e) {}
        if (dn === "position x" || dn === "pos x" || dn === "posx" || dn === "position_x") {
          tryCenterProp(p, true);
        } else if (dn === "position y" || dn === "pos y" || dn === "posy" || dn === "position_y") {
          tryCenterProp(p, false);
        }
      } catch (e) {}
    }
  }

  // Only walk the MGT template controls (skip clip-level Motion/Vector Motion).
  try {
    if (typeof trackItem.getMGTComponent === "function") {
      var mgt = trackItem.getMGTComponent();
      if (mgt) walk(mgt.properties);
    }
  } catch (e) {}

  return result;
}

/**
 * Find or create a video track to place Motion Caption clips on.
 * Returns the 0-based index of a usable video track.
 */
function _resolveGraphicsVideoTrack(seq, requestedIndex) {
  var numTracks = 0;
  try { numTracks = Number(seq.videoTracks.numTracks) || 0; } catch (e) {}
  if (numTracks === 0) return -1;

  var idx = parseInt(requestedIndex, 10);
  if (!isNaN(idx) && idx >= 0 && idx < numTracks) return idx;

  // Default: use the topmost video track (highest index)
  return numTracks - 1;
}

/**
 * Resolve a MOGRT file by name, checking the user's templates folder first,
 * then Premiere's own Essential Graphics installation folder as a fallback.
 *
 * Pass "__blank__" to auto-select the best caption MOGRT available on this
 * machine. The plugin never bundles third-party templates — it only resolves
 * paths that the user has already installed themselves via the Premiere
 * "Install Motion Graphics Template…" workflow. Resolution order favours
 * single-text-field caption templates first, then Adobe's shipped fallback.
 *
 * @param {string} mogrtName  Relative path under the MGT templates root, or
 *                            the special sentinel "__blank__".
 * @returns {File|null}  A File object if found, null if not found anywhere.
 */
function _resolveMogrtFile(mogrtName) {
  if (mogrtName === "__blank__") {
    // Try the user's installed text/caption MOGRTs first — AEJuice-style
    // templates populate text reliably and have a much richer JSON envelope
    // (per-character font name + size + faux-bold arrays) that we can edit.
    // Adobe's Simple Web Caption is the final fallback because it sometimes
    // fails to populate text via importMGT (Premiere bug we can't work around).
    var appData = $.getenv("APPDATA") || "";
    var root = appData + "\\Adobe\\Common\\Motion Graphics Templates\\";
    var candidates = [
      "Line by line Captions 02.mogrt",
      "Line by line Beast 01.mogrt",
      "AEJuice\\Line by line Captions 02.mogrt",
      "AEJuice\\Line by line Beast 01.mogrt",
      "Title 01.mogrt"
    ];
    for (var ci = 0; ci < candidates.length; ci++) {
      var c = new File(root + candidates[ci]);
      if (c.exists) return c;
    }
    // Final fallback — Adobe ships Simple Web Caption with every PP install.
    mogrtName = "Captions and Subtitles\\Simple Web Caption.mogrt";
  }

  // 1. User's roaming MOGRT templates folder (%APPDATA%\Adobe\Common\MGT\…)
  var appData = $.getenv("APPDATA") || "";
  var userRoot = appData + "\\Adobe\\Common\\Motion Graphics Templates\\";
  var userFile = new File(userRoot + mogrtName);
  if (userFile.exists) return userFile;

  // 1b. If the user installed the same file inside a subfolder (e.g. via a
  //     templates pack that drops things in a branded subdir), try a few
  //     common subfolder names with just the base filename. This keeps the
  //     STYLE_PRESETS entries brand-agnostic — preset files reference only
  //     the bare filename and we transparently find them wherever they live.
  var baseName = mogrtName.split("\\").pop().split("/").pop();
  if (baseName && baseName !== mogrtName) {
    // basename already differs from path → user gave a subpath, don't reprobe
  } else if (baseName) {
    var commonSubfolders = [
      "AEJuice\\",
      "Captions and Subtitles\\",
      "Titles\\",
      "Lower Thirds\\"
    ];
    for (var si = 0; si < commonSubfolders.length; si++) {
      var subFile = new File(userRoot + commonSubfolders[si] + baseName);
      if (subFile.exists) return subFile;
    }
  }

  // 2. Premiere Pro's own Essential Graphics installation folder (built-in templates)
  try {
    var appPath = String(app.path).replace(/[\/\\]+$/, "");
    var builtinFile = new File(appPath + "\\Essential Graphics\\" + mogrtName);
    if (builtinFile.exists) return builtinFile;
  } catch (e) {}

  return null; // not found in either location
}

/**
 * MAIN: Place each SRT subtitle on a video track as a Motion Caption MOGRT clip.
 * Each subtitle becomes its own MOGRT instance with text populated and duration
 * set to match the subtitle timing. Same technique as AutoPod / SubMagic.
 *
 * @param {string} encodedSrt              URL-encoded SRT content
 * @param {string} encodedMogrtName        URL-encoded MOGRT path
 * @param {number} videoTrackIndex         0-based video track index (-1 = auto top)
 * @param {boolean|string} autoFitWidth    If truthy, auto-shrink fontSize on long lines
 * @param {string} encodedWordTimings      URL-encoded JSON: array of arrays, one
 *                                         per SRT entry; each inner array is
 *                                         [{text, t}, …] with t = clip-local
 *                                         seconds from clip start. Used to drive
 *                                         word-by-word highlight MOGRTs that
 *                                         expose "Word Start Time N" controls.
 *                                         Pass "" or omit for no word timings.
 * @returns {string} JSON
 */
function placeSrtAsGraphics(encodedSrt, encodedMogrtName, videoTrackIndex, autoFitWidth, encodedWordTimings) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project open." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var srt = decodeURIComponent(encodedSrt);
    var entries = _parseSrt(srt);
    if (entries.length === 0) {
      return JSON.stringify({ ok: false, error: "No subtitles parsed from SRT." });
    }

    // Decode per-entry word timings if provided. Defensive — empty array on
    // any parse failure so the rest of placement still works.
    var wordTimingsByEntry = [];
    try {
      if (encodedWordTimings && String(encodedWordTimings).length > 0) {
        var decoded = decodeURIComponent(encodedWordTimings);
        var parsed = JSON.parse(decoded);
        if (parsed && parsed.length) wordTimingsByEntry = parsed;
      }
    } catch (e) {}

    var mogrtName = decodeURIComponent(encodedMogrtName).replace(/\//g, "\\");
    var mogrtFile = _resolveMogrtFile(mogrtName);
    if (!mogrtFile) {
      return JSON.stringify({ ok: false, error: "MOGRT not found: " + mogrtName });
    }

    var vIdx = _resolveGraphicsVideoTrack(seq, videoTrackIndex);
    if (vIdx < 0) {
      return JSON.stringify({ ok: false, error: "Sequence has no video tracks." });
    }

    var hasImportMGT = (typeof seq.importMGT === "function");

    var placed = 0;
    var textsApplied = 0;
    var firstError = "";
    var firstDiag = null;

    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      try {
        var t = new Time();
        t.seconds = entry.startSec;

        var clipItem = null;
        if (hasImportMGT) {
          try {
            clipItem = seq.importMGT(mogrtFile.fsName, t, vIdx, -1);
            // Give PP 300ms to hydrate the clip's Essential Graphics property tree
            // before we call getMGTComponent() / setValue() on it. (Windows PP 14.1+ fix)
            // 100ms was too short on slower systems — text-setting silently failed.
            if (clipItem) { $.sleep(300); }
          } catch (e) {
            if (!firstError) firstError = "importMGT: " + String(e.message || e);
          }
        }

        if (!clipItem) continue;

        placed++;

        // Set the duration to match the subtitle timing
        try {
          var endTime = new Time();
          endTime.seconds = entry.endSec;
          clipItem.end = endTime;
        } catch (e) {}

        // Populate the text inside the MOGRT. autoFitWidth is handled inside
        // _setMgtText — when on, it also shrinks the fontSize key of the
        // text JSON so the caption fits the frame without touching the
        // MOGRT-level Scale (which would resize unrelated elements).
        var fitOn = (autoFitWidth === true || autoFitWidth === "true" ||
                     autoFitWidth === 1    || autoFitWidth === "1");
        try {
          var setRes = _setMgtText(clipItem, entry.text, {
            seq: seq,
            autoFitWidth: fitOn
          });
          if (setRes && setRes.ok) {
            textsApplied++;
          } else if (!firstDiag) {
            firstDiag = setRes || { ok: false, attempted: 0, set: 0, props: [] };
          }
        } catch (e) {
          if (!firstDiag) firstDiag = { ok: false, error: String(e.message || e) };
        }

        // Re-center any pixel-coord Position X / Position Y MGT controls
        // (e.g. Title 01 ships with 1920,1080 which is the corner). Silent —
        // does nothing on templates that already use normalized coords.
        try { _centerMgtPosition(clipItem, seq); } catch (e) {}

        // Apply per-word start times if we have them AND the template
        // exposes Word Start Time N controls. Silent no-op otherwise.
        if (wordTimingsByEntry && wordTimingsByEntry[i]) {
          try { _setMgtWordStartTimes(clipItem, wordTimingsByEntry[i]); } catch (e) {}
        }

      } catch (e) {
        if (!firstError) firstError = String(e.message || e);
      }
    }

    if (placed === 0) {
      return JSON.stringify({
        ok: false,
        error: firstError || "Could not place any Motion Captions. Your Premiere build may not expose seq.importMGT()."
      });
    }

    return JSON.stringify({
      ok: true,
      placed: placed,
      total: entries.length,
      textsApplied: textsApplied,
      trackIndex: vIdx,
      mogrtName: mogrtName.split("\\").pop().replace(/\.mogrt$/i, ""),
      textDiag: (textsApplied === 0) ? firstDiag : null
    });

  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * DIAGNOSTIC: place a single MOGRT instance and dump every component + property.
 * Used to identify the right text field for MOGRTs with non-standard property names.
 */
function probeMogrtProperties(encodedMogrtName, videoTrackIndex) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project open." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var mogrtName = decodeURIComponent(encodedMogrtName).replace(/\//g, "\\");
    var mogrtFile = _resolveMogrtFile(mogrtName);
    if (!mogrtFile) return JSON.stringify({ ok: false, error: "MOGRT not found: " + mogrtName });

    var vIdx = _resolveGraphicsVideoTrack(seq, videoTrackIndex);
    if (vIdx < 0) return JSON.stringify({ ok: false, error: "No video tracks." });

    if (typeof seq.importMGT !== "function") {
      return JSON.stringify({ ok: false, error: "seq.importMGT not available in this PP build." });
    }

    var t = new Time();
    t.seconds = 0;
    var clipItem = seq.importMGT(mogrtFile.fsName, t, vIdx, -1);
    if (!clipItem) return JSON.stringify({ ok: false, error: "Could not place MOGRT instance." });

    try {
      var endT = new Time();
      endT.seconds = 2;
      clipItem.end = endT;
    } catch (e) {}

    function dumpProps(propList) {
      var out = [];
      if (!propList) return out;
      var n = 0;
      try { n = Number(propList.numItems) || 0; } catch (e) {}
      for (var i = 0; i < n; i++) {
        try {
          var p = propList[i];
          if (!p) continue;
          var entry = { i: i, dn: "", name: "", type: "", value: "" };
          try { entry.dn   = String(p.displayName || ""); } catch (e) {}
          try { entry.name = String(p.name || ""); }       catch (e) {}
          try { entry.type = String(p.propertyType || ""); } catch (e) {}
          try {
            if (typeof p.getValue === "function") {
              var v = p.getValue();
              entry.value = String(v).substring(0, 80);
            }
          } catch (e) {}
          out.push(entry);
        } catch (e) {}
      }
      return out;
    }

    var components = [];

    try {
      if (typeof clipItem.getMGTComponent === "function") {
        var mgt = clipItem.getMGTComponent();
        if (mgt) {
          var mdn = ""; try { mdn = String(mgt.displayName || ""); } catch (e) {}
          components.push({ source: "getMGTComponent", displayName: mdn, props: dumpProps(mgt.properties) });
        }
      }
    } catch (e) {}

    try {
      var comps = clipItem.components;
      if (comps) {
        var ccount = 0;
        try { ccount = Number(comps.numItems) || 0; } catch (e) {}
        for (var c = 0; c < ccount; c++) {
          try {
            var comp = comps[c];
            if (!comp) continue;
            var cdn = ""; try { cdn = String(comp.displayName || ""); } catch (e) {}
            components.push({ source: "components[" + c + "]", displayName: cdn, props: dumpProps(comp.properties) });
          } catch (e) {}
        }
      }
    } catch (e) {}

    return JSON.stringify({
      ok: true,
      mogrtName: mogrtName.split("\\").pop().replace(/\.mogrt$/i, ""),
      trackIndex: vIdx,
      components: components
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Edit Selected — Premiere Composer-style clip editing from the Styles tab
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Return info on all currently selected Motion Caption (MOGRT) clips on video tracks.
 * Used by the Edit Selected panel in the Styles tab.
 *
 * @returns {string} JSON { ok, clips: [{ trackIndex, clipIndex, name, startSec, endSec, isMogrt, currentText }] }
 */
function _trackItemKey(item) {
  if (!item) return "";
  var key = "";
  try { key = String(item.nodeId || ""); } catch (eNode) {}
  if (key) return "node:" + key;
  var name = "", start = "", end = "";
  try { name = String(item.name || ""); } catch (eName) {}
  try { start = String(item.start && item.start.ticks || ""); } catch (eStart) {}
  try { end = String(item.end && item.end.ticks || ""); } catch (eEnd) {}
  return "fallback:" + name + "@" + start + "-" + end;
}

function _isMogrtTrackItem(clip, verify) {
  try {
    if (!clip || typeof clip.getMGTComponent !== "function") return false;
    if (verify === false) return true;
    return !!clip.getMGTComponent();
  } catch (e) {
    return false;
  }
}

function _readMogrtCurrentText(clip) {
  var currentText = "";
  try {
    if (!clip || typeof clip.getMGTComponent !== "function") return "";
    var mgt = clip.getMGTComponent();
    if (!mgt || !mgt.properties) return "";
    var pn = Number(mgt.properties.numItems) || 0;
    for (var pi = 0; pi < pn; pi++) {
      try {
        var prop = mgt.properties[pi];
        if (!prop) continue;
        var raw = null;
        try { raw = prop.getValue(); } catch (eGet) {}
        if (raw == null) continue;
        var parsedProp = null;
        try { parsedProp = JSON.parse(String(raw)); } catch (eParse) {}
        if (parsedProp && typeof parsedProp === "object" && parsedProp.textEditValue !== undefined) {
          currentText = String(parsedProp.textEditValue || "");
          break;
        }
      } catch (eProp) {}
    }
  } catch (e) {}
  return currentText;
}

function _makeSelectedMogrtEntry(clip, trackIndex, clipIndex, source, includeText) {
  var name = "";
  var startSec = 0;
  var endSec = 0;
  try { name = String(clip.name || ""); } catch (eName) {}
  try { startSec = Number(clip.start && clip.start.seconds) || 0; } catch (eStart) {}
  try { endSec = Number(clip.end && clip.end.seconds) || 0; } catch (eEnd) {}
  return {
    trackItem: clip,
    trackIndex: trackIndex,
    clipIndex: clipIndex,
    name: name,
    startSec: startSec,
    endSec: endSec,
    isMogrt: true,
    currentText: includeText ? _readMogrtCurrentText(clip) : "",
    source: source
  };
}

function _collectSelectedMogrtClips(seq, opts) {
  opts = opts || {};
  var verifyMogrt = (opts.verifyMogrt !== false);
  var includeText = (opts.includeText === true);
  var limit = Number(opts.limit) || 0;
  var out = { clips: [], entries: [], diag: [], getSelectionCount: 0, isSelectedCount: 0, textSkipped: !includeText };
  if (!seq) return out;

  var selectedKeys = {};
  try {
    if (typeof seq.getSelection === "function") {
      var selectedTrackItems = seq.getSelection();
      var selLen = 0;
      try { selLen = Number(selectedTrackItems.length) || 0; } catch (eLen) {}
      if (!selLen) { try { selLen = Number(selectedTrackItems.numItems) || 0; } catch (eNumItems) {} }
      out.getSelectionCount = selLen;
      if (selectedTrackItems && selLen > 0) {
        for (var si = 0; si < selLen; si++) {
          try {
            var selItem = null;
            try { selItem = selectedTrackItems[si]; } catch (eIndex) {}
            if (!selItem && typeof selectedTrackItems.getItemAt === "function") {
              try { selItem = selectedTrackItems.getItemAt(si); } catch (eGetItemAt) {}
            }
            if (!selItem && typeof selectedTrackItems.getItemAtIndex === "function") {
              try { selItem = selectedTrackItems.getItemAtIndex(si); } catch (eGetItemAtIndex) {}
            }
            var key = _trackItemKey(selItem);
            if (key) selectedKeys[key] = true;
          } catch (eSelItem) {}
        }
      }
    }
  } catch (eSel) {
    out.diag.push("getSelection error: " + String(eSel.message || eSel));
  }

  var seen = {};
  function addClip(clip, trackIndex, clipIndex, source) {
    if (!clip || !_isMogrtTrackItem(clip, verifyMogrt)) return;
    var key = _trackItemKey(clip);
    if (key && seen[key]) return;
    if (key) seen[key] = true;
    var entry = _makeSelectedMogrtEntry(clip, trackIndex, clipIndex, source, includeText);
    out.clips.push(clip);
    out.entries.push(entry);
  }

  try {
    if (seq.videoTracks && seq.videoTracks.numTracks) {
      for (var t = 0; t < seq.videoTracks.numTracks; t++) {
        var track = seq.videoTracks[t];
        if (!track || !track.clips) continue;
        for (var c = 0; c < track.clips.numItems; c++) {
          var clip = track.clips[c];
          if (!clip) continue;
          var key2 = _trackItemKey(clip);
          var byGetSelection = key2 && selectedKeys[key2];
          if (byGetSelection) addClip(clip, t, c, "getSelection");

          var byIsSelected = false;
          try { byIsSelected = !!(clip.isSelected && clip.isSelected()); } catch (eIsSel) {}
          if (byIsSelected) {
            out.isSelectedCount++;
            addClip(clip, t, c, byGetSelection ? "getSelection+isSelected" : "isSelected");
          }
          if (limit > 0 && out.entries.length >= limit) {
            out.diag.push("selection collection limited to " + limit);
            t = seq.videoTracks.numTracks;
            break;
          }
        }
      }
    }
  } catch (eWalk) {
    out.diag.push("track scan error: " + String(eWalk.message || eWalk));
  }

  out.diagLabel = "getSelection " + out.getSelectionCount + " + isSelected " + out.isSelectedCount;
  return out;
}

function getSelectedMogrtClips() {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seqMerged = _getActiveSequenceSafe();
    if (!seqMerged) return JSON.stringify({ ok: false, error: "No active sequence." });

    var collected = _collectSelectedMogrtClips(seqMerged, { verifyMogrt: false, includeText: false });
    // Reading MOGRT text is the expensive part of selection refresh. Keep the
    // bulk path fast, but do read it for the single-clip case so the Override
    // Caption Text box can show the current caption instead of appearing blank.
    if (collected.entries.length === 1) {
      collected = _collectSelectedMogrtClips(seqMerged, { verifyMogrt: false, includeText: true, limit: 1 });
    }
    var publicClips = [];
    for (var ci = 0; ci < collected.entries.length; ci++) {
      var e = collected.entries[ci];
      publicClips.push({
        trackIndex: e.trackIndex,
        clipIndex: e.clipIndex,
        name: e.name,
        startSec: e.startSec,
        endSec: e.endSec,
        isMogrt: e.isMogrt,
        currentText: e.currentText,
        source: e.source
      });
    }
    return JSON.stringify({
      ok: true,
      clips: publicClips,
      diag: collected.diagLabel,
      textSkipped: collected.textSkipped,
      selectionDebug: collected.diag
    });
  } catch (eMergedSelection) {
    return JSON.stringify({ ok: false, error: String(eMergedSelection.message || eMergedSelection) });
  }
  // Note: code that was here (lines 1518-1695 in the previous version) was
  // unreachable dead code — the try/catch above always returns. Removed.
}

/**
 * Replace the MOGRT template on all selected Motion Caption clips.
 * MOGRTs cannot be swapped in-place, so we read text/timing, remove old clips,
 * then re-place new clips with the new template (preserving text and duration).
 *
 * @param {string} encodedMogrtName  URL-encoded MOGRT path relative to MGT folder
 * @returns {string} JSON { ok, replaced, total, textsApplied }
 */
function replaceStyleOnSelectedClips(encodedMogrtName) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var mogrtName = decodeURIComponent(encodedMogrtName).replace(/\//g, "\\");
    var mogrtFile = _resolveMogrtFile(mogrtName);
    if (!mogrtFile) {
      return JSON.stringify({ ok: false, error: "MOGRT not found: " + mogrtName });
    }

    // 1. Collect info on selected MOGRT clips
    var toReplace = [];
    var replaceInfo = _collectSelectedMogrtClips(seq, { verifyMogrt: true, includeText: true });
    for (var ri = 0; ri < replaceInfo.entries.length; ri++) {
      var re = replaceInfo.entries[ri];
      toReplace.push({
        trackIndex: re.trackIndex,
        clipIndex: re.clipIndex,
        startSec: re.startSec,
        endSec: re.endSec,
        text: re.currentText
      });
    }
    /*
    try {
      if (seq.videoTracks && seq.videoTracks.numTracks) {
        for (var t = 0; t < seq.videoTracks.numTracks; t++) {
          var track = seq.videoTracks[t];
          if (!track || !track.clips) continue;
          for (var c = 0; c < track.clips.numItems; c++) {
            var clip = track.clips[c];
            if (!clip) continue;
            var selected = false;
            try { selected = clip.isSelected && clip.isSelected(); } catch (e) {}
            if (!selected) continue;

            var isMogrt = false;
            try {
              if (typeof clip.getMGTComponent === "function" && clip.getMGTComponent()) isMogrt = true;
            } catch (e) {}
            if (!isMogrt) continue;

            var startSec = 0;
            var endSec = 0;
            var currentText = "";
            try { startSec = Number(clip.start.seconds) || 0; } catch (e) {}
            try { endSec   = Number(clip.end.seconds) || 0; }   catch (e) {}

            try {
              var mgt = clip.getMGTComponent();
              if (mgt && mgt.properties) {
                var pn = 0;
                try { pn = Number(mgt.properties.numItems) || 0; } catch (e) {}
                for (var pi = 0; pi < pn; pi++) {
                  try {
                    var prop = mgt.properties[pi];
                    if (!prop) continue;
                    var raw = null;
                    try { raw = prop.getValue(); } catch (e2) {}
                    if (raw != null) {
                      var parsed = null;
                      try { parsed = JSON.parse(String(raw)); } catch (e3) {}
                      if (parsed && parsed.textEditValue !== undefined) {
                        currentText = String(parsed.textEditValue || "");
                        break;
                      }
                    }
                  } catch (e) {}
                }
              }
            } catch (e) {}

            toReplace.push({ trackIndex: t, clipIndex: c, startSec: startSec, endSec: endSec, text: currentText });
          }
        }
      }
    } catch (e) {}
    */

    if (toReplace.length === 0) {
      return JSON.stringify({
        ok: false,
        error: "No Motion Caption clips selected. Select clips on a video track first.",
        diag: replaceInfo.diagLabel,
        selectionDebug: replaceInfo.diag
      });
    }

    // Determine target track for each replacement: prefer trackIndex + 1
    // (so the new MOGRT doesn't overwrite/crop neighbors when imported at
    // its default duration). Create that track via the unofficial `qe` API
    // if it doesn't exist yet. Original clips are NOT removed — user can
    // delete them after confirming the new style looks right.
    function _restyleTargetTrack(originalIdx) {
      var nt = 0;
      try { nt = Number(seq.videoTracks.numTracks) || 0; } catch (e) {}
      if (originalIdx + 1 < nt) return originalIdx + 1;
      // Try to add a track via qe
      try {
        if (typeof app.enableQE === "function") app.enableQE();
        if (typeof qe !== "undefined" && qe.project && qe.project.getActiveSequence) {
          var qSeq = qe.project.getActiveSequence();
          if (qSeq && typeof qSeq.addTracks === "function") {
            // signature: addTracks(numVideo, vIdx, numAudio, aIdx, audioType, ...)
            qSeq.addTracks(1, originalIdx + 1, 0, 0);
            var nt2 = 0;
            try { nt2 = Number(seq.videoTracks.numTracks) || 0; } catch (e) {}
            if (nt2 > originalIdx + 1) return originalIdx + 1;
          }
        }
      } catch (e) {}
      // Last resort: keep original track (may overlap, but at least places)
      return originalIdx;
    }

    // Place the new MOGRT for each selected clip. We do NOT delete originals
    // up-front — overlapping importMGT at the same time slot on the same
    // track was causing neighbor clips to get trimmed/cropped, which is
    // what the user reported. Placing on the track above sidesteps it.
    var placed = 0;
    var textsApplied = 0;
    var targetTracksUsed = {};
    for (var ri2 = 0; ri2 < toReplace.length; ri2++) {
      try {
        var repInfo = toReplace[ri2];
        var targetTrack = _restyleTargetTrack(repInfo.trackIndex);
        targetTracksUsed[targetTrack] = true;

        var t2 = new Time();
        t2.seconds = repInfo.startSec;

        var newClip = null;
        if (typeof seq.importMGT === "function") {
          newClip = seq.importMGT(mogrtFile.fsName, t2, targetTrack, -1);
          if (newClip) { $.sleep(300); }
        }
        if (!newClip) continue;
        placed++;

        // Match the original caption's duration so animations play correctly
        try {
          var endT2 = new Time();
          endT2.seconds = repInfo.endSec;
          newClip.end = endT2;
        } catch (e) {}

        // Restore text
        if (repInfo.text) {
          var setRes = _setMgtText(newClip, repInfo.text, { seq: seq, autoFitWidth: true });
          if (setRes && setRes.ok) textsApplied++;
        } else {
          textsApplied++;
        }

        // Re-center / auto-fit on the new MOGRT too
        try { _centerMgtPosition(newClip, seq); } catch (e) {}
      } catch (e) {}
    }

    // Convert track set to sorted array for the response message
    var trackList = [];
    for (var tk in targetTracksUsed) {
      if (targetTracksUsed.hasOwnProperty(tk)) trackList.push(parseInt(tk, 10) + 1);
    }
    trackList.sort(function (a, b) { return a - b; });

    return JSON.stringify({
      ok: true,
      replaced: placed,
      total: toReplace.length,
      textsApplied: textsApplied,
      targetTracks: trackList,
      originalsKept: true
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * Update text (and optionally other properties) on all selected Motion Caption clips.
 *
 * @param {string} encodedProps  URL-encoded JSON: { text?: string }
 * @returns {string} JSON { ok, updated }
 */
function setPropertyOnSelectedClips(encodedProps) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var propsStr = decodeURIComponent(encodedProps);
    var props = null;
    try { props = JSON.parse(propsStr); } catch (e) {}
    if (!props) return JSON.stringify({ ok: false, error: "Invalid props JSON." });

    var updated = 0;
    var textInfo = _collectSelectedMogrtClips(seq, { verifyMogrt: true, includeText: false });
    for (var ti = 0; ti < textInfo.clips.length; ti++) {
      try {
        if (props.text) {
          var setRes0 = _setMgtText(textInfo.clips[ti], props.text);
          if (setRes0 && setRes0.ok) updated++;
        }
      } catch (eTextSet) {}
    }
    /*
    try {
      if (seq.videoTracks && seq.videoTracks.numTracks) {
        for (var t = 0; t < seq.videoTracks.numTracks; t++) {
          var track = seq.videoTracks[t];
          if (!track || !track.clips) continue;
          for (var c = 0; c < track.clips.numItems; c++) {
            var clip = track.clips[c];
            if (!clip) continue;
            var selected = false;
            try { selected = clip.isSelected && clip.isSelected(); } catch (e) {}
            if (!selected) continue;

            var isMogrt = false;
            try {
              if (typeof clip.getMGTComponent === "function" && clip.getMGTComponent()) isMogrt = true;
            } catch (e) {}
            if (!isMogrt) continue;

            if (props.text) {
              var setRes = _setMgtText(clip, props.text);
              if (setRes && setRes.ok) updated++;
            }
          }
        }
      }
    } catch (e) {}
    */

    return JSON.stringify({
      ok: true,
      updated: updated,
      total: textInfo.clips.length,
      diag: textInfo.diagLabel,
      selectionDebug: textInfo.diag
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * Place a single MOGRT clip at the current playhead position.
 * Default duration is 3 seconds; user trims as needed.
 *
 * @param {string} encodedMogrtName  URL-encoded MOGRT path relative to MGT folder
 * @returns {string} JSON { ok, trackIndex, placedAtSec }
 */
function placeClipAtPlayhead(encodedMogrtName) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var mogrtName = decodeURIComponent(encodedMogrtName).replace(/\//g, "\\");
    var mogrtFile = _resolveMogrtFile(mogrtName);
    if (!mogrtFile) {
      return JSON.stringify({ ok: false, error: "MOGRT not found: " + mogrtName });
    }

    if (typeof seq.importMGT !== "function") {
      return JSON.stringify({ ok: false, error: "seq.importMGT not available in this PP build." });
    }

    // Get current playhead position
    var playheadSec = 0;
    try {
      var pos = seq.getPlayerPosition();
      if (pos) playheadSec = Number(pos.seconds) || 0;
    } catch (e) {}

    var placementTime = new Time();
    placementTime.seconds = playheadSec;

    var vIdx = _resolveGraphicsVideoTrack(seq, -1);
    if (vIdx < 0) return JSON.stringify({ ok: false, error: "No video tracks." });

    var clipItem = seq.importMGT(mogrtFile.fsName, placementTime, vIdx, -1);
    if (!clipItem) return JSON.stringify({ ok: false, error: "Could not place MOGRT." });

    // Default 3-second duration
    try {
      var endT = new Time();
      endT.seconds = playheadSec + 3;
      clipItem.end = endT;
    } catch (e) {}

    return JSON.stringify({
      ok: true,
      trackIndex: vIdx,
      placedAtSec: playheadSec
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Composer-style full property editor — read + write all MGT controls on
// currently-selected MOGRT clips. Surfaces in the Styles tab's "Edit
// selected" sub-tab. Value-shape detection (not propertyType) is used
// because PP's exposed propertyType is unreliable across MOGRTs.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Heuristic classifier — infer the editor UI kind from a raw property value.
 * Returns one of: "text", "boolean", "color", "position", "number",
 *                 "uuid_ref" (read-only structural), "unknown".
 */
function _inferEditKind(rawValue, displayName) {
  if (rawValue == null) return "unknown";
  var s = String(rawValue);
  var dnLc = String(displayName || "").toLowerCase();
  // UUID-shape value → structural reference, never editable
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-/i.test(s)) return "uuid_ref";
  // JSON text blob (textEditValue style)
  if (s.charAt(0) === "{") return "text";
  // Boolean
  if (s === "true" || s === "false") return "boolean";
  // Position pair: "0.5,0.5" or "1.2,-3.4"
  if (/^-?[\d.]+,-?[\d.]+$/.test(s)) return "position";
  // Very large integer → likely a packed color value
  if (/^\d{13,}$/.test(s) && (dnLc.indexOf("color") >= 0 || Number(s) > 1e15)) {
    return "color";
  }
  // Plain numeric
  if (/^-?[\d.]+$/.test(s)) return "number";
  return "unknown";
}

/**
 * Pull the editable text out of a textEditValue JSON blob.
 */
function _extractTextFromJsonBlob(rawValue) {
  try {
    var parsed = JSON.parse(String(rawValue));
    if (parsed && typeof parsed === "object" && parsed.textEditValue !== undefined) {
      return String(parsed.textEditValue);
    }
  } catch (e) {}
  return "";
}

/**
 * Extract a single editable scalar from a parsed textEditValue JSON blob.
 * Handles both shapes PP uses:
 *   - fontSize: 42
 *   - fontSize: [42, 42, 42]   ← per-character array (we read element 0)
 * Returns null when the key is absent or not a scalar/array-of-numbers.
 */
function _readJsonBlobScalar(parsed, key) {
  if (!parsed || typeof parsed !== "object") return null;
  var v = parsed[key];
  if (v == null) return null;
  if (typeof v === "number") return v;
  if (v.length && typeof v[0] === "number") return v[0];
  return null;
}

/**
 * Write a value back into a textEditValue JSON blob, preserving its shape.
 *
 * PP's JSON envelope mixes a few different shapes for the same logical kind:
 *   number                                 → fontJustification = 0
 *   array<number>  (per-character)         → fontSize = [42, 42, 42]
 *   boolean                                → fontAllCaps = true
 *   string                                 → fontName = "Montserrat"
 *   array<array<number>>  (per-character)  → fontFillColor = [[1,1,1,1], ...]
 *
 * We preserve whichever shape was already present so we don't corrupt the
 * template. `newVal` is interpreted based on the existing shape, not its own
 * JS type.
 */
function _writeJsonBlobScalar(parsed, key, newVal) {
  if (!parsed || typeof parsed !== "object") return false;
  var existing = parsed[key];
  if (existing === undefined || existing === null) return false;

  // string
  if (typeof existing === "string") {
    parsed[key] = String(newVal == null ? "" : newVal);
    return true;
  }
  // boolean
  if (typeof existing === "boolean") {
    parsed[key] = (newVal === true || newVal === "true" || newVal === 1 || newVal === "1");
    return true;
  }
  // plain number
  if (typeof existing === "number") {
    parsed[key] = Number(newVal);
    return true;
  }
  // array<number> — per-character scalar; broadcast to every cell
  if (existing.length !== undefined && existing.length > 0 && typeof existing[0] === "number") {
    var n = Number(newVal);
    for (var i = 0; i < existing.length; i++) parsed[key][i] = n;
    return true;
  }
  // array<string> — per-character string (typically fontName, fontStyleName).
  // Broadcast newVal as string to every cell so the entire text run gets
  // restyled consistently.
  if (existing.length !== undefined && existing.length > 0 && typeof existing[0] === "string") {
    var sNew = String(newVal == null ? "" : newVal);
    for (var si = 0; si < existing.length; si++) parsed[key][si] = sNew;
    return true;
  }
  // array<boolean> — per-character boolean (faux bold / italic / underline
  // per character). Broadcast to every cell.
  if (existing.length !== undefined && existing.length > 0 && typeof existing[0] === "boolean") {
    var bNew = (newVal === true || newVal === "true" || newVal === 1 || newVal === "1");
    for (var bi = 0; bi < existing.length; bi++) parsed[key][bi] = bNew;
    return true;
  }
  // array<array<number>> — per-character vector (RGBA color or similar);
  // newVal can be "r,g,b,a" string or [r,g,b,a] array, broadcast to every cell.
  if (existing.length !== undefined && existing.length > 0 &&
      existing[0] && existing[0].length !== undefined && typeof existing[0][0] === "number") {
    var channels = existing[0].length;
    var vec = [];
    if (typeof newVal === "string") {
      var parts = String(newVal).split(",");
      for (var pi = 0; pi < channels; pi++) vec.push(Number(parts[pi]));
    } else if (newVal && newVal.length !== undefined) {
      for (var vi = 0; vi < channels; vi++) vec.push(Number(newVal[vi]));
    } else {
      return false;
    }
    // Sanity: any NaN means we don't know how to interpret the payload
    for (var ci = 0; ci < channels; ci++) if (isNaN(vec[ci])) return false;
    for (var ri = 0; ri < existing.length; ri++) {
      for (var rj = 0; rj < channels; rj++) parsed[key][ri][rj] = vec[rj];
    }
    return true;
  }
  return false;
}

/**
 * Friendly labels + kind hints for the JSON envelope keys we know about.
 * Keys we don't recognise still get surfaced — we just label them with the
 * raw key name.
 */
var _JSON_BLOB_LABELS = {
  // text styling — font picker dropdowns (subKind tells the panel which list)
  fontName:               { label: "Font",               kind: "string", subKind: "fontPostScript" },
  fontStyleName:          { label: "Style",              kind: "string", subKind: "fontStyle"      },
  fontPostScriptName:     { label: "Font (PS)",          kind: "string", subKind: "fontPostScript" },
  fontSize:               { label: "Font size",          kind: "number"   },
  fontTracking:           { label: "Tracking",           kind: "number"   },
  fontKerning:            { label: "Kerning",            kind: "number"   },
  fontLeading:            { label: "Leading",            kind: "number"   },
  fontBaseline:           { label: "Baseline shift",     kind: "number"   },
  fontJustification:      { label: "Alignment",          kind: "number"   },
  fontHorizontalScale:    { label: "Horizontal scale",   kind: "number"   },
  fontVerticalScale:      { label: "Vertical scale",     kind: "number"   },
  fontSkew:               { label: "Skew",               kind: "number"   },
  // boolean "format" toggles → rendered as Composer-style icon buttons
  // Material Symbols icon names get rendered as <span class="material-symbols-outlined">.
  // Text glyphs (TT, Tt) get rendered as styled letters — Material has no clean equivalent.
  fontFauxBold:           { label: "Bold",         kind: "boolean", icon: "format_bold"           },
  fontFauxItalic:         { label: "Italic",       kind: "boolean", icon: "format_italic"         },
  fontAllCaps:            { label: "All Caps",     kind: "boolean", icon: "TT"                    },
  fontSmallCaps:          { label: "Small Caps",   kind: "boolean", icon: "Tt"                    },
  fontSubscript:          { label: "Subscript",    kind: "boolean", icon: "subscript"             },
  fontSuperscript:        { label: "Superscript",  kind: "boolean", icon: "superscript"           },
  fontUnderline:          { label: "Underline",    kind: "boolean", icon: "format_underlined"     },
  fontStrikethrough:      { label: "Strikethrough",kind: "boolean", icon: "format_strikethrough"  },
  // color
  fontFillColor:          { label: "Fill color",         kind: "color_rgba" },
  fontStrokeColor:        { label: "Stroke color",       kind: "color_rgba" },
  fontStrokeWidth:        { label: "Stroke width",       kind: "number"     },
  fontUseFillColor:       { label: "Use fill",           kind: "boolean"    },
  fontUseStrokeColor:     { label: "Use stroke",         kind: "boolean"    },
  fontStrokeOverFill:     { label: "Stroke over fill",   kind: "boolean"    }
};

/**
 * Pattern-match a JSON envelope KEY name to UI hints when the key isn't in
 * _JSON_BLOB_LABELS. Lets us surface dropdowns + icon buttons for AEJuice,
 * Premiere Composer, and other community MOGRTs that use key variants like
 * `fontFamilyName`, `fontWeight`, etc. instead of the canonical Adobe names.
 */
function _inferFontMetaFromKey(key) {
  if (!key) return null;
  var k = String(key).toLowerCase();
  // Font pickers — order matters, more specific first
  if (/postscript|psname/.test(k))                return { subKind: "fontPostScript", label: "Font (PostScript)" };
  if (/stylename|fontstyle$|fontweight|^style$|^weight$/.test(k)) return { subKind: "fontStyle",      label: "Style" };
  if (/font(name|family)|^font$|typeface|^typo$/.test(k)) return { subKind: "fontPostScript", label: "Font" };
  // Last-resort: any string-shaped key containing "font" that we haven't
  // already classified (and isn't a known non-picker font sub-property like
  // fontSize / fontColor / fontStroke). Catches templates that name their
  // font property "myFontKey", "sourceFont", "textFont", etc.
  if (/font/.test(k) && !/size|color|fill|stroke|kern|track|lead|baseline|scale|skew|justif|align|caps|bold|italic|under|strike|sub|super|width/.test(k)) {
    return { subKind: "fontPostScript", label: "Font" };
  }
  // Boolean format flags
  if (/fauxbold|^bold$/.test(k))                  return { icon: "format_bold",          label: "Bold" };
  if (/fauxitalic|^italic$/.test(k))              return { icon: "format_italic",        label: "Italic" };
  if (/^underline/.test(k))                       return { icon: "format_underlined",    label: "Underline" };
  if (/strike/.test(k))                           return { icon: "format_strikethrough", label: "Strikethrough" };
  if (/^subscript/.test(k))                       return { icon: "subscript",            label: "Subscript" };
  if (/^superscript/.test(k))                     return { icon: "superscript",          label: "Superscript" };
  if (/allcaps|uppercase/.test(k))                return { icon: "TT",                   label: "All Caps" };
  if (/smallcaps/.test(k))                        return { icon: "Tt",                   label: "Small Caps" };
  return null;
}

/**
 * Hints for TOP-LEVEL MGT properties (not nested in textEditValue JSON).
 *
 * Adobe's Simple Web Caption (the default __blank__ MOGRT) and many other
 * Premiere-native caption templates expose font controls as their own
 * top-level properties with displayNames like "Font", "Faux Bold", etc.
 *
 * Each rule has a `match` regex applied to the property's displayName, plus
 * the same {kind, subKind, icon, iconStyle} hints used by _JSON_BLOB_LABELS.
 * The first matching rule wins, so order matters — put more specific
 * patterns before more general ones.
 *
 * If a rule sets `kind`, it OVERRIDES the kind inferred from the raw value
 * (so a string "true" property named "Faux Bold" gets re-classified as boolean).
 */
var _TOP_LEVEL_DISPLAYNAME_HINTS = [
  // ── AEJuice template-author convention ─────────────────────────────────
  // "FS" = Faux Style, "EditValue" = the editable surface value.
  // Order: most specific patterns first so they win over the generic ones.
  // Every rule sets a friendly `label` so the panel never shows the raw
  // technical displayName (fontFSBoldValue / fontEditValue / etc.).
  { match: /^font\s*fs\s*bold(\s*value)?$/i,            kind: "boolean", icon: "format_bold",          label: "Bold"          },
  { match: /^font\s*fs\s*italic(\s*value)?$/i,          kind: "boolean", icon: "format_italic",        label: "Italic"        },
  { match: /^font\s*fs\s*underline(\s*value)?$/i,       kind: "boolean", icon: "format_underlined",    label: "Underline"     },
  { match: /^font\s*fs\s*strike(through)?(\s*value)?$/i,kind: "boolean", icon: "format_strikethrough", label: "Strikethrough" },
  { match: /^font\s*fs\s*all\s*caps(\s*value)?$/i,      kind: "boolean", icon: "TT",                   label: "All Caps"      },
  { match: /^font\s*fs\s*small\s*caps(\s*value)?$/i,    kind: "boolean", icon: "Tt",                   label: "Small Caps"    },
  { match: /^font\s*fs\s*subscript(\s*value)?$/i,       kind: "boolean", icon: "subscript",            label: "Subscript"     },
  { match: /^font\s*fs\s*superscript(\s*value)?$/i,     kind: "boolean", icon: "superscript",          label: "Superscript"   },
  // Font family picker — AEJuice stores the full PostScript name here
  // ("Montserrat-Black", "Inter-Regular", etc.) so we show the PostScript
  // dropdown which groups by family with style names underneath.
  { match: /^font\s*edit\s*value$/i,                    kind: "string",  subKind: "fontPostScript", label: "Font" },
  { match: /^font\s*style\s*edit\s*value$/i,            kind: "string",  subKind: "fontStyle",      label: "Style" },
  // Font size — already number-typed but make sure it's tagged number
  { match: /^font\s*size\s*edit\s*value$/i,             kind: "number", label: "Font size" },

  // ── Canonical Adobe property names ─────────────────────────────────────
  // Font family / style / postscript pickers
  { match: /^font\s*style/i,                       kind: "string",  subKind: "fontStyle",      label: "Style" },
  { match: /^font\s*(post\s*script|ps)\s*name/i,   kind: "string",  subKind: "fontPostScript", label: "Font" },
  { match: /^font\s*(name|family)?$/i,             kind: "string",  subKind: "fontPostScript", label: "Font" },
  // Common third-party variants
  { match: /^typeface$|^source\s*font$|^text\s*font$|^my\s*font$/i, kind: "string", subKind: "fontPostScript", label: "Font" },
  { match: /^font\s*weight$|^weight$/i,            kind: "string",  subKind: "fontStyle",      label: "Style" },

  // Numeric typographic controls
  { match: /^font\s*size$/i,                       kind: "number" },
  { match: /^(tracking|font\s*tracking)$/i,        kind: "number" },
  { match: /^(kerning|font\s*kerning)$/i,          kind: "number" },
  { match: /^(leading|font\s*leading|line\s*height)$/i, kind: "number" },
  { match: /^baseline(\s*shift)?$/i,               kind: "number" },
  { match: /^(horiz(?:ontal)?\s*scale)$/i,         kind: "number" },
  { match: /^(vert(?:ical)?\s*scale)$/i,           kind: "number" },
  { match: /^skew$/i,                              kind: "number" },
  { match: /^stroke\s*width$/i,                    kind: "number" },

  // Boolean format toggles → icon buttons
  { match: /(faux\s*bold|^bold$)/i,                kind: "boolean", icon: "format_bold"            },
  { match: /(faux\s*italic|^italic$)/i,            kind: "boolean", icon: "format_italic"          },
  { match: /^underline/i,                          kind: "boolean", icon: "format_underlined"      },
  { match: /strikethrough|strike-?through/i,       kind: "boolean", icon: "format_strikethrough"   },
  { match: /^subscript/i,                          kind: "boolean", icon: "subscript"              },
  { match: /^superscript/i,                        kind: "boolean", icon: "superscript"            },
  { match: /(all\s*caps|^uppercase$)/i,            kind: "boolean", icon: "TT", label: "All Caps"   },
  { match: /(small\s*caps)/i,                      kind: "boolean", icon: "Tt", label: "Small Caps" },

  // Color
  { match: /^(fill\s*color|font\s*fill)/i,         kind: "color_rgba", channels: 4 },
  { match: /^(stroke\s*color|font\s*stroke)/i,     kind: "color_rgba", channels: 4 },

  // Alignment / justification
  { match: /^(alignment|justification|font\s*justification)$/i, kind: "number" },

  // ── LAST-RESORT font catch-all ─────────────────────────────────────────
  // Any displayName containing "font" or "typeface" that wasn't caught by
  // a more specific rule above gets a font-family picker. Excludes
  // properties whose name strongly implies a different control type
  // (color, size, kerning, stroke width, etc.) so we don't mis-tag them.
  { match: /(font|typeface)(?!.*(color|fill|stroke|size|kern|track|lead|baseline|scale|skew|justif|align|caps|bold|italic|under|strike|sub|super|width))/i,
    kind: "string", subKind: "fontPostScript", label: "Font" }
];

function _lookupDisplayNameHint(dn) {
  if (!dn) return null;
  for (var i = 0; i < _TOP_LEVEL_DISPLAYNAME_HINTS.length; i++) {
    var rule = _TOP_LEVEL_DISPLAYNAME_HINTS[i];
    if (rule.match.test(dn)) return rule;
  }
  return null;
}

/**
 * Returns every editable sub-property present in a textEditValue JSON envelope.
 *
 * Unlike the old whitelist approach, we now walk EVERY key and emit anything
 * that has a known editable shape (number, boolean, string, per-character
 * array<number>, per-character array<array<number>>). Structural keys like
 * textEditValue and runLength arrays are filtered out via the blacklist.
 *
 * Each entry returns:
 *   { key, label, value, kind }
 * where kind ∈ "number" | "boolean" | "string" | "color_rgba".
 */
function _enumerateJsonBlobScalars(parsed) {
  var out = [];
  if (!parsed || typeof parsed !== "object") return out;

  // Keys we deliberately HIDE — either structural (don't touch), the text
  // itself (edited via the Text override field), or PP-internal capability
  // flags (capPropFontEdit / capPropFontSizeEdit / capPropFontFauxStyleEdit
  // etc.) that gate Premiere's own Essential Graphics sidebar — not creative
  // controls, and Composer also doesn't surface them.
  var blacklist = {
    textEditValue: 1,
    fontTextRunLength: 1,
    fontRunLength: 1,
    runs: 1, runLengths: 1, spans: 1, layout: 1,
    text: 1, value: 1,
    paragraph: 1, paragraphs: 1
  };

  for (var key in parsed) {
    if (!parsed.hasOwnProperty(key)) continue;
    if (blacklist[key]) continue;
    // Hide all capProp...Edit capability flags (template-author plumbing)
    if (/^capProp.*Edit$/.test(key)) continue;
    var v = parsed[key];
    if (v === null || v === undefined) continue;

    var meta = _JSON_BLOB_LABELS[key];
    var label = meta ? meta.label : key;
    var entry = null;

    if (typeof v === "boolean") {
      entry = { key: key, label: label, value: v, kind: "boolean" };
    } else if (typeof v === "number") {
      entry = { key: key, label: label, value: v, kind: "number" };
    } else if (typeof v === "string") {
      // Skip empties and absurdly long strings (likely encoded payloads)
      if (v.length === 0 || v.length > 240) continue;
      entry = { key: key, label: label, value: v, kind: "string" };
    } else if (v.length !== undefined && v.length > 0) {
      // array<number>  → broadcast scalar
      if (typeof v[0] === "number") {
        entry = { key: key, label: label, value: v[0], kind: "number" };
      }
      // array<string>  → per-character font name / style name / similar.
      // Take v[0] as the representative value (every character is usually
      // the same style); the writer broadcasts the new value to every cell.
      else if (typeof v[0] === "string") {
        var s0 = v[0];
        if (s0.length > 0 && s0.length <= 240) {
          entry = { key: key, label: label, value: s0, kind: "string", perChar: true };
        }
      }
      // array<boolean>  → per-character faux-bold / faux-italic / underline /
      // strikethrough flags. Same broadcast pattern as array<string>.
      else if (typeof v[0] === "boolean") {
        entry = { key: key, label: label, value: v[0], kind: "boolean", perChar: true };
      }
      // array<array<number>>  → per-character vector (typically RGBA color)
      else if (v[0] && v[0].length !== undefined && typeof v[0][0] === "number") {
        var ch = v[0].length;
        if (ch === 3 || ch === 4) {
          entry = {
            key: key, label: label,
            value: v[0].join(","), kind: "color_rgba",
            channels: ch
          };
        }
      }
    }

    if (entry) {
      // Propagate UI hints from the labels table so the panel can pick the
      // right control (dropdowns for fontFamily/Style, icon buttons for
      // bold/italic/caps, etc.).
      if (meta) {
        if (meta.subKind)   entry.subKind   = meta.subKind;
        if (meta.icon)      entry.icon      = meta.icon;
        if (meta.iconStyle) entry.iconStyle = meta.iconStyle;
      } else {
        // No exact name match — pattern-match the key (catches AEJuice +
        // Premiere Composer variants like fontFamilyName, fontWeight, etc.)
        var inferred = _inferFontMetaFromKey(key);
        if (inferred) {
          if (inferred.subKind) entry.subKind = inferred.subKind;
          if (inferred.icon)    entry.icon    = inferred.icon;
          if (inferred.label)   entry.label   = inferred.label;
        }
      }
      out.push(entry);
    }
  }
  return out;
}

function _fontU16(data, offset) {
  if (!data || offset < 0 || offset + 1 >= data.length) return 0;
  return ((data.charCodeAt(offset) & 255) << 8) | (data.charCodeAt(offset + 1) & 255);
}

function _fontU32(data, offset) {
  return (_fontU16(data, offset) * 65536) + _fontU16(data, offset + 2);
}

function _fontTag(data, offset) {
  if (!data || offset < 0 || offset + 3 >= data.length) return "";
  return String.fromCharCode(
    data.charCodeAt(offset) & 255,
    data.charCodeAt(offset + 1) & 255,
    data.charCodeAt(offset + 2) & 255,
    data.charCodeAt(offset + 3) & 255
  );
}

function _fontDecodeName(data, offset, length, platformID) {
  if (!data || length <= 0 || offset < 0 || offset + length > data.length) return "";
  var out = "";
  if (platformID === 0 || platformID === 3) {
    for (var i = 0; i + 1 < length; i += 2) {
      var code = _fontU16(data, offset + i);
      if (code) out += String.fromCharCode(code);
    }
  } else {
    for (var j = 0; j < length; j++) {
      var c = data.charCodeAt(offset + j) & 255;
      if (c) out += String.fromCharCode(c);
    }
  }
  return out.replace(/\u0000/g, "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}

function _fontNameRank(platformID, languageID) {
  if (platformID === 3 && languageID === 0x0409) return 0; // Windows English
  if (platformID === 3) return 1;                           // Windows
  if (platformID === 0) return 2;                           // Unicode
  if (platformID === 1) return 3;                           // Macintosh
  return 4;
}

function _readFontNamesFromFile(fileObj) {
  var prevEncoding = File.encoding;
  try {
    File.encoding = "BINARY";
    if (!fileObj || !fileObj.exists || !fileObj.open("r")) return null;
    var data = fileObj.read();
    fileObj.close();
    if (!data || data.length < 32) return null;

    var sfntOffset = 0;
    if (_fontTag(data, 0) === "ttcf") {
      // TTC collection: use the first face. Good enough for fallback font lists;
      // app.fonts/$.fonts cover richer collections when available.
      sfntOffset = _fontU32(data, 12);
    }

    var numTables = _fontU16(data, sfntOffset + 4);
    var nameOffset = -1;
    for (var t = 0; t < numTables; t++) {
      var rec = sfntOffset + 12 + (t * 16);
      if (_fontTag(data, rec) === "name") {
        nameOffset = _fontU32(data, rec + 8);
        break;
      }
    }
    if (nameOffset < 0 || nameOffset + 6 >= data.length) return null;

    var count = _fontU16(data, nameOffset + 2);
    var stringOffset = _fontU16(data, nameOffset + 4);
    var best = {};
    for (var n = 0; n < count; n++) {
      var nr = nameOffset + 6 + (n * 12);
      var platformID = _fontU16(data, nr);
      var languageID = _fontU16(data, nr + 4);
      var nameID = _fontU16(data, nr + 6);
      var len = _fontU16(data, nr + 8);
      var off = _fontU16(data, nr + 10);
      var text = _fontDecodeName(data, nameOffset + stringOffset + off, len, platformID);
      if (!text) continue;
      var rank = _fontNameRank(platformID, languageID);
      if (!best[nameID] || rank < best[nameID].rank) {
        best[nameID] = { text: text, rank: rank };
      }
    }

    return {
      family: best[1] ? best[1].text : "",
      style: best[2] ? best[2].text : "",
      fullName: best[4] ? best[4].text : "",
      ps: best[6] ? best[6].text : "",
      typoFamily: best[16] ? best[16].text : "",
      typoStyle: best[17] ? best[17].text : ""
    };
  } catch (e) {
    try { if (fileObj) fileObj.close(); } catch (eClose) {}
    return null;
  } finally {
    try { File.encoding = prevEncoding; } catch (eEnc) {}
  }
}

/**
 * Enumerate installed system fonts via Premiere's font API.
 * Returns { ok, count, families } where families = [{name, styles:[{ps, style}]}]
 * — grouped by family so the panel can show "Montserrat" once with a styles
 * sub-list. Falls back to ok:false when the API isn't exposed in this PP
 * build (the panel will degrade to a free-text input).
 */
function getInstalledFonts() {
  try {
    var byFamily = {};
    var order = [];
    var sourceTried = [];
    var fontDebug = [];
    var total = 0;
    var fontsArr = null;

    // ── Method 1: app.fonts (Premiere's documented font enumeration) ──
    try {
      if (app.fonts) {
        sourceTried.push("app.fonts");
        var lenA = null;
        try { lenA = Number(app.fonts.length); } catch (e) {}
        if (lenA == null || isNaN(lenA)) {
          try { lenA = Number(app.fonts.numItems); } catch (e) {}
        }
        if (lenA && lenA > 0) {
          fontsArr = app.fonts;
          total = lenA;
        }
      }
    } catch (eM1) { sourceTried.push("app.fonts:err:" + String(eM1.message || eM1)); }

    // ── Method 2: app.project.activeSequence.getFonts() if available ──
    if (!fontsArr) {
      try {
        var fontSeq = _getActiveSequenceSafe();
        if (fontSeq && typeof fontSeq.getFonts === "function") {
          sourceTried.push("seq.getFonts");
          var sf = fontSeq.getFonts();
          if (sf && (sf.length || sf.numItems)) {
            fontsArr = sf;
            total = Number(sf.length || sf.numItems) || 0;
          }
        }
      } catch (eM2) { sourceTried.push("seq.getFonts:err:" + String(eM2.message || eM2)); }
    }

    // ── Method 3: $.fonts (ExtendScript native font enumeration) ──
    if (!fontsArr) {
      try {
        if ($.fonts) {
          sourceTried.push("$.fonts");
          var lenC = Number($.fonts.length) || 0;
          if (lenC > 0) {
            fontsArr = $.fonts;
            total = lenC;
          }
        }
      } catch (eM3) { sourceTried.push("$.fonts:err:" + String(eM3.message || eM3)); }
    }

    // ── Method 4: scan Windows Fonts folders for .ttf/.otf/.ttc files ──
    // Used when Premiere's font APIs return nothing (common on newer PP builds
    // where app.fonts is dropped). Reads filenames directly — the filename
    // (without extension) is usually the exact PostScript name, which is
    // what AEJuice and similar MOGRTs store.
    if (!fontsArr || total === 0) {
      sourceTried.push("folder-scan");
      var fontDirs = [
        "C:/Windows/Fonts",
        ($.getenv("LOCALAPPDATA") || "") + "/Microsoft/Windows/Fonts"  // per-user fonts (Win10+)
      ];

      var allFiles = [];
      for (var d = 0; d < fontDirs.length; d++) {
        try {
          var folder = new Folder(fontDirs[d]);
          if (!folder.exists) continue;
          var ttf = folder.getFiles("*.ttf") || [];
          var otf = folder.getFiles("*.otf") || [];
          var ttc = folder.getFiles("*.ttc") || [];
          for (var x = 0; x < ttf.length; x++) if (ttf[x] instanceof File) allFiles.push(ttf[x]);
          for (var y = 0; y < otf.length; y++) if (otf[y] instanceof File) allFiles.push(otf[y]);
          for (var z = 0; z < ttc.length; z++) if (ttc[z] instanceof File) allFiles.push(ttc[z]);
        } catch (eFolder) { sourceTried.push("folder-err:" + String(eFolder.message || eFolder)); }
      }

      if (allFiles.length > 0) {
        // PERF: do NOT call _readFontNamesFromFile() on every font in the
        // folder. Reading + parsing 700+ font binaries synchronously through
        // the CEP bridge takes 30+ seconds and starves other ExtendScript
        // calls (notably getSequenceInfo() during panel load → "No active
        // sequence" timeout). We use filename heuristics only, which gives
        // correct family/style names for ~99 % of well-named system fonts.
        // The binary parse is reserved for the on-demand font-picker click
        // path when a specific font needs disambiguation.
        for (var j = 0; j < allFiles.length; j++) {
          var fontFile = allFiles[j];
          var fileName = String(fontFile.name || fontFile);
          // URL-decode (some fonts have spaces encoded as %20)
          try { fileName = decodeURIComponent(fileName); } catch (e) {}
          var base = fileName.replace(/\.(ttf|otf|ttc)$/i, "");
          var embedded = null; // skip binary parse on bulk enumeration

          var familyName, styleName;
          var dashIdx = base.indexOf("-");
          if (dashIdx > 0) {
            familyName = base.substring(0, dashIdx);
            styleName  = base.substring(dashIdx + 1);
            // De-CamelCase style: BoldItalic → Bold Italic
            styleName = styleName.replace(/([a-z])([A-Z])/g, "$1 $2");
          } else {
            // Try trailing style keyword (no dash separator)
            var sm = base.match(/(Bold|Italic|Light|Medium|Black|Thin|Regular|SemiBold|ExtraBold|ExtraLight|Heavy)$/);
            if (sm) {
              familyName = base.substring(0, base.length - sm[0].length).replace(/[-\s]+$/, "");
              styleName  = sm[0];
            } else {
              familyName = base;
              styleName  = "Regular";
            }
          }

          var psName = embedded && embedded.ps ? embedded.ps : base;
          if (embedded && (embedded.typoFamily || embedded.family)) familyName = embedded.typoFamily || embedded.family;
          if (embedded && (embedded.typoStyle || embedded.style)) styleName = embedded.typoStyle || embedded.style;

          // De-CamelCase filename-derived families only. Embedded names are already display-ready.
          var displayFamily = embedded && (embedded.typoFamily || embedded.family)
            ? String(familyName).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "")
            : familyName.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim();
          if (!displayFamily) continue;
          if (/american/i.test(fileName) || /american/i.test(displayFamily) || /american/i.test(psName)) {
            fontDebug.push({
              file: fileName,
              family: displayFamily,
              style: styleName || "Regular",
              ps: psName,
              source: embedded && embedded.ps ? "embedded-name-table" : "filename-fallback"
            });
          }

          if (!byFamily[displayFamily]) {
            byFamily[displayFamily] = { name: displayFamily, styles: [] };
            order.push(displayFamily);
          }
          byFamily[displayFamily].styles.push({ ps: psName, style: styleName || "Regular" });
        }

        // Dedupe styles per family + sort families A→Z
        var foldersFamilies = [];
        for (var ki = 0; ki < order.length; ki++) {
          var famObj = byFamily[order[ki]];
          var seenPs = {};
          var uniq = [];
          for (var sIdx = 0; sIdx < famObj.styles.length; sIdx++) {
            var ps0 = famObj.styles[sIdx].ps;
            if (!seenPs[ps0]) { seenPs[ps0] = true; uniq.push(famObj.styles[sIdx]); }
          }
          famObj.styles = uniq;
          foldersFamilies.push(famObj);
        }
        foldersFamilies.sort(function (a, b) {
          var an = a.name.toLowerCase(), bn = b.name.toLowerCase();
          return an < bn ? -1 : an > bn ? 1 : 0;
        });

        return JSON.stringify({
          ok: true,
          count: foldersFamilies.length,
          families: foldersFamilies,
          source: sourceTried.join(", "),
          totalFiles: allFiles.length,
          fontDebug: fontDebug
        });
      }

      // Final fallback — hardcoded common font list (last resort)
      var common = [
        "Arial","Calibri","Cambria","Candara","Comic Sans MS","Consolas",
        "Courier New","Georgia","Helvetica","Impact","Inter","Lato",
        "Montserrat","Open Sans","Poppins","Roboto","Segoe UI","Tahoma",
        "Times New Roman","Trebuchet MS","Verdana"
      ];
      var styles = ["Regular","Bold","Italic","Black","Light","Medium","SemiBold"];
      var fams = [];
      for (var ci = 0; ci < common.length; ci++) {
        var st = [];
        for (var sj = 0; sj < styles.length; sj++) {
          st.push({ ps: common[ci] + "-" + styles[sj], style: styles[sj] });
        }
        fams.push({ name: common[ci], styles: st });
      }
      return JSON.stringify({
        ok: true,
        count: fams.length,
        families: fams,
        fallback: true,
        triedSources: sourceTried.join(", ")
      });
    }

    // Walk the enumerable font collection
    for (var i = 0; i < total; i++) {
      try {
        var f = fontsArr[i];
        if (!f) continue;
        var family = "";
        var style  = "";
        var ps     = "";
        try { family = String(f.fontFamilyName || f.familyName || ""); } catch (e1) {}
        try { style  = String(f.fontStyleName  || f.styleName  || ""); } catch (e2) {}
        try { ps     = String(f.postScriptName || f.fontName    || ""); } catch (e3) {}
        if (!family && ps) family = ps;             // fallback for older builds
        if (!family) continue;
        if (/american/i.test(family) || /american/i.test(ps)) {
          fontDebug.push({
            family: family,
            style: style || "Regular",
            ps: ps || family,
            source: "font-api"
          });
        }
        if (!byFamily[family]) {
          byFamily[family] = { name: family, styles: [] };
          order.push(family);
        }
        byFamily[family].styles.push({ ps: ps || family, style: style || "Regular" });
      } catch (eLoop) {}
    }
    var families = [];
    for (var fi = 0; fi < order.length; fi++) families.push(byFamily[order[fi]]);
    families.sort(function (a, b) {
      var an = a.name.toLowerCase(), bn = b.name.toLowerCase();
      return an < bn ? -1 : an > bn ? 1 : 0;
    });
    return JSON.stringify({
      ok: true,
      count: families.length,
      families: families,
      source: sourceTried.join(", "),
      fontDebug: fontDebug
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * Read every MGT template property from the first selected MOGRT clip.
 * Returns a JSON payload the panel uses to build the dynamic editor UI.
 *
 * Multi-clip note: v1 returns FIRST-clip values. The panel sends writes to
 * all selected clips via setMgtPropertyOnSelectedByDn, so "varies" detection
 * is best-effort by re-reading after a write. Future v2 can return per-DN
 * shared/varies status here.
 *
 * @returns {string} JSON
 *   { ok, clipCount, properties: [
 *       { dn, kind, raw, editable, label, idx }
 *   ] }
 */
function getMgtPropertiesForSelected() {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    // Collect selected MOGRT clips
    var selectedInfo = _collectSelectedMogrtClips(seq, { verifyMogrt: true, includeText: false, limit: 1 });
    var selected = selectedInfo.clips;
    /*
    if (seq.videoTracks && seq.videoTracks.numTracks) {
      for (var t = 0; t < seq.videoTracks.numTracks; t++) {
        var track = seq.videoTracks[t];
        if (!track || !track.clips) continue;
        for (var c = 0; c < track.clips.numItems; c++) {
          var clip = track.clips[c];
          if (!clip) continue;
          var isSel = false;
          try { isSel = clip.isSelected && clip.isSelected(); } catch (e) {}
          if (!isSel) continue;
          var isMgt = false;
          try {
            if (typeof clip.getMGTComponent === "function" && clip.getMGTComponent()) isMgt = true;
          } catch (e) {}
          if (isMgt) selected.push(clip);
        }
      }
    }
    */
    if (selected.length === 0) {
      return JSON.stringify({
        ok: false,
        error: "No Motion Caption clips selected.",
        clipCount: 0,
        diag: selectedInfo.diagLabel,
        selectionDebug: selectedInfo.diag
      });
    }

    var firstClip = selected[0];
    var mgt = null;
    try { mgt = firstClip.getMGTComponent(); } catch (e) {}
    if (!mgt || !mgt.properties) {
      return JSON.stringify({ ok: false, error: "Selected clip has no MGT component." });
    }

    var properties = [];
    var seenDn = {};
    var pn = 0;
    try { pn = Number(mgt.properties.numItems) || 0; } catch (e) {}
    for (var i = 0; i < pn; i++) {
      try {
        var prop = mgt.properties[i];
        if (!prop) continue;
        var dn = "";
        try { dn = String(prop.displayName || ""); } catch (e) {}
        if (!dn || seenDn[dn]) continue; // skip blanks and dups
        seenDn[dn] = true;
        var raw = null;
        try { raw = prop.getValue(); } catch (e) {}
        var rawStr = (raw == null) ? "" : String(raw);
        var kind = _inferEditKind(rawStr, dn);
        var entry = {
          dn: dn,
          kind: kind,
          raw: rawStr.substring(0, 200),
          idx: i,
          // Text rows are READ-ONLY in this editor: the user wants text
          // editing to stay in the dedicated "Text override" textarea above.
          // We still surface them so people see the property exists, plus
          // we emit child rows below for editable scalars inside the JSON
          // envelope (font size, stroke width, etc.).
          editable: (kind !== "uuid_ref" && kind !== "unknown" && kind !== "text"),
          label: dn
        };
        if (kind === "text") {
          var parsedBlob = null;
          try { parsedBlob = JSON.parse(rawStr); } catch (eParse) {}
          entry.value = (parsedBlob && parsedBlob.textEditValue !== undefined)
            ? String(parsedBlob.textEditValue) : "";

          // Emit one child row per editable scalar present in the JSON blob.
          // These get their own dn-shaped key ("<parent> · Font size") so
          // they can be sorted/grouped independently and round-tripped by
          // setMgtPropertyOnSelectedByDn using parentDn + subKey. The kind
          // (number/boolean/string/color_rgba) comes from the enumerator so
          // the panel renders the right control per row.
          var scalars = _enumerateJsonBlobScalars(parsedBlob);
          for (var sk = 0; sk < scalars.length; sk++) {
            var childEntry = {
              dn: dn + " · " + scalars[sk].label,   // " · " separator
              parentDn: dn,
              subKey: scalars[sk].key,
              kind: scalars[sk].kind,
              raw: String(scalars[sk].value),
              idx: i + (sk + 1) / 100,                    // keep near parent for default order
              editable: true,
              label: scalars[sk].label,
              value: scalars[sk].value
            };
            if (scalars[sk].channels)  childEntry.channels  = scalars[sk].channels;
            if (scalars[sk].subKind)   childEntry.subKind   = scalars[sk].subKind;
            if (scalars[sk].icon)      childEntry.icon      = scalars[sk].icon;
            if (scalars[sk].iconStyle) childEntry.iconStyle = scalars[sk].iconStyle;
            properties.push(childEntry);
          }
        } else if (kind === "boolean") {
          entry.value = (rawStr === "true");
        } else if (kind === "number") {
          entry.value = parseFloat(rawStr);
        } else if (kind === "position") {
          var pair = rawStr.split(",");
          entry.value = {
            x: parseFloat(pair[0]) || 0,
            y: parseFloat(pair[1]) || 0
          };
        } else if (kind === "color") {
          entry.value = rawStr; // keep as integer string; UI shows preview
        }

        // ── Top-level displayName → UI hints ─────────────────────────────
        // Adobe Simple Web Caption (and similar Premiere-native templates)
        // expose font/format properties as TOP-LEVEL MGT properties rather
        // than nested inside textEditValue JSON. We pattern-match on the
        // displayName and graft on subKind/icon/kind hints so the panel
        // renders the same font dropdown + bold/italic icon buttons that
        // it would for AEJuice Motion Caption JSON envelope rows.
        var hint = _lookupDisplayNameHint(dn);
        if (hint) {
          if (hint.kind && hint.kind !== entry.kind) {
            // Re-classify: the inferred kind from raw value was wrong
            // (e.g. boolean stored as "true"/"false" string). Recompute value.
            entry.kind = hint.kind;
            if (hint.kind === "boolean")      entry.value = (rawStr === "true" || rawStr === "1" || rawStr === "yes");
            else if (hint.kind === "number")  entry.value = parseFloat(rawStr) || 0;
            else if (hint.kind === "string")  entry.value = rawStr;
            else if (hint.kind === "color_rgba") entry.value = rawStr;
            entry.editable = true;
          }
          if (hint.subKind)   entry.subKind   = hint.subKind;
          if (hint.icon)      entry.icon      = hint.icon;
          if (hint.iconStyle) entry.iconStyle = hint.iconStyle;
          if (hint.channels)  entry.channels  = hint.channels;
          // Replace raw technical displayName ("fontFSBoldValue") with the
          // friendly label ("Bold") so the panel doesn't expose template
          // author's internal naming.
          if (hint.label)     entry.label     = hint.label;
        }

        properties.push(entry);
      } catch (e) {}
    }

    return JSON.stringify({
      ok: true,
      clipCount: selected.length,
      properties: properties,
      diag: selectedInfo.diagLabel,
      selectionDebug: selectedInfo.diag
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * RAW diagnostic dump of the first selected MOGRT clip — no filtering,
 * no JSON parsing, no displayName de-dup. Returns EVERY property on
 * getMGTComponent() AND on every entry in clip.components, with raw
 * values (truncated to 400 chars). This is the data we need to extend
 * font-property pattern coverage for templates that don't expose
 * canonical names.
 *
 * Usage: select a clip → click the "Dump raw properties" button.
 */
function dumpRawSelectedMgt() {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    // Find first selected clip (any track, MGT or not)
    var firstSel = null;
    try {
      var selArr = seq.getSelection ? seq.getSelection() : null;
      if (selArr && selArr.length) firstSel = selArr[0];
    } catch (eSel) {}
    if (!firstSel && seq.videoTracks && seq.videoTracks.numTracks) {
      for (var t = 0; t < seq.videoTracks.numTracks && !firstSel; t++) {
        var track = seq.videoTracks[t];
        if (!track || !track.clips) continue;
        for (var c = 0; c < track.clips.numItems; c++) {
          var cl = track.clips[c];
          try { if (cl && cl.isSelected && cl.isSelected()) { firstSel = cl; break; } } catch (e) {}
        }
      }
    }
    if (!firstSel) return JSON.stringify({ ok: false, error: "No clip selected." });

    function dumpEveryProp(propList) {
      var out = [];
      if (!propList) return out;
      var n = 0;
      try { n = Number(propList.numItems) || 0; } catch (e) {}
      for (var i = 0; i < n; i++) {
        var entry = { i: i, dn: "", name: "", type: "", value: "" };
        try {
          var p = propList[i];
          if (!p) { out.push(entry); continue; }
          try { entry.dn   = String(p.displayName || ""); }    catch (e) {}
          try { entry.name = String(p.name || "");        }    catch (e) {}
          try { entry.type = String(p.propertyType || ""); }   catch (e) {}
          try {
            if (typeof p.getValue === "function") {
              var v = p.getValue();
              if (v != null) entry.value = String(v).substring(0, 400);
            }
          } catch (e) {}
        } catch (eP) {}
        out.push(entry);
      }
      return out;
    }

    var clipName = ""; try { clipName = String(firstSel.name || ""); } catch (e) {}
    var components = [];

    // MGT-specific component (the template controls live here)
    try {
      if (typeof firstSel.getMGTComponent === "function") {
        var mgt = firstSel.getMGTComponent();
        if (mgt) {
          var mdn = ""; try { mdn = String(mgt.displayName || ""); } catch (e) {}
          components.push({
            source: "getMGTComponent",
            displayName: mdn,
            propCount: dumpEveryProp(mgt.properties).length,
            props: dumpEveryProp(mgt.properties)
          });
        }
      }
    } catch (e) {}

    // Every other component on the clip (Motion, Opacity, fx, etc.)
    try {
      var comps = firstSel.components;
      if (comps) {
        var ccount = 0;
        try { ccount = Number(comps.numItems) || 0; } catch (e) {}
        for (var k = 0; k < ccount; k++) {
          try {
            var comp = comps[k];
            if (!comp) continue;
            var cdn = ""; try { cdn = String(comp.displayName || ""); } catch (e) {}
            components.push({
              source: "components[" + k + "]",
              displayName: cdn,
              propCount: dumpEveryProp(comp.properties).length,
              props: dumpEveryProp(comp.properties)
            });
          } catch (e) {}
        }
      }
    } catch (e) {}

    return JSON.stringify({
      ok: true,
      clipName: clipName,
      components: components
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

function _debugShortValue(v) {
  var s = "";
  try {
    if (typeof v === "string") s = v;
    else s = JSON.stringify(v);
  } catch (e) {
    try { s = String(v); } catch (e2) { s = ""; }
  }
  if (s && s.length > 500) s = s.substring(0, 500) + "...";
  return s;
}

/**
 * Write a single MGT control by displayName across every selected MOGRT clip.
 *
 * @param {string} encodedPayload  URL-encoded JSON:
 *   { dn: "<displayName>", kind: "text|boolean|number|color|position",
 *     value: <new value> }
 *   For text:      value is the raw new text string
 *   For boolean:   value is true|false
 *   For number:    value is a number
 *   For color:     value is the integer-string the MGT expects
 *   For position:  value is { x: <num>, y: <num> }
 *
 * @returns {string} JSON { ok, applied, total }
 */
function setMgtPropertyOnSelectedByDn(encodedPayload) {
  try {
    if (!app.project) return JSON.stringify({ ok: false, error: "No project." });
    var seq = _getActiveSequenceSafe();
    if (!seq) return JSON.stringify({ ok: false, error: "No active sequence." });

    var payload = null;
    try { payload = JSON.parse(decodeURIComponent(encodedPayload)); } catch (e) {}
    if (!payload || !payload.dn) {
      return JSON.stringify({ ok: false, error: "Invalid payload." });
    }
    var dn = String(payload.dn);
    var kind = String(payload.kind || "");
    var newVal = payload.value;
    // For child rows extracted from a text-property JSON envelope, the panel
    // sends parentDn (the actual MGT control to write into) + subKey (the
    // key inside the envelope to patch, e.g. "fontSize").
    var parentDn = payload.parentDn ? String(payload.parentDn) : "";
    var subKey   = payload.subKey   ? String(payload.subKey)   : "";
    var matchDn  = parentDn || dn;

    // Collect target clips
    var targetInfo = _collectSelectedMogrtClips(seq, { verifyMogrt: true, includeText: false });
    var targets = targetInfo.clips;
    /*
    if (seq.videoTracks && seq.videoTracks.numTracks) {
      for (var t = 0; t < seq.videoTracks.numTracks; t++) {
        var track = seq.videoTracks[t];
        if (!track || !track.clips) continue;
        for (var c = 0; c < track.clips.numItems; c++) {
          var clip = track.clips[c];
          if (!clip) continue;
          var isSel = false;
          try { isSel = clip.isSelected && clip.isSelected(); } catch (e) {}
          if (!isSel) continue;
          var hasMgt = false;
          try {
            if (typeof clip.getMGTComponent === "function" && clip.getMGTComponent()) hasMgt = true;
          } catch (e) {}
          if (hasMgt) targets.push(clip);
        }
      }
    }
    */
    if (targets.length === 0) {
      return JSON.stringify({
        ok: false,
        error: "No selected MOGRT clips.",
        diag: targetInfo.diagLabel,
        selectionDebug: targetInfo.diag
      });
    }

    var applied = 0;
    var debug = [];
    for (var ti = 0; ti < targets.length; ti++) {
      try {
        var mgt = targets[ti].getMGTComponent();
        if (!mgt || !mgt.properties) continue;
        var n = 0;
        try { n = Number(mgt.properties.numItems) || 0; } catch (e) {}
        for (var pi = 0; pi < n; pi++) {
          try {
            var prop = mgt.properties[pi];
            if (!prop) continue;
            var pdn = "";
            try { pdn = String(prop.displayName || ""); } catch (e) {}
            if (pdn !== matchDn) continue;

            var success = false;
            var beforeRaw = null;
            var afterRaw = null;
            try { beforeRaw = prop.getValue(); } catch (eBefore) {}

            // ── Sub-key writes (font size etc. patched into a text JSON blob) ──
            if (subKey) {
              try {
                var curRaw = null;
                try { curRaw = prop.getValue(); } catch (eGet) {}
                var parsed = null;
                try { parsed = JSON.parse(String(curRaw)); } catch (eParse) {}
                // Pass newVal AS-IS — _writeJsonBlobScalar inspects the
                // existing shape and coerces appropriately (string, boolean,
                // number, per-character vector for RGBA).
                if (parsed && _writeJsonBlobScalar(parsed, subKey, newVal)) {
                  var newPayload = JSON.stringify(parsed);
                  var sattempts = [
                    function () { prop.setValue(newPayload, true); },
                    function () { $.sleep(50); prop.setValue(newPayload, true); },
                    function () { $.sleep(100); prop.setValue(newPayload, false); }
                  ];
                  for (var si = 0; si < sattempts.length; si++) {
                    try { sattempts[si](); success = true; break; } catch (eSet) {}
                  }
                }
              } catch (eSub) {}
              try { afterRaw = prop.getValue(); } catch (eAfterSub) {}
              debug.push({
                targetIndex: ti,
                propIndex: pi,
                dn: pdn,
                kind: kind,
                parentDn: parentDn,
                subKey: subKey,
                requested: _debugShortValue(newVal),
                before: _debugShortValue(beforeRaw),
                after: _debugShortValue(afterRaw),
                success: success
              });
              if (success) applied++;
              break;
            }

            if (kind === "text") {
              // Reuse the robust text-writing helper: patches textEditValue
              // in the existing JSON envelope and verifies the write.
              var setRes = _setMgtText(targets[ti], String(newVal == null ? "" : newVal),
                                       { seq: seq, autoFitWidth: false });
              success = !!(setRes && setRes.ok);
              break; // _setMgtText walks all props itself; don't re-scan
            } else if (kind === "boolean") {
              var bv = (newVal === true || newVal === "true" || newVal === 1);
              var battempts = [
                function () { prop.setValue(bv, true); },
                function () { prop.setValue(bv ? "true" : "false", true); },
                function () { prop.setValue(bv ? 1 : 0, true); }
              ];
              for (var bi = 0; bi < battempts.length; bi++) {
                try { battempts[bi](); success = true; break; } catch (e) {}
              }
            } else if (kind === "string") {
              var sv = String(newVal == null ? "" : newVal);
              var sattempts2 = [
                function () { prop.setValue(sv, true); },
                function () { prop.setValue(sv); },
                function () { $.sleep(50); prop.setValue(sv, true); }
              ];
              for (var sti = 0; sti < sattempts2.length; sti++) {
                try { sattempts2[sti](); success = true; break; } catch (eStr) {}
              }
            } else if (kind === "number" || kind === "color") {
              var nv = (kind === "color") ? newVal : Number(newVal);
              var nattempts = [
                function () { prop.setValue(nv, true); },
                function () { prop.setValue(nv); },
                function () { prop.setValue(String(nv), true); }
              ];
              for (var ni = 0; ni < nattempts.length; ni++) {
                try { nattempts[ni](); success = true; break; } catch (e) {}
              }
            } else if (kind === "position") {
              var px = (newVal && typeof newVal.x === "number") ? newVal.x : 0;
              var py = (newVal && typeof newVal.y === "number") ? newVal.y : 0;
              var pattempts = [
                function () { prop.setValue([px, py], true); },
                function () { prop.setValue(px + "," + py, true); },
                function () { prop.setValue([px, py]); }
              ];
              for (var pi2 = 0; pi2 < pattempts.length; pi2++) {
                try { pattempts[pi2](); success = true; break; } catch (e) {}
              }
            }

            try { afterRaw = prop.getValue(); } catch (eAfter) {}
            debug.push({
              targetIndex: ti,
              propIndex: pi,
              dn: pdn,
              kind: kind,
              parentDn: parentDn,
              subKey: subKey,
              requested: _debugShortValue(newVal),
              before: _debugShortValue(beforeRaw),
              after: _debugShortValue(afterRaw),
              success: success
            });
            if (success) applied++;
            break;
          } catch (e) {}
        }
      } catch (e) {}
    }

    return JSON.stringify({
      ok: true,
      applied: applied,
      total: targets.length,
      dn: dn,
      kind: kind,
      value: _debugShortValue(newVal),
      debug: debug,
      diag: targetInfo.diagLabel,
      selectionDebug: targetInfo.diag
    });
  } catch (e) {
    return JSON.stringify({ ok: false, error: String(e.message || e) });
  }
}

/**
 * Simple readiness check.
 */
function subtitleStudioPanelReady() {
  return JSON.stringify({ ok: true, version: "2.0.0" });
}
