// build-caption-mogrt.jsx
//
// Builds the Subtitle Studio caption MOGRT in After Effects and exports it
// as a lightweight template. Premiere's lightweight MOGRT runtime evaluates
// text animators, so the exposed style controls live on animators rather than
// Expression Controls or Source Text expressions.

(function () {
  if (!app || !app.project) { alert("No AE project open."); return; }

  app.beginUndoGroup("Build Subtitle Studio Caption MOGRT");

  var STEP = "init";
  function step(name, fn) {
    STEP = name;
    return fn();
  }

  try {
    // 1. Composition
    var COMP_NAME = "SubtitleStudioCaption";
    var W = 1920, H = 1080, FPS = 30, DURATION = 5;

    step("remove prior comp", function () {
      for (var i = app.project.numItems; i >= 1; i--) {
        var it = app.project.item(i);
        if (it && it.name === COMP_NAME && it instanceof CompItem) it.remove();
      }
    });

    var comp = step("create comp", function () {
      return app.project.items.addComp(COMP_NAME, W, H, 1, DURATION, FPS);
    });

    // 2. Text layer
    var tl = step("add text layer", function () {
      var l = comp.layers.addText("Your caption here");
      l.name = "Caption Text";
      return l;
    });

    step("position text layer", function () {
      tl.property("Transform").property("Position").setValue([W / 2, H - 120]);
    });

    step("style text layer", function () {
      var textProp = tl.property("Source Text");
      var td = textProp.value;
      td.fontSize = 72;
      td.font = "Arial-BoldMT";
      td.fillColor = [1, 1, 1];
      td.applyFill = true;
      td.justification = ParagraphJustification.CENTER_JUSTIFY;
      td.tracking = 0;
      textProp.setValue(td);
    });

    // 3. Text animators
    var textProps = tl.property("ADBE Text Properties");
    var animators = textProps.property("ADBE Text Animators");

    function probeAddableAnimatorProperties(group, names) {
      var report = [];
      for (var i = 0; i < names.length; i++) {
        var name = names[i];
        var ok = false;
        var detail = "";
        var probeAnimator = null;

        try {
          probeAnimator = group.addProperty("ADBE Text Animator");
          probeAnimator.name = "Property Probe";
          var probeProps = probeAnimator.property("ADBE Text Animator Properties");

          try {
            if (typeof probeProps.canAddProperty === "function" && !probeProps.canAddProperty(name)) {
              detail = "canAddProperty=false";
            } else {
              var added = probeProps.addProperty(name);
              ok = !!added;
              detail = ok ? "addProperty=ok" : "addProperty returned null";
            }
          } catch (eAdd) {
            detail = eAdd.message || eAdd.toString();
          }
        } catch (eProbe) {
          detail = "probe setup failed: " + (eProbe.message || eProbe.toString());
        }

        try {
          if (probeAnimator && typeof probeAnimator.remove === "function") probeAnimator.remove();
        } catch (eRemove) {}

        report.push({ name: name, ok: ok, detail: detail });
      }
      return report;
    }

    function findResult(report, name) {
      for (var i = 0; i < report.length; i++) {
        if (report[i].name === name) return report[i];
      }
      return null;
    }

    step("preflight Text Animator properties", function () {
      var required = [
        "ADBE Text Fill Color"
      ];

      var knownAnimatorProps = [
        "ADBE Text Anchor Point 3D",
        "ADBE Text Position 3D",
        "ADBE Text Scale 3D",
        "ADBE Text Skew",
        "ADBE Text Skew Axis",
        "ADBE Text Rotation X",
        "ADBE Text Rotation Y",
        "ADBE Text Rotation",
        "ADBE Text Opacity",
        "ADBE Text Fill Opacity",
        "ADBE Text Stroke Opacity",
        "ADBE Text Fill Color",
        "ADBE Text Stroke Color",
        "ADBE Text Fill Hue",
        "ADBE Text Stroke Hue",
        "ADBE Text Fill Saturation",
        "ADBE Text Stroke Saturation",
        "ADBE Text Fill Brightness",
        "ADBE Text Stroke Brightness",
        "ADBE Text Stroke Width",
        "ADBE Text Line Anchor",
        "ADBE Text Track Type",
        "ADBE Text Tracking Amount",
        "ADBE Text Character Replace",
        "ADBE Text Character Offset",
        "ADBE Text Line Spacing",
        "ADBE Text Blur"
      ];

      var possibleBoldItalicNames = [
        "ADBE Text Fake Bold",
        "ADBE Text Fake Italic",
        "ADBE Text Faux Bold",
        "ADBE Text Faux Italic",
        "ADBE Text Bold",
        "ADBE Text Italic",
        "ADBE Text FauxBold",
        "ADBE Text FauxItalic",
        "ADBE Text FakeBold",
        "ADBE Text FakeItalic"
      ];

      var names = [];
      var seen = {};
      function addName(name) {
        if (!seen[name]) {
          seen[name] = true;
          names.push(name);
        }
      }
      for (var r = 0; r < required.length; r++) addName(required[r]);
      for (var k = 0; k < knownAnimatorProps.length; k++) addName(knownAnimatorProps[k]);
      for (var b = 0; b < possibleBoldItalicNames.length; b++) addName(possibleBoldItalicNames[b]);

      var report = probeAddableAnimatorProperties(animators, names);
      var missing = [];
      for (var m = 0; m < required.length; m++) {
        var result = findResult(report, required[m]);
        if (!result || !result.ok) {
          missing.push(required[m] + " (" + (result ? result.detail : "not checked") + ")");
        }
      }

      if (missing.length) {
        var available = [];
        var unavailable = [];
        for (var i = 0; i < report.length; i++) {
          if (report[i].ok) {
            available.push("  OK   " + report[i].name);
          } else {
            unavailable.push("  NO   " + report[i].name + " - " + report[i].detail);
          }
        }

        throw new Error(
          "Required Text Animator properties are not addable in this AE build:\n" +
          missing.join("\n") +
          "\n\nFull Text Animator property probe:\n" +
          available.concat(unavailable).join("\n")
        );
      }
    });

    var animatorGroup = step("add Caption Style animator", function () {
      var a = animators.addProperty("ADBE Text Animator");
      a.name = "Caption Style";
      return a;
    });

    var props = animatorGroup.property("ADBE Text Animator Properties");

    step("add Caption Style properties", function () {
      props.addProperty("ADBE Text Fill Color").setValue([1, 1, 1, 1]);
    });

    var hl = step("add Highlight animator", function () {
      var a = animators.addProperty("ADBE Text Animator");
      a.name = "Highlight";
      return a;
    });

    step("add Highlight color", function () {
      hl.property("ADBE Text Animator Properties")
        .addProperty("ADBE Text Fill Color")
        .setValue([1, 0.85, 0.2, 1]);
    });

    step("configure Highlight range selector", function () {
      var selector = hl.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
      var advanced = selector.property("ADBE Text Range Advanced");
      advanced.property("ADBE Text Range Type2").setValue(3); // Words
      advanced.property("ADBE Text Range Units").setValue(2); // Index
      selector.property("ADBE Text Index Start").setValue(0);
      selector.property("ADBE Text Index End").setValue(0);
    });

    // 4. Expose to Essential Graphics
    // AE can invalidate child property references after parent group renames,
    // so re-fetch animator properties at expose time.
    function freshAnimatorProp(animatorName, propMatchName) {
      var freshAnimator = animators.property(animatorName);
      if (!freshAnimator) throw new Error("can't refind animator '" + animatorName + "'");
      var freshProps = freshAnimator.property("ADBE Text Animator Properties");
      if (!freshProps) throw new Error("can't refind properties for animator '" + animatorName + "'");
      var prop = freshProps.property(propMatchName);
      if (!prop) throw new Error("can't refind '" + propMatchName + "' on animator '" + animatorName + "'");
      return prop;
    }

    function expose(prop, niceName) {
      // Probe: can this property be exposed?
      try {
        if (typeof prop.canAddToMotionGraphicsTemplate === "function") {
          if (!prop.canAddToMotionGraphicsTemplate(comp)) {
            throw new Error("canAddToMotionGraphicsTemplate returned false for '" + niceName + "'");
          }
        }
      } catch (eProbe) { /* ignore probe failures, try real add */ }

      if (prop.addToMotionGraphicsTemplateAs) {
        return prop.addToMotionGraphicsTemplateAs(comp, niceName);
      }
      if (prop.addToMotionGraphicsTemplate) {
        return prop.addToMotionGraphicsTemplate(comp);
      }
      throw new Error("no addToMotionGraphicsTemplate API on this property");
    }

    step("expose Caption Text to EG", function () {
      expose(tl.property("Source Text"), "Caption Text");
    });
    step("expose Primary Color to EG", function () {
      expose(freshAnimatorProp("Caption Style", "ADBE Text Fill Color"), "Primary Color");
    });
    step("expose Highlight Color to EG", function () {
      expose(freshAnimatorProp("Highlight", "ADBE Text Fill Color"), "Highlight Color");
    });

    // 5. Save project
    var outRoot = step("ensure output folder", function () {
      var f = new Folder("E:/AgentHub/projects/subtitle-studio/mogrt-authoring/output");
      if (!f.exists) f.create();
      return f;
    });

    step("save project file", function () {
      app.project.save(new File(outRoot.fsName + "/SubtitleStudioCaption.aep"));
    });

    // 6. Export MOGRT
    // AE 2023 signature: comp.exportAsMotionGraphicsTemplate(showDialog [, targetFolderPath])
    step("export MOGRT", function () {
      if (typeof comp.exportAsMotionGraphicsTemplate !== "function") {
        throw new Error("comp.exportAsMotionGraphicsTemplate missing in this AE build");
      }
      var prior = new File(outRoot.fsName + "/" + COMP_NAME + ".mogrt");
      if (prior.exists) { try { prior.remove(); } catch (eR) {} }
      comp.exportAsMotionGraphicsTemplate(false, outRoot.fsName);
    });

    app.endUndoGroup();
    alert("Script done. NEXT STEPS: 1) Open the saved .aep in AE. 2) Open Essential Graphics panel. 3) Drag Font Family, Font Size, Faux Bold, and Faux Italic from the Character panel into the EG panel. 4) File -> Export -> Motion Graphics Template to re-export with all controls.");

  } catch (e) {
    app.endUndoGroup();
    alert("Build failed at step: \"" + STEP + "\"\n\nError: " + (e.message || e));
  }
})();
