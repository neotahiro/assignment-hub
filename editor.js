// Editor page: reads data.js from GitHub, adds, changes or deletes one entry, commits it back.
const API = "https://api.github.com/repos/neotahiro/assignment-hub/contents/data.js";
const KEY_NAME = "ah-editor-key";
const $ = id => document.getElementById(id);
let key = "", data = null, busy = false, mode = "add", original = null, dirty = false, picked = {};

const say = (text, bad) => { $("msg").textContent = text; $("msg").className = "st-msg" + (bad ? " bad" : ""); };
const store = {
  get: () => { try { return localStorage.getItem(KEY_NAME) || ""; } catch (e) { return ""; } },
  set: v => { try { v ? localStorage.setItem(KEY_NAME, v) : localStorage.removeItem(KEY_NAME); } catch (e) {} }
};
// GitHub sends and expects base64; these keep accents, dashes and Nepali text intact.
const decode = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));
const encode = text => btoa(Array.from(new TextEncoder().encode(text), b => String.fromCharCode(b)).join(""));

async function github(options = {}) {
  const res = await fetch(API, { ...options, cache: "no-store", headers: { Authorization: "Bearer " + key, Accept: "application/vnd.github+json" } });
  if (res.ok) return res.json();
  const why = { 401: "GitHub didn't accept the key. It may be mistyped or expired.", 403: "The key isn't allowed to do this. It needs Contents: Read and write.",
    404: "GitHub can't find data.js with this key. Check that the key includes the assignment-hub repository." }[res.status];
  const err = new Error(why || "GitHub answered " + res.status); err.status = res.status; throw err;
}
async function latest() {
  const file = await github(), source = decode(file.content);
  data = EditorCore.load(source);
  return { source, sha: file.sha };
}

function fillChoices() {
  const chosen = $("course").value;
  const names = new Map(data.SEMESTERS.map(s => [s.id, s.name]));
  const today = new Date().toLocaleDateString("en-CA");
  const started = data.SEMESTERS.filter(s => s.start <= today && data.SUBJECTS.some(x => (x.semester || 1) === s.id)).sort((a, b) => a.start.localeCompare(b.start));
  const current = started.length ? started[started.length - 1].id : 1;
  const sems = [...new Set(data.SUBJECTS.map(s => s.semester || 1))].sort((a, b) => (b === current) - (a === current) || b - a);
  $("course").replaceChildren(...sems.map(n => {
    const g = document.createElement("optgroup"); g.label = names.get(n) || "Semester " + n;
    g.append(...data.SUBJECTS.filter(s => (s.semester || 1) === n).map(s => new Option(s.name, s.id)));
    return g;
  }), new Option("General (not part of a course)", "general"));
  if (chosen) $("course").value = chosen;
  if (!$("module").options.length) for (let i = 1; i <= data.MODULE_COUNT; i++) $("module").add(new Option("Module " + i, i));
}

const FIELDS = ["title", "text", "link", "due", "time", "email", "date", "on", "until"];
const isNotice = () => $("type").value === "notices";
const today = () => new Date().toLocaleDateString("en-CA");
const listNow = () => { if (isNotice()) return data.NOTICES; const c = $("course").value; return (c === "general" ? data.GENERAL : data.SUBJECTS.find(s => s.id === c)[$("type").value]) || []; };
const classByDefault = () => isNotice() || $("course").value !== "general";
const wholeClass = e => e.notify === undefined ? classByDefault() : String(e.notify).trim().toLowerCase() === "all";

// Show only the fields that make sense for the chosen type and course.
function shape() {
  const general = !isNotice() && $("course").value === "general", editing = mode === "edit";
  [...$("type").options].forEach(o => { o.disabled = general && (o.value === "readings" || o.value === "notes"); });
  if (general) $("type").value = "assignments";
  const type = $("type").value;
  $("f-course").hidden = isNotice();
  $("f-module").hidden = general || isNotice();
  $("f-notice").hidden = !isNotice();
  $("f-due").hidden = type === "notes" || isNotice();
  $("f-email").hidden = type !== "assignments";
  $("f-notify").hidden = type === "notes";
  $("text-label").textContent = isNotice() ? "Details (optional)" : "Instructions (optional)";
  $("notify-label").textContent = isNotice() ? "Who gets the notice email?" : "Who gets reminder emails?";
  const me = $("notify").value === "me";
  $("notify-hint").hidden = type === "notes";
  $("notify-hint").textContent = isNotice()
    ? (me ? "Only the email is limited to you. The notice still shows on the hub for everyone." : $("urgent").checked ? "Urgent emails go out when you run “Send urgent notices now” on GitHub." : "")
    : !$("due").value ? "No due date, so no reminder emails." : me ? "Only the emails are limited to you. The item still shows on the hub for everyone." : "";
  $("f-entry").hidden = !editing;
  $("fields").hidden = editing && !original;
  $("f-done").hidden = !(editing && original && original.done === true);
  $("delete").hidden = !(editing && original);
  $("publish").textContent = editing ? "Save changes" : "Publish";
}

// Fill the form from an entry, or clear it.
function fill(e) {
  FIELDS.forEach(id => { $(id).value = (e && e[id]) || ""; });
  if (e && e.time === "24:00") $("time").value = "23:59";             // the time picker has no 24:00
  if (e && e.module) {
    if (![...$("module").options].some(o => o.value === String(e.module))) $("module").add(new Option("Module " + e.module, e.module));
    $("module").value = e.module;
  }
  $("notify").value = (e ? wholeClass(e) : classByDefault()) ? "all" : "me";
  if (!e) $("date").value = today();
  $("pin").checked = !!(e && e.pin);
  $("urgent").checked = !!(e && e.urgent);
  $("done").checked = !!(e && e.done === true);
  dirty = false;
}

function listEntries() {
  const items = listNow();
  $("entry").replaceChildren(new Option(items.length ? "Choose one…" : "Nothing here yet", ""), ...items.map((x, i) => {
    const title = x.title.length > 70 ? x.title.slice(0, 69) + "…" : x.title;
    return new Option((x.module ? "M" + x.module + " · " : "") + title + (x.due ? " · due " + x.due : isNotice() && x.date ? " · " + x.date : ""), i);
  }).reverse());                                                       // newest first
}

// The entry as the form now describes it. When editing, anything the form doesn't show is kept as it was.
function read() {
  const type = $("type").value, general = $("course").value === "general", v = id => $(id).value.trim();
  const e = mode === "edit" && original ? { ...original } : {};
  const set = (k, value) => { if (value) e[k] = value; else delete e[k]; };
  if (!general && !isNotice()) e.module = Number($("module").value);
  set("title", v("title"));
  set("text", v("text"));
  set("link", v("link"));
  const all = $("notify").value === "all";
  const audience = () => {                                          // keep what was there unless the choice changed
    if (mode === "edit" && original) { if (all !== wholeClass(original)) set("notify", all === classByDefault() ? "" : all ? "all" : "me"); }
    else if ((e.due || isNotice()) && all !== classByDefault()) e.notify = all ? "all" : "me";
  };
  if (isNotice()) {
    ["date", "on", "until"].forEach(k => set(k, v(k)));
    set("pin", $("pin").checked); set("urgent", $("urgent").checked);
    audience();
  } else if (type !== "notes") {
    set("due", v("due"));
    set("time", v("due") && v("time").slice(0, 5));
    audience();
  }
  if (type === "assignments") set("email", v("email"));
  if (mode === "edit" && original && original.done === true && !$("done").checked) delete e.done;
  return e;
}

function problem(e) {
  if (!e.title) return "Write a title first.";
  if (e.link && !/^https?:\/\/\S+$/i.test(e.link)) return "The link should start with https:// and have no spaces.";
  if (!$("f-notice").hidden && ["date", "on", "until"].some(k => $(k).validity.badInput)) return "One of the dates is incomplete.";
  if (!$("f-notice").hidden && e.until && e.date && e.until < e.date) return "“Keep showing until” is before “Show from”.";
  if (!$("f-due").hidden && ($("due").validity.badInput || $("time").validity.badInput)) return "The date or time is incomplete.";
  if (!$("f-due").hidden && $("time").value && !$("due").value) return "You set a time but no date.";
  if (!$("f-email").hidden && !$("email").validity.valid) return "Check the email address.";
  return "";
}

function preview() {
  const e = read(), box = $("preview");
  const item = document.createElement("div"), main = document.createElement("span");
  item.className = "item"; main.className = "st-main";
  const line = (cls, text) => { if (!text) return; const d = document.createElement("div"); d.className = cls; d.textContent = text; main.append(d); };
  const course = $("course").selectedOptions[0];
  line("t", e.title || "Your title appears here");
  line("instr", e.text);
  const due = e.due && $("type").value !== "notes" ? "Due " + new Date(e.due + "T00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" })
    + (e.time && e.time !== "24:00" ? ", " + new Date("2000-01-01T" + e.time).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : "") : "";
  const meta = isNotice() ? [e.urgent && "Urgent", e.pin && "Pinned", e.date && "Shows from " + e.date, e.on && "Event on " + e.on, e.until && "Until " + e.until]
    : [course && course.textContent, e.module && "Module " + e.module, due];
  line("m", meta.filter(Boolean).join(" · "));
  line("m", e.link);
  line("m", e.email && "Email: " + e.email);
  item.append(main); box.replaceChildren(item);
}

const remember = () => { picked = { type: $("type").value, course: $("course").value, entry: $("entry").value }; };
function refresh() { shape(); preview(); remember(); }
const mayDiscard = () => !dirty || confirm("Discard what you've typed?");

async function connect(value, keep) {
  key = value; say("Connecting…");
  try {
    await latest();
    if (keep) store.set(key);
    $("key").value = ""; $("connect").hidden = true; $("form").hidden = false;
    fillChoices(); fill(null); refresh(); say("");
  } catch (err) { key = ""; say(err.message, true); }
}

async function setMode(next) {
  if (next === mode || busy || !mayDiscard()) return;
  mode = next; original = null; fill(null); say("");
  document.querySelectorAll("[data-mode]").forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  if (mode === "edit") {
    say("Loading the latest list…");
    try { await latest(); say(""); } catch (err) { say(err.message, true); }
    fillChoices(); listEntries();
  }
  refresh();
}

// Fetch the latest file, apply one change, commit. Returns false if the change was called off.
async function commit(change, label) {
  for (let attempt = 1; ; attempt++) {
    const { source, sha } = await latest();
    const result = change(source);
    if (!result) return false;
    try {
      await github({ method: "PUT", body: JSON.stringify({ message: label(result.entry), content: encode(result.source), sha }) });
      data = EditorCore.load(result.source);
      return true;
    } catch (err) { if (err.status !== 409 || attempt > 1) throw err; }   // someone else saved in between: try once more
  }
}

async function run(doing, work) {
  if (busy) return;
  busy = true; $("publish").disabled = $("delete").disabled = true; say(doing);
  try { await work(); }
  catch (err) { say(err.message + " Check the hub before trying again.", true); }
  finally { busy = false; $("publish").disabled = $("delete").disabled = false; }
}

function save() {
  const entry = read(), bad = problem(entry), editing = mode === "edit", was = original;
  if (bad) return say(bad, true);
  if (editing && JSON.stringify(entry) === JSON.stringify(was)) return say("Nothing has changed.");
  const course = $("course").value, list = $("type").value, name = "“" + entry.title.slice(0, 60) + "”";
  if (entry.due && list !== "notes" && (!editing || entry.due !== was.due) && entry.due < today() && !confirm("The due date is in the past. Save anyway?")) return;
  return run(editing ? "Saving…" : "Publishing…", async () => {
    const done = await commit(source => {
      if (editing) return EditorCore.changeEntry(source, course, list, was, entry);
      const same = listNow().some(x => x.title.trim().toLowerCase() === entry.title.toLowerCase());
      if (same && !confirm("Something with this title is already there. Add it again?")) return null;
      return EditorCore.addEntry(source, course, list, entry);
    }, e => (editing ? "Edit " : "Add ") + e.id + ": " + e.title.slice(0, 60));
    if (!done) return say("Not published.");
    if (editing) { listEntries(); original = null; fill(null); } else fill(null);
    refresh(); say((editing ? "Saved " : "Published ") + name + ". The hub updates in a minute or two.");
  });
}

function remove() {
  const was = original, course = $("course").value, list = $("type").value, name = "“" + was.title.slice(0, 60) + "”";
  if (!confirm("Delete " + name + "? It disappears from the hub for everyone.")) return;
  return run("Deleting…", async () => {
    await commit(source => EditorCore.changeEntry(source, course, list, was, null), e => "Delete " + e.id + ": " + e.title.slice(0, 60));
    original = null; fill(null); listEntries(); refresh(); say("Deleted " + name + ". The hub updates in a minute or two.");
  });
}

// Choosing a different course, type or entry.
function choose(id) {
  if (mode === "edit") {
    const wanted = $(id).value;
    if (!mayDiscard()) { $("type").value = picked.type; $("course").value = picked.course; $("entry").value = picked.entry; return; }
    $(id).value = wanted;
    shape();                                                          // General only has assignments
    if (id !== "entry") listEntries();
    original = $("entry").value === "" ? null : listNow()[Number($("entry").value)];
    fill(original);
  } else if (id !== "entry") { shape(); $("notify").value = classByDefault() ? "all" : "me"; }
  say(""); refresh();
}

$("connect-form").addEventListener("submit", e => { e.preventDefault(); const v = $("key").value.trim(); v ? connect(v, $("remember").checked) : say("Paste your key first.", true); });
$("form").addEventListener("submit", e => { e.preventDefault(); save(); });
$("form").addEventListener("input", e => { if (["type", "course", "entry"].includes(e.target.id)) return; dirty = true; shape(); preview(); });
["type", "course", "entry"].forEach(id => $(id).addEventListener("change", () => choose(id)));
document.querySelectorAll("[data-mode]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
$("delete").addEventListener("click", remove);
$("disconnect").addEventListener("click", () => { store.set(""); key = ""; $("form").hidden = true; $("connect").hidden = false; say("Key removed from this device."); });
if (store.get()) connect(store.get(), false);
