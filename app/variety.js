/*
  Mix a short session across skills and put less-similar stems first.
  QUICK_MIX false keeps the old single-skill draw.
*/
(function (root) {
  "use strict";

  function norm(s) {
    return String(s || "").toLowerCase().replace(/\d+/g, "#").replace(/[^a-z#\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function tokens(s) {
    var parts = norm(s).split(" ");
    var out = [];
    for (var i = 0; i < parts.length; i++) if (parts[i].length > 2) out.push(parts[i]);
    return out;
  }
  function jaccard(a, b) {
    var A = {}, B = {}, i, inter = 0;
    for (i = 0; i < a.length; i++) A[a[i]] = 1;
    for (i = 0; i < b.length; i++) B[b[i]] = 1;
    var bkeys = Object.keys(B);
    for (i = 0; i < bkeys.length; i++) if (A[bkeys[i]]) inter++;
    var union = Object.keys(A).length + bkeys.length - inter;
    return union ? inter / union : 1;
  }
  function alike(a, b) {
    return jaccard(tokens(a && a.stem), tokens(b && b.stem));
  }
  function order(pool, size) {
    var rest = (pool || []).slice();
    var chosen = [];
    var limit = size || rest.length;
    while (rest.length && chosen.length < limit) {
      var bestI = 0, best = 99;
      for (var i = 0; i < rest.length; i++) {
        var sim = 0;
        for (var j = 0; j < chosen.length; j++) sim = Math.max(sim, alike(rest[i], chosen[j]));
        var score = sim;
        if (score < best - 1e-9) { best = score; bestI = i; }
      }
      chosen.push(rest.splice(bestI, 1)[0]);
    }
    return chosen.concat(rest);
  }
  function sectionOf(q, skillMeta) {
    var meta = skillMeta && q && skillMeta[q.skill];
    return (meta && meta.sec) || (q && q.sec) || "";
  }
  function quickIds(questions, skillMeta, mastery, size, seen, seed) {
    size = size || 5;
    seen = seen || {};
    seed = Math.abs(seed || 0);
    var sections = ["english", "math", "reading", "science"];
    var start = seed % sections.length;
    var rotated = sections.slice(start).concat(sections.slice(0, start));
    var bySec = {};
    (questions || []).forEach(function (q) {
      if (!q || !q.skill) return;
      var sec = sectionOf(q, skillMeta);
      if (!sec) return;
      (bySec[sec] = bySec[sec] || []).push(q);
    });
    var chosen = [];
    var usedSkill = {};
    var usedPassage = {};
    function tooClose(q) {
      for (var i = 0; i < chosen.length; i++) if (alike(q, chosen[i]) >= 0.72) return true;
      return false;
    }
    function take(sec) {
      var pool = bySec[sec] || [];
      var fresh = [];
      var any = [];
      for (var i = 0; i < pool.length; i++) {
        var q = pool[i];
        if (usedSkill[q.skill]) continue;
        if (q.passageId && usedPassage[q.passageId]) continue;
        if (tooClose(q)) continue;
        var weak = (mastery && mastery[q.skill]) || 0;
        var row = { q: q, weak: weak, seen: seen[q.id] ? 1 : 0, passage: q.passageId ? 1 : 0 };
        any.push(row);
        if (!row.seen) fresh.push(row);
      }
      var bag = fresh.length ? fresh : any;
      var alone = [];
      for (var a = 0; a < bag.length; a++) if (!bag[a].passage) alone.push(bag[a]);
      if (alone.length) bag = alone;
      if (!bag.length) return null;
      bag.sort(function (x, y) {
        if (x.weak !== y.weak) return x.weak - y.weak;
        if (x.q.skill !== y.q.skill) return x.q.skill < y.q.skill ? -1 : 1;
        return x.q.id < y.q.id ? -1 : 1;
      });
      var weakest = bag[0].weak;
      var tier = [];
      for (var w = 0; w < bag.length; w++) if (bag[w].weak === weakest) tier.push(bag[w]);
      return tier[(seed + chosen.length) % tier.length].q;
    }
    var guard = 0;
    var misses = 0;
    while (chosen.length < size && misses < sections.length) {
      var q = take(rotated[guard % rotated.length]);
      guard++;
      if (!q) { misses++; continue; }
      misses = 0;
      chosen.push(q);
      usedSkill[q.skill] = 1;
      if (q.passageId) usedPassage[q.passageId] = 1;
    }
    return chosen.map(function (q) { return q.id; });
  }

  root.CLIMB_VARIETY = {
    norm: norm,
    jaccard: jaccard,
    tokens: tokens,
    alike: alike,
    order: order,
    quickIds: quickIds
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
