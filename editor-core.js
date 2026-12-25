// Adds, changes or removes one entry in the text of data.js without rewriting the rest of the file. No DOM, no network.
(function (root) {
  const load = src => new Function(src + "\n;return { SUBJECTS, GENERAL: typeof GENERAL !== 'undefined' ? GENERAL : [], SEMESTERS: typeof SEMESTERS !== 'undefined' ? SEMESTERS : [], NOTICES: typeof NOTICES !== 'undefined' ? NOTICES : [], MODULE_COUNT: typeof MODULE_COUNT !== 'undefined' ? MODULE_COUNT : 5 };")();

  // Same length as the source, with comments blanked and the inside of strings replaced, so brackets can be counted safely.
  function mask(src) {
    const out = src.split(""), blank = (a, b) => { for (let i = a; i < b; i++) if (out[i] !== "\n") out[i] = " "; };
    for (let i = 0; i < src.length; i++) {
      const c = src[i], n = src[i + 1];
      if (c === "/" && n === "/") { let e = src.indexOf("\n", i); if (e < 0) e = src.length; blank(i, e); i = e - 1; }
      else if (c === "/" && n === "*") { let e = src.indexOf("*/", i + 2); e = e < 0 ? src.length : e + 2; blank(i, e); i = e - 1; }
      else if (c === '"' || c === "'" || c === "`") {
        let j = i + 1; while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
        for (let k = i + 1; k < j; k++) if (out[k] !== "\n") out[k] = "x";
        i = j;
      }
    }
    return out.join("");
  }
  function closing(m, open) {
    let depth = 0;
    for (let i = open; i < m.length; i++) {
      if ("[{(".includes(m[i])) depth++;
      else if ("]})".includes(m[i]) && --depth === 0) return i;
    }
    throw new Error("data.js has an unmatched bracket");
  }
  const topArray = (m, name) => {
    const x = new RegExp("\\b(?:const|let|var)\\s+" + name + "\\s*=\\s*\\[").exec(m);
    if (!x) throw new Error("Couldn't find " + name + " in data.js");
    return x.index + x[0].length - 1;
  };
  // [open, close] positions of the list the new entry belongs in.
  function findList(src, m, courseId, list) {
    if (list === "notices") { const o = topArray(m, "NOTICES"); return [o, closing(m, o)]; }
    if (courseId === "general") { const o = topArray(m, "GENERAL"); return [o, closing(m, o)]; }
    const start = topArray(m, "SUBJECTS"), end = closing(m, start);
    for (let i = start + 1; i < end; i++) {
      if (m[i] !== "{") continue;
      const j = closing(m, i);
      if (load("const SUBJECTS = [" + src.slice(i, j + 1) + "];").SUBJECTS[0].id === courseId) {
        let depth = 0;
        for (let k = i; k < j; k++) {
          if ("[{(".includes(m[k])) depth++;
          else if ("]})".includes(m[k])) depth--;
          if (depth === 1 && !/[\w$]/.test(m[k - 1] || "")) {
            const x = new RegExp("^" + list + "\\s*:\\s*\\[").exec(m.slice(k, k + 60));
            if (x) { const o = k + x[0].length - 1; return [o, closing(m, o)]; }
          }
        }
        throw new Error("This course has no '" + list + "' list in data.js");
      }
      i = j;
    }
    throw new Error("Couldn't find that course in data.js");
  }

  const listOf = (data, courseId, list) => list === "notices" ? data.NOTICES : courseId === "general" ? data.GENERAL : data.SUBJECTS.find(s => s.id === courseId)[list];

  // New id such as "fsd-a8": same prefix as the course already uses, one above the highest number.
  // Scans the whole file, including the list of removed ids, so a number is never used twice.
  function nextId(data, courseId, list, src) {
    if (list === "notices") {          // only real notice ids and the removed list: lecture notes also contain "-n5"
      const removed = (/^\/\/ Removed ids.*$/m.exec(src) || [""])[0];
      const used = data.NOTICES.map(n => n.id).concat(removed.split(/[\s,:]+/));
      return "n" + (used.reduce((n, id) => { const hit = /^n(\d+)$/.exec(id || ""); return hit ? Math.max(n, Number(hit[1])) : n; }, 0) + 1);
    }
    const letter = { assignments: "a", readings: "r", notes: "n" }[list];
    const course = courseId === "general" ? null : data.SUBJECTS.find(s => s.id === courseId);
    const own = course ? ["assignments", "readings", "notes"].flatMap(k => course[k] || []) : data.GENERAL;
    const found = own.map(x => /^(.+)-[arn]\d+$/.exec(x.id || "")).find(Boolean);
    const prefix = found ? found[1] : courseId === "general" ? "gen" : courseId;
    const re = new RegExp("\\b" + prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "-" + letter + "(\\d+)\\b", "g");
    const max = [...src.matchAll(re)].reduce((n, hit) => Math.max(n, Number(hit[1])), 0);
    return prefix + "-" + letter + (max + 1);
  }

  const format = e => "{ " + Object.entries(e).map(([k, v]) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ": " + JSON.stringify(v)).join(", ") + " }";

  // entry: everything except the id. -> { source, entry }
  function addEntry(src, courseId, list, entry) {
    const before = load(src), full = { id: nextId(before, courseId, list, src), ...entry };
    const m = mask(src), [open, close] = findList(src, m, courseId, list);
    let last = close - 1; while (/\s/.test(m[last])) last--;           // last real character before the closing bracket
    const empty = last === open, comma = !empty && m[last] !== ",";
    const lineStart = src.lastIndexOf("\n", last) + 1;
    const indent = empty ? "    " : /^[ \t]*/.exec(src.slice(lineStart))[0] || "    ";
    let at = last + 1, head = src.slice(0, at) + (comma ? "," : "");
    const eol = src.indexOf("\n", at);                                  // keep a same-line comment with the previous entry
    if (eol >= 0 && eol < close) { head += src.slice(at, eol); at = eol; }
    const tail = src.slice(at), source = head + "\n" + indent + format(full) + (/^[ \t]*\]/.test(tail) ? "\n" : "") + tail;

    // Safety net: the new file must equal the old data plus exactly this one entry.
    const expected = load(src);
    listOf(expected, courseId, list).push(full);
    if (JSON.stringify(load(source)) !== JSON.stringify(expected)) throw new Error("Safety check failed, so nothing was saved");
    return { source, entry: full };
  }

  // [start, end] of each entry in a list, in order.
  function spans(m, open, close) {
    const out = [];
    for (let i = open + 1; i < close; i++) if (m[i] === "{") { const j = closing(m, i); out.push([i, j]); i = j; }
    return out;
  }
  // original: the entry as it was when opened. updated: the new version, or null to delete it.
  function changeEntry(src, courseId, list, original, updated) {
    const expected = load(src), items = listOf(expected, courseId, list) || [];
    const index = items.findIndex(x => JSON.stringify(x) === JSON.stringify(original));
    if (index < 0) throw new Error("This entry has changed on GitHub since you opened it. Choose it again.");
    const m = mask(src), [open, close] = findList(src, m, courseId, list);
    let [start, end] = spans(m, open, close)[index];
    let source;
    if (updated) {
      source = src.slice(0, start) + format(updated) + src.slice(end + 1);
      items[index] = updated;
    } else {
      end += 1;
      let k = end; while (/\s/.test(m[k])) k++;
      if (m[k] === ",") end = k + 1;
      const lineStart = src.lastIndexOf("\n", start) + 1, rest = /^[ \t]*\r?\n/.exec(src.slice(end));
      if (rest && !src.slice(lineStart, start).trim()) { start = lineStart; end += rest[0].length; }
      source = src.slice(0, start) + src.slice(end);
      items.splice(index, 1);
      if (original.id) {                                                // remembered so the id is never handed out again
        const note = /^\/\/ Removed ids.*$/m;
        source = note.test(source) ? source.replace(note, line => line + ", " + original.id) : source.replace(/\n*$/, "\n") + "// Removed ids (never reused): " + original.id + "\n";
      }
    }
    if (JSON.stringify(load(source)) !== JSON.stringify(expected)) throw new Error("Safety check failed, so nothing was saved");
    return { source, entry: updated || original };
  }

  const api = { load, addEntry, changeEntry, nextId };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.EditorCore = api;
})(typeof window !== "undefined" ? window : globalThis);
