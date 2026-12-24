/**
 * 习概考点通关台 - 《习近平新时代中国特色社会主义思想概论》全库 648 题 1 天速通主控逻辑
 * 4 大视图（移动端 2×2 / 桌面端 1×4）全链路零延迟双向耦合：
 *   1. sprint_hub       : 🗓️ 速通总控（作战盘 + 5阶段速通路线 + 单选8包闯关 + 考前15分钟救命一页纸）
 *   2. objective_kill   : ⚡ 客观秒杀（37必错判断陷阱词纠错 + 106多选三层排雷：6两选/54排1雷/46全选）
 *   3. subjective_slash : ✍️ 主观大题（25简答 + 9材料 + 15分网络工程论述 · 口诀/翻牌/极简版/10秒点词秒测）
 *   4. xjp_bank         : 🎯 全库刷题（648题随机选项实战 + 背题透视速览 + 100分仿真模考 + 智能主观判分）
 */
(function () {
  "use strict";

  const STORAGE_KEY = "xjp_exam_sprint_state_v1";
  const SYNC_PREFIX = "XJSYNC1:";
  const SUBJECTS = Array.isArray(window.SUBJECT_BANKS) ? window.SUBJECT_BANKS : [];
  const SUBJECT = SUBJECTS[0] || window.SUBJECT_XJP || { id: "xjp", name: "习近平新时代中国特色社会主义思想概论", shortName: "习概", types: [], questions: [] };
  const SPRINT_RAW = window.XJP_SPRINT_DATA || {
    falseJudgeCards: [],
    multiRuleCards: [],
    subjectiveCards: [],
    sprintPhases: [],
    rescueOnePager: [],
    singlePacks: []
  };

  const CHOICE_TYPES = new Set(["single", "multiple", "judge"]);
  const SUBJECTIVE_TYPES = new Set(["short", "material", "essay"]);
  const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];
  const TYPE_TITLE_MAP = {
    single: "单选题",
    multiple: "多选题",
    judge: "判断题",
    short: "简答题",
    material: "材料分析题",
    essay: "压轴论述题"
  };

  const Q_MAP = new Map((SUBJECT.questions || []).map((q) => [Number(q.id), q]));
  const FALSE_CARDS = SPRINT_RAW.falseJudgeCards || [];
  const FALSE_BY_NO = new Map(FALSE_CARDS.map((c) => [Number(c.cardNo), c]));
  const FALSE_BY_QID = new Map(FALSE_CARDS.map((c) => [Number(c.questionId), c]));

  const MULTI_CARDS = SPRINT_RAW.multiRuleCards || [];
  const MULTI_BY_NO = new Map(MULTI_CARDS.map((c) => [Number(c.cardNo), c]));
  const MULTI_BY_QID = new Map(MULTI_CARDS.map((c) => [Number(c.questionId), c]));

  const SUBJ_CARDS = SPRINT_RAW.subjectiveCards || [];
  const SUBJ_BY_NO = new Map(SUBJ_CARDS.map((c) => [Number(c.cardNo), c]));
  const SUBJ_BY_QID = new Map(SUBJ_CARDS.map((c) => [Number(c.questionId), c]));

  const SINGLE_PACKS = SPRINT_RAW.singlePacks || [];
  const SPRINT_PHASES = SPRINT_RAW.sprintPhases || [];
  const ONE_PAGER_GROUPS = SPRINT_RAW.rescueOnePager || [];

  const round1 = (n) => (window.ReviewGrader ? window.ReviewGrader.round1(n) : Math.round(Number(n || 0) * 10) / 10);

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function makeDefaultBankState() {
    const allIds = (SUBJECT.questions || []).map((q) => q.id);
    return {
      scope: "all",
      packNo: 0,
      deckIds: allIds.slice(),
      currentIndex: 0,
      records: {},
      everMastered: {},
      wrongBook: {},
      starred: {},
      optionOrders: {},
      examSubmitted: false,
      examElapsedSec: 0
    };
  }

  function makeDefaultState() {
    return {
      activeView: "sprint_hub", // sprint_hub | objective_kill | subjective_slash | xjp_bank
      theme: "dark",
      mode: "practice", // practice | study | exam
      hub: {
        subView: "roadmap", // roadmap | onepager
        onePagerGroup: "all",
        onePagerMasked: false,
        onePagerRevealed: {}
      },
      objKill: {
        subTab: "false_judge", // false_judge | multi_rule
        falseCardNo: 1,
        falseFilter: "all", // all | todo | fuzzy | slashed
        falseMaskTrap: true, // 默认闭卷快斩自测
        falseRevealed: {},
        falseStatusByQid: {}, // slashed | fuzzy
        falseTrial: {}, // runtime only: { [qid]: 'T' | 'F' }
        multiCardNo: 1,
        multiStatusFilter: "all", // all | todo | fuzzy | slashed
        multiGroupFilter: "all", // all | two | drop1 | all4
        multiMaskRule: true, // 默认闭卷排雷快斩（54排雷支持一指点雷秒斩）
        multiRevealed: {},
        multiStatusByQid: {}, // slashed | fuzzy
        multiTrial: {}, // runtime only: { [qid]: { selected: [], checked: false, ok: false, minePicked: '' } }
        multiOptionOrders: {}, // runtime option shuffle per card
        autoJump: false
      },
      subjSlash: {
        cardNo: 1,
        statusFilter: "all", // all | todo | fuzzy | slashed
        typeFilter: "all", // all | short | material | essay
        maskKw: true,
        revealedKw: {},
        statusByQid: {}, // slashed | fuzzy
        quizState: {} // runtime only
      },
      sprintQueue: null, // { label, items: Array<{kind, cardNo, questionId}>, index }
      search: {
        open: false,
        query: "",
        typeFilter: "all" // all | false37 | multi106 | subj35 | single393
      },
      bank: makeDefaultBankState(),
      iosBannerDismissed: false,
      iosModalTab: "connect",
      selectedLanUrl: "",
      lanUrls: [],
      examTimerId: null,
      lastFocusedInput: null
    };
  }

  let state = makeDefaultState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      if (["sprint_hub", "objective_kill", "subjective_slash", "xjp_bank"].includes(saved.activeView)) {
        state.activeView = saved.activeView;
      }
      if (saved.theme === "light" || saved.theme === "dark") state.theme = saved.theme;
      if (["practice", "study", "exam"].includes(saved.mode)) state.mode = saved.mode;
      if (saved.iosBannerDismissed) state.iosBannerDismissed = true;
      if (saved.hub && typeof saved.hub === "object") {
        Object.assign(state.hub, {
          subView: saved.hub.subView === "onepager" ? "onepager" : "roadmap",
          onePagerGroup: saved.hub.onePagerGroup || "all",
          onePagerMasked: Boolean(saved.hub.onePagerMasked)
        });
      }
      if (saved.objKill && typeof saved.objKill === "object") {
        state.objKill.subTab = saved.objKill.subTab === "multi_rule" ? "multi_rule" : "false_judge";
        state.objKill.falseCardNo = Number(saved.objKill.falseCardNo) || 1;
        state.objKill.falseStatusByQid = saved.objKill.falseStatusByQid || {};
        state.objKill.multiCardNo = Number(saved.objKill.multiCardNo) || 1;
        state.objKill.multiStatusByQid = saved.objKill.multiStatusByQid || {};
        if (saved.objKill.falseMaskTrap !== undefined) state.objKill.falseMaskTrap = Boolean(saved.objKill.falseMaskTrap);
        if (saved.objKill.multiMaskRule !== undefined) state.objKill.multiMaskRule = Boolean(saved.objKill.multiMaskRule);
        if (saved.objKill.autoJump !== undefined) state.objKill.autoJump = Boolean(saved.objKill.autoJump);
      }
      if (saved.subjSlash && typeof saved.subjSlash === "object") {
        state.subjSlash.cardNo = Number(saved.subjSlash.cardNo) || 1;
        state.subjSlash.statusByQid = saved.subjSlash.statusByQid || {};
        state.subjSlash.maskKw = saved.subjSlash.maskKw !== undefined ? Boolean(saved.subjSlash.maskKw) : true;
      }
      if (saved.bank && typeof saved.bank === "object") {
        const b = saved.bank;
        state.bank.scope = b.scope || "all";
        state.bank.packNo = Number(b.packNo) || 0;
        if (Array.isArray(b.deckIds) && b.deckIds.length) {
          state.bank.deckIds = b.deckIds.filter((id) => Q_MAP.has(Number(id)));
        }
        state.bank.currentIndex = Math.min(Math.max(0, Number(b.currentIndex) || 0), Math.max(0, state.bank.deckIds.length - 1));
        state.bank.records = b.records || {};
        state.bank.everMastered = b.everMastered || {};
        state.bank.wrongBook = b.wrongBook || {};
        state.bank.starred = b.starred || {};
        state.bank.examSubmitted = Boolean(b.examSubmitted);
        state.bank.examElapsedSec = Number(b.examElapsedSec) || 0;
      }
    } catch (_) {
      // Ignore malformed storage
    }
  }

  function saveState() {
    try {
      const payload = {
        activeView: state.activeView,
        theme: state.theme,
        mode: state.mode,
        iosBannerDismissed: state.iosBannerDismissed,
        hub: {
          subView: state.hub.subView,
          onePagerGroup: state.hub.onePagerGroup,
          onePagerMasked: state.hub.onePagerMasked
        },
        objKill: {
          subTab: state.objKill.subTab,
          falseCardNo: state.objKill.falseCardNo,
          falseStatusByQid: state.objKill.falseStatusByQid,
          falseMaskTrap: state.objKill.falseMaskTrap,
          multiCardNo: state.objKill.multiCardNo,
          multiStatusByQid: state.objKill.multiStatusByQid,
          multiMaskRule: state.objKill.multiMaskRule,
          autoJump: state.objKill.autoJump
        },
        subjSlash: {
          cardNo: state.subjSlash.cardNo,
          statusByQid: state.subjSlash.statusByQid,
          maskKw: state.subjSlash.maskKw
        },
        bank: {
          scope: state.bank.scope,
          packNo: state.bank.packNo,
          deckIds: state.bank.deckIds,
          currentIndex: state.bank.currentIndex,
          records: state.bank.records,
          everMastered: state.bank.everMastered,
          wrongBook: state.bank.wrongBook,
          starred: state.bank.starred,
          examSubmitted: state.bank.examSubmitted,
          examElapsedSec: state.bank.examElapsedSec
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  /* ==================== Toast & 双向统一掌握状态判定 ==================== */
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
    showToast._tid = setTimeout(() => el.classList.remove("show"), 850);
  }

  function getFalseCardStatus(card) {
    if (!card) return "todo";
    const explicit = state.objKill.falseStatusByQid[card.questionId];
    if (explicit === "slashed" || explicit === "fuzzy") return explicit;
    const rec = state.bank.records[card.questionId];
    if (rec && rec.submitted && rec.isFull) return "slashed";
    return "todo";
  }

  function getMultiCardStatus(card) {
    if (!card) return "todo";
    const explicit = state.objKill.multiStatusByQid[card.questionId];
    if (explicit === "slashed" || explicit === "fuzzy") return explicit;
    const rec = state.bank.records[card.questionId];
    if (rec && rec.submitted && rec.isFull) return "slashed";
    return "todo";
  }

  function getSubjCardStatus(card) {
    if (!card) return "todo";
    const explicit = state.subjSlash.statusByQid[card.questionId];
    if (explicit === "slashed" || explicit === "fuzzy") return explicit;
    const rec = state.bank.records[card.questionId];
    if (rec && rec.submitted && rec.isFull) return "slashed";
    return "todo";
  }

  function isQuestionMastered(q) {
    if (!q) return false;
    if (state.bank.everMastered && state.bank.everMastered[q.id]) return true;
    const rec = state.bank.records[q.id];
    if (rec && rec.submitted && rec.isFull) return true;
    const fc = FALSE_BY_QID.get(q.id);
    if (fc && state.objKill.falseStatusByQid[q.id] === "slashed") return true;
    const mc = MULTI_BY_QID.get(q.id);
    if (mc && state.objKill.multiStatusByQid[q.id] === "slashed") return true;
    const sc = SUBJ_BY_QID.get(q.id);
    if (sc && state.subjSlash.statusByQid[q.id] === "slashed") return true;
    return false;
  }

  function computeMetrics() {
    let falseSlashed = 0;
    let falseFuzzy = 0;
    FALSE_CARDS.forEach((c) => {
      const st = getFalseCardStatus(c);
      if (st === "slashed") falseSlashed += 1;
      else if (st === "fuzzy") falseFuzzy += 1;
    });

    let multiSlashed = 0;
    let multiFuzzy = 0;
    const multiByGroup = { two: { done: 0, total: 0 }, drop1: { done: 0, total: 0 }, all4: { done: 0, total: 0 } };
    MULTI_CARDS.forEach((c) => {
      const g = multiByGroup[c.multiGroup];
      if (g) g.total += 1;
      const st = getMultiCardStatus(c);
      if (st === "slashed") {
        multiSlashed += 1;
        if (g) g.done += 1;
      } else if (st === "fuzzy") {
        multiFuzzy += 1;
      }
    });

    let subjSlashed = 0;
    let subjFuzzy = 0;
    const subjByType = { short: { done: 0, total: 0 }, material: { done: 0, total: 0 }, essay: { done: 0, total: 0 } };
    SUBJ_CARDS.forEach((c) => {
      const g = subjByType[c.subType];
      if (g) g.total += 1;
      const st = getSubjCardStatus(c);
      if (st === "slashed") {
        subjSlashed += 1;
        if (g) g.done += 1;
      } else if (st === "fuzzy") {
        subjFuzzy += 1;
      }
    });

    let totalMastered = 0;
    let objMastered = 0;
    let singleMastered = 0;
    let judgeMastered = 0;
    let bankSubmitted = 0;
    let bankCorrect = 0;
    let wrongCount = 0;
    const byType = {};
    (SUBJECT.types || []).forEach((t) => {
      byType[t.key] = { done: 0, total: 0 };
    });

    (SUBJECT.questions || []).forEach((q) => {
      if (byType[q.type]) byType[q.type].total += 1;
      const mastered = isQuestionMastered(q);
      if (mastered) {
        totalMastered += 1;
        if (byType[q.type]) byType[q.type].done += 1;
        if (CHOICE_TYPES.has(q.type)) objMastered += 1;
        if (q.type === "single") singleMastered += 1;
        if (q.type === "judge") judgeMastered += 1;
      }
      const r = state.bank.records[q.id];
      if (r && r.submitted) {
        bankSubmitted += 1;
        if (r.isFull) bankCorrect += 1;
      }
      if (state.bank.wrongBook[q.id]) wrongCount += 1;
    });

    const totalQuestions = (SUBJECT.questions || []).length;
    const objTotal = totalQuestions - SUBJ_CARDS.length;
    const killDone = falseSlashed + multiSlashed;
    const killTotal = FALSE_CARDS.length + MULTI_CARDS.length; // 143
    const totalAttempts = bankSubmitted + killDone + falseFuzzy + multiFuzzy;
    const totalHits = bankCorrect + killDone;
    const accuracyPct = totalAttempts > 0 ? Math.round((totalHits / totalAttempts) * 100) : null;
    const estScore = round1(
      (singleMastered / Math.max(1, byType.single ? byType.single.total : 393)) * 25 +
      (multiSlashed / Math.max(1, MULTI_CARDS.length)) * 20 +
      (Math.max(judgeMastered, falseSlashed === FALSE_CARDS.length ? 114 : falseSlashed * 2) / 114) * 10 +
      (subjByType.short.done / Math.max(1, subjByType.short.total)) * 20 +
      (subjByType.material.done / Math.max(1, subjByType.material.total)) * 10 +
      (subjByType.essay.done / Math.max(1, subjByType.essay.total)) * 15
    );

    const packProgress = SINGLE_PACKS.map((pk) => {
      const tot = pk.questionIds.length;
      const done = pk.questionIds.filter((id) => isQuestionMastered(Q_MAP.get(id))).length;
      const pct = Math.min(100, Math.round((done / Math.max(1, tot)) * 100));
      return {
        packNo: pk.packNo,
        label: pk.label,
        title: pk.title || pk.label,
        desc: pk.desc || "",
        done,
        total: tot,
        pct
      };
    });

    return {
      totalQuestions,
      totalMastered,
      totalTodo: Math.max(0, totalQuestions - totalMastered),
      objTotal,
      objMastered,
      singleMastered,
      singleTotal: byType.single ? byType.single.total : 393,
      judgeMastered,
      judgeTotal: byType.judge ? byType.judge.total : 114,
      falseSlashed,
      falseFuzzy,
      falseTodo: Math.max(0, FALSE_CARDS.length - falseSlashed - falseFuzzy),
      falseTotal: FALSE_CARDS.length,
      multiSlashed,
      multiFuzzy,
      multiTodo: Math.max(0, MULTI_CARDS.length - multiSlashed - multiFuzzy),
      multiTotal: MULTI_CARDS.length,
      multiByGroup,
      killDone,
      killTotal,
      subjSlashed,
      subjFuzzy,
      subjTodo: Math.max(0, SUBJ_CARDS.length - subjSlashed - subjFuzzy),
      subjTotal: SUBJ_CARDS.length,
      subjByType,
      bankSubmitted,
      bankCorrect,
      wrongCount,
      accuracyPct,
      estScore: Math.min(100, estScore),
      byType,
      packProgress
    };
  }

  function computeDeckStats() {
    const b = state.bank;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let answeredCount = 0;
    let earnedScore = 0;
    let maxDeckScore = 0;

    b.deckIds.forEach((id) => {
      const q = Q_MAP.get(id);
      if (!q) return;
      maxDeckScore += Number(q.score || 0);
      const rec = b.records[id];
      if (rec && rec.submitted) {
        answeredCount += 1;
        earnedScore += Number(rec.score || 0);
        if (rec.status === "correct") correctCount += 1;
        else if (rec.status === "partial") partialCount += 1;
        else wrongCount += 1;
      } else if (state.mode !== "exam" && isQuestionMastered(q)) {
        answeredCount += 1;
        correctCount += 1;
        earnedScore += Number(q.score || 0);
      }
    });

    return {
      deckTotal: b.deckIds.length,
      answeredCount,
      correctCount,
      partialCount,
      wrongCount,
      unansweredCount: Math.max(0, b.deckIds.length - answeredCount),
      earnedScore: round1(earnedScore),
      maxDeckScore: round1(maxDeckScore)
    };
  }

  /* ==================== 筛选列表与题库组卷 ==================== */
  function getFilteredFalseCards() {
    const f = state.objKill.falseFilter;
    return FALSE_CARDS.filter((c) => {
      const st = getFalseCardStatus(c);
      if (f === "todo") return st !== "slashed";
      if (f === "fuzzy") return st === "fuzzy";
      if (f === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentFalseCard() {
    const list = getFilteredFalseCards();
    if (!list.length) return null;
    const hit = list.find((c) => c.cardNo === state.objKill.falseCardNo);
    if (hit) return hit;
    state.objKill.falseCardNo = list[0].cardNo;
    return list[0];
  }

  function getFilteredMultiCards() {
    const sf = state.objKill.multiStatusFilter;
    const gf = state.objKill.multiGroupFilter;
    return MULTI_CARDS.filter((c) => {
      if (gf !== "all" && c.multiGroup !== gf) return false;
      const st = getMultiCardStatus(c);
      if (sf === "todo") return st !== "slashed";
      if (sf === "fuzzy") return st === "fuzzy";
      if (sf === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentMultiCard() {
    const list = getFilteredMultiCards();
    if (!list.length) return null;
    const hit = list.find((c) => c.cardNo === state.objKill.multiCardNo);
    if (hit) return hit;
    state.objKill.multiCardNo = list[0].cardNo;
    return list[0];
  }

  function getFilteredSubjCards() {
    const sf = state.subjSlash.statusFilter;
    const tf = state.subjSlash.typeFilter;
    return SUBJ_CARDS.filter((c) => {
      if (tf !== "all" && c.subType !== tf) return false;
      const st = getSubjCardStatus(c);
      if (sf === "todo") return st !== "slashed";
      if (sf === "fuzzy") return st === "fuzzy";
      if (sf === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentSubjCard() {
    const list = getFilteredSubjCards();
    if (!list.length) return null;
    const hit = list.find((c) => c.cardNo === state.subjSlash.cardNo);
    if (hit) return hit;
    state.subjSlash.cardNo = list[0].cardNo;
    return list[0];
  }

  function getRecord(q) {
    if (!state.bank.records[q.id]) {
      state.bank.records[q.id] = {
        draft: CHOICE_TYPES.has(q.type) ? [] : "",
        submitted: false,
        score: 0,
        maxScore: q.score,
        status: "unanswered",
        isFull: false,
        similarityPct: 0,
        keypointResults: [],
        matchedTokens: []
      };
    }
    return state.bank.records[q.id];
  }

  function buildDeck(scope, shuffleQuestions, customIds) {
    const b = state.bank;
    const qs = SUBJECT.questions || [];
    b.scope = scope;
    b.packNo = 0;

    let pool = [];
    if (Array.isArray(customIds) && customIds.length) {
      pool = customIds.slice();
    } else if (scope === "all") {
      pool = qs.map((q) => q.id);
    } else if (scope === "random20") {
      pool = window.ReviewGrader.shuffleArray(qs.map((q) => q.id)).slice(0, 20);
    } else if (scope === "spot5") {
      const subjIds = qs.filter((q) => SUBJECTIVE_TYPES.has(q.type)).map((q) => q.id);
      pool = window.ReviewGrader.shuffleArray(subjIds).slice(0, 5);
    } else if (scope === "wrong") {
      pool = qs.filter((q) => b.wrongBook[q.id]).map((q) => q.id);
    } else if (scope === "starred") {
      pool = qs.filter((q) => b.starred[q.id]).map((q) => q.id);
    } else {
      pool = qs.filter((q) => q.type === scope).map((q) => q.id);
    }

    b.deckIds = shuffleQuestions ? window.ReviewGrader.shuffleArray(pool) : pool;
    b.currentIndex = 0;
    b.deckIds.forEach((id) => {
      const q = Q_MAP.get(id);
      if (q) b.optionOrders[id] = window.ReviewGrader.generateOptionOrder(q);
    });
    return b.deckIds.length > 0;
  }

  function startSimulationExam100() {
    // 期末仿真 100 分标准配比：单选 25×1 + 多选 10×2 + 判断 10×1 + 简答 4×5 + 材料 1×10 + 论述 1×15 = 100 分！
    const qs = SUBJECT.questions || [];
    const pick = (type, n) => window.ReviewGrader.shuffleArray(qs.filter((q) => q.type === type).map((q) => q.id)).slice(0, n);
    const examIds = []
      .concat(pick("single", 25))
      .concat(pick("multiple", 10))
      .concat(pick("judge", 10))
      .concat(pick("short", 4))
      .concat(pick("material", 1))
      .concat(pick("essay", 1));

    stopExamTimer();
    state.activeView = "xjp_bank";
    state.mode = "exam";
    state.bank.examSubmitted = false;
    state.bank.examElapsedSec = 0;
    examIds.forEach((id) => {
      delete state.bank.records[id];
    });
    buildDeck("exam100", false, examIds);
    startExamTimer();
    saveState();
    closeSheet();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startExamTimer() {
    stopExamTimer();
    if (state.mode !== "exam" || state.bank.examSubmitted) return;
    state.examTimerId = setInterval(() => {
      state.bank.examElapsedSec += 1;
      const txt = formatSec(state.bank.examElapsedSec);
      const el = document.getElementById("exam-timer-val");
      if (el) el.textContent = txt;
      const cel = document.getElementById("card-exam-timer-val");
      if (cel) cel.textContent = txt;
    }, 1000);
  }

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function formatSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function evaluateQuestion(q) {
    const rec = getRecord(q);
    let res;
    if (CHOICE_TYPES.has(q.type)) {
      res = window.ReviewGrader.gradeChoiceQuestion(q, rec.draft);
    } else {
      res = window.ReviewGrader.gradeShortAnswer(q, rec.draft);
    }
    rec.submitted = true;
    rec.score = res.score;
    rec.maxScore = res.maxScore;
    rec.status = res.status;
    rec.isFull = res.isFull;
    rec.similarityPct = res.similarityPct || (res.isFull ? 100 : 0);
    rec.keypointResults = res.keypointResults || [];
    rec.matchedTokens = res.matchedTokens || [];

    if (res.isFull) {
      if (!state.bank.everMastered) state.bank.everMastered = {};
      state.bank.everMastered[q.id] = true;
      delete state.bank.wrongBook[q.id];
      // 双向联动同步专场斩题状态
      if (FALSE_BY_QID.has(q.id)) state.objKill.falseStatusByQid[q.id] = "slashed";
      if (MULTI_BY_QID.has(q.id)) state.objKill.multiStatusByQid[q.id] = "slashed";
      if (SUBJ_BY_QID.has(q.id)) state.subjSlash.statusByQid[q.id] = "slashed";
    } else {
      state.bank.wrongBook[q.id] = true;
    }
    saveState();
    return rec;
  }

  function jumpToBankQuestion(qid, prefillText) {
    const q = Q_MAP.get(Number(qid));
    if (!q) return;
    stopExamTimer();
    state.activeView = "xjp_bank";
    state.mode = "practice";
    const idx = state.bank.deckIds.indexOf(q.id);
    if (idx === -1) {
      buildDeck("all", false);
      state.bank.currentIndex = Math.max(0, state.bank.deckIds.indexOf(q.id));
    } else {
      state.bank.currentIndex = idx;
    }
    if (typeof prefillText === "string") {
      const rec = getRecord(q);
      rec.draft = prefillText;
      if (prefillText.trim()) {
        evaluateQuestion(q);
      } else {
        rec.submitted = false;
        rec.status = "unanswered";
      }
    }
    closeSheet();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function launchSmartContinue(metrics) {
    hideToast();
    if (metrics.falseTodo > 0) {
      state.activeView = "objective_kill";
      state.objKill.subTab = "false_judge";
      state.objKill.falseFilter = "todo";
      const list = getFilteredFalseCards();
      if (list.length) state.objKill.falseCardNo = list[0].cardNo;
    } else if (metrics.multiTodo > 0) {
      state.activeView = "objective_kill";
      state.objKill.subTab = "multi_rule";
      state.objKill.multiStatusFilter = "todo";
      state.objKill.multiGroupFilter = "all";
      const list = getFilteredMultiCards();
      if (list.length) state.objKill.multiCardNo = list[0].cardNo;
    } else if (metrics.subjTodo > 0) {
      state.activeView = "subjective_slash";
      state.subjSlash.statusFilter = "todo";
      state.subjSlash.typeFilter = "all";
      const list = getFilteredSubjCards();
      if (list.length) state.subjSlash.cardNo = list[0].cardNo;
    } else {
      state.activeView = "xjp_bank";
      state.mode = "practice";
      const unSingle = (SUBJECT.questions || []).filter((q) => q.type === "single" && !isQuestionMastered(q)).map((q) => q.id);
      if (unSingle.length) {
        buildDeck("single", false, unSingle);
      } else if (metrics.wrongCount > 0) {
        buildDeck("wrong", true);
      } else {
        buildDeck("all", true);
      }
    }
    closeSheet();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openSinglePack(packNo) {
    const pk = SINGLE_PACKS.find((p) => p.packNo === Number(packNo));
    if (!pk) return;
    stopExamTimer();
    state.sprintQueue = null;
    state.activeView = "xjp_bank";
    state.mode = "practice";
    buildDeck("single", false, pk.questionIds);
    state.bank.packNo = pk.packNo;
    const firstTodoIdx = pk.questionIds.findIndex((id) => !isQuestionMastered(Q_MAP.get(id)));
    state.bank.currentIndex = firstTodoIdx >= 0 ? firstTodoIdx : 0;
    closeSheet();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ==================== 阶段连刷队列、同源一鱼多吃与闭卷抽查 5 大题 (对标 1ff8dce 经典) ==================== */
  function isQueueItemDone(it) {
    if (!it) return false;
    if (it.kind === "false_judge") {
      const c = FALSE_BY_NO.get(Number(it.cardNo)) || FALSE_BY_QID.get(Number(it.questionId));
      return getFalseCardStatus(c) === "slashed";
    }
    if (it.kind === "multi_rule") {
      const c = MULTI_BY_NO.get(Number(it.cardNo)) || MULTI_BY_QID.get(Number(it.questionId));
      return getMultiCardStatus(c) === "slashed";
    }
    if (it.kind === "subjective") {
      const c = SUBJ_BY_NO.get(Number(it.cardNo)) || SUBJ_BY_QID.get(Number(it.questionId));
      return getSubjCardStatus(c) === "slashed";
    }
    return isQuestionMastered(Q_MAP.get(Number(it.questionId)));
  }

  function jumpToAnyItem(kind, refNo, questionId) {
    stopExamTimer();
    closeSheet();
    closeSearchModal();
    if (kind === "false_judge") {
      const c = refNo ? FALSE_BY_NO.get(Number(refNo)) : FALSE_BY_QID.get(Number(questionId));
      if (!c) return;
      state.activeView = "objective_kill";
      state.objKill.subTab = "false_judge";
      state.objKill.falseFilter = "all";
      state.objKill.falseCardNo = c.cardNo;
    } else if (kind === "multi_rule") {
      const c = refNo ? MULTI_BY_NO.get(Number(refNo)) : MULTI_BY_QID.get(Number(questionId));
      if (!c) return;
      state.activeView = "objective_kill";
      state.objKill.subTab = "multi_rule";
      state.objKill.multiStatusFilter = "all";
      state.objKill.multiGroupFilter = "all";
      state.objKill.multiCardNo = c.cardNo;
    } else if (kind === "subjective") {
      const c = refNo ? SUBJ_BY_NO.get(Number(refNo)) : SUBJ_BY_QID.get(Number(questionId));
      if (!c) return;
      state.activeView = "subjective_slash";
      state.subjSlash.statusFilter = "all";
      state.subjSlash.typeFilter = "all";
      state.subjSlash.cardNo = c.cardNo;
    } else {
      jumpToBankQuestion(Number(questionId || refNo));
      return;
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startSprintQueue(label, items) {
    if (!Array.isArray(items) || !items.length) return;
    let firstTodo = items.findIndex((it) => !isQueueItemDone(it));
    if (firstTodo < 0) firstTodo = 0;
    state.sprintQueue = { label, items: items.slice(), index: firstTodo };
    const cur = state.sprintQueue.items[firstTodo];
    jumpToAnyItem(cur.kind, cur.refNo || cur.cardNo, cur.questionId);
  }

  function startPhaseSprint(phaseNo) {
    const ph = SPRINT_PHASES.find((p) => p.phaseNo === Number(phaseNo));
    if (!ph) return;
    if (ph.metricType === "single") {
      const firstIncomplete = SINGLE_PACKS.find((pk) => pk.questionIds.some((id) => !isQuestionMastered(Q_MAP.get(id)))) || SINGLE_PACKS[0];
      if (firstIncomplete) openSinglePack(firstIncomplete.packNo);
      return;
    }
    if (Array.isArray(ph.items) && ph.items.length) {
      startSprintQueue(`${ph.badge.split("·")[0].trim()} 连刷`, ph.items);
      return;
    }
    state.activeView = ph.targetView;
    saveState();
    render();
  }

  function isCurrentMatchingQueue(kind, qid) {
    const sq = state.sprintQueue;
    if (!sq || !Array.isArray(sq.items) || !sq.items[sq.index]) return false;
    const cur = sq.items[sq.index];
    return Number(cur.questionId) === Number(qid) || (cur.kind === kind && Number(cur.cardNo || cur.refNo) === Number(qid));
  }

  function advanceSprintQueue(preferUnmastered) {
    const sq = state.sprintQueue;
    if (!sq || !Array.isArray(sq.items) || !sq.items.length) return false;
    let nextIdx = -1;
    if (preferUnmastered) {
      for (let step = 1; step <= sq.items.length; step++) {
        const cand = (sq.index + step) % sq.items.length;
        if (!isQueueItemDone(sq.items[cand])) {
          nextIdx = cand;
          break;
        }
      }
    } else if (sq.index + 1 < sq.items.length) {
      nextIdx = sq.index + 1;
    }
    if (nextIdx === -1) {
      const lbl = sq.label;
      state.sprintQueue = null;
      showToast(`🎉 ${lbl} 已全部连斩通关！`);
      render();
      return true;
    }
    sq.index = nextIdx;
    const target = sq.items[nextIdx];
    jumpToAnyItem(target.kind, target.refNo || target.cardNo, target.questionId);
    return true;
  }

  function renderSprintQueueBannerHtml(qid) {
    const sq = state.sprintQueue;
    if (!sq || !Array.isArray(sq.items) || !sq.items.length) return "";
    const matchIdx = sq.items.findIndex((it) => Number(it.questionId) === Number(qid));
    if (matchIdx < 0) return "";
    sq.index = matchIdx;
    const rem = sq.items.filter((it) => !isQueueItemDone(it)).length;
    return `
      <div class="sprint-queue-banner">
        <span class="sprint-queue-info">🔥 正在 ${escapeHtml(sq.label)} · 第 ${sq.index + 1}/${sq.items.length} 关（余 ${rem} 题待斩）</span>
        <div class="sprint-queue-actions">
          <button type="button" class="tut-mini-pill active" id="btn-sq-next-todo">跳下一未斩 →</button>
          <button type="button" class="tut-mini-pill" id="btn-sq-exit">退出队列 ✕</button>
        </div>
      </div>
    `;
  }

  function bindSprintQueueBannerEvents() {
    const nBtn = document.getElementById("btn-sq-next-todo");
    if (nBtn) nBtn.onclick = () => advanceSprintQueue(true);
    const xBtn = document.getElementById("btn-sq-exit");
    if (xBtn) {
      xBtn.onclick = () => {
        state.sprintQueue = null;
        render();
      };
    }
  }

  function launchClosedBookSpotCheck5() {
    stopExamTimer();
    state.sprintQueue = null;
    const subjs = (SUBJECT.questions || []).filter((q) => SUBJECTIVE_TYPES.has(q.type));
    const unmastered = subjs.filter((q) => !isQuestionMastered(q));
    const pool = unmastered.length >= 5 ? unmastered : subjs;
    const picked = window.ReviewGrader.shuffleArray(pool.map((q) => q.id)).slice(0, 5);
    picked.forEach((id) => {
      delete state.bank.records[id];
    });
    state.activeView = "xjp_bank";
    state.mode = "practice";
    buildDeck("spot5", false, picked);
    closeSheet();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getMultiShuffledOrder(card) {
    const qid = card.questionId;
    if (!state.objKill.multiOptionOrders[qid]) {
      const ids = (card.options || []).map((o) => o.id);
      state.objKill.multiOptionOrders[qid] = window.ReviewGrader.shuffleArray(ids.slice());
    }
    return state.objKill.multiOptionOrders[qid];
  }

  /* ==================== 富文本 / 挖空翻牌渲染辅助 ==================== */
  function renderTrapStemHtml(highlightStem, maskTrap, revealedKey) {
    const parts = String(highlightStem || "").split(/(\[\[[^\]]+\]\])/g);
    return parts
      .map((tk) => {
        const m = tk.match(/^\[\[([^\]]+)\]\]$/);
        if (!m) return escapeHtml(tk);
        if (maskTrap && !state.objKill.falseRevealed[revealedKey]) {
          return `<span class="trap-plain-text">${escapeHtml(m[1])}</span>`;
        }
        return `<span class="trap-wrong-mark">${escapeHtml(m[1])}</span>`;
      })
      .join("");
  }

  function renderClozeLineHtml(line, cardPrefix, lineIdx, maskOn, revealedMap) {
    let kwIdx = 0;
    return String(line || "")
      .split(/(\[\[[^\]]+\]\])/g)
      .map((seg) => {
        const m = seg.match(/^\[\[([^\]]+)\]\]$/);
        if (!m) return escapeHtml(seg);
        const key = `${cardPrefix}_${lineIdx}_${kwIdx++}`;
        const isMasked = maskOn && !revealedMap[key];
        if (isMasked) {
          return `<button type="button" class="tut-cloze-kw is-masked" data-subj-kw="${key}">🔒 点此翻词</button>`;
        }
        return `<button type="button" class="tut-cloze-kw is-revealed" data-subj-kw="${key}">${escapeHtml(m[1])}</button>`;
      })
      .join("");
  }

  function getSubjQuizState(card) {
    const qid = String(card.questionId);
    if (!state.subjSlash.quizState[qid]) {
      const qq = card.quickQuiz || { blanks: [], wordPool: [] };
      state.subjSlash.quizState[qid] = {
        values: (qq.blanks || []).map(() => ""),
        activeSlot: 0,
        wrongSlot: -1,
        wrongMsg: "",
        pool: window.ReviewGrader.shuffleArray((qq.wordPool || []).slice())
      };
    }
    return state.subjSlash.quizState[qid];
  }

  /* ==================== 顶栏、控制栏与主题同步 ==================== */
  function syncThemeAndAccent() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const accentMap = {
      sprint_hub: "crimson",
      objective_kill: "crimson",
      subjective_slash: "emerald",
      xjp_bank: "crimson"
    };
    document.documentElement.setAttribute("data-accent", accentMap[state.activeView] || "crimson");
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#fffdf8" : "#0d1219");
    const themeBtn = document.getElementById("btn-toggle-theme");
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === "dark"
        ? '<span class="label-desktop">☀ 宣纸亮色</span><span class="label-mobile" aria-label="切换亮色">☀</span>'
        : '<span class="label-desktop">🌙 深玄暗色</span><span class="label-mobile" aria-label="切换暗色">🌙</span>';
    }
  }

  function renderTopNav(metrics) {
    const box = document.getElementById("subject-switcher");
    if (!box) return;
    const isNarrow = window.innerWidth <= 768;
    const cur = state.activeView;
    const tabs = [
      {
        view: "sprint_hub",
        icon: "🗓️",
        label: isNarrow ? "速通总控" : "速通总控台",
        meta: `${metrics.totalMastered}/${metrics.totalQuestions}`,
        accentCls: "accent-crimson"
      },
      {
        view: "objective_kill",
        icon: "⚡",
        label: isNarrow ? "客观秒杀" : "必错判断·多选",
        meta: `${metrics.killDone}/${metrics.killTotal}`,
        accentCls: "accent-coral-kill"
      },
      {
        view: "subjective_slash",
        icon: "✍️",
        label: isNarrow ? "主观大题" : "35主观大题斩",
        meta: `${metrics.subjSlashed}/${metrics.subjTotal}`,
        accentCls: "accent-emerald-subj"
      },
      {
        view: "xjp_bank",
        icon: "🎯",
        label: isNarrow ? "全库刷题" : "全库648·模考",
        meta: `${metrics.totalMastered}/${metrics.totalQuestions}`,
        accentCls: "accent-violet"
      }
    ];

    box.innerHTML = tabs
      .map((t) => {
        const active = cur === t.view;
        return `
          <button type="button" role="tab" aria-selected="${active}" class="subj-tab-btn ${active ? `active ${t.accentCls}` : ""}" data-view-tab="${t.view}">
            <span class="subj-tab-main">${t.icon} ${t.label}</span>
            <span class="subj-tab-meta">${t.meta}</span>
          </button>
        `;
      })
      .join("");

    box.querySelectorAll("[data-view-tab]").forEach((btn) => {
      btn.onclick = () => {
        const next = btn.getAttribute("data-view-tab");
        if (!next || next === state.activeView) return;
        hideToast();
        if (next !== "xjp_bank") stopExamTimer();
        state.activeView = next;
        document.body.classList.remove("header-compact");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  function renderHeaderPills(metrics) {
    const modeTextEl = document.getElementById("pill-mode-text");
    const timerWrap = document.getElementById("pill-timer-wrap");
    const shuffleText = document.getElementById("pill-shuffle-text");
    const progressText = document.getElementById("pill-progress-text");
    const scoreText = document.getElementById("pill-score-text");
    const emblem = document.getElementById("brand-emblem");

    const emblemMap = { sprint_hub: "🏛️", objective_kill: "⚡", subjective_slash: "✍️", xjp_bank: "🎯" };
    if (emblem) emblem.textContent = emblemMap[state.activeView] || "🏛️";

    const modeMap = {
      sprint_hub: [state.hub.subView === "onepager" ? "考前15分钟救命一页纸" : "1天全题型速通总控", state.hub.subView === "onepager" ? "救命一页纸" : "速通总控"],
      objective_kill: [state.objKill.subTab === "false_judge" ? "37道必错判断陷阱专杀" : "106道多选三层排雷", state.objKill.subTab === "false_judge" ? "37必错" : "106多选"],
      subjective_slash: ["35道主观大题口诀闪电斩", "35大题斩"],
      xjp_bank: [state.mode === "exam" ? "仿真模考 (100分)" : state.mode === "study" ? "全库背题透视速览" : "全库648题随机实战", state.mode === "exam" ? "仿真模考" : "全库刷题"]
    };
    const [deskMode, mobMode] = modeMap[state.activeView] || ["习概速通", "速通"];
    if (modeTextEl) modeTextEl.innerHTML = `<span class="label-desktop">${deskMode}</span><span class="label-mobile">${mobMode}</span>`;

    if (timerWrap) {
      const showTimer = state.activeView === "xjp_bank" && state.mode === "exam" && !state.bank.examSubmitted;
      timerWrap.style.display = showTimer ? "inline-flex" : "none";
      const tv = document.getElementById("exam-timer-val");
      if (tv) tv.textContent = formatSec(state.bank.examElapsedSec);
    }

    if (shuffleText) {
      shuffleText.textContent = `客观 ${metrics.objMastered}/${metrics.objTotal} · 主观 ${metrics.subjSlashed}/${metrics.subjTotal}`;
    }
    if (progressText) {
      progressText.innerHTML = `<span class="label-desktop">总掌握 ${metrics.totalMastered} / ${metrics.totalQuestions} 题</span><span class="label-mobile">已斩 ${metrics.totalMastered}/${metrics.totalQuestions}</span>`;
    }
    if (scoreText) {
      const accStr = metrics.accuracyPct === null ? "--" : `${metrics.accuracyPct}%`;
      scoreText.innerHTML = `<span class="label-desktop">正确率 ${accStr} · 错题 ${metrics.wrongCount}</span><span class="label-mobile">错题 ${metrics.wrongCount}</span>`;
    }
  }

  function renderControlBar(metrics) {
    const wrap = document.getElementById("control-bar-wrap");
    const modeTabs = document.getElementById("practice-mode-tabs");
    const scopeBox = document.getElementById("scope-filters");
    if (!wrap || !modeTabs || !scopeBox) return;

    // 1. 速通总控：主页隐藏多余筛选栏保持首屏紧凑露出阶段1；救命一页纸显示 4 分类速查
    if (state.activeView === "sprint_hub") {
      if (state.hub.subView !== "onepager") {
        wrap.style.display = "none";
        return;
      }
      wrap.style.display = "";
      modeTabs.style.display = "none";
      scopeBox.className = "scope-filters cols-4";
      const pills = [
        { k: "all", txt: "全部速查" },
        { k: "false37", txt: "🔴 37必错" },
        { k: "multi_two_drop", txt: "🧩 多选排雷" },
        { k: "subj35", txt: "✍️ 35大题" }
      ];
      scopeBox.innerHTML = pills
        .map((p) => `<button type="button" class="tab-btn ${state.hub.onePagerGroup === p.k ? "active" : ""}" data-op-group="${p.k}">${p.txt}</button>`)
        .join("");
      scopeBox.querySelectorAll("[data-op-group]").forEach((btn) => {
        btn.onclick = () => {
          state.hub.onePagerGroup = btn.getAttribute("data-op-group");
          saveState();
          render();
        };
      });
      return;
    }

    wrap.style.display = "";

    // 2. 客观秒杀（37必错判断 / 106多选规律）
    if (state.activeView === "objective_kill") {
      modeTabs.style.display = "";
      modeTabs.className = "mode-tabs cols-2";
      modeTabs.innerHTML = `
        <button type="button" class="tab-btn ${state.objKill.subTab === "false_judge" ? "active" : ""}" data-kill-sub="false_judge">🔴 37必错判断 (${metrics.falseSlashed}/37)</button>
        <button type="button" class="tab-btn ${state.objKill.subTab === "multi_rule" ? "active" : ""}" data-kill-sub="multi_rule">🧩 106多选规律 (${metrics.multiSlashed}/106)</button>
      `;
      modeTabs.querySelectorAll("[data-kill-sub]").forEach((btn) => {
        btn.onclick = () => {
          state.objKill.subTab = btn.getAttribute("data-kill-sub");
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        };
      });

      if (state.objKill.subTab === "false_judge") {
        scopeBox.className = "scope-filters cols-4";
        const fpills = [
          { k: "all", t: `全部 ${metrics.falseTotal}` },
          { k: "todo", t: `○ 待背 ${metrics.falseTotal - metrics.falseSlashed}` },
          { k: "fuzzy", t: `⚠ 二刷 ${metrics.falseFuzzy}` },
          { k: "slashed", t: `✓ 已斩 ${metrics.falseSlashed}` }
        ];
        scopeBox.innerHTML = fpills
          .map((p) => `<button type="button" class="tab-btn ${state.objKill.falseFilter === p.k ? "active" : ""}" data-f-filter="${p.k}">${p.t}</button>`)
          .join("");
        scopeBox.querySelectorAll("[data-f-filter]").forEach((b) => {
          b.onclick = () => {
            state.objKill.falseFilter = b.getAttribute("data-f-filter");
            render();
          };
        });
      } else {
        scopeBox.className = "scope-filters cols-4";
        const g = metrics.multiByGroup;
        const grpFilter = state.objKill.multiGroupFilter;
        const grpCards = grpFilter === "all" ? MULTI_CARDS : MULTI_CARDS.filter((c) => c.multiGroup === grpFilter);
        let grpDone = 0, grpFuzzy = 0;
        grpCards.forEach((c) => {
          const st = getMultiCardStatus(c);
          if (st === "slashed") grpDone += 1;
          else if (st === "fuzzy") grpFuzzy += 1;
        });
        const grpTodo = Math.max(0, grpCards.length - grpDone);
        const mpills = [
          { kind: "group", k: "all", t: `全规律 ${metrics.multiTotal}` },
          { kind: "group", k: "two", t: `6两选(${g.two.done}/6)` },
          { kind: "group", k: "drop1", t: `54排雷(${g.drop1.done}/54)` },
          { kind: "group", k: "all4", t: `46全选(${g.all4.done}/46)` },
          { kind: "status", k: "all", t: `本组 ${grpCards.length}` },
          { kind: "status", k: "todo", t: `待斩 ${grpTodo}` },
          { kind: "status", k: "fuzzy", t: `二刷 ${grpFuzzy}` },
          { kind: "status", k: "slashed", t: `已斩 ${grpDone}` }
        ];
        scopeBox.innerHTML = mpills
          .map((p) => {
            const act = p.kind === "group" ? state.objKill.multiGroupFilter === p.k : state.objKill.multiStatusFilter === p.k;
            return `<button type="button" class="tab-btn ${act ? "active" : ""}" data-m-kind="${p.kind}" data-m-val="${p.k}">${p.t}</button>`;
          })
          .join("");
        scopeBox.querySelectorAll("[data-m-kind]").forEach((b) => {
          b.onclick = () => {
            if (b.getAttribute("data-m-kind") === "group") state.objKill.multiGroupFilter = b.getAttribute("data-m-val");
            else state.objKill.multiStatusFilter = b.getAttribute("data-m-val");
            render();
          };
        });
      }
      return;
    }

    // 3. 主观大题 35 闪电斩
    if (state.activeView === "subjective_slash") {
      modeTabs.style.display = "";
      modeTabs.className = "mode-tabs cols-4";
      const sp = [
        { k: "all", t: `全状态 ${metrics.subjTotal}` },
        { k: "todo", t: `待背 ${metrics.subjTotal - metrics.subjSlashed}` },
        { k: "fuzzy", t: `二刷 ${metrics.subjFuzzy}` },
        { k: "slashed", t: `已斩 ${metrics.subjSlashed}` }
      ];
      modeTabs.innerHTML = sp
        .map((p) => `<button type="button" class="tab-btn ${state.subjSlash.statusFilter === p.k ? "active" : ""}" data-ss-sf="${p.k}">${p.t}</button>`)
        .join("");
      modeTabs.querySelectorAll("[data-ss-sf]").forEach((b) => {
        b.onclick = () => {
          state.subjSlash.statusFilter = b.getAttribute("data-ss-sf");
          render();
        };
      });

      scopeBox.className = "scope-filters cols-4";
      const st = metrics.subjByType;
      const tp = [
        { k: "all", t: `全题型 35` },
        { k: "short", t: `简答 ${st.short.done}/25` },
        { k: "material", t: `材料 ${st.material.done}/9` },
        { k: "essay", t: `论述 ${st.essay.done}/1` }
      ];
      scopeBox.innerHTML = tp
        .map((p) => `<button type="button" class="tab-btn ${state.subjSlash.typeFilter === p.k ? "active" : ""}" data-ss-tf="${p.k}">${p.t}</button>`)
        .join("");
      scopeBox.querySelectorAll("[data-ss-tf]").forEach((b) => {
        b.onclick = () => {
          state.subjSlash.typeFilter = b.getAttribute("data-ss-tf");
          render();
        };
      });
      return;
    }

    // 4. 全库 648 刷题 / 背题 / 100分模考
    modeTabs.style.display = "";
    modeTabs.className = "mode-tabs cols-3";
    modeTabs.innerHTML = `
      <button type="button" class="tab-btn ${state.mode === "practice" ? "active" : ""}" data-bank-mode="practice">◈ 实战刷题</button>
      <button type="button" class="tab-btn ${state.mode === "study" ? "active" : ""}" data-bank-mode="study">▤ 背题速览</button>
      <button type="button" class="tab-btn ${state.mode === "exam" ? "exam-active" : ""}" data-bank-mode="exam">◷ 仿真模考(100分)</button>
    `;
    modeTabs.querySelectorAll("[data-bank-mode]").forEach((b) => {
      b.onclick = () => {
        const m = b.getAttribute("data-bank-mode");
        if (m === "exam") {
          startSimulationExam100();
          return;
        }
        stopExamTimer();
        state.mode = m;
        if (state.bank.scope === "exam100") buildDeck("all", false);
        saveState();
        render();
      };
    });

    scopeBox.className = "scope-filters cols-5";
    const sc = state.bank.scope;
    const pills = [
      { k: "all", t: `全库 648` },
      { k: "single", t: `单选 393` },
      { k: "multiple", t: `多选 106` },
      { k: "judge", t: `判断 114` },
      { k: "wrong", t: `错题 ${metrics.wrongCount}` },
      { k: "short", t: `简答 25` },
      { k: "material", t: `材料 9` },
      { k: "essay", t: `论述 1` },
      { k: "spot5", t: `抽5大题` },
      { k: "random20", t: `随机 20` }
    ];
    scopeBox.innerHTML = pills
      .map((p) => `<button type="button" class="tab-btn ${sc === p.k ? "active" : ""}" data-bank-scope="${p.k}">${p.t}</button>`)
      .join("");
    scopeBox.querySelectorAll("[data-bank-scope]").forEach((b) => {
      b.onclick = () => {
        const k = b.getAttribute("data-bank-scope");
        stopExamTimer();
        if (state.mode === "exam") state.mode = "practice";
        buildDeck(k, k === "random20" || k === "spot5" || k === "wrong");
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  /* ==================== 视图 1：🗓️ 速通总控 + 救命一页纸 ==================== */
  function renderSprintHub(metrics) {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;

    if (state.hub.subView === "onepager") {
      const grp = state.hub.onePagerGroup;
      const masked = state.hub.onePagerMasked;
      const groupsHtml = ONE_PAGER_GROUPS.filter((g) => grp === "all" || g.groupId === grp)
        .map((g) => {
          const itemsHtml = (g.items || [])
            .map((it, iIdx) => {
              const key = `${g.groupId}_${iIdx}`;
              const hidden = masked && !state.hub.onePagerRevealed[key];
              const jumpBtn = it.questionId
                ? `<button type="button" class="onepager-jump-btn" data-op-jump-kind="${escapeHtml(it.jumpKind || "")}" data-op-jump-no="${it.cardNo || ""}" data-op-jump-qid="${it.questionId}">直达 →</button>`
                : "";
              return `
                <div class="onepager-item">
                  <div class="onepager-item-head">
                    <div class="onepager-item-title">${escapeHtml(it.title)}</div>
                    ${jumpBtn}
                  </div>
                  <div class="onepager-item-cue">${escapeHtml(it.cue)}</div>
                  ${
                    hidden
                      ? `<button type="button" class="trap-mask-cover" data-op-reveal="${key}">🔒 先脑内默背 · 点此核对满分结论</button>`
                      : `<div class="onepager-item-ans" data-op-fold="${key}" title="点击可折叠自测">${escapeHtml(it.ans)}</div>`
                  }
                </div>
              `;
            })
            .join("");
          return `
            <section class="onepager-card">
              <h3 class="onepager-sec-title">${escapeHtml(g.title)}</h3>
              <div class="onepager-list">${itemsHtml}</div>
            </section>
          `;
        })
        .join("");

      slot.innerHTML = `
        <div class="tut-wrap">
          <section class="sprint-hero-card">
            <h2 class="sprint-hero-title">📜 考前 15 分钟救命一页纸（648 题无字母乱序防混浓缩表）</h2>
            <p class="sprint-hero-sub">涵盖 37 道必错判断红榜 + 6 两选/54 独雷真排雷理由（认词不认字母！）+ 35 道主观大题速记口诀，支持一键遮盖抽背与单题直达。</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-primary btn-compact" id="btn-op-mask-all">
                ${masked ? "👁 展开全部结论" : "🙈 一键遮住答案自测"}
              </button>
              <button type="button" class="btn-secondary btn-compact" id="btn-op-back-roadmap">📖 返回 5 阶段作战盘</button>
            </div>
          </section>
          ${groupsHtml}
        </div>
      `;

      const maskBtn = document.getElementById("btn-op-mask-all");
      if (maskBtn) {
        maskBtn.onclick = () => {
          state.hub.onePagerMasked = !state.hub.onePagerMasked;
          state.hub.onePagerRevealed = {};
          saveState();
          render();
        };
      }
      const backBtn = document.getElementById("btn-op-back-roadmap");
      if (backBtn) {
        backBtn.onclick = () => {
          state.hub.subView = "roadmap";
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        };
      }
      slot.querySelectorAll("[data-op-reveal]").forEach((btn) => {
        btn.onclick = () => {
          state.hub.onePagerRevealed[btn.getAttribute("data-op-reveal")] = true;
          render();
        };
      });
      slot.querySelectorAll("[data-op-jump-qid]").forEach((btn) => {
        btn.onclick = () => {
          jumpToAnyItem(
            btn.getAttribute("data-op-jump-kind"),
            btn.getAttribute("data-op-jump-no"),
            btn.getAttribute("data-op-jump-qid")
          );
        };
      });
      return;
    }

    const totalPct = Math.round((metrics.totalMastered / Math.max(1, metrics.totalQuestions)) * 100);
    const accLabel = metrics.accuracyPct === null ? "--" : `${metrics.accuracyPct}%`;

    const phaseDoneMap = {
      false_judge: [metrics.falseSlashed, metrics.falseTotal],
      multi_rule: [metrics.multiSlashed, metrics.multiTotal],
      subjective: [metrics.subjSlashed, metrics.subjTotal],
      single: [metrics.singleMastered, metrics.singleTotal],
      all_bank: [metrics.totalMastered, metrics.totalQuestions]
    };

    const phasesHtml = SPRINT_PHASES.map((ph) => {
      const [done, tot] = phaseDoneMap[ph.metricType] || [0, ph.totalCount];
      const pct = Math.min(100, Math.round((done / Math.max(1, tot)) * 100));
      const isDone = done >= tot && tot > 0;
      let extraHtml = "";

      if (ph.metricType === "single") {
        extraHtml = `
          <details class="sprint-chips-fold" data-phase-fold="4">
            <summary class="sprint-chips-summary">
              <span><span class="fold-caret">▸</span> 展开 8 大同源专题单选闯关包（题眼秒选，已斩 ${done}/${tot}）</span>
              <span class="txt-closed">点击展开</span>
              <span class="txt-open">点击收起</span>
            </summary>
            <div class="thematic-packs-grid">
              ${metrics.packProgress
                .map(
                  (pk) => `
                    <button type="button" class="thematic-pack-card ${pk.done >= pk.total ? "is-done" : ""}" data-open-pack="${pk.packNo}">
                      <div class="tp-head">
                        <span class="tp-title">${escapeHtml(pk.label)}</span>
                        <span class="tp-count">${pk.done}/${pk.total}</span>
                      </div>
                      <div class="tp-desc">${escapeHtml(pk.desc || pk.title)}</div>
                      <div class="tp-bar"><div class="tp-bar-fill" style="width:${pk.pct}%;"></div></div>
                    </button>
                  `
                )
                .join("")}
            </div>
          </details>
        `;
      } else if (Array.isArray(ph.items) && ph.items.length) {
        const chipsHtml = ph.items
          .map((it) => {
            let stCls = "";
            let mark = "";
            if (it.kind === "false_judge") {
              const st = getFalseCardStatus(FALSE_BY_NO.get(it.cardNo));
              if (st === "slashed") { stCls = "is-done"; mark = " ✓"; }
              else if (st === "fuzzy") stCls = "is-fuzzy";
            } else if (it.kind === "multi_rule") {
              const st = getMultiCardStatus(MULTI_BY_NO.get(it.cardNo));
              if (st === "slashed") { stCls = "is-done"; mark = " ✓"; }
              else if (st === "fuzzy") stCls = "is-fuzzy";
            } else if (it.kind === "subjective") {
              const st = getSubjCardStatus(SUBJ_BY_NO.get(it.cardNo));
              if (st === "slashed") { stCls = "is-done"; mark = " ✓"; }
              else if (st === "fuzzy") stCls = "is-fuzzy";
            }
            return `<button type="button" class="sprint-item-chip ${stCls}" data-chip-kind="${it.kind}" data-chip-no="${it.cardNo}" data-chip-qid="${it.questionId}">${escapeHtml(it.label)}${mark}</button>`;
          })
          .join("");
        extraHtml = `
          <details class="sprint-chips-fold" data-phase-fold="${ph.phaseNo}">
            <summary class="sprint-chips-summary">
              <span><span class="fold-caret">▸</span> 查看本段 ${tot} 道真题彩色芯片明细（已斩 ${done}/${tot}）</span>
              <span class="txt-closed">点击展开</span>
              <span class="txt-open">点击收起</span>
            </summary>
            <div class="sprint-phase-chips">${chipsHtml}</div>
          </details>
        `;
      } else if (ph.isFinalSprint) {
        extraHtml = `
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-primary btn-compact" data-hub-exam="1">◷ 仿真100分模考</button>
            <button type="button" class="btn-secondary btn-compact" data-hub-spot5="1">✍️ 闭卷抽查5大题</button>
            <button type="button" class="btn-secondary btn-compact" data-hub-onepager="1">📜 考前救命一页纸</button>
            <button type="button" class="btn-secondary btn-compact" data-hub-wrong="1">⚑ 错题清零 (${metrics.wrongCount})</button>
          </div>
        `;
      }

      const topBtnHtml = ph.isFinalSprint
        ? ""
        : `<button type="button" class="btn-primary btn-compact" data-launch-phase="${ph.phaseNo}">🔥 开启本段沉浸连刷 · ${escapeHtml(ph.actionLabel)} (${done}/${tot})</button>`;

      return `
        <article class="sprint-phase-card ${isDone ? "is-done" : ""}">
          <div class="sprint-phase-head">
            <span class="sprint-phase-badge">${escapeHtml(ph.badge)}</span>
            <span class="sprint-phase-pts">${isDone ? "✓ 已通关" : `进度 ${done}/${tot}`}</span>
          </div>
          ${topBtnHtml}
          <h3 class="sprint-phase-title">${escapeHtml(ph.title)}</h3>
          <p class="sprint-phase-desc">${escapeHtml(ph.desc)}</p>
          <div class="sprint-progress-track"><div class="sprint-progress-fill" style="width:${pct}%;"></div></div>
          ${extraHtml}
        </article>
      `;
    }).join("");

    slot.innerHTML = `
      <div class="tut-wrap">
        <section class="sprint-hero-card">
          <h2 class="sprint-hero-title">🏛️ 习概全题型 · 1天极速通关作战盘</h2>
          <p class="sprint-hero-sub">先斩 <strong>37 必错判断</strong> + <strong>106 多选闭卷一指点雷</strong> + <strong>35 大题同源一鱼多吃</strong>，再按 <strong>8 大专题包</strong>速刷 393 单选封顶！</p>
          <div class="sprint-kpi-grid">
            <div class="sprint-kpi-box">
              <span class="sprint-kpi-label">总掌握进度</span>
              <strong class="sprint-kpi-val" style="color:var(--accent-amber);">${metrics.totalMastered}/${metrics.totalQuestions}</strong>
              <span class="sprint-kpi-sub">完成 ${totalPct}% · 剩 ${metrics.totalTodo}</span>
            </div>
            <div class="sprint-kpi-box">
              <span class="sprint-kpi-label">35主观大题</span>
              <strong class="sprint-kpi-val" style="color:var(--accent-emerald);">${metrics.subjSlashed}/35题</strong>
              <span class="sprint-kpi-sub">简${metrics.subjByType.short.done}/25·材${metrics.subjByType.material.done}/9·论${metrics.subjByType.essay.done}/1</span>
            </div>
            <div class="sprint-kpi-box">
              <span class="sprint-kpi-label">预估得分</span>
              <strong class="sprint-kpi-val">${metrics.estScore.toFixed(1)}/100</strong>
              <span class="sprint-kpi-sub">正确率 ${accLabel} · 错${metrics.wrongCount}</span>
            </div>
          </div>
          <div class="sprint-progress-track"><div class="sprint-progress-fill" style="width:${totalPct}%;"></div></div>
          <button type="button" class="btn-primary" id="btn-hub-smart-next" style="width:100%;">
            ${metrics.totalTodo > 0 ? `▶ 智能连刷下一道未掌握题 (剩 ${metrics.totalTodo} 题)` : "🎉 648 题已全斩！开启 100 分仿真模考"}
          </button>
          <div class="sprint-hero-triple-btns">
            <button type="button" class="btn-secondary" id="btn-hub-spot5">✍️ 抽查5大题</button>
            <button type="button" class="btn-secondary" id="btn-hub-exam">🎲 100分模考</button>
            <button type="button" class="btn-secondary" id="btn-hub-onepager">📜 救命一页纸</button>
          </div>
        </section>

        ${phasesHtml}
      </div>
    `;

    const smartBtn = document.getElementById("btn-hub-smart-next");
    if (smartBtn) smartBtn.onclick = () => launchSmartContinue(metrics);
    const spot5Btn = document.getElementById("btn-hub-spot5");
    if (spot5Btn) spot5Btn.onclick = () => launchClosedBookSpotCheck5();
    const examBtn = document.getElementById("btn-hub-exam");
    if (examBtn) examBtn.onclick = () => startSimulationExam100();
    const opBtn = document.getElementById("btn-hub-onepager");
    if (opBtn) {
      opBtn.onclick = () => {
        state.hub.subView = "onepager";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    }

    slot.querySelectorAll("[data-launch-phase]").forEach((btn) => {
      btn.onclick = () => startPhaseSprint(Number(btn.getAttribute("data-launch-phase")));
    });
    slot.querySelectorAll("[data-chip-qid]").forEach((btn) => {
      btn.onclick = () => {
        state.sprintQueue = null;
        jumpToAnyItem(
          btn.getAttribute("data-chip-kind"),
          btn.getAttribute("data-chip-no"),
          btn.getAttribute("data-chip-qid")
        );
      };
    });
    slot.querySelectorAll("[data-open-pack]").forEach((btn) => {
      btn.onclick = () => openSinglePack(Number(btn.getAttribute("data-open-pack")));
    });
    slot.querySelectorAll("[data-hub-exam]").forEach((btn) => {
      btn.onclick = () => startSimulationExam100();
    });
    slot.querySelectorAll("[data-hub-spot5]").forEach((btn) => {
      btn.onclick = () => launchClosedBookSpotCheck5();
    });
    slot.querySelectorAll("[data-hub-onepager]").forEach((btn) => {
      btn.onclick = () => {
        state.hub.subView = "onepager";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
    slot.querySelectorAll("[data-hub-wrong]").forEach((btn) => {
      btn.onclick = () => {
        state.sprintQueue = null;
        state.activeView = "xjp_bank";
        state.mode = "practice";
        buildDeck("wrong", true);
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  /* ==================== 视图 2：⚡ 客观秒杀（37必错闭卷快斩 + 106多选一指点雷） ==================== */
  function advanceObjKillCard(kind, currentNo) {
    saveState();
    const curQid = kind === "false"
      ? (FALSE_BY_NO.get(Number(currentNo)) || {}).questionId
      : (MULTI_BY_NO.get(Number(currentNo)) || {}).questionId;
    if (curQid && isCurrentMatchingQueue(kind === "false" ? "false_judge" : "multi_rule", curQid)) {
      if (advanceSprintQueue(true)) return;
    }
    const list = kind === "false" ? getFilteredFalseCards() : getFilteredMultiCards();
    if (!list.length) {
      render();
      return;
    }
    const idx = list.findIndex((c) => c.cardNo === currentNo);
    const nextCard = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : list[0];
    if (kind === "false") state.objKill.falseCardNo = nextCard.cardNo;
    else state.objKill.multiCardNo = nextCard.cardNo;
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderObjectiveKillView(metrics) {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;

    // 2A. 37 道必错判断陷阱词专杀（支持闭卷快斩 vs 透视速背 + 答对自动连跳）
    if (state.objKill.subTab === "false_judge") {
      const list = getFilteredFalseCards();
      const card = getCurrentFalseCard();
      if (!card) {
        slot.innerHTML = `
          <div class="question-card" style="text-align:center;padding:42px 20px;">
            <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前筛选池已清空！</div>
            <p style="color:var(--text-secondary);margin-bottom:18px;">已斩 ${metrics.falseSlashed}/37 道必错判断（记熟这 37 道陷阱词 = 114 道判断稳拿满分）。</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="btn-f-show-all">查看全部 37 题</button>
              <button type="button" class="btn-secondary" id="btn-f-go-multi">🧩 前往 106 多选规律 →</button>
            </div>
          </div>
        `;
        const b1 = document.getElementById("btn-f-show-all");
        if (b1) b1.onclick = () => { state.objKill.falseFilter = "all"; render(); };
        const b2 = document.getElementById("btn-f-go-multi");
        if (b2) b2.onclick = () => { state.objKill.subTab = "multi_rule"; saveState(); render(); };
        return;
      }

      const pos = list.findIndex((c) => c.cardNo === card.cardNo);
      const st = getFalseCardStatus(card);
      const maskOn = state.objKill.falseMaskTrap;
      const revKey = `fj_${card.questionId}`;
      const trapHidden = maskOn && !state.objKill.falseRevealed[revKey];
      const trialPick = state.objKill.falseTrial[card.questionId] || "";
      const badgeTxt = st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠️ 模糊二刷" : "○ 待背";
      const qObj = Q_MAP.get(card.questionId);
      const homoHtml = qObj && qObj.homologousSubj
        ? `<div class="q-homo-backlink"><span>🔗 同源大题：<strong>${escapeHtml(qObj.homologousSubj.origNo)} · ${escapeHtml(qObj.homologousSubj.title)}</strong></span><button type="button" class="tut-mini-pill" data-jump-homo-subj="${qObj.homologousSubj.cardNo}">去翻牌背口诀 →</button></div>`
        : "";

      let trialFeedbackHtml = "";
      if (trialPick === "F") {
        trialFeedbackHtml = `
          <div class="tut-pass-banner">
            <span class="tut-pass-text">⚡ 火眼金睛！精准识破「${escapeHtml(card.wrongPhrase)}」陷阱（应为「${escapeHtml(card.rightPhrase)}」），已自动斩掉！</span>
            <div class="tut-pass-actions">
              <button type="button" class="btn-primary btn-compact" id="btn-fj-next-after-ok">⚡ 斩下一道必错题 →</button>
            </div>
          </div>
        `;
      } else if (trialPick === "T") {
        trialFeedbackHtml = `
          <div class="tut-quiz-feedback">✕ 掉进命题陷阱啦！本题必为「错误」：错把「${escapeHtml(card.rightPhrase)}」偷换成了「${escapeHtml(card.wrongPhrase)}」，已加入二刷池。</div>
        `;
      }

      slot.innerHTML = `
        <div class="tut-wrap">
          ${renderSprintQueueBannerHtml(card.questionId)}
          <article class="tut-stage-card">
            <div class="kill-mode-bar">
              <div class="kill-seg-group" role="group" aria-label="必错判断训练模式">
                <button type="button" class="kill-seg-btn ${maskOn ? "active" : ""}" data-fj-mode="blind">🎯 闭卷快斩</button>
                <button type="button" class="kill-seg-btn ${!maskOn ? "active" : ""}" data-fj-mode="peek">📖 透视速背</button>
              </div>
              <div class="kill-aux-tools">
                <button type="button" class="tut-mini-pill ${state.objKill.autoJump ? "active" : ""}" id="btn-fj-autojump">
                  ⚡ 自动连跳：${state.objKill.autoJump ? "开" : "关"}
                </button>
              </div>
            </div>

            <header class="tut-stage-header">
              <div class="tut-stage-title-wrap">
                <span class="tut-stage-num">${String(card.cardNo).padStart(2, "0")}</span>
                <h2 class="tut-stage-title">${renderTrapStemHtml(card.highlightStem, maskOn, revKey)}</h2>
              </div>
              <div class="tut-stage-badges">
                <span class="tut-family-pill">必错红榜 · 第 ${pos + 1}/${list.length} 题</span>
                <span class="tut-tag-pill">${escapeHtml(card.category)}</span>
                <span class="tut-tag-pill ${st === "slashed" ? "is-mastered" : ""}">${badgeTxt}</span>
              </div>
            </header>

            <section class="trap-box">
              <div class="tut-section-head">
                <span class="tut-sec-title" style="color:var(--accent-amber);">🔍 命题陷阱词定位与标准纠错</span>
                <span style="font-size:11.5px;color:var(--text-muted);">原卷标准答案：✕ 错误</span>
              </div>
              ${
                trapHidden
                  ? `<button type="button" class="trap-mask-cover" id="btn-fj-reveal-one">🔒 先在题干中默找错处并点下方判错 · 或点此直接翻看纠错词</button>`
                  : `
                    <div class="trap-pair-row">
                      <span class="trap-chip-bad">❌ ${escapeHtml(card.wrongPhrase)}</span>
                      <span>→ 应改为</span>
                      <span class="trap-chip-good">✅ ${escapeHtml(card.rightPhrase)}</span>
                    </div>
                    <div class="trap-explain-txt">${escapeHtml(card.explain)}</div>
                  `
              }
            </section>

            <div class="judge-dual-row">
              <button type="button" class="btn-judge-choice is-true ${trialPick === "T" ? "is-picked-wrong" : ""}" data-fj-pick="T">✓ 误判正确</button>
              <button type="button" class="btn-judge-choice is-false ${trialPick === "F" ? "is-picked-ok" : ""}" data-fj-pick="F">✕ 错误（识破陷阱）</button>
            </div>
            ${trialFeedbackHtml}
            ${homoHtml}

            <div class="slash-verdict-row">
              <button type="button" class="btn-slash-fuzzy ${st === "fuzzy" ? "is-active" : ""}" id="btn-fj-fuzzy">⚠️ 没熟 · 进二刷池</button>
              <button type="button" class="btn-slash-kill" id="btn-fj-kill">${st === "slashed" ? "✓ 已斩入库（点此撤回）" : "✓ 记住陷阱 · 立即斩掉"}</button>
            </div>
          </article>
        </div>
      `;

      bindSprintQueueBannerEvents();
      slot.querySelectorAll("[data-fj-mode]").forEach((b) => {
        b.onclick = () => {
          state.objKill.falseMaskTrap = b.getAttribute("data-fj-mode") === "blind";
          state.objKill.falseRevealed = {};
          saveState();
          render();
        };
      });
      const ajBtn = document.getElementById("btn-fj-autojump");
      if (ajBtn) {
        ajBtn.onclick = () => {
          state.objKill.autoJump = !state.objKill.autoJump;
          saveState();
          render();
        };
      }
      const revBtn = document.getElementById("btn-fj-reveal-one");
      if (revBtn) {
        revBtn.onclick = () => {
          state.objKill.falseRevealed[revKey] = true;
          render();
        };
      }
      slot.querySelectorAll("[data-jump-homo-subj]").forEach((b) => {
        b.onclick = () => jumpToAnyItem("subjective", Number(b.getAttribute("data-jump-homo-subj")));
      });
      slot.querySelectorAll("[data-fj-pick]").forEach((btn) => {
        btn.onclick = () => {
          const v = btn.getAttribute("data-fj-pick");
          state.objKill.falseTrial[card.questionId] = v;
          state.objKill.falseRevealed[revKey] = true;
          if (v === "F") {
            state.objKill.falseStatusByQid[card.questionId] = "slashed";
            delete state.bank.wrongBook[card.questionId];
            saveState();
            render();
            if (state.objKill.autoJump) {
              clearTimeout(renderObjectiveKillView._ajTid);
              renderObjectiveKillView._ajTid = setTimeout(() => advanceObjKillCard("false", card.cardNo), 750);
            }
          } else {
            state.objKill.falseStatusByQid[card.questionId] = "fuzzy";
            state.bank.wrongBook[card.questionId] = true;
            saveState();
            render();
          }
        };
      });
      const nextOk = document.getElementById("btn-fj-next-after-ok");
      if (nextOk) nextOk.onclick = () => advanceObjKillCard("false", card.cardNo);
      const fzBtn = document.getElementById("btn-fj-fuzzy");
      if (fzBtn) {
        fzBtn.onclick = () => {
          state.objKill.falseStatusByQid[card.questionId] = "fuzzy";
          advanceObjKillCard("false", card.cardNo);
        };
      }
      const klBtn = document.getElementById("btn-fj-kill");
      if (klBtn) {
        klBtn.onclick = () => {
          if (st === "slashed") {
            delete state.objKill.falseStatusByQid[card.questionId];
            saveState();
            render();
            return;
          }
          state.objKill.falseStatusByQid[card.questionId] = "slashed";
          delete state.bank.wrongBook[card.questionId];
          advanceObjKillCard("false", card.cardNo);
        };
      }
      return;
    }

    // 2B. 106 道多选题三层排雷专场（乱序防死记字母 + 54排雷「一指点雷秒斩」+ 真排雷精析）
    const list = getFilteredMultiCards();
    const card = getCurrentMultiCard();
    if (!card) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前多选筛选池已清空！</div>
          <p style="color:var(--text-secondary);margin-bottom:18px;">已斩 ${metrics.multiSlashed}/106 道多选题，可查看全部规律或前往 35 道主观大题闪电斩。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btn-m-show-all">查看全部 106 题</button>
            <button type="button" class="btn-secondary" id="btn-m-go-subj">✍️ 前往 35 主观大题 →</button>
          </div>
        </div>
      `;
      const b1 = document.getElementById("btn-m-show-all");
      if (b1) b1.onclick = () => { state.objKill.multiStatusFilter = "all"; state.objKill.multiGroupFilter = "all"; render(); };
      const b2 = document.getElementById("btn-m-go-subj");
      if (b2) b2.onclick = () => { state.activeView = "subjective_slash"; saveState(); render(); };
      return;
    }

    const pos = list.findIndex((c) => c.cardNo === card.cardNo);
    const st = getMultiCardStatus(card);
    const maskRule = state.objKill.multiMaskRule;
    const revKey = `mr_${card.questionId}`;
    const showRule = !maskRule || Boolean(state.objKill.multiRevealed[revKey]);
    const trial = state.objKill.multiTrial[card.questionId] || { selected: [], checked: false, ok: false, minePicked: "" };
    const ansSet = new Set(card.answer || []);
    const selSet = new Set(trial.selected || []);
    const grpCls = card.multiGroup === "two" ? "g-two" : card.multiGroup === "drop1" ? "g-drop1" : "g-all4";
    const revealOpts = showRule || trial.checked;
    const isDrop1MineMode = maskRule && !revealOpts && card.multiGroup === "drop1";

    const optMap = new Map((card.options || []).map((o) => [o.id, o]));
    const shuffledOrder = getMultiShuffledOrder(card);
    const dispLetters = ["A", "B", "C", "D", "E", "F"];

    const optsHtml = shuffledOrder
      .map((origId, dispIdx) => {
        const o = optMap.get(origId);
        if (!o) return "";
        const dispKey = dispLetters[dispIdx] || origId;
        const isAns = ansSet.has(o.id);
        const isSel = selSet.has(o.id);
        let rowCls = "multi-opt-row";
        let tagHtml = "";
        if (revealOpts) {
          if (isAns) {
            rowCls += " is-right-reveal";
            tagHtml = `<span class="multi-opt-tag tag-ok">✓ 必选</span>`;
          } else {
            rowCls += " is-exclude-reveal";
            const badBadge = card.multiGroup === "drop1" ? "💣 唯一雷项" : "✕ 排除干扰项";
            tagHtml = `<span class="multi-opt-tag tag-bad">${badBadge}</span>`;
          }
        } else if (isSel) {
          rowCls += " is-selected";
        }
        return `
          <button type="button" class="${rowCls}" data-mr-opt="${o.id}">
            <span class="multi-opt-key">${dispKey}</span>
            <span>${escapeHtml(o.text)}</span>
            ${tagHtml}
          </button>
        `;
      })
      .join("");

    const rightWords = shuffledOrder
      .map((origId, idx) => (ansSet.has(origId) ? `${dispLetters[idx]}「${(optMap.get(origId) || {}).text || ""}」` : null))
      .filter(Boolean);
    const wrongWords = shuffledOrder
      .map((origId, idx) => (!ansSet.has(origId) ? `${dispLetters[idx]}「${(optMap.get(origId) || {}).text || ""}」` : null))
      .filter(Boolean);

    let checkBannerHtml = "";
    if (trial.checked && trial.ok) {
      const praiseTxt = card.multiGroup === "drop1" && trial.minePicked
        ? `⚡ 一指排雷命中！精准揪出唯一干扰雷项${wrongWords.join("、")}，其余三项全对，已自动斩掉！`
        : `⚡ 全对！${escapeHtml(card.origNo)}（${escapeHtml(card.ruleTag)}）已自动斩掉！`;
      checkBannerHtml = `
        <div class="tut-pass-banner">
          <span class="tut-pass-text">${escapeHtml(praiseTxt)}</span>
          <div class="tut-pass-actions">
            <button type="button" class="btn-primary btn-compact" id="btn-mr-next-ok">⚡ 斩下一道多选 →</button>
          </div>
        </div>
      `;
    } else if (trial.checked && !trial.ok) {
      const errDetail = card.multiGroup === "drop1"
        ? `✕ 排雷偏差！本题唯一错误雷项是 ${wrongWords.join("、")}，其余三项均正确，已收入二刷池！`
        : `✕ 本题必选项为 ${rightWords.join(" + ")}，已高亮标记必选项与干扰雷项！`;
      checkBannerHtml = `<div class="tut-quiz-feedback">${escapeHtml(errDetail)}</div>`;
    }

    let blindGuideHtml = "";
    if (!showRule) {
      if (card.multiGroup === "drop1") {
        blindGuideHtml = `
          <div class="mine-clear-prompt">
            <span>💣 一指点雷秒斩：选项已随机洗牌，请直接点击下方<strong>唯一的错误干扰项</strong>即可秒杀整题！</span>
            <button type="button" class="tut-mini-pill" id="btn-mr-reveal-rule">偷看理由</button>
          </div>
        `;
      } else {
        blindGuideHtml = `<button type="button" class="trap-mask-cover" id="btn-mr-reveal-rule">🔒 闭卷排雷模式（选项已洗牌）：请勾选下方正确项核对，或点此直接翻开排雷规律</button>`;
      }
    } else {
      blindGuideHtml = `<div class="multi-rule-banner ${grpCls}">💡 ${escapeHtml(card.ruleTag)}：${escapeHtml(card.ruleTip)}</div>`;
    }

    const qObj = Q_MAP.get(card.questionId);
    const homoHtml = qObj && qObj.homologousSubj
      ? `<div class="q-homo-backlink"><span>🔗 同源大题：<strong>${escapeHtml(qObj.homologousSubj.origNo)} · ${escapeHtml(qObj.homologousSubj.title)}</strong></span><button type="button" class="tut-mini-pill" data-jump-homo-subj="${qObj.homologousSubj.cardNo}">去翻牌背口诀 →</button></div>`
      : "";

    slot.innerHTML = `
      <div class="tut-wrap">
        ${renderSprintQueueBannerHtml(card.questionId)}
        <article class="tut-stage-card">
          <div class="kill-mode-bar">
            <div class="kill-seg-group" role="group" aria-label="多选规律训练模式">
              <button type="button" class="kill-seg-btn ${maskRule ? "active" : ""}" data-mr-mode="blind">🎯 闭卷排雷</button>
              <button type="button" class="kill-seg-btn ${!maskRule ? "active" : ""}" data-mr-mode="peek">📖 透视速背</button>
            </div>
            <div class="kill-aux-tools">
              <button type="button" class="tut-mini-pill" id="btn-mr-reshuffle" title="随机重洗选项顺序，防死记ABCD字母位置">↻ 洗牌</button>
              <button type="button" class="tut-mini-pill ${state.objKill.autoJump ? "active" : ""}" id="btn-mr-autojump">
                ⚡ 连跳：${state.objKill.autoJump ? "开" : "关"}
              </button>
            </div>
          </div>

          <header class="tut-stage-header">
            <div class="tut-stage-title-wrap">
              <span class="tut-stage-num">${String(card.cardNo).padStart(2, "0")}</span>
              <h2 class="tut-stage-title">${escapeHtml(card.origNo)} · ${escapeHtml(card.stem)}</h2>
            </div>
            <div class="tut-stage-badges">
              <span class="tut-family-pill">第 ${pos + 1}/${list.length} 卡</span>
              <span class="tut-tag-pill">${escapeHtml(card.category)}</span>
              <span class="tut-tag-pill">⇄ 选项已洗牌</span>
              <span class="tut-tag-pill ${st === "slashed" ? "is-mastered" : ""}">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠️ 二刷" : "○ 待背"}</span>
            </div>
          </header>

          ${blindGuideHtml}

          <div class="multi-opt-list">${optsHtml}</div>

          ${
            !trial.checked && !showRule && !isDrop1MineMode
              ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
                   <button type="button" class="btn-primary" id="btn-mr-submit" style="flex:1;">✓ 确认勾选答案</button>
                   ${card.multiGroup === "all4" ? `<button type="button" class="btn-secondary" id="btn-mr-all4-fast">🌟 认准四项全选 · 一键全勾</button>` : ""}
                 </div>`
              : ""
          }
          ${checkBannerHtml}
          ${homoHtml}

          <div class="slash-verdict-row">
            <button type="button" class="btn-slash-fuzzy ${st === "fuzzy" ? "is-active" : ""}" id="btn-mr-fuzzy">⚠️ 没熟 · 进二刷池</button>
            <button type="button" class="btn-slash-kill" id="btn-mr-kill">${st === "slashed" ? "✓ 已斩入库（点此撤回）" : "✓ 背熟 · 立即斩掉"}</button>
          </div>
        </article>
      </div>
    `;

    bindSprintQueueBannerEvents();
    slot.querySelectorAll("[data-mr-mode]").forEach((b) => {
      b.onclick = () => {
        state.objKill.multiMaskRule = b.getAttribute("data-mr-mode") === "blind";
        state.objKill.multiRevealed = {};
        state.objKill.multiTrial[card.questionId] = { selected: [], checked: false, ok: false, minePicked: "" };
        saveState();
        render();
      };
    });
    const rshBtn = document.getElementById("btn-mr-reshuffle");
    if (rshBtn) {
      rshBtn.onclick = () => {
        delete state.objKill.multiOptionOrders[card.questionId];
        state.objKill.multiTrial[card.questionId] = { selected: [], checked: false, ok: false, minePicked: "" };
        delete state.objKill.multiRevealed[revKey];
        render();
        showToast("↻ 选项顺序已重新洗牌");
      };
    }
    const ajBtn = document.getElementById("btn-mr-autojump");
    if (ajBtn) {
      ajBtn.onclick = () => {
        state.objKill.autoJump = !state.objKill.autoJump;
        saveState();
        render();
      };
    }
    const revRule = document.getElementById("btn-mr-reveal-rule");
    if (revRule) {
      revRule.onclick = () => {
        state.objKill.multiRevealed[revKey] = true;
        render();
      };
    }
    slot.querySelectorAll("[data-jump-homo-subj]").forEach((b) => {
      b.onclick = () => jumpToAnyItem("subjective", Number(b.getAttribute("data-jump-homo-subj")));
    });
    slot.querySelectorAll("[data-mr-opt]").forEach((btn) => {
      btn.onclick = () => {
        if (revealOpts) return;
        const oid = btn.getAttribute("data-mr-opt");
        if (isDrop1MineMode) {
          const hitMine = !ansSet.has(oid);
          state.objKill.multiTrial[card.questionId] = {
            selected: (card.answer || []).slice(),
            checked: true,
            ok: hitMine,
            minePicked: oid
          };
          state.objKill.multiRevealed[revKey] = true;
          if (hitMine) {
            state.objKill.multiStatusByQid[card.questionId] = "slashed";
            delete state.bank.wrongBook[card.questionId];
            saveState();
            render();
            if (state.objKill.autoJump) {
              clearTimeout(renderObjectiveKillView._ajTid);
              renderObjectiveKillView._ajTid = setTimeout(() => advanceObjKillCard("multi", card.cardNo), 800);
            }
          } else {
            state.objKill.multiStatusByQid[card.questionId] = "fuzzy";
            state.bank.wrongBook[card.questionId] = true;
            saveState();
            render();
          }
          return;
        }
        const cur = state.objKill.multiTrial[card.questionId] || { selected: [], checked: false, ok: false, minePicked: "" };
        const s = new Set(cur.selected);
        if (s.has(oid)) s.delete(oid);
        else s.add(oid);
        cur.selected = Array.from(s).sort();
        state.objKill.multiTrial[card.questionId] = cur;
        render();
      };
    });
    const finishMultiCheck = (selectedIds) => {
      const selSorted = selectedIds.slice().sort().join("");
      const ansSorted = (card.answer || []).slice().sort().join("");
      const isOk = selSorted === ansSorted;
      state.objKill.multiTrial[card.questionId] = { selected: selectedIds, checked: true, ok: isOk, minePicked: "" };
      state.objKill.multiRevealed[revKey] = true;
      if (isOk) {
        state.objKill.multiStatusByQid[card.questionId] = "slashed";
        delete state.bank.wrongBook[card.questionId];
        saveState();
        render();
        if (state.objKill.autoJump) {
          clearTimeout(renderObjectiveKillView._ajTid);
          renderObjectiveKillView._ajTid = setTimeout(() => advanceObjKillCard("multi", card.cardNo), 800);
        }
      } else {
        state.objKill.multiStatusByQid[card.questionId] = "fuzzy";
        state.bank.wrongBook[card.questionId] = true;
        saveState();
        render();
      }
    };
    const subBtn = document.getElementById("btn-mr-submit");
    if (subBtn) {
      subBtn.onclick = () => {
        const cur = state.objKill.multiTrial[card.questionId] || { selected: [] };
        if (!cur.selected.length) {
          showToast("请先勾选你认为正确的选项");
          return;
        }
        finishMultiCheck(cur.selected);
      };
    }
    const all4Btn = document.getElementById("btn-mr-all4-fast");
    if (all4Btn) {
      all4Btn.onclick = () => finishMultiCheck((card.options || []).map((o) => o.id));
    }
    const nextOk = document.getElementById("btn-mr-next-ok");
    if (nextOk) nextOk.onclick = () => advanceObjKillCard("multi", card.cardNo);
    const fzBtn = document.getElementById("btn-mr-fuzzy");
    if (fzBtn) {
      fzBtn.onclick = () => {
        state.objKill.multiStatusByQid[card.questionId] = "fuzzy";
        advanceObjKillCard("multi", card.cardNo);
      };
    }
    const klBtn = document.getElementById("btn-mr-kill");
    if (klBtn) {
      klBtn.onclick = () => {
        if (st === "slashed") {
          delete state.objKill.multiStatusByQid[card.questionId];
          saveState();
          render();
          return;
        }
        state.objKill.multiStatusByQid[card.questionId] = "slashed";
        delete state.bank.wrongBook[card.questionId];
        advanceObjKillCard("multi", card.cardNo);
      };
    }
  }

  /* ==================== 视图 3：✍️ 35 道主观大题口诀闪电斩 + 同源一鱼多吃 ==================== */
  function advanceSubjCard(currentNo) {
    saveState();
    const curQid = (SUBJ_BY_NO.get(Number(currentNo)) || {}).questionId;
    if (curQid && isCurrentMatchingQueue("subjective", curQid)) {
      if (advanceSprintQueue(true)) return;
    }
    const list = getFilteredSubjCards();
    if (!list.length) {
      render();
      return;
    }
    const idx = list.findIndex((c) => c.cardNo === currentNo);
    const nextCard = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : list[0];
    state.subjSlash.cardNo = nextCard.cardNo;
    document.body.classList.remove("header-compact");
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderSubjectiveSlashView(metrics) {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;

    const list = getFilteredSubjCards();
    const card = getCurrentSubjCard();
    if (!card) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前主观大题筛选池已全部清零！</div>
          <p style="color:var(--text-secondary);margin-bottom:18px;">已斩 ${metrics.subjSlashed}/35 道主观大题，可查看全部 35 题复盘或去全库开启 100 分仿真模考。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btn-ss-show-all">查看全部 35 大题</button>
            <button type="button" class="btn-secondary" id="btn-ss-go-exam">◷ 开启 100 分仿真模考</button>
          </div>
        </div>
      `;
      const b1 = document.getElementById("btn-ss-show-all");
      if (b1) b1.onclick = () => { state.subjSlash.statusFilter = "all"; state.subjSlash.typeFilter = "all"; render(); };
      const b2 = document.getElementById("btn-ss-go-exam");
      if (b2) b2.onclick = () => startSimulationExam100();
      return;
    }

    const pos = list.findIndex((c) => c.cardNo === card.cardNo);
    const curStatus = getSubjCardStatus(card);
    const badgeTxt = curStatus === "slashed" ? "✓ 已斩" : curStatus === "fuzzy" ? "⚠️ 模糊二刷" : "○ 待攻坚";
    const qState = getSubjQuizState(card);
    const qq = card.quickQuiz || { blanks: [] };
    const blanks = qq.blanks || [];
    const idxById = new Map(blanks.map((b, i) => [String(b.id), i]));

    const allMatched = blanks.length > 0 && blanks.every((b, i) => qState.values[i] === b.answer);
    const tplHtml = String(qq.template || "")
      .split(/(\{\{[^}]+\}\})/g)
      .map((tk) => {
        const m = tk.match(/^\{\{([^}]+)\}\}$/);
        if (!m) return escapeHtml(tk);
        const sIdx = idxById.get(m[1]);
        if (sIdx === undefined) return escapeHtml(tk);
        const val = qState.values[sIdx] || "";
        const matched = val === blanks[sIdx].answer;
        const isAct = qState.activeSlot === sIdx && !matched;
        const isErr = qState.wrongSlot === sIdx;
        const cls = ["tut-slot-btn", matched ? "is-filled" : "", isAct ? "is-active" : "", isErr ? "is-wrong" : ""].filter(Boolean).join(" ");
        return `<button type="button" class="${cls}" data-ss-slot="${sIdx}">${matched ? `✓ ${escapeHtml(val)}` : `空${CIRCLED_NUMS[sIdx] || sIdx + 1}`}</button>`;
      })
      .join("");

    const usedWords = new Set(qState.values.filter((v, i) => v && blanks[i] && v === blanks[i].answer));
    const poolHtml = qState.pool
      .map((w) => `<button type="button" class="tut-pool-chip ${usedWords.has(w) ? "is-used" : ""}" data-ss-word="${escapeHtml(w)}" ${usedWords.has(w) ? "disabled" : ""}>${escapeHtml(w)}</button>`)
      .join("");

    const clozeLinesHtml = (card.maskedLines || [])
      .map((ln, idx) => `<div class="tut-fast-item">${renderClozeLineHtml(ln, `s${card.questionId}`, idx, state.subjSlash.maskKw, state.subjSlash.revealedKw)}</div>`)
      .join("");

    const materialHtml = card.material
      ? `
        <details class="xjp-material-fold">
          <summary>
            <span>📄 ${card.subType === "essay" ? "查看原卷 15 分论述官方五档评分标准" : "查看原卷完整材料背景"}</span>
            <span class="xjp-fold-action">点击展开/收起</span>
          </summary>
          <div class="xjp-material-body">${escapeHtml(card.material)}</div>
        </details>
      `
      : "";

    const homoItems = Array.isArray(card.homologousItems) ? card.homologousItems : [];
    const homoRem = homoItems.filter((it) => !isQueueItemDone(it)).length;
    const homologousHtml = homoItems.length
      ? `
        <section class="homologous-box">
          <div class="homologous-head">
            <span class="homologous-title">🔗 同源一鱼多吃 · 背完本题顺手秒杀 ${homoItems.length} 道关联真题</span>
            <button type="button" class="tut-mini-pill active" id="btn-ss-homo-sprint">
              ${homoRem > 0 ? `⚡ 一键连刷同源链 (余 ${homoRem} 题)` : `✓ 同源 ${homoItems.length} 题已全斩`}
            </button>
          </div>
          <div class="homologous-chips">
            ${homoItems
              .map((it) => {
                const done = isQueueItemDone(it);
                return `<button type="button" class="homo-chip ${done ? "is-done" : ""}" data-homo-kind="${it.kind}" data-homo-ref="${it.refNo}" data-homo-qid="${it.questionId}"><strong>${escapeHtml(it.badge)}</strong><span>${escapeHtml(it.label)}${done ? " ✓" : ""}</span></button>`;
              })
              .join("")}
          </div>
        </section>
      `
      : "";

    const essayTipHtml = card.minChars
      ? `<div class="essay-len-meter is-reached"><span>⚡ 定制满分范文（紧扣「网络工程」专业）：当前 ${card.fullScoreMini.length} 字</span><span>✓ 已超 400 字硬红线</span></div>`
      : "";

    const passBannerHtml = allMatched
      ? `
        <div class="tut-pass-banner">
          <span class="tut-pass-text">⚡ 秒测全对！${escapeHtml(card.origNo)}（${card.score.toFixed(0)}分）已自动斩掉！</span>
          <div class="tut-pass-actions">
            <button type="button" class="btn-primary btn-compact" id="btn-ss-pass-next">⚡ 斩下一大题 →</button>
            <button type="button" class="btn-secondary btn-compact" id="btn-ss-prefill-q">↗ 带入评分器验满分</button>
          </div>
        </div>
      `
      : "";

    slot.innerHTML = `
      <div class="tut-wrap">
        ${renderSprintQueueBannerHtml(card.questionId)}
        <article class="tut-stage-card">
          <header class="tut-stage-header">
            <div class="tut-stage-title-wrap">
              <span class="tut-stage-num">${String(card.cardNo).padStart(2, "0")}</span>
              <h2 class="tut-stage-title">${escapeHtml(card.origNo)} · ${escapeHtml(card.title)}</h2>
            </div>
            <div class="tut-stage-badges">
              <span class="tut-family-pill">${escapeHtml(card.groupLabel)} · 第 ${pos + 1}/${list.length} 题</span>
              <span class="tut-tag-pill">${escapeHtml(card.category)}</span>
              <span class="tut-tag-pill ${curStatus === "slashed" ? "is-mastered" : ""}">${badgeTxt}</span>
            </div>
          </header>

          ${materialHtml}

          <div class="slash-mnemonic-banner">
            💡 5秒口诀钩子：${escapeHtml(card.mnemonic)}
          </div>

          <section class="tut-fast-box">
            <div class="tut-section-head">
              <span class="tut-sec-title">🔑 核心采分词翻牌抽背</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="tut-mini-pill ${state.subjSlash.maskKw ? "is-mask-on" : ""}" id="btn-ss-mask-toggle">
                  ${state.subjSlash.maskKw ? "👁 展开全部采分词" : "🙈 遮住采分词自测"}
                </button>
                <button type="button" class="tut-mini-pill" id="btn-ss-copy-mini">📋 复制极简满分版</button>
              </div>
            </div>
            <div class="tut-fast-list">${clozeLinesHtml}</div>
          </section>

          <section class="tut-ultrashort-box">
            <div class="tut-section-head">
              <span class="tut-sec-title" style="color:var(--accent-emerald);">⚡ ${card.subType === "essay" ? "网络工程 15 分满分范文（实测 15/15 满分）" : `考场极简满分版（实测 ${card.score.toFixed(0)}/${card.score.toFixed(0)} 满分 · 考场直默）`}</span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="tut-mini-pill active" id="btn-ss-verify-bank">↗ 带入评分器验满分</button>
                <button type="button" class="tut-mini-pill" id="btn-ss-blank-bank">✍️ 空白闭卷手打</button>
              </div>
            </div>
            ${essayTipHtml}
            <div class="tut-ultrashort-body" style="white-space:pre-line;">${escapeHtml(card.fullScoreMini)}</div>
          </section>

          <section class="tut-quiz-box">
            <div class="tut-section-head">
              <span class="tut-sec-title">🎯 10秒点词秒测（全对自动斩题）</span>
              <button type="button" class="tut-mini-pill" id="btn-ss-reset-quiz">↺ 重测</button>
            </div>
            <div class="tut-quiz-prompt">${escapeHtml(qq.prompt)}</div>
            <div class="tut-quiz-template"><div class="tut-quiz-line">${tplHtml}</div></div>
            ${qState.wrongMsg ? `<div class="tut-quiz-feedback">${escapeHtml(qState.wrongMsg)}</div>` : ""}
            <div class="tut-word-pool">${poolHtml}</div>
            ${passBannerHtml}
          </section>

          ${homologousHtml}

          <div class="slash-verdict-row">
            <button type="button" class="btn-slash-fuzzy ${curStatus === "fuzzy" ? "is-active" : ""}" id="btn-ss-fuzzy">⚠️ 没熟 · 进二刷池</button>
            <button type="button" class="btn-slash-kill" id="btn-ss-kill">✓ 背熟 · 立即斩掉</button>
          </div>
        </article>
      </div>
    `;

    bindSprintQueueBannerEvents();
    const homoSprintBtn = document.getElementById("btn-ss-homo-sprint");
    if (homoSprintBtn) {
      homoSprintBtn.onclick = () => startSprintQueue(`${card.origNo} 同源一鱼多吃链`, homoItems);
    }
    slot.querySelectorAll("[data-homo-qid]").forEach((b) => {
      b.onclick = () => {
        jumpToAnyItem(
          b.getAttribute("data-homo-kind"),
          b.getAttribute("data-homo-ref"),
          b.getAttribute("data-homo-qid")
        );
      };
    });

    const maskBtn = document.getElementById("btn-ss-mask-toggle");
    if (maskBtn) {
      maskBtn.onclick = () => {
        state.subjSlash.maskKw = !state.subjSlash.maskKw;
        state.subjSlash.revealedKw = {};
        saveState();
        render();
      };
    }
    slot.querySelectorAll("[data-subj-kw]").forEach((btn) => {
      btn.onclick = () => {
        const k = btn.getAttribute("data-subj-kw");
        state.subjSlash.revealedKw[k] = !state.subjSlash.revealedKw[k];
        render();
      };
    });
    const copyBtn = document.getElementById("btn-ss-copy-mini");
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(card.fullScoreMini || "");
          showToast(`✓ ${card.origNo} 极简满分版已复制`);
        } catch (_) {
          showToast("✓ 已复制");
        }
      };
    }
    const vb = document.getElementById("btn-ss-verify-bank");
    if (vb) vb.onclick = () => jumpToBankQuestion(card.questionId, card.fullScoreMini);
    const pq = document.getElementById("btn-ss-prefill-q");
    if (pq) pq.onclick = () => jumpToBankQuestion(card.questionId, card.fullScoreMini);
    const bb = document.getElementById("btn-ss-blank-bank");
    if (bb) bb.onclick = () => jumpToBankQuestion(card.questionId, "");

    const rst = document.getElementById("btn-ss-reset-quiz");
    if (rst) {
      rst.onclick = () => {
        delete state.subjSlash.quizState[String(card.questionId)];
        render();
      };
    }
    slot.querySelectorAll("[data-ss-slot]").forEach((btn) => {
      btn.onclick = () => {
        const sIdx = Number(btn.getAttribute("data-ss-slot"));
        if (qState.values[sIdx]) qState.values[sIdx] = "";
        qState.activeSlot = sIdx;
        qState.wrongSlot = -1;
        qState.wrongMsg = "";
        render();
      };
    });
    slot.querySelectorAll("[data-ss-word]").forEach((chip) => {
      chip.onclick = () => {
        const word = chip.getAttribute("data-ss-word");
        let targetIdx = qState.activeSlot;
        if (targetIdx < 0 || targetIdx >= blanks.length || qState.values[targetIdx] === blanks[targetIdx].answer) {
          targetIdx = blanks.findIndex((b, idx) => qState.values[idx] !== b.answer);
        }
        if (targetIdx === -1) return;
        if (word === blanks[targetIdx].answer) {
          qState.values[targetIdx] = word;
          qState.wrongSlot = -1;
          qState.wrongMsg = "";
          const nextOpen = blanks.findIndex((b, idx) => qState.values[idx] !== b.answer);
          qState.activeSlot = nextOpen === -1 ? targetIdx : nextOpen;
          if (nextOpen === -1) {
            state.subjSlash.statusByQid[card.questionId] = "slashed";
            delete state.bank.wrongBook[card.questionId];
            saveState();
          }
          render();
        } else {
          qState.wrongSlot = targetIdx;
          qState.wrongMsg = `✕ 「${word}」不是该空核心词（参考上方 5 秒口诀），再试一次！`;
          render();
        }
      };
    });

    const pn = document.getElementById("btn-ss-pass-next");
    if (pn) pn.onclick = () => advanceSubjCard(card.cardNo);
    const fz = document.getElementById("btn-ss-fuzzy");
    if (fz) {
      fz.onclick = () => {
        state.subjSlash.statusByQid[card.questionId] = "fuzzy";
        advanceSubjCard(card.cardNo);
      };
    }
    const kl = document.getElementById("btn-ss-kill");
    if (kl) {
      kl.onclick = () => {
        state.subjSlash.statusByQid[card.questionId] = "slashed";
        delete state.bank.wrongBook[card.questionId];
        advanceSubjCard(card.cardNo);
      };
    }
  }

  /* ==================== 视图 4：🎯 全库 648 题实战 / 背题 / 100分仿真模考 ==================== */
  function renderExamReport(deckStats) {
    const slot = document.getElementById("exam-report-slot");
    if (!slot) return;
    if (state.activeView !== "xjp_bank" || state.mode !== "exam" || !state.bank.examSubmitted) {
      slot.innerHTML = "";
      return;
    }
    slot.innerHTML = `
      <div class="exam-report-card">
        <div class="exam-report-head">
          <div>
            <h3 style="margin:0;font-size:18px;">📊 100分期末仿真模拟考 · 交卷诊断报告</h3>
            <p style="margin:4px 0 0;font-size:12.8px;color:var(--text-secondary);">用时 ${formatSec(state.bank.examElapsedSec)} · 全对 ${deckStats.correctCount} 题 · 部分对 ${deckStats.partialCount} 题 · 错题 ${deckStats.wrongCount} 题</p>
          </div>
          <div style="font-size:28px;font-weight:900;color:var(--accent-emerald);">${deckStats.earnedScore.toFixed(1)} <span style="font-size:14px;color:var(--text-secondary);">/ ${deckStats.maxDeckScore.toFixed(0)} 分</span></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn-primary btn-compact" id="btn-exam-redo">↻ 再抽一套新 100 分卷</button>
          <button type="button" class="btn-secondary btn-compact" id="btn-exam-wrong">⚑ 专刷本卷错题</button>
          <button type="button" class="btn-secondary btn-compact" id="btn-exam-exit">返回实战刷题</button>
        </div>
      </div>
    `;
    const r1 = document.getElementById("btn-exam-redo");
    if (r1) r1.onclick = () => startSimulationExam100();
    const r2 = document.getElementById("btn-exam-wrong");
    if (r2) {
      r2.onclick = () => {
        state.mode = "practice";
        buildDeck("wrong", true);
        saveState();
        render();
      };
    }
    const r3 = document.getElementById("btn-exam-exit");
    if (r3) {
      r3.onclick = () => {
        state.mode = "practice";
        buildDeck("all", false);
        saveState();
        render();
      };
    }
  }

  function renderBankQuestionCard() {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const b = state.bank;

    if (!b.deckIds.length) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:44px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">当前筛选范围内暂无题目</div>
          <p style="color:var(--text-secondary);margin-bottom:18px;">错题本暂为空，恭喜！可切回全库 648 题或随机抽查继续巩固。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btn-empty-all">🎯 返回全库 648 题</button>
            <button type="button" class="btn-secondary" id="btn-empty-exam">◷ 开启 100 分仿真模考</button>
          </div>
        </div>
      `;
      const ba = document.getElementById("btn-empty-all");
      if (ba) ba.onclick = () => { buildDeck("all", false); render(); };
      const be = document.getElementById("btn-empty-exam");
      if (be) be.onclick = () => startSimulationExam100();
      return;
    }

    const qId = b.deckIds[b.currentIndex];
    const q = Q_MAP.get(qId);
    const rec = getRecord(q);
    const isStudy = state.mode === "study";
    const isExamRunning = state.mode === "exam" && !b.examSubmitted;
    const showFeedback = isStudy || (!isExamRunning && rec.submitted) || (state.mode === "exam" && b.examSubmitted);
    const isStarred = Boolean(b.starred[q.id]);

    const optOrder = b.optionOrders[q.id] || window.ReviewGrader.generateOptionOrder(q);
    b.optionOrders[q.id] = optOrder;

    const typeTitle = TYPE_TITLE_MAP[q.type] || "试题";
    const shuffleBadge = q.type === "single" || q.type === "multiple"
      ? `<span class="badge-shuffle">⇄ 选项已随机洗牌</span>`
      : "";
    const pkObj = b.packNo > 0 ? SINGLE_PACKS.find((p) => p.packNo === b.packNo) : null;
    const packBadge = pkObj ? `<span class="badge-cat">${escapeHtml(pkObj.label)}</span>` : "";
    const examTimerBadge = isExamRunning
      ? `<span class="q-exam-timer-pill">⏱ <span id="card-exam-timer-val">${formatSec(b.examElapsedSec)}</span></span>`
      : "";

    let extraJumpHtml = "";
    if (FALSE_BY_QID.has(q.id)) {
      const fc = FALSE_BY_QID.get(q.id);
      extraJumpHtml = `<button type="button" class="q-tut-jump-btn" id="btn-q-to-false" data-target-fc="${fc.cardNo}">🔴 必错判断 #${fc.cardNo} 陷阱精讲</button>`;
    } else if (MULTI_BY_QID.has(q.id)) {
      const mc = MULTI_BY_QID.get(q.id);
      extraJumpHtml = `<button type="button" class="q-tut-jump-btn" id="btn-q-to-multi" data-target-mc="${mc.cardNo}">🧩 多选规律 #${mc.cardNo} 排雷卡</button>`;
    } else if (SUBJ_BY_QID.has(q.id)) {
      const sc = SUBJ_BY_QID.get(q.id);
      extraJumpHtml = `<button type="button" class="q-tut-jump-btn" id="btn-q-to-subj" data-target-sc="${sc.cardNo}">✍️ 去主观专场翻牌背口诀</button>`;
    }

    let materialHtml = "";
    if (q.material) {
      materialHtml = `
        <details class="xjp-material-fold" open>
          <summary>
            <span>📄 ${q.type === "essay" ? "官方评分标准" : "原卷题干材料"}</span>
            <span class="xjp-fold-action">点击折叠/展开</span>
          </summary>
          <div class="xjp-material-body">${escapeHtml(q.material)}</div>
        </details>
      `;
    }

    let bodyHtml = "";
    if (CHOICE_TYPES.has(q.type)) {
      const optMap = new Map((q.options || []).map((o) => [o.id, o]));
      const selSet = new Set(Array.isArray(rec.draft) ? rec.draft : []);
      const ansSet = new Set(q.answer || []);
      const displayLetters = ["A", "B", "C", "D", "E", "F"];
      const rowsHtml = optOrder
        .map((origId, dispIdx) => {
          const opt = optMap.get(origId);
          if (!opt) return "";
          const isSel = selSet.has(origId);
          const isAns = ansSet.has(origId);
          let cls = "option-row";
          let tagHtml = "";
          if (showFeedback) {
            if (!isExamRunning) cls += " is-locked";
            if (isAns && (q.type !== "multiple" || isSel || isStudy)) {
              cls += " state-correct";
              tagHtml = `<span class="opt-tag" style="background:var(--accent-emerald-soft);color:var(--accent-emerald);border:1px solid rgba(16,185,129,0.38);">✓ 正确答案</span>`;
            } else if (isAns && q.type === "multiple" && !isSel) {
              cls += " state-missed";
              tagHtml = `<span class="opt-tag" style="background:var(--accent-amber-soft);color:var(--accent-amber);border:1px solid rgba(245,158,11,0.38);">⚠ 漏选项</span>`;
            } else if (isSel && !isAns) {
              cls += " state-wrong";
              tagHtml = `<span class="opt-tag" style="background:var(--accent-coral-soft);color:var(--accent-coral);border:1px solid rgba(239,68,68,0.38);">✕ 你的错选</span>`;
            }
          } else if (isSel) {
            cls += " selected";
          }
          const keyTxt = q.type === "judge" ? (origId === "T" ? "✓" : "✕") : displayLetters[dispIdx] || origId;
          return `
            <button type="button" class="${cls}" data-opt-id="${origId}">
              <span class="opt-letter">${keyTxt}</span>
              <span class="opt-text">${escapeHtml(opt.text)}</span>
              ${tagHtml}
            </button>
          `;
        })
        .join("");

      const multiSubmitBtn = q.type === "multiple" && !isStudy && (!rec.submitted || isExamRunning)
        ? `<button type="button" class="btn-primary" id="btn-submit-multi" style="margin-top:10px;width:100%;">✓ 提交多选题答案${isExamRunning ? "（暂存）" : ""}</button>`
        : "";
      bodyHtml = `<div class="options-list">${rowsHtml}</div>${multiSubmitBtn}`;
    } else {
      const draftStr = String(rec.draft || "");
      const charCount = draftStr.trim().length;
      const lenMeterHtml = q.minChars
        ? `<div class="essay-len-meter ${charCount >= q.minChars ? "is-reached" : ""}" id="essay-len-meter">
             <span>📝 15分论述字数硬红线：当前 <strong id="essay-cur-chars">${charCount}</strong> / ${q.minChars} 字</span>
             <span>${charCount >= q.minChars ? "✓ 已达 14-15 分档字数要求" : `还差 ${q.minChars - charCount} 字`}</span>
           </div>`
        : "";

      bodyHtml = `
        <div class="short-answer-box">
          ${lenMeterHtml}
          <textarea id="short-answer-input" class="short-textarea" rows="${q.type === "essay" ? 9 : 5}" placeholder="在此闭卷默写你的答案要点（命中核心采分点即可获高分，或点下方「填入满分极简版」校验）..." ${isStudy ? "readonly" : ""}>${escapeHtml(draftStr)}</textarea>
          <div class="short-tools-row">
            <span style="font-size:12px;color:var(--text-muted);display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px;">
              当前字数：<strong id="short-char-count">${charCount}</strong> 字 · 满分 ${q.score.toFixed(1)} 分
              ${q.minChars ? `<span class="essay-inline-pill ${charCount >= q.minChars ? "is-reached" : ""}" id="essay-inline-pill">${charCount >= q.minChars ? `✓ 已达${q.minChars}字红线` : `差${q.minChars - charCount}字达标`}</span>` : ""}
            </span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="tut-mini-pill" id="btn-short-hint">❖ 提示口诀</button>
              <button type="button" class="tut-mini-pill active" id="btn-short-prefill">✦ 填入满分极简版</button>
              <button type="button" class="tut-mini-pill" id="btn-short-clear">↺ 清空重默</button>
            </div>
          </div>
          ${!isStudy ? `<button type="button" class="btn-primary" id="btn-grade-short" style="margin-top:8px;width:100%;">✓ ${isExamRunning ? "保存本题答案" : "智能评分诊断"}</button>` : ""}
        </div>
      `;
    }

    let feedbackHtml = "";
    if (showFeedback) {
      if (CHOICE_TYPES.has(q.type)) {
        const statusTitle = isStudy
          ? "📖 背题透视模式 · 已标绿正确答案"
          : rec.isFull
            ? `✓ 回答正确！(+${q.score.toFixed(1)} 分)`
            : `✕ 回答有误（已收录错题本）`;
        const statusCls = isStudy ? "is-study" : rec.isFull ? "is-correct" : "is-wrong";
        const trapHtml = q.isKeyFalse && q.trapWrong
          ? `<div class="trap-pair-row" style="margin:6px 0;"><span class="trap-chip-bad">❌ ${escapeHtml(q.trapWrong)}</span><span>→ 正确应为</span><span class="trap-chip-good">✅ ${escapeHtml(q.trapRight)}</span></div>`
          : "";
        const memHtml = q.memoryTip
          ? `<div class="q-memory-banner">⚡ ${escapeHtml(q.memoryTip)}</div>`
          : "";
        const homoSubjHtml = q.homologousSubj
          ? `<div class="q-homo-backlink"><span>🔗 同源大题：<strong>${escapeHtml(q.homologousSubj.origNo)} · ${escapeHtml(q.homologousSubj.title)}</strong></span><button type="button" class="tut-mini-pill" data-bank-homo-subj="${q.homologousSubj.cardNo}">去翻牌背口诀 →</button></div>`
          : "";
        feedbackHtml = `
          <div class="feedback-panel ${statusCls}">
            <div class="feedback-head">${statusTitle}</div>
            ${trapHtml}
            ${memHtml}
            ${homoSubjHtml}
            <div class="explanation-text">${escapeHtml(q.explanation || "")}</div>
          </div>
        `;
      } else {
        const kpList = (rec.keypointResults && rec.keypointResults.length ? rec.keypointResults : (q.keypoints || []).map((k) => ({ label: k.label, matched: isStudy })))
          .map((kp) => `<div class="kp-row ${kp.matched ? "is-hit" : "is-miss"}">${kp.matched ? "✓" : "○"} ${escapeHtml(kp.label)}</div>`)
          .join("");
        const headTxt = isStudy
          ? `📖 背题透视 · 满分 ${q.score.toFixed(1)} 分采分点全览`
          : rec.isFull
            ? `✓ 满分达成：${rec.score.toFixed(1)} / ${q.score.toFixed(1)} 分（贴合度 ${rec.similarityPct}%）`
            : `📝 智能评分：${rec.score.toFixed(1)} / ${q.score.toFixed(1)} 分（贴合度 ${rec.similarityPct}%）`;
        feedbackHtml = `
          <div class="feedback-panel ${isStudy || rec.isFull ? "is-correct" : "is-partial"}">
            <div class="feedback-head">${headTxt}</div>
            <div class="kp-list">${kpList}</div>
            <div class="slash-mnemonic-banner" style="margin-top:8px;">💡 速记口诀：${escapeHtml(q.memoryTip || "")}</div>
            <details class="xjp-material-fold" style="margin-top:8px;">
              <summary><span>📖 完整官方参考答案（点击展开对照）</span><span style="font-size:11.5px;color:var(--text-muted);">展开全文</span></summary>
              <div class="xjp-material-body">${escapeHtml(q.standardAnswer || "")}</div>
            </details>
          </div>
        `;
      }
    }

    const examSubmitBtn = isExamRunning
      ? `<button type="button" class="btn-primary" id="btn-submit-exam" style="background:var(--accent-coral);border-color:var(--accent-coral);color:#fff;">◷ 交卷评分</button>`
      : "";

    slot.innerHTML = `
      ${renderSprintQueueBannerHtml(q.id)}
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">${typeTitle} · ${escapeHtml(q.origNo)}（${q.score.toFixed(1)}分）</span>
            ${pkObj ? packBadge : `<span class="badge-cat">${escapeHtml(q.category)}</span>`}
            ${shuffleBadge}
            ${extraJumpHtml}
          </div>
          <div class="q-actions-top">
            ${examTimerBadge}
            <span style="font-size:12.5px;color:var(--text-secondary);white-space:nowrap;">第 ${b.currentIndex + 1} / ${b.deckIds.length} 题</span>
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" id="btn-star-current">${isStarred ? "★ 已收藏" : "☆ 收藏"}</button>
          </div>
        </div>

        ${materialHtml}
        <h2 class="q-stem">${escapeHtml(q.stem)}</h2>
        ${bodyHtml}
        ${feedbackHtml}

        <div class="q-footer-nav">
          <div class="nav-group nav-prev-next-group">
            <button type="button" class="btn-secondary" id="btn-prev-q" ${b.currentIndex === 0 ? "disabled" : ""}>← 上一题</button>
            <button type="button" class="btn-secondary" id="btn-next-q" ${b.currentIndex >= b.deckIds.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          <div class="nav-group">
            ${examSubmitBtn}
          </div>
        </div>
      </article>
    `;

    bindSprintQueueBannerEvents();
    const starBtn = document.getElementById("btn-star-current");
    if (starBtn) {
      starBtn.onclick = () => {
        if (b.starred[q.id]) delete b.starred[q.id];
        else b.starred[q.id] = true;
        saveState();
        render();
      };
    }
    const toFalse = document.getElementById("btn-q-to-false");
    if (toFalse) {
      toFalse.onclick = () => jumpToAnyItem("false_judge", Number(toFalse.getAttribute("data-target-fc")));
    }
    const toMulti = document.getElementById("btn-q-to-multi");
    if (toMulti) {
      toMulti.onclick = () => jumpToAnyItem("multi_rule", Number(toMulti.getAttribute("data-target-mc")));
    }
    const toSubj = document.getElementById("btn-q-to-subj");
    if (toSubj) {
      toSubj.onclick = () => jumpToAnyItem("subjective", Number(toSubj.getAttribute("data-target-sc")));
    }
    slot.querySelectorAll("[data-bank-homo-subj]").forEach((btn) => {
      btn.onclick = () => jumpToAnyItem("subjective", Number(btn.getAttribute("data-bank-homo-subj")));
    });

    if (CHOICE_TYPES.has(q.type) && !isStudy && (!rec.submitted || isExamRunning)) {
      slot.querySelectorAll("[data-opt-id]").forEach((btn) => {
        btn.onclick = () => {
          const oid = btn.getAttribute("data-opt-id");
          if (q.type === "multiple") {
            const s = new Set(Array.isArray(rec.draft) ? rec.draft : []);
            if (s.has(oid)) s.delete(oid);
            else s.add(oid);
            rec.draft = Array.from(s).sort();
            saveState();
            render();
          } else {
            rec.draft = [oid];
            if (!isExamRunning) evaluateQuestion(q);
            else saveState();
            render();
          }
        };
      });
      const sm = document.getElementById("btn-submit-multi");
      if (sm) {
        sm.onclick = () => {
          if (!Array.isArray(rec.draft) || !rec.draft.length) {
            showToast("请至少勾选 1 个选项");
            return;
          }
          if (!isExamRunning) evaluateQuestion(q);
          else {
            rec.submitted = true;
            saveState();
            showToast("已暂存本题答案");
          }
          render();
        };
      }
    }

    const ta = document.getElementById("short-answer-input");
    const autoResizeTa = (el) => {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${Math.min(460, Math.max(120, el.scrollHeight + 4))}px`;
    };
    if (ta) {
      autoResizeTa(ta);
      ta.oninput = () => {
        autoResizeTa(ta);
        rec.draft = ta.value;
        const len = ta.value.trim().length;
        const cnt = document.getElementById("short-char-count");
        if (cnt) cnt.textContent = String(len);
        if (q.minChars) {
          const m = document.getElementById("essay-len-meter");
          const c = document.getElementById("essay-cur-chars");
          const p = document.getElementById("essay-inline-pill");
          if (c) c.textContent = String(len);
          if (m) m.classList.toggle("is-reached", len >= q.minChars);
          if (p) {
            p.classList.toggle("is-reached", len >= q.minChars);
            p.textContent = len >= q.minChars ? `✓ 已达${q.minChars}字红线` : `差${q.minChars - len}字达标`;
          }
        }
        saveState();
      };
    }
    const hintBtn = document.getElementById("btn-short-hint");
    if (hintBtn) hintBtn.onclick = () => showToast(q.memoryTip || "紧扣核心采分词作答");
    const prefillBtn = document.getElementById("btn-short-prefill");
    if (prefillBtn) {
      prefillBtn.onclick = () => {
        rec.draft = q.quickRecite || q.standardAnswer || "";
        if (!isExamRunning) evaluateQuestion(q);
        else saveState();
        render();
      };
    }
    const clearBtn = document.getElementById("btn-short-clear");
    if (clearBtn) {
      clearBtn.onclick = () => {
        rec.draft = "";
        rec.submitted = false;
        rec.status = "unanswered";
        saveState();
        render();
      };
    }
    const gradeBtn = document.getElementById("btn-grade-short");
    if (gradeBtn) {
      gradeBtn.onclick = () => {
        if (!isExamRunning) evaluateQuestion(q);
        else {
          rec.submitted = true;
          saveState();
          showToast("已保存本题答案");
        }
        render();
      };
    }

    const prevQ = document.getElementById("btn-prev-q");
    if (prevQ) prevQ.onclick = () => { if (b.currentIndex > 0) { b.currentIndex -= 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
    const nextQ = document.getElementById("btn-next-q");
    if (nextQ) nextQ.onclick = () => { if (b.currentIndex < b.deckIds.length - 1) { b.currentIndex += 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };

    const subExam = document.getElementById("btn-submit-exam");
    if (subExam) {
      subExam.onclick = () => {
        stopExamTimer();
        b.deckIds.forEach((id) => {
          const item = Q_MAP.get(id);
          if (item) evaluateQuestion(item);
        });
        b.examSubmitted = true;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    }
  }

  /* ==================== 右侧抽屉目录矩阵 & 移动端单层四键拇指栏 ==================== */
  function setLegendWrongDot(isPositiveLocked) {
    const lw = document.getElementById("leg-wrong");
    if (lw && lw.previousElementSibling) {
      lw.previousElementSibling.classList.toggle("c-locked", Boolean(isPositiveLocked));
    }
  }

  function renderSidebarDrawer(metrics, deckStats) {
    const titleEl = document.getElementById("sidebar-matrix-title");
    const subHintEl = document.getElementById("sidebar-sub-hint");
    const matrixEl = document.getElementById("question-matrix");
    const jumpBar = document.getElementById("matrix-jump-bar");
    const breakdownEl = document.getElementById("stats-breakdown");
    const qaRandom = document.getElementById("qa-random20");
    const qaWrong = document.getElementById("qa-wrong");
    const qaShort = document.getElementById("qa-short");
    const qaReshuffle = document.getElementById("qa-reshuffle");
    const qaReset = document.getElementById("qa-reset-records");

    if (breakdownEl) {
      breakdownEl.innerHTML = `
        <div class="stat-line"><span>🔴 必错判断红榜 (37题)</span><strong>已斩 ${metrics.falseSlashed} / 37</strong></div>
        <div class="stat-line"><span>🧩 多选三层排雷 (106题)</span><strong>已斩 ${metrics.multiSlashed} / 106</strong></div>
        <div class="stat-line"><span>✍️ 主观大题闪电斩 (35题)</span><strong>已斩 ${metrics.subjSlashed} / 35</strong></div>
        <div class="stat-line"><span>🎯 单选题 8 包 (393题)</span><strong>已掌握 ${metrics.singleMastered} / 393</strong></div>
        <div class="stat-line"><span>✅ 判断全库去重 (114题)</span><strong>已掌握 ${metrics.judgeMastered} / 114</strong></div>
      `;
    }

    if (jumpBar) { jumpBar.style.display = "none"; jumpBar.innerHTML = ""; }

    if (state.activeView === "sprint_hub") {
      if (titleEl) titleEl.textContent = `习概 648 题 · 速通总表 (${metrics.totalMastered}/648)`;
      if (subHintEl) subHintEl.textContent = "点击直达 35 主观大题或 37 必错判断";
      document.getElementById("leg-correct").textContent = `已掌握 ${metrics.totalMastered}`;
      document.getElementById("leg-partial").textContent = `大题 ${metrics.subjSlashed}/35`;
      setLegendWrongDot(true);
      document.getElementById("leg-wrong").textContent = `秒杀 ${metrics.killDone}/143`;
      document.getElementById("leg-unans").textContent = `待攻克 ${metrics.totalTodo}`;

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = SUBJ_CARDS.map((c) => {
        const st = getSubjCardStatus(c);
        const cls = st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : "";
        return `
          <button type="button" class="tut-dir-item ${cls}" data-dir-subj="${c.cardNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">${escapeHtml(c.origNo)} · ${escapeHtml(c.title)}</span>
              <span class="tut-dir-sub">${escapeHtml(c.groupLabel)} · ${escapeHtml(c.mnemonic)}</span>
            </div>
            <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待背"}</span>
          </button>
        `;
      }).join("");
      matrixEl.querySelectorAll("[data-dir-subj]").forEach((b) => {
        b.onclick = () => {
          state.activeView = "subjective_slash";
          state.subjSlash.cardNo = Number(b.getAttribute("data-dir-subj"));
          closeSheet();
          saveState();
          render();
        };
      });
      if (qaRandom) qaRandom.textContent = "◷ 仿真100分模考";
      if (qaWrong) qaWrong.textContent = "🔴 专杀 37 必错判断";
      if (qaShort) qaShort.textContent = "✍️ 专斩 35 主观大题";
      if (qaReshuffle) qaReshuffle.textContent = "📜 考前15分钟一页纸";
      if (qaReset) qaReset.textContent = "✕ 重置全站学习进度";
      return;
    }

    if (state.activeView === "objective_kill") {
      matrixEl.classList.add("is-tutorial-list");
      if (state.objKill.subTab === "false_judge") {
        if (titleEl) titleEl.textContent = `37道必错判断 · 目录 (${metrics.falseSlashed}/37)`;
        if (subHintEl) subHintEl.textContent = "记牢这 37 道陷阱词 = 114 道判断稳拿满分";
        document.getElementById("leg-correct").textContent = `已斩 ${metrics.falseSlashed}`;
        document.getElementById("leg-partial").textContent = `二刷 ${metrics.falseFuzzy}`;
        setLegendWrongDot(true);
        document.getElementById("leg-wrong").textContent = `全判 114`;
        document.getElementById("leg-unans").textContent = `待背 ${metrics.falseTodo}`;

        matrixEl.innerHTML = FALSE_CARDS.map((c) => {
          const st = getFalseCardStatus(c);
          const isCur = c.cardNo === state.objKill.falseCardNo;
          const cls = [isCur ? "is-current" : "", st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""].filter(Boolean).join(" ");
          const hideSpoiler = state.objKill.falseMaskTrap && st !== "slashed" && !state.objKill.falseRevealed[c.questionId];
          const subLine = hideSpoiler
            ? `🔒 闭卷防剧透 · ${escapeHtml(c.category)}（判题后解锁纠错词）`
            : `❌ ${escapeHtml(c.wrongPhrase)} → ✅ ${escapeHtml(c.rightPhrase)}`;
          return `
            <button type="button" class="tut-dir-item ${cls}" data-dir-fj="${c.cardNo}">
              <div class="tut-dir-left">
                <span class="tut-dir-title">#${String(c.cardNo).padStart(2, "0")} · ${escapeHtml(c.stem)}</span>
                <span class="tut-dir-sub">${subLine}</span>
              </div>
              <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待背"}</span>
            </button>
          `;
        }).join("");
        matrixEl.querySelectorAll("[data-dir-fj]").forEach((b) => {
          b.onclick = () => {
            state.objKill.falseFilter = "all";
            state.objKill.falseCardNo = Number(b.getAttribute("data-dir-fj"));
            closeSheet();
            render();
          };
        });
        const curFjEl = matrixEl.querySelector(".tut-dir-item.is-current");
        if (curFjEl) curFjEl.scrollIntoView({ block: "nearest" });
      } else {
        const grpFilter = state.objKill.multiGroupFilter;
        const grpPool = grpFilter === "all" ? MULTI_CARDS : MULTI_CARDS.filter((c) => c.multiGroup === grpFilter);
        let grpSlashed = 0, grpFuzzy = 0;
        grpPool.forEach((c) => {
          const s = getMultiCardStatus(c);
          if (s === "slashed") grpSlashed += 1;
          else if (s === "fuzzy") grpFuzzy += 1;
        });
        const grpTodo = Math.max(0, grpPool.length - grpSlashed);
        const filteredMr = getFilteredMultiCards();
        const dirMrList = filteredMr.length ? filteredMr : grpPool;
        const grpTitleMap = { all: "106道多选规律", two: "6道精选两项", drop1: "54道排1雷", all4: "46道全选ABCD" };
        const dirLabel = grpTitleMap[grpFilter] || "106道多选规律";
        if (titleEl) titleEl.textContent = `${dirLabel} · 目录 (${grpSlashed}/${grpPool.length})`;
        if (subHintEl) subHintEl.textContent = state.objKill.multiMaskRule ? "闭卷排雷模式已隐藏剧透标签 · 斩题即解锁" : "按 6 两选 → 54 排1雷 → 46 全选 排序";
        document.getElementById("leg-correct").textContent = `已斩 ${grpSlashed}`;
        document.getElementById("leg-partial").textContent = `二刷 ${grpFuzzy}`;
        setLegendWrongDot(true);
        document.getElementById("leg-wrong").textContent = `本组 ${grpPool.length}`;
        document.getElementById("leg-unans").textContent = `待背 ${grpTodo}`;

        matrixEl.innerHTML = dirMrList.map((c) => {
          const st = getMultiCardStatus(c);
          const isCur = c.cardNo === state.objKill.multiCardNo;
          const cls = [isCur ? "is-current" : "", st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""].filter(Boolean).join(" ");
          const trial = state.objKill.multiTrial[c.questionId] || {};
          const hideRuleSpoiler = state.objKill.multiMaskRule && st !== "slashed" && !trial.checked && !state.objKill.multiRevealed[c.questionId];
          const subTxt = hideRuleSpoiler
            ? `🔒 闭卷排雷待斩 · ${escapeHtml(c.category)}`
            : `${escapeHtml(c.ruleTag)} · ${escapeHtml(c.category)}`;
          return `
            <button type="button" class="tut-dir-item ${cls}" data-dir-mr="${c.cardNo}">
              <div class="tut-dir-left">
                <span class="tut-dir-title">#${String(c.cardNo).padStart(3, "0")} · ${escapeHtml(c.stem)}</span>
                <span class="tut-dir-sub">${subTxt}</span>
              </div>
              <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待背"}</span>
            </button>
          `;
        }).join("");
        matrixEl.querySelectorAll("[data-dir-mr]").forEach((b) => {
          b.onclick = () => {
            state.objKill.multiCardNo = Number(b.getAttribute("data-dir-mr"));
            closeSheet();
            render();
          };
        });
        const curMrEl = matrixEl.querySelector(".tut-dir-item.is-current");
        if (curMrEl) curMrEl.scrollIntoView({ block: "nearest" });
      }
      if (qaRandom) qaRandom.textContent = "🔴 切至 37 必错判断";
      if (qaWrong) qaWrong.textContent = "🧩 切至 106 多选规律";
      if (qaShort) qaShort.textContent = "✍️ 切至 35 主观大题";
      if (qaReshuffle) qaReshuffle.textContent = "📜 考前15分钟一页纸";
      if (qaReset) qaReset.textContent = "✕ 清空客观秒杀进度";
      return;
    }

    if (state.activeView === "subjective_slash") {
      if (titleEl) titleEl.textContent = `35道主观大题 · 目录 (${metrics.subjSlashed}/35)`;
      if (subHintEl) subHintEl.textContent = "25 简答 + 9 材料分析 + 1 压轴论述(15分)";
      document.getElementById("leg-correct").textContent = `已斩 ${metrics.subjSlashed}`;
      document.getElementById("leg-partial").textContent = `二刷 ${metrics.subjFuzzy}`;
      setLegendWrongDot(true);
      document.getElementById("leg-wrong").textContent = `材料 ${metrics.subjByType.material.done}/9`;
      document.getElementById("leg-unans").textContent = `待背 ${metrics.subjTodo}`;

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = SUBJ_CARDS.map((c) => {
        const st = getSubjCardStatus(c);
        const isCur = c.cardNo === state.subjSlash.cardNo;
        const cls = [isCur ? "is-current" : "", st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""].filter(Boolean).join(" ");
        return `
          <button type="button" class="tut-dir-item ${cls}" data-dir-ss="${c.cardNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">${escapeHtml(c.origNo)} · ${escapeHtml(c.title)}</span>
              <span class="tut-dir-sub">${escapeHtml(c.groupLabel)} · 口诀：${escapeHtml(c.mnemonic)}</span>
            </div>
            <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待背"}</span>
          </button>
        `;
      }).join("");
      matrixEl.querySelectorAll("[data-dir-ss]").forEach((b) => {
        b.onclick = () => {
          state.subjSlash.statusFilter = "all";
          state.subjSlash.typeFilter = "all";
          state.subjSlash.cardNo = Number(b.getAttribute("data-dir-ss"));
          closeSheet();
          render();
        };
      });
      if (qaRandom) qaRandom.textContent = `⚠ 专刷二刷池 (${metrics.subjFuzzy})`;
      if (qaWrong) qaWrong.textContent = `○ 专刷未斩大题 (${metrics.subjTotal - metrics.subjSlashed})`;
      if (qaShort) qaShort.textContent = "🎯 去全库闭卷模拟考";
      if (qaReshuffle) qaReshuffle.textContent = state.subjSlash.maskKw ? "👁 默认展开采分词" : "🙈 默认遮住采分词";
      if (qaReset) qaReset.textContent = "✕ 清空 35 主观大题进度";
      return;
    }

    // 4. 全库答题卡编号矩阵（自动限幅渲染当前附近窗口或全量，648题极速渲染）
    matrixEl.classList.remove("is-tutorial-list");
    if (titleEl) titleEl.textContent = `全库答题卡 (${deckStats.answeredCount}/${deckStats.deckTotal})`;
    if (subHintEl) subHintEl.textContent = "点击题号直达 · 绿=正确 琥=部分 红=错题";
    document.getElementById("leg-correct").textContent = `正确 ${deckStats.correctCount}`;
    document.getElementById("leg-partial").textContent = `部分 ${deckStats.partialCount}`;
    setLegendWrongDot(false);
    document.getElementById("leg-wrong").textContent = `错题 ${deckStats.wrongCount}`;
    document.getElementById("leg-unans").textContent = `未答 ${deckStats.unansweredCount}`;

    const deck = state.bank.deckIds;
    const isExamLive = state.mode === "exam" && !state.bank.examSubmitted;
    matrixEl.innerHTML = deck
      .map((id, idx) => {
        const q = Q_MAP.get(id);
        const rec = state.bank.records[id];
        const mastered = isQuestionMastered(q);
        const starred = Boolean(state.bank.starred[id]);
        let stCls = "";
        if (isExamLive) {
          const hasDraft = rec && (Array.isArray(rec.draft) ? rec.draft.length > 0 : String(rec.draft || "").trim().length > 0);
          if (hasDraft) stCls = "m-answered-exam";
        } else if (rec && rec.submitted) {
          stCls = rec.status === "correct" ? "m-correct" : rec.status === "partial" ? "m-partial" : "m-wrong";
        } else if (mastered) {
          stCls = "m-correct";
        }
        const starHtml = starred ? `<span class="cell-star">★</span>` : "";
        return `<button type="button" class="matrix-cell ${stCls} ${idx === state.bank.currentIndex ? "m-current" : ""}" data-cell-idx="${idx}">${idx + 1}${starHtml}</button>`;
      })
      .join("");

    matrixEl.querySelectorAll("[data-cell-idx]").forEach((b) => {
      b.onclick = () => {
        state.bank.currentIndex = Number(b.getAttribute("data-cell-idx"));
        closeSheet();
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });

    if (qaRandom) qaRandom.textContent = "🎲 随机抽查 20 题";
    if (qaWrong) qaWrong.textContent = `⚑ 专刷错题本 (${metrics.wrongCount})`;
    if (qaShort) qaShort.textContent = "✍️ 抽查 5 道大题";
    if (qaReshuffle) qaReshuffle.textContent = "↻ 重排题序与选项";
    if (qaReset) qaReset.textContent = "✕ 清空全库作答记录";
  }

  function renderMobileThumbBar(metrics) {
    const prevBtn = document.getElementById("m-btn-prev");
    const nextBtn = document.getElementById("m-btn-next");
    const sheetBtn = document.getElementById("m-btn-sheet");
    const actBtn = document.getElementById("m-btn-action");
    const prevLbl = document.getElementById("m-prev-label");
    const nextLbl = document.getElementById("m-next-label");
    const prevIco = document.getElementById("m-prev-ico");
    const nextIco = document.getElementById("m-next-ico");
    const sheetLbl = document.getElementById("m-sheet-label");
    const actLbl = document.getElementById("m-action-label");
    if (!prevBtn || !nextBtn || !sheetBtn || !actBtn) return;

    prevBtn.disabled = false;
    nextBtn.disabled = false;
    actBtn.disabled = false;
    actBtn.className = "thumb-btn thumb-action-main";

    if (state.activeView === "sprint_hub") {
      if (prevIco) prevIco.textContent = "🎲";
      if (prevLbl) prevLbl.textContent = "模考";
      if (nextIco) nextIco.textContent = state.hub.subView === "onepager" ? "📖" : "📜";
      if (nextLbl) nextLbl.textContent = state.hub.subView === "onepager" ? "作战盘" : "一页纸";
      if (sheetLbl) sheetLbl.textContent = `总表 ${metrics.totalMastered}/${metrics.totalQuestions}`;
      actBtn.classList.add("is-emerald");
      if (actLbl) actLbl.textContent = "▶ 一键续刷";
      prevBtn.onclick = () => startSimulationExam100();
      nextBtn.onclick = () => {
        state.hub.subView = state.hub.subView === "onepager" ? "roadmap" : "onepager";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
      actBtn.onclick = () => launchSmartContinue(metrics);
      return;
    }

    if (prevIco) prevIco.textContent = "←";
    if (nextIco) nextIco.textContent = "→";

    if (state.activeView === "objective_kill") {
      if (state.objKill.subTab === "false_judge") {
        const list = getFilteredFalseCards();
        const card = getCurrentFalseCard();
        const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
        if (prevLbl) prevLbl.textContent = "上一题";
        if (nextLbl) nextLbl.textContent = "下一题";
        if (sheetLbl) sheetLbl.textContent = card ? `目录 ${card.cardNo}/37` : `目录 37`;
        prevBtn.disabled = pos <= 0;
        nextBtn.disabled = pos === -1 || pos >= list.length - 1;
        prevBtn.onclick = () => { if (pos > 0) { state.objKill.falseCardNo = list[pos - 1].cardNo; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
        nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.objKill.falseCardNo = list[pos + 1].cardNo; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
        actBtn.classList.add("is-emerald");
        if (!card) {
          if (actLbl) actLbl.textContent = "看全37";
          actBtn.onclick = () => { state.objKill.falseFilter = "all"; render(); };
        } else {
          const isSlashed = getFalseCardStatus(card) === "slashed";
          if (actLbl) actLbl.textContent = isSlashed ? "✓ 已斩(撤回)" : "✓ 秒懂斩掉";
          actBtn.onclick = () => {
            if (isSlashed) {
              delete state.objKill.falseStatusByQid[card.questionId];
              saveState();
              render();
            } else {
              state.objKill.falseStatusByQid[card.questionId] = "slashed";
              advanceObjKillCard("false", card.cardNo);
            }
          };
        }
      } else {
        const list = getFilteredMultiCards();
        const card = getCurrentMultiCard();
        const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
        if (prevLbl) prevLbl.textContent = "上一题";
        if (nextLbl) nextLbl.textContent = "下一题";
        if (sheetLbl) sheetLbl.textContent = list.length ? `目录 ${pos >= 0 ? pos + 1 : 1}/${list.length}` : `目录 0`;
        prevBtn.disabled = pos <= 0;
        nextBtn.disabled = pos === -1 || pos >= list.length - 1;
        prevBtn.onclick = () => { if (pos > 0) { state.objKill.multiCardNo = list[pos - 1].cardNo; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
        nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.objKill.multiCardNo = list[pos + 1].cardNo; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
        actBtn.classList.add("is-emerald");
        if (!card) {
          if (actLbl) actLbl.textContent = "看全106";
          actBtn.onclick = () => { state.objKill.multiStatusFilter = "all"; state.objKill.multiGroupFilter = "all"; render(); };
        } else {
          const isSlashed = getMultiCardStatus(card) === "slashed";
          if (actLbl) actLbl.textContent = isSlashed ? "✓ 已斩(撤回)" : "✓ 秒懂斩掉";
          actBtn.onclick = () => {
            if (isSlashed) {
              delete state.objKill.multiStatusByQid[card.questionId];
              saveState();
              render();
            } else {
              state.objKill.multiStatusByQid[card.questionId] = "slashed";
              advanceObjKillCard("multi", card.cardNo);
            }
          };
        }
      }
      return;
    }

    if (state.activeView === "subjective_slash") {
      const list = getFilteredSubjCards();
      const card = getCurrentSubjCard();
      const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
      if (prevLbl) prevLbl.textContent = "上一题";
      if (nextLbl) nextLbl.textContent = "下一题";
      if (sheetLbl) sheetLbl.textContent = card ? `目录 ${card.cardNo}/35` : `目录 35`;
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos === -1 || pos >= list.length - 1;
      prevBtn.onclick = () => { if (pos > 0) { state.subjSlash.cardNo = list[pos - 1].cardNo; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
      nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.subjSlash.cardNo = list[pos + 1].cardNo; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
      actBtn.classList.add("is-emerald");
      if (!card) {
        if (actLbl) actLbl.textContent = "看全35";
        actBtn.onclick = () => { state.subjSlash.statusFilter = "all"; state.subjSlash.typeFilter = "all"; render(); };
      } else {
        const isSlashed = getSubjCardStatus(card) === "slashed";
        if (actLbl) actLbl.textContent = isSlashed ? "✓ 已斩(撤回)" : "✓ 秒懂斩掉";
        actBtn.onclick = () => {
          if (isSlashed) {
            delete state.subjSlash.statusByQid[card.questionId];
            saveState();
            render();
          } else {
            state.subjSlash.statusByQid[card.questionId] = "slashed";
            advanceSubjCard(card.cardNo);
          }
        };
      }
      return;
    }

    // 4. 全库刷题拇指栏
    const b = state.bank;
    if (prevLbl) prevLbl.textContent = "上一题";
    if (nextLbl) nextLbl.textContent = "下一题";
    if (sheetLbl) sheetLbl.textContent = b.deckIds.length ? `卡 ${b.currentIndex + 1}/${b.deckIds.length}` : "答题卡";
    prevBtn.disabled = b.currentIndex <= 0;
    nextBtn.disabled = b.currentIndex >= b.deckIds.length - 1;
    prevBtn.onclick = () => { if (b.currentIndex > 0) { b.currentIndex -= 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
    nextBtn.onclick = () => { if (b.currentIndex < b.deckIds.length - 1) { b.currentIndex += 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };

    const q = b.deckIds.length ? Q_MAP.get(b.deckIds[b.currentIndex]) : null;
    if (state.mode === "exam" && !b.examSubmitted) {
      if (actLbl) actLbl.textContent = "◷ 交卷评分";
      actBtn.onclick = () => {
        const sub = document.getElementById("btn-submit-exam");
        if (sub) sub.click();
      };
    } else if (q && SUBJECTIVE_TYPES.has(q.type) && state.mode !== "study") {
      actBtn.classList.add("is-emerald");
      if (actLbl) actLbl.textContent = "✓ 智能评分";
      actBtn.onclick = () => {
        const gb = document.getElementById("btn-grade-short");
        if (gb) gb.click();
      };
    } else if (q && q.type === "multiple" && state.mode !== "study") {
      actBtn.classList.add("is-emerald");
      if (actLbl) actLbl.textContent = "✓ 提交多选";
      actBtn.onclick = () => {
        const sb = document.getElementById("btn-submit-multi");
        if (sb) sb.click();
      };
    } else {
      if (actLbl) actLbl.textContent = state.mode === "study" ? "切回实战" : "背题透视";
      actBtn.onclick = () => {
        state.mode = state.mode === "study" ? "practice" : "study";
        saveState();
        render();
      };
    }
  }

  /* ==================== 抽屉、iOS 离线中心与跨端同步 ==================== */
  function openSheet() {
    hideToast();
    const drawer = document.getElementById("answer-sheet-drawer");
    const bd = document.getElementById("sheet-backdrop");
    if (drawer) drawer.classList.add("open");
    if (bd) {
      bd.classList.add("open");
      bd.setAttribute("aria-hidden", "false");
    }
    document.body.classList.add("sheet-open");
    document.body.style.overflow = "hidden";
  }

  function closeSheet() {
    const drawer = document.getElementById("answer-sheet-drawer");
    const bd = document.getElementById("sheet-backdrop");
    if (drawer) drawer.classList.remove("open");
    if (bd) {
      bd.classList.remove("open");
      bd.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("sheet-open");
    document.body.style.overflow = "";
  }

  function renderQrModalUrl() {
    const qrBox = document.getElementById("ios-qr-svg-box");
    const urlInput = document.getElementById("ios-qr-url-input");
    const pillsEl = document.getElementById("ios-url-pills");
    const curUrl = state.selectedLanUrl || (location.protocol.startsWith("http") ? location.href.split("#")[0] : "https://pengxingrui4-lab.github.io/linux-exam-review/");
    if (urlInput) urlInput.value = curUrl;
    if (qrBox && window.QRCodeSVG && typeof window.QRCodeSVG.toSvg === "function") {
      try {
        qrBox.innerHTML = window.QRCodeSVG.toSvg(curUrl, { margin: 3, fg: "#0b111a", bg: "#ffffff" });
      } catch (_) {
        qrBox.innerHTML = '<div style="padding:20px;font-size:12px;color:#64748b;">二维码生成就绪</div>';
      }
    }
    if (pillsEl) {
      const urls = state.lanUrls.length ? state.lanUrls : [curUrl];
      pillsEl.innerHTML = urls
        .map((u, idx) => `<button type="button" class="qr-chan-pill ${u === curUrl ? "active" : ""}" data-qr-u="${escapeHtml(u)}">${idx === 0 ? "推荐地址" : `通道 ${idx + 1}`}</button>`)
        .join("");
      pillsEl.querySelectorAll("[data-qr-u]").forEach((b) => {
        b.onclick = () => {
          state.selectedLanUrl = b.getAttribute("data-qr-u");
          renderQrModalUrl();
        };
      });
    }
  }

  function openIosModal(tab) {
    hideToast();
    state.iosModalTab = tab || state.iosModalTab || "connect";
    const bd = document.getElementById("ios-modal-backdrop");
    if (bd) bd.style.display = "flex";
    switchIosModalTab(state.iosModalTab);
    renderQrModalUrl();
  }

  function closeIosModal() {
    const bd = document.getElementById("ios-modal-backdrop");
    if (bd) bd.style.display = "none";
  }

  function switchIosModalTab(tab) {
    state.iosModalTab = tab;
    document.querySelectorAll("[data-ios-tab]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-ios-tab") === tab));
    ["connect", "sync", "portable"].forEach((k) => {
      const p = document.getElementById(`ios-pane-${k}`);
      if (p) p.style.display = k === tab ? "" : "none";
    });
  }

  function exportSyncCode() {
    const compact = {
      v: 1,
      fs: state.objKill.falseStatusByQid,
      ms: state.objKill.multiStatusByQid,
      ss: state.subjSlash.statusByQid,
      em: state.bank.everMastered,
      wb: state.bank.wrongBook,
      st: state.bank.starred
    };
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
    const code = SYNC_PREFIX + b64;
    const ta = document.getElementById("ios-sync-textarea");
    const fb = document.getElementById("ios-sync-feedback");
    if (ta) ta.value = code;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    if (fb) fb.textContent = "✓ 已生成并复制习概进度码，粘贴到另一台设备即可同步！";
    hideToast();
  }

  function importSyncCode() {
    const ta = document.getElementById("ios-sync-textarea");
    const fb = document.getElementById("ios-sync-feedback");
    const raw = String(ta ? ta.value : "").trim();
    if (!raw.startsWith(SYNC_PREFIX)) {
      if (fb) fb.textContent = "✕ 无效进度码：请粘贴以 XJSYNC1: 开头的同步码。";
      return;
    }
    try {
      const obj = JSON.parse(decodeURIComponent(escape(atob(raw.slice(SYNC_PREFIX.length)))));
      Object.assign(state.objKill.falseStatusByQid, obj.fs || {});
      Object.assign(state.objKill.multiStatusByQid, obj.ms || {});
      Object.assign(state.subjSlash.statusByQid, obj.ss || {});
      Object.assign(state.bank.everMastered, obj.em || {});
      Object.assign(state.bank.wrongBook, obj.wb || {});
      Object.assign(state.bank.starred, obj.st || {});
      saveState();
      render();
      if (fb) fb.textContent = "✓ 习概学习进度已合并导入！";
      hideToast();
    } catch (_) {
      if (fb) fb.textContent = "✕ 进度码解析失败，请确认粘贴完整。";
    }
  }

  /* ==================== 全库 648 题关键词与易混题眼秒搜器 + 横向渐隐遮罩 + 键盘快捷键 ==================== */
  const SEARCH_HOT_WORDS = ["四梁八柱", "根本方向", "本质特征", "首要任务", "2035", "政治安全", "第一动力", "自我革命"];

  function highlightMatchHtml(text, kw) {
    const raw = String(text || "");
    if (!kw) return escapeHtml(raw);
    const escKw = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escKw})`, "gi");
    return raw
      .split(re)
      .map((part, idx) => (idx % 2 === 1 ? `<mark class="search-hl">${escapeHtml(part)}</mark>` : escapeHtml(part)))
      .join("");
  }

  function openSearchModal(presetKw) {
    hideToast();
    state.search.open = true;
    if (typeof presetKw === "string") state.search.query = presetKw;
    const bd = document.getElementById("search-modal-backdrop");
    if (bd) bd.style.display = "flex";
    const inp = document.getElementById("global-search-input");
    if (inp) {
      inp.value = state.search.query || "";
      setTimeout(() => inp.focus(), 40);
    }
    renderSearchModalResults();
  }

  function closeSearchModal() {
    state.search.open = false;
    const bd = document.getElementById("search-modal-backdrop");
    if (bd) bd.style.display = "none";
  }

  function renderSearchModalResults() {
    const hotBox = document.getElementById("search-hot-chips");
    const tabsBox = document.getElementById("search-type-tabs");
    const listBox = document.getElementById("search-results-list");
    const clrBtn = document.getElementById("btn-clear-search");
    const inp = document.getElementById("global-search-input");
    if (!listBox) return;

    const kw = String(state.search.query || "").trim();
    if (clrBtn) clrBtn.style.display = kw ? "" : "none";

    if (hotBox) {
      hotBox.innerHTML = `<span style="font-size:11.5px;color:var(--text-muted);font-weight:700;">高频易混对比：</span>` +
        SEARCH_HOT_WORDS.map((w) => `<button type="button" class="search-hot-chip ${kw === w ? "active" : ""}" data-hot-kw="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join("");
      hotBox.querySelectorAll("[data-hot-kw]").forEach((b) => {
        b.onclick = () => {
          const nextW = b.getAttribute("data-hot-kw");
          state.search.query = state.search.query === nextW ? "" : nextW;
          if (inp) inp.value = state.search.query;
          renderSearchModalResults();
        };
      });
    }

    const tf = state.search.typeFilter || "all";
    const matchedAll = [];
    const kwLower = kw.toLowerCase();

    (SUBJECT.questions || []).forEach((q) => {
      const fc = FALSE_BY_QID.get(q.id);
      const mc = MULTI_BY_QID.get(q.id);
      const sc = SUBJ_BY_QID.get(q.id);
      const optStr = (q.options || []).map((o) => o.text).join(" ");
      const hay = `${q.origNo} ${q.stem} ${optStr} ${q.memoryTip || ""} ${q.explanation || ""} ${fc ? `${fc.wrongPhrase} ${fc.rightPhrase} ${fc.explain}` : ""} ${mc ? `${mc.ruleTag} ${mc.ruleTip}` : ""} ${sc ? `${sc.mnemonic} ${sc.fullScoreMini}` : ""}`.toLowerCase();
      if (kwLower && !hay.includes(kwLower)) return;

      let bucket = "other";
      if (fc) bucket = "false37";
      else if (mc) bucket = "multi106";
      else if (sc) bucket = "subj35";
      else if (q.type === "single") bucket = "single393";

      matchedAll.push({ q, fc, mc, sc, bucket });
    });

    const orderRank = { false37: 1, subj35: 2, multi106: 3, single393: 4, other: 5 };
    matchedAll.sort((a, b) => (orderRank[a.bucket] - orderRank[b.bucket]) || (a.q.id - b.q.id));

    const cntBy = {
      all: matchedAll.length,
      false37: matchedAll.filter((x) => x.bucket === "false37").length,
      subj35: matchedAll.filter((x) => x.bucket === "subj35").length,
      multi106: matchedAll.filter((x) => x.bucket === "multi106").length,
      single393: matchedAll.filter((x) => x.bucket === "single393").length
    };

    if (tabsBox) {
      const tDefs = [
        { k: "all", t: `全部 (${cntBy.all})` },
        { k: "false37", t: `🔴 必错 (${cntBy.false37})` },
        { k: "subj35", t: `✍️ 大题 (${cntBy.subj35})` },
        { k: "multi106", t: `🧩 多选 (${cntBy.multi106})` },
        { k: "single393", t: `🎯 单选 (${cntBy.single393})` }
      ];
      tabsBox.innerHTML = tDefs
        .map((d) => `<button type="button" class="search-hot-chip ${tf === d.k ? "active" : ""}" data-srch-tf="${d.k}">${d.t}</button>`)
        .join("");
      tabsBox.querySelectorAll("[data-srch-tf]").forEach((b) => {
        b.onclick = () => {
          state.search.typeFilter = b.getAttribute("data-srch-tf");
          renderSearchModalResults();
        };
      });
    }

    const filtered = tf === "all" ? matchedAll : matchedAll.filter((x) => x.bucket === tf);
    if (!filtered.length) {
      listBox.innerHTML = `<div style="text-align:center;padding:34px 12px;color:var(--text-muted);font-size:13.5px;">未搜到含「${escapeHtml(kw)}」的题目，试试点上方高频易混词或缩短关键词。</div>`;
      return;
    }

    const shown = filtered.slice(0, 45);
    listBox.innerHTML = shown
      .map(({ q, fc, mc, sc }) => {
        let badge = `🎯 ${q.origNo}`;
        let jumpKind = "bank";
        let jumpNo = q.id;
        let tipLine = q.memoryTip || q.explanation || "";
        if (fc) {
          badge = `🔴 必错判断 #${fc.cardNo}`;
          jumpKind = "false_judge";
          jumpNo = fc.cardNo;
          tipLine = `❌ 陷阱「${fc.wrongPhrase}」→ ✅ 正话「${fc.rightPhrase}」｜${fc.explain}`;
        } else if (sc) {
          badge = `✍️ ${sc.origNo} (${sc.score}分)`;
          jumpKind = "subjective";
          jumpNo = sc.cardNo;
          tipLine = `💡 5秒口诀：${sc.mnemonic}`;
        } else if (mc) {
          badge = `🧩 ${mc.origNo} · ${mc.ruleTag}`;
          jumpKind = "multi_rule";
          jumpNo = mc.cardNo;
          tipLine = `💡 ${mc.ruleTip}`;
        } else if (q.type === "judge") {
          badge = `✅ ${q.origNo} (正确)`;
        }
        const done = isQuestionMastered(q);
        return `
          <div class="search-res-item">
            <div class="search-res-top">
              <div class="search-res-badges">
                <span class="tut-family-pill">${escapeHtml(badge)}</span>
                <span class="tut-tag-pill">${escapeHtml(q.category)}</span>
                ${done ? `<span class="tut-tag-pill is-mastered">✓ 已掌握</span>` : ""}
              </div>
              <button type="button" class="onepager-jump-btn" data-srch-kind="${jumpKind}" data-srch-no="${jumpNo}" data-srch-qid="${q.id}">直达精练 →</button>
            </div>
            <div class="search-res-stem">${highlightMatchHtml(q.stem, kw)}</div>
            <div class="search-res-tip">${highlightMatchHtml(tipLine, kw)}</div>
          </div>
        `;
      })
      .join("") + (filtered.length > 45 ? `<div style="text-align:center;font-size:12px;color:var(--text-muted);padding:6px;">已展示前 45 条高相关结果（共 ${filtered.length} 条），继续输入可精准收窄</div>` : "");

    listBox.querySelectorAll("[data-srch-qid]").forEach((b) => {
      b.onclick = () => {
        state.sprintQueue = null;
        jumpToAnyItem(
          b.getAttribute("data-srch-kind"),
          b.getAttribute("data-srch-no"),
          b.getAttribute("data-srch-qid")
        );
      };
    });
  }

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
      el.classList.toggle("fade-left", !atLeft && atRight);
      el.classList.toggle("fade-right", atLeft && !atRight);
      el.classList.toggle("fade-both", !atLeft && !atRight);
    };
    if (!el._fadeBound) {
      el._fadeBound = true;
      el.addEventListener("scroll", updateMask, { passive: true });
    }
    updateMask();
  }

  /* ==================== 全局事件绑定与主渲染入口 ==================== */
  function render() {
    syncThemeAndAccent();
    const metrics = computeMetrics();
    const deckStats = computeDeckStats();
    renderTopNav(metrics);
    renderHeaderPills(metrics);
    renderControlBar(metrics);
    renderExamReport(deckStats);

    if (state.activeView === "sprint_hub") renderSprintHub(metrics);
    else if (state.activeView === "objective_kill") renderObjectiveKillView(metrics);
    else if (state.activeView === "subjective_slash") renderSubjectiveSlashView(metrics);
    else renderBankQuestionCard();

    renderSidebarDrawer(metrics, deckStats);
    renderMobileThumbBar(metrics);
    document.querySelectorAll(".mode-tabs, .scope-filters, .status-pills").forEach(attachScrollFadeMask);
  }

  function bindGlobalEvents() {
    const themeBtn = document.getElementById("btn-toggle-theme");
    if (themeBtn) {
      themeBtn.onclick = () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        render();
      };
    }

    // 全库秒搜弹窗事件
    const srchBtn = document.getElementById("btn-open-search");
    if (srchBtn) srchBtn.onclick = () => openSearchModal();
    const closeSrch = document.getElementById("btn-close-search-modal");
    if (closeSrch) closeSrch.onclick = closeSearchModal;
    const srchBd = document.getElementById("search-modal-backdrop");
    if (srchBd) srchBd.onclick = (e) => { if (e.target === srchBd) closeSearchModal(); };
    const srchInp = document.getElementById("global-search-input");
    if (srchInp) {
      srchInp.oninput = () => {
        state.search.query = srchInp.value;
        renderSearchModalResults();
      };
    }
    const clrSrch = document.getElementById("btn-clear-search");
    if (clrSrch) {
      clrSrch.onclick = () => {
        state.search.query = "";
        if (srchInp) { srchInp.value = ""; srchInp.focus(); }
        renderSearchModalResults();
      };
    }

    // 电脑端全键盘快捷键（不影响输入框打字）
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      const isTyping = tag === "input" || tag === "textarea" || (e.target && e.target.isContentEditable);

      if (e.key === "Escape") {
        if (state.search.open) { closeSearchModal(); return; }
        const iosBd = document.getElementById("ios-modal-backdrop");
        if (iosBd && iosBd.style.display !== "none") { closeIosModal(); return; }
        if (document.body.classList.contains("sheet-open")) { closeSheet(); return; }
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (isTyping || state.search.open) return;

      if (e.key === "/") {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (e.key === "ArrowLeft") {
        const prev = document.getElementById("btn-prev-q") || document.getElementById("m-btn-prev");
        if (prev && !prev.disabled) prev.click();
        return;
      }
      if (e.key === "ArrowRight") {
        const next = document.getElementById("btn-next-q") || document.getElementById("m-btn-next");
        if (next && !next.disabled) next.click();
        return;
      }

      const kl = e.key.toLowerCase();
      if (state.activeView === "objective_kill" && state.objKill.subTab === "false_judge") {
        if (kl === "t") { const b = document.querySelector('[data-fj-pick="T"]'); if (b) b.click(); }
        else if (kl === "f" || kl === "2") { const b = document.querySelector('[data-fj-pick="F"]'); if (b) b.click(); }
        else if (e.key === "Enter" || e.key === " ") {
          const nb = document.getElementById("btn-fj-next-after-ok") || document.getElementById("btn-fj-kill");
          if (nb) { e.preventDefault(); nb.click(); }
        }
      } else if (state.activeView === "objective_kill" && state.objKill.subTab === "multi_rule") {
        const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        if (idxMap[kl] !== undefined) {
          const opts = document.querySelectorAll("[data-mr-opt]");
          if (opts[idxMap[kl]]) opts[idxMap[kl]].click();
        } else if (e.key === "Enter") {
          const sb = document.getElementById("btn-mr-submit") || document.getElementById("btn-mr-next-ok") || document.getElementById("btn-mr-kill");
          if (sb) { e.preventDefault(); sb.click(); }
        }
      } else if (state.activeView === "xjp_bank") {
        const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        if (idxMap[kl] !== undefined) {
          const opts = document.querySelectorAll(".options-list [data-opt-id]");
          if (opts[idxMap[kl]]) opts[idxMap[kl]].click();
        } else if (kl === "t") {
          const b = document.querySelector('.options-list [data-opt-id="T"]');
          if (b) b.click();
        } else if (kl === "f") {
          const b = document.querySelector('.options-list [data-opt-id="F"]');
          if (b) b.click();
        } else if (e.key === "Enter") {
          const sb = document.getElementById("btn-submit-multi") || document.getElementById("btn-next-q");
          if (sb && !sb.disabled) { e.preventDefault(); sb.click(); }
        }
      }
    });

    const iosBtn = document.getElementById("btn-open-ios-modal");
    if (iosBtn) iosBtn.onclick = () => openIosModal("connect");
    const closeIos = document.getElementById("btn-close-ios-modal");
    if (closeIos) closeIos.onclick = closeIosModal;
    const iosBd = document.getElementById("ios-modal-backdrop");
    if (iosBd) iosBd.onclick = (e) => { if (e.target === iosBd) closeIosModal(); };

    document.querySelectorAll("[data-ios-tab]").forEach((b) => {
      b.onclick = () => switchIosModalTab(b.getAttribute("data-ios-tab"));
    });
    const copyUrl = document.getElementById("btn-copy-ios-url");
    if (copyUrl) {
      copyUrl.onclick = async () => {
        const inp = document.getElementById("ios-qr-url-input");
        try {
          await navigator.clipboard.writeText(inp ? inp.value : "");
          showToast("✓ 访问链接已复制");
        } catch (_) {
          showToast("请长按输入框复制");
        }
      };
    }
    const expBtn = document.getElementById("btn-export-sync");
    if (expBtn) expBtn.onclick = exportSyncCode;
    const impBtn = document.getElementById("btn-import-sync");
    if (impBtn) impBtn.onclick = importSyncCode;

    const sheetBtn = document.getElementById("m-btn-sheet");
    if (sheetBtn) sheetBtn.onclick = openSheet;
    const closeSh = document.getElementById("btn-close-sheet");
    if (closeSh) closeSh.onclick = closeSheet;
    const shBd = document.getElementById("sheet-backdrop");
    if (shBd) shBd.onclick = closeSheet;

    const qaRandom = document.getElementById("qa-random20");
    if (qaRandom) {
      qaRandom.onclick = () => {
        closeSheet();
        if (state.activeView === "sprint_hub") startSimulationExam100();
        else if (state.activeView === "objective_kill") { state.objKill.subTab = "false_judge"; render(); }
        else if (state.activeView === "subjective_slash") { state.subjSlash.statusFilter = "fuzzy"; render(); }
        else { state.mode = "practice"; buildDeck("random20", true); saveState(); render(); }
      };
    }
    const qaWrong = document.getElementById("qa-wrong");
    if (qaWrong) {
      qaWrong.onclick = () => {
        closeSheet();
        if (state.activeView === "sprint_hub") { state.activeView = "objective_kill"; state.objKill.subTab = "false_judge"; render(); }
        else if (state.activeView === "objective_kill") { state.objKill.subTab = "multi_rule"; render(); }
        else if (state.activeView === "subjective_slash") { state.subjSlash.statusFilter = "todo"; render(); }
        else { state.mode = "practice"; buildDeck("wrong", true); saveState(); render(); }
      };
    }
    const qaShort = document.getElementById("qa-short");
    if (qaShort) {
      qaShort.onclick = () => {
        closeSheet();
        if (state.activeView === "subjective_slash") startSimulationExam100();
        else if (state.activeView === "xjp_bank") { state.mode = "practice"; buildDeck("spot5", true); saveState(); render(); }
        else { state.activeView = "subjective_slash"; saveState(); render(); }
      };
    }
    const qaReshuffle = document.getElementById("qa-reshuffle");
    if (qaReshuffle) {
      qaReshuffle.onclick = () => {
        closeSheet();
        if (state.activeView === "subjective_slash") {
          state.subjSlash.maskKw = !state.subjSlash.maskKw;
          state.subjSlash.revealedKw = {};
          saveState();
          render();
        } else if (state.activeView === "xjp_bank") {
          buildDeck(state.bank.scope, true);
          saveState();
          render();
        } else {
          state.activeView = "sprint_hub";
          state.hub.subView = "onepager";
          saveState();
          render();
        }
      };
    }
    const qaReset = document.getElementById("qa-reset-records");
    if (qaReset) {
      qaReset.onclick = () => {
        closeSheet();
        if (state.activeView === "objective_kill") {
          state.objKill.falseStatusByQid = {};
          state.objKill.multiStatusByQid = {};
          state.objKill.falseTrial = {};
          state.objKill.multiTrial = {};
        } else if (state.activeView === "subjective_slash") {
          state.subjSlash.statusByQid = {};
          state.subjSlash.quizState = {};
        } else if (state.activeView === "xjp_bank") {
          state.bank.records = {};
          state.bank.everMastered = {};
          state.bank.wrongBook = {};
        } else {
          state.objKill.falseStatusByQid = {};
          state.objKill.multiStatusByQid = {};
          state.subjSlash.statusByQid = {};
          state.bank.records = {};
          state.bank.everMastered = {};
          state.bank.wrongBook = {};
        }
        saveState();
        render();
        showToast("已重置当前学习进度");
      };
    }

    // 尝试探测本地局域网服务器地址（若由 start_ios_server.py 启动）
    if (location.protocol.startsWith("http")) {
      fetch("./api/server-info")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d && Array.isArray(d.lanUrls) && d.lanUrls.length) {
            state.lanUrls = d.lanUrls;
            state.selectedLanUrl = d.lanUrls[0];
          }
        })
        .catch(() => {});
    }

    // 下滑自动精简顶栏（仅移动端且向下明显滚动时触发）
    let lastScrollY = window.scrollY;
    window.addEventListener("scroll", () => {
      if (window.innerWidth > 768) {
        document.body.classList.remove("header-compact");
        return;
      }
      const curY = window.scrollY;
      if (curY > 140 && curY > lastScrollY + 12) document.body.classList.add("header-compact");
      else if (curY < lastScrollY - 12 || curY < 40) document.body.classList.remove("header-compact");
      lastScrollY = curY;
    }, { passive: true });

    window.addEventListener("resize", () => render());
  }

  function init() {
    loadState();
    if (!state.bank.deckIds.length) buildDeck("all", false);
    bindGlobalEvents();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
