# Test board page

The page [`test-board.md`](test-board.md) § Orchestrator steps 1 publishes. Open this file only to copy the HTML below into `<scratchpad>/test-board/index.html`; a shell copy keeps it out of context (`awk '/^```html/{f=1;next}/^```$/{f=0}f' <this file> > index.html`). Copy as-is; the page fills itself from the two JSON files.

```html
<title>Test board</title>
<style>
:root{--bg:#f7f7f5;--card:#fff;--text:#1d1d1b;--muted:#6b6b66;--line:#e3e2dc;--ok:#1f7a3f;--fail:#b3261e;--accent:#2f5fd0;--chip:#efeee9}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#161614;--card:#1f1f1c;--text:#ecebe6;--muted:#a3a29c;--line:#34332f;--ok:#5cc184;--fail:#f08a82;--accent:#8aa9ff;--chip:#2a2a26}}
:root[data-theme="dark"]{--bg:#161614;--card:#1f1f1c;--text:#ecebe6;--muted:#a3a29c;--line:#34332f;--ok:#5cc184;--fail:#f08a82;--accent:#8aa9ff;--chip:#2a2a26}
body{margin:0;background:var(--bg);color:var(--text);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:22px;margin:0 0 4px}h2{font-size:17px;margin:0}
.sub,.muted{color:var(--muted);font-size:13px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin:16px 0}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0}
.chip{background:var(--chip);border-radius:99px;padding:2px 10px;font-size:12px}
a{color:var(--accent)}
ol{padding-left:20px;margin:12px 0}li{margin:0 0 12px}
.see{color:var(--muted)}
button{font:inherit;border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:8px;padding:6px 12px;min-height:40px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
button[aria-pressed="true"].ok{border-color:var(--ok);color:var(--ok)}
button[aria-pressed="true"].fail{border-color:var(--fail);color:var(--fail)}
button.primary{background:var(--accent);border-color:var(--accent);color:var(--bg)}
textarea,input{font:inherit;width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:var(--bg);color:var(--text)}
.msgs p{margin:6px 0}.msgs b{font-weight:600}
details{margin-top:24px}
.banner{background:var(--chip);border-radius:8px;padding:8px 12px;margin:12px 0}
</style>
<main>
  <h1>Test board</h1>
  <div class="sub" id="sub">Loading…</div>
  <div id="banner"></div>
  <div id="summary"></div>
  <div id="cards"></div>
  <details id="done"><summary>Done</summary><ul id="doneList"></ul></details>
</main>
<script>
(() => {
  let board = null, owner = { entries: [] }, ownerSha = null, api, saving = false, comments = null;
  const armed = {};
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, kids = []) => { const n = Object.assign(document.createElement(tag), props); kids.forEach((k) => n.append(k)); return n; };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const PENDING = "tb-pending";
  const tickKey = (c) => "tb-ticks:" + c.lap + "#" + c.round;
  const banner = (t) => $("banner").replaceChildren(t ? el("div", { className: "banner", textContent: t }) : "");
  const sha = async (text) => { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); };
  async function loadJson(name) { const r = await fetch(name + "?t=" + Date.now(), { cache: "no-store" }); if (!r.ok) throw new Error(name); const text = await r.text(); return { data: JSON.parse(text), hash: await sha(text) }; }

  async function sendPending() {
    if (saving) return;
    const pending = store.get(PENDING, []).filter((p) => !owner.entries.some((e) => e.id === p.id));
    store.set(PENDING, pending);
    if (!pending.length) return;
    if (api === undefined) { banner("Connecting… your answer is kept and sent in a moment."); return; }
    if (api === null) { banner("Saving isn't available in this view. Open the board in the Claude app, or type your verdict in chat (for example: pass " + pending[0].lap + ")."); return; }
    saving = true; render();
    const text = JSON.stringify({ entries: owner.entries.concat(pending) }, null, 2);
    try {
      const res = await api.publish({ "owner.json": { content: text, contentType: "application/json", ifMatch: ownerSha } });
      owner = JSON.parse(text); ownerSha = (res.shas && res.shas["owner.json"]) || (await sha(text));
      store.set(PENDING, []); banner("Sent. The orchestrator picks it up on its next turn.");
    } catch (e) {
      const code = e && e.code;
      if (code === "conflict") { banner("The board changed. Sending again…"); try { const o = await loadJson("owner.json"); owner = o.data; ownerSha = o.hash; } catch {} saving = false; setTimeout(sendPending, 800); return; }
      if (code === "rate_limited") banner("Sending too often. It goes out on your next action.");
      else if (code === "upstream_error") { saving = false; setTimeout(sendPending, 1500 + Math.random() * 1000); return; }
      else { api = null; banner("Saving isn't available in this view. Type your verdict in chat (for example: pass " + pending[0].lap + ")."); }
    }
    saving = false; render();
  }

  function ring(entry, sec) {
    if (!comments) return;
    const what = entry.kind === "verdict" ? entry.verdict.toUpperCase() + " on " : entry.kind === "answer" ? "ANSWER (" + entry.answer + ") on " : "Message about ";
    const card = (board.cards || []).find((c) => c.lap === entry.lap) || {};
    const text = "Test board · " + what + (card.title || entry.lap) + " (round " + entry.round + ", id " + entry.id + ")" + (entry.text ? ": " + entry.text : "");
    comments.anchorFor(sec).then((anchor) => comments.sendToClaude({ anchor, text })).catch(() => {});
  }
  function queue(entry, sec) { const e = Object.assign({ id: "e-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6), at: new Date().toISOString() }, entry); const p = store.get(PENDING, []); p.push(e); store.set(PENDING, p); ring(e, sec); sendPending(); }

  function stepItem(card, i, ticks) {
    const t = ticks[i] || (ticks[i] = { result: null, note: "" });
    const persist = () => store.set(tickKey(card), ticks);
    const mark = (val, label, cls) => el("button", { className: cls, textContent: label, ariaPressed: String(t.result === val), onclick: () => { t.result = t.result === val ? null : val; persist(); render(); } });
    const s = card.steps[i];
    return el("li", {}, [el("div", { textContent: s.try }), el("div", { className: "see", textContent: "You should see: " + s.see }), el("div", { className: "row" }, [mark("ok", "✓ Works", "ok"), mark("fail", "✗ Not right", "fail")]), el("input", { placeholder: "Note (optional)", value: t.note, oninput: (e) => { t.note = e.target.value; persist(); } })]);
  }

  function verdictRow(card, ticks, noteBox, sec) {
    const k = card.lap + "#" + card.round;
    const send = (v) => { const text = noteBox.value.trim(); if (v !== "pass" && !text && !ticks.some((t) => t && t.result === "fail")) { banner("Say what should change: mark a step ✗ or write a note."); noteBox.focus(); return; } armed[k] = null; queue({ lap: card.lap, round: card.round, kind: "verdict", verdict: v, text, results: ticks }, sec); };
    const btn = (v, label, cls) => el("button", { className: cls, disabled: saving, textContent: armed[k] === v ? "Tap again to " + { pass: "merge", change: "send", drop: "close the PR" }[v] : label, onclick: () => { if (armed[k] === v) send(v); else { armed[k] = v; render(); } } });
    return el("div", { className: "row" }, [btn("pass", "Pass", "primary"), btn("change", "Change", ""), btn("drop", "Drop", "")]);
  }

  function answerRow(card, noteBox, sec) {
    const k = card.lap + "#" + card.round;
    return el("div", { className: "row" }, (card.options || []).map((o, i) => el("button", { className: i === 0 ? "primary" : "", disabled: saving, title: o.description || "", textContent: armed[k] === o.label ? "Tap again: " + o.label : o.label, onclick: () => { if (armed[k] === o.label) { armed[k] = null; queue({ lap: card.lap, round: card.round, kind: "answer", answer: o.label, text: noteBox.value.trim() }, sec); } else { armed[k] = o.label; render(); } } })));
  }

  function cardNode(card) {
    const handled = new Set(board.handled || []);
    const mine = owner.entries.concat(store.get(PENDING, [])).filter((e) => e.lap === card.lap);
    const waiting = mine.some((e) => !handled.has(e.id) && (e.kind === "message" || e.round === card.round));
    const isQuestion = card.kind === "question";
    const label = waiting ? "Waiting for the orchestrator" : isQuestion ? "Needs your answer" : { ready: "Ready to test", changing: "Change in progress", merging: "Merging" }[card.state] || card.state;
    const sec = el("section", { className: "card" });
    const kids = [el("div", { className: "row" }, [el("h2", { textContent: card.title }), el("span", { className: "chip", textContent: label })])];
    if (isQuestion) {
      kids.push(el("p", { textContent: card.question }));
      if (card.state === "ready" && !waiting) {
        kids.push(el("ul", {}, (card.options || []).map((o) => el("li", {}, [el("b", { textContent: o.label }), o.description ? " — " + o.description : ""]))));
        const noteBox = el("textarea", { rows: 2, placeholder: "Note (optional)" });
        kids.push(noteBox, answerRow(card, noteBox, sec));
      }
    } else kids.push(el("div", { className: "row" }, [el("a", { href: card.preview, target: "_blank", rel: "noopener", textContent: "Open preview" }), el("a", { href: card.pr, target: "_blank", rel: "noopener", textContent: "PR" })]));
    if (!isQuestion && card.state === "ready" && !waiting) {
      const ticks = store.get(tickKey(card), []);
      kids.push(el("ol", {}, card.steps.map((_, i) => stepItem(card, i, ticks))));
      if (card.uncovered) kids.push(el("p", { className: "muted", textContent: "Checks couldn't cover: " + card.uncovered }));
      if (card.picked) kids.push(el("p", { className: "muted", textContent: "I picked: " + card.picked }));
      const noteBox = el("textarea", { rows: 2, placeholder: "What should change? (needed for Change or Drop)" });
      kids.push(noteBox, verdictRow(card, ticks, noteBox, sec));
    }
    const thread = mine.map((e) => ({ at: e.at, who: "You", text: e.kind === "verdict" ? e.verdict.toUpperCase() + (e.text ? ": " + e.text : "") : e.kind === "answer" ? "ANSWER: " + e.answer + (e.text ? " — " + e.text : "") : e.text })).concat((card.replies || []).map((r) => ({ at: r.at, who: "Orchestrator", text: r.text }))).sort((a, b) => String(a.at).localeCompare(String(b.at)));
    kids.push(el("div", { className: "msgs" }, thread.map((m) => el("p", {}, [el("b", { textContent: m.who + ": " }), m.text]))));
    const ask = el("input", { placeholder: "Message the orchestrator about this PR" });
    kids.push(el("div", { className: "row" }, [ask, el("button", { textContent: "Send", disabled: saving, onclick: () => { const t = ask.value.trim(); if (t) queue({ lap: card.lap, round: card.round, kind: "message", text: t }, sec); } })]));
    sec.append(...kids);
    return sec;
  }

  function summaryNode(sm) {
    const list = (head, items) => items.length ? [el("h3", { textContent: head + " (" + items.length + ")" }), el("ul", {}, items)] : [];
    const merged = (sm.merged || []).map((m) => el("li", {}, [el("a", { href: m.pr, target: "_blank", rel: "noopener", textContent: m.title }), m.watch ? " · watch for: " + m.watch : ""]));
    return el("section", { className: "card" }, [el("h2", { textContent: "Run finished" }), el("p", { className: "muted", textContent: (sm.built || 0) + " laps built" + (sm.at ? " · " + new Date(sm.at).toLocaleString() : "") }), ...list("To test", (sm.toTest || []).map((t) => el("li", { textContent: t }))), ...list("Questions for you", (sm.questions || []).map((t) => el("li", { textContent: t }))), ...list("Merged without a test", merged)]);
  }

  function render() {
    const cards = board.cards || [];
    $("sub").textContent = cards.length ? cards.length + " on the board" : "Nothing to test right now.";
    $("summary").replaceChildren(board.summary ? summaryNode(board.summary) : "");
    $("cards").replaceChildren(...cards.map(cardNode));
    $("doneList").replaceChildren(...(board.done || []).map((d) => el("li", {}, [d.pr ? el("a", { href: d.pr, target: "_blank", rel: "noopener", textContent: d.title }) : d.title, " · " + d.outcome + (d.watch ? " · watch for: " + d.watch : "")])));
    $("done").hidden = !(board.done || []).length;
  }

  async function boot() {
    try { board = (await loadJson("board.json")).data; const o = await loadJson("owner.json"); owner = o.data; ownerSha = o.hash; }
    catch { $("sub").textContent = "Couldn't load the board. Ask the orchestrator in chat."; return; }
    render();
    try { api = (window.claude && (await window.claude.use("artifact"))) || null; } catch { api = null; }
    try { const c = window.claude && (await window.claude.use("comments")); if (c && (await c.canSendToClaude()) === "available") comments = c; } catch { comments = null; }
    sendPending();
  }
  boot();
})();
</script>
```
