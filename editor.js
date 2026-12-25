// Editor page: reads data.js from GitHub, adds one entry, commits it back.
const API = "https://api.github.com/repos/neotahiro/assignment-hub/contents/data.js";
const KEY_NAME = "ah-editor-key";
const $ = id => document.getElementById(id);
let key = "", data = null, busy = false;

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

// Show only the fields that make sense for the chosen type and course.
function shape() {
  const general = $("course").value === "general";
  [...$("type").options].forEach(o => { o.disabled = general && o.value !== "assignments"; });
  if (general) $("type").value = "assignments";
  const type = $("type").value;
  $("f-module").hidden = general;
  $("f-due").hidden = type === "notes";
  $("f-email").hidden = type !== "assignments";
  $("f-notify").hidden = type === "notes";
}

function read() {
  const type = $("type").value, general = $("course").value === "general", v = id => $(id).value.trim();
  const e = {};
  if (!general) e.module = Number($("module").value);
  e.title = v("title");
  if (v("text")) e.text = v("text");
  if (type !== "notes" && v("due")) { e.due = v("due"); if (v("time")) e.time = v("time").slice(0, 5); }
  if (v("link")) e.link = v("link");
  if (type === "assignments" && v("email")) e.email = v("email");
  if (type !== "notes" && e.due) {                                     // only written when it differs from the usual
    const all = $("notify").checked;
    if (general && all) e.notify = "all";
    if (!general && !all) e.notify = "me";
  }
  return e;
}

function problem(e) {
  if (!e.title) return "Write a title first.";
  if (e.link && !/^https?:\/\/\S+$/i.test(e.link)) return "The link should start with https:// and have no spaces.";
  if ($("f-due").hidden === false && ($("due").validity.badInput || $("time").validity.badInput)) return "The date or time is incomplete.";
  if ($("f-due").hidden === false && $("time").value && !$("due").value) return "You set a time but no date.";
  if ($("f-email").hidden === false && !$("email").validity.valid) return "Check the email address.";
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
  const due = e.due ? "Due " + new Date(e.due + "T00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" })
    + (e.time ? ", " + new Date("2000-01-01T" + e.time).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : "") : "";
  line("m", [course && course.textContent, e.module && "Module " + e.module, due].filter(Boolean).join(" · "));
  line("m", e.link);
  line("m", e.email && "Email: " + e.email);
  item.append(main); box.replaceChildren(item);
}

async function connect(value, remember) {
  key = value; say("Connecting…");
  try {
    await latest();
    if (remember) store.set(key);
    $("key").value = ""; $("connect").hidden = true; $("form").hidden = false;
    fillChoices(); $("notify").checked = $("course").value !== "general"; shape(); preview(); say("");
  } catch (err) { key = ""; say(err.message, true); }
}

async function publish() {
  if (busy) return;
  const entry = read(), bad = problem(entry);
  if (bad) return say(bad, true);
  const course = $("course").value, list = $("type").value;
  busy = true; $("publish").disabled = true; say("Publishing…");
  try {
    let added;
    for (let attempt = 1; ; attempt++) {
      const { source, sha } = await latest();
      const same = (course === "general" ? data.GENERAL : data.SUBJECTS.find(s => s.id === course)[list] || []).some(x => x.title.trim().toLowerCase() === entry.title.toLowerCase());
      if (same && !confirm("Something with this title is already there. Add it again?")) return say("Not published.");
      if (entry.due && entry.due < new Date().toLocaleDateString("en-CA") && !confirm("The due date is in the past. Publish anyway?")) return say("Not published.");
      added = EditorCore.addEntry(source, course, list, entry);
      try {
        await github({ method: "PUT", body: JSON.stringify({ message: "Add " + added.entry.id + ": " + entry.title.slice(0, 60), content: encode(added.source), sha }) });
        break;
      } catch (err) { if (err.status !== 409 || attempt > 1) throw err; }   // someone else saved in between: try once more
    }
    data = EditorCore.load(added.source);
    ["title", "text", "link", "due", "time", "email"].forEach(id => { $(id).value = ""; });
    preview(); say("Published “" + entry.title.slice(0, 60) + "”. The hub updates in a minute or two.");
  } catch (err) { say(err.message + " Check the hub before trying again.", true); }
  finally { busy = false; $("publish").disabled = false; }
}

$("connect-form").addEventListener("submit", e => { e.preventDefault(); const v = $("key").value.trim(); v ? connect(v, $("remember").checked) : say("Paste your key first.", true); });
$("form").addEventListener("submit", e => { e.preventDefault(); publish(); });
$("form").addEventListener("input", () => { shape(); preview(); });
$("course").addEventListener("change", () => { $("notify").checked = $("course").value !== "general"; shape(); preview(); });
$("disconnect").addEventListener("click", () => { store.set(""); key = ""; $("form").hidden = true; $("connect").hidden = false; say("Key removed from this device."); });
if (store.get()) connect(store.get(), false);
