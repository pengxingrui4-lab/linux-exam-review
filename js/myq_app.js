/**
 * 双身份开屏选单门户（pxr 我的复习 / myq 朋友的复习）与 myq《无机非金属材料》专属工作台引擎 v31
 * - 严格隔离存档：pxr 读写 cet4_ncre3_dual_state_v30（本脚本仅只读其进度用于门户卡片展示）；
 *                 myq 独占 myq_inorg_state_v1（独立 MYQSYNC1: 进度同步码）。
 * - 零回归原则：不修改 pxr 原生 app.js 内部状态与逻辑。
 */
(function () {
  "use strict";

  const PXR_STORAGE_KEY = "cet4_ncre3_dual_state_v30";
  const MYQ_STORAGE_KEY = "myq_inorg_state_v1";
  const MYQ_SYNC_PREFIX = "MYQSYNC1:";

  const BANK = window.SUBJECT_MYQ_INORG || { id: "myq_inorg", name: "无机非金属材料 · 总复习题", questions: [], categories: [], rescueOnePager: [] };
  const ALL_QS = Array.isArray(BANK.questions) ? BANK.questions : [];
  const QMAP = new Map(ALL_QS.map((q) => [Number(q.id), q]));

  const TYPE_LABELS = { single: "选择题", fill: "填空题", judge: "判断题" };
  const TYPE_COLORS = { single: "is-single", fill: "is-fill", judge: "is-judge" };

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function makeDefaultMyqState() {
    return {
      view: "hub", // hub | single | fill | judge | all | onepager
      mode: "practice", // practice | study | exam
      statusFilter: "all", // all | todo | wrong | mastered
      categoryFilter: "all",
      deckIds: ALL_QS.map((q) => q.id),
      currentIndex: 0,
      records: {}, // { [id]: { status: 'correct'|'partial'|'wrong', score, maxScore, selectedIds?, slotValues?, reasonDraft?, details? } }
      everMastered: {}, // { [id]: true }
      wrongBook: {}, // { [id]: true }
      optionOrders: {}, // { [id]: ['B','A','D','C'] }
      spoilerRevealed: {}, // { [id]: true } for Q4 diagram title corner
      onePagerMasked: false,
      onePagerRevealed: {},
      examSubmitted: false,
      examElapsedSec: 0,
      shuffleOptions: true,
      searchOpen: false,
      searchQuery: "",
      examTimerId: null
    };
  }

  let activeProfile = "gate"; // gate | pxr | myq
  let myq = makeDefaultMyqState();
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("mobile-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(nextTheme) {
    const t = nextTheme === "light" ? "light" : "dark";
    document.documentElement.classList.add("is-theme-switching");
    document.documentElement.setAttribute("data-theme", t);
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", t === "light" ? "#f4f7f8" : (activeProfile === "myq" ? "#0b1416" : "#0b101b"));
    const lblText = t === "light" ? "🌙 夜间深色" : "☀ 晨读亮色";
    const icoText = t === "light" ? "🌙" : "☀";
    ["pg-theme-lbl", "myq-theme-lbl"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = lblText;
    });
    ["pg-theme-ico", "myq-theme-ico"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = icoText;
    });
    const pxrBtn = document.getElementById("btn-toggle-theme");
    if (pxrBtn) {
      const ld = pxrBtn.querySelector(".label-desktop");
      const lm = pxrBtn.querySelector(".label-mobile");
      if (ld) ld.textContent = lblText;
      if (lm) lm.textContent = icoText;
    }
    // Sync theme preference safely into pxr localStorage ONLY if it already exists, and into myq
    try {
      const rawPxr = localStorage.getItem(PXR_STORAGE_KEY);
      if (rawPxr) {
        const parsed = JSON.parse(rawPxr);
        if (parsed && typeof parsed === "object" && parsed.theme !== t) {
          parsed.theme = t;
          localStorage.setItem(PXR_STORAGE_KEY, JSON.stringify(parsed));
        }
      }
    } catch (_) {}
    void document.documentElement.offsetHeight;
    requestAnimationFrame(() => document.documentElement.classList.remove("is-theme-switching"));
  }

  function loadMyqState() {
    try {
      const raw = localStorage.getItem(MYQ_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      if (["hub", "single", "fill", "judge", "all", "onepager"].includes(saved.view)) myq.view = saved.view;
      if (["practice", "study", "exam"].includes(saved.mode)) myq.mode = saved.mode;
      if (saved.records && typeof saved.records === "object") myq.records = saved.records;
      if (saved.everMastered && typeof saved.everMastered === "object") myq.everMastered = saved.everMastered;
      if (saved.wrongBook && typeof saved.wrongBook === "object") myq.wrongBook = saved.wrongBook;
      if (saved.optionOrders && typeof saved.optionOrders === "object") myq.optionOrders = saved.optionOrders;
      if (saved.spoilerRevealed && typeof saved.spoilerRevealed === "object") myq.spoilerRevealed = saved.spoilerRevealed;
      if (typeof saved.onePagerMasked === "boolean") myq.onePagerMasked = saved.onePagerMasked;
      if (saved.onePagerRevealed && typeof saved.onePagerRevealed === "object") myq.onePagerRevealed = saved.onePagerRevealed;
      if (Array.isArray(saved.deckIds) && saved.deckIds.length) {
        const valid = saved.deckIds.filter((id) => QMAP.has(Number(id)));
        if (valid.length) myq.deckIds = valid;
      }
      myq.currentIndex = Math.max(0, Math.min(Number(saved.currentIndex) || 0, Math.max(0, myq.deckIds.length - 1)));
      if (saved.theme === "light" || saved.theme === "dark") {
        if (activeProfile === "myq") applyTheme(saved.theme);
      }
    } catch (_) {}
  }

  function saveMyqState() {
    try {
      const payload = {
        view: myq.view,
        mode: myq.mode === "exam" ? "practice" : myq.mode,
        records: myq.records,
        everMastered: myq.everMastered,
        wrongBook: myq.wrongBook,
        optionOrders: myq.optionOrders,
        spoilerRevealed: myq.spoilerRevealed,
        onePagerMasked: myq.onePagerMasked,
        onePagerRevealed: myq.onePagerRevealed,
        deckIds: myq.deckIds,
        currentIndex: myq.currentIndex,
        theme: getTheme()
      };
      localStorage.setItem(MYQ_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  /* ==================== 只读读取 pxr 进度（绝不污染 pxr 数据） ==================== */
  function readPxrSummarySafe() {
    const total = 855; // 556 CET-4 + 299 NCRE-3
    try {
      const raw = localStorage.getItem(PXR_STORAGE_KEY);
      if (!raw) return { done: 0, total };
      const s = JSON.parse(raw);
      if (!s || typeof s !== "object") return { done: 0, total };
      const countSlashed = (obj) => Object.values(obj || {}).filter((v) => v === "slashed").length;
      const countMastered = (bank) => Object.values((bank && bank.everMastered) || {}).filter(Boolean).length;
      const cet4V = countSlashed(s.cet4 && s.cet4.vocab && s.cet4.vocab.statusByNo);
      const cet4S = countSlashed(s.cet4 && s.cet4.spoken && s.cet4.spoken.statusByNo);
      const cet4Q = countMastered(s.cet4 && s.cet4.bank);
      const ncreL = countSlashed(s.ncre3 && s.ncre3.lab && s.ncre3.lab.statusByNo);
      const ncreA = countSlashed(s.ncre3 && s.ncre3.app20 && s.ncre3.app20.statusByNo);
      const ncreQ = countMastered(s.ncre3 && s.ncre3.bank);
      const done = Math.min(total, cet4V + cet4S + cet4Q + ncreL + ncreA + ncreQ);
      return { done, total };
    } catch (_) {
      return { done: 0, total };
    }
  }

  function computeMyqMetrics() {
    let singleTotal = 0, singleDone = 0;
    let fillTotal = 0, fillDone = 0;
    let judgeTotal = 0, judgeDone = 0;
    let wrongCount = 0, answeredCount = 0, fullCount = 0;

    ALL_QS.forEach((q) => {
      const mastered = Boolean(myq.everMastered[q.id]);
      const rec = myq.records[q.id];
      if (q.type === "single") { singleTotal += 1; if (mastered) singleDone += 1; }
      else if (q.type === "fill") { fillTotal += 1; if (mastered) fillDone += 1; }
      else if (q.type === "judge") { judgeTotal += 1; if (mastered) judgeDone += 1; }

      if (myq.wrongBook[q.id]) wrongCount += 1;
      if (rec && rec.status) {
        answeredCount += 1;
        if (rec.status === "correct") fullCount += 1;
      }
    });

    const total = ALL_QS.length;
    const totalDone = singleDone + fillDone + judgeDone;
    const pct = total > 0 ? Math.round((totalDone / total) * 100) : 0;
    const acc = answeredCount > 0 ? Math.round((fullCount / answeredCount) * 100) : null;
    return {
      total, totalDone, pct, acc, wrongCount, answeredCount,
      singleTotal, singleDone, fillTotal, fillDone, judgeTotal, judgeDone
    };
  }

  function updateGateCards() {
    const pxrSum = readPxrSummarySafe();
    const myqM = computeMyqMetrics();
    const pTxt = document.getElementById("pg-stat-pxr");
    const pBar = document.getElementById("pg-bar-pxr");
    const mTxt = document.getElementById("pg-stat-myq");
    const mBar = document.getElementById("pg-bar-myq");
    if (pTxt) pTxt.textContent = `${pxrSum.done} / ${pxrSum.total}`;
    if (pBar) pBar.style.width = `${Math.min(100, Math.round((pxrSum.done / Math.max(1, pxrSum.total)) * 100))}%`;
    if (mTxt) mTxt.textContent = `${myqM.totalDone} / ${myqM.total}`;
    if (mBar) mBar.style.width = `${myqM.pct}%`;
  }

  /* ==================== 身份切换路由（gate <-> pxr <-> myq） ==================== */
  function setProfile(next, updateUrl) {
    stopMyqExamTimer();
    try {
      if (typeof window.speechSynthesis !== "undefined") window.speechSynthesis.cancel();
    } catch (_) {}
    closeMyqSheet();
    const valid = next === "pxr" || next === "myq" ? next : "gate";
    activeProfile = valid;
    document.documentElement.setAttribute("data-profile", valid);
    if (valid === "myq") {
      document.documentElement.setAttribute("data-subject", "myq");
    } else if (valid === "pxr") {
      try {
        const raw = localStorage.getItem(PXR_STORAGE_KEY);
        const s = raw ? JSON.parse(raw) : null;
        const subj = s && (s.activeSubject === "ncre3" || s.activeSubject === "cet4") ? s.activeSubject : "cet4";
        document.documentElement.setAttribute("data-subject", subj);
      } catch (_) {
        document.documentElement.setAttribute("data-subject", "cet4");
      }
      // Trigger pxr layout resize recalibration
      window.dispatchEvent(new Event("resize"));
    }

    if (updateUrl && history.replaceState) {
      const url = new URL(location.href);
      if (valid === "gate") url.searchParams.delete("profile");
      else url.searchParams.set("profile", valid);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }

    applyTheme(getTheme());
    if (valid === "gate") updateGateCards();
    if (valid === "myq") renderMyq();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ==================== myq 计时器 ==================== */
  function stopMyqExamTimer() {
    if (myq.examTimerId) {
      clearInterval(myq.examTimerId);
      myq.examTimerId = null;
    }
  }

  function startMyqExamTimer() {
    stopMyqExamTimer();
    myq.examTimerId = setInterval(() => {
      if (activeProfile !== "myq" || myq.mode !== "exam" || myq.examSubmitted) {
        stopMyqExamTimer();
        return;
      }
      myq.examElapsedSec += 1;
      const t1 = document.getElementById("myq-exam-timer-val");
      const t2 = document.getElementById("myq-card-timer-val");
      const txt = formatSec(myq.examElapsedSec);
      if (t1) t1.textContent = txt;
      if (t2) t2.textContent = txt;
    }, 1000);
  }

  /* ==================== myq 题库组卷与筛选 ==================== */
  function buildMyqDeck(targetView, opts) {
    const o = opts || {};
    myq.view = targetView;
    if (o.statusFilter) myq.statusFilter = o.statusFilter;
    if (o.categoryFilter) myq.categoryFilter = o.categoryFilter;

    let pool = ALL_QS.slice();
    if (targetView === "single" || targetView === "fill" || targetView === "judge") {
      pool = pool.filter((q) => q.type === targetView);
    }
    if (myq.categoryFilter !== "all") {
      pool = pool.filter((q) => q.category === myq.categoryFilter);
    }
    if (myq.statusFilter === "todo") {
      pool = pool.filter((q) => !myq.everMastered[q.id]);
    } else if (myq.statusFilter === "wrong") {
      pool = pool.filter((q) => Boolean(myq.wrongBook[q.id]));
    } else if (myq.statusFilter === "mastered") {
      pool = pool.filter((q) => Boolean(myq.everMastered[q.id]));
    }

    if (o.randomLimit && pool.length > o.randomLimit) {
      pool = window.ReviewGrader.shuffleArray(pool).slice(0, o.randomLimit);
    } else if (o.shuffle) {
      pool = window.ReviewGrader.shuffleArray(pool);
    }

    myq.deckIds = pool.map((q) => q.id);
    myq.currentIndex = 0;
    if (o.resetRecordsForExam) {
      myq.records = {};
      myq.examSubmitted = false;
      myq.examElapsedSec = 0;
    }
  }

  function startMyqExam() {
    myq.mode = "exam";
    myq.statusFilter = "all";
    myq.categoryFilter = "all";
    // Official order: 20 single -> 20 fill -> 40 judge (80 total)
    const ordered = []
      .concat(ALL_QS.filter((q) => q.type === "single"))
      .concat(ALL_QS.filter((q) => q.type === "fill"))
      .concat(ALL_QS.filter((q) => q.type === "judge"));
    myq.deckIds = ordered.map((q) => q.id);
    myq.currentIndex = 0;
    myq.examSubmitted = false;
    myq.examElapsedSec = 0;
    myq.records = {};
    myq.spoilerRevealed = {};
    myq.view = "all";
    startMyqExamTimer();
    renderMyq();
    showToast("◷ 已开启 80 题全卷仿真模考（共 100 分）");
  }

  function getOrderedOptions(q) {
    if (!q.options || !q.options.length) return [];
    if (q.type === "judge" || !myq.shuffleOptions) return q.options;
    if (!myq.optionOrders[q.id]) {
      myq.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
    }
    const order = myq.optionOrders[q.id];
    const map = new Map(q.options.map((o) => [o.id, o]));
    return order.map((id) => map.get(id)).filter(Boolean);
  }

  function getCurrentQuestion() {
    if (!myq.deckIds.length) return null;
    myq.currentIndex = Math.max(0, Math.min(myq.currentIndex, myq.deckIds.length - 1));
    return QMAP.get(Number(myq.deckIds[myq.currentIndex])) || null;
  }

  /* ==================== myq 头部 / 导航 / 控制栏渲染 ==================== */
  function renderMyqHeaderAndNav(m) {
    const prog = document.getElementById("myq-pill-progress-text");
    const sc = document.getElementById("myq-pill-score-text");
    const tWrap = document.getElementById("myq-pill-timer-wrap");
    const tVal = document.getElementById("myq-exam-timer-val");
    if (prog) prog.textContent = `已掌握 ${m.totalDone} / ${m.total}`;
    if (sc) sc.textContent = `正确率 ${m.acc === null ? "--" : m.acc + "%"} · 错题 ${m.wrongCount}`;
    const showTimer = myq.mode === "exam" && !myq.examSubmitted && myq.view !== "hub" && myq.view !== "onepager";
    if (tWrap) tWrap.style.display = showTimer ? "inline-flex" : "none";
    if (tVal) tVal.textContent = formatSec(myq.examElapsedSec);

    const isNarrow = window.innerWidth <= 768;
    const sw = document.getElementById("myq-view-switcher");
    if (!sw) return;
    const tabs = [
      { v: "hub", ico: "🧱", lbl: isNarrow ? "总控盘" : "无机材料总控盘", meta: `${m.pct}%`, cls: "accent-myq-teal" },
      { v: "single", ico: "🎯", lbl: isNarrow ? "选择题" : "一、选择题（含原图）", meta: `${m.singleDone}/${m.singleTotal}`, cls: "accent-myq-amber" },
      { v: "fill", ico: "✍️", lbl: isNarrow ? "填空题" : "二、填空题（多空判分）", meta: `${m.fillDone}/${m.fillTotal}`, cls: "accent-myq-violet" },
      { v: "judge", ico: "⚖️", lbl: isNarrow ? "判断题" : "三、判断题（含原因栏）", meta: `${m.judgeDone}/${m.judgeTotal}`, cls: "accent-myq-rose" }
    ];
    sw.innerHTML = tabs
      .map((t) => {
        const active = myq.view === t.v || (t.v === "hub" && myq.view === "onepager");
        return `
          <button type="button" role="tab" aria-selected="${active}" class="subj-tab-btn ${active ? `active ${t.cls}` : ""}" data-myq-view="${t.v}">
            <span class="subj-tab-main">${t.ico} ${t.lbl}</span>
            <span class="subj-tab-meta">${t.meta}</span>
          </button>
        `;
      })
      .join("");
    sw.querySelectorAll("[data-myq-view]").forEach((btn) => {
      btn.onclick = () => {
        const nv = btn.getAttribute("data-myq-view");
        if (!nv) return;
        stopMyqExamTimer();
        if (myq.mode === "exam") myq.mode = "practice";
        myq.statusFilter = "all";
        myq.categoryFilter = "all";
        if (nv === "hub") {
          myq.view = "hub";
        } else {
          buildMyqDeck(nv);
        }
        saveMyqState();
        renderMyq();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  function renderMyqControlBar(m) {
    const wrap = document.getElementById("myq-control-bar-wrap");
    const modeBox = document.getElementById("myq-mode-tabs");
    const scopeBox = document.getElementById("myq-scope-filters");
    if (!wrap || !modeBox || !scopeBox) return;
    if (myq.view === "hub" || myq.view === "onepager") {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "";

    modeBox.innerHTML = [
      { k: "practice", t: "◈ 实战刷题判分" },
      { k: "study", t: "▤ 背题透视速览" },
      { k: "exam", t: "◷ 80题全卷模考" }
    ]
      .map((md) => `<button type="button" class="tab-btn ${myq.mode === md.k ? "active" : ""}" data-myq-mode="${md.k}">${md.t}</button>`)
      .join("");
    modeBox.querySelectorAll("[data-myq-mode]").forEach((b) => {
      b.onclick = () => {
        const nextMode = b.getAttribute("data-myq-mode");
        if (nextMode === "exam") {
          startMyqExam();
          return;
        }
        stopMyqExamTimer();
        myq.mode = nextMode;
        myq.examSubmitted = false;
        saveMyqState();
        renderMyq();
      };
    });

    const curPool = (myq.view === "single" || myq.view === "fill" || myq.view === "judge")
      ? ALL_QS.filter((q) => q.type === myq.view)
      : ALL_QS;
    const pDone = curPool.filter((q) => myq.everMastered[q.id]).length;
    const pWrong = curPool.filter((q) => myq.wrongBook[q.id]).length;
    const pTodo = Math.max(0, curPool.length - pDone);

    const statusBtns = [
      { k: "all", t: `全部 ${curPool.length}` },
      { k: "todo", t: `待攻克 ${pTodo}` },
      { k: "wrong", t: `错题 ${pWrong}` },
      { k: "mastered", t: `已掌握 ${pDone}` }
    ];
    const extraBtns = [
      `<button type="button" class="tab-btn ${myq.categoryFilter === "all" ? "" : "active"}" id="myq-cycle-cat">${myq.categoryFilter === "all" ? "章节：全部" : `章：${myq.categoryFilter}`}</button>`
    ];
    scopeBox.innerHTML = statusBtns
      .map((s) => `<button type="button" class="tab-btn ${myq.statusFilter === s.k ? "active" : ""}" data-myq-st="${s.k}">${s.t}</button>`)
      .join("") + extraBtns.join("");

    scopeBox.querySelectorAll("[data-myq-st]").forEach((b) => {
      b.onclick = () => {
        myq.statusFilter = b.getAttribute("data-myq-st");
        buildMyqDeck(myq.view);
        saveMyqState();
        renderMyq();
      };
    });
    const catBtn = document.getElementById("myq-cycle-cat");
    if (catBtn) {
      catBtn.onclick = () => {
        const cats = ["all"].concat(BANK.categories || []);
        const idx = cats.indexOf(myq.categoryFilter);
        myq.categoryFilter = cats[(idx + 1) % cats.length];
        buildMyqDeck(myq.view);
        renderMyq();
      };
    }
  }

  /* ==================== myq 总控盘 & 考前救命一页纸 ==================== */
  function renderMyqHub(m) {
    const slot = document.getElementById("myq-question-card-slot");
    if (!slot) return;
    const rem = Math.max(0, m.total - m.totalDone);
    slot.innerHTML = `
      <section class="hero-card myq-hero-card">
        <div class="myq-hero-eyebrow">🏺 朋友专属复习台 · myq（存档与 pxr 完全隔离）</div>
        <h2 class="myq-hero-title">无机非金属材料 · 总复习题 80 题通关盘</h2>
        <p class="myq-hero-sub">已按上传的 8 页纸质原卷 100% 忠实录入 <strong>20 道选择（含 3 张设备结构原图）+ 20 道填空（多空同义容错判分）+ 40 道判断（保留原卷 √/× 与原因订正栏）</strong>，原题号一一对应方便核对纸质卷。</p>

        <div class="myq-kpi-grid">
          <div class="myq-kpi-box" data-jump-type="single" role="button" tabindex="0">
            <div class="myq-kpi-label">一、选择题（含3张原图）</div>
            <div class="myq-kpi-val is-amber">${m.singleDone}<span> / ${m.singleTotal}</span></div>
            <div class="myq-kpi-note">Q3 螺旋 · Q4 圆锥(防剧透) · Q13 锤式</div>
          </div>
          <div class="myq-kpi-box" data-jump-type="fill" role="button" tabindex="0">
            <div class="myq-kpi-label">二、填空题（多空智能判）</div>
            <div class="myq-kpi-val is-teal">${m.fillDone}<span> / ${m.fillTotal}</span></div>
            <div class="myq-kpi-note">支持化学式 / 无序集合 / 同义容错</div>
          </div>
          <div class="myq-kpi-box" data-jump-type="judge" role="button" tabindex="0">
            <div class="myq-kpi-label">三、判断题（含原因订正）</div>
            <div class="myq-kpi-val is-rose">${m.judgeDone}<span> / ${m.judgeTotal}</span></div>
            <div class="myq-kpi-note">忠实保留原卷「√或× + 原因」双栏</div>
          </div>
        </div>

        <div class="myq-hero-actions">
          <button type="button" class="btn-primary myq-cta-primary" id="myq-hub-continue">▶ 智能续刷下一未掌握题（剩 ${rem} 题）</button>
          <div class="myq-hub-subbtns">
            <button type="button" class="btn-secondary btn-compact" id="myq-hub-exam">◷ 80题全卷模考</button>
            <button type="button" class="btn-secondary btn-compact" id="myq-hub-wrong">🔥 错题本（${m.wrongCount}）</button>
            <button type="button" class="btn-secondary btn-compact" id="myq-hub-onepager">📜 考前救命一页纸</button>
          </div>
        </div>
      </section>

      <section class="question-card" style="margin-top:14px;">
        <div class="q-card-header" style="margin-bottom:10px;">
          <div>
            <h3 style="margin:0;font-size:16.5px;">📚 按材料章节速查与专练（6 大专题）</h3>
            <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-secondary);">点击任意章节即刻筛选对应选择 + 填空 + 判断组合刷题</p>
          </div>
          <span class="badge-cat">总进度 ${m.pct}%</span>
        </div>
        <div class="myq-cat-grid">
          ${(BANK.categories || []).map((cat, idx) => {
            const list = ALL_QS.filter((q) => q.category === cat);
            const done = list.filter((q) => myq.everMastered[q.id]).length;
            const p = list.length ? Math.round((done / list.length) * 100) : 0;
            return `
              <button type="button" class="myq-cat-card" data-myq-cat="${escapeHtml(cat)}">
                <div class="myq-cat-top">
                  <span class="myq-cat-name">0${idx + 1} · ${escapeHtml(cat)}</span>
                  <span class="myq-cat-meta">${done}/${list.length}</span>
                </div>
                <div class="pg-progress-track"><div class="pg-progress-fill is-myq" style="width:${p}%"></div></div>
              </button>
            `;
          }).join("")}
        </div>
      </section>
    `;

    slot.querySelectorAll("[data-jump-type]").forEach((el) => {
      el.onclick = () => {
        const tp = el.getAttribute("data-jump-type");
        myq.statusFilter = "all";
        myq.categoryFilter = "all";
        buildMyqDeck(tp);
        saveMyqState();
        renderMyq();
      };
    });
    slot.querySelectorAll("[data-myq-cat]").forEach((el) => {
      el.onclick = () => {
        myq.mode = "practice";
        myq.statusFilter = "all";
        myq.categoryFilter = el.getAttribute("data-myq-cat");
        buildMyqDeck("all");
        saveMyqState();
        renderMyq();
      };
    });
    document.getElementById("myq-hub-continue")?.addEventListener("click", () => {
      myq.mode = "practice";
      myq.categoryFilter = "all";
      myq.statusFilter = rem > 0 ? "todo" : "all";
      buildMyqDeck("all");
      saveMyqState();
      renderMyq();
    });
    document.getElementById("myq-hub-exam")?.addEventListener("click", startMyqExam);
    document.getElementById("myq-hub-wrong")?.addEventListener("click", () => {
      if (m.wrongCount === 0) { showToast("当前没有错题，继续保持！"); return; }
      myq.mode = "practice";
      myq.categoryFilter = "all";
      myq.statusFilter = "wrong";
      buildMyqDeck("all");
      renderMyq();
    });
    document.getElementById("myq-hub-onepager")?.addEventListener("click", () => {
      myq.view = "onepager";
      saveMyqState();
      renderMyq();
    });
  }

  function renderMyqOnePager() {
    const slot = document.getElementById("myq-question-card-slot");
    if (!slot) return;
    const secs = BANK.rescueOnePager || [];
    slot.innerHTML = `
      <article class="question-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <h2 style="margin:0;font-size:19px;">📜 无机非金属材料 · 考前救命一页纸</h2>
            <p style="margin:4px 0 0;font-size:12.8px;color:var(--text-secondary);">浓缩全部 80 道选择/填空/判断核心考点，支持一键遮罩闭卷自测</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-secondary btn-compact" id="myq-op-back">← 返回总控盘</button>
            <button type="button" class="btn-primary btn-compact" id="myq-op-mask">${myq.onePagerMasked ? "👁 展开全部答案" : "🔑 一键遮住答案默背"}</button>
          </div>
        </div>
        ${secs.map((sec, si) => `
          <section class="myq-op-section">
            <h3 class="myq-op-title">${escapeHtml(sec.title)}</h3>
            <div class="myq-op-list">
              ${(sec.items || []).map((it, ii) => {
                const k = `${si}_${ii}`;
                const hide = myq.onePagerMasked && !myq.onePagerRevealed[k];
                return `
                  <div class="myq-op-row">
                    <div class="myq-op-q">${escapeHtml(it.q)}</div>
                    <button type="button" class="myq-op-a ${hide ? "is-masked" : ""}" data-myq-op-rev="${k}">
                      ${hide ? "点击翻开核心答案" : escapeHtml(it.a)}
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        `).join("")}
      </article>
    `;
    document.getElementById("myq-op-back")?.addEventListener("click", () => { myq.view = "hub"; saveMyqState(); renderMyq(); });
    document.getElementById("myq-op-mask")?.addEventListener("click", () => {
      myq.onePagerMasked = !myq.onePagerMasked;
      myq.onePagerRevealed = {};
      saveMyqState();
      renderMyqOnePager();
    });
    slot.querySelectorAll("[data-myq-op-rev]").forEach((btn) => {
      btn.onclick = () => {
        const k = btn.getAttribute("data-myq-op-rev");
        myq.onePagerRevealed[k] = !myq.onePagerRevealed[k];
        renderMyqOnePager();
      };
    });
  }

  /* ==================== myq 模考交卷诊断报告 ==================== */
  function renderMyqExamReport() {
    const slot = document.getElementById("myq-exam-report-slot");
    if (!slot) return;
    if (!(myq.mode === "exam" && myq.examSubmitted)) {
      slot.innerHTML = "";
      return;
    }
    let got = 0, maxTotal = 0, full = 0, wrong = 0, partial = 0, unans = 0;
    myq.deckIds.forEach((id) => {
      const q = QMAP.get(Number(id));
      if (!q) return;
      const ms = Number(q.score || 1);
      maxTotal += ms;
      const r = myq.records[q.id];
      if (!r || !r.status) { unans += 1; return; }
      got += Number(r.score || 0);
      if (r.status === "correct") full += 1;
      else if (r.status === "partial") partial += 1;
      else wrong += 1;
    });
    const finalScore = window.ReviewGrader.round1(got);
    const pct100 = maxTotal > 0 ? window.ReviewGrader.round1((finalScore / maxTotal) * 100) : 0;
    slot.innerHTML = `
      <div class="exam-report-card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:18px;">📊 80 题全卷仿真模考成绩单</h3>
            <p style="margin:4px 0 0;font-size:12.8px;color:var(--text-secondary);">用时 ${formatSec(myq.examElapsedSec)} · 全对 ${full} 题 · 半对 ${partial} 题 · 答错 ${wrong} 题 · 未作答 ${unans} 题</p>
          </div>
          <div style="font-size:28px;font-weight:800;color:${pct100 >= 60 ? "var(--accent-emerald)" : "var(--accent-crimson)"};">
            ${finalScore} <span style="font-size:14px;color:var(--text-secondary);">/ ${maxTotal} 分</span>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn-primary btn-compact" id="myq-rep-wrong">🔥 只刷本次错题 (${wrong + partial})</button>
          <button type="button" class="btn-secondary btn-compact" id="myq-rep-retake">↺ 重新开始模考</button>
          <button type="button" class="btn-secondary btn-compact" id="myq-rep-exit">返回刷题模式</button>
        </div>
      </div>
    `;
    document.getElementById("myq-rep-wrong")?.addEventListener("click", () => {
      const badIds = myq.deckIds.filter((id) => {
        const r = myq.records[id];
        return r && (r.status === "wrong" || r.status === "partial");
      });
      if (!badIds.length) { showToast("本次作答全对，没有错题！"); return; }
      myq.mode = "practice";
      myq.examSubmitted = false;
      myq.deckIds = badIds;
      myq.currentIndex = 0;
      renderMyq();
    });
    document.getElementById("myq-rep-retake")?.addEventListener("click", startMyqExam);
    document.getElementById("myq-rep-exit")?.addEventListener("click", () => {
      myq.mode = "practice";
      myq.examSubmitted = false;
      buildMyqDeck("hub");
      renderMyq();
    });
  }

  /* ==================== myq 题卡渲染（选择 / 填空 / 判断） ==================== */
  function renderMyqQuestionCard() {
    const slot = document.getElementById("myq-question-card-slot");
    if (!slot) return;
    const q = getCurrentQuestion();
    if (!q) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:38px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前筛选范围已全部清空！</div>
          <p style="font-size:13px;color:var(--text-secondary);margin:0 0 14px;">切换筛选为「全部」或返回总控盘继续练习。</p>
          <button type="button" class="btn-primary btn-compact" id="myq-empty-all">显示全部本类题目</button>
        </div>
      `;
      document.getElementById("myq-empty-all")?.addEventListener("click", () => {
        myq.statusFilter = "all";
        myq.categoryFilter = "all";
        buildMyqDeck(myq.view === "all" ? "all" : myq.view);
        renderMyq();
      });
      return;
    }

    const rec = myq.records[q.id];
    const isStudy = myq.mode === "study";
    const isExam = myq.mode === "exam";
    const isExamRunning = isExam && !myq.examSubmitted;
    const revealed = isStudy || (!isExamRunning && Boolean(rec && rec.status)) || (isExam && myq.examSubmitted);
    const showSpoilerMask = Boolean(q.spoilerMask) && !revealed && !myq.spoilerRevealed[q.id];

    const headBadge = `
      <div class="q-card-header">
        <div class="q-badges">
          <span class="badge-type myq-type-badge ${TYPE_COLORS[q.type] || ""}">${TYPE_LABELS[q.type]} · 原卷第 ${q.origNo} 题（${myq.currentIndex + 1}/${myq.deckIds.length}）</span>
          <span class="badge-cat">${escapeHtml(q.category)}</span>
          <span class="badge-shuffle">${q.score} 分</span>
          ${myq.everMastered[q.id] ? `<span class="badge-shuffle" style="color:var(--accent-emerald);border-color:var(--accent-emerald);">✓ 已掌握</span>` : ""}
        </div>
        ${isExamRunning ? `<span class="status-pill pill-timer" id="myq-card-timer-pill">⏱ <span id="myq-card-timer-val">${formatSec(myq.examElapsedSec)}</span></span>` : ""}
      </div>
    `;

    // Diagram block (with pixel-accurate Q4 spoiler mask!)
    const diagramHtml = q.image ? `
      <div class="myq-diagram-box">
        <div class="myq-diagram-stage">
          <img src="${escapeHtml(q.image)}" alt="${escapeHtml(q.imageAlt || "原卷结构示意图")}" class="myq-diagram-img" />
          ${q.spoilerMask ? (
            showSpoilerMask
              ? `<button type="button" class="myq-spoiler-mask" id="myq-btn-reveal-mask" style="left:${q.spoilerMask.left};top:${q.spoilerMask.top};width:${q.spoilerMask.width};height:${q.spoilerMask.height};" title="点击揭开图名">
                  <span>🙈 ${escapeHtml(q.spoilerMask.label || "防剧透")}</span>
                </button>`
              : `<button type="button" class="myq-spoiler-chip" id="myq-btn-remask" title="点击重新遮挡图名">👁 图名已揭开</button>`
          ) : ""}
        </div>
        ${q.imageCaption ? `<div class="myq-diagram-cap">📐 ${escapeHtml(q.imageCaption)}</div>` : ""}
      </div>
    ` : "";

    let bodyHtml = "";
    if (q.type === "single") {
      const opts = getOrderedOptions(q);
      const selIds = (rec && Array.isArray(rec.selectedIds)) ? rec.selectedIds : [];
      bodyHtml = `
        <div class="options-list">
          ${opts.map((opt, idx) => {
            const letter = ["A", "B", "C", "D"][idx] || opt.id;
            const isSel = selIds.includes(opt.id);
            const isAns = (q.answer || []).includes(opt.id);
            let cls = "option-row";
            let tag = "";
            if (revealed) {
              if (isAns) {
                cls += " is-locked state-correct";
                tag = `<span class="opt-tag" style="background:var(--accent-emerald-soft);color:var(--accent-emerald);border:1px solid rgba(16,185,129,0.4);">✓ 正确答案</span>`;
              } else if (isSel && !isAns) {
                cls += " is-locked state-wrong";
                tag = `<span class="opt-tag" style="background:var(--accent-coral-soft);color:var(--accent-coral);border:1px solid rgba(244,63,94,0.4);">✕ 你的错选</span>`;
              }
            } else if (isSel) {
              cls += " selected";
            }
            return `
              <button type="button" class="${cls}" data-myq-opt="${escapeHtml(opt.id)}" ${isStudy ? "disabled" : ""}>
                <span class="opt-letter">${letter}</span>
                <span class="opt-text">${escapeHtml(opt.text)}</span>
                ${tag}
              </button>
            `;
          }).join("")}
        </div>
      `;
    } else if (q.type === "fill") {
      const vals = (rec && Array.isArray(rec.slotValues)) ? rec.slotValues : new Array((q.blanks || []).length).fill("");
      bodyHtml = `
        <div class="myq-fill-wrap">
          <div class="myq-fill-meta">
            <span>共 <strong>${(q.blanks || []).length}</strong> 个空${q.unordered ? "（<strong>无序得分</strong>：填对即可，顺序不限）" : "（按顺序填写）"} · 支持简称/化学式同义容错</span>
          </div>
          <div class="myq-fill-grid">
            ${(q.blanks || []).map((b, i) => {
              const det = rec && Array.isArray(rec.details) ? rec.details[i] : null;
              const cls = revealed && det ? (det.matched ? "is-hit" : "is-miss") : "";
              return `
                <label class="myq-fill-slot ${cls}">
                  <span class="myq-fill-lbl">${escapeHtml(b.label || `空 ${i + 1}`)}${b.hint ? ` <em class="myq-fill-hint">（提示：${escapeHtml(b.hint)}）</em>` : ""}</span>
                  <input type="text" class="spell-input myq-fill-inp" data-myq-blank="${i}" value="${escapeHtml(isStudy ? b.answer : (vals[i] || ""))}" placeholder="输入答案..." autocomplete="off" spellcheck="false" ${isStudy ? "readonly" : ""} />
                  ${revealed && det && !det.matched ? `<span class="myq-slot-ans">参考：<strong>${escapeHtml(det.answer)}</strong></span>` : ""}
                </label>
              `;
            }).join("")}
          </div>
          ${!isStudy ? `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button type="button" class="btn-primary btn-compact" id="myq-btn-grade-fill">${isExamRunning ? "✓ 暂存本题填空" : "✓ 核验填空判分"}</button>
              ${!isExamRunning ? `<button type="button" class="btn-secondary btn-compact" id="myq-btn-prefill-fill">✦ 一键填入标准答案</button>` : ""}
              <button type="button" class="btn-secondary btn-compact" id="myq-btn-clear-fill">↺ 清空</button>
            </div>
          ` : ""}
        </div>
      `;
    } else if (q.type === "judge") {
      const selIds = (rec && Array.isArray(rec.selectedIds)) ? rec.selectedIds : [];
      const ansId = (q.answer || [])[0];
      const reasonDraft = (rec && rec.reasonDraft) || "";
      bodyHtml = `
        <div class="myq-judge-wrap">
          <div class="myq-judge-row">
            ${[{ id: "T", ico: "✓", txt: "正确", c: "is-t" }, { id: "F", ico: "✗", txt: "错误", c: "is-f" }].map((btn) => {
              const isSel = selIds.includes(btn.id);
              const isAns = ansId === btn.id;
              let cls = `myq-judge-btn ${btn.c}`;
              let tag = "";
              if (revealed) {
                if (isAns) { cls += " is-correct"; tag = `<span class="opt-tag myq-jtag-ok">✓ 答案</span>`; }
                else if (isSel && !isAns) { cls += " is-wrong"; tag = `<span class="opt-tag myq-jtag-bad">✕ 错选</span>`; }
              } else if (isSel) {
                cls += " is-selected";
              }
              return `
                <button type="button" class="${cls}" data-myq-judge="${btn.id}" ${isStudy ? "disabled" : ""}>
                  <span class="myq-judge-ico">${btn.ico}</span>
                  <span>${btn.txt}</span>
                  ${tag}
                </button>
              `;
            }).join("")}
          </div>
          <div class="myq-reason-input-box">
            <label class="myq-reason-lbl" for="myq-reason-ta">📝 原卷「原因 / 订正」练习栏（选填，判错时尤其建议手写一遍加深记忆）：</label>
            <textarea id="myq-reason-ta" class="short-textarea myq-reason-ta" rows="2" placeholder="可选：写出你判断 √ 或 × 的原因，例如“水泥是在施工水化时成型的，并非工厂生产中”..." ${isStudy ? "readonly" : ""}>${escapeHtml(reasonDraft)}</textarea>
          </div>
        </div>
      `;
    }

    let feedbackHtml = "";
    if (revealed) {
      const headText = isStudy
        ? `📖 背题透视 · 标准答案：${q.type === "judge" ? (q.answer[0] === "T" ? "✓ 正确" : "✗ 错误") : (q.type === "fill" ? (q.blanks || []).map((b) => b.answer).join(" / ") : q.answer.join(""))}`
        : (rec && rec.status === "correct"
          ? `✓ 回答正确！（+${rec.score} 分）`
          : (rec && rec.status === "partial"
            ? `◑ 部分正确（+${rec.score} / ${q.score} 分 · 命中 ${rec.hits}/${rec.total} 空）`
            : `✕ 回答有误（标准答案已高亮）`));
      const fbCls = isStudy ? "is-study" : (rec && rec.status === "correct" ? "is-correct" : (rec && rec.status === "partial" ? "is-partial" : "is-wrong"));
      feedbackHtml = `
        <div class="feedback-panel ${fbCls}" style="margin-top:14px;">
          <div class="feedback-head">${escapeHtml(headText)}</div>
          ${q.reasonAnswer ? `<div class="myq-reason-ans"><strong>【原卷原因栏标准订正】</strong>${escapeHtml(q.reasonAnswer)}</div>` : ""}
          <div class="q-memory-banner">⚡ ${window.ReviewGrader.formatRichText(q.memoryTip)}</div>
          <div class="q-explanation">${window.ReviewGrader.formatRichText(q.explanation)}</div>
        </div>
      `;
    }

    const navFooter = `
      <div class="card-nav-footer">
        <button type="button" class="btn-secondary btn-compact" id="myq-btn-prev" ${myq.currentIndex <= 0 ? "disabled" : ""}>← 上一题</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
          ${isExamRunning ? `<button type="button" class="btn-danger-solid btn-compact" id="myq-btn-submit-exam">✓ 交卷并出诊断报告</button>` : ""}
          ${!isExamRunning && q.type !== "fill" && !isStudy ? `<button type="button" class="btn-secondary btn-compact" id="myq-btn-reset-one">↺ 重做本题</button>` : ""}
        </div>
        <button type="button" class="btn-primary btn-compact" id="myq-btn-next" ${myq.currentIndex >= myq.deckIds.length - 1 ? "disabled" : ""}>下一题 →</button>
      </div>
    `;

    slot.innerHTML = `
      <article class="question-card">
        ${headBadge}
        <div class="q-stem myq-q-stem">${window.ReviewGrader.formatRichText(q.stem)}</div>
        ${diagramHtml}
        ${bodyHtml}
        ${feedbackHtml}
        ${navFooter}
      </article>
    `;

    // Bind events
    document.getElementById("myq-btn-reveal-mask")?.addEventListener("click", () => {
      myq.spoilerRevealed[q.id] = true;
      renderMyqQuestionCard();
    });
    document.getElementById("myq-btn-remask")?.addEventListener("click", () => {
      delete myq.spoilerRevealed[q.id];
      renderMyqQuestionCard();
    });

    slot.querySelectorAll("[data-myq-opt]").forEach((btn) => {
      btn.onclick = () => {
        if (isStudy) return;
        const optId = btn.getAttribute("data-myq-opt");
        const res = window.ReviewGrader.gradeChoiceQuestion(q, [optId]);
        myq.records[q.id] = { status: res.status, score: res.score, maxScore: res.maxScore, selectedIds: [optId] };
        if (res.isFull) {
          myq.everMastered[q.id] = true;
          delete myq.wrongBook[q.id];
        } else {
          myq.wrongBook[q.id] = true;
        }
        saveMyqState();
        renderMyq();
      };
    });

    slot.querySelectorAll("[data-myq-judge]").forEach((btn) => {
      btn.onclick = () => {
        if (isStudy) return;
        const optId = btn.getAttribute("data-myq-judge");
        const ta = document.getElementById("myq-reason-ta");
        const rDraft = ta ? ta.value : ((myq.records[q.id] && myq.records[q.id].reasonDraft) || "");
        const res = window.ReviewGrader.gradeChoiceQuestion(q, [optId]);
        myq.records[q.id] = { status: res.status, score: res.score, maxScore: res.maxScore, selectedIds: [optId], reasonDraft: rDraft };
        if (res.isFull) {
          myq.everMastered[q.id] = true;
          delete myq.wrongBook[q.id];
        } else {
          myq.wrongBook[q.id] = true;
        }
        saveMyqState();
        renderMyq();
      };
    });
    const rta = document.getElementById("myq-reason-ta");
    if (rta) {
      rta.oninput = () => {
        if (!myq.records[q.id]) myq.records[q.id] = { reasonDraft: rta.value };
        else myq.records[q.id].reasonDraft = rta.value;
      };
    }

    const collectFillValues = () => {
      const arr = [];
      slot.querySelectorAll("[data-myq-blank]").forEach((inp) => {
        arr[Number(inp.getAttribute("data-myq-blank"))] = inp.value;
      });
      return arr;
    };
    slot.querySelectorAll("[data-myq-blank]").forEach((inp) => {
      inp.oninput = () => {
        const cur = collectFillValues();
        if (!myq.records[q.id]) myq.records[q.id] = { slotValues: cur };
        else myq.records[q.id].slotValues = cur;
      };
      inp.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          document.getElementById("myq-btn-grade-fill")?.click();
        }
      };
    });
    document.getElementById("myq-btn-grade-fill")?.addEventListener("click", () => {
      const vals = collectFillValues();
      const res = window.ReviewGrader.gradeMyqFillBlanks(q, vals);
      myq.records[q.id] = {
        status: res.status,
        score: res.score,
        maxScore: res.maxScore,
        hits: res.hits,
        total: res.total,
        slotValues: vals,
        details: res.details
      };
      if (res.isFull) {
        myq.everMastered[q.id] = true;
        delete myq.wrongBook[q.id];
      } else {
        myq.wrongBook[q.id] = true;
      }
      saveMyqState();
      renderMyq();
    });
    document.getElementById("myq-btn-prefill-fill")?.addEventListener("click", () => {
      const vals = (q.blanks || []).map((b) => b.answer);
      if (!myq.records[q.id]) myq.records[q.id] = { slotValues: vals };
      else myq.records[q.id].slotValues = vals;
      renderMyqQuestionCard();
    });
    document.getElementById("myq-btn-clear-fill")?.addEventListener("click", () => {
      delete myq.records[q.id];
      renderMyq();
    });

    document.getElementById("myq-btn-reset-one")?.addEventListener("click", () => {
      delete myq.records[q.id];
      delete myq.spoilerRevealed[q.id];
      saveMyqState();
      renderMyq();
    });
    document.getElementById("myq-btn-prev")?.addEventListener("click", () => {
      if (myq.currentIndex > 0) { myq.currentIndex -= 1; saveMyqState(); renderMyq(); window.scrollTo({ top: 0, behavior: "instant" }); }
    });
    document.getElementById("myq-btn-next")?.addEventListener("click", () => {
      if (myq.currentIndex < myq.deckIds.length - 1) { myq.currentIndex += 1; saveMyqState(); renderMyq(); window.scrollTo({ top: 0, behavior: "instant" }); }
    });
    document.getElementById("myq-btn-submit-exam")?.addEventListener("click", () => {
      stopMyqExamTimer();
      myq.examSubmitted = true;
      renderMyq();
      window.scrollTo({ top: 0, behavior: "instant" });
      showToast("✓ 模考已交卷，成绩单已生成！");
    });
  }

  /* ==================== 右侧答题卡矩阵 & 移动端底栏抽屉 ==================== */
  function renderMyqSidebarAndThumb(m) {
    const titleEl = document.getElementById("myq-sidebar-title");
    const matEl = document.getElementById("myq-question-matrix");
    const breakdownEl = document.getElementById("myq-stats-breakdown");

    const listIds = (myq.view === "hub" || myq.view === "onepager") ? ALL_QS.map((q) => q.id) : myq.deckIds;
    let cDone = 0, cPart = 0, cWrong = 0, cTodo = 0;
    const isExamView = myq.mode === "exam" && myq.view !== "hub" && myq.view !== "onepager";

    const cellsHtml = listIds.map((id, i) => {
      const q = QMAP.get(Number(id));
      if (!q) return "";
      const rec = myq.records[q.id];
      const isCur = myq.view !== "hub" && myq.view !== "onepager" && i === myq.currentIndex;
      let cls = "matrix-cell";
      if (isExamView && !myq.examSubmitted) {
        if (rec && rec.status) { cls += " c-answered"; cDone += 1; }
        else cTodo += 1;
      } else {
        if (rec && rec.status === "correct") { cls += " c-correct"; cDone += 1; }
        else if (rec && rec.status === "partial") { cls += " c-partial"; cPart += 1; }
        else if (rec && rec.status === "wrong") { cls += " c-wrong"; cWrong += 1; }
        else if (!isExamView && myq.everMastered[q.id]) { cls += " c-correct"; cDone += 1; }
        else cTodo += 1;
      }
      if (isCur) cls += " is-current";
      const lbl = myq.view === "single" || myq.view === "fill" || myq.view === "judge" ? q.origNo : i + 1;
      return `<button type="button" class="${cls}" data-myq-jump="${i}" title="${TYPE_LABELS[q.type]} 第${q.origNo}题">${lbl}</button>`;
    }).join("");

    if (matEl) {
      matEl.innerHTML = cellsHtml;
      matEl.querySelectorAll("[data-myq-jump]").forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.getAttribute("data-myq-jump"));
          if (myq.view === "hub" || myq.view === "onepager") {
            myq.view = "all";
            myq.deckIds = ALL_QS.map((q) => q.id);
          }
          myq.currentIndex = idx;
          closeMyqSheet();
          saveMyqState();
          renderMyq();
          window.scrollTo({ top: 0, behavior: "instant" });
        };
      });
    }

    if (titleEl) titleEl.textContent = `答题卡矩阵 (${cDone}/${listIds.length})`;
    const lc = document.getElementById("myq-leg-correct");
    const lp = document.getElementById("myq-leg-partial");
    const lw = document.getElementById("myq-leg-wrong");
    const lu = document.getElementById("myq-leg-unans");
    if (lc) lc.textContent = `已掌握 ${cDone}`;
    if (lp) lp.textContent = `半对 ${cPart}`;
    if (lw) lw.textContent = `错题 ${cWrong}`;
    if (lu) lu.textContent = `待攻克 ${cTodo}`;

    if (breakdownEl) {
      breakdownEl.innerHTML = `
        <div class="stat-line"><span>🎯 一、选择题（含3张原图）</span><strong>${m.singleDone} / ${m.singleTotal}</strong></div>
        <div class="stat-line"><span>✍️ 二、填空题（多空判分）</span><strong>${m.fillDone} / ${m.fillTotal}</strong></div>
        <div class="stat-line"><span>⚖️ 三、判断题（含原因栏）</span><strong>${m.judgeDone} / ${m.judgeTotal}</strong></div>
      `;
    }

    // Mobile thumb bar
    const prevLbl = document.getElementById("myq-m-prev-lbl");
    const nextLbl = document.getElementById("myq-m-next-lbl");
    const sheetLbl = document.getElementById("myq-m-sheet-lbl");
    const actLbl = document.getElementById("myq-m-action-lbl");
    const prevBtn = document.getElementById("myq-m-prev");
    const nextBtn = document.getElementById("myq-m-next");
    if (myq.view === "hub" || myq.view === "onepager") {
      if (prevLbl) prevLbl.textContent = "模考";
      if (nextLbl) nextLbl.textContent = myq.view === "onepager" ? "总控盘" : "一页纸";
      if (sheetLbl) sheetLbl.textContent = `题卡 ${m.totalDone}/${m.total}`;
      if (actLbl) actLbl.textContent = "▶ 续刷";
      if (prevBtn) prevBtn.disabled = false;
      if (nextBtn) nextBtn.disabled = false;
    } else {
      if (prevLbl) prevLbl.textContent = "上一题";
      if (nextLbl) nextLbl.textContent = "下一题";
      if (sheetLbl) sheetLbl.textContent = `题卡 ${myq.currentIndex + 1}/${Math.max(1, myq.deckIds.length)}`;
      if (actLbl) actLbl.textContent = myq.mode === "exam" && !myq.examSubmitted ? "✓ 交卷" : (myq.mode === "study" ? "◈ 练题" : "▤ 背题");
      if (prevBtn) prevBtn.disabled = myq.currentIndex <= 0;
      if (nextBtn) nextBtn.disabled = myq.currentIndex >= myq.deckIds.length - 1;
    }
  }

  function openMyqSheet() {
    document.getElementById("myq-answer-sheet-drawer")?.classList.add("open", "sheet-open");
    document.getElementById("myq-sheet-backdrop")?.classList.add("open", "sheet-open");
    document.body.classList.add("sheet-open");
  }

  function closeMyqSheet() {
    document.getElementById("myq-answer-sheet-drawer")?.classList.remove("open", "sheet-open");
    document.getElementById("myq-sheet-backdrop")?.classList.remove("open", "sheet-open");
    document.body.classList.remove("sheet-open");
  }

  /* ==================== myq 秒搜弹窗 & 同步弹窗 ==================== */
  function renderMyqSearch() {
    const bd = document.getElementById("myq-search-backdrop");
    if (!bd) return;
    bd.style.display = myq.searchOpen ? "flex" : "none";
    if (!myq.searchOpen) return;

    const hotBox = document.getElementById("myq-search-hot-chips");
    if (hotBox && !hotBox.dataset.ready) {
      const kws = ["石膏", "C3A", "浮法", "圆锥", "锤式", "石墨烯", "注浆", "硅酸盐"];
      hotBox.innerHTML = `<span class="search-hot-label">高频速查:</span>` + kws.map((k) => `<button type="button" class="search-hot-chip" data-myq-hot="${k}">${k}</button>`).join("");
      hotBox.querySelectorAll("[data-myq-hot]").forEach((b) => {
        b.onclick = () => {
          myq.searchQuery = b.getAttribute("data-myq-hot");
          const inp = document.getElementById("myq-search-input");
          if (inp) inp.value = myq.searchQuery;
          renderMyqSearch();
        };
      });
      hotBox.dataset.ready = "1";
    }

    const clr = document.getElementById("myq-btn-clear-search");
    if (clr) clr.style.display = myq.searchQuery ? "inline-flex" : "none";

    const q = myq.searchQuery.trim().toLowerCase();
    const listBox = document.getElementById("myq-search-results-list");
    if (!listBox) return;
    const hits = !q ? ALL_QS.slice(0, 12) : ALL_QS.filter((item) => {
      const hay = [
        item.stem,
        item.category,
        item.memoryTip,
        item.explanation,
        item.reasonAnswer || "",
        (item.options || []).map((o) => o.text).join(" "),
        (item.blanks || []).map((b) => b.answer + " " + (b.aliases || []).join(" ")).join(" ")
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!hits.length) {
      listBox.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-secondary);">未找到包含「${escapeHtml(myq.searchQuery)}」的题目</div>`;
      return;
    }
    listBox.innerHTML = hits.map((item) => `
      <div class="search-result-item">
        <div class="sr-meta-row">
          <span class="sr-type-badge">${TYPE_LABELS[item.type]} #${item.origNo}</span>
          <span class="sr-cat-tag">${escapeHtml(item.category)}</span>
          <button type="button" class="btn-secondary btn-compact" style="margin-left:auto;" data-myq-sr-jump="${item.id}">直达本题 →</button>
        </div>
        <div class="sr-stem">${escapeHtml(item.stem)}</div>
        <div class="sr-tip">${window.ReviewGrader.formatRichText(item.memoryTip)}</div>
      </div>
    `).join("");
    listBox.querySelectorAll("[data-myq-sr-jump]").forEach((btn) => {
      btn.onclick = () => {
        const qid = Number(btn.getAttribute("data-myq-sr-jump"));
        const targetQ = QMAP.get(qid);
        if (!targetQ) return;
        myq.searchOpen = false;
        myq.mode = "practice";
        myq.statusFilter = "all";
        myq.categoryFilter = "all";
        buildMyqDeck(targetQ.type);
        myq.currentIndex = Math.max(0, myq.deckIds.indexOf(qid));
        saveMyqState();
        renderMyq();
      };
    });
  }

  function renderMyqShareModal() {
    const urlInput = document.getElementById("myq-share-url-input");
    const qrBox = document.getElementById("myq-qr-svg-box");
    const base = location.protocol.startsWith("http")
      ? (location.origin + location.pathname)
      : "https://pengxingrui4-lab.github.io/linux-exam-review/";
    const shareUrl = `${base}?profile=myq`;
    if (urlInput) urlInput.value = shareUrl;
    if (qrBox && window.QRCodeSVG && typeof window.QRCodeSVG.toSvg === "function") {
      try {
        qrBox.innerHTML = window.QRCodeSVG.toSvg(shareUrl, { margin: 3, fg: "#0b1416", bg: "#ffffff" });
      } catch (_) {}
    }
  }

  function renderMyq() {
    const m = computeMyqMetrics();
    renderMyqHeaderAndNav(m);
    renderMyqControlBar(m);
    renderMyqExamReport();
    if (myq.view === "hub") {
      document.getElementById("myq-exam-report-slot").innerHTML = "";
      renderMyqHub(m);
    } else if (myq.view === "onepager") {
      document.getElementById("myq-exam-report-slot").innerHTML = "";
      renderMyqOnePager();
    } else {
      renderMyqQuestionCard();
    }
    renderMyqSidebarAndThumb(m);
    renderMyqSearch();
  }

  function bindEvents() {
    document.querySelectorAll("[data-enter-profile]").forEach((btn) => {
      btn.onclick = () => {
        const target = btn.getAttribute("data-enter-profile");
        setProfile(target, true);
      };
    });
    document.querySelectorAll("[data-go-gate]").forEach((btn) => {
      btn.onclick = () => setProfile("gate", true);
    });

    document.getElementById("pg-btn-theme")?.addEventListener("click", () => applyTheme(getTheme() === "dark" ? "light" : "dark"));
    document.getElementById("myq-btn-toggle-theme")?.addEventListener("click", () => {
      applyTheme(getTheme() === "dark" ? "light" : "dark");
      saveMyqState();
    });

    document.getElementById("myq-m-sheet")?.addEventListener("click", openMyqSheet);
    document.getElementById("myq-btn-close-sheet")?.addEventListener("click", closeMyqSheet);
    document.getElementById("myq-sheet-backdrop")?.addEventListener("click", closeMyqSheet);

    document.getElementById("myq-m-prev")?.addEventListener("click", () => {
      if (myq.view === "hub" || myq.view === "onepager") startMyqExam();
      else document.getElementById("myq-btn-prev")?.click();
    });
    document.getElementById("myq-m-next")?.addEventListener("click", () => {
      if (myq.view === "hub") { myq.view = "onepager"; saveMyqState(); renderMyq(); }
      else if (myq.view === "onepager") { myq.view = "hub"; saveMyqState(); renderMyq(); }
      else document.getElementById("myq-btn-next")?.click();
    });
    document.getElementById("myq-m-action")?.addEventListener("click", () => {
      if (myq.view === "hub" || myq.view === "onepager") {
        document.getElementById("myq-hub-continue")?.click();
        if (myq.view === "onepager") { buildMyqDeck("all", { statusFilter: "todo" }); renderMyq(); }
      } else if (myq.mode === "exam" && !myq.examSubmitted) {
        document.getElementById("myq-btn-submit-exam")?.click();
      } else {
        myq.mode = myq.mode === "study" ? "practice" : "study";
        saveMyqState();
        renderMyq();
      }
    });

    document.getElementById("myq-qa-rand20")?.addEventListener("click", () => {
      stopMyqExamTimer();
      myq.mode = "practice";
      myq.statusFilter = "all";
      myq.categoryFilter = "all";
      buildMyqDeck("all", { randomLimit: 20 });
      closeMyqSheet();
      renderMyq();
      showToast("⚡ 已随机抽取 20 题快测");
    });
    document.getElementById("myq-qa-wrong")?.addEventListener("click", () => {
      const cnt = Object.values(myq.wrongBook).filter(Boolean).length;
      if (!cnt) { showToast("当前暂无错题！"); return; }
      stopMyqExamTimer();
      myq.mode = "practice";
      myq.categoryFilter = "all";
      buildMyqDeck("all", { statusFilter: "wrong" });
      closeMyqSheet();
      renderMyq();
    });
    document.getElementById("myq-qa-exam")?.addEventListener("click", () => { closeMyqSheet(); startMyqExam(); });
    document.getElementById("myq-qa-onepager")?.addEventListener("click", () => {
      stopMyqExamTimer();
      myq.view = "onepager";
      closeMyqSheet();
      saveMyqState();
      renderMyq();
    });
    document.getElementById("myq-qa-reset")?.addEventListener("click", () => {
      stopMyqExamTimer();
      myq = makeDefaultMyqState();
      localStorage.removeItem(MYQ_STORAGE_KEY);
      renderMyq();
      showToast("✓ 已仅清空 myq 记录，pxr 进度完好无损");
    });

    // Search modal
    document.getElementById("myq-btn-open-search")?.addEventListener("click", () => {
      myq.searchOpen = true;
      renderMyqSearch();
      setTimeout(() => document.getElementById("myq-search-input")?.focus(), 40);
    });
    document.getElementById("myq-btn-close-search")?.addEventListener("click", () => {
      myq.searchOpen = false;
      renderMyqSearch();
    });
    document.getElementById("myq-search-input")?.addEventListener("input", (e) => {
      myq.searchQuery = e.target.value;
      renderMyqSearch();
    });
    document.getElementById("myq-btn-clear-search")?.addEventListener("click", () => {
      myq.searchQuery = "";
      const inp = document.getElementById("myq-search-input");
      if (inp) { inp.value = ""; inp.focus(); }
      renderMyqSearch();
    });

    // Sync / share modal
    document.getElementById("myq-btn-open-sync")?.addEventListener("click", () => {
      const m = document.getElementById("myq-sync-backdrop");
      if (m) m.style.display = "flex";
      renderMyqShareModal();
    });
    document.getElementById("myq-btn-close-sync")?.addEventListener("click", () => {
      const m = document.getElementById("myq-sync-backdrop");
      if (m) m.style.display = "none";
    });
    document.querySelectorAll("[data-myq-tab]").forEach((btn) => {
      btn.onclick = () => {
        const t = btn.getAttribute("data-myq-tab");
        document.querySelectorAll("[data-myq-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        ["share", "code"].forEach((k) => {
          const p = document.getElementById(`myq-pane-${k}`);
          if (p) p.style.display = k === t ? "block" : "none";
        });
      };
    });
    document.getElementById("myq-btn-copy-url")?.addEventListener("click", () => {
      const inp = document.getElementById("myq-share-url-input");
      if (inp && navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(() => {});
      showToast("✓ myq 直达链接已复制");
    });
    document.getElementById("myq-btn-export-sync")?.addEventListener("click", () => {
      saveMyqState();
      const raw = localStorage.getItem(MYQ_STORAGE_KEY) || "{}";
      const code = MYQ_SYNC_PREFIX + btoa(unescape(encodeURIComponent(raw)));
      const ta = document.getElementById("myq-sync-textarea");
      const fb = document.getElementById("myq-sync-feedback");
      if (ta) ta.value = code;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).catch(() => {});
      if (fb) fb.textContent = "✓ 已生成并复制 MYQSYNC1 进度码！";
    });
    document.getElementById("myq-btn-import-sync")?.addEventListener("click", () => {
      const ta = document.getElementById("myq-sync-textarea");
      const fb = document.getElementById("myq-sync-feedback");
      const code = (ta ? ta.value : "").trim();
      if (!code.startsWith(MYQ_SYNC_PREFIX)) {
        if (fb) fb.textContent = "✕ 格式有误（须以 MYQSYNC1: 开头）";
        return;
      }
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(code.slice(MYQ_SYNC_PREFIX.length)))));
        localStorage.setItem(MYQ_STORAGE_KEY, JSON.stringify(parsed));
        loadMyqState();
        renderMyq();
        if (fb) fb.textContent = "✓ myq 进度导入成功！";
      } catch (_) {
        if (fb) fb.textContent = "✕ 同步码解析失败，请确认复制完整。";
      }
    });

    // Keyboard shortcuts when inside myq
    document.addEventListener("keydown", (e) => {
      if (activeProfile !== "myq") return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      const inInput = tag === "input" || tag === "textarea";
      if (e.key === "Escape") {
        if (myq.searchOpen) { myq.searchOpen = false; renderMyqSearch(); }
        closeMyqSheet();
        const sm = document.getElementById("myq-sync-backdrop");
        if (sm) sm.style.display = "none";
        return;
      }
      if (inInput) return;
      if (e.key === "/") {
        e.preventDefault();
        myq.searchOpen = true;
        renderMyqSearch();
        setTimeout(() => document.getElementById("myq-search-input")?.focus(), 40);
      } else if (e.key === "ArrowLeft") {
        document.getElementById("myq-btn-prev")?.click();
      } else if (e.key === "ArrowRight") {
        document.getElementById("myq-btn-next")?.click();
      }
    });

    window.addEventListener("resize", () => {
      if (activeProfile === "myq") renderMyq();
    });
  }

  function init() {
    loadMyqState();
    const params = new URLSearchParams(location.search);
    const urlProfile = params.get("profile");
    activeProfile = (urlProfile === "pxr" || urlProfile === "myq") ? urlProfile : "gate";
    bindEvents();
    setProfile(activeProfile, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
