{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const L = window.LESSONS, PASS = 70, KEY = "hoc-tieng-trung-v2";
const app = $("#app"), head = $("#head");

/* ---------- lưu tiến độ ---------- */
let S = { name: "", res: {}, steps: {}, known: [] };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const passed = id => (S.res[id]?.best || 0) >= PASS;
const unlocked = i => i === 0 || passed(L[i - 1].id);
const markStep = (id, st) => { const a = S.steps[id] || (S.steps[id] = []); if (!a.includes(st)) { a.push(st); save(); } };
const known = new Set(S.known);

/* ---------- từ điển ---------- */
const DICT = [];
L.forEach((l, i) => (l.words || []).forEach(w => { if (!DICT.some(d => d.zh === w[0])) DICT.push({ zh: w[0], py: w[1], vi: w[2], li: i }); }));

/* ---------- âm thanh ---------- */
let voice = null, voicesReady = false;
const pickVoice = () => { try { const v = speechSynthesis.getVoices(); if (v.length) voicesReady = true; voice = v.find(x => /zh[-_]CN/i.test(x.lang)) || v.find(x => /^zh/i.test(x.lang)) || v.find(x => /cmn/i.test(x.lang)) || null; } catch (e) {} };
try { pickVoice(); speechSynthesis.onvoiceschanged = () => { pickVoice(); if (!location.hash) render(); }; } catch (e) {}
const utter = (t, o = {}) => { const u = new SpeechSynthesisUtterance(t); u.lang = "zh-CN"; u.rate = o.rate || 0.75; u.pitch = o.pitch || 1; if (voice) u.voice = voice; return u; };
const speak = (t, o) => { try { speechSynthesis.cancel(); speechSynthesis.speak(utter(t, o)); } catch (e) { toast("Máy này chưa phát được âm thanh"); } };
const speakAll = items => { try { speechSynthesis.cancel(); items.forEach(it => speechSynthesis.speak(utter(it.t, it))); } catch (e) {} };
const noVoice = () => !("speechSynthesis" in window) || (voicesReady && !voice);

/* ---------- tiện ích ---------- */
let toastT;
function toast(m) { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); } t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
const now = () => { const d = new Date(), p = n => String(n).padStart(2, "0"); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const lessonName = i => `Bài ${i + 1}: ${L[i].title}`;
const SPK = { A: { pitch: 1.0 }, B: { pitch: 1.35 } };

/* ---------- điều hướng ---------- */
let cur = { i: -1, step: 0 };
window.addEventListener("hashchange", render);
$("#nav").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { location.hash = b.dataset.go; if (!b.dataset.go) render(); } });
function setNav(v) { for (const b of $("#nav").children) b.setAttribute("aria-current", b.dataset.go === v); }
function render() {
  try { speechSynthesis.cancel(); } catch (e) {}
  const h = location.hash.slice(1);
  window.scrollTo(0, 0);
  if (h.startsWith("bai-")) { const i = L.findIndex(l => l.id === h.slice(4)); if (i >= 0 && unlocked(i)) { if (cur.i !== i) cur = { i, step: 0 }; setNav(""); return lessonView(); } }
  cur.i = -1;
  if (h === "on-tap") { setNav(h); return reviewView(); }
  if (h === "tra-tu") { setNav(h); return dictView(); }
  if (h === "ket-qua") { setNav(h); return resultsView(); }
  setNav(""); homeView();
}

/* ---------- trang chủ: lộ trình ---------- */
function homeView() {
  const done = L.filter(l => passed(l.id)).length;
  head.innerHTML = `<h1><span class="zh">学中文</span>Học tiếng Trung</h1><p>${S.name ? "Chào " + esc(S.name) + "! " : ""}Đã xong ${done}/${L.length} bài. Đạt từ ${PASS}% bài kiểm tra để mở bài tiếp theo.</p><div class="prog"><i style="width:${done / L.length * 100}%"></i></div>`;
  let html = noVoice() ? `<div class="warn">Máy này chưa có giọng đọc tiếng Trung nên chưa nghe được phát âm. Trên Android: Cài đặt › Ngôn ngữ › Chuyển văn bản thành giọng nói, tải thêm tiếng Trung. Trên iPhone: Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Trung.</div>` : "";
  let part = "";
  L.forEach((l, i) => {
    if (l.part !== part) { html += (part ? "</ul>" : "") + `<div class="part">${esc(l.part)}</div><ul class="trail">`; part = l.part; }
    const ok = passed(l.id), op = unlocked(i), r = S.res[l.id];
    const cls = ok ? "done" : op ? "open" : "lock";
    const badge = ok ? `${r.best}%` : op ? (r ? `${r.best}% · làm lại` : "Học ngay") : "🔒";
    html += `<li><button class="ls ${cls}" data-i="${i}" ${op ? "" : 'aria-disabled="true"'}><span class="seal">${ok ? '<span class="zh">好</span>' : i + 1}</span><span><b>${esc(l.title)}</b><span class="d">${esc(l.desc)}</span></span><span class="badge">${badge}</span></button></li>`;
  });
  app.innerHTML = html + "</ul>";
  app.querySelectorAll(".ls").forEach(b => b.onclick = () => { const i = +b.dataset.i; if (unlocked(i)) location.hash = "bai-" + L[i].id; else toast("Hãy hoàn thành bài trước để mở bài này"); });
}

/* ---------- bài học ---------- */
function lessonView() {
  const l = L[cur.i];
  const steps = l.type === "pron" ? ["Học", "Luyện nghe"] : ["Từ mới", "Hội thoại", "Tập viết", "Kiểm tra"];
  head.innerHTML = `<button class="back" id="back">← Lộ trình</button><h1>${esc(lessonName(cur.i))}</h1><p>${esc(l.desc)}</p>`;
  $("#back").onclick = () => location.hash = "";
  const fin = S.steps[l.id] || [];
  app.innerHTML = `<div class="steps" role="tablist">${steps.map((s, k) => `<button data-k="${k}" aria-current="${k === cur.step}" class="${fin.includes(k) || (k === steps.length - 1 && passed(l.id)) ? "fin" : ""}">${k + 1}. ${s}</button>`).join("")}</div><section id="st"></section>`;
  app.querySelector(".steps").onclick = e => { const b = e.target.closest("button"); if (b) { cur.step = +b.dataset.k; lessonView(); } };
  const st = $("#st"), last = steps.length - 1;
  const nextBtn = () => cur.step < last ? `<div class="row c" style="margin-top:22px"><button class="btn p" id="nx">Tiếp: ${steps[cur.step + 1]} →</button></div>` : "";
  if (l.type === "pron") {
    if (cur.step === 0) { pronLearn(st, l); st.insertAdjacentHTML("beforeend", nextBtn()); markStep(l.id, 0); }
    else runQuiz(st, pronQuestions(l), (sc, miss) => finishLesson(st, sc, miss));
  } else {
    if (cur.step === 0) { wordsStep(st, l); st.insertAdjacentHTML("beforeend", nextBtn()); markStep(l.id, 0); }
    if (cur.step === 1) { talkStep(st, l); st.insertAdjacentHTML("beforeend", nextBtn()); markStep(l.id, 1); }
    if (cur.step === 2) { writeStep(st, l); st.insertAdjacentHTML("beforeend", nextBtn()); }
    if (cur.step === 3) runQuiz(st, vocabQuestions(l.words.map(w => ({ zh: w[0], py: w[1], vi: w[2] })), 8), (sc, miss) => finishLesson(st, sc, miss));
  }
  const nx = $("#nx"); if (nx) nx.onclick = () => { cur.step++; lessonView(); window.scrollTo(0, 0); };
}

/* phát âm: phần học */
function toneSvg(t) {
  const grid = [10, 26, 42, 58, 74].map(y => `<line x1="0" x2="100" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1"/>`).join("");
  const mark = t.pts ? `<polyline points="${t.pts}" fill="none" stroke="var(--red)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="50" cy="58" r="6" fill="var(--red)"/>`;
  return `<svg viewBox="0 0 100 85" preserveAspectRatio="none" aria-hidden="true">${grid}${mark}</svg>`;
}
function pronTable(groups) {
  return groups.map(([g, rows]) => `<h3>${esc(g)}</h3><table class="ptab"><tbody>${rows.map(r => `<tr data-say="${esc(r[1])}"><td class="k">${esc(r[0])}</td><td class="zh">${esc(r[1])}</td><td class="py">${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table>`).join("");
}
function pronLearn(st, l) {
  if (l.id === "p1") {
    const T = window.TONES, base = window.TONE_SETS[0];
    st.innerHTML = `<p>Tiếng Trung có <b>4 thanh điệu</b> và một <b>thanh nhẹ</b>. Cùng một âm “ma” nhưng đổi thanh là đổi nghĩa. Bấm vào từng ô để nghe.</p>
    <div class="tone">${T.map((t, k) => `<button class="tc" data-say="${esc(base[k][0])}">${toneSvg(t)}<span class="zh">${esc(base[k][0])}</span><b>${esc(base[k][1])}</b><div class="small mute">${esc(base[k][2])}</div></button>`).join("")}</div>
    ${T.map(t => `<div class="ttip"><b>${esc(t.name)}.</b> ${esc(t.tip)}</div>`).join("")}
    <h3>Luyện theo dãy</h3><p class="small mute">Bấm “Nghe cả dãy”, rồi đọc to theo.</p>
    <div class="sets">${window.TONE_SETS.map((s, k) => `<div class="set">${s.map(w => `<button data-say="${esc(w[0])}"><span class="zh">${esc(w[0])}</span><small>${esc(w[1])}</small></button>`).join("")}<button data-seq="${k}" class="small">▶ Nghe cả dãy</button></div>`).join("")}</div>
    <h3>Biến điệu cần nhớ</h3>${window.TONE_RULES.map(r => `<div class="ttip"><b>${esc(r[0])}:</b> ${esc(r[1])} <span class="mute">Ví dụ: ${esc(r[2])}</span></div>`).join("")}`;
  } else if (l.id === "p2") {
    st.innerHTML = `<p>Phụ âm đầu (thanh mẫu) đứng đầu âm tiết. Chú ý các cặp <b>bật hơi</b> và <b>không bật hơi</b>: b/p, d/t, g/k, j/q, zh/ch, z/c. Để tờ giấy trước miệng: âm bật hơi sẽ làm giấy rung. Bấm vào từng dòng để nghe.</p>${pronTable(window.INITIALS)}`;
  } else {
    st.innerHTML = `<p>Vần (vận mẫu) là phần sau phụ âm đầu. Phân biệt kỹ <b>-n</b> và <b>-ng</b> (an/ang, en/eng, in/ing). Bấm vào từng dòng để nghe.</p>${pronTable(window.FINALS)}
    <div class="ttip">Khi viết: ü sau j, q, x, y viết thành u (ju, qu, xu, yu) nhưng vẫn đọc là ü. Âm tiết không có phụ âm đầu thì thêm y hoặc w: i → yi, u → wu, ü → yu.</div>`;
  }
  st.onclick = e => {
    const s = e.target.closest("[data-say]"); if (s) return speak(s.dataset.say);
    const q = e.target.closest("[data-seq]"); if (q) speakAll(window.TONE_SETS[+q.dataset.seq].map(w => ({ t: w[0] })));
  };
}
const flat = groups => groups.flatMap(g => g[1]);
function pronQuestions(l) {
  const qs = [];
  if (l.id === "p1") {
    const T = window.TONES.slice(0, 4);
    shuffle(window.TONE_POOL).slice(0, 10).forEach(([zh, py, tn]) => qs.push({
      prompt: `<div class="ask">Nghe và chọn thanh điệu</div>`, say: zh, auto: true,
      options: T.map(t => ({ html: `Thanh ${t.n} <b>${t.mark}</b>`, ok: t.n === tn })),
      reveal: `${zh} — ${py}`, miss: `${zh} ${py} (thanh ${tn})`
    }));
  } else {
    const isI = l.id === "p2";
    const rows = isI ? flat(window.INITIALS) : flat(window.FINALS).filter(r => r[0] !== "-i");
    const keys = rows.map(r => r[0]);
    shuffle(rows).slice(0, 10).forEach(r => {
      const k = r[0];
      const [zh, py] = isI ? pick(window.INITIAL_POOL[k]) : [r[1], r[2]];
      const conf = ((isI ? window.INITIAL_CONFUSE : window.FINAL_CONFUSE)[k] || "").split(" ").filter(x => x && keys.includes(x) && x !== k);
      const opts = [k, ...conf.slice(0, 3)];
      for (const x of shuffle(keys)) { if (opts.length >= 4) break; if (!opts.includes(x)) opts.push(x); }
      qs.push({
        prompt: `<div class="ask">Nghe và chọn ${isI ? "phụ âm đầu" : "vần"}</div>`, say: zh, auto: true,
        options: shuffle(opts).map(o => ({ html: `<b style="font-size:22px">${esc(o)}</b>`, ok: o === k })),
        reveal: `${zh} — ${py}`, miss: `${zh} ${py} (${isI ? "phụ âm" : "vần"} ${k})`
      });
    });
  }
  return qs;
}

/* từ vựng */
function wordsStep(st, l) {
  st.innerHTML = `<div class="row" style="justify-content:space-between"><p style="margin:0">${l.words.length} từ mới. Bấm vào từ để nghe, đọc to theo 2–3 lần.</p><button class="btn" id="all">▶ Nghe tất cả</button></div>
  <div class="words" style="margin-top:12px">${l.words.map(w => `<button class="w" data-say="${esc(w[0])}"><span class="zh">${esc(w[0])}</span><span class="py">${esc(w[1])}</span><div class="vi">${esc(w[2])}</div></button>`).join("")}</div>`;
  st.onclick = e => { const s = e.target.closest("[data-say]"); if (s) speak(s.dataset.say); };
  $("#all").onclick = () => speakAll(l.words.map(w => ({ t: w[0] })));
}
function talkStep(st, l) {
  st.innerHTML = `<div class="row"><label class="chk"><input type="checkbox" id="spy" checked> Hiện pinyin</label><label class="chk"><input type="checkbox" id="svi" checked> Hiện nghĩa</label><button class="btn" id="play" style="margin-left:auto">▶ Nghe cả đoạn</button></div>
  <p class="small mute">Bấm vào từng câu để nghe. Khi đã quen, tắt pinyin và nghĩa rồi tự đọc.</p>
  <div class="talk" id="talk">${l.talk.map(t => `<button class="bub ${t[0]}" data-say="${esc(t[1])}" data-s="${t[0]}"><span class="zh">${esc(t[1])}</span><span class="py">${esc(t[2])}</span><span class="vi">${esc(t[3])}</span></button>`).join("")}</div>`;
  const tk = $("#talk");
  $("#spy").onchange = e => tk.classList.toggle("hide-py", !e.target.checked);
  $("#svi").onchange = e => tk.classList.toggle("hide-vi", !e.target.checked);
  tk.onclick = e => { const b = e.target.closest(".bub"); if (b) speak(b.dataset.say, SPK[b.dataset.s]); };
  $("#play").onclick = () => speakAll(l.talk.map(t => Object.assign({ t: t[1] }, SPK[t[0]])));
}
const gridBg = `<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="var(--line)" stroke-width=".6" stroke-dasharray="2 2"><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/></g></svg>`;
function writeStep(st, l) {
  let ci = 0, writer = null, doneSet = new Set();
  st.innerHTML = `<p>Xem thứ tự nét, sau đó tự viết bằng ngón tay hoặc chuột lên ô. Viết sai nét, app sẽ gợi ý.</p>
  <div class="charpick">${l.write.map((c, k) => `<button data-k="${k}" class="zh">${esc(c[0])}</button>`).join("")}</div>
  <div class="q"><div id="winfo" style="margin-top:12px"></div></div>
  <div class="grid">${gridBg}<div id="hw"></div></div>
  <div class="row c"><button class="btn" id="wa">▶ Xem cách viết</button><button class="btn p" id="wq">✍ Tự viết</button><button class="btn" id="ws">🔊 Nghe</button></div>
  <p class="small mute" id="wmsg" style="text-align:center"></p>`;
  const show = k => {
    ci = k; const c = l.write[k];
    st.querySelectorAll(".charpick button").forEach(b => b.setAttribute("aria-current", +b.dataset.k === k));
    $("#winfo").innerHTML = `<b style="color:var(--red2);font-size:20px">${esc(c[1])}</b> · ${esc(c[2])}`;
    $("#wmsg").textContent = "";
    const box = $("#hw"); box.innerHTML = "";
    if (!window.HanziWriter) { box.innerHTML = `<p class="small mute" style="padding:20px">Chưa tải được phần tập viết.</p>`; return; }
    const size = box.clientWidth || 260;
    const dark = getComputedStyle(document.body).color;
    writer = HanziWriter.create(box, c[0], {
      width: size, height: size, padding: 12, showOutline: true, strokeColor: dark, outlineColor: "rgba(160,120,110,.28)", drawingColor: "#cf2a1f", highlightColor: "#f2b705",
      strokeAnimationSpeed: 1, delayBetweenStrokes: 250, showHintAfterMisses: 2,
      charDataLoader: (ch, ok, bad) => fetch("chars/" + encodeURIComponent(ch) + ".json").then(r => { if (!r.ok) throw 0; return r.json(); }).then(ok).catch(() => { $("#wmsg").textContent = "Không tải được dữ liệu nét chữ."; bad && bad(); })
    });
  };
  st.querySelector(".charpick").onclick = e => { const b = e.target.closest("button"); if (b) show(+b.dataset.k); };
  $("#wa").onclick = () => { writer?.cancelQuiz(); writer?.showCharacter(); writer?.animateCharacter(); speak(l.write[ci][0]); };
  $("#ws").onclick = () => speak(l.write[ci][0]);
  $("#wq").onclick = () => {
    if (!writer) return; $("#wmsg").textContent = "Viết từng nét theo đúng thứ tự…";
    writer.quiz({ onComplete: s => {
      doneSet.add(ci);
      $("#wmsg").textContent = s.totalMistakes ? `Xong! Sai ${s.totalMistakes} lần, viết lại để nhớ hơn nhé.` : "Tuyệt vời, viết đúng hết! 好！";
      speak(l.write[ci][0]);
      if (doneSet.size === l.write.length) { markStep(l.id, 2); toast("Đã tập viết đủ các chữ của bài"); }
    } });
  };
  show(0);
}
function vocabQuestions(words, n) {
  const pool = words.length >= 4 ? words : DICT;
  const kinds = ["zh2vi", "listen", "vi2zh", "zh2py"];
  return shuffle(words).slice(0, n).map((w, k) => {
    const kind = kinds[k % 4];
    const others = shuffle(pool.filter(o => o.zh !== w.zh && o.vi !== w.vi && o.py !== w.py)).slice(0, 3);
    const opts = shuffle([w, ...others]);
    const zhOpt = o => `<span class="zh">${esc(o.zh)}</span>`;
    const base = { reveal: `${w.zh} — ${w.py} — ${w.vi}`, miss: `${w.zh} ${w.py} (${w.vi})` };
    if (kind === "zh2vi") return { ...base, prompt: `<div class="small mute">Từ này nghĩa là gì?</div><span class="zh big">${esc(w.zh)}</span>`, say: w.zh, options: opts.map(o => ({ html: esc(o.vi), ok: o === w })) };
    if (kind === "listen") return { ...base, prompt: `<div class="ask">Nghe và chọn chữ đúng</div>`, say: w.zh, auto: true, options: opts.map(o => ({ html: zhOpt(o), ok: o === w })) };
    if (kind === "vi2zh") return { ...base, prompt: `<div class="small mute">Chọn chữ Hán có nghĩa:</div><div class="ask">${esc(w.vi)}</div>`, options: opts.map(o => ({ html: zhOpt(o), ok: o === w })) };
    return { ...base, prompt: `<div class="small mute">Pinyin đúng là?</div><span class="zh big">${esc(w.zh)}</span>`, say: w.zh, options: opts.map(o => ({ html: esc(o.py), ok: o === w })) };
  });
}

/* ---------- bộ máy kiểm tra ---------- */
function runQuiz(el, qs, onEnd) {
  let k = 0, score = 0; const miss = [];
  const show = () => {
    const q = qs[k];
    el.innerHTML = `<div class="q"><div class="small mute">Câu ${k + 1}/${qs.length} · đúng ${score}</div><div class="meter"><i style="width:${k / qs.length * 100}%"></i></div>
    ${q.prompt}${q.say ? `<button class="btn" id="qs">🔊 Nghe ${q.auto ? "lại" : ""}</button>` : ""}
    <div class="opts">${q.options.map((o, j) => `<button class="opt" data-j="${j}">${o.html}</button>`).join("")}</div>
    <p id="qr" class="mute" style="min-height:26px;margin:12px 0 0"></p>
    <div class="row c"><button class="btn p" id="qn" hidden>${k + 1 < qs.length ? "Câu tiếp →" : "Xem kết quả"}</button></div></div>`;
    if (q.say) { $("#qs").onclick = () => speak(q.say); if (q.auto) setTimeout(() => speak(q.say), 250); }
    let done = false;
    el.querySelector(".opts").onclick = e => {
      const b = e.target.closest(".opt"); if (!b || done) return; done = true;
      const ok = q.options[+b.dataset.j].ok;
      if (ok) score++; else miss.push(q.miss);
      el.querySelectorAll(".opt").forEach((o, j) => { if (q.options[j].ok) o.classList.add("r"); else if (o === b) o.classList.add("w"); });
      $("#qr").innerHTML = (ok ? "<b style='color:var(--ok)'>Đúng rồi!</b> " : "<b style='color:var(--red2)'>Chưa đúng.</b> ") + esc(q.reveal);
      if (q.say && !q.auto) speak(q.say);
      const n = $("#qn"); n.hidden = false; n.focus();
      n.onclick = () => { k++; if (k < qs.length) show(); else onEnd(score / qs.length, miss, qs.length, score); };
    };
  };
  show();
}
function finishLesson(st, ratio, miss) {
  const l = L[cur.i], pct = Math.round(ratio * 100);
  const r = S.res[l.id] || { best: 0, tries: 0 };
  const wasPassed = passed(l.id);
  r.best = Math.max(r.best, pct); r.last = pct; r.tries++; r.date = now(); r.wrong = miss;
  S.res[l.id] = r; save();
  const ok = pct >= PASS, nextI = cur.i + 1;
  st.innerHTML = `<div class="result ${ok ? "pass" : ""}"><div class="score">${pct}%</div>
  <h2>${ok ? (wasPassed ? "Làm tốt lắm!" : "Đạt rồi! Bài tiếp theo đã mở.") : `Chưa đạt — cần từ ${PASS}%`}</h2>
  <p class="mute">${ok ? "Bạn có thể gửi kết quả cho giáo viên." : "Xem lại phần học rồi làm lại nhé."}</p>
  ${miss.length ? `<ul class="miss"><li><b>Câu làm sai</b></li>${miss.map(m => `<li class="zh">${esc(m)}</li>`).join("")}</ul>` : ""}
  <div class="row c"><button class="btn" id="again">Làm lại</button><button class="btn p" id="send">Gửi kết quả cho giáo viên</button>${ok && nextI < L.length ? `<button class="btn ok" id="go">${esc(lessonName(nextI))} →</button>` : ""}</div></div>`;
  $("#again").onclick = () => lessonView();
  $("#send").onclick = () => sendModal(lessonReport(cur.i));
  const g = $("#go"); if (g) g.onclick = () => location.hash = "bai-" + L[nextI].id;
}

/* ---------- gửi kết quả ---------- */
function lessonReport(i) {
  return () => { const l = L[i], r = S.res[l.id];
    return `KẾT QUẢ HỌC TIẾNG TRUNG\nHọc viên: ${S.name || "(chưa nhập tên)"}\n${lessonName(i)}\nĐiểm lần này: ${r.last}% · cao nhất: ${r.best}% · ${r.best >= PASS ? "ĐẠT" : "CHƯA ĐẠT"}\nSố lần làm: ${r.tries}\nThời gian: ${r.date}${r.wrong?.length ? "\nCâu sai:\n- " + r.wrong.join("\n- ") : "\nKhông sai câu nào."}`; };
}
function allReport() {
  const lines = L.map((l, i) => { const r = S.res[l.id]; return r ? `${lessonName(i)}: ${r.best}% ${r.best >= PASS ? "✓" : "✗"} (${r.tries} lần, ${r.date})` : null; }).filter(Boolean);
  return `TIẾN ĐỘ HỌC TIẾNG TRUNG\nHọc viên: ${S.name || "(chưa nhập tên)"}\nĐã đạt: ${L.filter(l => passed(l.id)).length}/${L.length} bài\nNgày gửi: ${now()}\n\n${lines.join("\n") || "Chưa làm bài kiểm tra nào."}`;
}
function sendModal(make) {
  const m = document.createElement("div"); m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
  m.innerHTML = `<div><h2 style="margin-top:0">Gửi kết quả cho giáo viên</h2>
  <label for="nm" class="small">Tên của bạn</label><input id="nm" value="${esc(S.name)}" placeholder="Ví dụ: Nguyễn Lan" autocomplete="name">
  <p class="small mute">Bấm “Sao chép”, rồi dán vào Zalo hoặc Messenger gửi cho giáo viên.</p>
  <textarea id="rt" readonly></textarea>
  <div class="row" style="margin-top:12px"><button class="btn p" id="cp">Sao chép</button>${navigator.share ? `<button class="btn" id="sh">Chia sẻ…</button>` : ""}<button class="btn" id="cl" style="margin-left:auto">Đóng</button></div></div>`;
  document.body.append(m);
  const fill = () => $("#rt").value = make();
  fill(); $("#nm").focus();
  $("#nm").oninput = e => { S.name = e.target.value.trim(); save(); fill(); };
  const close = () => { m.remove(); if (!location.hash) render(); };
  $("#cl").onclick = close; m.onclick = e => { if (e.target === m) close(); };
  document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
  $("#cp").onclick = async () => {
    const t = $("#rt").value;
    try { await navigator.clipboard.writeText(t); toast("Đã sao chép. Dán vào Zalo để gửi nhé!"); }
    catch (e) { const a = $("#rt"); a.select(); try { document.execCommand("copy"); toast("Đã sao chép"); } catch (x) { toast("Hãy bôi đen đoạn chữ và sao chép"); } }
  };
  const sh = $("#sh"); if (sh) sh.onclick = () => navigator.share({ text: $("#rt").value }).catch(() => {});
}

/* ---------- ôn tập ---------- */
function reviewWords() {
  let last = 0; L.forEach((l, i) => { if (unlocked(i)) last = i; });
  return DICT.filter(w => w.li <= last);
}
function reviewView() {
  head.innerHTML = `<h1>Ôn tập</h1><p>Ôn lại từ của các bài đã mở. Chọn “Đã thuộc” để bớt gặp lại từ đó.</p>`;
  const all = reviewWords();
  if (!all.length) { app.innerHTML = `<p class="mute">Học xong phần phát âm (bài 1–3) để mở từ vựng đầu tiên.</p><div class="row"><button class="btn p" onclick="location.hash=''">Về lộ trình</button></div>`; return; }
  let mode = "new", deck = [], i = 0;
  app.innerHTML = `<div class="row" style="margin-bottom:14px"><select id="md" aria-label="Chọn từ"><option value="new">Từ chưa thuộc</option><option value="all">Tất cả từ đã mở (${all.length})</option></select><button class="btn" id="qq">Kiểm tra nhanh 10 câu</button></div>
  <div id="rv"></div>`;
  const rv = $("#rv");
  const build = () => { deck = shuffle(mode === "all" ? all : all.filter(w => !known.has(w.zh))); i = 0; card(); };
  const card = () => {
    if (!deck.length) { rv.innerHTML = `<p class="mute" style="text-align:center">Bạn đã thuộc hết từ đã mở. Chọn “Tất cả từ” để ôn lại, hoặc học bài mới.</p>`; return; }
    const w = deck[i];
    rv.innerHTML = `<div class="card" id="cd" tabindex="0" role="button" aria-label="Lật thẻ"><div class="face a"><span class="zh">${esc(w.zh)}</span><p class="small mute">Chạm để lật</p></div><div class="face b"><div class="py">${esc(w.py)}</div><div class="vi">${esc(w.vi)}</div><p class="small mute">${esc(lessonName(w.li))}</p></div></div>
    <div class="row c" style="margin-top:16px"><button class="btn" id="no">Chưa nhớ</button><button class="btn ok" id="yes">Đã thuộc ✓</button></div><p class="small mute" style="text-align:center">Thẻ ${i + 1}/${deck.length}</p>`;
    const cd = $("#cd"); const flip = () => { cd.classList.toggle("f"); if (cd.classList.contains("f")) speak(w.zh); };
    cd.onclick = flip; cd.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } };
    $("#no").onclick = () => { known.delete(w.zh); S.known = [...known]; save(); deck.push(deck.splice(i, 1)[0]); if (i >= deck.length) i = 0; card(); };
    $("#yes").onclick = () => { known.add(w.zh); S.known = [...known]; save(); if (mode === "new") { deck.splice(i, 1); if (i >= deck.length) i = 0; } else i = (i + 1) % deck.length; card(); };
  };
  $("#md").onchange = e => { mode = e.target.value; build(); };
  $("#qq").onclick = () => runQuiz(rv, vocabQuestions(all, 10), (ratio, miss) => {
    const pct = Math.round(ratio * 100);
    rv.innerHTML = `<div class="result ${pct >= PASS ? "pass" : ""}"><div class="score">${pct}%</div><h2>Kiểm tra nhanh</h2>${miss.length ? `<ul class="miss">${miss.map(m => `<li class="zh">${esc(m)}</li>`).join("")}</ul>` : "<p>Không sai câu nào!</p>"}
    <div class="row c"><button class="btn" id="bk">Về thẻ từ</button><button class="btn p" id="sd">Gửi kết quả</button></div></div>`;
    $("#bk").onclick = build;
    $("#sd").onclick = () => sendModal(() => `KIỂM TRA NHANH TIẾNG TRUNG\nHọc viên: ${S.name || "(chưa nhập tên)"}\nĐiểm: ${pct}% (10 câu)\nThời gian: ${now()}${miss.length ? "\nCâu sai:\n- " + miss.join("\n- ") : ""}`);
  });
  build();
}

/* ---------- tra từ ---------- */
function dictView() {
  head.innerHTML = `<h1>Tra từ</h1><p>${DICT.length} từ trong chương trình. Gõ chữ Hán, pinyin hoặc tiếng Việt (không dấu cũng được).</p>`;
  app.innerHTML = `<input type="search" id="sq" placeholder="Ví dụ: xin chao, ni hao, 你好" aria-label="Tìm từ"><div class="list" id="dl"></div>`;
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").toLowerCase().replace(/[\s']/g, "");
  const draw = () => {
    const q = norm($("#sq").value);
    const items = DICT.filter(w => !q || w.zh.includes($("#sq").value.trim()) || norm(w.py).includes(q) || norm(w.vi).includes(q));
    $("#dl").innerHTML = items.length ? items.map(w => `<button class="it" data-say="${esc(w.zh)}"><span class="zh">${esc(w.zh)}</span><span><small>${esc(w.py)}</small>${esc(w.vi)}<span class="small mute" style="display:block">Bài ${w.li + 1}${unlocked(w.li) ? "" : " · chưa mở"}</span></span></button>`).join("") : `<p class="mute">Không tìm thấy từ nào.</p>`;
  };
  $("#sq").oninput = draw; $("#dl").onclick = e => { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); };
  draw();
}

/* ---------- kết quả ---------- */
function resultsView() {
  head.innerHTML = `<h1>Kết quả</h1><p>Điểm cao nhất của từng bài. Gửi tổng kết cho giáo viên bằng nút bên dưới.</p>`;
  const rows = L.map((l, i) => { const r = S.res[l.id]; return `<tr><td>${esc(lessonName(i))}</td><td class="n">${r ? r.best + "%" + (r.best >= PASS ? " ✓" : "") : "—"}</td><td class="n">${r ? r.tries : 0}</td><td class="n small">${r ? esc(r.date) : ""}</td></tr>`; }).join("");
  app.innerHTML = `<label for="nm2" class="small">Tên của bạn (hiện trong kết quả gửi giáo viên)</label><input id="nm2" value="${esc(S.name)}" placeholder="Ví dụ: Nguyễn Lan" autocomplete="name">
  <div class="row" style="margin:14px 0"><button class="btn p" id="sa">Gửi tổng kết cho giáo viên</button></div>
  <div class="scroll"><table class="res"><thead><tr><th>Bài</th><th class="n">Điểm</th><th class="n">Lần làm</th><th class="n">Ngày</th></tr></thead><tbody>${rows}</tbody></table></div>
  <h3>Xóa tiến độ</h3><p class="small mute">Xóa toàn bộ điểm và bắt đầu lại từ bài 1 trên máy này.</p><div class="row"><button class="btn" id="rs">Xóa tiến độ…</button><span id="rsc" hidden><button class="btn p" id="rsy">Xóa thật</button> <button class="btn" id="rsn">Thôi</button></span></div>`;
  $("#nm2").oninput = e => { S.name = e.target.value.trim(); save(); };
  $("#sa").onclick = () => sendModal(allReport);
  $("#rs").onclick = () => { $("#rsc").hidden = false; };
  $("#rsn").onclick = () => { $("#rsc").hidden = true; };
  $("#rsy").onclick = () => { S = { name: S.name, res: {}, steps: {}, known: [] }; known.clear(); save(); toast("Đã xóa tiến độ"); resultsView(); };
}

if ("serviceWorker" in navigator && location.protocol === "https:") { navigator.serviceWorker.register("sw.js").catch(() => {}); }
render();
}
