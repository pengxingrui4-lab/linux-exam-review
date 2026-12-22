/**
 * 网安考点通关台 - 《密码学与网络安全》单科特化 · 1天大题极限消化主控制器
 * 四大特化模块：
 *   1. sprint_hub      : 🗓️ 一天总控（45分大题作战盘 + 4时段同源连刷队列 + 考前15分钟救命一页纸 + 闭卷抽查5题）
 *   2. crypto_tutorial : 🧮 计算·论述 18关（5大母题归并 + 7篇论述60秒极简满分骨架 + 拆小算气泡 + 双模默写）
 *   3. short_slash     : ⚡ 简答快斩 25题（5秒口诀钩子 + 采分词遮罩翻牌 + 极简满分句 + 10秒点词秒测 + 模糊二刷漏斗）
 *   4. crypto          : 🎯 全卷题库 123题（43大题闭卷专练 / 80客观快刷 / 随机刷题 / 背题速览 / 100分全真模拟考）
 */
(function () {
  "use strict";

  const STORAGE_KEY = "dual_subject_exam_review_state_v2";
  const SUBJECTS = (window.SUBJECT_BANKS || []).filter((s) => s && s.id === "crypto");
  if (!SUBJECTS.length && window.SUBJECT_CRYPTO) {
    SUBJECTS.push(window.SUBJECT_CRYPTO);
  }
  const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));
  const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const CHOICE_TYPES = new Set(["single", "multiple", "judge"]);
  const SUBJECTIVE_TYPES = new Set(["short", "config", "calc", "essay", "code"]);
  const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥"];
  const VALID_VIEWS = new Set(["sprint_hub", "crypto_tutorial", "short_slash", "crypto"]);

  const DEFAULT_CRYPTO_LABELS = {
    allTab: "◈ 全部",
    codeTab: "🧮 密码计算",
    shortTab: "🏛️ 综合论述",
    todoTab: "○ 待攻克",
    headerModeMobile: "0基础套公式",
    headerModeDesktop: "计算母题 & 论述60秒满分骨架",
    headerSub: "网安计算·论述18关 · 5大母题归并 + 论述极简满分骨架",
    headerSplitFmt: "计算 {codeDone}/{codeTotal} · 论述 {shortDone}/{shortTotal}",
    drawerTitle: "计算与压轴论述 · 18关目录",
    drawerSub: "前11关密码计算套公式 · 后7关压轴论述60秒骨架",
    drawerCodeTag: "🧮 密码计算",
    drawerShortTag: "🏛️ 综合论述",
    legCode: "计算",
    legShort: "论述",
    qaCodeOnly: "🧮 专攻 11 道密码计算题",
    qaShortOnly: "🏛️ 专背 7 道压轴论述题",
    qaReset: "✕ 重置 18 关计算论述掌握记录",
    statLineCode: "密码计算与规则题 (11关 · 11.0分)",
    statLineShort: "压轴综合论述大题 (7关 · 14.0分)",
    statLineCheat: "高频简答闪电斩 (25题 · 20.0分)",
    skeletonTitle: "🧮 傻瓜分步套公式 & 算草气泡",
    copyCodeBtn: "📋 复制满分过程",
    cheatTipPrefix: "💡 考场手算偷鸡秘籍：",
    vocabTitle: "⚠️ 本关必记公式与防丢分避坑（30 秒记牢）"
  };

  function buildTutorialPack(subjectId, rawData) {
    const data = rawData || { stages: [], shortSlashCards: [], sprintPhases: [], rescueOnePager: [], blankCheatSheet: { groups: [] } };
    const stages = Array.isArray(data.stages) ? data.stages : [];
    const byNo = new Map(stages.map((st) => [Number(st.stageNo), st]));
    const byQid = new Map(stages.map((st) => [Number(st.questionId), st]));

    const shortCards = Array.isArray(data.shortSlashCards) ? data.shortSlashCards : [];
    const shortByNo = new Map(shortCards.map((c) => [Number(c.cardNo), c]));
    const shortByQid = new Map(shortCards.map((c) => [Number(c.questionId), c]));

    const sprintPhases = Array.isArray(data.sprintPhases) ? data.sprintPhases : [];
    const rescueOnePager = Array.isArray(data.rescueOnePager) ? data.rescueOnePager : [];

    const labels = Object.assign({}, DEFAULT_CRYPTO_LABELS, data.uiLabels || {});
    return {
      subjectId,
      data,
      stages,
      byNo,
      byQid,
      shortCards,
      shortByNo,
      shortByQid,
      sprintPhases,
      rescueOnePager,
      labels
    };
  }

  const CRYPTO_PACK = buildTutorialPack("crypto", window.CRYPTO_TUTORIAL_DATA);

  function makeTutorialBucket() {
    return {
      stageNo: 1,
      filter: "all", // 'all' | 'todo' | 'code' | 'short'
      familyFilter: "all", // 'all' | 'rsa_gold' | 'num_theory' | 'shift_xor' | 'dh_proto' | 'fw_net' | 'essay_core'
      inputMode: "tap", // 'tap' | 'type'
      mastered: {},
      quizState: {},
      shortMaskKw: false,
      shortRevealedKw: {}
    };
  }

  function makeShortSlashState() {
    return {
      cardNo: 1,
      statusFilter: "all", // 'all' | 'todo' | 'fuzzy' | 'slashed'
      groupFilter: "all", // 'all' | 'base_sym' | 'pub_hash_sig' | 'proto_pki' | 'net_fw_vpn'
      statusByQid: {}, // qid -> 'slashed' | 'fuzzy'
      maskKw: true,
      revealedKw: {},
      quizState: {}
    };
  }

  const state = {
    theme: "dark",
    activeSubjectId: "crypto",
    activeView: "sprint_hub", // 'sprint_hub' | 'crypto_tutorial' | 'short_slash' | 'crypto'
    mode: "practice", // 'practice' | 'study' | 'exam'
    sheetOpen: false,
    lastFocusedInput: null,
    examTimerId: null,
    rawSavedBySubject: {},
    rawSavedWebTutorial: null,
    bySubject: {},
    tutorials: {
      crypto: makeTutorialBucket()
    },
    shortSlash: makeShortSlashState(),
    sprintHub: {
      subTab: "roadmap", // 'roadmap' | 'onepager'
      phaseFilter: "all", // 'all' | '1' | '2' | '3' | '4'
      onePagerSec: "all",
      onePagerMasked: false,
      onePagerRevealed: {}
    },
    sprintQueue: null // { phaseNo, badge, title, items: [...], index: 0 }
  };

  Object.defineProperty(state, "tutorial", {
    get() {
      return state.tutorials.crypto;
    }
  });

  function getTutorialPack() {
    return CRYPTO_PACK;
  }

  function isTutorialView(v) {
    return (v || state.activeView) === "crypto_tutorial";
  }

  function isShortSlashView(v) {
    return (v || state.activeView) === "short_slash";
  }

  function isSprintHubView(v) {
    return (v || state.activeView) === "sprint_hub";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveSubject() {
    return SUBJECT_MAP.get("crypto") || SUBJECTS[0];
  }

  function getBucket() {
    if (!state.bySubject.crypto) {
      const subj = getActiveSubject();
      if (subj) state.bySubject.crypto = createSubjectBucket(subj);
    }
    return state.bySubject.crypto;
  }

  /** 判定某道大题（18关或25简答）是否已掌握/斩掉（同时认可闯关掌握与题库实战满分） */
  function isStageItemMastered(stage) {
    if (!stage) return false;
    if (state.tutorials.crypto.mastered[stage.stageNo]) return true;
    const b = getBucket();
    const rec = b && b.records[stage.questionId];
    return Boolean(rec && rec.submitted && rec.isFull);
  }

  function getShortCardStatus(card) {
    if (!card) return "todo";
    const explicit = state.shortSlash.statusByQid[card.questionId];
    if (explicit === "slashed" || explicit === "fuzzy") return explicit;
    const b = getBucket();
    const rec = b && b.records[card.questionId];
    if (rec && rec.submitted && rec.isFull) return "slashed";
    if (rec && rec.submitted && !rec.isFull) return "fuzzy";
    return "todo";
  }

  /** 全局实时耦合统计：汇总 18关(25分) + 25简答(20分) = 43大题(45分) 与 80客观题(55分) = 100分 */
  function computeCryptoSprintMetrics() {
    const pack = CRYPTO_PACK;
    const subj = getActiveSubject();
    const bucket = getBucket();
    const round1 = window.ReviewGrader.round1;

    let tutDone = 0;
    let calcDone = 0;
    let calcTotal = 0;
    let essayDone = 0;
    let essayTotal = 0;
    let tutLockedPts = 0;

    pack.stages.forEach((st) => {
      const ok = isStageItemMastered(st);
      if (st.kind === "code") {
        calcTotal += 1;
        if (ok) calcDone += 1;
      } else {
        essayTotal += 1;
        if (ok) essayDone += 1;
      }
      if (ok) {
        tutDone += 1;
        tutLockedPts += Number(st.score || 0);
      }
    });

    let shortSlashed = 0;
    let shortFuzzy = 0;
    let shortUntouched = 0;
    let shortLockedPts = 0;
    pack.shortCards.forEach((c) => {
      const st = getShortCardStatus(c);
      if (st === "slashed") {
        shortSlashed += 1;
        shortLockedPts += Number(c.score || 0.8);
      } else if (st === "fuzzy") {
        shortFuzzy += 1;
      } else {
        shortUntouched += 1;
      }
    });
    const shortTotal = pack.shortCards.length;
    const shortTodo = shortUntouched;

    let objDone = 0;
    let objEarned = 0;
    let bankDone = 0;
    let bankEarned = 0;
    if (subj && bucket) {
      subj.questions.forEach((q) => {
        const r = bucket.records[q.id];
        const isObj = CHOICE_TYPES.has(q.type);
        const stLink = pack.byQid.get(Number(q.id));
        const scLink = !stLink ? pack.shortByQid.get(Number(q.id)) : null;
        const masteredExternally = (stLink && isStageItemMastered(stLink)) || (scLink && getShortCardStatus(scLink) === "slashed");
        if (r && r.submitted) {
          bankDone += 1;
          bankEarned += Number(r.score || 0);
          if (isObj) {
            objDone += 1;
            objEarned += Number(r.score || 0);
          }
        } else if (masteredExternally) {
          bankDone += 1;
        }
      });
    }

    const bigTotal = pack.stages.length + shortTotal; // 43
    const bigMastered = tutDone + shortSlashed;
    const bigTodo = Math.max(0, bigTotal - bigMastered);
    const lockedSubjPts = round1(tutLockedPts + shortLockedPts);
    const estimatedTotalPts = round1(lockedSubjPts + objEarned);

    const phasesMetrics = pack.sprintPhases.map((ph) => {
      if (ph.isObjectiveAndReview) {
        return {
          phaseNo: ph.phaseNo,
          done: objDone,
          fuzzy: 0,
          total: 80,
          lockedPts: round1(objEarned),
          targetScore: 55.0,
          pct: Math.round((objDone / 80) * 100)
        };
      }
      let pDone = 0;
      let pFuzzy = 0;
      let pPts = 0;
      (ph.items || []).forEach((it) => {
        if (it.kind === "stage") {
          const st = pack.byNo.get(Number(it.stageNo));
          if (isStageItemMastered(st)) {
            pDone += 1;
            pPts += Number(it.score || (st && st.score) || 0);
          }
        } else {
          const card = pack.shortByNo.get(Number(it.cardNo)) || pack.shortByQid.get(Number(it.questionId));
          const cst = getShortCardStatus(card);
          if (cst === "slashed") {
            pDone += 1;
            pPts += Number(it.score || 0.8);
          } else if (cst === "fuzzy") {
            pFuzzy += 1;
          }
        }
      });
      const tot = (ph.items || []).length;
      return {
        phaseNo: ph.phaseNo,
        done: pDone,
        fuzzy: pFuzzy,
        total: tot,
        lockedPts: round1(pPts),
        targetScore: ph.targetScore,
        pct: tot > 0 ? Math.round((pDone / tot) * 100) : 0
      };
    });

    return {
      tutTotal: pack.stages.length,
      tutDone,
      tutTodo: Math.max(0, pack.stages.length - tutDone),
      calcDone,
      calcTotal,
      essayDone,
      essayTotal,
      tutLockedPts: round1(tutLockedPts),
      shortTotal,
      shortSlashed,
      shortFuzzy,
      shortTodo,
      shortLockedPts: round1(shortLockedPts),
      bigTotal,
      bigMastered,
      bigTodo,
      lockedSubjPts,
      objDone,
      objTotal: 80,
      objEarned: round1(objEarned),
      bankDone,
      bankTotal: subj ? subj.questions.length : 123,
      bankEarned: round1(bankEarned),
      estimatedTotalPts,
      phasesMetrics
    };
  }

  function computeTutorialStats() {
    const m = computeCryptoSprintMetrics();
    return {
      total: m.tutTotal,
      done: m.tutDone,
      todo: m.tutTodo,
      codeTotal: m.calcTotal,
      codeDone: m.calcDone,
      shortTotal: m.essayTotal,
      shortDone: m.essayDone
    };
  }

  function getFilteredTutorialStages() {
    const pack = CRYPTO_PACK;
    const f = state.tutorial.filter;
    const fam = state.tutorial.familyFilter || "all";
    return pack.stages.filter((s) => {
      if (fam !== "all" && s.familyId !== fam) return false;
      if (f === "code") return s.kind === "code";
      if (f === "short") return s.kind === "short";
      if (f === "todo") return !isStageItemMastered(s);
      return true;
    });
  }

  function getCurrentTutorialStage() {
    const pack = CRYPTO_PACK;
    const list = getFilteredTutorialStages();
    const exact = list.find((s) => s.stageNo === Number(state.tutorial.stageNo));
    if (exact) return exact;
    if (list.length > 0) {
      state.tutorial.stageNo = list[0].stageNo;
      return list[0];
    }
    return pack.byNo.get(Number(state.tutorial.stageNo)) || pack.stages[0] || null;
  }

  function getFilteredShortSlashCards() {
    const cards = CRYPTO_PACK.shortCards;
    const sf = state.shortSlash.statusFilter;
    const gf = state.shortSlash.groupFilter;
    return cards.filter((c) => {
      if (gf !== "all" && c.groupKey !== gf) return false;
      const st = getShortCardStatus(c);
      if (sf === "todo") return st === "todo";
      if (sf === "fuzzy") return st === "fuzzy";
      if (sf === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentShortSlashCard() {
    const list = getFilteredShortSlashCards();
    const exact = list.find((c) => c.cardNo === Number(state.shortSlash.cardNo));
    if (exact) return exact;
    if (list.length > 0) {
      state.shortSlash.cardNo = list[0].cardNo;
      return list[0];
    }
    return CRYPTO_PACK.shortByNo.get(Number(state.shortSlash.cardNo)) || CRYPTO_PACK.shortCards[0] || null;
  }

  function isTutorialBlankMatch(blankDef, rawVal) {
    const v = String(rawVal == null ? "" : rawVal).trim();
    if (!v || !blankDef) return false;
    const norm = (x) => String(x).trim().replace(/\s+/g, " ");
    const vNorm = norm(v);
    const list = Array.isArray(blankDef.accepted) && blankDef.accepted.length
      ? blankDef.accepted
      : [blankDef.answer];
    return list.some((cand) => {
      const cNorm = norm(cand);
      return vNorm === cNorm || vNorm.replace(/\s+/g, "") === cNorm.replace(/\s+/g, "");
    });
  }

  function getStageQuizState(stage) {
    const key = String(stage.stageNo);
    const blanks = (stage.quiz && stage.quiz.blanks) || [];
    if (!state.tutorial.quizState[key]) {
      const pool = (stage.quiz && stage.quiz.wordPool) ? window.ReviewGrader.shuffleArray(stage.quiz.wordPool.slice()) : [];
      state.tutorial.quizState[key] = {
        values: blanks.map(() => ""),
        activeSlot: 0,
        wrongSlot: -1,
        wrongMsg: "",
        checkedType: false,
        pool
      };
    }
    return state.tutorial.quizState[key];
  }

  function getShortCardQuizState(card) {
    const key = String(card.questionId);
    const qq = card.quickQuiz || { blanks: [], wordPool: [] };
    const blanks = qq.blanks || [];
    if (!state.shortSlash.quizState[key]) {
      const pool = qq.wordPool ? window.ReviewGrader.shuffleArray(qq.wordPool.slice()) : [];
      state.shortSlash.quizState[key] = {
        values: blanks.map(() => ""),
        activeSlot: 0,
        wrongSlot: -1,
        wrongMsg: "",
        pool
      };
    }
    return state.shortSlash.quizState[key];
  }

  /** 跳转与连刷控制 */
  function openSprintItem(item) {
    if (!item) return;
    if (state.mode === "exam") {
      stopExamTimer();
      state.mode = "practice";
    }
    setSheetOpen(false);
    document.body.classList.remove("header-compact");
    if (item.kind === "stage") {
      state.activeView = "crypto_tutorial";
      state.tutorial.filter = "all";
      state.tutorial.familyFilter = "all";
      state.tutorial.stageNo = Number(item.stageNo) || 1;
    } else {
      state.activeView = "short_slash";
      state.shortSlash.statusFilter = "all";
      state.shortSlash.groupFilter = "all";
      const card = item.cardNo
        ? CRYPTO_PACK.shortByNo.get(Number(item.cardNo))
        : CRYPTO_PACK.shortByQid.get(Number(item.questionId));
      state.shortSlash.cardNo = card ? card.cardNo : 1;
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startPhaseSprint(phaseNo) {
    const ph = CRYPTO_PACK.sprintPhases.find((p) => Number(p.phaseNo) === Number(phaseNo));
    if (!ph) return;
    if (ph.isObjectiveAndReview) {
      if (state.mode === "exam") { stopExamTimer(); }
      state.mode = "practice";
      state.activeView = "crypto";
      buildDeck("objective", true);
      setSheetOpen(false);
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("⚡ 已开启 80 道客观题（单选50+判断30）快刷模式！");
      return;
    }
    const unmastered = (ph.items || []).filter((it) => {
      if (it.kind === "stage") return !isStageItemMastered(CRYPTO_PACK.byNo.get(Number(it.stageNo)));
      const card = CRYPTO_PACK.shortByNo.get(Number(it.cardNo)) || CRYPTO_PACK.shortByQid.get(Number(it.questionId));
      return getShortCardStatus(card) !== "slashed";
    });
    const queueItems = unmastered.length > 0 ? unmastered : (ph.items || []).slice();
    if (!queueItems.length) return;
    state.sprintQueue = {
      phaseNo: ph.phaseNo,
      badge: ph.badge,
      title: ph.title,
      items: queueItems,
      index: 0
    };
    openSprintItem(queueItems[0]);
  }

  function startSmartNextUnmastered() {
    for (const ph of CRYPTO_PACK.sprintPhases) {
      if (ph.isObjectiveAndReview) continue;
      const hasRem = (ph.items || []).some((it) => {
        if (it.kind === "stage") return !isStageItemMastered(CRYPTO_PACK.byNo.get(Number(it.stageNo)));
        const card = CRYPTO_PACK.shortByNo.get(Number(it.cardNo)) || CRYPTO_PACK.shortByQid.get(Number(it.questionId));
        return getShortCardStatus(card) !== "slashed";
      });
      if (hasRem) {
        startPhaseSprint(ph.phaseNo);
        return;
      }
    }
    launchClosedBookSpotCheck5();
  }

  function advanceSprintQueue(step) {
    const sq = state.sprintQueue;
    if (!sq || !Array.isArray(sq.items) || !sq.items.length) return false;
    const nextIdx = sq.index + step;
    if (nextIdx < 0) return false;
    if (nextIdx >= sq.items.length) {
      const finishedBadge = sq.badge;
      state.sprintQueue = null;
      state.activeView = "sprint_hub";
      state.sprintHub.subTab = "roadmap";
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`🎉 恭喜！「${finishedBadge}」本轮连刷已全部攻克！`);
      return true;
    }
    sq.index = nextIdx;
    openSprintItem(sq.items[nextIdx]);
    return true;
  }

  function isCurrentInSprintQueue(kind, idVal) {
    const sq = state.sprintQueue;
    if (!sq || !sq.items || !sq.items[sq.index]) return false;
    const cur = sq.items[sq.index];
    if (cur.kind !== kind) return false;
    return kind === "stage" ? Number(cur.stageNo) === Number(idVal) : Number(cur.cardNo) === Number(idVal);
  }

  function renderSprintQueueBannerHtml(kind, idVal) {
    if (!isCurrentInSprintQueue(kind, idVal)) return "";
    const sq = state.sprintQueue;
    const pos = sq.index + 1;
    const tot = sq.items.length;
    return `
      <div class="sprint-queue-banner">
        <span class="sprint-queue-info">🔥 ${escapeHtml(sq.badge)} · 同源连刷中 (${pos} / ${tot})</span>
        <div class="sprint-queue-btns">
          ${sq.index > 0 ? `<button type="button" class="tut-mini-pill" id="btn-sq-prev">← 上一道</button>` : ""}
          <button type="button" class="tut-mini-pill active" id="btn-sq-next">${pos < tot ? "连刷下一道 →" : "✓ 完成本段回总控"}</button>
          <button type="button" class="tut-mini-pill" id="btn-sq-exit">✕ 退出连刷</button>
        </div>
      </div>
    `;
  }

  function bindSprintQueueBannerEvents() {
    const prev = document.getElementById("btn-sq-prev");
    const next = document.getElementById("btn-sq-next");
    const exit = document.getElementById("btn-sq-exit");
    if (prev) prev.onclick = () => advanceSprintQueue(-1);
    if (next) next.onclick = () => advanceSprintQueue(1);
    if (exit) {
      exit.onclick = () => {
        state.sprintQueue = null;
        state.activeView = "sprint_hub";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }
  }

  function jumpToTutorialStage(stageNo) {
    if (state.mode === "exam") {
      stopExamTimer();
      state.mode = "practice";
    }
    state.sprintQueue = null;
    state.activeView = "crypto_tutorial";
    state.tutorial.filter = "all";
    state.tutorial.familyFilter = "all";
    state.tutorial.stageNo = Number(stageNo) || 1;
    setSheetOpen(false);
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToShortSlashCard(idVal, byQid) {
    if (state.mode === "exam") {
      stopExamTimer();
      state.mode = "practice";
    }
    state.sprintQueue = null;
    state.activeView = "short_slash";
    state.shortSlash.statusFilter = "all";
    state.shortSlash.groupFilter = "all";
    const card = byQid
      ? CRYPTO_PACK.shortByQid.get(Number(idVal))
      : CRYPTO_PACK.shortByNo.get(Number(idVal));
    state.shortSlash.cardNo = card ? card.cardNo : 1;
    setSheetOpen(false);
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToSubjectQuestion(questionId, prefillText) {
    const subj = getActiveSubject();
    if (!subj) return;
    if (state.mode === "exam") {
      stopExamTimer();
    }
    state.mode = "practice";
    state.sprintQueue = null;
    state.activeView = "crypto";
    const bucket = getBucket();
    let idx = bucket.deckIds.indexOf(Number(questionId));
    if (idx === -1) {
      buildDeck("subjective", false);
      idx = bucket.deckIds.indexOf(Number(questionId));
      if (idx === -1) {
        buildDeck("all", false);
        idx = bucket.deckIds.indexOf(Number(questionId));
      }
    }
    if (idx !== -1) bucket.currentIndex = idx;
    if (typeof prefillText === "string" && prefillText.length > 0) {
      const q = bucket.qMap.get(Number(questionId));
      if (q) {
        const rec = getRecord(q, bucket);
        rec.draft = prefillText;
        evaluateQuestion(q);
      }
    }
    setSheetOpen(false);
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(prefillText
      ? `✓ 已带入 #${questionId} 极简满分版并完成智能评分（100% 满分验证）`
      : `已定位至原题库 #${questionId}，可直接在下方闭卷默写判分`);
  }

  function launchClosedBookSpotCheck5() {
    if (state.mode === "exam") stopExamTimer();
    state.mode = "practice";
    state.sprintQueue = null;
    state.activeView = "crypto";
    buildDeck("spot5", true);
    const bucket = getBucket();
    bucket.deckIds.forEach((qid) => {
      const q = bucket.qMap.get(qid);
      if (q) {
        const rec = getRecord(q, bucket);
        rec.draft = "";
        rec.submitted = false;
        rec.score = 0;
        rec.status = "unanswered";
      }
    });
    setSheetOpen(false);
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("🎲 已抽 5 道大题闭卷自测");
  }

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

  function syncThemeAndAccentMeta() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-accent", "violet");
    const meta = document.getElementById("meta-theme-color");
    if (meta) {
      meta.setAttribute("content", state.theme === "dark" ? "#0d1219" : "#f3efe6");
    }
  }

  function hideToast() {
    const el = document.getElementById("mobile-toast");
    if (!el) return;
    clearTimeout(showToast._tid);
    el.classList.remove("show");
  }

  function showToast(msg) {
    const el = document.getElementById("mobile-toast");
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => el.classList.remove("show"), 800);
  }

  function centerChildHorizontally(container, child, behavior = "instant") {
    if (!container || !child) return;
    const cRect = container.getBoundingClientRect();
    const elRect = child.getBoundingClientRect();
    const targetLeft = container.scrollLeft + (elRect.left - cRect.left) - (cRect.width - elRect.width) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior });
  }

  function centerChildVertically(container, child, behavior = "instant") {
    if (!container || !child) return;
    const cRect = container.getBoundingClientRect();
    const elRect = child.getBoundingClientRect();
    const targetTop = container.scrollTop + (elRect.top - cRect.top) - (cRect.height - elRect.height) / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior });
  }

  function setSheetOpen(open) {
    state.sheetOpen = Boolean(open);
    const drawer = document.getElementById("answer-sheet-drawer");
    const backdrop = document.getElementById("sheet-backdrop");
    if (drawer) drawer.classList.toggle("open", state.sheetOpen);
    if (backdrop) backdrop.classList.toggle("open", state.sheetOpen);
    if (state.sheetOpen) {
      setTimeout(() => {
        const matrixBox = document.getElementById("question-matrix");
        const curCell = document.querySelector("#question-matrix .matrix-cell.m-current, #question-matrix .tut-dir-item.is-current");
        if (matrixBox && curCell) {
          centerChildVertically(matrixBox, curCell, "instant");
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
  function reshuffleSubjectOptions() {
    const subj = getActiveSubject();
    const bucket = getBucket();
    if (!subj || !bucket) return;
    subj.questions.forEach((q) => {
      bucket.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
    });
    bucket.shuffleSeedCount += 1;
  }

  function buildDeck(scope, shuffleQuestions) {
    const subj = getActiveSubject();
    const bucket = getBucket();
    if (!subj || !bucket) return false;

    bucket.scope = scope;
    let pool = [];
    const qs = subj.questions;

    if (scope === "all") {
      pool = qs.map((q) => q.id);
    } else if (scope === "random20") {
      pool = window.ReviewGrader.shuffleArray(qs.map((q) => q.id)).slice(0, 20);
    } else if (scope === "spot5") {
      const subjIds = qs.filter((q) => SUBJECTIVE_TYPES.has(q.type)).map((q) => q.id);
      pool = window.ReviewGrader.shuffleArray(subjIds).slice(0, 5);
    } else if (scope === "subjective") {
      const allSubj = qs.filter((q) => SUBJECTIVE_TYPES.has(q.type));
      const unmasteredSubj = allSubj.filter((q) => {
        const stLink = CRYPTO_PACK.byQid.get(Number(q.id));
        const scLink = !stLink ? CRYPTO_PACK.shortByQid.get(Number(q.id)) : null;
        const r = bucket.records[q.id];
        const bankFull = Boolean(r && r.submitted && r.isFull);
        const extDone = (stLink && isStageItemMastered(stLink)) || (scLink && getShortCardStatus(scLink) === "slashed");
        return !(bankFull || extDone);
      });
      pool = (unmasteredSubj.length > 0 ? unmasteredSubj : allSubj).map((q) => q.id);
    } else if (scope === "objective") {
      pool = qs.filter((q) => CHOICE_TYPES.has(q.type)).map((q) => q.id);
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

  /** 读取本地持久化存档（100% 无损继承既有网安做题/错题/收藏与18关掌握进度） */
  function loadState() {
    SUBJECTS.forEach((subj) => {
      state.bySubject[subj.id] = createSubjectBucket(subj);
    });

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme === "light" || parsed.theme === "dark") state.theme = parsed.theme;
        if (VALID_VIEWS.has(parsed.activeView)) {
          state.activeView = parsed.activeView;
        } else {
          state.activeView = "sprint_hub";
        }
        if (parsed.webTutorial) {
          state.rawSavedWebTutorial = parsed.webTutorial;
        }
        if (parsed.cryptoTutorial && typeof parsed.cryptoTutorial === "object") {
          const tb = state.tutorials.crypto;
          if (parsed.cryptoTutorial.mastered && typeof parsed.cryptoTutorial.mastered === "object") {
            tb.mastered = parsed.cryptoTutorial.mastered;
          }
          if (Number(parsed.cryptoTutorial.stageNo) >= 1 && Number(parsed.cryptoTutorial.stageNo) <= CRYPTO_PACK.stages.length) {
            tb.stageNo = Number(parsed.cryptoTutorial.stageNo);
          }
          if (parsed.cryptoTutorial.inputMode === "tap" || parsed.cryptoTutorial.inputMode === "type") {
            tb.inputMode = parsed.cryptoTutorial.inputMode;
          }
        }
        if (parsed.cryptoShortSlash && typeof parsed.cryptoShortSlash === "object") {
          const ss = parsed.cryptoShortSlash;
          if (ss.statusByQid && typeof ss.statusByQid === "object") state.shortSlash.statusByQid = ss.statusByQid;
          if (Number(ss.cardNo) >= 1 && Number(ss.cardNo) <= CRYPTO_PACK.shortCards.length) {
            state.shortSlash.cardNo = Number(ss.cardNo);
          }
          if (typeof ss.maskKw === "boolean") state.shortSlash.maskKw = ss.maskKw;
        }
        if (parsed.bySubject && typeof parsed.bySubject === "object") {
          state.rawSavedBySubject = parsed.bySubject;
          const saved = parsed.bySubject.crypto;
          const bucket = state.bySubject.crypto;
          const subj = getActiveSubject();
          if (saved && bucket && subj) {
            if (saved.records && typeof saved.records === "object") bucket.records = saved.records;
            if (saved.wrongBook && typeof saved.wrongBook === "object") bucket.wrongBook = saved.wrongBook;
            if (saved.starred && typeof saved.starred === "object") bucket.starred = saved.starred;
            reconcileBucketRecords(subj, bucket);
          }
        }
      }
    } catch (_) {}

    reshuffleSubjectOptions();
    const bucket = getBucket();
    if (bucket) {
      bucket.shuffleSeedCount = 1;
      buildDeck("all", true);
    }
    syncThemeAndAccentMeta();
  }

  function saveState() {
    try {
      const serializedBuckets = Object.assign({}, state.rawSavedBySubject || {});
      const b = state.bySubject.crypto;
      if (b) {
        serializedBuckets.crypto = {
          records: b.records,
          wrongBook: b.wrongBook,
          starred: b.starred
        };
      }
      const payload = {
        theme: state.theme,
        activeSubjectId: "crypto",
        activeView: state.activeView,
        bySubject: serializedBuckets,
        cryptoTutorial: {
          stageNo: state.tutorials.crypto.stageNo,
          inputMode: state.tutorials.crypto.inputMode,
          mastered: state.tutorials.crypto.mastered
        },
        cryptoShortSlash: {
          cardNo: state.shortSlash.cardNo,
          maskKw: state.shortSlash.maskKw,
          statusByQid: state.shortSlash.statusByQid
        }
      };
      if (state.rawSavedWebTutorial) {
        payload.webTutorial = state.rawSavedWebTutorial;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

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

  /** 对单题执行判分并实时耦合同步至 18 关 / 25 简答大题消化盘 */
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
      const linkedShort = CRYPTO_PACK.shortByQid.get(Number(q.id));
      if (linkedShort && state.shortSlash.statusByQid[q.id] !== "slashed") {
        state.shortSlash.statusByQid[q.id] = "fuzzy";
      }
    } else {
      if (bucket.wrongBook[q.id]) delete bucket.wrongBook[q.id];
      const linkedStage = CRYPTO_PACK.byQid.get(Number(q.id));
      if (linkedStage) state.tutorials.crypto.mastered[linkedStage.stageNo] = true;
      const linkedShort = CRYPTO_PACK.shortByQid.get(Number(q.id));
      if (linkedShort) state.shortSlash.statusByQid[q.id] = "slashed";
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
    return `<div class="ios-symbol-bar" aria-label="快捷符号输入"><span class="ios-sym-label">${labelText}</span>${chips}</div>`;
  }

  /** 渲染全局界面 */
  function render() {
    if (!SUBJECTS.length) return;
    syncThemeAndAccentMeta();
    const stats = computeDeckStats();
    const metrics = computeCryptoSprintMetrics();
    renderSubjectSwitcher(metrics);
    renderHeader(stats, metrics);
    renderControlBar(stats, metrics);
    renderExamReport(stats);
    renderMainSlot(stats, metrics);
    renderSidebar(stats, metrics);
    renderMobileThumbBar(stats, metrics);
    document.querySelectorAll(".mode-tabs, .scope-filters, .status-pills, .matrix-jump-bar, .ios-symbol-bar").forEach(attachScrollFadeMask);
  }

  /** 顶栏 2×2（移动端）/ 1×4（桌面端）网安 1 天全消化四视图导航 */
  function renderSubjectSwitcher(metrics) {
    const box = document.getElementById("subject-switcher");
    if (!box) return;
    const isNarrow = window.innerWidth <= 768;
    const curView = state.activeView;

    const tabs = [
      {
        view: "sprint_hub",
        icon: "🗓️",
        label: isNarrow ? "一天总控" : "一天消化总控",
        meta: `${metrics.bigMastered}/${metrics.bigTotal}`,
        accentCls: "accent-crypto-tut",
        title: `43道主观大题（45分）1天4时段同源消化作战盘 + 考前15分钟救命一页纸（已消化 ${metrics.bigMastered}/43 题）`,
        toast: "已进入：1天大题极限消化总控（4时段连刷 + 救命一页纸）"
      },
      {
        view: "crypto_tutorial",
        icon: "🧮",
        label: isNarrow ? "计算论述" : "计算·论述 18关",
        meta: `${metrics.tutDone}/${metrics.tutTotal}`,
        accentCls: "accent-crypto-tut",
        title: `11道密码计算5大母题归并 + 7道压轴论述60秒满分骨架（已掌握 ${metrics.tutDone}/18 关 · 25分）`,
        toast: "已进入：计算母题 & 压轴论述 18 关（共 25.0 分）"
      },
      {
        view: "short_slash",
        icon: "⚡",
        label: isNarrow ? "简答快斩" : "简答闪电斩 25题",
        meta: `${metrics.shortSlashed}/${metrics.shortTotal}`,
        accentCls: "accent-amber-slash",
        title: `25道高频简答口诀翻牌 + 10秒点词秒测 + 模糊二刷漏斗清零（已斩 ${metrics.shortSlashed}/25 题 · 20分）`,
        toast: "已进入：25道简答口诀闪电斩（共 20.0 分）"
      },
      {
        view: "crypto",
        icon: "🎯",
        label: isNarrow ? "全卷题库" : "全卷刷题·模拟 123",
        meta: `${metrics.bankDone}/${metrics.bankTotal}`,
        accentCls: "accent-violet",
        title: `《密码学与网络安全》123题全题库（80客观快刷 + 43大题闭卷评分 + 100分模拟考）`,
        toast: "已进入：《密码学与网络安全》123 题全卷实战题库"
      }
    ];

    box.innerHTML = tabs
      .map((t) => {
        const isActive = curView === t.view;
        return `
          <button type="button" role="tab" aria-selected="${isActive}" class="subj-tab-btn ${isActive ? `active ${t.accentCls}` : ""}" data-view-tab="${t.view}" title="${t.title}">
            <span class="subj-tab-main">${t.icon} ${t.label}</span>
            <span class="subj-tab-meta">${t.meta}</span>
          </button>
        `;
      })
      .join("");

    box.querySelectorAll("[data-view-tab]").forEach((btn) => {
      btn.onclick = () => {
        const nextView = btn.getAttribute("data-view-tab");
        if (!nextView || nextView === curView) return;
        if (state.mode === "exam") {
          stopExamTimer();
          state.mode = "practice";
        }
        state.sprintQueue = null;
        state.activeView = nextView;
        setSheetOpen(false);
        document.body.classList.remove("header-compact");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  /** 顶栏状态胶囊（四大视图 100% 实时耦合） */
  function renderHeader(stats, metrics) {
    const bucket = getBucket();
    const isMobile = window.innerWidth <= 480;
    const emblemEl = document.getElementById("brand-emblem");
    const subEl = document.getElementById("brand-sub");
    const shuffleWrap = document.getElementById("pill-shuffle-wrap");
    const timerWrap = document.getElementById("pill-timer-wrap");
    const modeTextEl = document.getElementById("pill-mode-text");
    const shuffleTextEl = document.getElementById("pill-shuffle-text");
    const progTextEl = document.getElementById("pill-progress-text");
    const scoreTextEl = document.getElementById("pill-score-text");

    const isExamTiming = !isSprintHubView() && !isTutorialView() && !isShortSlashView() && state.mode === "exam" && !bucket.examSubmitted;
    document.body.classList.toggle("is-exam-timing", isExamTiming);

    if (timerWrap) timerWrap.style.display = "none";
    if (shuffleWrap) shuffleWrap.style.display = "";

    if (isSprintHubView()) {
      if (emblemEl) emblemEl.textContent = "🛡️";
      if (subEl) subEl.textContent = "密码学与网络安全 · 43道大题(45分)一天消化作战台";
      modeTextEl.textContent = isMobile ? "1天4段作战" : "1天大题极限消化总控";
      shuffleTextEl.textContent = `大题 ${metrics.bigMastered}/43 · 客观 ${metrics.objDone}/80`;
      progTextEl.textContent = isMobile
        ? `大题 ${metrics.lockedSubjPts.toFixed(1)}/45分`
        : `已锁主观分 ${metrics.lockedSubjPts.toFixed(1)} / 45.0`;
      scoreTextEl.textContent = isMobile
        ? `预估 ${metrics.estimatedTotalPts.toFixed(1)}/100`
        : `全卷预估 ${metrics.estimatedTotalPts.toFixed(1)} / 100.0`;
    } else if (isTutorialView()) {
      if (emblemEl) emblemEl.textContent = "🧮";
      if (subEl) subEl.textContent = "11道密码计算5大母题 + 7道压轴论述60秒满分骨架（25分）";
      modeTextEl.textContent = isMobile ? "母题&骨架" : "计算母题 & 论述60秒骨架";
      shuffleTextEl.textContent = `计算 ${metrics.calcDone}/11 · 论述 ${metrics.essayDone}/7`;
      progTextEl.textContent = isMobile
        ? `关卡 ${state.tutorial.stageNo}/18`
        : `当前第 ${state.tutorial.stageNo} / 18 关`;
      scoreTextEl.textContent = isMobile
        ? `已锁 ${metrics.tutLockedPts.toFixed(1)}/25分`
        : `已锁 ${metrics.tutLockedPts.toFixed(1)} / 25.0 分`;
    } else if (isShortSlashView()) {
      const curCard = getCurrentShortSlashCard();
      const cNo = curCard ? curCard.cardNo : 1;
      if (emblemEl) emblemEl.textContent = "⚡";
      if (subEl) subEl.textContent = "25道网安简答口诀翻牌 + 10秒点词秒测 + 二刷漏斗（20分）";
      modeTextEl.textContent = isMobile ? "简答快斩" : "25道简答口诀漏斗快斩";
      shuffleTextEl.textContent = `已斩 ${metrics.shortSlashed}/25 · 二刷 ${metrics.shortFuzzy}`;
      progTextEl.textContent = isMobile
        ? `词卡 ${cNo}/25`
        : `当前第 ${cNo} / 25 卡`;
      scoreTextEl.textContent = isMobile
        ? `已锁 ${metrics.shortLockedPts.toFixed(1)}/20分`
        : `已锁 ${metrics.shortLockedPts.toFixed(1)} / 20.0 分`;
    } else {
      if (emblemEl) emblemEl.textContent = "🎯";
      if (subEl) subEl.textContent = "密码学与网络安全 · 全卷 123 题精校与智能评分（满分 100）";
      const modeNames = isMobile
        ? {
            practice: bucket.scope === "spot5" ? "闭卷抽查5题" : "实战刷题",
            study: "背题速览",
            exam: bucket.examSubmitted ? "模拟考(已交)" : "模拟考场"
          }
        : {
            practice: bucket.scope === "spot5" ? "大题随机闭卷抽查" : "随机抽题实战判分",
            study: "背题透视速览模式",
            exam: bucket.examSubmitted ? "全真模拟考（已交卷）" : "全真模拟考场（作答中）"
          };
      modeTextEl.textContent = modeNames[state.mode];
      shuffleTextEl.textContent = `选项随机洗牌 #${bucket.shuffleSeedCount}`;
      progTextEl.textContent = isMobile
        ? `进度 ${stats.answeredCount}/${stats.deckTotal}`
        : `总进度 ${stats.answeredCount} / ${stats.deckTotal}`;
      if (state.mode === "exam" && !bucket.examSubmitted) {
        scoreTextEl.textContent = isMobile
          ? `满分 ${stats.totalMaxScore.toFixed(0)}`
          : `交卷后判分（满分 ${stats.totalMaxScore.toFixed(1)}）`;
      } else {
        scoreTextEl.textContent = isMobile
          ? `得分 ${stats.earnedScore.toFixed(1)}/${stats.totalMaxScore.toFixed(1)}`
          : `当前得分 ${stats.earnedScore.toFixed(1)} / ${stats.totalMaxScore.toFixed(1)}`;
      }
      if (state.mode === "exam" && timerWrap) {
        timerWrap.style.display = "inline-flex";
        document.getElementById("exam-timer-val").textContent = formatTime(bucket.examSeconds);
      }
    }

    const themeBtn = document.getElementById("btn-toggle-theme");
    const isNarrow = window.innerWidth <= 430;
    themeBtn.textContent = state.theme === "dark"
      ? (isNarrow ? "☀ 亮色" : "☀ 宣纸亮色")
      : (isNarrow ? "☾ 暗夜" : "☾ 极客暗夜");
  }

  /** 控制栏：零切半字、零横向滚偏，按视图渲染清爽网格/自动换行胶囊 */
  function renderControlBar(stats, metrics) {
    const subj = getActiveSubject();
    const bucket = getBucket();
    const wrapEl = document.getElementById("control-bar-wrap");
    const modeTabsEl = document.getElementById("practice-mode-tabs");
    const scopeContainer = document.getElementById("scope-filters");
    if (!scopeContainer) return;

    let tutTabsEl = document.getElementById("tutorial-filter-tabs");
    if (!tutTabsEl && modeTabsEl && modeTabsEl.parentNode) {
      tutTabsEl = document.createElement("div");
      tutTabsEl.id = "tutorial-filter-tabs";
      tutTabsEl.className = "mode-tabs";
      tutTabsEl.setAttribute("role", "tablist");
      tutTabsEl.setAttribute("aria-label", "网安特化视图分类切换");
      modeTabsEl.parentNode.insertBefore(tutTabsEl, modeTabsEl);
    }

    // 1. 一天总控视图：默认作战盘隐藏多余过滤条，释放首屏空间直达阶段1
    if (isSprintHubView()) {
      if (state.sprintHub.subTab === "roadmap") {
        if (wrapEl) wrapEl.style.display = "none";
        return;
      }
      if (wrapEl) wrapEl.style.display = "";
      if (modeTabsEl) { modeTabsEl.style.display = "none"; modeTabsEl.classList.add("is-hidden"); }
      if (tutTabsEl) { tutTabsEl.style.display = "none"; tutTabsEl.classList.add("is-hidden"); }
      scopeContainer.className = "scope-filters cols-4";
      const sec = state.sprintHub.onePagerSec;
      const secPills = [
        { key: "all", text: "全部速查" },
        { key: "0", text: "🧮 5大计算" },
        { key: "1", text: "🏛️ 7大论述" },
        { key: "2", text: "⚡ 易混简答" }
      ];
      scopeContainer.innerHTML = secPills
        .map((p) => `<button type="button" class="tab-btn ${sec === p.key ? "active" : ""}" data-hub-sec="${p.key}">${p.text}</button>`)
        .join("");
      scopeContainer.querySelectorAll("[data-hub-sec]").forEach((b) => {
        b.onclick = () => {
          state.sprintHub.onePagerSec = b.getAttribute("data-hub-sec");
          render();
        };
      });
      return;
    }

    if (wrapEl) wrapEl.style.display = "";

    // 2. 计算·论述 18 关控制栏（4等分状态栏 + 3×2 母题家族矩阵，零切字）
    if (isTutorialView()) {
      if (modeTabsEl) { modeTabsEl.style.display = "none"; modeTabsEl.classList.add("is-hidden"); }
      if (tutTabsEl) {
        tutTabsEl.style.display = "";
        tutTabsEl.className = "mode-tabs cols-4";
        const fList = [
          { key: "all", text: `全部 ${metrics.tutTotal}` },
          { key: "todo", text: `○ 待攻 ${metrics.tutTodo}` },
          { key: "code", text: `🧮 计算 ${metrics.calcTotal}` },
          { key: "short", text: `🏛️ 论述 ${metrics.essayTotal}` }
        ];
        tutTabsEl.innerHTML = fList
          .map((item) => `<button type="button" class="tab-btn ${state.tutorial.filter === item.key ? "active" : ""}" data-tut-filter="${item.key}">${item.text}</button>`)
          .join("");
        tutTabsEl.querySelectorAll("[data-tut-filter]").forEach((btn) => {
          btn.onclick = () => {
            state.tutorial.filter = btn.getAttribute("data-tut-filter");
            state.tutorial.familyFilter = "all";
            const list = getFilteredTutorialStages();
            if (list.length && !list.some((s) => s.stageNo === state.tutorial.stageNo)) {
              state.tutorial.stageNo = list[0].stageNo;
            }
            render();
          };
        });
      }

      scopeContainer.className = "scope-filters family-grid";
      const curFam = state.tutorial.familyFilter || "all";
      const famDefs = [
        { key: "rsa_gold", label: "👑 RSA三连(3)" },
        { key: "num_theory", label: "📐 数论同余(2)" },
        { key: "shift_xor", label: "⚡ 移位异或(2)" },
        { key: "dh_proto", label: "🤝 密钥协议(2)" },
        { key: "fw_net", label: "🛡️ 防火墙网安(2)" },
        { key: "essay_core", label: "🏛️ 压轴论述(7)" }
      ];
      scopeContainer.innerHTML = famDefs
        .map((fd) => {
          const famStages = CRYPTO_PACK.stages.filter((s) => s.familyId === fd.key);
          const allFamDone = famStages.length > 0 && famStages.every((s) => isStageItemMastered(s));
          const isAct = curFam === fd.key;
          return `<button type="button" class="tab-btn ${isAct ? "active" : ""}" data-tut-fam="${fd.key}">${fd.label}${allFamDone ? "✓" : ""}</button>`;
        })
        .join("");

      scopeContainer.querySelectorAll("[data-tut-fam]").forEach((btn) => {
        btn.onclick = () => {
          const fk = btn.getAttribute("data-tut-fam");
          state.sprintQueue = null;
          if (state.tutorial.familyFilter === fk) {
            state.tutorial.familyFilter = "all";
          } else {
            state.tutorial.familyFilter = fk;
            state.tutorial.filter = "all";
            const firstMatch = CRYPTO_PACK.stages.find((s) => s.familyId === fk);
            if (firstMatch) state.tutorial.stageNo = firstMatch.stageNo;
          }
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
      return;
    }

    // 3. 25 道简答闪电斩控制栏（4等分互斥三态 + 自动换行专题栏，零滚偏零切字）
    if (isShortSlashView()) {
      if (modeTabsEl) { modeTabsEl.style.display = "none"; modeTabsEl.classList.add("is-hidden"); }
      if (tutTabsEl) {
        tutTabsEl.style.display = "";
        tutTabsEl.className = "mode-tabs cols-4";
        const sf = state.shortSlash.statusFilter;
        const sTabs = [
          { key: "all", text: `全部 ${metrics.shortTotal}` },
          { key: "todo", text: `○ 待背 ${metrics.shortTodo}` },
          { key: "fuzzy", text: `⚠️ 二刷 ${metrics.shortFuzzy}` },
          { key: "slashed", text: `✓ 已斩 ${metrics.shortSlashed}` }
        ];
        tutTabsEl.innerHTML = sTabs
          .map((t) => `<button type="button" class="tab-btn ${sf === t.key ? "active" : ""}" data-slash-sfilter="${t.key}">${t.text}</button>`)
          .join("");
        tutTabsEl.querySelectorAll("[data-slash-sfilter]").forEach((btn) => {
          btn.onclick = () => {
            state.sprintQueue = null;
            state.shortSlash.statusFilter = btn.getAttribute("data-slash-sfilter");
            const list = getFilteredShortSlashCards();
            if (list.length && !list.some((c) => c.cardNo === state.shortSlash.cardNo)) {
              state.shortSlash.cardNo = list[0].cardNo;
            }
            render();
          };
        });
      }

      scopeContainer.className = "scope-filters cols-5";
      const gf = state.shortSlash.groupFilter;
      const gTabs = [
        { key: "all", text: "全部25" },
        { key: "base_sym", text: "数论·7" },
        { key: "pub_hash_sig", text: "公钥·7" },
        { key: "proto_pki", text: "协议·6" },
        { key: "net_fw_vpn", text: "网安·5" }
      ];
      scopeContainer.innerHTML = gTabs
        .map((g) => `<button type="button" class="tab-btn ${gf === g.key ? "active" : ""}" data-slash-gfilter="${g.key}">${g.text}</button>`)
        .join("");
      scopeContainer.querySelectorAll("[data-slash-gfilter]").forEach((btn) => {
        btn.onclick = () => {
          state.sprintQueue = null;
          state.shortSlash.groupFilter = btn.getAttribute("data-slash-gfilter");
          const list = getFilteredShortSlashCards();
          if (list.length && !list.some((c) => c.cardNo === state.shortSlash.cardNo)) {
            state.shortSlash.cardNo = list[0].cardNo;
          }
          render();
        };
      });
      return;
    }

    // 4. 全卷 123 题实战题库控制栏（3等分模式栏 + 5×2 整齐等分范围矩阵，零孤儿行零切字）
    if (tutTabsEl) {
      tutTabsEl.style.display = "none";
      tutTabsEl.className = "mode-tabs is-hidden";
    }
    if (modeTabsEl) {
      modeTabsEl.style.display = "";
      modeTabsEl.className = "mode-tabs cols-3";
    }
    scopeContainer.className = "scope-filters cols-5";

    const subjBankMax = window.ReviewGrader.round1(
      (subj.questions || []).reduce((acc, item) => acc + (item.score || 0), 0)
    );
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const m = btn.getAttribute("data-mode");
      btn.classList.remove("active", "exam-active");
      if (m === "practice") btn.textContent = "◈ 实战刷题";
      else if (m === "study") btn.textContent = "▤ 背题速览";
      else if (m === "exam") btn.textContent = `◷ 模拟考(${subjBankMax.toFixed(0)}分)`;
      if (m === state.mode) {
        btn.classList.add(m === "exam" ? "exam-active" : "active");
      }
    });

    const spotCnt = bucket.scope === "spot5" && bucket.deckIds.length ? bucket.deckIds.length : 5;
    const pills = [
      { key: "all", text: `全卷 ${stats.bankTotal}` },
      { key: "subjective", text: metrics.bigTodo > 0 ? `待斩 ${metrics.bigTodo}` : "大题 43✓" },
      { key: "spot5", text: `抽查 ${spotCnt}` },
      { key: "objective", text: "客观 80" },
      { key: "wrong", text: `错题 ${stats.wrongBookTotal}` }
    ];
    (subj.types || []).forEach((t) => {
      const cnt = stats.byType[t.key] ? stats.byType[t.key].bankTotal : 0;
      const shortLbl = t.label.replace("分析", "").replace("综合", "");
      pills.push({ key: t.key, text: `${shortLbl} ${cnt}` });
    });

    scopeContainer.innerHTML = pills
      .map((p) => `<button type="button" class="tab-btn ${bucket.scope === p.key ? "active" : ""}" data-scope="${p.key}">${p.text}</button>`)
      .join("");

    scopeContainer.querySelectorAll("[data-scope]").forEach((btn) => {
      btn.onclick = () => {
        const sc = btn.getAttribute("data-scope");
        if (sc === "spot5") {
          launchClosedBookSpotCheck5();
          return;
        }
        if (state.mode === "exam" && !bucket.examSubmitted) {
          stopExamTimer();
          state.mode = "practice";
        }
        buildDeck(sc, true);
        render();
      };
    });
  }

  function renderExamReport(stats) {
    const bucket = getBucket();
    const subj = getActiveSubject();
    const container = document.getElementById("exam-report-slot");
    if (isTutorialView() || state.mode !== "exam" || !bucket.examSubmitted) {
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

  /** 主内容区分发：四大特化视图 */
  function renderMainSlot(stats, metrics) {
    if (isSprintHubView()) {
      renderSprintHubView(metrics);
      return;
    }
    if (isTutorialView()) {
      renderTutorialView(metrics);
      return;
    }
    if (isShortSlashView()) {
      renderShortSlashView(metrics);
      return;
    }
    renderQuestionCard(metrics);
  }

  /** 视图 1：🗓️ 一天总控（45分大题作战盘 + 4时段同源连刷 + 考前15分钟救命一页纸） */
  function renderSprintHubView(metrics) {
    const container = document.getElementById("question-card-slot");
    if (!container) return;

    if (state.sprintHub.subTab === "onepager") {
      const isMasked = Boolean(state.sprintHub.onePagerMasked);
      const secFilter = state.sprintHub.onePagerSec;
      const sectionsHtml = CRYPTO_PACK.rescueOnePager
        .map((sec, sIdx) => {
          if (secFilter !== "all" && String(sIdx) !== secFilter) return "";
          const rowsHtml = (sec.rows || [])
            .map((r, rIdx) => {
              const rk = `${sIdx}-${rIdx}`;
              const rev = !isMasked || Boolean(state.sprintHub.onePagerRevealed[rk]);
              const resultHtml = rev
                ? `<div class="onepager-result" data-op-toggle="${rk}" title="点击可折叠自测">${escapeHtml(r.result)}</div>`
                : `<button type="button" class="onepager-mask-btn" data-op-toggle="${rk}">🔒 先脑内默背 · 点此核对满分结论</button>`;
              return `
                <div class="onepager-row">
                  <div class="onepager-tag">${escapeHtml(r.tag)}</div>
                  <div class="onepager-formula">${escapeHtml(r.formula)}</div>
                  ${resultHtml}
                </div>
              `;
            })
            .join("");
          return `
            <section class="onepager-card">
              <h3 class="onepager-sec-title">${escapeHtml(sec.sectionTitle)}</h3>
              <div class="onepager-rows">${rowsHtml}</div>
            </section>
          `;
        })
        .join("");

      container.innerHTML = `
        <div class="sprint-hub-wrap">
          <section class="sprint-hero-card">
            <div class="sprint-hero-top">
              <div>
                <h2 class="sprint-hero-title">📜 考前 15 分钟救命一页纸（全卷 45 分大题浓缩总表）</h2>
                <p class="sprint-hero-sub">进考场前最后扫一遍：5 大计算黄金数字底盘 + 7 篇论述三段口诀 + 高频易混简答顺序钩子，支持一键遮盖闭眼抽背。</p>
              </div>
              <div class="sprint-hero-actions">
                <button type="button" class="btn-primary btn-compact" id="btn-op-mask-all">
                  ${isMasked ? "👁 展开全部结论" : "🙈 一键遮住结论自测"}
                </button>
                <button type="button" class="btn-secondary btn-compact" id="btn-op-back-roadmap">🗺️ 返回 4 时段作战盘</button>
              </div>
            </div>
          </section>
          ${sectionsHtml}
        </div>
      `;

      const maskAllBtn = document.getElementById("btn-op-mask-all");
      if (maskAllBtn) {
        maskAllBtn.onclick = () => {
          state.sprintHub.onePagerMasked = !state.sprintHub.onePagerMasked;
          state.sprintHub.onePagerRevealed = {};
          render();
        };
      }
      const backBtn = document.getElementById("btn-op-back-roadmap");
      if (backBtn) {
        backBtn.onclick = () => {
          state.sprintHub.subTab = "roadmap";
          render();
        };
      }
      container.querySelectorAll("[data-op-toggle]").forEach((el) => {
        el.onclick = () => {
          const rk = el.getAttribute("data-op-toggle");
          if (!state.sprintHub.onePagerMasked) {
            state.sprintHub.onePagerMasked = true;
            state.sprintHub.onePagerRevealed = {};
            CRYPTO_PACK.rescueOnePager.forEach((s, si) => (s.rows || []).forEach((_, ri) => {
              const k = `${si}-${ri}`;
              if (k !== rk) state.sprintHub.onePagerRevealed[k] = true;
            }));
          } else {
            state.sprintHub.onePagerRevealed[rk] = !state.sprintHub.onePagerRevealed[rk];
          }
          render();
        };
      });
      return;
    }

    // 默认：1天 4时段大题消化作战盘
    const bigPct = Math.round((metrics.bigMastered / Math.max(1, metrics.bigTotal)) * 100);
    const pf = state.sprintHub.phaseFilter;

    let firstActivePhaseNo = 4;
    for (const pm of metrics.phasesMetrics) {
      if (pm.done < pm.total) {
        firstActivePhaseNo = pm.phaseNo;
        break;
      }
    }

    const phaseCardsHtml = CRYPTO_PACK.sprintPhases
      .map((ph, idx) => {
        if (pf !== "all" && String(ph.phaseNo) !== pf) return "";
        const pm = metrics.phasesMetrics[idx] || { done: 0, total: 1, lockedPts: 0, targetScore: ph.targetScore, pct: 0 };
        const isDone = pm.done >= pm.total && pm.total > 0;
        const isCur = ph.phaseNo === firstActivePhaseNo && !isDone;

        let chipsHtml = "";
        if (!ph.isObjectiveAndReview) {
          chipsHtml = `
            <details class="sprint-chips-fold" data-phase-fold="${ph.phaseNo}">
              <summary class="sprint-chips-summary">
                <span><span class="fold-caret">▸</span> 查看本段 ${pm.total} 道同源大题明细（已斩 ${pm.done}/${pm.total}）</span>
                <span class="txt-closed">点击展开</span>
                <span class="txt-open">点击收起</span>
              </summary>
              <div class="sprint-phase-chips">
                ${(ph.items || []).map((it) => {
                  let cls = "sprint-item-chip";
                  let mark = "";
                  if (it.kind === "stage") {
                    const st = CRYPTO_PACK.byNo.get(Number(it.stageNo));
                    if (isStageItemMastered(st)) { cls += " is-done"; mark = " ✓"; }
                    return `<button type="button" class="${cls}" data-hub-jump-stage="${it.stageNo}">${escapeHtml(it.label)}${mark}</button>`;
                  } else {
                    const card = CRYPTO_PACK.shortByNo.get(Number(it.cardNo)) || CRYPTO_PACK.shortByQid.get(Number(it.questionId));
                    const cst = getShortCardStatus(card);
                    if (cst === "slashed") { cls += " is-done"; mark = " ✓"; }
                    else if (cst === "fuzzy") { cls += " is-fuzzy"; mark = " ⚠️"; }
                    return `<button type="button" class="${cls}" data-hub-jump-short="${card ? card.cardNo : 1}">${escapeHtml(it.label)}${mark}</button>`;
                  }
                }).join("")}
              </div>
            </details>
          `;
        }

        const remCount = Math.max(0, pm.total - pm.done);
        const actionBtnHtml = ph.isObjectiveAndReview
          ? `
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-primary btn-compact" data-start-phase="4">⚡ 快刷80客观 (${metrics.objDone}/80)</button>
              <button type="button" class="btn-secondary btn-compact" data-hub-spot5="1">🎲 抽查5大题</button>
            </div>
          `
          : `
            <button type="button" class="${isDone ? "btn-secondary" : "btn-primary"} btn-compact" data-start-phase="${ph.phaseNo}">
              ${isDone ? `↻ 复盘本段 (${pm.total}题)` : `▶ 连刷未斩 (${remCount}题)`}
            </button>
          `;

        return `
          <article class="sprint-phase-card ${isCur ? "is-active-phase" : ""} ${isDone ? "is-phase-done" : ""}">
            <div class="sprint-phase-head">
              <div class="sprint-phase-badge-row">
                <span class="sprint-phase-badge">${escapeHtml(ph.badge)}</span>
                <span class="sprint-phase-pts">已锁 ${pm.lockedPts.toFixed(1)}/${ph.targetScore.toFixed(1)}分</span>
              </div>
              ${actionBtnHtml}
            </div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;">
              <h3 class="sprint-phase-title">${escapeHtml(ph.title)}</h3>
              <span class="sprint-phase-prog-text" style="flex-shrink:0;">${isDone ? "✓ 已吃透" : `${pm.done}/${pm.total}`}</span>
            </div>
            <div class="sprint-bar-track"><div class="sprint-bar-fill" style="width:${pm.pct}%"></div></div>
            ${chipsHtml}
          </article>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="sprint-hub-wrap">
        <section class="sprint-hero-card">
          <div class="sprint-hero-top">
            <div>
              <h2 class="sprint-hero-title">🔥 45分主观大题 · 1天极限消化作战盘</h2>
              <p class="sprint-hero-sub">全天 4 时段科学排期：<strong>前 3 段按「同源母题一鱼多吃」吃透全部 43 道大题（45分）</strong>，第 4 段快刷 80 道客观题（55分）+ 闭卷抽查封顶！</p>
            </div>
          </div>

          <div class="sprint-kpi-grid">
            <div class="sprint-kpi-box is-primary">
              <span class="sprint-kpi-label">已消化大题</span>
              <span class="sprint-kpi-val">${metrics.bigMastered}/${metrics.bigTotal}题</span>
              <span class="sprint-kpi-sub">计算论述 ${metrics.tutDone}/18
简答快斩 ${metrics.shortSlashed}/25</span>
            </div>
            <div class="sprint-kpi-box is-emerald">
              <span class="sprint-kpi-label">已锁主观分</span>
              <span class="sprint-kpi-val">${metrics.lockedSubjPts.toFixed(1)}/45</span>
              <span class="sprint-kpi-sub">${metrics.shortFuzzy > 0 ? `待二刷简答 ${metrics.shortFuzzy} 题
大题消化 ${bigPct}%` : `满分 45.0 分
大题消化 ${bigPct}%`}</span>
            </div>
            <div class="sprint-kpi-box">
              <span class="sprint-kpi-label">全卷预估分</span>
              <span class="sprint-kpi-val">${metrics.estimatedTotalPts.toFixed(1)}/100</span>
              <span class="sprint-kpi-sub">客观实得 ${metrics.objEarned.toFixed(1)}/55
已刷 ${metrics.objDone}/80 题</span>
            </div>
          </div>

          <div class="sprint-bar-track"><div class="sprint-bar-fill" style="width:${bigPct}%"></div></div>

          <div class="sprint-hero-actions">
            <button type="button" class="btn-primary" id="btn-hub-smart-continue">
              ${metrics.bigMastered < metrics.bigTotal ? `▶ 智能续刷下一道未斩大题 (剩 ${metrics.bigTodo} 题)` : "🎉 43道大题已全斩 · 开启闭卷抽查5题"}
            </button>
            <button type="button" class="btn-secondary" id="btn-hub-spot5">🎲 随机闭卷抽查 5 大题</button>
            <button type="button" class="btn-secondary" id="btn-hub-onepager">📜 考前15分钟救命一页纸</button>
          </div>
        </section>

        <div class="sprint-phase-list">
          ${phaseCardsHtml}
        </div>
      </div>
    `;

    const smartBtn = document.getElementById("btn-hub-smart-continue");
    if (smartBtn) smartBtn.onclick = () => startSmartNextUnmastered();
    const spotBtn = document.getElementById("btn-hub-spot5");
    if (spotBtn) spotBtn.onclick = () => launchClosedBookSpotCheck5();
    const opBtn = document.getElementById("btn-hub-onepager");
    if (opBtn) {
      opBtn.onclick = () => {
        state.sprintHub.subTab = "onepager";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    container.querySelectorAll("[data-start-phase]").forEach((btn) => {
      btn.onclick = () => startPhaseSprint(Number(btn.getAttribute("data-start-phase")));
    });
    container.querySelectorAll("[data-hub-spot5]").forEach((btn) => {
      btn.onclick = () => launchClosedBookSpotCheck5();
    });
    container.querySelectorAll("[data-hub-jump-stage]").forEach((btn) => {
      btn.onclick = () => jumpToTutorialStage(Number(btn.getAttribute("data-hub-jump-stage")));
    });
    container.querySelectorAll("[data-hub-jump-short]").forEach((btn) => {
      btn.onclick = () => jumpToShortSlashCard(Number(btn.getAttribute("data-hub-jump-short")), false);
    });
  }

  function formatClozeLineHtml(rawStr, keyPrefix, lineIdx, isMasked, revealedMap, dataAttr) {
    let kwCounter = 0;
    const escaped = escapeHtml(rawStr);
    const withCode = escaped.replace(/`([^`]+)`/g, '<code class="tut-inline-code">$1</code>');
    return withCode.replace(/\*\*([^*]+)\*\*/g, (_, word) => {
      const kId = `${keyPrefix}-${lineIdx}-${kwCounter++}`;
      if (!isMasked) {
        return `<mark class="mem-kw">${word}</mark>`;
      }
      const isOpen = Boolean(revealedMap[kId]);
      return isOpen
        ? `<button type="button" class="tut-kw-mask is-open" ${dataAttr}="${kId}" title="再次点击合上">${word}</button>`
        : `<button type="button" class="tut-kw-mask" ${dataAttr}="${kId}" title="点击翻开核对核心采分词">🔒 点此翻词</button>`;
    });
  }

  function calcVisualCh(str) {
    let len = 0;
    for (const ch of String(str || "")) {
      len += ch.charCodeAt(0) > 255 ? 2 : 1;
    }
    return len;
  }

  function renderTutorialQuizLineHtml(lineStr, stage, qState) {
    const blanks = (stage.quiz && stage.quiz.blanks) || [];
    const idxById = new Map(blanks.map((b, idx) => [String(b && b.id != null ? b.id : idx), idx]));
    const isTap = state.tutorial.inputMode === "tap";
    const tokens = String(lineStr || "").split(/(\{\{[^}]+\}\})/g);

    const inner = tokens
      .map((tk) => {
        const m = tk.match(/^\{\{([^}]+)\}\}$/);
        if (!m) return escapeHtml(tk);
        const keyStr = m[1].trim();
        let slotIdx = idxById.get(keyStr);
        if (slotIdx === undefined && /^\d+$/.test(keyStr) && Number(keyStr) < blanks.length) {
          slotIdx = Number(keyStr);
        }
        if (slotIdx === undefined || !blanks[slotIdx]) return escapeHtml(tk);
        const val = qState.values[slotIdx] || "";
        const matched = isTutorialBlankMatch(blanks[slotIdx], val);
        const numCircle = CIRCLED_NUMS[slotIdx] || `(${slotIdx + 1})`;

        if (isTap) {
          const isAct = qState.activeSlot === slotIdx && !matched;
          const isErr = qState.wrongSlot === slotIdx;
          const cls = [
            "tut-slot-btn",
            matched ? "is-filled" : "",
            isAct ? "is-active" : "",
            isErr ? "is-wrong" : ""
          ].filter(Boolean).join(" ");
          const label = matched ? `✓ ${escapeHtml(val)}` : `填空 ${numCircle}`;
          return `<button type="button" class="${cls}" data-tut-slot="${slotIdx}">${label}</button>`;
        }

        const ansLen = calcVisualCh(blanks[slotIdx].answer);
        const curLen = calcVisualCh(val);
        const widthCh = Math.max(ansLen, curLen, 10) + 5;
        const showWrong = qState.checkedType && !matched;
        const inpCls = [
          "tut-slot-input",
          matched ? "is-correct" : "",
          showWrong ? "is-wrong" : ""
        ].filter(Boolean).join(" ");
        return `<input type="text" class="${inpCls}" style="width:${widthCh}ch" data-tut-input="${slotIdx}" value="${escapeHtml(val)}" placeholder="填空${numCircle}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" />`;
      })
      .join("");

    return `<div class="tut-quiz-line">${inner}</div>`;
  }

  /** 视图 2：🧮 计算·论述 18 关（5大母题归并 + 7篇论述60秒满分骨架 + 同源互跳） */
  function renderTutorialView(metrics) {
    const container = document.getElementById("question-card-slot");
    const L = CRYPTO_PACK.labels;
    const list = getFilteredTutorialStages();

    if (state.tutorial.filter === "todo" && list.length === 0) {
      container.innerHTML = `
        <div class="tut-wrap">
          <article class="tut-stage-card" style="text-align:center;padding:42px 20px;">
            <div style="font-size:22px;font-weight:700;color:var(--accent-emerald);margin-bottom:8px;">🎉 恭喜！全部 18 关计算与压轴论述（25.0 分）已全数拿下！</div>
            <p style="color:var(--text-secondary);margin:0 auto 18px;max-width:460px;">11 道密码计算母题与 7 道综合论述骨架已全部点亮，可继续前往「⚡ 简答快斩」收割剩余 20 分简答题，或抽查 5 题闭卷验收！</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="btn-tut-go-slash">⚡ 去斩 25 道高频简答 (${metrics.shortSlashed}/25)</button>
              <button type="button" class="btn-secondary" id="btn-tut-show-all">📚 回看全部 18 关</button>
              <button type="button" class="btn-secondary" id="btn-tut-spot5">🎲 闭卷抽查 5 大题</button>
            </div>
          </article>
        </div>
      `;
      const goSlash = document.getElementById("btn-tut-go-slash");
      if (goSlash) goSlash.onclick = () => { state.activeView = "short_slash"; saveState(); render(); };
      const allBtn = document.getElementById("btn-tut-show-all");
      if (allBtn) allBtn.onclick = () => { state.tutorial.filter = "all"; render(); };
      const spotBtn = document.getElementById("btn-tut-spot5");
      if (spotBtn) spotBtn.onclick = () => launchClosedBookSpotCheck5();
      return;
    }

    const stage = getCurrentTutorialStage();
    if (!stage) return;
    const qState = getStageQuizState(stage);
    const blanks = (stage.quiz && stage.quiz.blanks) || [];
    const allQuizMatched = blanks.length > 0 && blanks.every((b, idx) => isTutorialBlankMatch(b, qState.values[idx]));
    if (allQuizMatched && !state.tutorial.mastered[stage.stageNo]) {
      state.tutorial.mastered[stage.stageNo] = true;
      saveState();
    }
    const isMastered = isStageItemMastered(stage);
    const padNo = String(stage.stageNo).padStart(2, "0");
    const curPosInList = list.findIndex((s) => s.stageNo === stage.stageNo);
    const hasPrev = curPosInList > 0;
    const hasNext = curPosInList !== -1 && curPosInList < list.length - 1;

    const queueBannerHtml = renderSprintQueueBannerHtml("stage", stage.stageNo);

    const twinBtnsHtml = (stage.twinShortIds || [])
      .map((qid) => {
        const scard = CRYPTO_PACK.shortByQid.get(Number(qid));
        const doneMark = scard && getShortCardStatus(scard) === "slashed" ? " ✓" : "";
        return `<button type="button" class="tut-mini-pill active" data-jump-twin-short="${qid}">⚡ 顺斩同源简答 #${qid}${doneMark} →</button>`;
      })
      .join("");

    const twinBoxHtml = stage.twinHint
      ? `
        <div class="tut-twin-box">
          <span class="tut-twin-text">${escapeHtml(stage.twinHint)}</span>
          ${twinBtnsHtml ? `<div class="tut-twin-links">${twinBtnsHtml}</div>` : ""}
        </div>
      `
      : "";

    const radarChipsHtml = (stage.copyFromPrompt || [])
      .map((c) => `<div class="tut-token-chip"><code>${escapeHtml(c.token)}</code><span>${escapeHtml(c.meaning)}</span></div>`)
      .join("");

    let stageTableHtml = "";
    if (Array.isArray(stage.table) && stage.table.length > 1) {
      const ths = stage.table[0].map((c) => `<th>${escapeHtml(c)}</th>`).join("");
      const trs = stage.table
        .slice(1)
        .map((row) => `<tr>${row.map((c) => `<td><code>${escapeHtml(c)}</code></td>`).join("")}</tr>`)
        .join("");
      stageTableHtml = `
        <div class="q-table-scroll tut-table-wrap">
          <table class="q-rule-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    }

    let coreTeachHtml = "";
    if (stage.kind === "code") {
      const segsHtml = (stage.codeBlocks || [])
        .map((seg) => `
          <div class="tut-code-segment">
            <pre class="tut-code-pre"><code>${escapeHtml(seg.code)}</code></pre>
            <span class="tut-explain-pill tone-${seg.tone || "emerald"}">${escapeHtml(seg.badge)}</span>
          </div>
        `)
        .join("");

      const vocabHtml = (stage.vocabCards || [])
        .map((vc) => `
          <div class="tut-word-card">
            <div class="tut-word-main">${escapeHtml(vc.word)}</div>
            <div class="tut-word-split">${escapeHtml(vc.splitHint)}</div>
            <div class="tut-word-mem">${escapeHtml(vc.memory)}</div>
          </div>
        `)
        .join("");

      coreTeachHtml = `
        <section class="tut-skeleton-section">
          <div class="tut-section-head">
            <span class="tut-sec-title">${escapeHtml(L.skeletonTitle)}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="tut-mini-pill" id="btn-tut-copy-skeleton">${escapeHtml(L.copyCodeBtn)}</button>
              <button type="button" class="tut-mini-pill" id="btn-tut-prefill-bank">↗ 带入原题评分器验满分</button>
            </div>
          </div>
          <div class="tut-cheat-tip"><strong>${escapeHtml(L.cheatTipPrefix)}</strong>${escapeHtml(stage.cheatTip)}</div>
          <div class="tut-code-stack">${segsHtml}</div>
        </section>
        <section class="tut-skeleton-section">
          <div class="tut-section-head">
            <span class="tut-sec-title">${escapeHtml(L.vocabTitle)}</span>
          </div>
          <div class="tut-word-cards">${vocabHtml}</div>
        </section>
      `;
    } else {
      const analogy = stage.analogy || {};
      const fastLinesHtml = (stage.fastPoints || [])
        .map((line, lIdx) => `<div class="tut-fast-item">${formatClozeLineHtml(line, "st" + stage.stageNo, lIdx, state.tutorial.shortMaskKw, state.tutorial.shortRevealedKw, "data-tut-kw")}</div>`)
        .join("");

      const ultraBoxHtml = stage.ultraShortSkeleton
        ? `
          <section class="tut-ultrashort-box">
            <div class="tut-section-head">
              <span class="tut-sec-title" style="color:var(--accent-emerald);">⚡ 考场 60 秒极简满分背诵版（实测 2.0/2.0 满分 · 省去 65% 长句）</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="tut-mini-pill" id="btn-tut-copy-ultra">📋 复制极简满分版</button>
                <button type="button" class="tut-mini-pill active" id="btn-tut-prefill-ultra">↗ 填入 #${stage.questionId} 验满分</button>
              </div>
            </div>
            <div class="tut-ultrashort-body">${escapeHtml(stage.ultraShortSkeleton)}</div>
          </section>
        `
        : "";

      coreTeachHtml = `
        ${ultraBoxHtml}
        <section class="tut-analogy-box">
          <div class="tut-analogy-title">${escapeHtml(analogy.icon || "💡")} ${escapeHtml(analogy.title || "0 基础秒懂比喻")}</div>
          <p class="tut-analogy-text">${escapeHtml(analogy.text || "")}</p>
        </section>
        <section class="tut-fast-box">
          <div class="tut-section-head">
            <span class="memory-tagline">💡 口诀：${escapeHtml(stage.mnemonic || "")}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="tut-mini-pill ${state.tutorial.shortMaskKw ? "is-mask-on" : ""}" id="btn-tut-mask-kw">
                ${state.tutorial.shortMaskKw ? "👁 显示全部采分词" : "🙈 遮住绿词抽背"}
              </button>
              <button type="button" class="tut-mini-pill" id="btn-tut-copy-skeleton">📋 复制完整骨架</button>
            </div>
          </div>
          <div class="tut-fast-list">${fastLinesHtml}</div>
        </section>
      `;
    }

    const quizLinesHtml = ((stage.quiz && stage.quiz.templateLines) || [])
      .map((ln) => renderTutorialQuizLineHtml(ln, stage, qState))
      .join("");

    const usedCounts = {};
    qState.values.forEach((v, idx) => {
      if (v && isTutorialBlankMatch(blanks[idx], v)) {
        usedCounts[v] = (usedCounts[v] || 0) + 1;
      }
    });
    const seenPoolUsed = {};
    const isTap = state.tutorial.inputMode === "tap";

    const poolOrTypeActionsHtml = isTap
      ? `<div class="tut-word-pool">
          ${qState.pool.map((word) => {
            const usedSoFar = seenPoolUsed[word] || 0;
            const isUsed = usedCounts[word] && usedSoFar < usedCounts[word];
            if (isUsed) seenPoolUsed[word] = usedSoFar + 1;
            return `<button type="button" class="tut-pool-chip ${isUsed ? "is-used" : ""}" data-tut-word="${escapeHtml(word)}" ${isUsed ? "disabled" : ""}>${escapeHtml(word)}</button>`;
          }).join("")}
        </div>`
      : `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn-primary btn-compact" id="btn-tut-check-type">✓ 核对手打拼写</button>
          <button type="button" class="btn-secondary btn-compact" id="btn-tut-fill-answer">👁 填入标准词对照</button>
        </div>`;

    const wrongTipHtml = qState.wrongMsg
      ? `<div class="tut-quiz-feedback">${escapeHtml(qState.wrongMsg)}</div>`
      : "";

    const inSq = isCurrentInSprintQueue("stage", stage.stageNo);
    const passBannerHtml = allQuizMatched
      ? `
        <div class="tut-pass-banner">
          <span class="tut-pass-text">🎉 太稳了！第 ${stage.stageNo} 关核心采分词已全部默写正确（已点亮掌握）！</span>
          <div class="tut-pass-actions">
            ${inSq ? `<button type="button" class="btn-primary btn-compact" id="btn-tut-banner-sq-next">🔥 连刷下一道同源题 →</button>` : (hasNext ? `<button type="button" class="btn-primary btn-compact" id="btn-tut-banner-next">下一关 →</button>` : "")}
            <button type="button" class="btn-secondary btn-compact" id="btn-tut-banner-goto-q">↗ 去原题 #${stage.questionId} 闭卷试手</button>
          </div>
        </div>
      `
      : "";

    container.innerHTML = `
      <div class="tut-wrap">
        ${queueBannerHtml}
        <article class="tut-stage-card">
          <header class="tut-stage-header">
            <div class="tut-stage-title-wrap">
              <span class="tut-stage-num">${padNo}</span>
              <h2 class="tut-stage-title">第 ${stage.stageNo} 关 · ${escapeHtml(stage.title)} (#${stage.questionId})</h2>
            </div>
            <div class="tut-stage-badges">
              ${stage.familyBadge ? `<span class="tut-family-pill">${escapeHtml(stage.familyBadge)}</span>` : ""}
              <span class="tut-tag-pill">${escapeHtml(stage.examTag)} · ${stage.score.toFixed(1)}分</span>
              <span class="tut-tag-pill ${isMastered ? "is-mastered" : ""}">${isMastered ? "✓ 已掌握" : "○ 待攻克"}</span>
            </div>
          </header>

          ${twinBoxHtml}

          <div class="tut-goal-box">
            <strong>🎯 0基础人话目标：</strong>${escapeHtml(stage.plainGoal)}
          </div>

          ${stageTableHtml}

          <section class="tut-radar-box">
            <div class="tut-section-head">
              <span class="tut-badge-amber">✂️ 卷面可直抄</span>
              <span class="tut-radar-hint">题干已印好，考场直接照抄，省背一半！</span>
            </div>
            <div class="tut-token-chips">${radarChipsHtml}</div>
          </section>

          ${coreTeachHtml}

          <section class="tut-quiz-box">
            <div class="tut-section-head">
              <span class="tut-sec-title">🎯 点词默写通关</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="tut-mini-pill ${isTap ? "active" : ""}" data-tut-imode="tap">👆 点词填空</button>
                <button type="button" class="tut-mini-pill ${!isTap ? "active" : ""}" data-tut-imode="type">⌨️ 手打默写</button>
                <button type="button" class="tut-mini-pill" id="btn-tut-reset-quiz">↺ 重练本关</button>
              </div>
            </div>
            <div class="tut-quiz-prompt">${escapeHtml((stage.quiz && stage.quiz.promptTitle) || "")}</div>
            <div class="tut-quiz-template">${quizLinesHtml}</div>
            ${wrongTipHtml}
            ${poolOrTypeActionsHtml}
            ${passBannerHtml}
          </section>

          <div class="q-footer-nav">
            <div class="nav-group nav-prev-next-group">
              <button type="button" class="btn-secondary" id="btn-tut-prev" ${!hasPrev ? "disabled" : ""}>← 上一关</button>
              <button type="button" class="btn-secondary" id="btn-tut-next" ${!hasNext ? "disabled" : ""}>下一关 →</button>
            </div>
            <div class="nav-group">
              <button type="button" class="${isMastered ? "btn-secondary" : "btn-primary"}" id="btn-tut-toggle-master">
                ${isMastered ? "✓ 已掌握（点击取消）" : "✓ 标记本关已掌握"}
              </button>
              <button type="button" class="btn-secondary" id="btn-tut-goto-bank">↗ 去原题 #${stage.questionId} 闭卷默写</button>
            </div>
          </div>
        </article>
      </div>
    `;

    bindSprintQueueBannerEvents();
    bindTutorialStageEvents(stage, qState, list, curPosInList);
  }

  function bindTutorialStageEvents(stage, qState, list, curPosInList) {
    const blanks = (stage.quiz && stage.quiz.blanks) || [];

    document.querySelectorAll("[data-jump-twin-short]").forEach((btn) => {
      btn.onclick = () => jumpToShortSlashCard(Number(btn.getAttribute("data-jump-twin-short")), true);
    });

    const copyBtn = document.getElementById("btn-tut-copy-skeleton");
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(stage.rawSkeleton || "");
          showToast("✓ 满分过程骨架已复制！");
        } catch (_) {
          showToast("✓ 已复制");
        }
      };
    }

    const copyUltra = document.getElementById("btn-tut-copy-ultra");
    if (copyUltra && stage.ultraShortSkeleton) {
      copyUltra.onclick = async () => {
        try {
          await navigator.clipboard.writeText(stage.ultraShortSkeleton);
          showToast("✓ 60秒极简满分版已复制！");
        } catch (_) {
          showToast("✓ 已复制");
        }
      };
    }

    const prefillUltra = document.getElementById("btn-tut-prefill-ultra");
    if (prefillUltra && stage.ultraShortSkeleton) {
      prefillUltra.onclick = () => jumpToSubjectQuestion(stage.questionId, stage.ultraShortSkeleton);
    }
    const prefillBank = document.getElementById("btn-tut-prefill-bank");
    if (prefillBank) {
      prefillBank.onclick = () => jumpToSubjectQuestion(stage.questionId, stage.rawSkeleton);
    }

    const maskKwBtn = document.getElementById("btn-tut-mask-kw");
    if (maskKwBtn) {
      maskKwBtn.onclick = () => {
        state.tutorial.shortMaskKw = !state.tutorial.shortMaskKw;
        state.tutorial.shortRevealedKw = {};
        render();
      };
    }

    document.querySelectorAll("[data-tut-kw]").forEach((btn) => {
      btn.onclick = () => {
        const kId = btn.getAttribute("data-tut-kw");
        state.tutorial.shortRevealedKw[kId] = !state.tutorial.shortRevealedKw[kId];
        render();
      };
    });

    document.querySelectorAll("[data-tut-imode]").forEach((btn) => {
      btn.onclick = () => {
        const m = btn.getAttribute("data-tut-imode");
        if (m === state.tutorial.inputMode) return;
        state.tutorial.inputMode = m;
        qState.wrongSlot = -1;
        qState.wrongMsg = "";
        saveState();
        render();
      };
    });

    const resetBtn = document.getElementById("btn-tut-reset-quiz");
    if (resetBtn) {
      resetBtn.onclick = () => {
        delete state.tutorial.quizState[String(stage.stageNo)];
        render();
      };
    }

    document.querySelectorAll("[data-tut-slot]").forEach((btn) => {
      btn.onclick = () => {
        const sIdx = Number(btn.getAttribute("data-tut-slot"));
        if (qState.values[sIdx]) qState.values[sIdx] = "";
        qState.activeSlot = sIdx;
        qState.wrongSlot = -1;
        qState.wrongMsg = "";
        render();
      };
    });

    document.querySelectorAll("[data-tut-word]").forEach((chip) => {
      chip.onclick = () => {
        const word = chip.getAttribute("data-tut-word");
        let targetIdx = qState.activeSlot;
        if (targetIdx < 0 || targetIdx >= blanks.length || isTutorialBlankMatch(blanks[targetIdx], qState.values[targetIdx])) {
          targetIdx = blanks.findIndex((b, idx) => !isTutorialBlankMatch(b, qState.values[idx]));
        }
        if (targetIdx === -1) return;

        if (isTutorialBlankMatch(blanks[targetIdx], word)) {
          qState.values[targetIdx] = blanks[targetIdx].answer;
          qState.wrongSlot = -1;
          qState.wrongMsg = "";
          const nextOpen = blanks.findIndex((b, idx) => !isTutorialBlankMatch(b, qState.values[idx]));
          qState.activeSlot = nextOpen === -1 ? targetIdx : nextOpen;
          if (nextOpen === -1) {
            state.tutorial.mastered[stage.stageNo] = true;
            saveState();
          }
          render();
        } else {
          qState.wrongSlot = targetIdx;
          qState.wrongMsg = `✕ 「${word}」不是填空 ${CIRCLED_NUMS[targetIdx] || targetIdx + 1} 的采分词，再仔细看一眼！`;
          render();
        }
      };
    });

    document.querySelectorAll("[data-tut-input]").forEach((inp) => {
      inp.oninput = () => {
        const idx = Number(inp.getAttribute("data-tut-input"));
        qState.values[idx] = inp.value;
        const ansStr = (blanks[idx] && blanks[idx].answer) || "";
        const nextCh = Math.max(calcVisualCh(inp.value), calcVisualCh(ansStr), 10) + 5;
        inp.style.width = `${nextCh}ch`;
        const ok = isTutorialBlankMatch(blanks[idx], inp.value);
        inp.classList.toggle("is-correct", ok);
        if (ok) inp.classList.remove("is-wrong");
        const allOk = blanks.every((b, i) => isTutorialBlankMatch(b, qState.values[i]));
        if (allOk) {
          state.tutorial.mastered[stage.stageNo] = true;
          saveState();
          render();
          showToast(`🎉 第 ${stage.stageNo} 关手打拼写全对！`);
        }
      };
    });

    const checkTypeBtn = document.getElementById("btn-tut-check-type");
    if (checkTypeBtn) {
      checkTypeBtn.onclick = () => {
        qState.checkedType = true;
        const wrongCount = blanks.filter((b, i) => !isTutorialBlankMatch(b, qState.values[i])).length;
        qState.wrongMsg = wrongCount > 0 ? `还有 ${wrongCount} 个空拼写未命中（红框处），可对照上方修正或点「填入标准词对照」。` : "";
        render();
      };
    }

    const fillAnsBtn = document.getElementById("btn-tut-fill-answer");
    if (fillAnsBtn) {
      fillAnsBtn.onclick = () => {
        qState.values = blanks.map((b) => b.answer);
        qState.wrongMsg = "";
        qState.checkedType = false;
        render();
      };
    }

    const goPrev = () => {
      if (curPosInList > 0) {
        state.tutorial.stageNo = list[curPosInList - 1].stageNo;
        document.body.classList.remove("header-compact");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    const goNext = () => {
      if (curPosInList !== -1 && curPosInList < list.length - 1) {
        state.tutorial.stageNo = list[curPosInList + 1].stageNo;
        document.body.classList.remove("header-compact");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    const prevBtn = document.getElementById("btn-tut-prev");
    const nextBtn = document.getElementById("btn-tut-next");
    const bannerNext = document.getElementById("btn-tut-banner-next");
    const bannerSqNext = document.getElementById("btn-tut-banner-sq-next");
    if (prevBtn) prevBtn.onclick = goPrev;
    if (nextBtn) nextBtn.onclick = goNext;
    if (bannerNext) bannerNext.onclick = goNext;
    if (bannerSqNext) bannerSqNext.onclick = () => advanceSprintQueue(1);

    const toggleMasterBtn = document.getElementById("btn-tut-toggle-master");
    if (toggleMasterBtn) {
      toggleMasterBtn.onclick = () => {
        if (state.tutorial.mastered[stage.stageNo]) {
          delete state.tutorial.mastered[stage.stageNo];
          hideToast();
        } else {
          state.tutorial.mastered[stage.stageNo] = true;
          hideToast();
          if (isCurrentInSprintQueue("stage", stage.stageNo)) {
            saveState();
            advanceSprintQueue(1);
            return;
          }
        }
        saveState();
        render();
      };
    }

    const gotoBankBtn = document.getElementById("btn-tut-goto-bank");
    const bannerGotoBtn = document.getElementById("btn-tut-banner-goto-q");
    if (gotoBankBtn) gotoBankBtn.onclick = () => jumpToSubjectQuestion(stage.questionId);
    if (bannerGotoBtn) bannerGotoBtn.onclick = () => jumpToSubjectQuestion(stage.questionId);
  }

  /** 视图 3：⚡ 25 道网安简答闪电斩（5秒口诀 + 遮词翻牌 + 极简满分句 + 10秒点词秒测 + 二刷漏斗） */
  function renderShortSlashView(metrics) {
    const container = document.getElementById("question-card-slot");
    const list = getFilteredShortSlashCards();

    if (list.length === 0) {
      const sf = state.shortSlash.statusFilter;
      const msgTitle = sf === "fuzzy"
        ? "🎉 模糊二刷池已全部清空（0 道模糊题）！"
        : sf === "todo"
          ? "🎉 太强了！当前专题全部简答题已 100% 斩空（20.0 分到手）！"
          : "当前筛选下暂无简答词卡";
      container.innerHTML = `
        <div class="tut-wrap">
          <article class="tut-stage-card" style="text-align:center;padding:42px 20px;">
            <div style="font-size:21px;font-weight:800;color:var(--accent-emerald);margin-bottom:10px;">${msgTitle}</div>
            <p style="color:var(--text-secondary);margin:0 auto 18px;max-width:460px;">已斩 ${metrics.shortSlashed} / 25 道简答（锁定 ${metrics.shortLockedPts.toFixed(1)} / 20.0 分），可查看全部 25 卡复盘或直接抽查 5 题闭卷默写！</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="btn-slash-reset-filter">📚 查看全部 25 道简答卡</button>
              ${metrics.shortFuzzy > 0 && sf !== "fuzzy" ? `<button type="button" class="btn-secondary" id="btn-slash-go-fuzzy">⚠️ 专刷模糊二刷池 (${metrics.shortFuzzy})</button>` : ""}
              <button type="button" class="btn-secondary" id="btn-slash-spot5">🎲 闭卷抽查 5 大题</button>
            </div>
          </article>
        </div>
      `;
      const rf = document.getElementById("btn-slash-reset-filter");
      if (rf) rf.onclick = () => { state.shortSlash.statusFilter = "all"; state.shortSlash.groupFilter = "all"; render(); };
      const gf = document.getElementById("btn-slash-go-fuzzy");
      if (gf) gf.onclick = () => { state.shortSlash.statusFilter = "fuzzy"; render(); };
      const sp = document.getElementById("btn-slash-spot5");
      if (sp) sp.onclick = () => launchClosedBookSpotCheck5();
      return;
    }

    const card = getCurrentShortSlashCard();
    if (!card) return;
    const qq = card.quickQuiz || { prompt: "", template: "", blanks: [], wordPool: [] };
    const blanks = qq.blanks || [];
    const qState = getShortCardQuizState(card);
    const allMatched = blanks.length > 0 && blanks.every((b, idx) => isTutorialBlankMatch(b, qState.values[idx]));
    if (allMatched && state.shortSlash.statusByQid[card.questionId] !== "slashed") {
      state.shortSlash.statusByQid[card.questionId] = "slashed";
      saveState();
    }

    const curStatus = getShortCardStatus(card);
    const padNo = String(card.cardNo).padStart(2, "0");
    const posInList = list.findIndex((c) => c.cardNo === card.cardNo);
    const hasPrev = posInList > 0;
    const hasNext = posInList !== -1 && posInList < list.length - 1;

    const queueBannerHtml = renderSprintQueueBannerHtml("short", card.cardNo);

    const statusBadgeText = curStatus === "slashed" ? "✓ 已斩" : curStatus === "fuzzy" ? "⚠️ 模糊二刷" : "○ 待攻坚";
    const statusBadgeCls = curStatus === "slashed" ? "is-mastered" : "";

    const twinStageBtn = card.twinStageNo
      ? `<button type="button" class="tut-mini-pill active" id="btn-slash-twin-stage">🔗 同源第${card.twinStageNo}关拆解 →</button>`
      : "";

    const clozeLinesHtml = (card.maskedLines || [])
      .map((ln, lIdx) => `<div class="tut-fast-item">${formatClozeLineHtml(ln, "sc" + card.questionId, lIdx, state.shortSlash.maskKw, state.shortSlash.revealedKw, "data-slash-kw")}</div>`)
      .join("");

    // Render 10-second inline quickQuiz
    const idxById = new Map(blanks.map((b, idx) => [String(b.id), idx]));
    const tplHtml = String(qq.template || "")
      .split(/(\{\{[^}]+\}\})/g)
      .map((tk) => {
        const m = tk.match(/^\{\{([^}]+)\}\}$/);
        if (!m) return escapeHtml(tk);
        const sIdx = idxById.get(m[1]);
        if (sIdx === undefined) return escapeHtml(tk);
        const val = qState.values[sIdx] || "";
        const matched = isTutorialBlankMatch(blanks[sIdx], val);
        const isAct = qState.activeSlot === sIdx && !matched;
        const isErr = qState.wrongSlot === sIdx;
        const cls = ["tut-slot-btn", matched ? "is-filled" : "", isAct ? "is-active" : "", isErr ? "is-wrong" : ""].filter(Boolean).join(" ");
        return `<button type="button" class="${cls}" data-slash-slot="${sIdx}">${matched ? `✓ ${escapeHtml(val)}` : `空${CIRCLED_NUMS[sIdx] || sIdx + 1}`}</button>`;
      })
      .join("");

    const usedWords = new Set(qState.values.filter((v, i) => v && isTutorialBlankMatch(blanks[i], v)));
    const poolHtml = qState.pool
      .map((w) => `<button type="button" class="tut-pool-chip ${usedWords.has(w) ? "is-used" : ""}" data-slash-word="${escapeHtml(w)}" ${usedWords.has(w) ? "disabled" : ""}>${escapeHtml(w)}</button>`)
      .join("");

    const inSq = isCurrentInSprintQueue("short", card.cardNo);
    const passBannerHtml = allMatched
      ? `
        <div class="tut-pass-banner">
          <span class="tut-pass-text">⚡ 秒测全对！#${card.questionId} 已自动斩掉（+0.8 分锁定）！</span>
          <div class="tut-pass-actions">
            ${inSq ? `<button type="button" class="btn-primary btn-compact" id="btn-slash-sq-next">🔥 连刷下一道 →</button>` : (hasNext ? `<button type="button" class="btn-primary btn-compact" id="btn-slash-pass-next">⚡ 斩下一题 →</button>` : "")}
            <button type="button" class="btn-secondary btn-compact" id="btn-slash-prefill-q">↗ 填入原题 #${card.questionId} 验满分</button>
          </div>
        </div>
      `
      : "";

    container.innerHTML = `
      <div class="tut-wrap">
        ${queueBannerHtml}
        <article class="tut-stage-card">
          <header class="tut-stage-header">
            <div class="tut-stage-title-wrap">
              <span class="tut-stage-num">${padNo}</span>
              <h2 class="tut-stage-title">#${card.questionId} · ${escapeHtml(card.title)}</h2>
            </div>
            <div class="tut-stage-badges">
              <span class="tut-family-pill">${escapeHtml(card.groupLabel)} · 第 ${posInList + 1}/${list.length} 卡</span>
              <span class="tut-tag-pill">简答题 · ${Number(card.score || 0.8).toFixed(1)}分</span>
              <span class="tut-tag-pill ${statusBadgeCls}">${statusBadgeText}</span>
              ${twinStageBtn}
            </div>
          </header>

          <div class="slash-mnemonic-banner">
            💡 5秒口诀钩子：${escapeHtml(card.mnemonic)}
          </div>

          <section class="tut-fast-box">
            <div class="tut-section-head">
              <span class="tut-sec-title">🔑 核心采分词翻牌抽背</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="tut-mini-pill ${state.shortSlash.maskKw ? "is-mask-on" : ""}" id="btn-slash-mask-toggle">
                  ${state.shortSlash.maskKw ? "👁 展开全部采分词" : "🙈 遮住采分词自测"}
                </button>
                <button type="button" class="tut-mini-pill" id="btn-slash-copy-mini">📋 复制极简满分句</button>
              </div>
            </div>
            <div class="tut-fast-list">${clozeLinesHtml}</div>
          </section>

          <section class="tut-ultrashort-box">
            <div class="tut-section-head">
              <span class="tut-sec-title" style="color:var(--accent-emerald);">⚡ 考场极简满分句（实测 0.8/0.8 满分 · 考场直默）</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="tut-mini-pill active" id="btn-slash-verify-bank">↗ 带入 #${card.questionId} 评分器验满分</button>
                <button type="button" class="tut-mini-pill" id="btn-slash-blank-bank">✍️ 去原题空白手打</button>
              </div>
            </div>
            <div class="tut-ultrashort-body">${escapeHtml(card.fullScoreMini)}</div>
          </section>

          <section class="tut-quiz-box">
            <div class="tut-section-head">
              <span class="tut-sec-title">🎯 10秒点词秒测（全对自动斩题）</span>
              <button type="button" class="tut-mini-pill" id="btn-slash-reset-quiz">↺ 重测</button>
            </div>
            <div class="tut-quiz-prompt">${escapeHtml(qq.prompt)}</div>
            <div class="tut-quiz-template"><div class="tut-quiz-line">${tplHtml}</div></div>
            ${qState.wrongMsg ? `<div class="tut-quiz-feedback">${escapeHtml(qState.wrongMsg)}</div>` : ""}
            <div class="tut-word-pool">${poolHtml}</div>
            ${passBannerHtml}
          </section>

          <div class="slash-verdict-row">
            <button type="button" class="btn-slash-fuzzy ${curStatus === "fuzzy" ? "is-active" : ""}" id="btn-slash-mark-fuzzy">
              ⚠️ 没熟 · 进二刷池
            </button>
            <button type="button" class="btn-slash-kill" id="btn-slash-mark-kill">
              ✓ 背熟 · 立即斩掉
            </button>
          </div>
        </article>
      </div>
    `;

    bindSprintQueueBannerEvents();
    bindShortSlashEvents(card, qState, list, posInList);
  }

  function advanceAfterShortVerdict(card, list, posInList, toastMsg) {
    saveState();
    if (toastMsg) showToast(toastMsg);
    if (isCurrentInSprintQueue("short", card.cardNo)) {
      advanceSprintQueue(1);
      return;
    }
    const newList = getFilteredShortSlashCards();
    if (!newList.length) {
      document.body.classList.remove("header-compact");
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const stillHereIdx = newList.findIndex((c) => c.cardNo === card.cardNo);
    if (stillHereIdx !== -1) {
      if (stillHereIdx < newList.length - 1) {
        state.shortSlash.cardNo = newList[stillHereIdx + 1].cardNo;
      } else {
        const nextUn = newList.find((c) => getShortCardStatus(c) !== "slashed" && c.cardNo !== card.cardNo);
        if (nextUn) state.shortSlash.cardNo = nextUn.cardNo;
      }
    } else {
      const pickIdx = Math.min(posInList, newList.length - 1);
      state.shortSlash.cardNo = newList[Math.max(0, pickIdx)].cardNo;
    }
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindShortSlashEvents(card, qState, list, posInList) {
    const qq = card.quickQuiz || { blanks: [] };
    const blanks = qq.blanks || [];

    const twinBtn = document.getElementById("btn-slash-twin-stage");
    if (twinBtn && card.twinStageNo) {
      twinBtn.onclick = () => jumpToTutorialStage(card.twinStageNo);
    }

    const maskBtn = document.getElementById("btn-slash-mask-toggle");
    if (maskBtn) {
      maskBtn.onclick = () => {
        state.shortSlash.maskKw = !state.shortSlash.maskKw;
        state.shortSlash.revealedKw = {};
        saveState();
        render();
      };
    }

    document.querySelectorAll("[data-slash-kw]").forEach((btn) => {
      btn.onclick = () => {
        const kId = btn.getAttribute("data-slash-kw");
        state.shortSlash.revealedKw[kId] = !state.shortSlash.revealedKw[kId];
        render();
      };
    });

    const copyBtn = document.getElementById("btn-slash-copy-mini");
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(card.fullScoreMini || "");
          showToast(`✓ #${card.questionId} 考场极简满分句已复制！`);
        } catch (_) {
          showToast("✓ 已复制");
        }
      };
    }

    const verifyBank = document.getElementById("btn-slash-verify-bank");
    const prefillQ = document.getElementById("btn-slash-prefill-q");
    const blankBank = document.getElementById("btn-slash-blank-bank");
    if (verifyBank) verifyBank.onclick = () => jumpToSubjectQuestion(card.questionId, card.fullScoreMini);
    if (prefillQ) prefillQ.onclick = () => jumpToSubjectQuestion(card.questionId, card.fullScoreMini);
    if (blankBank) blankBank.onclick = () => jumpToSubjectQuestion(card.questionId);

    const resetQ = document.getElementById("btn-slash-reset-quiz");
    if (resetQ) {
      resetQ.onclick = () => {
        delete state.shortSlash.quizState[String(card.questionId)];
        render();
      };
    }

    document.querySelectorAll("[data-slash-slot]").forEach((btn) => {
      btn.onclick = () => {
        const sIdx = Number(btn.getAttribute("data-slash-slot"));
        if (qState.values[sIdx]) qState.values[sIdx] = "";
        qState.activeSlot = sIdx;
        qState.wrongSlot = -1;
        qState.wrongMsg = "";
        render();
      };
    });

    document.querySelectorAll("[data-slash-word]").forEach((chip) => {
      chip.onclick = () => {
        const word = chip.getAttribute("data-slash-word");
        let targetIdx = qState.activeSlot;
        if (targetIdx < 0 || targetIdx >= blanks.length || isTutorialBlankMatch(blanks[targetIdx], qState.values[targetIdx])) {
          targetIdx = blanks.findIndex((b, idx) => !isTutorialBlankMatch(b, qState.values[idx]));
        }
        if (targetIdx === -1) return;

        if (isTutorialBlankMatch(blanks[targetIdx], word)) {
          qState.values[targetIdx] = blanks[targetIdx].answer;
          qState.wrongSlot = -1;
          qState.wrongMsg = "";
          const nextOpen = blanks.findIndex((b, idx) => !isTutorialBlankMatch(b, qState.values[idx]));
          qState.activeSlot = nextOpen === -1 ? targetIdx : nextOpen;
          if (nextOpen === -1) {
            state.shortSlash.statusByQid[card.questionId] = "slashed";
            saveState();
          }
          render();
        } else {
          qState.wrongSlot = targetIdx;
          qState.wrongMsg = `✕ 「${word}」不是该空核心词（注意口诀钩子），再点一次！`;
          render();
        }
      };
    });

    const passNext = document.getElementById("btn-slash-pass-next");
    if (passNext) {
      passNext.onclick = () => advanceAfterShortVerdict(card, list, posInList, "");
    }
    const sqNext = document.getElementById("btn-slash-sq-next");
    if (sqNext) sqNext.onclick = () => advanceSprintQueue(1);

    const fuzzyBtn = document.getElementById("btn-slash-mark-fuzzy");
    if (fuzzyBtn) {
      fuzzyBtn.onclick = () => {
        state.shortSlash.statusByQid[card.questionId] = "fuzzy";
        advanceAfterShortVerdict(card, list, posInList, "");
      };
    }

    const killBtn = document.getElementById("btn-slash-mark-kill");
    if (killBtn) {
      killBtn.onclick = () => {
        state.shortSlash.statusByQid[card.questionId] = "slashed";
        advanceAfterShortVerdict(card, list, posInList, "");
      };
    }
  }

  /** 视图 4：🎯 全卷 123 题实战题库与闭卷评分器 */
  function renderQuestionCard() {
    const subj = getActiveSubject();
    const bucket = getBucket();
    const container = document.getElementById("question-card-slot");

    if (!bucket.deckIds.length) {
      container.innerHTML = `
        <div class="question-card" style="text-align:center;padding:48px 24px;">
          <div style="font-size:20px;font-weight:700;margin-bottom:10px;">当前筛选范围内暂无题目</div>
          <p style="color:var(--text-secondary);margin-bottom:20px;">《${subj.name}》的错题本或收藏夹暂为空，可切回全卷或 43 大题专练。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn-primary" id="btn-back-subj43">🔥 练 43 道主观大题 (45分)</button>
            <button class="btn-secondary" id="btn-back-all">🎲 返回全卷 ${subj.questions.length} 题</button>
          </div>
        </div>
      `;
      const b43 = document.getElementById("btn-back-subj43");
      if (b43) b43.onclick = () => { buildDeck("subjective", true); render(); };
      const backBtn = document.getElementById("btn-back-all");
      if (backBtn) backBtn.onclick = () => { buildDeck("all", true); render(); };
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
    const shuffleBadge =
      q.type === "single" || q.type === "multiple"
        ? `<span class="badge-shuffle" title="每次抽题或重排均会随机打乱选项位置">⇄ 选项随机放置</span>`
        : "";

    let bodyHtml = "";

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
              rowClass += " state-correct";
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
    } else if (SUBJECTIVE_TYPES.has(q.type)) {
      const draftText = typeof rec.draft === "string" ? rec.draft : "";
      const displayVal = isStudy && !draftText ? q.standardAnswer : draftText;
      const escapedVal = escapeHtml(displayVal);
      const hintOpen = Boolean(bucket.showHintFrame[q.id]);

      const hintBoxHtml = hintOpen
        ? `<div class="hint-drawer">
            <strong>本题核心采分维度（共 ${(q.keypoints || []).length} 项，仅作思路提示）：</strong><br>
            ${(q.keypoints || []).map((kp, i) => `${i + 1}. ${kp.label}（权重 ${Math.round(kp.weight * 100)}%）`).join(" &nbsp;|&nbsp; ")}
          </div>`
        : "";

      const placeholderTip = "在此闭卷输入你的答案要点或公式推导（支持上方密码符号快捷点按；命中核心采分词与公式结果即可拿满分）...";

      bodyHtml = `
        <div class="short-answer-area">
          ${isStudy ? "" : buildIosSymbolBarHtml(q)}
          <textarea
            class="short-textarea"
            id="short-answer-input"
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
              <button type="button" class="mini-btn btn-mnemonic-fill" id="btn-short-sample-mid" title="一键填入经评分器实测 100% 拿满分的考场极简背诵版">✦ 填入满分极简版</button>
              <button type="button" class="mini-btn" id="btn-short-clear">↺ 清空重默</button>
            </div>
          </div>
          ${hintBoxHtml}
        </div>
      `;
    }

    let actionButtonsHtml = "";
    if (!isStudy && !isExamRunning) {
      if (SUBJECTIVE_TYPES.has(q.type)) {
        actionButtonsHtml += `<button type="button" class="btn-primary" id="btn-submit-current">${rec.submitted ? "↻ 重新智能评分" : "✦ 智能贴合度评分"}</button>`;
      }
      if (rec.submitted) {
        actionButtonsHtml += `<button type="button" class="btn-secondary" id="btn-retry-current">↺ 重做本题${q.options && q.type !== "judge" && !q.noShuffle ? "并重排选项" : ""}</button>`;
      } else if (q.type === "single" && !q.noShuffle) {
        actionButtonsHtml += `<button type="button" class="btn-secondary" id="btn-reshuffle-one">⇄ 重排本题选项</button>`;
      }
    } else if (isExamRunning) {
      actionButtonsHtml += `<button type="button" class="btn-amber" id="btn-submit-exam">✓ 交卷并计算总分</button>`;
    }

    const attachmentsHtml = buildQuestionAttachmentsHtml(q);
    const placeAttachmentsAboveStem = Boolean(
      q.figureDirect || (q.type === "calc" && Array.isArray(q.table))
    );
    const feedbackHtml = showFeedback ? buildFeedbackHtml(q, rec, optOrder, isStudy) : "";

    const linkedStage = CRYPTO_PACK.byQid.get(Number(q.id));
    const linkedShort = !linkedStage ? CRYPTO_PACK.shortByQid.get(Number(q.id)) : null;
    let tutJumpChipHtml = "";
    if (linkedStage) {
      tutJumpChipHtml = `<button type="button" class="q-tut-jump-btn" id="btn-jump-tut-stage" data-target-stage="${linkedStage.stageNo}">🧮 第${linkedStage.stageNo}关·0基础套公式拆解</button>`;
    } else if (linkedShort) {
      tutJumpChipHtml = `<button type="button" class="q-tut-jump-btn" id="btn-jump-short-slash" data-target-card="${linkedShort.cardNo}">⚡ 简答第${linkedShort.cardNo}卡·口诀闪电斩</button>`;
    }

    container.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">${typeTitle}${origBadge}（${q.score.toFixed(1)} 分）</span>
            <span class="badge-cat">${q.category || subj.shortName}</span>
            ${shuffleBadge}
            ${tutJumpChipHtml}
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
        ? "完整标准代码与拆解（仅供理解·免背）"
        : "完整标准答案（仅供理解·免背）";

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
  function getVerifiedFullConciseSample(q) {
    const st = CRYPTO_PACK.byQid.get(Number(q.id));
    if (st) return st.ultraShortSkeleton || st.rawSkeleton;
    const sc = CRYPTO_PACK.shortByQid.get(Number(q.id));
    if (sc) return sc.fullScoreMini;
    return q.partialSample ? stripMemoryMarkup(q.partialSample) : (q.standardAnswer || "");
  }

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

    const tutJumpBtn = document.getElementById("btn-jump-tut-stage");
    if (tutJumpBtn) {
      tutJumpBtn.onclick = () => jumpToTutorialStage(Number(tutJumpBtn.getAttribute("data-target-stage")));
    }
    const slashJumpBtn = document.getElementById("btn-jump-short-slash");
    if (slashJumpBtn) {
      slashJumpBtn.onclick = () => jumpToShortSlashCard(Number(slashJumpBtn.getAttribute("data-target-card")), false);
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

    if (!isStudy && (!rec.submitted || isExamRunning)) {
      document.querySelectorAll("[data-opt-id]").forEach((btn) => {
        btn.onclick = () => {
          const optId = btn.getAttribute("data-opt-id");
          rec.draft = [optId];
          if (!isExamRunning) {
            evaluateQuestion(q);
          } else {
            saveState();
          }
          render();
        };
      });
    }

    const ta = document.getElementById("short-answer-input");
    if (ta) {
      ta.onfocus = () => { state.lastFocusedInput = ta; };
      ta.oninput = () => {
        if (!isStudy) {
          rec.draft = ta.value;
          const cnt = document.getElementById("short-char-count");
          if (cnt) cnt.textContent = String(ta.value.trim().length);
          autoResizeTextarea(ta);
          saveState();
        }
      };
    }

    document.querySelectorAll("[data-insert-sym]").forEach((chip) => {
      chip.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const target = state.lastFocusedInput || ta;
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
        rec.draft = getVerifiedFullConciseSample(q);
        if (!isExamRunning) evaluateQuestion(q);
        render();
        setTimeout(() => {
          const fb = document.querySelector(".feedback-panel");
          if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 40);
      };
    }

    const copyMemBtn = document.getElementById("btn-copy-mnemonic");
    if (copyMemBtn) {
      copyMemBtn.onclick = async () => {
        try {
          const txt = q.partialSample ? stripMemoryMarkup(q.partialSample) : getVerifiedFullConciseSample(q);
          await navigator.clipboard.writeText(txt);
          showToast("✓ 极简速背版已复制！");
        } catch (_) {
          showToast("✓ 请长按速记卡片复制");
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
        rec.draft = SUBJECTIVE_TYPES.has(q.type) ? "" : [];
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
    if (submitExamBtn) submitExamBtn.onclick = () => submitFullExam();

    document.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        openImageLightbox(el.getAttribute("data-zoom-src"), el.getAttribute("data-zoom-cap"));
      };
    });
  }

  function submitFullExam() {
    const bucket = getBucket();
    stopExamTimer();
    bucket.deckIds.forEach((id) => {
      const q = bucket.qMap.get(id);
      const rec = getRecord(q, bucket);
      if (hasDraftFilled(q, rec)) {
        evaluateQuestion(q);
      }
    });
    bucket.examSubmitted = true;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** 右侧/上拉抽屉：四大视图自适应目录与矩阵 */
  function renderSidebar(stats, metrics) {
    const matrixEl = document.getElementById("question-matrix");
    const jumpBarEl = document.getElementById("matrix-jump-bar");
    const subHintEl = document.getElementById("sidebar-sub-hint");
    const breakdownEl = document.getElementById("stats-breakdown");
    const qaRandom = document.getElementById("qa-random20");
    const qaWrong = document.getElementById("qa-wrong");
    const qaShort = document.getElementById("qa-short");
    const qaReshuffle = document.getElementById("qa-reshuffle");
    const qaReset = document.getElementById("qa-reset-records");

    const breakdownSummaryHtml = `
      <div class="stat-line"><span>🧮 密码计算与规则 (11关 · 11分)</span><strong>已通 ${metrics.calcDone} / 11</strong></div>
      <div class="stat-line"><span>🏛️ 压轴综合论述 (7关 · 14分)</span><strong>已通 ${metrics.essayDone} / 7</strong></div>
      <div class="stat-line"><span>⚡ 高频简答闪电斩 (25题 · 20分)</span><strong>已斩 ${metrics.shortSlashed} / 25</strong></div>
      <div class="stat-line"><span>🎯 客观单选+判断 (80题 · 55分)</span><strong>${metrics.objEarned.toFixed(1)} / 55.0 分</strong></div>
    `;

    // 1. 一天总控抽屉：43 道主观大题全清单
    if (isSprintHubView()) {
      document.getElementById("sidebar-matrix-title").textContent = `43道主观大题 · 消化总表 (${metrics.bigMastered}/43)`;
      if (subHintEl) subHintEl.textContent = "按 1 天 3 大主观阶段排序 · 点击直达任意题";
      document.getElementById("leg-correct").textContent = `已消化 ${metrics.bigMastered}`;
      document.getElementById("leg-partial").textContent = `待二刷 ${metrics.shortFuzzy}`;
      const lwEl = document.getElementById("leg-wrong");
      if (lwEl && lwEl.previousElementSibling) lwEl.previousElementSibling.classList.toggle("c-locked", true);
      document.getElementById("leg-wrong").textContent = `已锁 ${metrics.lockedSubjPts.toFixed(1)}分`;
      document.getElementById("leg-unans").textContent = `待攻克 ${metrics.bigTodo}`;
      if (jumpBarEl) { jumpBarEl.style.display = "none"; jumpBarEl.innerHTML = ""; }

      matrixEl.classList.add("is-tutorial-list");
      const allItems = [];
      CRYPTO_PACK.sprintPhases.forEach((ph) => {
        if (ph.isObjectiveAndReview) return;
        (ph.items || []).forEach((it) => allItems.push(Object.assign({ phaseBadge: ph.badge }, it)));
      });
      matrixEl.innerHTML = allItems
        .map((it) => {
          if (it.kind === "stage") {
            const st = CRYPTO_PACK.byNo.get(Number(it.stageNo));
            const ok = isStageItemMastered(st);
            return `
              <button type="button" class="tut-dir-item ${ok ? "is-done" : ""}" data-hub-dir-stage="${it.stageNo}">
                <div class="tut-dir-left">
                  <span class="tut-dir-title">${escapeHtml(it.label)}</span>
                  <span class="tut-dir-sub">${escapeHtml(it.phaseBadge)} · 第${it.stageNo}关 (${Number(it.score).toFixed(1)}分)</span>
                </div>
                <span class="tut-dir-status">${ok ? "✓ 已掌握" : "○ 待闯关"}</span>
              </button>
            `;
          }
          const card = CRYPTO_PACK.shortByNo.get(Number(it.cardNo)) || CRYPTO_PACK.shortByQid.get(Number(it.questionId));
          const cst = getShortCardStatus(card);
          const cls = cst === "slashed" ? "is-done" : cst === "fuzzy" ? "is-fuzzy" : "";
          const stTxt = cst === "slashed" ? "✓ 已斩" : cst === "fuzzy" ? "⚠️ 待二刷" : "○ 待背";
          return `
            <button type="button" class="tut-dir-item ${cls}" data-hub-dir-short="${card ? card.cardNo : 1}">
              <div class="tut-dir-left">
                <span class="tut-dir-title">${escapeHtml(it.label)}</span>
                <span class="tut-dir-sub">${escapeHtml(it.phaseBadge)} · 简答第${card ? card.cardNo : 1}卡 (0.8分)</span>
              </div>
              <span class="tut-dir-status">${stTxt}</span>
            </button>
          `;
        })
        .join("");

      matrixEl.querySelectorAll("[data-hub-dir-stage]").forEach((b) => {
        b.onclick = () => jumpToTutorialStage(Number(b.getAttribute("data-hub-dir-stage")));
      });
      matrixEl.querySelectorAll("[data-hub-dir-short]").forEach((b) => {
        b.onclick = () => jumpToShortSlashCard(Number(b.getAttribute("data-hub-dir-short")), false);
      });

      if (qaRandom) qaRandom.textContent = "🎲 随机闭卷抽查 5 大题";
      if (qaWrong) qaWrong.textContent = "🧮 进入 18 关计算论述";
      if (qaShort) qaShort.textContent = "⚡ 进入 25 题简答快斩";
      if (qaReshuffle) qaReshuffle.textContent = "📜 考前 15 分钟救命一页纸";
      if (qaReset) qaReset.textContent = "✕ 重置 43 道大题消化标记重练";
      if (breakdownEl) breakdownEl.innerHTML = breakdownSummaryHtml;
      return;
    }

    // 2. 计算论述 18 关抽屉
    if (isTutorialView()) {
      const L = CRYPTO_PACK.labels;
      const curStage = getCurrentTutorialStage();
      document.getElementById("sidebar-matrix-title").textContent = `${L.drawerTitle} (${metrics.tutDone}/18)`;
      if (subHintEl) subHintEl.textContent = L.drawerSub;
      document.getElementById("leg-correct").textContent = `已掌握 ${metrics.tutDone}`;
      document.getElementById("leg-partial").textContent = `计算 ${metrics.calcDone}/11`;
      const lwEl = document.getElementById("leg-wrong");
      if (lwEl && lwEl.previousElementSibling) lwEl.previousElementSibling.classList.toggle("c-locked", true);
      document.getElementById("leg-wrong").textContent = `论述 ${metrics.essayDone}/7`;
      document.getElementById("leg-unans").textContent = `待攻克 ${metrics.tutTodo}`;
      if (jumpBarEl) { jumpBarEl.style.display = "none"; jumpBarEl.innerHTML = ""; }

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = CRYPTO_PACK.stages.map((st) => {
        const isCur = curStage && st.stageNo === curStage.stageNo;
        const isDone = isStageItemMastered(st);
        return `
          <button type="button" class="tut-dir-item ${isCur ? "is-current" : ""} ${isDone ? "is-done" : ""}" data-tut-dir="${st.stageNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">第${st.stageNo}关 · ${escapeHtml(st.title)}</span>
              <span class="tut-dir-sub">${escapeHtml(st.familyBadge || (st.kind === "code" ? L.drawerCodeTag : L.drawerShortTag))} · #${st.questionId} (${st.score.toFixed(1)}分)</span>
            </div>
            <span class="tut-dir-status">${isDone ? "✓ 已掌握" : "○ 待闯关"}</span>
          </button>
        `;
      }).join("");

      matrixEl.querySelectorAll("[data-tut-dir]").forEach((btn) => {
        btn.onclick = () => jumpToTutorialStage(Number(btn.getAttribute("data-tut-dir")));
      });

      if (qaRandom) qaRandom.textContent = "⚡ 切至 25 题简答闪电斩";
      if (qaWrong) qaWrong.textContent = L.qaCodeOnly;
      if (qaShort) qaShort.textContent = L.qaShortOnly;
      if (qaReshuffle) qaReshuffle.textContent = state.tutorial.inputMode === "tap" ? "⌨️ 切换为手打默写" : "👆 切换为点词填空";
      if (qaReset) qaReset.textContent = L.qaReset;
      if (breakdownEl) breakdownEl.innerHTML = breakdownSummaryHtml;
      return;
    }

    // 3. 简答快斩 25 题抽屉
    if (isShortSlashView()) {
      const curCard = getCurrentShortSlashCard();
      document.getElementById("sidebar-matrix-title").textContent = `25道简答闪电斩 · 目录 (${metrics.shortSlashed}/25)`;
      if (subHintEl) subHintEl.textContent = "每题 0.8 分共 20 分 · 点击直达任意简答卡";
      document.getElementById("leg-correct").textContent = `已斩 ${metrics.shortSlashed}`;
      document.getElementById("leg-partial").textContent = `二刷 ${metrics.shortFuzzy}`;
      const lwEl = document.getElementById("leg-wrong");
      if (lwEl && lwEl.previousElementSibling) lwEl.previousElementSibling.classList.toggle("c-locked", true);
      document.getElementById("leg-wrong").textContent = `已锁 ${metrics.shortLockedPts.toFixed(1)}分`;
      document.getElementById("leg-unans").textContent = `待背 ${metrics.shortTodo}`;
      if (jumpBarEl) { jumpBarEl.style.display = "none"; jumpBarEl.innerHTML = ""; }

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = CRYPTO_PACK.shortCards.map((c) => {
        const isCur = curCard && c.cardNo === curCard.cardNo;
        const cst = getShortCardStatus(c);
        const cls = [isCur ? "is-current" : "", cst === "slashed" ? "is-done" : cst === "fuzzy" ? "is-fuzzy" : ""].filter(Boolean).join(" ");
        const stTxt = cst === "slashed" ? "✓ 已斩" : cst === "fuzzy" ? "⚠️ 待二刷" : "○ 待攻坚";
        return `
          <button type="button" class="tut-dir-item ${cls}" data-slash-dir="${c.cardNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">第${c.cardNo}卡 (#${c.questionId}) · ${escapeHtml(c.title)}</span>
              <span class="tut-dir-sub">${escapeHtml(c.groupLabel)} · 口诀：${escapeHtml(String(c.mnemonic || "").replace(/^🔗\s*与论述\s*#\d+\s*同源[！!]\s*/, ""))}</span>
            </div>
            <span class="tut-dir-status">${stTxt}</span>
          </button>
        `;
      }).join("");

      matrixEl.querySelectorAll("[data-slash-dir]").forEach((btn) => {
        btn.onclick = () => jumpToShortSlashCard(Number(btn.getAttribute("data-slash-dir")), false);
      });

      if (qaRandom) qaRandom.textContent = `⚠️ 专刷模糊二刷池 (${metrics.shortFuzzy})`;
      if (qaWrong) qaWrong.textContent = `○ 专刷未斩待攻坚 (${metrics.shortTodo})`;
      if (qaShort) qaShort.textContent = "🧮 切至 18 关计算论述";
      if (qaReshuffle) qaReshuffle.textContent = state.shortSlash.maskKw ? "👁 默认展开全部采分词" : "🙈 默认遮住采分词自测";
      if (qaReset) qaReset.textContent = "✕ 清空 25 道简答斩题进度";
      if (breakdownEl) breakdownEl.innerHTML = breakdownSummaryHtml;
      return;
    }

    // 4. 全卷 123 题题库矩阵抽屉
    matrixEl.classList.remove("is-tutorial-list");
    if (subHintEl) subHintEl.textContent = "题号为原卷序号 · 点击直达";
    if (qaRandom) qaRandom.textContent = "🎲 随机闭卷抽查 5 大题";
    if (qaWrong) qaWrong.textContent = "⊘ 仅刷错题/薄弱";
    if (qaShort) qaShort.textContent = "🔥 43 道主观大题闭卷练";
    if (qaReshuffle) qaReshuffle.textContent = "↻ 重排题序与选项";
    if (qaReset) qaReset.textContent = "✕ 清空题库作答记录重刷";

    const subj = getActiveSubject();
    const bucket = getBucket();
    document.getElementById("sidebar-matrix-title").textContent = `${subj.shortName} · 答题卡 (${stats.deckTotal} 题)`;
    document.getElementById("leg-correct").textContent = `正确 ${stats.correctCount}`;
    document.getElementById("leg-partial").textContent = `部分 ${stats.partialCount}`;
    const lwEl = document.getElementById("leg-wrong");
      if (lwEl && lwEl.previousElementSibling) lwEl.previousElementSibling.classList.toggle("c-locked", false);
      document.getElementById("leg-wrong").textContent = `错题 ${stats.wrongCount}`;
    document.getElementById("leg-unans").textContent = `未答 ${stats.unansweredCount}`;

    const isExamRunning = state.mode === "exam" && !bucket.examSubmitted;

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
          if (itemQ && typeFirstIdx[itemQ.type] === undefined) typeFirstIdx[itemQ.type] = idx;
        });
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
            jumpChips.push(`<button type="button" class="m-jump-chip" data-mjump-idx="${typeFirstIdx[t.key]}">${t.label}</button>`);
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
              centerChildVertically(matrixEl, targetCell, "smooth");
              targetCell.classList.add("m-pulse-target");
              setTimeout(() => targetCell.classList.remove("m-pulse-target"), 1600);
            }
            centerChildHorizontally(jumpBarEl, jbtn, "smooth");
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
          <button type="button" class="${cls}" data-jump-idx="${idx}" title="抽题第 ${idx + 1} 题 · ${q.origNo || "第 " + id + " 题"}">${id}${starMark}</button>
        `;
      })
      .join("");

    matrixEl.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.onclick = () => {
        bucket.currentIndex = Number(btn.getAttribute("data-jump-idx"));
        setSheetOpen(false);
        document.body.classList.remove("header-compact");
        render();
        if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
      };
    });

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

  /** 移动端底部单层拇指操控栏（四大视图情景化自适应，零双底栏堆叠） */
  function renderMobileThumbBar(stats, metrics) {
    const bucket = getBucket();
    const prevBtn = document.getElementById("m-btn-prev");
    const nextBtn = document.getElementById("m-btn-next");
    const prevIco = document.getElementById("m-prev-ico");
    const prevLbl = document.getElementById("m-prev-label");
    const nextIco = document.getElementById("m-next-ico");
    const nextLbl = document.getElementById("m-next-label");
    const sheetLabel = document.getElementById("m-sheet-label");
    const actionBtn = document.getElementById("m-btn-action");
    const actionLabel = document.getElementById("m-action-label");
    if (!prevBtn || !nextBtn || !actionBtn || !sheetLabel || !actionLabel) return;

    // 1. 一天总控拇指栏
    if (isSprintHubView()) {
      if (prevIco) prevIco.textContent = "🎲";
      if (prevLbl) prevLbl.textContent = "抽查5题";
      prevBtn.disabled = false;
      sheetLabel.textContent = `总表 ${metrics.bigMastered}/43`;

      actionBtn.className = "thumb-btn thumb-action-main is-emerald";
      actionBtn.disabled = false;
      actionLabel.textContent = metrics.bigMastered < metrics.bigTotal ? "▶ 一键续刷" : "🎉 闭卷验收";
      actionBtn.onclick = () => startSmartNextUnmastered();

      const onPaper = state.sprintHub.subTab === "onepager";
      if (nextLbl) nextLbl.textContent = onPaper ? "作战盘" : "一页纸";
      if (nextIco) nextIco.textContent = onPaper ? "🗺️" : "📜";
      nextBtn.disabled = false;
      return;
    }

    if (prevIco) prevIco.textContent = "←";
    if (nextIco) nextIco.textContent = "→";

    // 2. 计算论述 18 关拇指栏
    if (isTutorialView()) {
      if (prevLbl) prevLbl.textContent = "上一关";
      if (nextLbl) nextLbl.textContent = "下一关";
      const list = getFilteredTutorialStages();
      const stage = getCurrentTutorialStage();
      const pos = stage ? list.findIndex((s) => s.stageNo === stage.stageNo) : -1;
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos === -1 || pos >= list.length - 1;
      sheetLabel.textContent = stage ? `目录 ${stage.stageNo}/18` : "目录 18关";

      actionBtn.className = "thumb-btn thumb-action-main";
      actionBtn.disabled = !stage;
      if (!stage) {
        actionLabel.textContent = "全部18关";
        actionBtn.onclick = () => { state.tutorial.filter = "all"; render(); };
        return;
      }
      const isMastered = isStageItemMastered(stage);
      if (isMastered) actionBtn.classList.add("is-emerald");
      actionLabel.textContent = isMastered ? "✓ 已掌握" : "○ 标掌握";
      actionBtn.onclick = () => {
        if (state.tutorial.mastered[stage.stageNo]) {
          delete state.tutorial.mastered[stage.stageNo];
          hideToast();
        } else {
          state.tutorial.mastered[stage.stageNo] = true;
          hideToast();
          if (isCurrentInSprintQueue("stage", stage.stageNo)) {
            saveState();
            advanceSprintQueue(1);
            return;
          }
        }
        saveState();
        render();
      };
      return;
    }

    // 3. 简答快斩 25 题拇指栏
    if (isShortSlashView()) {
      if (prevLbl) prevLbl.textContent = "上一卡";
      if (nextLbl) nextLbl.textContent = "下一卡";
      const list = getFilteredShortSlashCards();
      const card = getCurrentShortSlashCard();
      const pos = card && list.length ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos === -1 || pos >= list.length - 1;
      sheetLabel.textContent = card && list.length ? `目录 ${card.cardNo}/25` : `已斩 ${metrics.shortSlashed}/25`;

      actionBtn.className = "thumb-btn thumb-action-main";
      if (!card || !list.length) {
        actionBtn.disabled = false;
        actionLabel.textContent = "查看全部25";
        actionBtn.onclick = () => {
          state.shortSlash.statusFilter = "all";
          state.shortSlash.groupFilter = "all";
          render();
        };
        return;
      }
      actionBtn.disabled = false;
      const curSt = getShortCardStatus(card);
      if (curSt === "slashed") {
        actionBtn.classList.add("is-emerald");
        actionLabel.textContent = "✓ 已斩(撤回)";
        actionBtn.onclick = () => {
          delete state.shortSlash.statusByQid[card.questionId];
          saveState();
          render();
          hideToast();
        };
      } else {
        actionBtn.classList.add("is-emerald");
        actionLabel.textContent = "✓ 秒懂斩掉";
        actionBtn.onclick = () => {
          state.shortSlash.statusByQid[card.questionId] = "slashed";
          advanceAfterShortVerdict(card, list, pos, "");
        };
      }
      return;
    }

    // 4. 全卷 123 题题库拇指栏
    if (prevLbl) prevLbl.textContent = "上一题";
    if (nextLbl) nextLbl.textContent = "下一题";

    const total = bucket.deckIds.length;
    prevBtn.disabled = total === 0 || bucket.currentIndex <= 0;
    nextBtn.disabled = total === 0 || bucket.currentIndex >= total - 1;
    sheetLabel.textContent = total > 0 ? `卡 ${bucket.currentIndex + 1}/${total}` : "答题卡";

    actionBtn.className = "thumb-btn thumb-action-main";
    actionBtn.disabled = total === 0;
    if (total === 0) {
      actionLabel.textContent = "全卷抽题";
      actionBtn.onclick = () => { buildDeck("all", true); render(); };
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
    if (isSubj) {
      actionBtn.classList.add("is-emerald");
      actionLabel.textContent = rec.submitted ? "↻ 重新评分" : "✦ 智能评分";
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
        rec.draft = [];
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

  /** iOS 扫码直连 & 离线单文件 & CSSYNC1/DSSYNC2 进度互传弹窗 */
  function initIosCenterModal() {
    const modal = document.getElementById("ios-modal-backdrop");
    const openBtn = document.getElementById("btn-open-ios-modal");
    const closeBtn = document.getElementById("btn-close-ios-modal");
    const qrBox = document.getElementById("ios-qr-svg-box");
    const urlInput = document.getElementById("ios-qr-url-input");
    const urlPills = document.getElementById("ios-url-pills");
    const copyUrlBtn = document.getElementById("btn-copy-ios-url");
    const hintLine = document.getElementById("ios-server-status-hint");
    if (!modal || !openBtn) return;

    const PERMANENT_CLOUD_URL = "https://pengxingrui4-lab.github.io/linux-exam-review/";

    function updateQr(url) {
      if (!url) return;
      if (urlInput) urlInput.value = url;
      if (qrBox && window.QRCodeSVG && typeof window.QRCodeSVG.toSvg === "function") {
        try {
          qrBox.innerHTML = window.QRCodeSVG.toSvg(url, { margin: 3 });
        } catch (_) {
          qrBox.innerHTML = `<div style="color:#0f172a;font-size:12px;text-align:center;padding:12px;">请直接复制下方网址</div>`;
        }
      }
      if (urlPills) {
        urlPills.querySelectorAll("[data-qr-url]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-qr-url") === url);
        });
      }
    }

    function switchTab(tabName) {
      modal.querySelectorAll("[data-ios-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-ios-tab") === tabName);
      });
      ["connect", "sync", "portable"].forEach((pane) => {
        const el = document.getElementById(`ios-pane-${pane}`);
        if (el) el.style.display = pane === tabName ? "" : "none";
      });
    }

    async function openModal(defaultTab) {
      modal.style.display = "flex";
      switchTab(defaultTab || "connect");

      const curHref = window.location.href;
      const isPublicWeb = /^https?:\/\//i.test(curHref) && !/localhost|127\.0\.0\.1/i.test(curHref);
      const primaryCloudUrl = isPublicWeb ? curHref.split("#")[0] : PERMANENT_CLOUD_URL;

      const channels = [{ label: "☁️ 永久云端网安1天通关版（关机可用）", url: primaryCloudUrl }];
      if (/^https?:\/\/(localhost|127\.0\.0\.1)/i.test(curHref)) {
        try {
          const resp = await fetch("./api/server-info", { cache: "no-store" });
          if (resp.ok) {
            const info = await resp.json();
            if (info.publicHttpsUrl) {
              channels.push({ label: "🌐 临时隧道", url: info.publicHttpsUrl });
            }
            const urls = Array.isArray(info.lanUrls) ? info.lanUrls : (Array.isArray(info.urls) ? info.urls : []);
            urls.forEach((u, i) => channels.push({ label: i === 0 ? "📶 同 Wi-Fi 局域网" : `局域网 #${i + 1}`, url: u }));
          }
        } catch (_) {}
      }

      if (hintLine) {
        hintLine.innerHTML = "✓ <strong>7×24 永久云端版已就绪</strong>：iPhone 相机扫码直进《密码学与网络安全》1天大题极限消化手机版，点「分享 → 添加到主屏幕」即可离线刷题背大题！";
      }
      if (urlPills) {
        urlPills.innerHTML = channels
          .map((ch) => `<button type="button" class="qr-pill-btn" data-qr-url="${escapeHtml(ch.url)}">${ch.label}</button>`)
          .join("");
        urlPills.querySelectorAll("[data-qr-url]").forEach((p) => {
          p.onclick = () => updateQr(p.getAttribute("data-qr-url"));
        });
      }
      updateQr(channels[0].url);
    }

    openBtn.onclick = () => openModal("connect");
    if (closeBtn) closeBtn.onclick = () => { modal.style.display = "none"; };
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
    modal.querySelectorAll("[data-ios-tab]").forEach((btn) => {
      btn.onclick = () => switchTab(btn.getAttribute("data-ios-tab"));
    });

    if (urlInput) {
      urlInput.oninput = () => updateQr(urlInput.value.trim());
    }
    if (copyUrlBtn && urlInput) {
      copyUrlBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(urlInput.value.trim());
          showToast("✓ 手机访问链接已复制");
        } catch (_) {
          urlInput.select();
          showToast("请长按输入框复制链接");
        }
      };
    }

    const exportBtn = document.getElementById("btn-export-sync");
    const importBtn = document.getElementById("btn-import-sync");
    const syncArea = document.getElementById("ios-sync-textarea");
    const syncFb = document.getElementById("ios-sync-feedback");

    if (exportBtn && syncArea) {
      exportBtn.onclick = async () => {
        const b = getBucket();
        const payload = {
          v: 3,
          t: state.theme,
          av: state.activeView,
          ct: state.tutorials.crypto.mastered,
          cs: state.shortSlash.statusByQid,
          c: b ? {
            w: Object.keys(b.wrongBook).map(Number),
            s: Object.keys(b.starred).map(Number),
            r: b.records
          } : {}
        };
        const code = "CSSYNC1:" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
        syncArea.value = code;
        try {
          await navigator.clipboard.writeText(code);
          if (syncFb) syncFb.textContent = "✓ 网安专场（43大题斩题 + 123题刷题错题本）同步码已生成并复制到剪贴板！";
        } catch (_) {
          syncArea.select();
          if (syncFb) syncFb.textContent = "✓ 进度同步码已生成，请全选复制下方文本框。";
        }
      };
    }

    if (importBtn && syncArea) {
      importBtn.onclick = () => {
        const raw = syncArea.value.trim();
        const isV3 = raw.startsWith("CSSYNC1:");
        const isV2 = raw.startsWith("DSSYNC2:");
        if (!isV3 && !isV2) {
          if (syncFb) syncFb.textContent = "✕ 格式有误：请粘贴以 CSSYNC1: 或旧版 DSSYNC2: 开头的进度同步码。";
          return;
        }
        try {
          const jsonStr = decodeURIComponent(escape(atob(raw.slice(8))));
          const data = JSON.parse(jsonStr);
          if (data.t === "light" || data.t === "dark") state.theme = data.t;
          if (VALID_VIEWS.has(data.av)) state.activeView = data.av;
          if (data.ct && typeof data.ct === "object") Object.assign(state.tutorials.crypto.mastered, data.ct);
          if (data.cs && typeof data.cs === "object") Object.assign(state.shortSlash.statusByQid, data.cs);
          const incoming = isV3 ? data.c : (data.d && data.d.crypto);
          const b = getBucket();
          const subj = getActiveSubject();
          if (incoming && b && subj) {
            if (Array.isArray(incoming.w)) incoming.w.forEach((id) => { b.wrongBook[id] = true; });
            if (Array.isArray(incoming.s)) incoming.s.forEach((id) => { b.starred[id] = true; });
            if (incoming.r && typeof incoming.r === "object") Object.assign(b.records, incoming.r);
            reconcileBucketRecords(subj, b);
          }
          saveState();
          render();
          if (syncFb) syncFb.textContent = "✓ 密码与网安大题斩题进度、作答得分、错题本与收藏已同步到本机！";
          showToast("✓ 网安进度同步成功");
        } catch (_) {
          if (syncFb) syncFb.textContent = "✕ 同步码解析失败，请检查是否复制完整。";
        }
      };
    }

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
          } catch (_) {};
        };
      }
    }
  }

  /** 绑定全局操作、拇指栏翻页、左右滑动与键盘快捷键 */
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
          reshuffleSubjectOptions();
          buildDeck("all", true);
          startExamTimer();
        } else {
          stopExamTimer();
          bucket.examSubmitted = false;
        }
        render();
      };
    });

    const stepPrevViewItem = () => {
      document.body.classList.remove("header-compact");
      if (isSprintHubView()) {
        launchClosedBookSpotCheck5();
        return;
      }
      if (isTutorialView()) {
        const list = getFilteredTutorialStages();
        const st = getCurrentTutorialStage();
        const pos = st ? list.findIndex((s) => s.stageNo === st.stageNo) : -1;
        if (pos > 0) {
          state.tutorial.stageNo = list[pos - 1].stageNo;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }
      if (isShortSlashView()) {
        const list = getFilteredShortSlashCards();
        const card = getCurrentShortSlashCard();
        const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
        if (pos > 0) {
          state.shortSlash.cardNo = list[pos - 1].cardNo;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }
      const b = getBucket();
      if (b.currentIndex > 0) {
        b.currentIndex -= 1;
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    const stepNextViewItem = () => {
      document.body.classList.remove("header-compact");
      if (isSprintHubView()) {
        state.sprintHub.subTab = state.sprintHub.subTab === "onepager" ? "roadmap" : "onepager";
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      if (isTutorialView()) {
        const list = getFilteredTutorialStages();
        const st = getCurrentTutorialStage();
        const pos = st ? list.findIndex((s) => s.stageNo === st.stageNo) : -1;
        if (pos !== -1 && pos < list.length - 1) {
          state.tutorial.stageNo = list[pos + 1].stageNo;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }
      if (isShortSlashView()) {
        const list = getFilteredShortSlashCards();
        const card = getCurrentShortSlashCard();
        const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
        if (pos !== -1 && pos < list.length - 1) {
          state.shortSlash.cardNo = list[pos + 1].cardNo;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }
      const b = getBucket();
      if (b.currentIndex < b.deckIds.length - 1) {
        b.currentIndex += 1;
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    const mPrev = document.getElementById("m-btn-prev");
    const mNext = document.getElementById("m-btn-next");
    const mSheet = document.getElementById("m-btn-sheet");
    const closeSheetBtn = document.getElementById("btn-close-sheet");
    const sheetBackdrop = document.getElementById("sheet-backdrop");

    if (mPrev) mPrev.onclick = stepPrevViewItem;
    if (mNext) mNext.onclick = stepNextViewItem;
    if (mSheet) mSheet.onclick = () => setSheetOpen(!state.sheetOpen);
    if (closeSheetBtn) closeSheetBtn.onclick = () => setSheetOpen(false);
    if (sheetBackdrop) sheetBackdrop.onclick = () => setSheetOpen(false);

    // 灯箱事件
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

    // 移动端下滑紧凑收起顶栏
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

    // 移动端左右滑动切题/切卡
    const cardSlot = document.getElementById("question-card-slot");
    if (cardSlot) {
      let touchX = 0;
      let touchY = 0;
      let validSwipe = false;
      cardSlot.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1 || isSprintHubView()) { validSwipe = false; return; }
        const t = e.target;
        if (t && t.closest("input, textarea, pre, code, table, details, button, .q-table-scroll, .ios-symbol-bar, .sample-btns, .tut-word-pool, .tut-quiz-template")) {
          validSwipe = false;
          return;
        }
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
        validSwipe = true;
      }, { passive: true });

      cardSlot.addEventListener("touchend", (e) => {
        if (!validSwipe || !e.changedTouches.length || isSprintHubView()) return;
        const dx = e.changedTouches[0].clientX - touchX;
        const dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.8) {
          if (dx < 0) stepNextViewItem();
          else stepPrevViewItem();
        }
      }, { passive: true });
    }

    initIosCenterModal();

    // 抽屉底部 5 枚快捷按钮（自适应四大视图）
    document.getElementById("qa-random20").onclick = () => {
      setSheetOpen(false);
      if (isTutorialView()) {
        state.activeView = "short_slash";
        saveState();
        render();
        return;
      }
      if (isShortSlashView()) {
        state.shortSlash.statusFilter = "fuzzy";
        render();
        return;
      }
      launchClosedBookSpotCheck5();
    };

    document.getElementById("qa-wrong").onclick = () => {
      setSheetOpen(false);
      if (isSprintHubView()) {
        state.activeView = "crypto_tutorial";
        saveState();
        render();
        return;
      }
      if (isTutorialView()) {
        state.tutorial.filter = "code";
        const firstCode = CRYPTO_PACK.stages.find((s) => s.kind === "code");
        state.tutorial.stageNo = firstCode ? firstCode.stageNo : 1;
        render();
        return;
      }
      if (isShortSlashView()) {
        state.shortSlash.statusFilter = "todo";
        render();
        return;
      }
      if (state.mode === "exam") { stopExamTimer(); state.mode = "practice"; }
      buildDeck("wrong", true);
      render();
    };

    document.getElementById("qa-short").onclick = () => {
      setSheetOpen(false);
      if (isSprintHubView()) {
        state.activeView = "short_slash";
        saveState();
        render();
        return;
      }
      if (isTutorialView()) {
        state.tutorial.filter = "short";
        const firstShort = CRYPTO_PACK.stages.find((s) => s.kind === "short");
        state.tutorial.stageNo = firstShort ? firstShort.stageNo : 1;
        render();
        return;
      }
      if (isShortSlashView()) {
        state.activeView = "crypto_tutorial";
        saveState();
        render();
        return;
      }
      if (state.mode === "exam") { stopExamTimer(); state.mode = "practice"; }
      buildDeck("subjective", true);
      render();
    };

    document.getElementById("qa-reshuffle").onclick = () => {
      setSheetOpen(false);
      if (isSprintHubView()) {
        state.sprintHub.subTab = "onepager";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (isTutorialView()) {
        state.tutorial.inputMode = state.tutorial.inputMode === "tap" ? "type" : "tap";
        saveState();
        render();
        showToast(state.tutorial.inputMode === "tap" ? "已切为：点词填空模式" : "已切为：手打拼写模式");
        return;
      }
      if (isShortSlashView()) {
        state.shortSlash.maskKw = !state.shortSlash.maskKw;
        state.shortSlash.revealedKw = {};
        saveState();
        render();
        return;
      }
      const b = getBucket();
      b.deckIds = window.ReviewGrader.shuffleArray(b.deckIds);
      reshuffleSubjectOptions();
      b.currentIndex = 0;
      render();
    };

    document.getElementById("qa-reset-records").onclick = () => {
      setSheetOpen(false);
      if (isSprintHubView()) {
        state.tutorials.crypto.mastered = {};
        state.tutorials.crypto.quizState = {};
        state.shortSlash.statusByQid = {};
        state.shortSlash.quizState = {};
        const b = getBucket();
        if (b) {
          Object.keys(b.records).forEach((qid) => {
            if (Number(qid) >= 81) delete b.records[qid];
          });
        }
        saveState();
        render();
        showToast("已重置 43 道大题消化标记，可开启新一轮冲刺！");
        return;
      }
      if (isTutorialView()) {
        state.tutorial.mastered = {};
        state.tutorial.quizState = {};
        state.tutorial.stageNo = 1;
        state.tutorial.filter = "all";
        saveState();
        render();
        showToast("已重置 18 关计算论述掌握记录");
        return;
      }
      if (isShortSlashView()) {
        state.shortSlash.statusByQid = {};
        state.shortSlash.quizState = {};
        state.shortSlash.cardNo = 1;
        state.shortSlash.statusFilter = "all";
        saveState();
        render();
        showToast("已重置 25 道简答斩题状态");
        return;
      }
      const b = getBucket();
      b.records = {};
      if (state.mode === "exam") {
        b.examSubmitted = false;
        startExamTimer();
      }
      reshuffleSubjectOptions();
      b.deckIds = window.ReviewGrader.shuffleArray(b.deckIds);
      b.currentIndex = 0;
      saveState();
      render();
      showToast("已清空网安题库当前作答记录");
    };

    // PC 键盘快捷键
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (isSprintHubView()) return;
      if (isTutorialView() || isShortSlashView()) {
        if (e.key === "ArrowLeft") stepPrevViewItem();
        else if (e.key === "ArrowRight") stepNextViewItem();
        return;
      }
      const b = getBucket();
      if (!b || !b.deckIds.length) return;
      if (e.key === "ArrowLeft") stepPrevViewItem();
      else if (e.key === "ArrowRight") stepNextViewItem();
      else if (/^[1-6a-fA-F]$/.test(e.key)) {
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
        stepNextViewItem();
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
