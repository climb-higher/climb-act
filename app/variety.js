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
        var score = sim - (rest[i].passageId ? 0.08 : 0);
        if (score < best - 1e-9) { best = score; bestI = i; }
      }
      chosen.push(rest.splice(bestI, 1)[0]);
    }
    return chosen.concat(rest);
  }
  function quickIds(questions, skillMeta, mastery, size) {
    size = size || 5;
    var bySkill = {};
    (questions || []).forEach(function (q) {
      if (!q || !q.skill) return;
      (bySkill[q.skill] = bySkill[q.skill] || []).push(q);
    });
    var names = Object.keys(bySkill).sort(function (a, b) {
      var da = (mastery && mastery[a]) || 0;
      var db = (mastery && mastery[b]) || 0;
      if (da !== db) return da - db;
      var sa = (skillMeta && skillMeta[a] && skillMeta[a].sec) || "";
      var sb = (skillMeta && skillMeta[b] && skillMeta[b].sec) || "";
      if (sa !== sb) return sa < sb ? -1 : 1;
      return a < b ? -1 : 1;
    });
    var chosen = [];
    function tooClose(q) {
      for (var i = 0; i < chosen.length; i++) if (alike(q, chosen[i]) >= 0.72) return true;
      return false;
    }
    for (var s = 0; s < names.length && chosen.length < size; s++) {
      var ranked = order(bySkill[names[s]], bySkill[names[s]].length);
      for (var i = 0; i < ranked.length; i++) {
        if (!tooClose(ranked[i])) { chosen.push(ranked[i]); break; }
      }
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
