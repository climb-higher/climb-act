/*
  Climb ACT question bank: one exclusion filter, provenance stamps, and
  full-section assembly. Loaded after data.js, starter-data.js, and flags.js.
  Every practice route should ask CLIMB_BANK.itemAllowed or use the enabled list.
*/
(function (root) {
  "use strict";

  var OFFICIAL_PRACTICE_URL = "https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/free-act-test-prep.html";
  var FULL_TEST_TITLE = "Full-length timing practice (beta)";
  var FIELD_TEST_NOTE = "On the real ACT, about 1 in 6 questions overall are unscored field-test questions you can't spot (English 10 of 50, Math 4 of 45, Reading 9 of 36, Science 6 of 40). We score every question shown, including blanks, and this is not a 1–36 ACT score.";

  var SECTIONS = [
    { id: "english", name: "English", ico: "📝", present: 50, scored: 40, min: 35, units: { passage: true, minUnit: 5 } },
    { id: "math", name: "Math", ico: "🧮", present: 45, scored: 41, min: 50, units: { passage: false } },
    { id: "reading", name: "Reading", ico: "📚", present: 36, scored: 27, min: 40, units: { passage: true, minUnit: 5 } },
    { id: "science", name: "Science", ico: "🔬", present: 40, scored: 34, min: 40, optional: true, units: { passage: true, minUnit: 5 } }
  ];
  var LEGACY_SECTIONS = [
    { id: "english", name: "English", ico: "📝", present: 40, n: 40, min: 35, units: { passage: false } },
    { id: "math", name: "Math", ico: "🧮", present: 41, n: 41, min: 50, units: { passage: false } },
    { id: "reading", name: "Reading", ico: "📚", present: 27, n: 27, min: 40, units: { passage: false } },
    { id: "science", name: "Science", ico: "🔬", present: 34, n: 34, min: 40, optional: true, units: { passage: false } }
  ];

  // Figure descriptions with no question after them. 102620, 102629, and 102631
  // still ask a question after the figure text, so they stay in the bank.
  var TEMPLATE_STORY = /project coordinator/i;

  var NAEP_MISSING = {
    "naep-mat-12-2024-102610": 1,
    "naep-mat-12-2024-102611": 1,
    "naep-mat-12-2024-102630": 1,
    "naep-mat-8-2024-90188": 1
  };

  var MATH_QUOTAS = [
    ["Number & Quantity", 7],
    ["Algebra", 8],
    ["Functions", 8],
    ["Geometry", 7],
    ["Statistics & Probability", 7],
    ["Integrating Essential Skills", 8]
  ];

  var OER_PROV = {
    origin: "cc-by",
    source_title: "Enhanced ACT-Style OER Question Bank v1.0.0",
    author: "Enhanced ACT-Style OER Question Bank contributors",
    source_url: "https://github.com/climb-higher/climb-act",
    license: "CC BY 4.0",
    license_url: "https://creativecommons.org/licenses/by/4.0/",
    retrieved: "2026-12-10",
    use: "original",
    changes: "Project-original practice items shipped with Climb ACT. Not official ACT content.",
    attribution: "Enhanced ACT-Style OER Question Bank contributors, version 1.0.0, licensed CC BY 4.0.",
    item_author: "Enhanced ACT-Style OER Question Bank contributors",
    item_license: "CC BY 4.0",
    item_license_url: "https://creativecommons.org/licenses/by/4.0/",
    created: "2026-12-10",
    review_status: "legacy-bank"
  };
  var NAEP_PROV = {
    origin: "naep",
    source_title: "NAEP released item",
    author: "National Center for Education Statistics",
    source_url: "https://nces.ed.gov/nationsreportcard/",
    license: "Public domain (NAEP released item, unless a stimulus says otherwise)",
    license_url: "https://nces.ed.gov/nationsreportcard/about/copyright.aspx",
    retrieved: "2026-12-10",
    use: "verbatim-excerpt",
    changes: "Released NAEP item kept with its published stimulus. Four math items whose figures are missing are quarantined.",
    attribution: "U.S. Department of Education, Institute of Education Sciences, National Center for Education Statistics, National Assessment of Educational Progress (NAEP).",
    item_author: "National Center for Education Statistics",
    item_license: "Public domain (NAEP released item, unless a stimulus says otherwise)",
    item_license_url: "https://nces.ed.gov/nationsreportcard/about/copyright.aspx",
    created: "2026-12-10",
    review_status: "legacy-bank"
  };

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h.toString(16);
  }
  function badLicense(s) {
    var t = String(s || "").toLowerCase();
    return t.indexOf("by-nc") >= 0 || t.indexOf("by-sa") >= 0 ||
      t.indexOf("noncommercial") >= 0 || t.indexOf("non-commercial") >= 0 ||
      t.indexOf("share-alike") >= 0 || t.indexOf("sharealike") >= 0;
  }
  function rng(seed) {
    var a = (seed || 1) >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleSeed(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function fmtDuration(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (h <= 0) return m + " min";
    return h + " hr " + (m < 10 ? "0" : "") + m + " min";
  }
  function sectionTotals(sections) {
    var n = 0, min = 0;
    (sections || []).forEach(function (s) { n += s.present; min += s.min; });
    return { n: n, min: min, label: fmtDuration(min) };
  }

  function legacyProv(q) {
    if (q && q.src === "naep") return Object.assign({}, NAEP_PROV);
    return Object.assign({}, OER_PROV);
  }
  function enrichProv(q, passage) {
    var base = q.prov ? Object.assign({}, q.prov) : legacyProv(q);
    var p = (passage && passage.prov) || {};
    function pick(a, b) { return a != null && a !== "" ? a : b; }
    q.prov = {
      origin: pick(base.origin, p.origin),
      source_title: pick(base.source_title, p.source_title) || "",
      author: pick(base.author, p.author) || "",
      source_url: base.source_url != null ? base.source_url : (p.source_url != null ? p.source_url : null),
      license: pick(base.license, p.license) || "",
      license_url: pick(base.license_url, p.license_url) || "",
      retrieved: base.retrieved != null ? base.retrieved : (p.retrieved != null ? p.retrieved : null),
      use: pick(base.use, base.passage_use || p.use) || "",
      changes: pick(base.changes, p.changes) || "",
      attribution: pick(base.attribution, p.attribution) || "",
      inspiration: base.inspiration || p.inspiration || "",
      item_author: pick(base.item_author, p.author) || "",
      item_license: pick(base.item_license, pick(base.license, p.license)) || "",
      item_license_url: pick(base.item_license_url, pick(base.license_url, p.license_url)) || "",
      created: pick(base.created, p.created) || "",
      reviewer: base.reviewer || "",
      reviewed: base.reviewed || "",
      review_status: base.review_status || "legacy-bank"
    };
    return q;
  }

  function classify(q, flags) {
    var quarantineOn = !flags || flags.QUARANTINE !== false;
    if (badLicense(q.prov && q.prov.license) || badLicense(q.prov && q.prov.item_license)) return "quarantined";
    if (quarantineOn) {
      if (NAEP_MISSING[q.id]) return "quarantined";
      if (/^(?:read-form|eng-form|sci-form)-/.test(q.id || "")) return "quarantined";
      if (q.sec === "reading" && TEMPLATE_STORY.test(q.passage || "")) return "review-only";
    }
    if (q.status === "held-out") return "held-out";
    if (q.status === "draft" || q.status === "quarantined" || q.status === "review-only" || q.status === "enabled") return q.status;
    return "enabled";
  }

  function unitKey(q) {
    if (q.passageId) return "pid:" + q.passageId;
    var text = (q.passage || "").trim();
    if (text.length >= 800) return "txt:" + hashStr(text);
    return "";
  }

  function prepare(data, starter, flags) {
    data = data || { questions: [], skills: {} };
    starter = starter || { passages: [], items: [] };
    flags = flags || {};
    var passages = {};
    function takePassages(list) {
      (list || []).forEach(function (p) {
        var copy = Object.assign({}, p);
        copy.prov = Object.assign({}, p.prov || {});
        if (!copy.prov.attribution) copy.prov.attribution = "Climb ACT original passage, CC BY 4.0.";
        if (!copy.prov.source_title) copy.prov.source_title = "Original passage";
        if (!copy.prov.changes) copy.prov.changes = "n/a";
        passages[copy.id] = copy;
      });
    }
    takePassages(starter.passages);
    var extra = (!flags || flags.CONTENT_V2 !== false) ? (root.CLIMB_V2 || { passages: [], items: [] }) : { passages: [], items: [] };
    takePassages(extra.passages);
    var questions = (data.questions || []).map(function (q) { return Object.assign({}, q); });
    var seen = {};
    questions.forEach(function (q) { seen[q.id] = 1; });
    function takeItems(list) {
      (list || []).forEach(function (q) {
        if (seen[q.id]) return;
        var copy = Object.assign({}, q);
        if (!copy.status) copy.status = "enabled";
        questions.push(copy);
        seen[copy.id] = 1;
      });
    }
    takeItems(starter.items);
    takeItems(extra.items);
    questions.forEach(function (q) {
      enrichProv(q, q.passageId ? passages[q.passageId] : null);
      q.status = classify(q, flags);
    });
    var byId = {}, bySkill = {}, enabled = [], reviewable = [];
    var counts = { enabled: 0, quarantined: 0, reviewOnly: 0, draft: 0, heldOut: 0, total: questions.length };
    questions.forEach(function (q) {
      byId[q.id] = q;
      if (q.status === "quarantined") counts.quarantined++;
      else if (q.status === "review-only") { counts.reviewOnly++; reviewable.push(q); }
      else if (q.status === "draft") counts.draft++;
      else if (q.status === "held-out") counts.heldOut++;
      else if (q.status === "enabled") {
        counts.enabled++;
        enabled.push(q);
        reviewable.push(q);
        (bySkill[q.skill] = bySkill[q.skill] || []).push(q);
      }
    });
    return {
      questions: questions,
      passages: passages,
      enabled: enabled,
      reviewable: reviewable,
      byId: byId,
      bySkill: bySkill,
      counts: counts
    };
  }

  function itemAllowed(q, route) {
    if (!q) return false;
    var st = q.status || "enabled";
    if (st === "quarantined" || st === "draft") return false;
    if (st === "review-only") return route === "review" || route === "retry";
    if (st === "held-out") return route === "check";
    return st === "enabled";
  }

  function generatorAllowed(name, flags) {
    flags = flags || (root.CLIMB_FLAGS || {});
    if (flags.QUARANTINE !== false && name === "quadratics") return false;
    return true;
  }

  function isCorrect(q, given) {
    if (!q || given == null || given === "") return false;
    if (q.type === "grid") {
      var acc = q.accept || [q.correct];
      return acc.indexOf(String(given).trim()) >= 0;
    }
    return given === q.correct;
  }

  function scoreQueue(ids, answers, find, skills) {
    var correct = 0, byArea = {};
    (ids || []).forEach(function (id) {
      var q = find ? find(id) : null;
      var given = answers && answers[id] ? answers[id].given : null;
      var ok = isCorrect(q, given);
      if (ok) correct++;
      var area = (q && skills && skills[q.skill] && skills[q.skill].dom) || "Other";
      if (!byArea[area]) byArea[area] = { c: 0, n: 0 };
      byArea[area].n++;
      if (ok) byArea[area].c++;
    });
    var presented = (ids || []).length;
    return {
      correct: correct,
      presented: presented,
      total: presented,
      pct: presented ? Math.round(100 * correct / presented) : 0,
      byArea: byArea
    };
  }

  function passageUnits(items, passages, minUnit) {
    var groups = {};
    items.forEach(function (q) {
      var key = unitKey(q);
      if (!key) return;
      (groups[key] = groups[key] || []).push(q);
    });
    var units = [];
    Object.keys(groups).forEach(function (key) {
      var arr = groups[key].slice().sort(function (a, b) {
        return (a.order || 0) - (b.order || 0) || (a.id < b.id ? -1 : 1);
      });
      var orders = arr.map(function (q) { return q.order; });
      var ordered = orders.every(function (o) { return typeof o === "number"; });
      var complete = arr.length >= minUnit && (!ordered || orders.every(function (o, i) { return o === i + 1; }));
      var pid = key.indexOf("pid:") === 0 ? key.slice(4) : "";
      var passage = pid ? passages[pid] : null;
      if (pid && !passage) complete = false;
      units.push({
        id: pid || key,
        key: key,
        items: arr,
        size: arr.length,
        complete: complete,
        formSlot: passage && passage.formSlot != null ? passage.formSlot : 100,
        title: (passage && passage.title) || (arr[0].passage || "").split("\n")[0].slice(0, 80)
      });
    });
    units.sort(function (a, b) { return a.formSlot - b.formSlot || (a.id < b.id ? -1 : 1); });
    return units;
  }

  function subsetExact(units, target) {
    var dp = new Array(target + 1);
    dp[0] = [];
    for (var u = 0; u < units.length; u++) {
      var unit = units[u];
      if (unit.size <= 0 || unit.size > target) continue;
      for (var s = target; s >= unit.size; s--) {
        if (dp[s - unit.size] && !dp[s]) dp[s] = dp[s - unit.size].concat([unit]);
      }
    }
    return dp[target] || null;
  }

  function actGenre(p) {
    var g = String((p && p.genre) || "");
    if (/literary/i.test(g)) return "Literary narrative";
    if (/humanit/i.test(g)) return "Humanities";
    if (/natural/i.test(g)) return "Natural science";
    if (/social/i.test(g)) return "Social science";
    return g || "other";
  }

  // A four-passage Reading form should cover the four ACT genres and, when
  // one is available, exactly one paired passage. Newer units win ties.
  function diverseSubset(units, target, passages, seed) {
    if (!units || !units.length || units.length > 18) return null;
    var standard = { "Literary narrative": 1, "Social science": 1, "Humanities": 1, "Natural science": 1 };
    var best = -1, pool = [];
    function rec(start, remain, acc) {
      if (acc.length > 8) return;
      if (remain === 0) {
        var covered = {}, paired = 0, fresh = 0, i, name, std = 0;
        for (i = 0; i < acc.length; i++) {
          var p = passages[acc[i].id] || {};
          covered[actGenre(p)] = 1;
          if (p.format === "paired") paired++;
          if (String(acc[i].id).indexOf("cact-v2-") === 0) fresh++;
        }
        for (name in standard) if (covered[name]) std++;
        var pairScore = paired === 1 ? 50 : (paired === 0 ? 0 : -40);
        var score = std * 100 + pairScore + fresh;
        var copy = acc.slice();
        if (score > best) { best = score; pool = [copy]; }
        else if (score === best) pool.push(copy);
        return;
      }
      for (var n = start; n < units.length; n++) {
        if (units[n].size > remain) continue;
        acc.push(units[n]);
        rec(n + 1, remain - units[n].size, acc);
        acc.pop();
      }
    }
    rec(0, target, []);
    if (!pool.length) return null;
    var rand = rng(seed || 1);
    return pool[Math.floor(rand() * pool.length)];
  }

  function buildSectionForm(sectionId, items, passages, skills, opts) {
    opts = opts || {};
    var def = null;
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === sectionId) def = SECTIONS[i];
    if (!def) return { ok: false, ids: [], units: [], reason: "Unknown section." };
    var pool = (items || []).filter(function (q) { return q && q.sec === sectionId && itemAllowed(q, "test"); });
    if (!def.units.passage) {
      var byDom = {};
      pool.forEach(function (q) {
        var dom = (skills && skills[q.skill] && skills[q.skill].dom) || "";
        (byDom[dom] = byDom[dom] || []).push(q);
      });
      var rand = rng(opts.seed || 1);
      var picked = [];
      for (var qi = 0; qi < MATH_QUOTAS.length; qi++) {
        var domName = MATH_QUOTAS[qi][0], need = MATH_QUOTAS[qi][1];
        var bag = byDom[domName] || [];
        if (bag.length < need) {
          return { ok: false, ids: [], units: [], reason: "Not enough reviewed " + domName + " questions for a full Math section yet." };
        }
        picked = picked.concat(shuffleSeed(bag, rand).slice(0, need));
      }
      if (picked.length !== def.present) {
        return { ok: false, ids: [], units: [], reason: "Could not build a " + def.present + "-question Math section." };
      }
      picked.sort(function (a, b) {
        if ((a.diff || 0) !== (b.diff || 0)) return (a.diff || 0) - (b.diff || 0);
        return a.id < b.id ? -1 : 1;
      });
      return { ok: true, ids: picked.map(function (q) { return q.id; }), units: [], reason: "" };
    }
    var units = passageUnits(pool, passages || {}, def.units.minUnit || 5).filter(function (u) { return u.complete; });
    var mix = !opts.flags ? (root.CLIMB_FLAGS || {}) : opts.flags;
    var chosen = (mix.PASSAGE_MIX !== false && mix.CONTENT_V2 !== false)
      ? diverseSubset(units, def.present, passages || {}, opts.seed || 1)
      : null;
    if (!chosen) chosen = subsetExact(units, def.present);
    if (!chosen) {
      return {
        ok: false,
        ids: [],
        units: [],
        reason: "Not enough reviewed passages for a full " + def.name + " section yet. Try a drill, or use ACT's free official practice tests."
      };
    }
    chosen.sort(function (a, b) { return a.formSlot - b.formSlot || (a.id < b.id ? -1 : 1); });
    var ids = [];
    chosen.forEach(function (u) {
      u.items.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).forEach(function (q) { ids.push(q.id); });
    });
    if (ids.length !== def.present) {
      return { ok: false, ids: [], units: [], reason: "Passage groups did not add up to " + def.present + " questions." };
    }
    return {
      ok: true,
      ids: ids,
      units: chosen.map(function (u) { return { id: u.id, size: u.size, title: u.title }; }),
      reason: ""
    };
  }

  root.CLIMB_BANK = {
    OFFICIAL_PRACTICE_URL: OFFICIAL_PRACTICE_URL,
    FULL_TEST_TITLE: FULL_TEST_TITLE,
    FIELD_TEST_NOTE: FIELD_TEST_NOTE,
    SECTIONS: SECTIONS,
    LEGACY_SECTIONS: LEGACY_SECTIONS,
    MATH_QUOTAS: MATH_QUOTAS,
    prepare: prepare,
    itemAllowed: itemAllowed,
    generatorAllowed: generatorAllowed,
    isCorrect: isCorrect,
    scoreQueue: scoreQueue,
    buildSectionForm: buildSectionForm,
    fmtDuration: fmtDuration,
    sectionTotals: sectionTotals,
    badLicense: badLicense,
    passageUnits: passageUnits,
    templateStory: TEMPLATE_STORY
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
