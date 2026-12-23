// Route lookup: turns a place into stops, then finds every route between them.
// A place can be a stop name, a terminal name or alias, or a whole state.
// No place-specific rules. Loaded by index.html and by tests/route_test.js.
(function(root){
  "use strict";

  function norm(s){ return String(s || "").trim().toLowerCase().replace(/\s+/g, " "); }

  // role: "origin" or "dest". Returns stop keys that match the text.
  function resolveStops(D, text, role){
    const q = norm(text);
    if (!q) return [];
    const keys = Object.keys(D.stops);
    const roleOk = k => role === "dest" ? D.stops[k].is_destination !== false : D.stops[k].is_origin !== false;

    // 1. Stop name, or the stop key written with spaces (e.g. "Abia-Aba" -> "abia aba")
    let out = keys.filter(k => norm(D.stops[k].name) === q || norm(k.replace(/-/g, " ")) === q);

    // 2. Every stop whose name or key contains the place as whole words (e.g. "port harcourt")
    if (!out.length && q.length >= 3){
      const w = " " + q + " ";
      out = keys.filter(k =>
        (" " + norm(k.replace(/-/g, " ")) + " ").includes(w) ||
        (" " + norm(D.stops[k].name) + " ").includes(w));
    }

    // 3. Terminal name or alias, mapped to its booking stop
    if (!out.length){
      const t = D.terminals.find(t => norm(t.name) === q || (t.aliases || []).some(a => norm(a) === q));
      if (t && t.booking_stop) out = [t.booking_stop];
    }

    // 4. Whole state (e.g. "Lagos", "Abia")
    if (!out.length) out = keys.filter(k => norm(D.stops[k].state) === q);

    return out.filter(roleOk);
  }

  // Every route from any origin stop to any destination stop, sorted by name.
  function routePairs(D, originKeys, destKeys){
    const pairs = [];
    originKeys.forEach(o => (D.routes[o] || []).forEach(d => {
      if (destKeys.includes(d)) pairs.push([o, d]);
    }));
    return pairs.sort((a, b) =>
      (D.stops[a[0]].name + D.stops[a[1]].name).localeCompare(D.stops[b[0]].name + D.stops[b[1]].name));
  }

  root.LibraRoutes = { resolveStops, routePairs };
})(typeof window !== "undefined" ? window : globalThis);
