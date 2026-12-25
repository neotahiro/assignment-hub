// Student area (#/app/...): shell, shared helpers. Individual pages live in student-pages.js.
const STUDENT_PAGES = [
  ["dashboard", "My Dashboard"], ["assignments", "My Assignments"], ["calendar", "My Calendar"],
  ["notes", "My Notes"], ["priorities", "My Priorities"], ["history", "My Progress History"], ["reports", "Reports"]
];
const StudentPages = {};   // key -> async (bodyEl, isStale) => renders into bodyEl
let stToken = 0;           // bumped on every navigation so slow requests can't draw over a newer page

function authNav(h) {
  if (!Auth.available || !Auth.isReady()) return "";
  const on = /^app(\/|$)/.test(h) ? "on" : "";
  return Auth.user() ? `<a href="#/app/dashboard" class="${on}">My Hub</a>` : `<a href="#/app" class="${on}">Sign in</a>`;
}

function signInPage() {
  $app.innerHTML = `<h1>My Hub</h1><p class="sub">Sign in to track your own progress, notes and weekly reports. The public board needs no account.</p>
    <div class="st-card"><button class="st-btn" data-auth="in">Sign in with Google</button></div>`;
}

// ---- shared helpers ----
// Everything trackable from data.js: assignments, readings that have a due date, and GENERAL items.
// Which semester a date falls in (used for a student's own tasks).
function stSemForDate(d) {
  const ok = SEMS.filter(x => hasSubjects(x.id) && x.start <= d).sort((a, b) => a.start.localeCompare(b.start));
  return ok.length ? ok[ok.length - 1].id : currentSem();
}
// `events`: the student's calendar entries. Entries with is_task become trackable items (id "my:<entry id>", badge "Mine").
function studentItems(events = []) {
  const out = [], cur = currentSem();
  const add = (a, kind, subj, sid, sem) => out.push({ ...a, kind, subj, sid, sem });
  SUBJECTS.forEach(s => {
    (s.assignments || []).forEach(a => add(a, "assignment", s.name, s.id, semOf(s)));
    (s.readings || []).filter(r => r.due).forEach(r => add(r, "reading", s.name, s.id, semOf(s)));
  });
  if (typeof GENERAL !== "undefined") GENERAL.forEach(a => add(a, "assignment", "General", "general", cur));
  events.filter(e => e.is_task).forEach(e => out.push({ id: "my:" + e.id, eventId: e.id, title: e.title, subj: "My task", kind: "personal", due: e.event_date, time: null, note: e.note, sem: stSemForDate(e.event_date) }));
  return out;
}
let stExtOpen = null;      // id of the row whose extension form is open (kept across redraws)
let stTaskEdit = null;     // calendar-entry id of the personal task being edited inline
let stTaskNew = false;     // is the "add my own task" form open?

// The student's own view of an item: deadline = the later of the class deadline and their extension.
// Extended items carry origDue (class deadline) and extNote. Always derived from the original, so it is safe to apply twice.
function stEffective(it, prog) {
  const orig = it.origDue || it.due, row = prog.get(it.id), due = ReportCore.effDue(orig, row && row.personal_due);
  if (due !== orig) return { ...it, due, origDue: orig, extNote: row.extension_note || null };
  return it.origDue ? { ...it, due: orig, origDue: null, extNote: null } : it;
}
const stStatus = (prog, id) => (prog.get(id) || {}).status || "todo";
const stPrio = (prog, id) => (prog.get(id) || {}).priority || 0;
const stOverdue = (it, prog) => { const e = stEffective(it, prog); return stStatus(prog, e.id) !== "done" && !!e.due && dueAt(e) < new Date(); };
const stShort = (d) => new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric" });

function stSelect(field, cur, options) {
  return `<select class="st-sel" data-f="${field}" aria-label="${field === "status" ? "Status" : "Priority"}">`
    + options.map(([v, l]) => `<option value="${v}"${String(v) === String(cur) ? " selected" : ""}>${l}</option>`).join("") + "</select>";
}
function stRow(it, prog, controls = true) {
  it = stEffective(it, prog);
  const s = stStatus(prog, it.id), p = stPrio(prog, it.id), row = prog.get(it.id), rd = it.kind === "reading", mine = it.kind === "personal", orig = it.origDue || it.due;
  const when = s === "done" ? "Done" + (row && row.completed_at ? " · " + stShort(row.completed_at) : "")
    : dueLabel({ ...it, done: false }) + (it.origDue ? ` · <span class="st-was">was ${fmt(it.origDue)}</span>` : "");
  const title = /^https?:\/\//i.test(it.link || "")
    ? `<a class="t" href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.title)}</a>` : `<span class="t">${esc(it.title)}</span>`;
  const ctl = controls ? `<span class="st-ctl">${stSelect("status", s, [["todo", "To do"], ["doing", "In progress"], ["done", "Done"]])}`
    + `${stSelect("priority", p, [[0, "No priority"], [1, "Low priority"], [2, "Medium priority"], [3, "High priority"]])}</span>` : "";
  let ext = "";
  if (controls && s !== "done" && orig && !mine) {
    if (stExtOpen === it.id) {
      ext = `<span class="st-extform"><label>My new deadline <input type="date" class="st-in" data-x="date" min="${ReportCore.addDays(orig, 1)}" value="${esc((row && row.personal_due) || "")}"></label>`
        + `<input type="text" class="st-in" data-x="note" maxlength="300" placeholder="Note (optional), e.g. approved by email" aria-label="Extension note" value="${esc((row && row.extension_note) || "")}">`
        + `<span class="st-row"><button type="button" class="st-btn" data-ext="save">Save extension</button><button type="button" class="st-btn st-quiet" data-ext="cancel">Cancel</button></span></span>`;
    } else if (it.origDue) {
      ext = `<span class="st-extline">${it.extNote ? '<span class="st-extnote">“' + esc(it.extNote) + '”</span> · ' : ""}<button type="button" class="st-link" data-ext="open">Change</button> · <button type="button" class="st-link" data-ext="remove">Remove</button></span>`;
    } else ext = `<span class="st-extline"><button type="button" class="st-link" data-ext="open">Add my extension</button></span>`;
  }
  if (controls && mine) {
    if (stTaskEdit === it.eventId) {
      ext = `<span class="st-extform"><input type="text" class="st-in" data-x="ttitle" maxlength="200" aria-label="Task title" value="${esc(it.title)}">`
        + `<label>Due date <input type="date" class="st-in" data-x="tdate" value="${esc(it.due)}"></label>`
        + `<input type="text" class="st-in" data-x="tnote" maxlength="2000" placeholder="Note (optional)" aria-label="Task note" value="${esc(it.note || "")}">`
        + `<span class="st-row"><button type="button" class="st-btn" data-task="save">Save task</button><button type="button" class="st-btn st-quiet" data-task="cancel">Cancel</button></span></span>`;
    } else ext = `<span class="st-extline"><button type="button" class="st-link" data-task="edit">Edit</button> · <button type="button" class="st-link" data-task="del">Delete</button></span>`;
  }
  const noteTxt = mine && it.note ? " · " + esc(it.note.length > 60 ? it.note.slice(0, 59) + "…" : it.note) : "";
  return `<div class="item st-item p${p}${s === "done" ? " st-done" : stOverdue(it, prog) ? " st-over" : ""}" data-id="${esc(it.id)}" data-orig="${esc(orig || "")}" data-eid="${esc(it.eventId || "")}">`
    + `<span class="st-main">${rd ? '<span class="tag">Reading</span>' : ""}${mine ? '<span class="tag mine">Mine</span>' : ""}${it.origDue ? '<span class="tag ext">Extended</span>' : ""}${title}${instr(it)}${it.text ? "" : "<br>"}<span class="m">${esc(it.subj)} · ${when}${noteTxt}</span>${ext}</span>${ctl}</div>`;
}

let stFlashTimer;
function flash(body, msg, bad) {
  const el = body.querySelector(".st-msg"); if (!el) return;
  el.textContent = msg; el.className = "st-msg" + (bad ? " bad" : "");
  clearTimeout(stFlashTimer);
  if (!bad && msg) stFlashTimer = setTimeout(() => { el.textContent = ""; }, 1800);
}

// Status/priority dropdowns: save immediately, update the screen first, undo if the save fails.
function stWire(body, prog, redraw) {
  body.addEventListener("change", async e => {
    const el = e.target.closest && e.target.closest(".st-sel[data-f]"); if (!el) return;
    const rowEl = el.closest("[data-id]"); if (!rowEl) return;
    const id = rowEl.dataset.id, f = el.dataset.f, val = f === "priority" ? Number(el.value) : el.value;
    const before = prog.get(id);
    const next = { ...(before || { assignment_id: id, status: "todo", priority: 0 }), [f]: val };
    if (f === "status") next.completed_at = val === "done" ? new Date().toISOString() : null;
    prog.set(id, next); redraw(); flash(body, "Saving…");
    const refocus = () => { const n = body.querySelector(`[data-id="${CSS.escape(id)}"] [data-f="${f}"]`); if (n) n.focus(); };
    refocus();
    try { prog.set(id, await Store.progress.set(id, { [f]: val })); flash(body, "Saved"); }
    catch (err) { before ? prog.set(id, before) : prog.delete(id); redraw(); refocus(); flash(body, "Couldn't save: " + err.message, true); }
  });
}

// Extension form actions (open / save / cancel / remove), same optimistic-save pattern as the dropdowns.
function stWireExtensions(body, prog, redraw) {
  const focusOpen = id => { const n = body.querySelector(`[data-id="${CSS.escape(id)}"] [data-ext="open"]`); if (n) n.focus(); };
  body.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-ext]"); if (!b) return;
    const rowEl = b.closest("[data-id]"); if (!rowEl) return;
    const id = rowEl.dataset.id, orig = rowEl.dataset.orig, act = b.dataset.ext;
    if (act === "open") { stExtOpen = id; redraw(); const d = body.querySelector(`[data-id="${CSS.escape(id)}"] [data-x="date"]`); if (d) d.focus(); return; }
    if (act === "cancel") { stExtOpen = null; redraw(); focusOpen(id); return; }
    let patch;
    if (act === "remove") patch = { personal_due: null, extension_note: null };
    else {
      const date = rowEl.querySelector('[data-x="date"]').value, note = rowEl.querySelector('[data-x="note"]').value.trim();
      if (!date) return flash(body, "Pick your new deadline first.", true);
      if (date <= orig) return flash(body, "Pick a date after the class deadline (" + fmt(orig) + ").", true);
      if (date > ReportCore.addDays(orig, 365)) return flash(body, "That's more than a year after the class deadline. Check the date.", true);
      patch = { personal_due: date, extension_note: note || null };
    }
    const before = prog.get(id);
    prog.set(id, { ...(before || { assignment_id: id, status: "todo", priority: 0 }), ...patch });
    stExtOpen = null; redraw(); flash(body, "Saving…");
    try { prog.set(id, await Store.progress.set(id, patch)); flash(body, act === "remove" ? "Extension removed" : "Extension saved"); }
    catch (err) { before ? prog.set(id, before) : prog.delete(id); redraw(); flash(body, "Couldn't save: " + err.message, true); }
    focusOpen(id);
  });
}

// "Add my own task": a button that opens a small inline form. The page keeps a container <div id="st-newtask"> for it.
function stNewTaskHtml() {
  if (!stTaskNew) return `<button type="button" class="st-btn st-quiet" data-task="new">+ Add my own task</button>`;
  return `<div class="st-card"><input type="text" class="st-in" data-x="ntitle" maxlength="200" placeholder="What do you need to do? e.g. Draft intro for group project" aria-label="Task title">`
    + `<label class="st-lab">Due date <input type="date" class="st-in" data-x="ndate" value="${ReportCore.todayYMD()}"></label>`
    + `<input type="text" class="st-in" data-x="nnote" maxlength="2000" placeholder="Note (optional)" aria-label="Task note">`
    + `<div class="st-row"><button type="button" class="st-btn" data-task="create">Add task</button><button type="button" class="st-btn st-quiet" data-task="newcancel">Cancel</button></div></div>`;
}
function stRenderNewTask(body) {   // only touches the DOM when open/closed changes, so half-typed text survives other redraws
  const nt = body.querySelector("#st-newtask");
  if (!nt || nt.dataset.open === String(stTaskNew)) return;
  nt.innerHTML = stNewTaskHtml(); nt.dataset.open = String(stTaskNew);
}
// Add / edit / delete a personal task. ctx = { prog, get(): events, set(events), redraw() }
function stWireTasks(body, ctx) {
  body.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-task]"); if (!b) return;
    const act = b.dataset.task, rowEl = b.closest("[data-eid]"), eid = rowEl && rowEl.dataset.eid, q = sel => (rowEl || body).querySelector(sel);
    if (act === "new") { stTaskNew = true; ctx.redraw(); const t = body.querySelector('[data-x="ntitle"]'); if (t) t.focus(); return; }
    if (act === "newcancel") { stTaskNew = false; ctx.redraw(); return; }
    if (act === "edit") { stTaskEdit = eid; ctx.redraw(); const t = body.querySelector(`[data-eid="${CSS.escape(eid)}"] [data-x="ttitle"]`); if (t) t.focus(); return; }
    if (act === "cancel") { stTaskEdit = null; ctx.redraw(); return; }
    let vals;
    if (act === "create") vals = { title: q('[data-x="ntitle"]').value, event_date: q('[data-x="ndate"]').value, note: q('[data-x="nnote"]').value.trim() || null };
    if (act === "save") vals = { title: q('[data-x="ttitle"]').value, event_date: q('[data-x="tdate"]').value, note: q('[data-x="tnote"]').value.trim() || null };
    if (vals && !vals.event_date) return flash(body, "Pick a due date.", true);
    b.disabled = true;
    try {
      if (act === "create") { const row = await Store.events.add({ ...vals, is_task: true }); ctx.set(ctx.get().concat([row])); stTaskNew = false; flash(body, "Task added"); }
      else if (act === "save") { const row = await Store.events.update(eid, vals); ctx.set(ctx.get().map(x => x.id === eid ? row : x)); stTaskEdit = null; flash(body, "Task saved"); }
      else if (act === "del") {
        if (!confirm("Delete this task? This can't be undone.")) return;
        await Store.events.remove(eid); ctx.set(ctx.get().filter(x => x.id !== eid)); ctx.prog.delete("my:" + eid); flash(body, "Task deleted");
      }
      ctx.redraw();
    } catch (err) { flash(body, err.message, true); }
    finally { b.disabled = false; }
  });
}

async function studentRoute(h) {
  if (!Auth.available) { $app.innerHTML = `<h1>My Hub</h1><p class="sub">Student accounts are unavailable right now. The public board still works.</p>`; return; }
  if (!Auth.isReady()) { $app.innerHTML = `<p class="sub">Loading…</p>`; return; }
  if (!Auth.user()) { signInPage(); return; }

  const pages = Auth.isAdmin() ? STUDENT_PAGES.concat([["admin", "Admin"]]) : STUDENT_PAGES;
  const key = h.split("/")[1] || "dashboard";
  const page = pages.find(x => x[0] === key) || pages[0];
  const tabs = pages.map(([k, label]) => `<a href="#/app/${k}" class="${k === page[0] ? "on" : ""}">${esc(label)}</a>`).join("");
  $app.innerHTML = `<h1>${esc(page[1])}</h1><div class="st-tabs">${tabs}</div><div id="st-body"><p class="sub">Loading…</p></div>`
    + `<p class="st-foot"><button class="st-btn st-quiet" data-auth="out">Sign out</button></p>`;
  stExtOpen = null; stTaskEdit = null; stTaskNew = false;
  const body = $app.querySelector("#st-body"), token = ++stToken, stale = () => token !== stToken;
  const render = StudentPages[page[0]];
  if (!render) { body.innerHTML = `<p class="sub">${esc(page[1])} is coming soon.</p>`; return; }
  try { await render(body, stale, h.split("/")[2]); }
  catch (err) { if (!stale()) body.innerHTML = `<p class="st-err">Couldn't load this page: ${esc(err.message)}. Try refreshing.</p>`; }
}

document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-auth]");
  if (!b) return;
  b.dataset.auth === "in" ? Auth.signIn() : Auth.signOut();
});
