/**
 * 三科考点通关台 - 多科目独立状态机、随机洗牌、逐项精析与智能评分前端主控制器
 * 支持科目：《路由与交换技术》(300题) ⇄ 《密码学与网络安全》(123题) ⇄ 《Web程序设计》(210题)
 */
(function () {
  "use strict";

  const STORAGE_KEY = "dual_subject_exam_review_state_v2";
  const SUBJECTS = window.SUBJECT_BANKS || [];
  const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));
  const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const CHOICE_TYPES = new Set(["single", "multiple", "judge"]);
  const SUBJECTIVE_TYPES = new Set(["short", "config", "calc", "essay", "code"]);

  // 全局与按科目隔离状态
  const state = {
    theme: "dark",
    activeSubjectId: SUBJECTS[0] ? SUBJECTS[0].id : "network",
    mode: "practice", // 'practice' | 'study' | 'exam'
    sheetOpen: false,
    lastFocusedInput: null,
    examTimerId: null,
    bySubject: {}
  };

  /** 初始化单个科目的隔离状态桶 */
  function createSubjectBucket(subj) {
    const qMap = new Map((subj.questions || []).map((q) => [q.id, q]));
    const typeTitleMap = {};
    (subj.types || []).forEach((t) => {
      typeTitleMap[t.key] = t.title || t.label;
    });
    return {
      qMap,
      typeTitleMap,
      scope: "all",
      deckIds: [],
      currentIndex: 0,
      shuffleSeedCount: 1,
      optionOrders: {},
      records: {},
      wrongBook: {},
      starred: {},
      showHintFrame: {},
      examSubmitted: false,
      examSeconds: 0
    };
  }

  function getActiveSubject() {
    return SUBJECT_MAP.get(state.activeSubjectId) || SUBJECTS[0];
  }

  function getBucket(subjId) {
    const id = subjId || state.activeSubjectId;
    if (!state.bySubject[id]) {
      const subj = SUBJECT_MAP.get(id);
      if (subj) state.bySubject[id] = createSubjectBucket(subj);
    }
    return state.bySubject[id];
  }

  function syncThemeAndAccentMeta() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const subj = getActiveSubject();
    if (subj) {
      document.documentElement.setAttribute("data-accent", subj.accent || "sky");
    }
    const meta = document.getElementById("meta-theme-color");
    if (meta) {
      meta.setAttribute("content", state.theme === "dark" ? "#0d1219" : "#f3efe6");
    }
  }

  function showToast(msg) {
    const el = document.getElementById("mobile-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => el.classList.remove("show"), 1600);
  }

  function setSheetOpen(open) {
    state.sheetOpen = Boolean(open);
    const drawer = document.getElementById("answer-sheet-drawer");
    const backdrop = document.getElementById("sheet-backdrop");
    if (drawer) drawer.classList.toggle("open", state.sheetOpen);
    if (backdrop) backdrop.classList.toggle("open", state.sheetOpen);
    if (state.sheetOpen) {
      setTimeout(() => {
        const curCell = document.querySelector("#question-matrix .matrix-cell.m-current");
        if (curCell) {
          curCell.scrollIntoView({ block: "center", behavior: "instant" });
        }
      }, 45);
    }
  }

  /** 打开拓扑图 / 路由表配图全屏高清缩放灯箱 */
  function openImageLightbox(src, caption) {
    const modal = document.getElementById("img-lightbox-backdrop");
    const imgEl = document.getElementById("img-lightbox-target");
    const capEl = document.getElementById("img-lightbox-caption");
    const stage = document.getElementById("img-lightbox-stage");
    if (!modal || !imgEl || !src) return;
    imgEl.src = src;
    if (capEl) capEl.textContent = caption || "原卷高清拓扑配图";
    setLightboxZoom(1);
    modal.style.display = "flex";
    if (stage) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
  }

  function setLightboxZoom(zoomVal) {
    const z = Number(zoomVal) || 1;
    const imgEl = document.getElementById("img-lightbox-target");
    const modal = document.getElementById("img-lightbox-backdrop");
    if (imgEl) {
      imgEl.dataset.zoom = String(z);
      if (z <= 1.01) {
        imgEl.style.width = "";
        imgEl.style.maxWidth = "94vw";
        imgEl.style.maxHeight = "76dvh";
      } else {
        imgEl.style.maxWidth = "none";
        imgEl.style.maxHeight = "none";
        imgEl.style.width = `${Math.round(92 * z)}vw`;
      }
    }
    if (modal) {
      modal.querySelectorAll("[data-lb-zoom]").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.getAttribute("data-lb-zoom")) === z);
      });
    }
  }

  function closeImageLightbox() {
    const modal = document.getElementById("img-lightbox-backdrop");
    if (modal) modal.style.display = "none";
  }

  /** 为指定科目重排所有题目的选项物理顺序 */
  function reshuffleSubjectOptions(subjId) {
    const subj = SUBJECT_MAP.get(subjId);
    const bucket = getBucket(subjId);
    if (!subj || !bucket) return;
    subj.questions.forEach((q) => {
      bucket.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
    });
    bucket.shuffleSeedCount += 1;
  }

  /** 根据范围构建当前科目的随机抽题队列 */
  function buildDeck(scope, shuffleQuestions, targetSubjId) {
    const subjId = targetSubjId || state.activeSubjectId;
    const subj = SUBJECT_MAP.get(subjId);
    const bucket = getBucket(subjId);
    if (!subj || !bucket) return false;

    bucket.scope = scope;
    let pool = [];
    const qs = subj.questions;

    if (scope === "all") {
      pool = qs.map((q) => q.id);
    } else if (scope === "random20") {
      pool = window.ReviewGrader.shuffleArray(qs.map((q) => q.id)).slice(0, 20);
    } else if (scope === "subjective") {
      pool = qs.filter((q) => SUBJECTIVE_TYPES.has(q.type) || q.type === "blank").map((q) => q.id);
    } else if (scope === "wrong") {
      pool = qs.filter((q) => bucket.wrongBook[q.id]).map((q) => q.id);
    } else if (scope === "starred") {
      pool = qs.filter((q) => bucket.starred[q.id]).map((q) => q.id);
    } else {
      pool = qs.filter((q) => q.type === scope).map((q) => q.id);
    }

    if (pool.length === 0) {
      bucket.deckIds = [];
      bucket.currentIndex = 0;
      return false;
    }

    bucket.deckIds = shuffleQuestions ? window.ReviewGrader.shuffleArray(pool) : pool;
    bucket.currentIndex = 0;
    bucket.deckIds.forEach((id) => {
      const q = bucket.qMap.get(id);
      if (q) bucket.optionOrders[id] = window.ReviewGrader.generateOptionOrder(q);
    });
    return true;
  }

  /** 读取本地双科持久化存档 */
  function loadState() {
    SUBJECTS.forEach((subj) => {
      state.bySubject[subj.id] = createSubjectBucket(subj);
    });

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme === "light" || parsed.theme === "dark") state.theme = parsed.theme;
        if (parsed.activeSubjectId && SUBJECT_MAP.has(parsed.activeSubjectId)) {
          state.activeSubjectId = parsed.activeSubjectId;
        }
        if (parsed.bySubject && typeof parsed.bySubject === "object") {
          SUBJECTS.forEach((subj) => {
            const saved = parsed.bySubject[subj.id];
            const bucket = state.bySubject[subj.id];
            if (saved && bucket) {
              if (saved.records && typeof saved.records === "object") bucket.records = saved.records;
              if (saved.wrongBook && typeof saved.wrongBook === "object") bucket.wrongBook = saved.wrongBook;
              if (saved.starred && typeof saved.starred === "object") bucket.starred = saved.starred;
              reconcileBucketRecords(subj, bucket);
            }
          });
        }
      }
    } catch (_) {}

    SUBJECTS.forEach((subj) => {
      reshuffleSubjectOptions(subj.id);
      state.bySubject[subj.id].shuffleSeedCount = 1;
      buildDeck("all", true, subj.id);
    });
    syncThemeAndAccentMeta();
  }

  /** 保存双科存档至 localStorage */
  function saveState() {
    try {
      const serializedBuckets = {};
      SUBJECTS.forEach((subj) => {
        const b = state.bySubject[subj.id];
        if (b) {
          serializedBuckets[subj.id] = {
            records: b.records,
            wrongBook: b.wrongBook,
            starred: b.starred
          };
        }
      });
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme: state.theme,
          activeSubjectId: state.activeSubjectId,
          bySubject: serializedBuckets
        })
      );
    } catch (_) {}
  }

  /** 模拟考计时器 */
  function startExamTimer() {
    stopExamTimer();
    const bucket = getBucket();
    if (bucket) bucket.examSeconds = 0;
    state.examTimerId = setInterval(() => {
      const b = getBucket();
      if (state.mode === "exam" && b && !b.examSubmitted) {
        b.examSeconds += 1;
        const el = document.getElementById("exam-timer-val");
        if (el) el.textContent = formatTime(b.examSeconds);
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  /** 题库升级调整单题分值后，自动按用户原草稿或比例无损校准历史得分，避免旧分值溢出 */
  function reconcileBucketRecords(subj, bucket) {
    if (!subj || !bucket || !bucket.records) return;
    Object.keys(bucket.records).forEach((qidStr) => {
      const q = bucket.qMap.get(Number(qidStr));
      const rec = bucket.records[qidStr];
      if (!q || !rec) return;
      if (!rec.submitted) {
        rec.maxScore = q.score;
        return;
      }
      if (rec.maxScore !== q.score) {
        if (hasDraftFilled(q, rec)) {
          let res;
          if (CHOICE_TYPES.has(q.type)) {
            res = window.ReviewGrader.gradeChoiceQuestion(q, rec.draft);
          } else if (q.type === "blank") {
            res = window.ReviewGrader.gradeBlankQuestion(q, rec.draft);
          } else {
            res = window.ReviewGrader.gradeShortAnswer(q, rec.draft);
          }
          rec.score = res.score;
          rec.maxScore = res.maxScore;
          rec.status = res.status;
          rec.isFull = res.isFull;
          rec.similarityPct = res.similarityPct;
          rec.keypointResults = res.keypointResults;
        } else if (rec.maxScore > 0) {
          rec.score = window.ReviewGrader.round1((rec.score / rec.maxScore) * q.score);
          rec.maxScore = q.score;
        } else {
          rec.maxScore = q.score;
        }
      }
    });
  }

  /** 获取或初始化当前科目下某题的作答记录 */
  function getRecord(q, bucketArg) {
    const bucket = bucketArg || getBucket();
    if (!bucket.records[q.id]) {
      let defaultDraft = "";
      if (CHOICE_TYPES.has(q.type)) {
        defaultDraft = [];
      } else if (q.type === "blank") {
        defaultDraft = (q.blanks || []).map(() => "");
      }
      bucket.records[q.id] = {
        draft: defaultDraft,
        submitted: false,
        score: 0,
        maxScore: q.score,
        status: "unanswered"
      };
    }
    return bucket.records[q.id];
  }

  function hasDraftFilled(q, rec) {
    if (!rec) return false;
    if (CHOICE_TYPES.has(q.type)) {
      return Array.isArray(rec.draft) && rec.draft.length > 0;
    }
    if (q.type === "blank") {
      return Array.isArray(rec.draft) && rec.draft.some((v) => String(v || "").trim().length > 0);
    }
    return String(rec.draft || "").trim().length > 0;
  }

  /** 对单题执行判分并维护当前科目的独立错题本 */
  function evaluateQuestion(q) {
    const bucket = getBucket();
    const rec = getRecord(q, bucket);
    let res;
    if (CHOICE_TYPES.has(q.type)) {
      res = window.ReviewGrader.gradeChoiceQuestion(q, rec.draft);
    } else if (q.type === "blank") {
      res = window.ReviewGrader.gradeBlankQuestion(q, rec.draft);
    } else {
      res = window.ReviewGrader.gradeShortAnswer(q, rec.draft);
    }

    rec.submitted = true;
    rec.score = res.score;
    rec.maxScore = res.maxScore;
    rec.status = res.status;
    rec.isFull = res.isFull;
    rec.similarityPct = res.similarityPct;
    rec.keypointResults = res.keypointResults;
    rec.blankDetails = res.blankDetails;

    if (!res.isFull) {
      bucket.wrongBook[q.id] = true;
    } else if (bucket.wrongBook[q.id]) {
      delete bucket.wrongBook[q.id];
    }
    saveState();
  }

  /** 计算指定科目全库已答进度（供顶栏双科切换胶囊实时展示） */
  function computeSubjectGlobalProgress(subjId) {
    const subj = SUBJECT_MAP.get(subjId);
    const bucket = getBucket(subjId);
    if (!subj || !bucket) return { done: 0, total: 0, score: 0 };
    let done = 0;
    let score = 0;
    subj.questions.forEach((q) => {
      const r = bucket.records[q.id];
      if (r && r.submitted) {
        done += 1;
        score += r.score;
      }
    });
    return {
      done,
      total: subj.questions.length,
      score: window.ReviewGrader.round1(score)
    };
  }

  /** 计算当前激活科目抽题队列（Active Deck）的实时耦合统计数据 */
  function computeDeckStats() {
    const subj = getActiveSubject();
    const bucket = getBucket();
    let answeredCount = 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let earnedScore = 0;
    let totalMaxScore = 0;

    const byType = {};
    (subj.types || []).forEach((t) => {
      byType[t.key] = { label: t.label, earned: 0, max: 0, done: 0, total: 0, bankTotal: 0 };
    });
    subj.questions.forEach((q) => {
      if (byType[q.type]) byType[q.type].bankTotal += 1;
    });

    const isExamRunning = state.mode === "exam" && !bucket.examSubmitted;

    bucket.deckIds.forEach((id) => {
      const q = bucket.qMap.get(id);
      if (!q) return;
      totalMaxScore += q.score;
      if (byType[q.type]) {
        byType[q.type].max += q.score;
        byType[q.type].total += 1;
      }

      const rec = bucket.records[id];
      if (isExamRunning) {
        if (hasDraftFilled(q, rec)) {
          answeredCount += 1;
          if (byType[q.type]) byType[q.type].done += 1;
        }
      } else if (rec && rec.submitted) {
        answeredCount += 1;
        earnedScore += rec.score;
        if (byType[q.type]) {
          byType[q.type].earned += rec.score;
          byType[q.type].done += 1;
        }
        if (rec.status === "correct") correctCount += 1;
        else if (rec.status === "partial") partialCount += 1;
        else wrongCount += 1;
      }
    });

    return {
      deckTotal: bucket.deckIds.length,
      bankTotal: subj.questions.length,
      answeredCount,
      correctCount,
      partialCount,
      wrongCount,
      unansweredCount: bucket.deckIds.length - answeredCount,
      earnedScore: window.ReviewGrader.round1(earnedScore),
      totalMaxScore: window.ReviewGrader.round1(totalMaxScore),
      wrongBookTotal: Object.keys(bucket.wrongBook).length,
      starredTotal: Object.keys(bucket.starred).length,
      byType
    };
  }

  /** 为横向滚动胶囊条动态更新左右边缘渐隐遮罩状态 */
  function attachScrollFadeMask(el) {
    if (!el) return;
    const updateMask = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) {
        el.classList.remove("fade-left", "fade-right", "fade-both");
        return;
      }
      const atLeft = el.scrollLeft <= 5;
      const atRight = el.scrollLeft >= maxScroll - 5;
      el.classList.toggle("fade-right", atLeft && !atRight);
      el.classList.toggle("fade-left", !atLeft && atRight);
      el.classList.toggle("fade-both", !atLeft && !atRight);
    };
    if (!el._fadeBound) {
      el.addEventListener("scroll", updateMask, { passive: true });
      el._fadeBound = true;
    }
    requestAnimationFrame(updateMask);
  }

  /** 构建科目专属快捷符号输入条 HTML（路由交换仅在配置/命令实验题按需展示，密码学展示公式符号，Web程序设计展示代码符号） */
  function buildIosSymbolBarHtml(q) {
    const subj = getActiveSubject();
    if (subj && subj.id === "network" && q && q.type !== "config" && q.id !== 123) {
      return "";
    }
    const syms = (subj && subj.symbols && subj.symbols.length)
      ? subj.symbols
      : ["/", "-", ".", "=", "(", ")"];
    const labelText = subj.id === "crypto"
      ? "公式符号:"
      : subj.id === "web"
        ? "代码符号:"
        : "配置命令:";
    const chips = syms
      .map((sym) => `<button type="button" class="sym-chip" data-insert-sym="${sym.replace(/"/g, "&quot;")}">${(sym.trim() || sym).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</button>`)
      .join("");
    return `<div class="ios-symbol-bar h-scroll-fade fade-right" aria-label="快捷符号输入"><span class="ios-sym-label">${labelText}</span>${chips}</div>`;
  }

  /** 渲染全局界面 */
  function render() {
    if (!SUBJECTS.length) return;
    syncThemeAndAccentMeta();
    const stats = computeDeckStats();
    renderSubjectSwitcher();
    renderHeader(stats);
    renderControlBar(stats);
    renderExamReport(stats);
    renderQuestionCard();
    renderSidebar(stats);
    renderMobileThumbBar(stats);
    document.querySelectorAll(".mode-tabs, .scope-filters, .status-pills, .matrix-jump-bar, .ios-symbol-bar").forEach(attachScrollFadeMask);
  }

  /** 渲染顶栏多科目一键切换器（带实时独立进度，iOS 窄屏三科紧凑对齐零挤压） */
  function renderSubjectSwitcher() {
    const box = document.getElementById("subject-switcher");
    if (!box) return;
    const isNarrow = window.innerWidth <= 440;
    const isTriNarrow = isNarrow && SUBJECTS.length >= 3;
    const fallbackCompact = { network: "路由", crypto: "密码", web: "Web" };
    box.innerHTML = SUBJECTS.map((s) => {
      const isActive = s.id === state.activeSubjectId;
      const prog = computeSubjectGlobalProgress(s.id);
      const cls = `subj-tab-btn ${isActive ? "active accent-" + (s.accent || "sky") : ""}`;
      const dispName = isTriNarrow
        ? (s.mobileName || fallbackCompact[s.id] || s.shortName)
        : (isNarrow ? s.shortName : s.name);
      return `
        <button type="button" role="tab" aria-selected="${isActive}" class="${cls}" data-subject-id="${s.id}" title="${s.name}（已完成 ${prog.done} / ${prog.total} 题）">
          <span class="subj-tab-main">${s.icon} ${dispName}</span>
          <span class="subj-tab-meta">${prog.done}/${prog.total}</span>
        </button>
      `;
    }).join("");

    box.querySelectorAll("[data-subject-id]").forEach((btn) => {
      btn.onclick = () => {
        const nextId = btn.getAttribute("data-subject-id");
        if (!nextId || nextId === state.activeSubjectId) return;
        if (state.mode === "exam") {
          stopExamTimer();
          state.mode = "practice";
        }
        state.activeSubjectId = nextId;
        setSheetOpen(false);
        saveState();
        render();
        showToast(`已切换至：${getActiveSubject().name}`);
      };
    });
  }

  /** 渲染顶栏（100% 耦合当前激活科目的统计数字） */
  function renderHeader(stats) {
    const subj = getActiveSubject();
    const bucket = getBucket();
    const isMobile = window.innerWidth <= 480;

    const emblemEl = document.getElementById("brand-emblem");
    if (emblemEl) emblemEl.textContent = subj.badgeText || "⇄";
    const subEl = document.getElementById("brand-sub");
    if (subEl) subEl.textContent = `${subj.shortName} · ${subj.subtitle || "123 题精校"}`;

    const modeNames = isMobile
      ? {
          practice: "随机刷题",
          study: "背题速览",
          exam: bucket.examSubmitted ? "模拟考(已交)" : "模拟考场"
        }
      : {
          practice: "随机抽题刷题模式",
          study: "背题透视速览模式",
          exam: bucket.examSubmitted ? "全真模拟考（已交卷）" : "全真模拟考场（作答中）"
        };

    document.getElementById("pill-mode-text").textContent = modeNames[state.mode];
    document.getElementById("pill-shuffle-text").textContent = `选项随机洗牌 #${bucket.shuffleSeedCount}`;
    document.getElementById("pill-progress-text").textContent = isMobile
      ? `进度 ${stats.answeredCount}/${stats.deckTotal}`
      : `总进度 ${stats.answeredCount} / ${stats.deckTotal}`;

    const scorePill = document.getElementById("pill-score-text");
    if (state.mode === "exam" && !bucket.examSubmitted) {
      scorePill.textContent = isMobile
        ? `满分 ${stats.totalMaxScore.toFixed(0)}`
        : `交卷后判分（满分 ${stats.totalMaxScore.toFixed(1)}）`;
    } else {
      scorePill.textContent = isMobile
        ? `得分 ${stats.earnedScore.toFixed(1)}/${stats.totalMaxScore.toFixed(1)}`
        : `当前得分 ${stats.earnedScore.toFixed(1)} / ${stats.totalMaxScore.toFixed(1)}`;
    }

    const timerWrap = document.getElementById("pill-timer-wrap");
    if (state.mode === "exam") {
      timerWrap.style.display = "inline-flex";
      document.getElementById("exam-timer-val").textContent = formatTime(bucket.examSeconds);
    } else {
      timerWrap.style.display = "none";
    }

    const themeBtn = document.getElementById("btn-toggle-theme");
    const isNarrow = window.innerWidth <= 430;
    themeBtn.textContent = state.theme === "dark"
      ? (isNarrow ? "☀ 亮色" : "☀ 宣纸亮色")
      : (isNarrow ? "☾ 暗夜" : "☾ 极客暗夜");
  }

  /** 动态渲染当前科目的模式与题型筛选胶囊栏 */
  function renderControlBar(stats) {
    const subj = getActiveSubject();
    const bucket = getBucket();

    const subjBankMax = window.ReviewGrader.round1(
      (subj.questions || []).reduce((acc, item) => acc + (item.score || 0), 0)
    );
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const m = btn.getAttribute("data-mode");
      btn.classList.remove("active", "exam-active");
      if (m === "exam") {
        btn.textContent = `◷ 全真模拟考场 (${subjBankMax.toFixed(0)}分)`;
      }
      if (m === state.mode) {
        btn.classList.add(m === "exam" ? "exam-active" : "active");
      }
    });

    const scopeContainer = document.getElementById("scope-filters");
    if (!scopeContainer) return;

    const pills = [
      { key: "all", text: `全卷乱序 (${stats.bankTotal})` }
    ];
    (subj.types || []).forEach((t) => {
      const cnt = stats.byType[t.key] ? stats.byType[t.key].bankTotal : 0;
      pills.push({ key: t.key, text: `${t.label} (${cnt})` });
    });
    pills.push({ key: "wrong", text: `⚑ 错题/薄弱 (${stats.wrongBookTotal})` });
    pills.push({ key: "starred", text: `★ 收藏 (${stats.starredTotal})` });

    scopeContainer.innerHTML = pills
      .map((p) => `<button type="button" class="tab-btn ${bucket.scope === p.key ? "active" : ""}" data-scope="${p.key}">${p.text}</button>`)
      .join("");

    scopeContainer.querySelectorAll("[data-scope]").forEach((btn) => {
      btn.onclick = () => {
        const sc = btn.getAttribute("data-scope");
        if (state.mode === "exam" && !bucket.examSubmitted) {
          stopExamTimer();
          state.mode = "practice";
        }
        buildDeck(sc, true);
        render();
        const activeBtn = scopeContainer.querySelector(`[data-scope="${sc}"]`);
        if (activeBtn) {
          activeBtn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
        }
      };
    });
  }

  /** 渲染模拟考交卷成绩单 */
  function renderExamReport(stats) {
    const bucket = getBucket();
    const subj = getActiveSubject();
    const container = document.getElementById("exam-report-slot");
    if (state.mode !== "exam" || !bucket.examSubmitted) {
      container.innerHTML = "";
      return;
    }
    const rate = stats.totalMaxScore > 0 ? Math.round((stats.earnedScore / stats.totalMaxScore) * 100) : 0;
    container.innerHTML = `
      <section class="exam-report-card">
        <div class="report-header">
          <div>
            <h2 class="report-title">${subj.name} · 模拟考成绩单</h2>
            <div style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
              用时 <code>${formatTime(bucket.examSeconds)}</code> · 满分题 <strong>${stats.correctCount}</strong> 道 · 部分得分 <strong>${stats.partialCount}</strong> 道 · 失分题 <strong>${stats.wrongCount}</strong> 道（已自动归入本科目错题本）
            </div>
          </div>
          <div class="report-score-big">${stats.earnedScore.toFixed(1)} / ${stats.totalMaxScore.toFixed(1)} 分 (${rate}%)</div>
        </div>
      </section>
    `;
  }

  /** 构建题干附带的路由表配图/终端输出块或结构化防火墙规则表 */
  function buildQuestionAttachmentsHtml(q) {
    const fmt = window.ReviewGrader.formatRichText;
    let html = "";

    if (q.figureCode || q.figureImage) {
      const codeBlock = q.figureCode
        ? `<pre class="q-figure-terminal"><code>${q.figureCode.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>`
        : "";
      let imgBlock = "";
      if (q.figureImage) {
        if (q.figureDirect) {
          const cap = q.figureCaption || "原卷网络拓扑结构图";
          const safeCap = cap.replace(/"/g, "&quot;");
          imgBlock = `
            <figure class="q-figure-direct">
              <figcaption class="q-figure-direct-head">
                <span class="q-figure-cap-text">🗺 ${fmt(cap)}</span>
                <span class="q-zoom-pill">🔍 点图放大</span>
              </figcaption>
              <div class="q-figure-img-box" data-zoom-src="${q.figureImage}" data-zoom-cap="${safeCap}" role="button" tabindex="0" aria-label="点击全屏放大查看拓扑图">
                <img class="q-figure-img direct" src="${q.figureImage}" alt="${safeCap}" />
              </div>
            </figure>
          `;
        } else {
          imgBlock = `<details class="q-orig-img-details"><summary>🖼 查看原卷路由表内嵌截图原件（可点图放大）</summary><img class="q-figure-img" data-zoom-src="${q.figureImage}" data-zoom-cap="原卷路由表内嵌截图" src="${q.figureImage}" alt="原卷路由表配图" /></details>`;
        }
      }
      html += `<div class="q-figure-wrap">${codeBlock}${imgBlock}</div>`;
    }

    if (Array.isArray(q.table) && q.table.length > 1) {
      const headCells = q.table[0].map((c) => `<th>${fmt(c)}</th>`).join("");
      const bodyRows = q.table
        .slice(1)
        .map((row) => `<tr>${row.map((c) => `<td><code>${fmt(c)}</code></td>`).join("")}</tr>`)
        .join("");
      html += `
        <div class="q-table-scroll">
          <table class="q-rule-table">
            <thead><tr>${headCells}</tr></thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
      `;
    }
    return html;
  }

  /** 渲染中央当前试题卡片 */
  function renderQuestionCard() {
    const subj = getActiveSubject();
    const bucket = getBucket();
    const container = document.getElementById("question-card-slot");

    if (!bucket.deckIds.length) {
      container.innerHTML = `
        <div class="question-card" style="text-align:center;padding:48px 24px;">
          <div style="font-size:20px;font-weight:700;margin-bottom:10px;">当前筛选范围内暂无题目</div>
          <p style="color:var(--text-secondary);margin-bottom:20px;">《${subj.name}》的错题本或收藏夹暂为空，可切回全卷随机刷题。</p>
          <button class="btn-primary" id="btn-back-all">🎲 返回《${subj.shortName}》全卷 ${subj.questions.length} 题</button>
        </div>
      `;
      const backBtn = document.getElementById("btn-back-all");
      if (backBtn) {
        backBtn.onclick = () => {
          buildDeck("all", true);
          render();
        };
      }
      return;
    }

    const qId = bucket.deckIds[bucket.currentIndex];
    const q = bucket.qMap.get(qId);
    const rec = getRecord(q, bucket);
    const fmt = window.ReviewGrader.formatRichText;
    const isStarred = Boolean(bucket.starred[q.id]);
    const isStudy = state.mode === "study";
    const isExamRunning = state.mode === "exam" && !bucket.examSubmitted;
    const showFeedback = isStudy || (!isExamRunning && rec.submitted) || (state.mode === "exam" && bucket.examSubmitted);

    const optOrder = bucket.optionOrders[q.id] || window.ReviewGrader.generateOptionOrder(q);
    bucket.optionOrders[q.id] = optOrder;

    const typeTitle = bucket.typeTitleMap[q.type] || "试题";
    const origBadge = q.origNo ? ` · 原卷 ${q.origNo}` : ` · 第 ${q.id} 题`;
    const multiHint = q.type === "multiple" ? `<span class="badge-multi-tip">多选全对得分</span>` : "";
    const shuffleBadge =
      q.type === "single" || q.type === "multiple"
        ? `<span class="badge-shuffle" title="每次抽题或重排均会随机打乱选项位置">⇄ 选项随机放置</span>`
        : "";

    let bodyHtml = "";

    // 1. 选择题 & 判断题
    if (CHOICE_TYPES.has(q.type)) {
      const optMap = new Map(q.options.map((o) => [o.id, o]));
      const selectedSet = new Set(Array.isArray(rec.draft) ? rec.draft : []);
      const answerSet = new Set(q.answer || []);

      const rowsHtml = optOrder
        .map((origId, idx) => {
          const opt = optMap.get(origId);
          if (!opt) return "";
          const dispLetter = q.type === "judge" ? (origId === "T" ? "√" : "×") : LETTERS[idx];
          const isSelected = selectedSet.has(origId);
          const isTruth = answerSet.has(origId);

          let rowClass = "option-row";
          let rightTag = "";

          if (showFeedback) {
            rowClass += " locked";
            if (isTruth && (isSelected || isStudy)) {
              rowClass += " state-correct";
              rightTag = `<span class="opt-tag" style="color:var(--accent-emerald);">✓ 正确项</span>`;
            } else if (isTruth && !isSelected) {
              rowClass += q.type === "multiple" ? " state-missed" : " state-correct";
              rightTag = `<span class="opt-tag" style="color:var(--accent-amber);">★ 正确答案</span>`;
            } else if (!isTruth && isSelected) {
              rowClass += " state-wrong";
              rightTag = `<span class="opt-tag" style="color:var(--accent-coral);">✕ 误选</span>`;
            }
          } else if (isSelected) {
            rowClass += " selected";
          }

          return `
            <button type="button" class="${rowClass}" data-opt-id="${origId}">
              <span class="opt-letter">${dispLetter}</span>
              <span class="opt-text">${fmt(opt.text)}</span>
              ${rightTag}
            </button>
          `;
        })
        .join("");

      bodyHtml = `<div class="options-list">${rowsHtml}</div>`;
    }

    // 2. 填空题
    else if (q.type === "blank") {
      const inputs = Array.isArray(rec.draft) ? rec.draft : q.blanks.map(() => "");
      const blanksHtml = q.blanks
        .map((b, idx) => {
          const rawVal = String(inputs[idx] || "");
          const displayVal = isStudy && !rawVal ? String(b.standard || "") : rawVal;
          const escapedVal = displayVal
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
          let borderStyle = "";
          if (showFeedback && !isStudy && rec.blankDetails && rec.blankDetails[idx]) {
            borderStyle = rec.blankDetails[idx].matched
              ? "border-color:var(--accent-emerald);"
              : "border-color:var(--accent-coral);";
          }
          return `
            <div class="blank-item">
              <span class="blank-label">${b.label}</span>
              <textarea
                rows="1"
                class="blank-input"
                data-blank-idx="${idx}"
                placeholder="输入 ${b.label} 答案..."
                style="${borderStyle}"
                autocomplete="off"
                autocapitalize="none"
                autocorrect="off"
                spellcheck="false"
              >${escapedVal}</textarea>
            </div>
          `;
        })
        .join("");
      const symBar = !isStudy ? buildIosSymbolBarHtml(q) : "";
      bodyHtml = `<div class="blanks-wrap">${symBar}${blanksHtml}</div>`;
    }

    // 3. 主观题（简答 short / 计算分析 calc / 综合论述 essay）
    else if (SUBJECTIVE_TYPES.has(q.type)) {
      const draftText = String(rec.draft || "");
      const escapedVal = draftText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const hintOpen = Boolean(bucket.showHintFrame[q.id]);
      const hintBoxHtml = hintOpen
        ? `
          <div class="standard-box" style="margin-top:6px;border-style:dashed;">
            <div class="standard-box-title" style="color:var(--accent-sky);">💡 本题 ${(q.keypoints || []).length} 个核心采分维度提示（围绕以下要点/数值作答）</div>
            <div class="keypoints-pills">
              ${(q.keypoints || []).map((kp) => `<span class="kp-pill miss">${kp.label.split("（")[0]}</span>`).join("")}
            </div>
          </div>
        `
        : "";

      const symBar = !isStudy ? buildIosSymbolBarHtml(q) : "";
      const placeholderTip = q.type === "calc"
        ? "在此写出关键推导步骤与最终计算结果（点击上方快捷按钮可快速插入命令/公式符号，支持反复点击「智能贴合度评分」）..."
        : q.type === "config"
          ? "在此输入各步骤 Cisco IOS 配置命令、提示符或对应填空答案（点击上方配置命令可快捷插入关键字，支持反复点击「智能贴合度评分」）..."
          : q.type === "code"
            ? "在此编写 HTML / CSS / JavaScript 核心代码与关键实现说明（点击上方代码符号可快捷插入标签与运算符，支持反复点击「智能贴合度评分」）..."
            : "在此输入你的回答要点（命中核心采分点越全、与标准答案术语越贴合，得分越高；支持随时修改重复评分）...";

      bodyHtml = `
        <div class="short-editor-wrap">
          ${symBar}
          <textarea
            id="short-answer-input"
            class="short-textarea"
            placeholder="${placeholderTip}"
            autocomplete="off"
            autocapitalize="none"
            autocorrect="off"
            spellcheck="false"
          >${escapedVal}</textarea>
          <div class="short-helper-bar">
            <span>当前字数：<strong id="short-char-count">${draftText.trim().length}</strong> 字 · 满分 <strong>${q.score.toFixed(1)}</strong> 分</span>
            <div class="sample-btns">
              <button type="button" class="mini-btn" id="btn-short-hint">${hintOpen ? "▴ 收起要点提示" : "◈ 提示采分维度"}</button>
              <button type="button" class="mini-btn btn-mnemonic-fill" id="btn-short-sample-mid" title="一键填入大白话极简速背版（好记不啰嗦，稳拿 75%~90% 高分）">${q.type === "short" || q.type === "essay" ? "✦ 填入极简速背版" : "✦ 填入精简速背版"}</button>
              ${q.cheatTrick && q.cheatTrick.skeleton ? `<button type="button" class="mini-btn btn-cheat-fill" id="btn-short-cheat" title="一键填入考场万能偷鸡套壳代码/最短命令缩写（稳蹭 85%+ 分）">🦊 填入偷鸡套壳</button>` : ""}
              <button type="button" class="mini-btn" id="btn-short-clear">↺ 清空重默</button>
            </div>
          </div>
          ${hintBoxHtml}
        </div>
      `;
    }

    // 底部操作区
    let actionButtonsHtml = "";
    if (!isStudy && !isExamRunning) {
      if (q.type === "multiple" || q.type === "blank") {
        actionButtonsHtml += `<button type="button" class="btn-primary" id="btn-submit-current">${rec.submitted ? "↻ 更新判分" : "✓ 提交判分"}</button>`;
      } else if (SUBJECTIVE_TYPES.has(q.type)) {
        actionButtonsHtml += `<button type="button" class="btn-primary" id="btn-submit-current">${rec.submitted ? "↻ 重新智能评分" : "✦ 智能贴合度评分"}</button>`;
      }
      if (rec.submitted) {
        actionButtonsHtml += `<button type="button" class="btn-secondary" id="btn-retry-current">↺ 重做本题${q.options && q.type !== "judge" && !q.noShuffle ? "并重排选项" : ""}</button>`;
      } else if ((q.type === "single" || q.type === "multiple") && !q.noShuffle) {
        actionButtonsHtml += `<button type="button" class="btn-secondary" id="btn-reshuffle-one">⇄ 重排本题选项</button>`;
      }
    } else if (isExamRunning) {
      actionButtonsHtml += `<button type="button" class="btn-amber" id="btn-submit-exam">✓ 交卷并计算总分</button>`;
    }

    const attachmentsHtml = buildQuestionAttachmentsHtml(q);
    const placeAttachmentsAboveStem = Boolean(
      q.figureDirect || (subj.id === "network" && q.type === "calc" && Array.isArray(q.table))
    );
    const feedbackHtml = showFeedback ? buildFeedbackHtml(q, rec, optOrder, isStudy) : "";

    container.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">${typeTitle}${origBadge}（${q.score.toFixed(1)} 分）</span>
            <span class="badge-cat">${q.category || subj.shortName}</span>
            ${multiHint}
            ${shuffleBadge}
          </div>
          <div class="q-actions-top">
            <span style="font-size:13px;color:var(--text-secondary);">抽题序号 ${bucket.currentIndex + 1} / ${bucket.deckIds.length}</span>
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" id="btn-star-current">
              ${isStarred ? "★ 已收藏" : "☆ 收藏"}
            </button>
          </div>
        </div>

        ${placeAttachmentsAboveStem ? attachmentsHtml : ""}

        <h2 class="q-stem">${fmt(q.stem)}</h2>

        ${placeAttachmentsAboveStem ? "" : attachmentsHtml}

        ${bodyHtml}

        ${feedbackHtml}

        <div class="q-footer-nav ${actionButtonsHtml ? "" : "mobile-empty-footer"}">
          <div class="nav-group nav-prev-next-group">
            <button type="button" class="btn-secondary" id="btn-prev-q" ${bucket.currentIndex === 0 ? "disabled" : ""}>← 上一题</button>
            <button type="button" class="btn-secondary" id="btn-next-q" ${bucket.currentIndex >= bucket.deckIds.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          <div class="nav-group">
            ${actionButtonsHtml}
          </div>
        </div>
      </article>
    `;

    bindQuestionCardEvents(q, rec, isStudy, isExamRunning);
    syncAllAnswerFieldHeights();
    requestAnimationFrame(syncAllAnswerFieldHeights);
  }

  /**
   * 自适应撑高主观题与填空题文本框（零内部滚动截断、100% 展示答案全貌，并保护移动端软键盘打字零跳屏）
   */
  function autoResizeTextarea(el) {
    if (!el || el.tagName !== "TEXTAREA") return;
    const wrap = el.closest(".short-editor-wrap, .blank-item");
    const prevScrollX = window.scrollX;
    const prevScrollY = window.scrollY;
    if (wrap) {
      wrap.style.minHeight = `${wrap.offsetHeight}px`;
    }
    el.style.height = "auto";
    const cs = window.getComputedStyle(el);
    const borderV = cs.boxSizing === "border-box"
      ? (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0)
      : 0;
    const minH = parseFloat(cs.minHeight) || 0;
    const targetH = Math.max(minH, Math.ceil(el.scrollHeight + borderV));
    el.style.height = `${targetH}px`;
    if (wrap) {
      wrap.style.minHeight = "";
    }
    if (window.scrollY !== prevScrollY || window.scrollX !== prevScrollX) {
      window.scrollTo(prevScrollX, prevScrollY);
    }
  }

  function syncAllAnswerFieldHeights() {
    document.querySelectorAll("textarea.blank-input, #short-answer-input").forEach((el) => {
      autoResizeTextarea(el);
    });
  }

  /** 剥离极简速背版中的 **关键词** 与 `代码` 标记，输出可直接交卷/复制的干净纯文本 */
  function stripMemoryMarkup(rawStr) {
    return String(rawStr || "")
      .replace(/\*\*([^*\n]+?)\*\*/g, "$1")
      .replace(/`([^`\n]+?)`/g, "$1")
      .trim();
  }

  /** 将极简速背版（1. 2. 大点 + ① ② 小点 + **核心采分词** + `代码`）格式化为分行清爽、一眼入脑的 HTML */
  function formatMemorySampleHtml(rawStr) {
    const escaped = String(rawStr || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const renderLine = (line) => {
      const codes = [];
      const tokenized = line.replace(/`([^`\n]+)`/g, (_m, inner) => {
        const idx = codes.length;
        codes.push(`<code class="inline-code">${inner}</code>`);
        return `\x01MEMCODE_${idx}\x02`;
      });
      return tokenized
        .replace(/\*\*([^*\n]+?)\*\*/g, '<mark class="mem-kw">$1</mark>')
        .replace(/(^|[；;。]\s*)(\d+\.)(?!\d)\s*/g, '$1<strong class="mem-lead">$2</strong> ')
        .replace(/([①②③④⑤⑥⑦⑧])\s*/g, '<span class="mem-sub">$1</span> ')
        .replace(/\x01MEMCODE_(\d+)\x02/g, (_m, idx) => codes[Number(idx)]);
    };

    const lines = escaped.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length === 0) return "";
    return lines
      .map((line) => {
        const isSub = /^\s{2,}|^\s*[①②③④⑤⑥⑦⑧]/.test(line);
        return `<div class="mem-line${isSub ? " mem-line-sub" : ""}">${renderLine(line.trim())}</div>`;
      })
      .join("");
  }

  /** 构建判分反馈、采分点胶囊与标准答案卡片 */
  function buildFeedbackHtml(q, rec, optOrder, isStudy) {
    const fmt = window.ReviewGrader.formatRichText;
    let headlineHtml = "";
    let extraDetailHtml = "";

    if (isStudy && !rec.submitted) {
      headlineHtml = `<div class="score-headline correct">📖 背题透视模式 · 标准答案与考点精讲</div>`;
    } else if (SUBJECTIVE_TYPES.has(q.type)) {
      const pct = rec.similarityPct || 0;
      const cls = rec.status === "correct" ? "correct" : rec.status === "partial" ? "partial" : "wrong";
      const titleIcon = rec.status === "correct" ? "✓ 满分达成" : rec.status === "partial" ? "◈ 按贴合度得分" : "✕ 尚未命中核心采分点";
      headlineHtml = `
        <div class="score-headline ${cls}">
          <span>${titleIcon}：${rec.score.toFixed(1)} / ${q.score.toFixed(1)} 分</span>
        </div>
        <div class="similarity-meter">
          <span>标准答案贴合度 ${pct}%</span>
          <div class="meter-track"><div class="meter-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    } else {
      const cls = rec.status === "correct" ? "correct" : rec.status === "partial" ? "partial" : "wrong";
      const label = rec.status === "correct" ? "✓ 回答正确" : rec.status === "partial" ? "◈ 部分正确" : "✕ 回答有误";
      headlineHtml = `<div class="score-headline ${cls}">${label}（${rec.score.toFixed(1)} / ${q.score.toFixed(1)} 分）</div>`;
    }

    if (CHOICE_TYPES.has(q.type)) {
      const optMap = new Map(q.options.map((o) => [o.id, o]));
      const selectedSet = new Set(Array.isArray(rec.draft) ? rec.draft : []);
      const answerSet = new Set(q.answer || []);
      const orderedItems = optOrder.map((origId, idx) => {
        const opt = optMap.get(origId) || {};
        const letter = q.type === "judge" ? (origId === "T" ? "正确（√）" : "错误（×）") : LETTERS[idx];
        const badgeShort = q.type === "judge" ? (origId === "T" ? "√" : "×") : LETTERS[idx];
        return {
          origId,
          letter,
          badgeShort,
          text: opt.text || "",
          explain: opt.explain || "",
          isTruth: answerSet.has(origId),
          isSelected: selectedSet.has(origId)
        };
      });

      const correctDisplay = orderedItems.filter((item) => item.isTruth);
      const ansSummary = q.type === "judge"
        ? correctDisplay.map((c) => `<code>${c.letter}</code>`).join(" ")
        : correctDisplay.map((c) => `<strong>${c.letter}</strong>（${fmt(c.text)}）`).join(" ； ");

      const hasPerOptionExplain = orderedItems.some((item) => Boolean(item.explain));
      let perOptionHtml = "";
      if (hasPerOptionExplain) {
        const cardsHtml = orderedItems
          .map((item) => {
            let stateCls = "is-distractor";
            let statusBadge = `<span class="opt-exp-tag tag-distractor">干扰项</span>`;
            if (item.isTruth) {
              stateCls = "is-truth";
              if (!isStudy && rec.submitted && !item.isSelected && q.type === "multiple") {
                statusBadge = `<span class="opt-exp-tag tag-missed">★ 漏选正确项</span>`;
              } else {
                statusBadge = `<span class="opt-exp-tag tag-truth">✓ 正确项</span>`;
              }
            } else if (!isStudy && rec.submitted && item.isSelected) {
              stateCls = "is-mistake";
              statusBadge = `<span class="opt-exp-tag tag-mistake">✕ 误选干扰项</span>`;
            }
            return `
              <div class="opt-explain-card ${stateCls}">
                <div class="opt-exp-head">
                  <span class="opt-exp-letter">${item.badgeShort}</span>
                  <span class="opt-exp-option-text">${fmt(item.text)}</span>
                  ${statusBadge}
                </div>
                ${item.explain ? `<div class="opt-exp-body">${fmt(item.explain)}</div>` : ""}
              </div>
            `;
          })
          .join("");

        perOptionHtml = `
          <div class="opt-explain-section">
            <div class="opt-explain-heading">📋 逐项深度拆解（按当前排列 · 吃透每一个选项）</div>
            <div class="opt-explain-list">${cardsHtml}</div>
          </div>
        `;
      }

      extraDetailHtml = `
        <div class="standard-box">
          <div class="standard-box-title">当前排列下的标准答案</div>
          <div>${ansSummary}</div>
        </div>
        ${perOptionHtml}
      `;
    } else if (q.type === "blank") {
      const inputs = Array.isArray(rec.draft) ? rec.draft : [];
      const details = Array.isArray(rec.blankDetails) ? rec.blankDetails : [];
      const blankCardsHtml = (q.blanks || [])
        .map((b, idx) => {
          const det = details[idx];
          const matched = isStudy || !rec.submitted ? true : Boolean(det && det.matched);
          const stateCls = isStudy || !rec.submitted ? "is-truth" : matched ? "is-truth" : "is-mistake";
          const userRaw = String(inputs[idx] || "").trim();
          const userTag = !isStudy && rec.submitted
            ? (matched
                ? `<span class="opt-exp-tag tag-truth">✓ 命中</span>`
                : `<span class="opt-exp-tag tag-mistake">✕ 你的填写：${userRaw ? fmt(userRaw) : "未填"}</span>`)
            : `<span class="opt-exp-tag tag-truth">标准填空</span>`;
          const aliases = (b.accepted || []).filter((a) => a !== b.standard).slice(0, 3);
          const aliasRow = aliases.length
            ? `<div class="blank-alias-row">兼容写法：${aliases.map((a) => `<code class="inline-code">${String(a).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code>`).join(" / ")}</div>`
            : "";
          return `
            <div class="opt-explain-card ${stateCls}">
              <div class="opt-exp-head">
                <span class="opt-exp-letter">${idx + 1}</span>
                <span class="opt-exp-option-text"><strong>${b.label}：</strong><code class="inline-code">${String(b.standard || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></span>
                ${userTag}
              </div>
              ${aliasRow}
              ${b.explain ? `<div class="opt-exp-body">${fmt(b.explain)}</div>` : ""}
            </div>
          `;
        })
        .join("");

      extraDetailHtml = `
        <div class="opt-explain-section">
          <div class="opt-explain-heading">📋 逐空标准答案与语法规则精析</div>
          <div class="opt-explain-list">${blankCardsHtml}</div>
        </div>
      `;
    } else if (SUBJECTIVE_TYPES.has(q.type)) {
      const kpList = rec.submitted && Array.isArray(rec.keypointResults)
        ? rec.keypointResults
        : (q.keypoints || []).map((kp) => ({ label: kp.label, matched: true }));

      const kpHtml = kpList
        .map((kp) => `<span class="kp-pill ${kp.matched ? "hit" : "miss"}">${kp.matched ? "✓" : "○"} ${fmt(kp.label)}</span>`)
        .join("");

      const escapeRaw = (s) =>
        String(s || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");

      const isSimpleShort = q.type === "short" || q.type === "essay";
      const memHeaderTitle = isSimpleShort
        ? "⚡ 极简速背 · 大白话保分版"
        : "⚡ 核心步骤 · 精简速背版";

      const boxTitle = q.type === "code"
        ? "完整标准代码与拆解（仅供理解，免背）"
        : "完整满分标准答案（仅供理解，免背）";

      const mnemonicHtml = q.partialSample
        ? `
          <div class="memory-box">
            <div class="memory-box-header">
              <span class="memory-box-title">${memHeaderTitle}</span>
              <button type="button" class="mini-btn memory-copy-btn" id="btn-copy-mnemonic">复制背诵</button>
            </div>
            ${q.memoryTip ? `<div class="memory-tagline">💡 速记：${escapeRaw(q.memoryTip)}</div>` : ""}
            <div class="memory-box-body">${formatMemorySampleHtml(q.partialSample)}</div>
          </div>
        `
        : "";

      const cheatHtml = q.cheatTrick && q.cheatTrick.skeleton
        ? `
          <div class="cheat-box">
            <div class="cheat-box-header">
              <span class="cheat-box-title">🦊 投机取巧 · 万能套壳蹭分法</span>
              <button type="button" class="mini-btn cheat-copy-btn" id="btn-copy-cheat">复制套壳</button>
            </div>
            ${q.cheatTrick.tip ? `<div class="cheat-tip-line"><strong>💡 偷鸡心法：</strong>${escapeRaw(q.cheatTrick.tip)}</div>` : ""}
            <pre class="cheat-skeleton-code"><code>${escapeRaw(q.cheatTrick.skeleton)}</code></pre>
          </div>
        `
        : "";

      extraDetailHtml = `
        <div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:7px;font-weight:600;">
            ${isStudy && !rec.submitted ? "核心采分点拆解：" : "采分点命中诊断（绿色为已命中，琥珀色为补充后可提分项）："}
          </div>
          <div class="keypoints-pills">${kpHtml}</div>
        </div>
        ${mnemonicHtml}
        ${cheatHtml}
        <details class="standard-box standard-details"${q.partialSample ? "" : " open"}>
          <summary class="standard-summary">
            <span class="standard-summary-title">📖 ${boxTitle}</span>
            <span class="standard-summary-toggle"><span class="t-closed">展开全文 ▾</span><span class="t-open">收起 ▴</span></span>
          </summary>
          <div class="standard-details-body">${fmt(q.standardAnswer)}</div>
        </details>
      `;
    }

    const typoHtml = q.typoNote
      ? `<div class="typo-alert"><strong>▲ 卷面考点提示：</strong>${fmt(q.typoNote)}</div>`
      : "";

    const cleanVariantTip = q.variantTip
      ? String(q.variantTip).replace(/^\s*\*\*(?:期末)?同类(?:考法|变式)[^*]*\*\*\s*[：:]\s*/, "")
      : "";
    const variantHtml = cleanVariantTip
      ? `
        <div class="variant-tip-box">
          <div class="variant-tip-title">🎯 期末同类考法 · 举一反三</div>
          <div class="variant-tip-body">${fmt(cleanVariantTip)}</div>
        </div>
      `
      : "";

    return `
      <section class="feedback-panel">
        <div class="feedback-top">${headlineHtml}</div>
        ${extraDetailHtml}
        ${typoHtml}
        <div class="explanation-text"><strong>◈ 考点精析：</strong>${fmt(q.explanation)}</div>
        ${variantHtml}
      </section>
    `;
  }

  /** 绑定当前试题卡片内部事件 */
  function bindQuestionCardEvents(q, rec, isStudy, isExamRunning) {
    const bucket = getBucket();

    const starBtn = document.getElementById("btn-star-current");
    if (starBtn) {
      starBtn.onclick = () => {
        if (bucket.starred[q.id]) delete bucket.starred[q.id];
        else bucket.starred[q.id] = true;
        saveState();
        render();
      };
    }

    const prevBtn = document.getElementById("btn-prev-q");
    const nextBtn = document.getElementById("btn-next-q");
    if (prevBtn) {
      prevBtn.onclick = () => {
        if (bucket.currentIndex > 0) {
          bucket.currentIndex -= 1;
          render();
        }
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (bucket.currentIndex < bucket.deckIds.length - 1) {
          bucket.currentIndex += 1;
          render();
        }
      };
    }

    // 选择/判断选项点击
    document.querySelectorAll("[data-opt-id]").forEach((btn) => {
      btn.onclick = () => {
        if (isStudy) return;
        if (!isExamRunning && rec.submitted) return;

        const origId = btn.getAttribute("data-opt-id");
        if (q.type === "single" || q.type === "judge") {
          rec.draft = [origId];
          if (!isExamRunning) evaluateQuestion(q);
          else saveState();
          render();
        } else if (q.type === "multiple") {
          const cur = new Set(Array.isArray(rec.draft) ? rec.draft : []);
          if (cur.has(origId)) cur.delete(origId);
          else cur.add(origId);
          rec.draft = Array.from(cur);
          saveState();
          render();
        }
      };
    });

    // 输入框与快捷符号插入
    const allInputs = Array.from(document.querySelectorAll("[data-blank-idx], #short-answer-input"));
    state.lastFocusedInput = allInputs[0] || null;

    const blankInputs = Array.from(document.querySelectorAll("[data-blank-idx]"));
    blankInputs.forEach((inp, listPos) => {
      const idx = Number(inp.getAttribute("data-blank-idx"));
      inp.onfocus = () => { state.lastFocusedInput = inp; };
      inp.oninput = () => {
        if (/[\r\n]/.test(inp.value)) {
          const pos = typeof inp.selectionStart === "number" ? inp.selectionStart : inp.value.length;
          const before = inp.value.slice(0, pos).replace(/[\r\n]+/g, " ");
          const after = inp.value.slice(pos).replace(/[\r\n]+/g, " ");
          inp.value = before + after;
          if (inp.setSelectionRange) inp.setSelectionRange(before.length, before.length);
        }
        autoResizeTextarea(inp);
        if (!Array.isArray(rec.draft)) rec.draft = q.blanks.map(() => "");
        rec.draft[idx] = inp.value;
        saveState();
        if (isExamRunning) {
          const st = computeDeckStats();
          renderHeader(st);
          renderSidebar(st);
          renderMobileThumbBar(st);
        }
      };
      inp.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (!isStudy && !isExamRunning) {
            inp.blur();
            evaluateQuestion(q);
            render();
          } else if (blankInputs[listPos + 1]) {
            blankInputs[listPos + 1].focus();
          } else {
            inp.blur();
          }
        }
      };
    });

    const shortArea = document.getElementById("short-answer-input");
    if (shortArea) {
      shortArea.onfocus = () => { state.lastFocusedInput = shortArea; };
      shortArea.oninput = () => {
        autoResizeTextarea(shortArea);
        rec.draft = shortArea.value;
        const cntEl = document.getElementById("short-char-count");
        if (cntEl) cntEl.textContent = shortArea.value.trim().length;
        saveState();
        if (isExamRunning) {
          const st = computeDeckStats();
          renderHeader(st);
          renderSidebar(st);
          renderMobileThumbBar(st);
        }
      };
      shortArea.onkeydown = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !isStudy && !isExamRunning) {
          e.preventDefault();
          shortArea.blur();
          evaluateQuestion(q);
          render();
        }
      };
    }

    document.querySelectorAll("[data-insert-sym]").forEach((chip) => {
      chip.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const target = state.lastFocusedInput || allInputs[0];
        if (!target) return;
        const sym = chip.getAttribute("data-insert-sym") || "";
        const start = typeof target.selectionStart === "number" ? target.selectionStart : target.value.length;
        const end = typeof target.selectionEnd === "number" ? target.selectionEnd : target.value.length;
        target.value = target.value.slice(0, start) + sym + target.value.slice(end);
        const nextPos = start + sym.length;
        target.focus({ preventScroll: true });
        if (target.setSelectionRange) target.setSelectionRange(nextPos, nextPos);
        if (typeof target.oninput === "function") target.oninput();
      });
    });

    const hintBtn = document.getElementById("btn-short-hint");
    if (hintBtn) {
      hintBtn.onclick = () => {
        bucket.showHintFrame[q.id] = !bucket.showHintFrame[q.id];
        render();
      };
    }

    const sampleMidBtn = document.getElementById("btn-short-sample-mid");
    if (sampleMidBtn) {
      sampleMidBtn.onclick = () => {
        rec.draft = q.partialSample
          ? stripMemoryMarkup(q.partialSample)
          : (q.standardAnswer ? q.standardAnswer.split("\n")[0] : "");
        if (!isExamRunning) evaluateQuestion(q);
        render();
      };
    }

    const copyMemBtn = document.getElementById("btn-copy-mnemonic");
    if (copyMemBtn && q.partialSample) {
      copyMemBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(stripMemoryMarkup(q.partialSample));
          showToast("✓ 极简速背版已复制（已去标记，可直接作答）");
        } catch (_) {
          showToast("✓ 请长按速记卡片文字复制");
        }
      };
    }

    const cheatFillBtn = document.getElementById("btn-short-cheat");
    if (cheatFillBtn && q.cheatTrick && q.cheatTrick.skeleton) {
      cheatFillBtn.onclick = () => {
        rec.draft = q.cheatTrick.skeleton;
        if (!isExamRunning) evaluateQuestion(q);
        render();
      };
    }

    const copyCheatBtn = document.getElementById("btn-copy-cheat");
    if (copyCheatBtn && q.cheatTrick && q.cheatTrick.skeleton) {
      copyCheatBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(q.cheatTrick.skeleton);
          showToast("✓ 万能偷鸡套壳代码已复制");
        } catch (_) {
          showToast("✓ 请长按套壳代码框复制");
        }
      };
    }

    const clearShortBtn = document.getElementById("btn-short-clear");
    if (clearShortBtn) {
      clearShortBtn.onclick = () => {
        rec.draft = "";
        rec.submitted = false;
        rec.score = 0;
        rec.status = "unanswered";
        saveState();
        render();
      };
    }

    const submitBtn = document.getElementById("btn-submit-current");
    if (submitBtn) {
      submitBtn.onclick = () => {
        evaluateQuestion(q);
        render();
      };
    }

    const retryBtn = document.getElementById("btn-retry-current");
    if (retryBtn) {
      retryBtn.onclick = () => {
        rec.draft = q.type === "blank" ? q.blanks.map(() => "") : SUBJECTIVE_TYPES.has(q.type) ? "" : [];
        rec.submitted = false;
        rec.score = 0;
        rec.status = "unanswered";
        bucket.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
        bucket.shuffleSeedCount += 1;
        saveState();
        render();
      };
    }

    const reshuffleOneBtn = document.getElementById("btn-reshuffle-one");
    if (reshuffleOneBtn) {
      reshuffleOneBtn.onclick = () => {
        bucket.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
        bucket.shuffleSeedCount += 1;
        render();
      };
    }

    const submitExamBtn = document.getElementById("btn-submit-exam");
    if (submitExamBtn) {
      submitExamBtn.onclick = () => submitFullExam();
    }

    // 绑定卡片内配图点击全屏高清放大
    document.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        openImageLightbox(el.getAttribute("data-zoom-src"), el.getAttribute("data-zoom-cap"));
      };
    });
  }

  /** 模拟考整卷统一判分 */
  function submitFullExam() {
    const bucket = getBucket();
    stopExamTimer();
    bucket.deckIds.forEach((id) => {
      const q = bucket.qMap.get(id);
      if (q) evaluateQuestion(q);
    });
    bucket.examSubmitted = true;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** 渲染右侧/抽屉答题卡矩阵与分类统计 */
  function renderSidebar(stats) {
    const subj = getActiveSubject();
    const bucket = getBucket();
    document.getElementById("sidebar-matrix-title").textContent = `${subj.shortName} · 答题卡 (${stats.deckTotal} 题)`;
    document.getElementById("leg-correct").textContent = `正确 ${stats.correctCount}`;
    document.getElementById("leg-partial").textContent = `部分 ${stats.partialCount}`;
    document.getElementById("leg-wrong").textContent = `错题 ${stats.wrongCount}`;
    document.getElementById("leg-unans").textContent = `未答 ${stats.unansweredCount}`;

    const matrixEl = document.getElementById("question-matrix");
    const jumpBarEl = document.getElementById("matrix-jump-bar");
    const isExamRunning = state.mode === "exam" && !bucket.examSubmitted;

    // 300 题大矩阵分段速跳栏（定位当前题 / 首道未答 / 各题型首题）
    if (jumpBarEl) {
      if (bucket.deckIds.length > 24) {
        const curQId = bucket.deckIds[bucket.currentIndex];
        let firstUnansIdx = -1;
        const typeFirstIdx = {};
        bucket.deckIds.forEach((id, idx) => {
          const itemQ = bucket.qMap.get(id);
          const itemRec = bucket.records[id];
          const isUnans = isExamRunning ? !hasDraftFilled(itemQ, itemRec) : !(itemRec && itemRec.submitted);
          if (firstUnansIdx === -1 && isUnans) firstUnansIdx = idx;
          if (itemQ && typeFirstIdx[itemQ.type] === undefined) {
            typeFirstIdx[itemQ.type] = idx;
          }
        });
        // 若当前队列是乱序，优先定位某题型第一道未答题以便快速补刷该题型
        (subj.types || []).forEach((t) => {
          const unansOfType = bucket.deckIds.findIndex((id) => {
            const iq = bucket.qMap.get(id);
            const ir = bucket.records[id];
            const un = isExamRunning ? !hasDraftFilled(iq, ir) : !(ir && ir.submitted);
            return iq && iq.type === t.key && un;
          });
          if (unansOfType !== -1) typeFirstIdx[t.key] = unansOfType;
        });

        const jumpChips = [
          `<button type="button" class="m-jump-chip is-loc" data-mjump-idx="${bucket.currentIndex}">📍当前 #${curQId}</button>`
        ];
        if (firstUnansIdx !== -1 && firstUnansIdx !== bucket.currentIndex) {
          jumpChips.push(`<button type="button" class="m-jump-chip" data-mjump-idx="${firstUnansIdx}">○ 首道未答</button>`);
        }
        (subj.types || []).forEach((t) => {
          if (typeFirstIdx[t.key] !== undefined) {
            jumpChips.push(`<button type="button" class="m-jump-chip" data-mjump-idx="${typeFirstIdx[t.key]}" data-mjump-direct="1">${t.label}</button>`);
          }
        });

        jumpBarEl.style.display = "flex";
        jumpBarEl.innerHTML = jumpChips.join("");
        jumpBarEl.querySelectorAll("[data-mjump-idx]").forEach((jbtn) => {
          jbtn.onclick = () => {
            jumpBarEl.querySelectorAll(".m-jump-chip").forEach((c) => c.classList.remove("is-active", "is-loc"));
            jbtn.classList.add("is-active");
            const targetIdx = Number(jbtn.getAttribute("data-mjump-idx"));
            const targetCell = matrixEl.querySelector(`[data-jump-idx="${targetIdx}"]`);
            matrixEl.querySelectorAll(".m-pulse-target").forEach((c) => c.classList.remove("m-pulse-target"));
            if (targetCell) {
              targetCell.scrollIntoView({ block: "center", behavior: "smooth" });
              targetCell.classList.add("m-pulse-target");
              setTimeout(() => targetCell.classList.remove("m-pulse-target"), 1600);
            }
            jbtn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
          };
        });
        attachScrollFadeMask(jumpBarEl);
      } else {
        jumpBarEl.style.display = "none";
        jumpBarEl.innerHTML = "";
      }
    }

    matrixEl.innerHTML = bucket.deckIds
      .map((id, idx) => {
        const q = bucket.qMap.get(id);
        const rec = bucket.records[id];
        let cls = "matrix-cell";
        if (idx === bucket.currentIndex) cls += " m-current";

        if (isExamRunning) {
          if (hasDraftFilled(q, rec)) cls += " m-answered-exam";
        } else if (rec && rec.submitted) {
          if (rec.status === "correct") cls += " m-correct";
          else if (rec.status === "partial") cls += " m-partial";
          else if (rec.status === "wrong") cls += " m-wrong";
        }

        const starMark = bucket.starred[id] ? `<span class="cell-star">★</span>` : "";
        return `
          <button
            type="button"
            class="${cls}"
            data-jump-idx="${idx}"
            title="抽题第 ${idx + 1} 题 · ${q.origNo || "第 " + id + " 题"}"
          >${id}${starMark}</button>
        `;
      })
      .join("");

    matrixEl.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.onclick = () => {
        bucket.currentIndex = Number(btn.getAttribute("data-jump-idx"));
        setSheetOpen(false);
        document.body.classList.remove("header-compact");
        render();
        if (window.scrollY > 0) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      };
    });

    const breakdownEl = document.getElementById("stats-breakdown");
    breakdownEl.innerHTML = (subj.types || [])
      .map((t) => {
        const info = stats.byType[t.key];
        if (!info || info.total === 0) return "";
        const rightText = isExamRunning
          ? `已填 ${info.done}/${info.total}`
          : `${window.ReviewGrader.round1(info.earned).toFixed(1)} / ${window.ReviewGrader.round1(info.max).toFixed(1)} 分`;
        return `<div class="stat-line"><span>${t.label} (${info.total})</span><strong>${rightText}</strong></div>`;
      })
      .join("");
  }

  /** 渲染移动端底部单手拇指操控栏 */
  function renderMobileThumbBar(stats) {
    const bucket = getBucket();
    const prevBtn = document.getElementById("m-btn-prev");
    const nextBtn = document.getElementById("m-btn-next");
    const sheetLabel = document.getElementById("m-sheet-label");
    const actionBtn = document.getElementById("m-btn-action");
    const actionLabel = document.getElementById("m-action-label");
    if (!prevBtn || !nextBtn || !actionBtn || !sheetLabel || !actionLabel) return;

    const total = bucket.deckIds.length;
    prevBtn.disabled = total === 0 || bucket.currentIndex <= 0;
    nextBtn.disabled = total === 0 || bucket.currentIndex >= total - 1;
    sheetLabel.textContent = total > 0 ? `卡 ${bucket.currentIndex + 1}/${total}` : "答题卡";

    actionBtn.className = "thumb-btn thumb-action-main";
    actionBtn.disabled = total === 0;
    if (total === 0) {
      actionLabel.textContent = "全卷抽题";
      actionBtn.onclick = () => {
        buildDeck("all", true);
        render();
      };
      return;
    }

    const q = bucket.qMap.get(bucket.deckIds[bucket.currentIndex]);
    const rec = getRecord(q, bucket);
    const isStudy = state.mode === "study";
    const isExamRunning = state.mode === "exam" && !bucket.examSubmitted;
    const isStarred = Boolean(bucket.starred[q.id]);

    if (isExamRunning) {
      actionBtn.classList.add("is-amber");
      actionLabel.textContent = `✓ 交卷 (${stats.answeredCount}/${stats.deckTotal})`;
      actionBtn.onclick = () => {
        if (stats.unansweredCount > 0) {
          if (!window.confirm(`还有 ${stats.unansweredCount} 道题尚未作答，确定立即交卷判分吗？`)) return;
        }
        submitFullExam();
      };
      return;
    }

    if (isStudy) {
      if (isStarred) actionBtn.classList.add("is-starred");
      actionLabel.textContent = isStarred ? "★ 已收藏" : "☆ 收藏";
      actionBtn.onclick = () => {
        if (bucket.starred[q.id]) delete bucket.starred[q.id];
        else bucket.starred[q.id] = true;
        saveState();
        render();
      };
      return;
    }

    const isSubj = SUBJECTIVE_TYPES.has(q.type);
    const needsManualSubmit = q.type === "multiple" || q.type === "blank" || isSubj;
    if (needsManualSubmit && (!rec.submitted || isSubj)) {
      actionBtn.classList.add("is-emerald");
      actionLabel.textContent = isSubj
        ? (rec.submitted ? "↻ 重新评分" : "✦ 智能评分")
        : "✓ 提交判分";
      actionBtn.onclick = () => {
        evaluateQuestion(q);
        render();
        setTimeout(() => {
          const fb = document.querySelector(".feedback-panel");
          if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 40);
      };
    } else if (rec.submitted) {
      actionLabel.textContent = "↺ 重做本题";
      actionBtn.onclick = () => {
        rec.draft = q.type === "blank" ? q.blanks.map(() => "") : isSubj ? "" : [];
        rec.submitted = false;
        rec.score = 0;
        rec.status = "unanswered";
        bucket.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
        bucket.shuffleSeedCount += 1;
        saveState();
        render();
      };
    } else {
      if (isStarred) actionBtn.classList.add("is-starred");
      actionLabel.textContent = isStarred ? "★ 已收藏" : "☆ 收藏";
      actionBtn.onclick = () => {
        if (bucket.starred[q.id]) delete bucket.starred[q.id];
        else bucket.starred[q.id] = true;
        saveState();
        render();
      };
    }
  }

  /** 初始化 iOS 手机端中心弹窗与双科进度同步 */
  function initIosCenterModal() {
    const modal = document.getElementById("ios-modal-backdrop");
    const openBtn = document.getElementById("btn-open-ios-modal");
    const closeBtn = document.getElementById("btn-close-ios-modal");
    const qrBox = document.getElementById("ios-qr-svg-box");
    const urlInput = document.getElementById("ios-qr-url-input");
    const copyBtn = document.getElementById("btn-copy-ios-url");
    const pillsBox = document.getElementById("ios-url-pills");
    const hintLine = document.getElementById("ios-server-status-hint");
    if (!modal || !openBtn) return;

    const PERMANENT_CLOUD_URL = "https://pengxingrui4-lab.github.io/linux-exam-review/";

    function updateQr(url) {
      if (!url) return;
      urlInput.value = url;
      if (window.QRCodeSVG) {
        try {
          qrBox.innerHTML = window.QRCodeSVG.toSvg(url, { margin: 3 });
        } catch (_) {
          qrBox.innerHTML = `<div style="color:#0f172a;font-size:12px;text-align:center;padding:12px;">请直接复制下方网址</div>`;
        }
      }
      pillsBox.querySelectorAll("[data-qr-url]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-qr-url") === url);
      });
    }

    async function refreshServerEndpoints() {
      const channels = [
        { label: "☁️ 永久云端双科版（关机可用）", url: PERMANENT_CLOUD_URL }
      ];
      let statusMsg = "✓ 7×24 小时永久云端双科版已就绪！电脑关机后 iPhone 扫码或点原书签即可随时切换双科刷题。";

      if (location.protocol.startsWith("http") && !location.hostname.endsWith("github.io")) {
        try {
          const resp = await fetch("./api/server-info", { cache: "no-store" });
          if (resp.ok) {
            const info = await resp.json();
            if (info.publicHttpsUrl) {
              channels.push({ label: "🌐 临时隧道", url: info.publicHttpsUrl });
            }
            if (Array.isArray(info.lanUrls)) {
              info.lanUrls.forEach((u, idx) => {
                channels.push({ label: idx === 0 ? "📶 同 Wi-Fi 局域网" : `局域网 #${idx + 1}`, url: u });
              });
            }
          }
        } catch (_) {}
      }

      pillsBox.innerHTML = channels
        .map((c) => `<button type="button" class="qr-pill-btn" data-qr-url="${c.url.replace(/"/g, "&quot;")}">${c.label}</button>`)
        .join("");

      pillsBox.querySelectorAll("[data-qr-url]").forEach((btn) => {
        btn.onclick = () => updateQr(btn.getAttribute("data-qr-url"));
      });

      hintLine.textContent = statusMsg;
      updateQr(channels[0].url);
    }

    function switchTab(tabName) {
      modal.querySelectorAll("[data-ios-tab]").forEach((t) => {
        t.classList.toggle("active", t.getAttribute("data-ios-tab") === tabName);
      });
      ["connect", "sync", "portable"].forEach((name) => {
        const pane = document.getElementById(`ios-pane-${name}`);
        if (pane) pane.style.display = name === tabName ? "block" : "none";
      });
    }

    function openModal(defaultTab) {
      modal.style.display = "flex";
      if (defaultTab) switchTab(defaultTab);
      refreshServerEndpoints();
    }

    openBtn.onclick = () => openModal("connect");
    if (closeBtn) closeBtn.onclick = () => { modal.style.display = "none"; };
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });

    modal.querySelectorAll("[data-ios-tab]").forEach((t) => {
      t.onclick = () => switchTab(t.getAttribute("data-ios-tab"));
    });

    if (urlInput) urlInput.oninput = () => updateQr(urlInput.value.trim());

    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(urlInput.value.trim());
          showToast("✓ 三科网页链接已复制");
        } catch (_) {
          urlInput.select();
          document.execCommand("copy");
          showToast("✓ 链接已复制");
        }
      };
    }

    // 双科刷题进度打包导出与导入
    const exportBtn = document.getElementById("btn-export-sync");
    const importBtn = document.getElementById("btn-import-sync");
    const syncArea = document.getElementById("ios-sync-textarea");
    const syncFb = document.getElementById("ios-sync-feedback");

    if (exportBtn && syncArea) {
      exportBtn.onclick = async () => {
        const subjectsData = {};
        SUBJECTS.forEach((s) => {
          const b = state.bySubject[s.id];
          if (b) {
            subjectsData[s.id] = {
              w: Object.keys(b.wrongBook).map(Number),
              s: Object.keys(b.starred).map(Number),
              r: b.records
            };
          }
        });
        const payload = { v: 2, t: state.theme, a: state.activeSubjectId, d: subjectsData };
        const code = "DSSYNC2:" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
        syncArea.value = code;
        try {
          await navigator.clipboard.writeText(code);
          if (syncFb) syncFb.textContent = "✓ 三科进度同步码已生成并复制到剪贴板！";
        } catch (_) {
          syncArea.select();
          if (syncFb) syncFb.textContent = "✓ 三科进度同步码已生成，请全选复制下方文本框。";
        }
      };
    }

    if (importBtn && syncArea) {
      importBtn.onclick = () => {
        const raw = syncArea.value.trim();
        if (!raw.startsWith("DSSYNC2:")) {
          if (syncFb) syncFb.textContent = "✕ 格式有误：请粘贴以 DSSYNC2: 开头的进度同步码。";
          return;
        }
        try {
          const jsonStr = decodeURIComponent(escape(atob(raw.slice(8))));
          const data = JSON.parse(jsonStr);
          if (data.t === "light" || data.t === "dark") state.theme = data.t;
          if (data.a && SUBJECT_MAP.has(data.a)) state.activeSubjectId = data.a;
          if (data.d && typeof data.d === "object") {
            SUBJECTS.forEach((s) => {
              const incoming = data.d[s.id];
              const b = state.bySubject[s.id];
              if (incoming && b) {
                if (Array.isArray(incoming.w)) incoming.w.forEach((id) => { b.wrongBook[id] = true; });
                if (Array.isArray(incoming.s)) incoming.s.forEach((id) => { b.starred[id] = true; });
                if (incoming.r && typeof incoming.r === "object") Object.assign(b.records, incoming.r);
                reconcileBucketRecords(s, b);
              }
            });
          }
          saveState();
          render();
          if (syncFb) syncFb.textContent = "✓ 三门科目的进度、错题本与收藏已成功同步到本机！";
          showToast("✓ 三科进度同步成功");
        } catch (_) {
          if (syncFb) syncFb.textContent = "✕ 同步码解析失败，请检查是否复制完整。";
        }
      };
    }

    // iOS Safari 首次打开温和提示横幅
    const isIosDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone = Boolean(window.navigator.standalone) || window.matchMedia("(display-mode: standalone)").matches;
    const banner = document.getElementById("ios-install-banner");
    let bannerDismissed = false;
    try {
      bannerDismissed = Boolean(sessionStorage.getItem("ios_banner_closed") || localStorage.getItem("ios_banner_closed_v2"));
    } catch (_) {}
    if (banner && isIosDevice && !isStandalone && !bannerDismissed) {
      banner.style.display = "flex";
      const guideBtn = document.getElementById("btn-banner-guide");
      const dismissBtn = document.getElementById("btn-banner-dismiss");
      if (guideBtn) guideBtn.onclick = () => openModal("connect");
      if (dismissBtn) {
        dismissBtn.onclick = () => {
          banner.style.display = "none";
          try {
            sessionStorage.setItem("ios_banner_closed", "1");
            localStorage.setItem("ios_banner_closed_v2", "1");
          } catch (_) {}
        };
      }
    }
  }

  /** 绑定全局操作与快捷键 */
  function bindGlobalEvents() {
    document.getElementById("btn-toggle-theme").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      render();
    };

    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.onclick = () => {
        const targetMode = btn.getAttribute("data-mode");
        const bucket = getBucket();
        if (targetMode === state.mode && targetMode !== "exam") return;
        state.mode = targetMode;

        if (targetMode === "exam") {
          bucket.examSubmitted = false;
          getActiveSubject().questions.forEach((q) => {
            delete bucket.records[q.id];
          });
          reshuffleSubjectOptions(state.activeSubjectId);
          buildDeck("all", true);
          startExamTimer();
        } else {
          stopExamTimer();
          bucket.examSubmitted = false;
        }
        render();
      };
    });

    const mPrev = document.getElementById("m-btn-prev");
    const mNext = document.getElementById("m-btn-next");
    const mSheet = document.getElementById("m-btn-sheet");
    const closeSheetBtn = document.getElementById("btn-close-sheet");
    const sheetBackdrop = document.getElementById("sheet-backdrop");

    if (mPrev) {
      mPrev.onclick = () => {
        const b = getBucket();
        if (b.currentIndex > 0) {
          b.currentIndex -= 1;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    }
    if (mNext) {
      mNext.onclick = () => {
        const b = getBucket();
        if (b.currentIndex < b.deckIds.length - 1) {
          b.currentIndex += 1;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    }
    if (mSheet) mSheet.onclick = () => setSheetOpen(!state.sheetOpen);
    if (closeSheetBtn) closeSheetBtn.onclick = () => setSheetOpen(false);
    if (sheetBackdrop) sheetBackdrop.onclick = () => setSheetOpen(false);

    // 绑定全屏高清配图缩放灯箱事件
    const lbModal = document.getElementById("img-lightbox-backdrop");
    const lbClose = document.getElementById("btn-close-lightbox");
    const lbStage = document.getElementById("img-lightbox-stage");
    const lbImg = document.getElementById("img-lightbox-target");
    if (lbClose) lbClose.onclick = () => closeImageLightbox();
    if (lbModal) {
      lbModal.querySelectorAll("[data-lb-zoom]").forEach((zbtn) => {
        zbtn.onclick = (e) => {
          e.stopPropagation();
          setLightboxZoom(Number(zbtn.getAttribute("data-lb-zoom")));
        };
      });
    }
    if (lbStage) {
      lbStage.addEventListener("click", (e) => {
        if (e.target === lbStage) closeImageLightbox();
      });
    }
    if (lbImg) {
      lbImg.addEventListener("click", (e) => {
        e.stopPropagation();
        const curZ = Number(lbImg.dataset.zoom || 1);
        setLightboxZoom(curZ <= 1.05 ? 1.8 : curZ < 2.2 ? 2.6 : 1);
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lbModal && lbModal.style.display !== "none") {
        closeImageLightbox();
      }
    });

    // 移动端下滑读长题时纯 GPU transform 上收顶栏腾出全屏视野（不改文档流高度，零重排零抖动；模拟考计时中保持常驻）
    let lastScrollY = window.scrollY || 0;
    window.addEventListener("scroll", () => {
      const b = getBucket();
      const isExamTiming = state.mode === "exam" && b && !b.examSubmitted;
      if (window.innerWidth > 768 || isExamTiming) {
        if (document.body.classList.contains("header-compact")) {
          document.body.classList.remove("header-compact");
        }
        lastScrollY = window.scrollY || 0;
        return;
      }
      const curY = window.scrollY || 0;
      const dy = curY - lastScrollY;
      if (curY <= 24 || dy < -12) {
        document.body.classList.remove("header-compact");
      } else if (curY > 85 && dy > 10) {
        document.body.classList.add("header-compact");
      }
      lastScrollY = curY;
    }, { passive: true });

    // 移动端左右滑动切题（严格排除表格、代码块、符号栏与输入框误触）
    const cardSlot = document.getElementById("question-card-slot");
    if (cardSlot) {
      let touchX = 0;
      let touchY = 0;
      let validSwipe = false;
      cardSlot.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) { validSwipe = false; return; }
        const t = e.target;
        if (t && t.closest("input, textarea, pre, code, table, details, .q-table-scroll, .ios-symbol-bar, .sample-btns")) {
          validSwipe = false;
          return;
        }
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
        validSwipe = true;
      }, { passive: true });

      cardSlot.addEventListener("touchend", (e) => {
        const b = getBucket();
        if (!validSwipe || !e.changedTouches.length || !b.deckIds.length) return;
        const dx = e.changedTouches[0].clientX - touchX;
        const dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.8) {
          if (dx < 0 && b.currentIndex < b.deckIds.length - 1) {
            b.currentIndex += 1;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else if (dx > 0 && b.currentIndex > 0) {
            b.currentIndex -= 1;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      }, { passive: true });
    }

    initIosCenterModal();

    // 抽屉快捷抽题按钮
    document.getElementById("qa-random20").onclick = () => {
      if (state.mode === "exam") { stopExamTimer(); state.mode = "practice"; }
      buildDeck("random20", true);
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-wrong").onclick = () => {
      if (state.mode === "exam") { stopExamTimer(); state.mode = "practice"; }
      buildDeck("wrong", true);
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-short").onclick = () => {
      if (state.mode === "exam") { stopExamTimer(); state.mode = "practice"; }
      buildDeck("subjective", true);
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-reshuffle").onclick = () => {
      const b = getBucket();
      b.deckIds = window.ReviewGrader.shuffleArray(b.deckIds);
      reshuffleSubjectOptions(state.activeSubjectId);
      b.currentIndex = 0;
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-reset-records").onclick = () => {
      const b = getBucket();
      b.records = {};
      if (state.mode === "exam") {
        b.examSubmitted = false;
        startExamTimer();
      }
      reshuffleSubjectOptions(state.activeSubjectId);
      b.deckIds = window.ReviewGrader.shuffleArray(b.deckIds);
      b.currentIndex = 0;
      saveState();
      setSheetOpen(false);
      render();
      showToast(`已清空《${getActiveSubject().shortName}》当前作答记录`);
    };

    // PC 键盘快捷作答（兼容 A-F / 1-6 多选项）
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const b = getBucket();
      if (!b || !b.deckIds.length) return;

      if (e.key === "ArrowLeft" && b.currentIndex > 0) {
        b.currentIndex -= 1;
        render();
      } else if (e.key === "ArrowRight" && b.currentIndex < b.deckIds.length - 1) {
        b.currentIndex += 1;
        render();
      } else if (/^[1-6a-fA-F]$/.test(e.key)) {
        const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "6": 5, a: 0, b: 1, c: 2, d: 3, e: 4, f: 5 };
        const idx = idxMap[e.key.toLowerCase()];
        const optBtns = document.querySelectorAll("[data-opt-id]");
        if (optBtns[idx]) optBtns[idx].click();
      } else if (e.key === "Enter") {
        const submitBtn = document.getElementById("btn-submit-current");
        if (submitBtn) {
          const q = b.qMap.get(b.deckIds[b.currentIndex]);
          const rec = getRecord(q, b);
          if (!rec.submitted) {
            submitBtn.click();
            return;
          }
        }
        if (b.currentIndex < b.deckIds.length - 1) {
          b.currentIndex += 1;
          render();
        }
      }
    });

    let resizeRaf = 0;
    const scheduleAnswerResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        syncAllAnswerFieldHeights();
      });
    };
    window.addEventListener("resize", scheduleAnswerResize, { passive: true });
    window.addEventListener("orientationchange", scheduleAnswerResize, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 800))
        ]);
      } catch (_) {}
      document.fonts.ready.then(() => syncAllAnswerFieldHeights()).catch(() => {});
    }
    loadState();
    const detailsEl = document.getElementById("stats-breakdown-details");
    if (detailsEl && !detailsEl._responsiveInit) {
      if (window.innerWidth <= 768) {
        detailsEl.removeAttribute("open");
      }
      detailsEl._responsiveInit = true;
    }

    bindGlobalEvents();
    render();
  });
})();
