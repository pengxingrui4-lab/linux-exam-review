/**
 * 四级与三级通关台 - 双科核心主控引擎 (v30)
 * 科目一：🇬🇧 英语四级 · 60天实战开口（379张三维发音活词卡 + 60关情景开口造句沙盒 + 117道四级真题与模考）
 * 科目二：🖧 计算机三级 · 网络技术（240道8包真题选择 + 44关上机CLI/VLSM综合靶场 + 15道20分路由汇聚大题与机考仿真）
 */
(function () {
  "use strict";

  const STORAGE_KEY = "cet4_ncre3_dual_state_v30";
  const SYNC_PREFIX = "DUALSYNC2:";
  const LEGACY_KEYS = [
    "xjp_exam_sprint_state_v1",
    "linux_exam_review_state_v1",
    "linux_exam_review_state_v2",
    "crypto_exam_sprint_state_v1",
    "web_exam_sprint_state_v1",
    "dual_exam_review_state_v1"
  ];

  const CET4_BANK = window.SUBJECT_CET4 || { id: "cet4", name: "英语四级·60天开口", questions: [], types: [] };
  const CET4_SPOKEN = window.CET4_SPOKEN_DATA || { vocabPacks: [], flashcards: [], sentenceChallenges: [], rescueOnePager: [] };
  const NCRE3_BANK = window.SUBJECT_NCRE3 || { id: "ncre3", name: "计算机三级·网络技术", questions: [], types: [] };
  const NCRE3_LAB = window.NCRE3_LAB_DATA || { mcqPacks: [], comprehensiveLabs: [], applicationCards: [], rescueOnePager: [] };

  const CET4_QMAP = new Map((CET4_BANK.questions || []).map((q) => [Number(q.id), q]));
  const NCRE3_QMAP = new Map((NCRE3_BANK.questions || []).map((q) => [Number(q.id), q]));
  const VOCAB_BY_NO = new Map((CET4_SPOKEN.flashcards || []).map((c) => [Number(c.cardNo), c]));
  const SENT_BY_NO = new Map((CET4_SPOKEN.sentenceChallenges || []).map((c) => [Number(c.cardNo), c]));
  const LAB_BY_NO = new Map((NCRE3_LAB.comprehensiveLabs || []).map((c) => [Number(c.labNo), c]));
  const APP20_BY_NO = new Map((NCRE3_LAB.applicationCards || []).map((c) => [Number(c.cardNo), c]));

  const CHOICE_TYPES = new Set(["single", "multiple", "judge"]);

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

  function makeBankSubState(allIds) {
    return {
      mode: "practice", // practice | study | exam
      scope: "all",
      packNo: 0,
      deckIds: allIds.slice(),
      currentIndex: 0,
      records: {},
      optionOrders: {},
      everMastered: {},
      wrongBook: {},
      starred: {},
      examSubmitted: false,
      examElapsedSec: 0
    };
  }

  function makeDefaultState() {
    return {
      activeSubject: "cet4", // cet4 | ncre3
      theme: "dark",
      tts: {
        lang: "en-US", // en-US | en-GB
        rate: 1.0, // 1.0 | 0.82
        autoSpeak: false
      },
      cet4: {
        view: "hub", // hub | vocab | spoken | bank
        hubSub: "roadmap", // roadmap | onepager
        onePagerMasked: false,
        onePagerRevealed: {},
        vocab: {
          cardNo: 1,
          packFilter: 0, // 0 = all, 1..8
          statusFilter: "all", // all | todo | fuzzy | slashed
          studyMode: "blind", // blind | spell | peek
          revealed: {},
          spellInput: {},
          spellResult: {},
          statusByNo: {} // slashed | fuzzy
        },
        spoken: {
          cardNo: 1,
          groupFilter: "all", // all | AI与日常英文交流 | 四级汉译英与观点表达
          statusFilter: "all",
          pickedChunks: {}, // { [cardNo]: string[] }
          draftText: {}, // { [cardNo]: string }
          graded: {}, // { [cardNo]: result }
          chunkOrder: {},
          statusByNo: {}
        },
        bank: makeBankSubState((CET4_BANK.questions || []).map((q) => q.id))
      },
      ncre3: {
        view: "hub", // hub | lab | app20 | bank
        hubSub: "roadmap",
        onePagerMasked: false,
        onePagerRevealed: {},
        lab: {
          labNo: 1,
          typeFilter: "all", // all | vlsm_table | router_switch_cli | dhcp_packet | sniffer_protocol
          statusFilter: "all",
          activeSlot: "空1",
          slotValues: {}, // { [labNo]: { 空1: val, ... } }
          graded: {}, // { [labNo]: res }
          poolOrder: {},
          statusByNo: {}
        },
        app20: {
          cardNo: 1,
          statusFilter: "all",
          maskSteps: true,
          draftText: {},
          graded: {},
          statusByNo: {}
        },
        bank: makeBankSubState((NCRE3_BANK.questions || []).map((q) => q.id))
      },
      sprintQueue: null, // { subject, label, items: [{kind, refNo}], index }
      search: {
        open: false,
        query: "",
        scopeFilter: "all" // all | cet4_vocab | cet4_spoken | cet4_q | ncre3_q | ncre3_lab
      },
      iosModalTab: "connect",
      selectedLanUrl: "",
      lanUrls: [],
      examTimerId: null
    };
  }

  let state = makeDefaultState();

  function purgeLegacyStorage() {
    try {
      LEGACY_KEYS.forEach((k) => localStorage.removeItem(k));
    } catch (_) {}
  }

  function loadState() {
    purgeLegacyStorage();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      if (saved.activeSubject === "cet4" || saved.activeSubject === "ncre3") {
        state.activeSubject = saved.activeSubject;
      }
      if (saved.theme === "light" || saved.theme === "dark") state.theme = saved.theme;
      if (saved.tts && typeof saved.tts === "object") {
        state.tts.lang = saved.tts.lang === "en-GB" ? "en-GB" : "en-US";
        state.tts.rate = Number(saved.tts.rate) === 0.82 ? 0.82 : 1.0;
        state.tts.autoSpeak = Boolean(saved.tts.autoSpeak);
      }
      if (saved.cet4 && typeof saved.cet4 === "object") {
        const sc = saved.cet4;
        if (["hub", "vocab", "spoken", "bank"].includes(sc.view)) state.cet4.view = sc.view;
        state.cet4.hubSub = sc.hubSub === "onepager" ? "onepager" : "roadmap";
        state.cet4.onePagerMasked = Boolean(sc.onePagerMasked);
        if (sc.vocab) {
          Object.assign(state.cet4.vocab, {
            cardNo: Number(sc.vocab.cardNo) || 1,
            packFilter: Number(sc.vocab.packFilter) || 0,
            studyMode: ["blind", "spell", "peek"].includes(sc.vocab.studyMode) ? sc.vocab.studyMode : "blind",
            statusByNo: sc.vocab.statusByNo || {}
          });
        }
        if (sc.spoken) {
          Object.assign(state.cet4.spoken, {
            cardNo: Number(sc.spoken.cardNo) || 1,
            statusByNo: sc.spoken.statusByNo || {}
          });
        }
        if (sc.bank) restoreBankState(state.cet4.bank, sc.bank, CET4_QMAP, (CET4_BANK.questions || []).map((q) => q.id));
      }
      if (saved.ncre3 && typeof saved.ncre3 === "object") {
        const sn = saved.ncre3;
        if (["hub", "lab", "app20", "bank"].includes(sn.view)) state.ncre3.view = sn.view;
        state.ncre3.hubSub = sn.hubSub === "onepager" ? "onepager" : "roadmap";
        state.ncre3.onePagerMasked = Boolean(sn.onePagerMasked);
        if (sn.lab) {
          Object.assign(state.ncre3.lab, {
            labNo: Number(sn.lab.labNo) || 1,
            statusByNo: sn.lab.statusByNo || {}
          });
        }
        if (sn.app20) {
          Object.assign(state.ncre3.app20, {
            cardNo: Number(sn.app20.cardNo) || 1,
            statusByNo: sn.app20.statusByNo || {}
          });
        }
        if (sn.bank) restoreBankState(state.ncre3.bank, sn.bank, NCRE3_QMAP, (NCRE3_BANK.questions || []).map((q) => q.id));
      }
    } catch (_) {}
  }

  function restoreBankState(target, savedB, qMap, fallbackIds) {
    target.mode = ["practice", "study", "exam"].includes(savedB.mode) ? savedB.mode : "practice";
    target.scope = savedB.scope || "all";
    target.packNo = Number(savedB.packNo) || 0;
    const validIds = Array.isArray(savedB.deckIds) ? savedB.deckIds.filter((id) => qMap.has(Number(id))) : [];
    target.deckIds = validIds.length ? validIds : fallbackIds.slice();
    target.currentIndex = Math.min(Math.max(0, Number(savedB.currentIndex) || 0), Math.max(0, target.deckIds.length - 1));
    target.records = savedB.records || {};
    target.everMastered = savedB.everMastered || {};
    target.wrongBook = savedB.wrongBook || {};
    target.starred = savedB.starred || {};
    target.examSubmitted = Boolean(savedB.examSubmitted);
    target.examElapsedSec = Number(savedB.examElapsedSec) || 0;
  }

  function saveState() {
    try {
      const payload = {
        activeSubject: state.activeSubject,
        theme: state.theme,
        tts: state.tts,
        cet4: {
          view: state.cet4.view,
          hubSub: state.cet4.hubSub,
          onePagerMasked: state.cet4.onePagerMasked,
          vocab: {
            cardNo: state.cet4.vocab.cardNo,
            packFilter: state.cet4.vocab.packFilter,
            studyMode: state.cet4.vocab.studyMode,
            statusByNo: state.cet4.vocab.statusByNo
          },
          spoken: {
            cardNo: state.cet4.spoken.cardNo,
            statusByNo: state.cet4.spoken.statusByNo
          },
          bank: {
            mode: state.cet4.bank.mode,
            scope: state.cet4.bank.scope,
            packNo: state.cet4.bank.packNo,
            deckIds: state.cet4.bank.deckIds,
            currentIndex: state.cet4.bank.currentIndex,
            records: state.cet4.bank.records,
            everMastered: state.cet4.bank.everMastered,
            wrongBook: state.cet4.bank.wrongBook,
            starred: state.cet4.bank.starred,
            examSubmitted: state.cet4.bank.examSubmitted,
            examElapsedSec: state.cet4.bank.examElapsedSec
          }
        },
        ncre3: {
          view: state.ncre3.view,
          hubSub: state.ncre3.hubSub,
          onePagerMasked: state.ncre3.onePagerMasked,
          lab: {
            labNo: state.ncre3.lab.labNo,
            statusByNo: state.ncre3.lab.statusByNo
          },
          app20: {
            cardNo: state.ncre3.app20.cardNo,
            statusByNo: state.ncre3.app20.statusByNo
          },
          bank: {
            mode: state.ncre3.bank.mode,
            scope: state.ncre3.bank.scope,
            packNo: state.ncre3.bank.packNo,
            deckIds: state.ncre3.bank.deckIds,
            currentIndex: state.ncre3.bank.currentIndex,
            records: state.ncre3.bank.records,
            everMastered: state.ncre3.bank.everMastered,
            wrongBook: state.ncre3.bank.wrongBook,
            starred: state.ncre3.bank.starred,
            examSubmitted: state.ncre3.bank.examSubmitted,
            examElapsedSec: state.ncre3.bank.examElapsedSec
          }
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  /* ==================== Toast & 离线真人英语发音引擎 (Web Speech API) ==================== */
  function showToast(msg) {
    const el = document.getElementById("mobile-toast");
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => el.classList.remove("show"), 950);
  }

  let speakingTimer = null;

  function markSpeakingButton(btnId) {
    document.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
    if (speakingTimer) clearTimeout(speakingTimer);
    if (!btnId) return;
    const btn = document.getElementById(btnId);
    if (btn) btn.classList.add("is-speaking");
    speakingTimer = setTimeout(() => {
      document.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
    }, 1750);
  }

  function stopSpeech() {
    if (speakingTimer) {
      clearTimeout(speakingTimer);
      speakingTimer = null;
    }
    document.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
    try {
      if (typeof window.speechSynthesis !== "undefined") {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  function speakEnglish(text, btnId, overrideRate) {
    markSpeakingButton(btnId || "btn-tts-setting");
    if (!text || typeof window.speechSynthesis === "undefined" || typeof window.SpeechSynthesisUtterance === "undefined") {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const clean = String(text)
        .replace(/\b(sb\.|sth\.)/gi, "someone")
        .replace(/\.\.\.|…/g, " ")
        .trim();
      if (!clean) return;
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = state.tts.lang || "en-US";
      utter.rate = overrideRate || state.tts.rate || 1.0;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const targetLang = utter.lang.toLowerCase();
      const preferred = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(targetLang) && /natural|neural|samantha|aria|guy|daniel|google/i.test(v.name))
        || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(targetLang))
        || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function cycleTtsPreset() {
    let previewPhrase = "American English";
    if (state.tts.lang === "en-US" && state.tts.rate === 1.0) {
      state.tts.rate = 0.82;
      previewPhrase = "Slow shadowing mode";
    } else if (state.tts.lang === "en-US" && state.tts.rate === 0.82) {
      state.tts.lang = "en-GB";
      state.tts.rate = 1.0;
      previewPhrase = "British English";
    } else {
      state.tts.lang = "en-US";
      state.tts.rate = 1.0;
      previewPhrase = "American English";
    }
    saveState();
    render();
    speakEnglish(previewPhrase, "btn-tts-setting");
  }

  /* ==================== 考试计时器 ==================== */
  function getActiveBankState() {
    return state.activeSubject === "cet4" ? state.cet4.bank : state.ncre3.bank;
  }

  function getActiveQMap() {
    return state.activeSubject === "cet4" ? CET4_QMAP : NCRE3_QMAP;
  }

  function getActiveSubjectObj() {
    return state.activeSubject === "cet4" ? CET4_BANK : NCRE3_BANK;
  }

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    const curView = state[state.activeSubject].view;
    const b = getActiveBankState();
    if (curView !== "bank" || b.mode !== "exam" || b.examSubmitted) return;
    state.examTimerId = setInterval(() => {
      const activeB = getActiveBankState();
      if (state[state.activeSubject].view !== "bank" || activeB.mode !== "exam" || activeB.examSubmitted) {
        stopExamTimer();
        return;
      }
      activeB.examElapsedSec += 1;
      const tStr = formatSec(activeB.examElapsedSec);
      const t1 = document.getElementById("exam-timer-val");
      const t2 = document.getElementById("card-exam-timer-val");
      if (t1) t1.textContent = tStr;
      if (t2) t2.textContent = tStr;
    }, 1000);
  }

  /* ==================== 双科指标与掌握度聚合计算 ==================== */
  function isBankQuestionMastered(bState, q) {
    if (!q) return false;
    if (bState.everMastered && bState.everMastered[q.id]) return true;
    const r = bState.records && bState.records[q.id];
    if (r && r.submitted && r.isFull) return true;
    if (state.activeSubject === "ncre3" || q.id >= 1000) {
      // NCRE-3 application card cross-sync
      const ac = (NCRE3_LAB.applicationCards || []).find((c) => c.questionId === q.id);
      if (ac && state.ncre3.app20.statusByNo[ac.cardNo] === "slashed") return true;
    }
    return false;
  }

  function computeCet4Metrics() {
    const vSt = state.cet4.vocab.statusByNo;
    let vocabSlashed = 0, vocabFuzzy = 0;
    (CET4_SPOKEN.flashcards || []).forEach((c) => {
      if (vSt[c.cardNo] === "slashed") vocabSlashed += 1;
      else if (vSt[c.cardNo] === "fuzzy") vocabFuzzy += 1;
    });
    const vocabTotal = (CET4_SPOKEN.flashcards || []).length;

    const sSt = state.cet4.spoken.statusByNo;
    let spokenSlashed = 0, spokenFuzzy = 0;
    (CET4_SPOKEN.sentenceChallenges || []).forEach((c) => {
      if (sSt[c.cardNo] === "slashed") spokenSlashed += 1;
      else if (sSt[c.cardNo] === "fuzzy") spokenFuzzy += 1;
    });
    const spokenTotal = (CET4_SPOKEN.sentenceChallenges || []).length;

    const b = state.cet4.bank;
    let qMastered = 0, qSubmitted = 0, qCorrect = 0, wrongCount = 0;
    (CET4_BANK.questions || []).forEach((q) => {
      if (isBankQuestionMastered(b, q)) qMastered += 1;
      const r = b.records[q.id];
      if (r && r.submitted) {
        qSubmitted += 1;
        if (r.isFull) qCorrect += 1;
      }
      if (b.wrongBook[q.id]) wrongCount += 1;
    });
    const qTotal = (CET4_BANK.questions || []).length;

    const packProgress = (CET4_SPOKEN.vocabPacks || []).map((p) => {
      const done = (p.cardNos || []).filter((no) => vSt[no] === "slashed").length;
      const tot = Math.max(1, (p.cardNos || []).length);
      return {
        packNo: p.packNo,
        label: p.label,
        desc: p.desc,
        done,
        total: (p.cardNos || []).length,
        pct: Math.round((done / tot) * 100)
      };
    });

    const totalItems = vocabTotal + spokenTotal + qTotal;
    const totalDone = vocabSlashed + spokenSlashed + qMastered;
    const attempts = qSubmitted + vocabSlashed + vocabFuzzy + spokenSlashed + spokenFuzzy;
    const hits = qCorrect + vocabSlashed + spokenSlashed;
    const accuracyPct = attempts > 0 ? Math.round((hits / attempts) * 100) : null;

    return {
      vocabSlashed, vocabFuzzy, vocabTotal, vocabTodo: Math.max(0, vocabTotal - vocabSlashed),
      spokenSlashed, spokenFuzzy, spokenTotal, spokenTodo: Math.max(0, spokenTotal - spokenSlashed),
      qMastered, qTotal, wrongCount,
      totalItems, totalDone,
      pct: Math.round((totalDone / Math.max(1, totalItems)) * 100),
      accuracyPct,
      packProgress
    };
  }

  function computeNcre3Metrics() {
    const b = state.ncre3.bank;
    let mcqMastered = 0, appMastered = 0, qSubmitted = 0, qCorrect = 0, wrongCount = 0;
    (NCRE3_BANK.questions || []).forEach((q) => {
      const m = isBankQuestionMastered(b, q);
      if (q.type === "single") {
        if (m) mcqMastered += 1;
      } else if (m) {
        appMastered += 1;
      }
      const r = b.records[q.id];
      if (r && r.submitted) {
        qSubmitted += 1;
        if (r.isFull) qCorrect += 1;
      }
      if (b.wrongBook[q.id]) wrongCount += 1;
    });
    const mcqTotal = (NCRE3_BANK.questions || []).filter((q) => q.type === "single").length;

    const lSt = state.ncre3.lab.statusByNo;
    let labSlashed = 0, labFuzzy = 0;
    (NCRE3_LAB.comprehensiveLabs || []).forEach((c) => {
      if (lSt[c.labNo] === "slashed") labSlashed += 1;
      else if (lSt[c.labNo] === "fuzzy") labFuzzy += 1;
    });
    const labTotal = (NCRE3_LAB.comprehensiveLabs || []).length;

    const aSt = state.ncre3.app20.statusByNo;
    let appCardSlashed = 0, appCardFuzzy = 0;
    (NCRE3_LAB.applicationCards || []).forEach((c) => {
      if (aSt[c.cardNo] === "slashed" || isBankQuestionMastered(b, NCRE3_QMAP.get(c.questionId))) appCardSlashed += 1;
      else if (aSt[c.cardNo] === "fuzzy") appCardFuzzy += 1;
    });
    const appTotal = (NCRE3_LAB.applicationCards || []).length;

    const packProgress = (NCRE3_LAB.mcqPacks || []).map((p) => {
      const done = (p.questionIds || []).filter((id) => isBankQuestionMastered(b, NCRE3_QMAP.get(id))).length;
      const tot = Math.max(1, (p.questionIds || []).length);
      return {
        packNo: p.packNo,
        label: p.label,
        desc: p.desc,
        done,
        total: (p.questionIds || []).length,
        pct: Math.round((done / tot) * 100)
      };
    });

    const totalItems = mcqTotal + labTotal + appTotal;
    const totalDone = mcqMastered + labSlashed + appCardSlashed;
    const attempts = qSubmitted + labSlashed + labFuzzy + appCardSlashed + appCardFuzzy;
    const hits = qCorrect + labSlashed + appCardSlashed;
    const accuracyPct = attempts > 0 ? Math.round((hits / attempts) * 100) : null;

    return {
      mcqMastered, mcqTotal,
      labSlashed, labFuzzy, labTotal, labTodo: Math.max(0, labTotal - labSlashed),
      appSlashed: appCardSlashed, appFuzzy: appCardFuzzy, appTotal, appTodo: Math.max(0, appTotal - appCardSlashed),
      qMastered: mcqMastered + appCardSlashed,
      qTotal: (NCRE3_BANK.questions || []).length,
      wrongCount,
      totalItems, totalDone,
      pct: Math.round((totalDone / Math.max(1, totalItems)) * 100),
      accuracyPct,
      packProgress
    };
  }

  function computeDeckStats(bState, qMap) {
    let correctCount = 0, partialCount = 0, wrongCount = 0, answeredCount = 0, earnedScore = 0, maxDeckScore = 0;
    const isExamLive = bState.mode === "exam" && !bState.examSubmitted;
    bState.deckIds.forEach((id) => {
      const q = qMap.get(Number(id));
      if (!q) return;
      maxDeckScore += Number(q.score || 1);
      const rec = bState.records[q.id];
      if (isExamLive) {
        const hasDraft = rec && (Array.isArray(rec.draft) ? rec.draft.length > 0 : String(rec.draft || "").trim().length > 0);
        if (hasDraft) answeredCount += 1;
      } else if (rec && rec.submitted) {
        answeredCount += 1;
        earnedScore += Number(rec.score || 0);
        if (rec.status === "correct") correctCount += 1;
        else if (rec.status === "partial") partialCount += 1;
        else wrongCount += 1;
      } else if (bState.mode !== "exam" && isBankQuestionMastered(bState, q)) {
        answeredCount += 1;
        correctCount += 1;
        earnedScore += Number(q.score || 1);
      }
    });
    return {
      deckTotal: bState.deckIds.length,
      answeredCount,
      correctCount,
      partialCount,
      wrongCount,
      unansweredCount: Math.max(0, bState.deckIds.length - answeredCount),
      earnedScore: window.ReviewGrader.round1(earnedScore),
      maxDeckScore: window.ReviewGrader.round1(maxDeckScore)
    };
  }

  /* ==================== 组卷与仿真模考 ==================== */
  function buildSubjectDeck(subjKey, scope, shuffle, explicitIds, packNo) {
    stopExamTimer();
    const b = subjKey === "cet4" ? state.cet4.bank : state.ncre3.bank;
    const bankObj = subjKey === "cet4" ? CET4_BANK : NCRE3_BANK;
    b.mode = b.mode === "exam" ? "practice" : b.mode;
    b.examSubmitted = false;
    b.examElapsedSec = 0;
    b.scope = scope || "all";
    b.packNo = packNo || 0;

    let ids = [];
    if (Array.isArray(explicitIds) && explicitIds.length) {
      ids = explicitIds.slice();
    } else if (scope === "wrong") {
      ids = (bankObj.questions || []).filter((q) => b.wrongBook[q.id]).map((q) => q.id);
    } else if (scope === "pack" && packNo > 0 && subjKey === "ncre3") {
      const pk = (NCRE3_LAB.mcqPacks || []).find((p) => p.packNo === Number(packNo));
      ids = pk ? pk.questionIds.slice() : [];
    } else if (scope === "random20") {
      ids = window.ReviewGrader.shuffleArray((bankObj.questions || []).map((q) => q.id)).slice(0, 20);
    } else if (scope !== "all") {
      ids = (bankObj.questions || []).filter((q) => q.type === scope).map((q) => q.id);
    } else {
      ids = (bankObj.questions || []).map((q) => q.id);
    }

    if (shuffle) ids = window.ReviewGrader.shuffleArray(ids);
    b.deckIds = ids;
    b.currentIndex = 0;
    b.optionOrders = {};
    saveState();
  }

  function startSimulationExam100() {
    stopExamTimer();
    const subj = state.activeSubject;
    const b = getActiveBankState();
    const qs = getActiveSubjectObj().questions || [];
    const pick = (type, n) => window.ReviewGrader.shuffleArray(qs.filter((q) => q.type === type).map((q) => q.id)).slice(0, n);

    let examIds = [];
    if (subj === "cet4") {
      // 四级100分实战仿真卷：听力/阅读单选 40×1 + 同义搭配多选 15×2 + 汉译英 1×15 + 写作 1×15 = 100 分！
      examIds = [].concat(pick("single", 40), pick("multiple", 15), pick("translation", 1), pick("writing", 1));
    } else {
      // 三级网络机考100分实战卷：机考单选 40×1 + 综合应用大题 3×20 = 100 分！
      examIds = [].concat(pick("single", 40), pick("application", 3));
    }

    examIds.forEach((id) => {
      delete b.records[id];
    });
    state[subj].view = "bank";
    b.mode = "exam";
    b.scope = "exam100";
    b.packNo = 0;
    b.deckIds = examIds;
    b.currentIndex = 0;
    b.optionOrders = {};
    b.examSubmitted = false;
    b.examElapsedSec = 0;
    startExamTimer();
    closeSheet();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ==================== 筛选列表获取器 ==================== */
  function getFilteredVocabCards() {
    const v = state.cet4.vocab;
    const pool = v.packFilter > 0
      ? (CET4_SPOKEN.flashcards || []).filter((c) => c.packNo === v.packFilter)
      : (CET4_SPOKEN.flashcards || []);
    return pool.filter((c) => {
      const st = v.statusByNo[c.cardNo] || "todo";
      if (v.statusFilter === "todo") return st !== "slashed";
      if (v.statusFilter === "fuzzy") return st === "fuzzy";
      if (v.statusFilter === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentVocabCard() {
    const list = getFilteredVocabCards();
    if (!list.length) return null;
    const found = list.find((c) => c.cardNo === state.cet4.vocab.cardNo);
    if (found) return found;
    state.cet4.vocab.cardNo = list[0].cardNo;
    return list[0];
  }

  function getFilteredSentenceCards() {
    const sp = state.cet4.spoken;
    const pool = sp.groupFilter !== "all"
      ? (CET4_SPOKEN.sentenceChallenges || []).filter((c) => c.group === sp.groupFilter)
      : (CET4_SPOKEN.sentenceChallenges || []);
    return pool.filter((c) => {
      const st = sp.statusByNo[c.cardNo] || "todo";
      if (sp.statusFilter === "todo") return st !== "slashed";
      if (sp.statusFilter === "fuzzy") return st === "fuzzy";
      if (sp.statusFilter === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentSentenceCard() {
    const list = getFilteredSentenceCards();
    if (!list.length) return null;
    const found = list.find((c) => c.cardNo === state.cet4.spoken.cardNo);
    if (found) return found;
    state.cet4.spoken.cardNo = list[0].cardNo;
    return list[0];
  }

  function getFilteredLabs() {
    const lb = state.ncre3.lab;
    const pool = lb.typeFilter !== "all"
      ? (NCRE3_LAB.comprehensiveLabs || []).filter((c) => c.labType === lb.typeFilter)
      : (NCRE3_LAB.comprehensiveLabs || []);
    return pool.filter((c) => {
      const st = lb.statusByNo[c.labNo] || "todo";
      if (lb.statusFilter === "todo") return st !== "slashed";
      if (lb.statusFilter === "fuzzy") return st === "fuzzy";
      if (lb.statusFilter === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentLab() {
    const list = getFilteredLabs();
    if (!list.length) return null;
    const found = list.find((c) => c.labNo === state.ncre3.lab.labNo);
    if (found) return found;
    state.ncre3.lab.labNo = list[0].labNo;
    return list[0];
  }

  function getFilteredApp20Cards() {
    const ap = state.ncre3.app20;
    return (NCRE3_LAB.applicationCards || []).filter((c) => {
      const st = ap.statusByNo[c.cardNo] || (isBankQuestionMastered(state.ncre3.bank, NCRE3_QMAP.get(c.questionId)) ? "slashed" : "todo");
      if (ap.statusFilter === "todo") return st !== "slashed";
      if (ap.statusFilter === "fuzzy") return st === "fuzzy";
      if (ap.statusFilter === "slashed") return st === "slashed";
      return true;
    });
  }

  function getCurrentApp20Card() {
    const list = getFilteredApp20Cards();
    if (!list.length) return null;
    const found = list.find((c) => c.cardNo === state.ncre3.app20.cardNo);
    if (found) return found;
    state.ncre3.app20.cardNo = list[0].cardNo;
    return list[0];
  }

  function launchSmartContinue() {
    if (state.activeSubject === "cet4") {
      const nextVocab = (CET4_SPOKEN.flashcards || []).find((c) => state.cet4.vocab.statusByNo[c.cardNo] !== "slashed");
      if (nextVocab) {
        state.cet4.view = "vocab";
        state.cet4.vocab.packFilter = 0;
        state.cet4.vocab.statusFilter = "all";
        state.cet4.vocab.cardNo = nextVocab.cardNo;
      } else {
        const nextSent = (CET4_SPOKEN.sentenceChallenges || []).find((c) => state.cet4.spoken.statusByNo[c.cardNo] !== "slashed");
        if (nextSent) {
          state.cet4.view = "spoken";
          state.cet4.spoken.cardNo = nextSent.cardNo;
        } else {
          state.cet4.view = "bank";
          buildSubjectDeck("cet4", "all", false);
        }
      }
    } else {
      const nextLab = (NCRE3_LAB.comprehensiveLabs || []).find((c) => state.ncre3.lab.statusByNo[c.labNo] !== "slashed");
      const nextMcq = (NCRE3_BANK.questions || []).find((q) => q.type === "single" && !isBankQuestionMastered(state.ncre3.bank, q));
      if (nextMcq) {
        state.ncre3.view = "bank";
        buildSubjectDeck("ncre3", "single", false);
        const idx = state.ncre3.bank.deckIds.indexOf(nextMcq.id);
        if (idx >= 0) state.ncre3.bank.currentIndex = idx;
      } else if (nextLab) {
        state.ncre3.view = "lab";
        state.ncre3.lab.labNo = nextLab.labNo;
      } else {
        state.ncre3.view = "app20";
      }
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ==================== 顶栏与双科切换渲染 ==================== */
  function syncThemeAndSubject() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-subject", state.activeSubject);
    const meta = document.getElementById("meta-theme-color");
    if (meta) {
      meta.setAttribute("content", state.theme === "light" ? "#f3efe6" : (state.activeSubject === "cet4" ? "#0b101d" : "#0a1118"));
    }
    const themeBtn = document.getElementById("btn-toggle-theme");
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === "dark"
        ? '<span class="label-desktop">☀ 晨读亮色</span><span class="label-mobile" aria-label="切换亮色">☀</span>'
        : '<span class="label-desktop">🌙 沉浸暗色</span><span class="label-mobile" aria-label="切换暗色">🌙</span>';
    }
    const ttsDesk = document.getElementById("tts-btn-desk");
    const ttsMob = document.getElementById("tts-btn-mob");
    const accTxt = state.tts.lang === "en-GB" ? "英音" : "美音";
    const rateTxt = state.tts.rate === 0.82 ? "0.82×" : "1.0×";
    if (ttsDesk) ttsDesk.textContent = `${accTxt} ${rateTxt}`;
    if (ttsMob) ttsMob.textContent = rateTxt;
  }

  const SVG_MIC = '<svg class="ui-svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>';
  const SVG_NET = '<svg class="ui-svg-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>';
  const SVG_CHAT = '<svg class="ui-svg-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

  function renderHeaderAndNav(cet4M, ncre3M) {
    const curM = state.activeSubject === "cet4" ? cet4M : ncre3M;
    const emblem = document.getElementById("brand-emblem");
    if (emblem) emblem.innerHTML = state.activeSubject === "cet4" ? SVG_MIC : SVG_NET;

    // Dual-subject switcher pills
    const dsCet4 = document.getElementById("ds-meta-cet4");
    const dsNcre = document.getElementById("ds-meta-ncre3");
    if (dsCet4) dsCet4.textContent = `${cet4M.totalDone}/${cet4M.totalItems}`;
    if (dsNcre) dsNcre.textContent = `${ncre3M.totalDone}/${ncre3M.totalItems}`;

    document.querySelectorAll("[data-switch-subj]").forEach((btn) => {
      const s = btn.getAttribute("data-switch-subj");
      const act = s === state.activeSubject;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });

    // Status pills
    const b = getActiveBankState();
    const curView = state[state.activeSubject].view;
    const showTimer = curView === "bank" && b.mode === "exam" && !b.examSubmitted;
    const timerWrap = document.getElementById("pill-timer-wrap");
    if (timerWrap) {
      timerWrap.style.display = showTimer ? "inline-flex" : "none";
      const tv = document.getElementById("exam-timer-val");
      if (tv) tv.textContent = formatSec(b.examElapsedSec);
    }

    const progEl = document.getElementById("pill-progress-text");
    if (progEl) progEl.textContent = `总掌握 ${curM.totalDone} / ${curM.totalItems}`;
    const scoreEl = document.getElementById("pill-score-text");
    if (scoreEl) {
      const acc = curM.accuracyPct === null ? "--" : `${curM.accuracyPct}%`;
      scoreEl.textContent = `正确率 ${acc} · 错题 ${curM.wrongCount}`;
    }

    // 4 sub-module tabs for active subject
    const box = document.getElementById("subject-switcher");
    if (!box) return;
    const isNarrow = window.innerWidth <= 768;
    const tabs = state.activeSubject === "cet4"
      ? [
          { view: "hub", icon: "🗓️", label: isNarrow ? "60天总控" : "60天开口总控", meta: `${cet4M.pct}%`, cls: "accent-violet" },
          { view: "vocab", icon: "⚡", label: isNarrow ? "活词三维斩" : "活词块三维闪卡", meta: `${cet4M.vocabSlashed}/${cet4M.vocabTotal}`, cls: "accent-amber-slash" },
          { view: "spoken", icon: SVG_CHAT, label: isNarrow ? "开口造句" : "情景开口造句沙盒", meta: `${cet4M.spokenSlashed}/${cet4M.spokenTotal}`, cls: "accent-emerald-subj" },
          { view: "bank", icon: "🎯", label: isNarrow ? "四级真题" : "四级真题·100分模考", meta: `${cet4M.qMastered}/${cet4M.qTotal}`, cls: "accent-crimson" }
        ]
      : [
          { view: "hub", icon: "🗓️", label: isNarrow ? "三级总控" : "三级网络作战台", meta: `${ncre3M.pct}%`, cls: "accent-emerald-subj" },
          { view: "lab", icon: "💻", label: isNarrow ? "上机CLI靶场" : "上机40分综合靶场", meta: `${ncre3M.labSlashed}/${ncre3M.labTotal}`, cls: "accent-amber-slash" },
          { view: "app20", icon: "📐", label: isNarrow ? "20分大题" : "20分路由汇聚大题", meta: `${ncre3M.appSlashed}/${ncre3M.appTotal}`, cls: "accent-violet" },
          { view: "bank", icon: "🎯", label: isNarrow ? "单选·机考" : "240单选·100分机考", meta: `${ncre3M.mcqMastered}/${ncre3M.mcqTotal}`, cls: "accent-crimson" }
        ];

    box.innerHTML = tabs
      .map((t) => {
        const active = curView === t.view;
        return `
          <button type="button" role="tab" aria-selected="${active}" class="subj-tab-btn ${active ? `active ${t.cls}` : ""}" data-view-tab="${t.view}">
            <span class="subj-tab-main">${t.icon} ${t.label}</span>
            <span class="subj-tab-meta">${t.meta}</span>
          </button>
        `;
      })
      .join("");

    box.querySelectorAll("[data-view-tab]").forEach((btn) => {
      btn.onclick = () => {
        const next = btn.getAttribute("data-view-tab");
        if (!next) return;
        stopSpeech();
        if (next !== "bank") stopExamTimer();
        state[state.activeSubject].view = next;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  /* ==================== 控制栏渲染 ==================== */
  function renderControlBar(cet4M, ncre3M) {
    const wrap = document.getElementById("control-bar-wrap");
    const modeTabs = document.getElementById("practice-mode-tabs");
    const scopeBox = document.getElementById("scope-filters");
    if (!wrap || !modeTabs || !scopeBox) return;

    const subj = state.activeSubject;
    const view = state[subj].view;

    if (view === "hub") {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "";

    if (subj === "cet4" && view === "vocab") {
      const v = state.cet4.vocab;
      modeTabs.className = "mode-tabs cols-3";
      modeTabs.innerHTML = [
        { k: "blind", t: "🎯 闭卷看英想义" },
        { k: "spell", t: "✍️ 听音盲打拼写" },
        { k: "peek", t: "📖 透视跟读速背" }
      ].map((m) => `<button type="button" class="tab-btn ${v.studyMode === m.k ? "active" : ""}" data-vocab-mode="${m.k}">${m.t}</button>`).join("");
      modeTabs.querySelectorAll("[data-vocab-mode]").forEach((b) => {
        b.onclick = () => {
          v.studyMode = b.getAttribute("data-vocab-mode");
          v.revealed = {};
          saveState();
          render();
          if (v.studyMode === "spell") {
            const curCard = getCurrentVocabCard();
            if (curCard) speakEnglish(curCard.term, "btn-speak-term");
          } else {
            stopSpeech();
          }
        };
      });

      const packPool = v.packFilter > 0
        ? (CET4_SPOKEN.flashcards || []).filter((c) => c.packNo === v.packFilter)
        : (CET4_SPOKEN.flashcards || []);
      let pDone = 0, pFuzzy = 0;
      packPool.forEach((c) => {
        if (v.statusByNo[c.cardNo] === "slashed") pDone += 1;
        else if (v.statusByNo[c.cardNo] === "fuzzy") pFuzzy += 1;
      });
      const pTodo = Math.max(0, packPool.length - pDone);

      scopeBox.className = "scope-filters cols-4";
      const packBtns = [{ k: 0, t: `全8包 ${cet4M.vocabTotal}` }].concat(
        (CET4_SPOKEN.vocabPacks || []).map((p) => ({ k: p.packNo, t: `包${p.packNo}(${(p.cardNos || []).filter((n) => v.statusByNo[n] === "slashed").length}/${p.count})` }))
      );
      const statusBtns = [
        { k: "all", t: `本组 ${packPool.length}` },
        { k: "todo", t: `待斩 ${pTodo}` },
        { k: "fuzzy", t: `二刷 ${pFuzzy}` },
        { k: "slashed", t: `已斩 ${pDone}` }
      ];
      scopeBox.innerHTML = packBtns.map((p) => `<button type="button" class="tab-btn ${v.packFilter === p.k ? "active" : ""}" data-v-pack="${p.k}">${p.t}</button>`).join("")
        + statusBtns.map((s) => `<button type="button" class="tab-btn ${v.statusFilter === s.k ? "active" : ""}" data-v-st="${s.k}">${s.t}</button>`).join("");

      scopeBox.querySelectorAll("[data-v-pack]").forEach((b) => {
        b.onclick = () => {
          v.packFilter = Number(b.getAttribute("data-v-pack"));
          v.statusFilter = "all";
          const list = getFilteredVocabCards();
          if (list.length) v.cardNo = list[0].cardNo;
          saveState();
          render();
        };
      });
      scopeBox.querySelectorAll("[data-v-st]").forEach((b) => {
        b.onclick = () => {
          v.statusFilter = b.getAttribute("data-v-st");
          const list = getFilteredVocabCards();
          if (list.length) v.cardNo = list[0].cardNo;
          render();
        };
      });
      return;
    }

    if (subj === "cet4" && view === "spoken") {
      const sp = state.cet4.spoken;
      modeTabs.className = "mode-tabs cols-3";
      modeTabs.innerHTML = [
        { k: "all", t: `全部情景 ${cet4M.spokenTotal}` },
        { k: "AI与日常英文交流", t: "🤖 AI与日常聊天 (30)" },
        { k: "四级汉译英与观点表达", t: "📝 四级翻译与观点 (30)" }
      ].map((g) => `<button type="button" class="tab-btn ${sp.groupFilter === g.k ? "active" : ""}" data-sp-grp="${g.k}">${g.t}</button>`).join("");
      modeTabs.querySelectorAll("[data-sp-grp]").forEach((b) => {
        b.onclick = () => {
          sp.groupFilter = b.getAttribute("data-sp-grp");
          sp.statusFilter = "all";
          const list = getFilteredSentenceCards();
          if (list.length) sp.cardNo = list[0].cardNo;
          render();
        };
      });

      const grpPool = sp.groupFilter === "all"
        ? (CET4_SPOKEN.sentenceChallenges || [])
        : (CET4_SPOKEN.sentenceChallenges || []).filter((c) => c.group === sp.groupFilter);
      let gDone = 0, gFuzzy = 0;
      grpPool.forEach((c) => {
        if (sp.statusByNo[c.cardNo] === "slashed") gDone += 1;
        else if (sp.statusByNo[c.cardNo] === "fuzzy") gFuzzy += 1;
      });
      scopeBox.className = "scope-filters cols-4";
      scopeBox.innerHTML = [
        { k: "all", t: `本组 ${grpPool.length}` },
        { k: "todo", t: `待练 ${Math.max(0, grpPool.length - gDone)}` },
        { k: "fuzzy", t: `二刷 ${gFuzzy}` },
        { k: "slashed", t: `已通关 ${gDone}` }
      ].map((s) => `<button type="button" class="tab-btn ${sp.statusFilter === s.k ? "active" : ""}" data-sp-st="${s.k}">${s.t}</button>`).join("");
      scopeBox.querySelectorAll("[data-sp-st]").forEach((b) => {
        b.onclick = () => {
          sp.statusFilter = b.getAttribute("data-sp-st");
          const list = getFilteredSentenceCards();
          if (list.length) sp.cardNo = list[0].cardNo;
          render();
        };
      });
      return;
    }

    if (subj === "ncre3" && view === "lab") {
      const lb = state.ncre3.lab;
      modeTabs.className = "mode-tabs cols-5";
      modeTabs.innerHTML = [
        { k: "all", t: `全靶场 ${ncre3M.labTotal}` },
        { k: "vlsm_table", t: "① IP子网表" },
        { k: "router_switch_cli", t: "② 路由交换CLI" },
        { k: "dhcp_packet", t: "③ DHCP抓包" },
        { k: "sniffer_protocol", t: "④ Sniffer排障" }
      ].map((t) => `<button type="button" class="tab-btn ${lb.typeFilter === t.k ? "active" : ""}" data-lb-tf="${t.k}">${t.t}</button>`).join("");
      modeTabs.querySelectorAll("[data-lb-tf]").forEach((b) => {
        b.onclick = () => {
          lb.typeFilter = b.getAttribute("data-lb-tf");
          lb.statusFilter = "all";
          const list = getFilteredLabs();
          if (list.length) lb.labNo = list[0].labNo;
          render();
        };
      });

      const grpPool = lb.typeFilter === "all"
        ? (NCRE3_LAB.comprehensiveLabs || [])
        : (NCRE3_LAB.comprehensiveLabs || []).filter((c) => c.labType === lb.typeFilter);
      let gDone = 0, gFuzzy = 0;
      grpPool.forEach((c) => {
        if (lb.statusByNo[c.labNo] === "slashed") gDone += 1;
        else if (lb.statusByNo[c.labNo] === "fuzzy") gFuzzy += 1;
      });
      scopeBox.className = "scope-filters cols-4";
      scopeBox.innerHTML = [
        { k: "all", t: `本组 ${grpPool.length}` },
        { k: "todo", t: `待破 ${Math.max(0, grpPool.length - gDone)}` },
        { k: "fuzzy", t: `二刷 ${gFuzzy}` },
        { k: "slashed", t: `已斩 ${gDone}` }
      ].map((s) => `<button type="button" class="tab-btn ${lb.statusFilter === s.k ? "active" : ""}" data-lb-st="${s.k}">${s.t}</button>`).join("");
      scopeBox.querySelectorAll("[data-lb-st]").forEach((b) => {
        b.onclick = () => {
          lb.statusFilter = b.getAttribute("data-lb-st");
          const list = getFilteredLabs();
          if (list.length) lb.labNo = list[0].labNo;
          render();
        };
      });
      return;
    }

    if (subj === "ncre3" && view === "app20") {
      const ap = state.ncre3.app20;
      modeTabs.className = "mode-tabs cols-2";
      modeTabs.innerHTML = `
        <button type="button" class="tab-btn ${ap.maskSteps ? "active" : ""}" data-ap-mask="1">🎯 闭卷推导自测</button>
        <button type="button" class="tab-btn ${!ap.maskSteps ? "active" : ""}" data-ap-mask="0">📖 展开二进制推导</button>
      `;
      modeTabs.querySelectorAll("[data-ap-mask]").forEach((b) => {
        b.onclick = () => {
          ap.maskSteps = b.getAttribute("data-ap-mask") === "1";
          render();
        };
      });
      scopeBox.className = "scope-filters cols-4";
      scopeBox.innerHTML = [
        { k: "all", t: `全部 ${ncre3M.appTotal}` },
        { k: "todo", t: `待攻克 ${ncre3M.appTodo}` },
        { k: "fuzzy", t: `二刷 ${ncre3M.appFuzzy}` },
        { k: "slashed", t: `已斩 ${ncre3M.appSlashed}` }
      ].map((s) => `<button type="button" class="tab-btn ${ap.statusFilter === s.k ? "active" : ""}" data-ap-st="${s.k}">${s.t}</button>`).join("");
      scopeBox.querySelectorAll("[data-ap-st]").forEach((b) => {
        b.onclick = () => {
          ap.statusFilter = b.getAttribute("data-ap-st");
          const list = getFilteredApp20Cards();
          if (list.length) ap.cardNo = list[0].cardNo;
          render();
        };
      });
      return;
    }

    // Bank view (both subjects)
    const b = getActiveBankState();
    const curM = subj === "cet4" ? cet4M : ncre3M;
    modeTabs.className = "mode-tabs cols-3";
    modeTabs.innerHTML = [
      { k: "practice", t: "◈ 实战刷题判分" },
      { k: "study", t: "▤ 背题透视速览" },
      { k: "exam", t: "◷ 100分全真模考" }
    ].map((m) => `<button type="button" class="tab-btn ${b.mode === m.k ? "active" : ""}" data-bank-mode="${m.k}">${m.t}</button>`).join("");
    modeTabs.querySelectorAll("[data-bank-mode]").forEach((btn) => {
      btn.onclick = () => {
        stopSpeech();
        const m = btn.getAttribute("data-bank-mode");
        if (m === "exam") {
          startSimulationExam100();
          return;
        }
        stopExamTimer();
        b.mode = m;
        if (b.scope === "exam100") buildSubjectDeck(subj, "all", false);
        saveState();
        render();
      };
    });

    const scopes = subj === "cet4"
      ? [
          { k: "all", t: `全库 ${curM.qTotal}` },
          { k: "single", t: "听力/阅读单选" },
          { k: "multiple", t: "高频搭配多选" },
          { k: "translation", t: "🧩 5句短译" },
          { k: "writing", t: "🧩 5句积木作文" },
          { k: "wrong", t: `错题本 ${curM.wrongCount}` },
          { k: "random20", t: "随机 20 题" }
        ]
      : [
          { k: "all", t: `全库 ${curM.qTotal}` },
          { k: "single", t: `机考单选 ${curM.mcqTotal}` },
          { k: "application", t: `20分应用大题 ${curM.appTotal}` },
          { k: "wrong", t: `错题本 ${curM.wrongCount}` },
          { k: "random20", t: "随机 20 题" }
        ];
    scopeBox.className = "scope-filters";
    scopeBox.innerHTML = scopes
      .map((s) => `<button type="button" class="tab-btn ${b.scope === s.k && b.packNo === 0 ? "active" : ""}" data-bank-scope="${s.k}">${s.t}</button>`)
      .join("");
    scopeBox.querySelectorAll("[data-bank-scope]").forEach((btn) => {
      btn.onclick = () => {
        stopSpeech();
        const sc = btn.getAttribute("data-bank-scope");
        buildSubjectDeck(subj, sc, sc === "random20");
        render();
      };
    });
  }

  /* ==================== 视图 A：双科总控作战台 & 救命一页纸 ==================== */
  function renderHubView(cet4M, ncre3M) {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const isCet4 = state.activeSubject === "cet4";
    const subState = isCet4 ? state.cet4 : state.ncre3;
    const curM = isCet4 ? cet4M : ncre3M;

    if (subState.hubSub === "onepager") {
      const sections = isCet4 ? (CET4_SPOKEN.rescueOnePager || []) : (NCRE3_LAB.rescueOnePager || []);
      const masked = subState.onePagerMasked;
      const rev = subState.onePagerRevealed;
      slot.innerHTML = `
        <article class="question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <h2 style="margin:0;font-size:19px;">📜 ${isCet4 ? "英语四级 & 日常英文对话救命一页纸" : "计算机三级网络技术 · 公式与命令速查一页纸"}</h2>
              <p style="margin:4px 0 0;font-size:12.8px;color:var(--text-secondary);">支持一键遮住核心表达/命令闭卷默背，点击任意遮罩条即可单独翻开</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-secondary btn-compact" id="btn-op-back">← 返回作战总控台</button>
              <button type="button" class="btn-primary btn-compact" id="btn-op-mask">${masked ? "👁 展开全部答案" : "🔑 一键遮住答案自测"}</button>
            </div>
          </div>
          ${sections.map((sec, sIdx) => `
            <section style="margin-top:14px;padding:14px;border-radius:12px;background:var(--bg-card-elevated);border:1px solid var(--border-subtle);">
              <h3 style="margin:0 0 10px;font-size:15px;color:var(--accent-amber);">${escapeHtml(sec.title)}</h3>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${(sec.items || []).map((it, iIdx) => {
                  const key = `${sIdx}_${iIdx}`;
                  const show = !masked || rev[key];
                  return `
                    <div style="padding:9px 12px;border-radius:9px;background:var(--bg-card);border:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:4px;">
                      <strong style="font-size:13px;color:var(--accent-emerald);">▸ ${escapeHtml(it.cue)}</strong>
                      ${show
                        ? `<div style="font-size:13.5px;color:var(--text-primary);">${window.ReviewGrader.formatRichText(it.ans)}</div>`
                        : `<button type="button" class="trap-mask-cover" data-op-rev="${key}">🔒 先脑内默背 · 点此翻开核对</button>`}
                    </div>
                  `;
                }).join("")}
              </div>
            </section>
          `).join("")}
        </article>
      `;
      document.getElementById("btn-op-back").onclick = () => { subState.hubSub = "roadmap"; saveState(); render(); };
      document.getElementById("btn-op-mask").onclick = () => {
        subState.onePagerMasked = !subState.onePagerMasked;
        subState.onePagerRevealed = {};
        saveState();
        render();
      };
      slot.querySelectorAll("[data-op-rev]").forEach((b) => {
        b.onclick = () => {
          subState.onePagerRevealed[b.getAttribute("data-op-rev")] = true;
          render();
        };
      });
      return;
    }

    const packsHtml = curM.packProgress.map((pk) => `
      <button type="button" class="thematic-pack-card ${pk.done >= pk.total ? "is-done" : ""}" data-open-pack="${pk.packNo}">
        <div class="tp-head">
          <span class="tp-title">${escapeHtml(pk.label)}</span>
          <span class="tp-count">${pk.done}/${pk.total}</span>
        </div>
        <div class="tp-desc">${escapeHtml(pk.desc)}</div>
        <div class="tp-bar"><div class="tp-bar-fill" style="width:${pk.pct}%;"></div></div>
      </button>
    `).join("");

    if (isCet4) {
      slot.innerHTML = `
        <div class="sprint-hub-wrap">
          <section class="sprint-hero-card">
            <div class="sprint-hero-head">
              <div>
                <h2 class="sprint-hero-title">🎙️ 英语四级 × 60天直接英文交流作战盘</h2>
                <p class="sprint-hero-sub">拒绝死背孤立中文词义！用 <strong>379 张发音活词块 + 60 关情景开口造句 + 117 道四级真题</strong> 打通「听得懂、写得出、能直接用英文跟 AI 丝滑对话」闭环。</p>
              </div>
            </div>
            <div class="sprint-kpi-grid">
              <div class="sprint-kpi-box">
                <span class="sprint-kpi-label">活词块掌握</span>
                <strong class="sprint-kpi-val">${cet4M.vocabSlashed}/${cet4M.vocabTotal}</strong>
                <span class="sprint-kpi-sub">8大口语与四级包</span>
              </div>
              <div class="sprint-kpi-box">
                <span class="sprint-kpi-label">开口造句通关</span>
                <strong class="sprint-kpi-val" style="color:var(--accent-emerald);">${cet4M.spokenSlashed}/${cet4M.spokenTotal}</strong>
                <span class="sprint-kpi-sub">AI口语30 · 四级30</span>
              </div>
              <div class="sprint-kpi-box">
                <span class="sprint-kpi-label">四级真题掌握</span>
                <strong class="sprint-kpi-val" style="color:var(--accent-amber);">${cet4M.qMastered}/${cet4M.qTotal}</strong>
                <span class="sprint-kpi-sub">总进度 ${cet4M.pct}%</span>
              </div>
            </div>
            <div class="sprint-hero-actions">
              <button type="button" class="btn-primary" id="btn-hub-continue" style="width:100%;">▶ 智能连刷下一未掌握词块/造句（剩 ${cet4M.totalItems - cet4M.totalDone} 项）</button>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;margin-top:8px;">
                <button type="button" class="btn-secondary btn-compact" id="btn-hub-spoken">💬 开口造句</button>
                <button type="button" class="btn-secondary btn-compact" id="btn-hub-exam">◷ 100分模考</button>
                <button type="button" class="btn-secondary btn-compact" id="btn-hub-onepager">📜 口语一页纸</button>
              </div>
            </div>
          </section>

          <article class="sprint-phase-card">
            <div class="sprint-phase-head">
              <span class="sprint-phase-badge">阶段 1 · 每日 25 分钟</span>
              <span class="sprint-phase-pts">已斩 ${cet4M.vocabSlashed}/${cet4M.vocabTotal}</span>
            </div>
            <button type="button" class="btn-primary btn-compact" id="btn-go-vocab">⚡ 进入三维发音活词卡（看英想义 / 听音盲打拼写）</button>
            <h3 class="sprint-phase-title">8 大场景活词块闯关包（四级核心词 + 直接和我英文聊天的实用短语）</h3>
            <p class="sprint-phase-desc">每张词卡均带英美真人离线朗读、一句能直接对 AI 说的口语活句与四级同义替换考法，点选任一专题包即可专场连刷：</p>
            <div class="thematic-packs-grid">${packsHtml}</div>
          </article>

          <article class="sprint-phase-card">
            <div class="sprint-phase-head">
              <span class="sprint-phase-badge">阶段 2 · 主动输出破冰</span>
              <span class="sprint-phase-pts">已通关 ${cet4M.spokenSlashed}/${cet4M.spokenTotal}</span>
            </div>
            <button type="button" class="btn-primary btn-compact" id="btn-go-spoken2">💬 开启 60 关情景中译英开口造句沙盒</button>
            <h3 class="sprint-phase-title">从“认得词”跨到“张嘴能聊”：30 关 AI 协作口语 + 30 关四级短句表达</h3>
            <p class="sprint-phase-desc">先用词块芯片 5 秒拼出短句破除开口恐惧，实时对照「🟢 零基础保底短句（5~8个简单词）」与「🔵 顺口加分地道句」，基础薄弱也能立刻开口！</p>
          </article>

          <article class="sprint-phase-card">
            <div class="sprint-phase-head">
              <span class="sprint-phase-badge">阶段 3 · 考场提分封顶</span>
              <span class="sprint-phase-pts">已掌握 ${cet4M.qMastered}/${cet4M.qTotal}</span>
            </div>
            <button type="button" class="btn-primary btn-compact" id="btn-go-cet4bank">🎯 刷四级真题精练（听力阅读 / 🧩 5句短译 / 🧩 5句积木作文）</button>
            <h3 class="sprint-phase-title">117 道四级核心真题与 100 分限时仿真考场（零背大段范文！）</h3>
            <p class="sprint-phase-desc">全题配无字母防混题眼；彻底告别死背百词大段范文，翻译与写作内置「乐高 5 句初中简单词搭积木工坊」，点词块逐句拼完即拿高分。</p>
          </article>
        </div>
      `;
      document.getElementById("btn-hub-continue").onclick = () => launchSmartContinue();
      document.getElementById("btn-hub-spoken").onclick = () => { state.cet4.view = "spoken"; saveState(); render(); };
      document.getElementById("btn-hub-exam").onclick = () => startSimulationExam100();
      document.getElementById("btn-hub-onepager").onclick = () => { state.cet4.hubSub = "onepager"; saveState(); render(); };
      document.getElementById("btn-go-vocab").onclick = () => { state.cet4.view = "vocab"; saveState(); render(); };
      document.getElementById("btn-go-spoken2").onclick = () => { state.cet4.view = "spoken"; saveState(); render(); };
      document.getElementById("btn-go-cet4bank").onclick = () => { state.cet4.view = "bank"; buildSubjectDeck("cet4", "all", false); render(); };
      slot.querySelectorAll("[data-open-pack]").forEach((b) => {
        b.onclick = () => {
          state.cet4.view = "vocab";
          state.cet4.vocab.packFilter = Number(b.getAttribute("data-open-pack"));
          state.cet4.vocab.statusFilter = "all";
          const list = getFilteredVocabCards();
          if (list.length) state.cet4.vocab.cardNo = list[0].cardNo;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        };
      });
    } else {
      slot.innerHTML = `
        <div class="sprint-hub-wrap">
          <section class="sprint-hero-card">
            <div class="sprint-hero-head">
              <div>
                <h2 class="sprint-hero-title">🖧 计算机三级 · 网络技术机考 100 分通关盘</h2>
                <p class="sprint-hero-sub">严格对标官方机考题型配比：<strong>240 道 8 包高频选择（40分）+ 44 关上机综合填空与 CLI 终端靶场（40分）+ 15 道压轴路由汇聚应用大题（20分）</strong>。</p>
              </div>
            </div>
            <div class="sprint-kpi-grid">
              <div class="sprint-kpi-box">
                <span class="sprint-kpi-label">机考单选8包</span>
                <strong class="sprint-kpi-val">${ncre3M.mcqMastered}/${ncre3M.mcqTotal}</strong>
                <span class="sprint-kpi-sub">占机考 40 分</span>
              </div>
              <div class="sprint-kpi-box">
                <span class="sprint-kpi-label">上机CLI靶场</span>
                <strong class="sprint-kpi-val" style="color:var(--accent-emerald);">${ncre3M.labSlashed}/${ncre3M.labTotal}</strong>
                <span class="sprint-kpi-sub">占综合题 40 分</span>
              </div>
              <div class="sprint-kpi-box">
                <span class="sprint-kpi-label">20分汇聚大题</span>
                <strong class="sprint-kpi-val" style="color:var(--accent-amber);">${ncre3M.appSlashed}/${ncre3M.appTotal}</strong>
                <span class="sprint-kpi-sub">占应用题 20 分</span>
              </div>
            </div>
            <div class="sprint-hero-actions">
              <button type="button" class="btn-primary" id="btn-ncre-continue" style="width:100%;">▶ 智能连刷下一未攻克考点（剩 ${ncre3M.totalItems - ncre3M.totalDone} 项）</button>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;margin-top:8px;">
                <button type="button" class="btn-secondary btn-compact" id="btn-ncre-lab">💻 CLI靶场</button>
                <button type="button" class="btn-secondary btn-compact" id="btn-ncre-exam">◷ 100分机考</button>
                <button type="button" class="btn-secondary btn-compact" id="btn-ncre-onepager">📜 命令一页纸</button>
              </div>
            </div>
          </section>

          <article class="sprint-phase-card">
            <div class="sprint-phase-head">
              <span class="sprint-phase-badge">模块 1 · 机考选择题 40 分</span>
              <span class="sprint-phase-pts">已斩 ${ncre3M.mcqMastered}/${ncre3M.mcqTotal}</span>
            </div>
            <h3 class="sprint-phase-title">8 大官方高频考点闯关包（每题配零字母冲突秒杀题眼）</h3>
            <p class="sprint-phase-desc">涵盖 OC-3/RPR 速率、VLSM 子网速算、Catalyst 6500 CatOS vs 3548 IOS 语法对比、OSPF 反掩码、DHCP/DNS、PIX 防火墙与 SNMP：</p>
            <div class="thematic-packs-grid">${packsHtml}</div>
          </article>

          <article class="sprint-phase-card">
            <div class="sprint-phase-head">
              <span class="sprint-phase-badge">模块 2 · 上机综合填空 40 分</span>
              <span class="sprint-phase-pts">已斩 ${ncre3M.labSlashed}/${ncre3M.labTotal}</span>
            </div>
            <button type="button" class="btn-primary btn-compact" id="btn-go-lab2">💻 进入 44 关交互式 CLI 终端与子网规划表靶场</button>
            <h3 class="sprint-phase-title">机考 41~44 题四大铁板题型：子网表 + 路由交换命令 + DHCP 抓包 + Sniffer</h3>
            <p class="sprint-phase-desc">仿真终端代码块挖空，支持点选词池秒填或手打命令精确核验，专治正反掩码与 CatOS/IOS 命令混淆。</p>
          </article>

          <article class="sprint-phase-card">
            <div class="sprint-phase-head">
              <span class="sprint-phase-badge">模块 3 · 压轴应用大题 20 分</span>
              <span class="sprint-phase-pts">已斩 ${ncre3M.appSlashed}/${ncre3M.appTotal}</span>
            </div>
            <button type="button" class="btn-primary btn-compact" id="btn-go-app20">📐 攻克 15 道 CIDR 路由汇聚与企业网地址规划压轴题</button>
            <h3 class="sprint-phase-title">机考第 45 题稳拿 20 分：二进制最长公共前缀聚合 + 剩余地址块划分子网</h3>
            <p class="sprint-phase-desc">每题均经 Python ipaddress 严格校验网络位，附完整二进制对齐拆解与四步满分口诀。</p>
          </article>
        </div>
      `;
      document.getElementById("btn-ncre-continue").onclick = () => launchSmartContinue();
      document.getElementById("btn-ncre-lab").onclick = () => { state.ncre3.view = "lab"; saveState(); render(); };
      document.getElementById("btn-ncre-exam").onclick = () => startSimulationExam100();
      document.getElementById("btn-ncre-onepager").onclick = () => { state.ncre3.hubSub = "onepager"; saveState(); render(); };
      document.getElementById("btn-go-lab2").onclick = () => { state.ncre3.view = "lab"; saveState(); render(); };
      document.getElementById("btn-go-app20").onclick = () => { state.ncre3.view = "app20"; saveState(); render(); };
      slot.querySelectorAll("[data-open-pack]").forEach((b) => {
        b.onclick = () => {
          const pno = Number(b.getAttribute("data-open-pack"));
          state.ncre3.view = "bank";
          buildSubjectDeck("ncre3", "pack", false, null, pno);
          render();
          window.scrollTo({ top: 0, behavior: "instant" });
        };
      });
    }
  }

  /* ==================== 视图 B1：英语四级 379 张三维发音活词卡 ==================== */
  function renderCet4VocabView() {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const v = state.cet4.vocab;
    const list = getFilteredVocabCards();
    const card = getCurrentVocabCard();

    if (!card) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:40px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前词包筛选池已全部斩完！</div>
          <p style="color:var(--text-secondary);margin-bottom:16px;">可切换至全部 8 包或前往「💬 开口造句沙盒」把刚背的词块直接用出来。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-secondary" id="btn-v-showall">查看本包全部词卡</button>
            <button type="button" class="btn-primary" id="btn-v-gospoken">💬 去情景开口造句实战</button>
          </div>
        </div>
      `;
      document.getElementById("btn-v-showall").onclick = () => { v.statusFilter = "all"; render(); };
      document.getElementById("btn-v-gospoken").onclick = () => { state.cet4.view = "spoken"; saveState(); render(); };
      return;
    }

    const posInList = list.findIndex((c) => c.cardNo === card.cardNo);
    const st = v.statusByNo[card.cardNo] || "todo";
    const isSpell = v.studyMode === "spell";
    const isRevealed = v.studyMode === "peek" || Boolean(v.revealed[card.cardNo]) || st === "slashed" || (v.spellResult[card.cardNo] && v.spellResult[card.cardNo].checked);
    const accLabel = `${state.tts.lang === "en-GB" ? "UK" : "US"} ${state.tts.rate === 0.82 ? "0.82x" : "1.0x"}`;
    const spRes = v.spellResult[card.cardNo];

    slot.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">活词卡 #${card.cardNo}（本组 ${posInList + 1}/${list.length}）</span>
            <span class="badge-cat">${escapeHtml(card.packLabel)}</span>
            ${st === "slashed" ? `<span class="badge-shuffle" style="color:var(--accent-emerald);border-color:var(--accent-emerald);">✓ 已斩</span>` : ""}
          </div>
          <div class="q-actions-top">
            <button type="button" class="tut-mini-pill ${state.tts.autoSpeak ? "active" : ""}" id="btn-v-autospeak">
              🔊 切卡自动读: ${state.tts.autoSpeak ? "开" : "关"}
            </button>
          </div>
        </div>

        <div class="vocab-stage-box">
          <div class="vocab-term-row">
            <div>
              <div class="vocab-term-main">${isSpell && !isRevealed ? "🔒 [请听发音 & 看下方中文盲打英文词块]" : escapeHtml(card.term)}</div>
              <div class="vocab-phonetic-row" style="margin-top:6px;">
                <span class="vocab-ipa">${isSpell && !isRevealed ? "/ 听音辨词 /" : escapeHtml(card.phonetic)}</span>
                <button type="button" class="tts-wave-btn" id="btn-speak-term">
                  <span>🔊 ${accLabel}</span>
                  <span class="tts-bars"><i></i><i></i><i></i><i></i><i></i></span>
                </button>
              </div>
            </div>
          </div>

          ${isSpell ? `
            <div class="vocab-cn-meaning">
              <span class="vocab-pos-tag">${escapeHtml(card.pos)}</span>
              <span>${escapeHtml(card.cn)}</span>
            </div>
            <div class="spell-try-box">
              <input type="text" class="spell-input" id="vocab-spell-input" value="${escapeHtml(v.spellInput[card.cardNo] || "")}" placeholder="在此输入对应的英文单词或短语（回车核对）..." autocomplete="off" spellcheck="false" />
              <button type="button" class="btn-primary btn-compact" id="btn-check-spell">✓ 核对拼写</button>
              ${!isRevealed ? `<button type="button" class="btn-secondary btn-compact" id="btn-peek-spell">看答案</button>` : ""}
            </div>
            ${spRes && spRes.checked ? `
              <div class="tut-quiz-feedback" style="border-color:${spRes.ok ? "var(--accent-emerald)" : "var(--accent-coral)"};color:${spRes.ok ? "var(--accent-emerald)" : "var(--accent-coral)"};">
                ${spRes.ok ? `⚡ 拼写完全精准！「${escapeHtml(card.term)}」已自动斩掉入库！` : `✕ 标准写法为：${escapeHtml(card.term)}（再读一遍加深肌肉记忆！）`}
              </div>
            ` : ""}
          ` : (
            isRevealed ? `
              <div class="vocab-cn-meaning">
                <span class="vocab-pos-tag">${escapeHtml(card.pos)}</span>
                <span>${escapeHtml(card.cn)}</span>
              </div>
            ` : `
              <button type="button" class="trap-mask-cover" id="btn-v-reveal">🔒 闭卷想义模式：先在脑中想出它的意思与用法，点此（或按空格）翻开释义与口语活句</button>
            `
          )}

          ${isRevealed ? `
            <div class="ai-chat-example-box">
              <div class="ai-chat-head">
                <span>💬 AI Chat & 日常口语实战活句（背熟这句直接开口用）</span>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" class="tut-mini-pill" id="btn-speak-sent-slow">🐢 慢读</button>
                  <button type="button" class="tut-mini-pill active" id="btn-speak-sent">▶ 朗读活句</button>
                </div>
              </div>
              <div class="ai-chat-en">${escapeHtml(card.chatEn)}</div>
              <div class="ai-chat-cn">${escapeHtml(card.chatCn)}</div>
            </div>
            <div class="q-memory-banner">🎯 ${escapeHtml(card.cetTip)}</div>
            ${(card.synonyms && card.synonyms.length) ? `
              <div style="font-size:12.5px;color:var(--text-secondary);">🔄 同义替换锚点：${card.synonyms.map((s) => `<code class="inline-code syn-anchor-chip">${escapeHtml(s)}</code>`).join(" ")}</div>
            ` : ""}
          ` : ""}
        </div>

        <div class="slash-verdict-row" style="margin-top:14px;">
          <button type="button" class="btn-slash-fuzzy ${st === "fuzzy" ? "is-active" : ""}" id="btn-v-fuzzy">⚠️ 没熟 · 进二刷池</button>
          <button type="button" class="btn-slash-kill" id="btn-v-kill">${st === "slashed" ? "✓ 已斩入库（点此撤回）" : "✓ 秒懂会用 · 立即斩掉"}</button>
        </div>
      </article>
    `;

    document.getElementById("btn-speak-term").onclick = () => speakEnglish(card.term, "btn-speak-term");
    document.getElementById("btn-v-autospeak").onclick = () => {
      state.tts.autoSpeak = !state.tts.autoSpeak;
      saveState();
      render();
      if (state.tts.autoSpeak) speakEnglish(card.term, "btn-speak-term");
    };
    const revBtn = document.getElementById("btn-v-reveal");
    if (revBtn) {
      revBtn.onclick = () => {
        v.revealed[card.cardNo] = true;
        render();
        speakEnglish(card.chatEn, "btn-speak-sent");
      };
    }
    const spkSent = document.getElementById("btn-speak-sent");
    if (spkSent) spkSent.onclick = () => speakEnglish(card.chatEn, "btn-speak-sent");
    const spkSentSlow = document.getElementById("btn-speak-sent-slow");
    if (spkSentSlow) spkSentSlow.onclick = () => speakEnglish(card.chatEn, "btn-speak-sent-slow", 0.78);

    const spInp = document.getElementById("vocab-spell-input");
    if (spInp) {
      spInp.oninput = () => { v.spellInput[card.cardNo] = spInp.value; };
      spInp.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const cb = document.getElementById("btn-check-spell");
          if (cb) cb.click();
        }
      };
    }
    const chkSp = document.getElementById("btn-check-spell");
    if (chkSp) {
      chkSp.onclick = () => {
        const val = v.spellInput[card.cardNo] || "";
        const res = window.ReviewGrader.gradeSpellingAttempt(card.term, val);
        v.spellResult[card.cardNo] = { checked: true, ok: res.ok };
        v.revealed[card.cardNo] = true;
        if (res.ok) {
          v.statusByNo[card.cardNo] = "slashed";
          speakEnglish(card.term);
          saveState();
        }
        render();
      };
    }
    const pkSp = document.getElementById("btn-peek-spell");
    if (pkSp) pkSp.onclick = () => { v.revealed[card.cardNo] = true; speakEnglish(card.term); render(); };

    document.getElementById("btn-v-fuzzy").onclick = () => {
      v.statusByNo[card.cardNo] = "fuzzy";
      advanceCardInList(list, card.cardNo, (no) => { v.cardNo = no; });
    };
    document.getElementById("btn-v-kill").onclick = () => {
      if (st === "slashed") {
        delete v.statusByNo[card.cardNo];
        saveState();
        render();
        return;
      }
      v.statusByNo[card.cardNo] = "slashed";
      advanceCardInList(list, card.cardNo, (no) => { v.cardNo = no; });
    };
  }

  function advanceCardInList(list, currentNo, setter) {
    const idx = list.findIndex((x) => (x.cardNo || x.labNo) === currentNo);
    if (idx >= 0 && idx < list.length - 1) {
      const nextItem = list[idx + 1];
      setter(nextItem.cardNo || nextItem.labNo);
      if (state.activeSubject === "cet4" && state.cet4.view === "vocab" && state.tts.autoSpeak) {
        const nc = VOCAB_BY_NO.get(nextItem.cardNo);
        if (nc) speakEnglish(nc.term);
      }
    }
    saveState();
    render();
  }

  /* ==================== 视图 B2：英语四级 60 关情景开口造句沙盒 ==================== */
  function renderCet4SpokenView() {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const sp = state.cet4.spoken;
    const list = getFilteredSentenceCards();
    const card = getCurrentSentenceCard();

    if (!card) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:40px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前造句分组已全部通关！</div>
          <button type="button" class="btn-primary" id="btn-sp-resetf">显示全部 60 关</button>
        </div>
      `;
      document.getElementById("btn-sp-resetf").onclick = () => { sp.statusFilter = "all"; render(); };
      return;
    }

    const pos = list.findIndex((c) => c.cardNo === card.cardNo);
    const st = sp.statusByNo[card.cardNo] || "todo";
    if (!sp.chunkOrder[card.cardNo]) {
      sp.chunkOrder[card.cardNo] = window.ReviewGrader.shuffleArray([].concat(card.chunks || [], card.distractors || []));
    }
    const pool = sp.chunkOrder[card.cardNo];
    const picked = sp.pickedChunks[card.cardNo] || [];
    const draft = sp.draftText[card.cardNo] !== undefined ? sp.draftText[card.cardNo] : picked.join(" ");
    const graded = sp.graded[card.cardNo];

    slot.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">开口造句 #${card.cardNo}（${pos + 1}/${list.length}）</span>
            <span class="badge-cat">${escapeHtml(card.sceneTag)}</span>
            ${st === "slashed" ? `<span class="badge-shuffle" style="color:var(--accent-emerald);border-color:var(--accent-emerald);">✓ 已通关</span>` : ""}
          </div>
        </div>

        <div class="sentence-prompt-box">
          <div style="font-size:12px;font-weight:800;color:var(--accent-amber);margin-bottom:4px;">💬 请用英语表达以下聊天/四级意图（可点词块秒拼，也可直接在框内自由盲打）：</div>
          <div style="font-size:17px;font-weight:800;color:var(--text-primary);">${escapeHtml(card.promptCn)}</div>
        </div>

        <div style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:12.2px;color:var(--text-secondary);">① 快捷词块拼句区（含干扰词块，点击下方词块拼装，点击已选词块可撤回）：</span>
            <button type="button" class="tut-mini-pill" id="btn-sp-clear">↺ 清空重拼</button>
          </div>
          <div class="chunk-assembly-zone" id="sp-assembly-zone">
            ${picked.length
              ? picked.map((ck, idx) => `<button type="button" class="chunk-chip in-slot" data-unpick-idx="${idx}">${escapeHtml(ck)} ✕</button>`).join("")
              : `<span style="font-size:12.5px;color:var(--text-muted);">点击下方词块快速组句，或在下方输入框直接盲打整句英文...</span>`}
          </div>
          <div class="chunk-pool-zone" style="margin-top:8px;">
            ${pool.map((ck, idx) => {
              const usedCnt = picked.filter((x) => x === ck).length;
              const availCnt = pool.filter((x) => x === ck).length;
              const disabled = usedCnt >= availCnt;
              return `<button type="button" class="chunk-chip ${disabled ? "is-used" : ""}" data-pick-chunk="${idx}" ${disabled ? "disabled" : ""}>${escapeHtml(ck)}</button>`;
            }).join("")}
          </div>
        </div>

        <div style="margin-top:12px;">
          <textarea id="sp-free-input" class="short-textarea" rows="2" placeholder="② 英文盲打造句框（点词块会自动同步到此，也可直接用自己的话自由写英文）...">${escapeHtml(draft)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center;justify-content:space-between;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-primary btn-compact" id="btn-sp-grade">✓ 智能口语诊断判分</button>
              <button type="button" class="btn-secondary btn-compact" id="btn-sp-basic">🟢 填入零基础保底短句</button>
              <button type="button" class="btn-secondary btn-compact" id="btn-sp-prefill">✦ 填入顺口加分句</button>
            </div>
            ${graded ? `<span class="badge-shuffle" style="font-size:13.5px;padding:4px 11px;color:${graded.isPass ? "var(--accent-emerald)" : "var(--accent-coral)"};border-color:${graded.isPass ? "var(--accent-emerald)" : "var(--accent-coral)"};">★ ${graded.pct}分 · ${graded.isPass ? "Pass 地道达标" : "待加强"}</span>` : ""}
          </div>
        </div>

        ${graded ? `
          <div class="feedback-panel ${graded.isPass ? "is-correct" : "is-wrong"}" style="margin-top:14px;">
            <div class="feedback-head">${graded.isFull ? "⚡ 完美地道表达！已自动标记本关通关！" : graded.isPass ? "✓ 核心表达达标！对比下方母语级口语与四级书面双版本精进：" : "✕ 核心词块尚未完全命中，对照下方双版本跟读两遍："}</div>
            <div style="display:flex;flex-direction:column;gap:5px;margin:8px 0;">
              ${(graded.kpResults || []).map((kp) => `<div class="kp-row ${kp.matched ? "is-hit" : "is-miss"}">${kp.matched ? "✓ 命中词块" : "○ 待补词块"}：${escapeHtml(kp.label)}</div>`).join("")}
            </div>
            <div class="dual-ref-compare">
              <div class="ref-sent-card">
                <div class="ref-sent-tag">
                  <span>🟢 零基础保底短句（5~8个简单词，先张嘴说对！）</span>
                  <button type="button" class="tut-mini-pill active" id="btn-spk-formal">🔊 朗读</button>
                </div>
                <div style="font-size:14.5px;font-weight:700;color:var(--text-primary);">${escapeHtml(card.basicEn || card.formalEn)}</div>
              </div>
              <div class="ref-sent-card is-formal">
                <div class="ref-sent-tag">
                  <span>🔵 顺口加分地道句（聊 AI / 四级写译通用）</span>
                  <button type="button" class="tut-mini-pill" id="btn-spk-spoken">🔊 朗读</button>
                </div>
                <div style="font-size:14px;font-weight:600;color:var(--text-primary);">${escapeHtml(card.spokenEn)}</div>
                ${(card.chunks && card.chunks.length) ? `<div class="chunk-order-hint">🧩 语序切分：${card.chunks.map((ck) => `<span>${escapeHtml(ck)}</span>`).join("<i>/</i>")}</div>` : ""}
              </div>
            </div>
            ${card.tip ? `<div class="q-memory-banner" style="margin-top:10px;">💡 ${escapeHtml(card.tip)}</div>` : ""}
          </div>
        ` : ""}

        <div class="slash-verdict-row" style="margin-top:14px;">
          <button type="button" class="btn-slash-fuzzy ${st === "fuzzy" ? "is-active" : ""}" id="btn-sp-fuzzy">⚠️ 还不顺口 · 进二刷</button>
          <button type="button" class="btn-slash-kill" id="btn-sp-kill">${st === "slashed" ? "✓ 已通关（点此撤回）" : "✓ 已能脱口而出 · 斩掉"}</button>
        </div>
      </article>
    `;

    slot.querySelectorAll("[data-pick-chunk]").forEach((b) => {
      b.onclick = () => {
        const idx = Number(b.getAttribute("data-pick-chunk"));
        const arr = (sp.pickedChunks[card.cardNo] || []).slice();
        arr.push(pool[idx]);
        sp.pickedChunks[card.cardNo] = arr;
        sp.draftText[card.cardNo] = arr.join(" ");
        render();
      };
    });
    slot.querySelectorAll("[data-unpick-idx]").forEach((b) => {
      b.onclick = () => {
        const idx = Number(b.getAttribute("data-unpick-idx"));
        const arr = (sp.pickedChunks[card.cardNo] || []).slice();
        arr.splice(idx, 1);
        sp.pickedChunks[card.cardNo] = arr;
        sp.draftText[card.cardNo] = arr.join(" ");
        render();
      };
    });
    document.getElementById("btn-sp-clear").onclick = () => {
      sp.pickedChunks[card.cardNo] = [];
      sp.draftText[card.cardNo] = "";
      delete sp.graded[card.cardNo];
      render();
    };
    const ta = document.getElementById("sp-free-input");
    if (ta) {
      ta.oninput = () => { sp.draftText[card.cardNo] = ta.value; };
    }
    const spBasicBtn = document.getElementById("btn-sp-basic");
    if (spBasicBtn) {
      spBasicBtn.onclick = () => {
        sp.pickedChunks[card.cardNo] = [];
        sp.draftText[card.cardNo] = card.basicEn || card.formalEn;
        render();
      };
    }
    document.getElementById("btn-sp-prefill").onclick = () => {
      sp.pickedChunks[card.cardNo] = (card.chunks || []).slice();
      sp.draftText[card.cardNo] = card.spokenEn;
      render();
    };
    document.getElementById("btn-sp-grade").onclick = () => {
      const txt = sp.draftText[card.cardNo] !== undefined ? sp.draftText[card.cardNo] : (ta ? ta.value : "");
      const res = window.ReviewGrader.gradeSentenceChallenge(card, txt);
      sp.graded[card.cardNo] = res;
      if (res.isPass) {
        sp.statusByNo[card.cardNo] = "slashed";
        speakEnglish(card.spokenEn);
        saveState();
      }
      render();
    };
    const bSpk1 = document.getElementById("btn-spk-spoken");
    if (bSpk1) bSpk1.onclick = () => speakEnglish(card.spokenEn, "btn-spk-spoken");
    const bSpk2 = document.getElementById("btn-spk-formal");
    if (bSpk2) bSpk2.onclick = () => speakEnglish(card.formalEn, "btn-spk-formal");

    document.getElementById("btn-sp-fuzzy").onclick = () => {
      sp.statusByNo[card.cardNo] = "fuzzy";
      advanceCardInList(list, card.cardNo, (no) => { sp.cardNo = no; });
    };
    document.getElementById("btn-sp-kill").onclick = () => {
      if (st === "slashed") {
        delete sp.statusByNo[card.cardNo];
        saveState();
        render();
        return;
      }
      sp.statusByNo[card.cardNo] = "slashed";
      advanceCardInList(list, card.cardNo, (no) => { sp.cardNo = no; });
    };
  }

  /* ==================== 视图 C1：三级网络 44 关上机 CLI / VLSM 综合靶场 ==================== */
  function renderNcre3LabView() {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const lb = state.ncre3.lab;
    const list = getFilteredLabs();
    const item = getCurrentLab();

    if (!item) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:40px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 当前综合靶场分组已全部攻克！</div>
          <button type="button" class="btn-primary" id="btn-lb-all">查看本组全部靶场</button>
        </div>
      `;
      document.getElementById("btn-lb-all").onclick = () => { lb.statusFilter = "all"; render(); };
      return;
    }

    const pos = list.findIndex((c) => c.labNo === item.labNo);
    const st = lb.statusByNo[item.labNo] || "todo";
    const vals = lb.slotValues[item.labNo] || {};
    const graded = lb.graded[item.labNo];
    const slots = (item.blanks || []).map((b) => b.slot);
    if (!slots.includes(lb.activeSlot)) lb.activeSlot = slots[0] || "空1";

    if (!lb.poolOrder[item.labNo]) {
      const answers = (item.blanks || []).map((b) => b.answer);
      lb.poolOrder[item.labNo] = window.ReviewGrader.shuffleArray(answers.concat(item.distractors || []));
    }
    const pool = lb.poolOrder[item.labNo];

    // Build slot pill map & render structured VLSM/Sniffer tables + scrollable CLI blocks
    const pillByToken = {};
    const tblPillByToken = {};
    (item.blanks || []).forEach((b) => {
      const sName = b.slot;
      const curVal = vals[sName] || "";
      let cls = "lab-slot-inline";
      if (graded) {
        const d = (graded.details || []).find((x) => x.slot === sName);
        cls += d && d.matched ? " is-filled" : " is-wrong-slot";
      } else if (lb.activeSlot === sName) {
        cls += " is-active-slot";
      } else if (curVal) {
        cls += " is-filled";
      }
      const disp = curVal ? `${sName}: ${escapeHtml(curVal)}` : `[${sName}: 待填]`;
      const tblDisp = curVal ? `✓ ${escapeHtml(curVal)}` : `[${sName}]`;
      pillByToken[`[${escapeHtml(sName)}]`] = `<button type="button" class="${cls}" data-focus-slot="${escapeHtml(sName)}">${disp}</button>`;
      tblPillByToken[`[${escapeHtml(sName)}]`] = `<button type="button" class="${cls}" data-focus-slot="${escapeHtml(sName)}">${tblDisp}</button>`;
    });

    const injectSlotPills = (escapedStr, useCompactTbl) => {
      let out = escapedStr;
      const mp = useCompactTbl ? tblPillByToken : pillByToken;
      Object.keys(mp).forEach((tok) => {
        out = out.split(tok).join(mp[tok]);
      });
      return out;
    };

    const rawLines = String(item.codeOrTable || "").split("\n");
    const sepRe = /^[\s\-+|=]+$/;
    const blocks = [];
    let idxLine = 0;
    while (idxLine < rawLines.length) {
      if (rawLines[idxLine].includes("|")) {
        const tblLines = [];
        while (idxLine < rawLines.length && (rawLines[idxLine].includes("|") || sepRe.test(rawLines[idxLine]))) {
          if (!sepRe.test(rawLines[idxLine])) {
            tblLines.push(rawLines[idxLine]);
          }
          idxLine += 1;
        }
        if (tblLines.length >= 2) {
          const rows = tblLines.map((rl) => rl.trim().replace(/^\||\|$/g, "").split("|").map((c) => injectSlotPills(escapeHtml(c.trim()), true)));
          const isSnif = rows[0].length >= 7 || item.labType === "sniffer_protocol";
          const headHtml = `<thead><tr>${rows[0].map((c) => `<th>${c}</th>`).join("")}</tr></thead>`;
          const bodyHtml = `<tbody>${rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>`;
          blocks.push(`<div class="ncre-table-scroll"><table class="ncre-vlsm-table ${isSnif ? "is-sniffer-table" : ""}">${headHtml}${bodyHtml}</table></div>`);
        } else {
          blocks.push(`<pre class="ncre-terminal-pre">${injectSlotPills(escapeHtml(tblLines.join("\n")), false)}</pre>`);
        }
      } else {
        const preLines = [];
        while (idxLine < rawLines.length && !rawLines[idxLine].includes("|")) {
          preLines.push(rawLines[idxLine]);
          idxLine += 1;
        }
        const joined = preLines.join("\n").replace(/^\n+|\n+$/g, "");
        if (joined.trim()) {
          blocks.push(`<pre class="ncre-terminal-pre">${injectSlotPills(escapeHtml(joined), false)}</pre>`);
        }
      }
    }
    const terminalBodyHtml = blocks.join("");

    slot.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">上机靶场 #${item.labNo}（${pos + 1}/${list.length} · 10分）</span>
            <span class="badge-cat">${escapeHtml(item.groupLabel)}</span>
            ${st === "slashed" ? `<span class="badge-shuffle" style="color:var(--accent-emerald);border-color:var(--accent-emerald);">✓ 已斩</span>` : ""}
          </div>
        </div>

        <h3 style="margin:0 0 6px;font-size:16.5px;">${escapeHtml(item.title)}</h3>
        <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(item.scenario)}</p>

        <div class="ncre-terminal-card">
          <div class="ncre-terminal-bar">
            <span class="term-dots"><i></i><i></i><i></i></span>
            <span>Terminal — NCRE-3 Lab (${escapeHtml(item.labType)})${terminalBodyHtml.includes("ncre-vlsm-table") ? " · ⇄ 宽表可横滑" : ""}</span>
          </div>
          ${terminalBodyHtml}
        </div>

        <div style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <span style="font-size:12.5px;color:var(--accent-sky);font-weight:700;">▶ 当前激活槽位：【${escapeHtml(lb.activeSlot)}】 — 点击下方候选参数一键填入，或在逐空框中手打：</span>
            <button type="button" class="tut-mini-pill" id="btn-lb-reset">↺ 清空重填</button>
          </div>
          <div class="chunk-pool-zone">
            ${pool.map((val, idx) => `<button type="button" class="chunk-chip" data-lb-pick="${idx}"><code>${escapeHtml(val)}</code></button>`).join("")}
          </div>
        </div>

        <div class="tut-vocab-grid" style="margin-top:12px;">
          ${(item.blanks || []).map((b) => `
            <div class="tut-blank-item" style="border-color:${lb.activeSlot === b.slot ? "var(--accent-sky)" : "var(--border-subtle)"};">
              <span class="tut-blank-cue"><strong>[${escapeHtml(b.slot)}]</strong> ${escapeHtml(String(b.cue || "").replace(/^\s*(?:\[\s*空\s*\d+\s*\]|【\s*空\s*\d+\s*】)\s*/u, ""))}</span>
              <input type="text" class="spell-input" style="padding:6px 10px;font-size:13.5px;min-width:0;" data-slot-input="${escapeHtml(b.slot)}" value="${escapeHtml(vals[b.slot] || "")}" placeholder="点上方参数或手打命令/IP..." autocomplete="off" spellcheck="false" />
            </div>
          `).join("")}
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn-primary btn-compact" id="btn-lb-grade">✓ 核验上机配置判分</button>
          <button type="button" class="btn-secondary btn-compact" id="btn-lb-prefill">✦ 填入标准满分参数</button>
        </div>

        ${graded ? `
          <div class="feedback-panel ${graded.isFull ? "is-correct" : "is-wrong"}" style="margin-top:14px;">
            <div class="feedback-head">${graded.isFull ? `⚡ 4 空全对（10/10 分）！本关上机靶场已自动斩掉！` : `✕ 命中 ${graded.hits}/${graded.total} 空，核对下方标准参数与排雷铁律：`}</div>
            <div style="display:flex;flex-direction:column;gap:5px;margin:8px 0;">
              ${(graded.details || []).map((d) => `
                <div class="kp-row ${d.matched ? "is-hit" : "is-miss"}">
                  ${d.matched ? "✓" : "✕"} [${escapeHtml(d.slot)}] 你的答案：<code>${escapeHtml(d.userValue || "(空)")}</code> ｜ 标准答案：<code>${escapeHtml(d.answer)}</code>
                </div>
              `).join("")}
            </div>
            <div class="q-memory-banner">💡 ${escapeHtml(item.ruleTip)}</div>
          </div>
        ` : ""}

        <div class="slash-verdict-row" style="margin-top:14px;">
          <button type="button" class="btn-slash-fuzzy ${st === "fuzzy" ? "is-active" : ""}" id="btn-lb-fuzzy">⚠️ 易混 · 进二刷池</button>
          <button type="button" class="btn-slash-kill" id="btn-lb-kill">${st === "slashed" ? "✓ 已斩入库（点此撤回）" : "✓ 掌握配置 · 立即斩掉"}</button>
        </div>
      </article>
    `;

    slot.querySelectorAll("[data-focus-slot]").forEach((b) => {
      b.onclick = () => {
        lb.activeSlot = b.getAttribute("data-focus-slot");
        render();
      };
    });
    slot.querySelectorAll("[data-lb-pick]").forEach((b) => {
      b.onclick = () => {
        const chosen = pool[Number(b.getAttribute("data-lb-pick"))];
        if (!lb.slotValues[item.labNo]) lb.slotValues[item.labNo] = {};
        lb.slotValues[item.labNo][lb.activeSlot] = chosen;
        delete lb.graded[item.labNo];
        const curIdx = slots.indexOf(lb.activeSlot);
        if (curIdx >= 0 && curIdx < slots.length - 1) {
          lb.activeSlot = slots[curIdx + 1];
        }
        render();
      };
    });
    slot.querySelectorAll("[data-slot-input]").forEach((inp) => {
      const sName = inp.getAttribute("data-slot-input");
      inp.onfocus = () => { lb.activeSlot = sName; };
      inp.oninput = () => {
        if (!lb.slotValues[item.labNo]) lb.slotValues[item.labNo] = {};
        lb.slotValues[item.labNo][sName] = inp.value;
      };
    });
    document.getElementById("btn-lb-reset").onclick = () => {
      lb.slotValues[item.labNo] = {};
      delete lb.graded[item.labNo];
      lb.activeSlot = slots[0] || "空1";
      render();
    };
    document.getElementById("btn-lb-prefill").onclick = () => {
      const obj = {};
      (item.blanks || []).forEach((b) => { obj[b.slot] = b.answer; });
      lb.slotValues[item.labNo] = obj;
      render();
    };
    document.getElementById("btn-lb-grade").onclick = () => {
      const res = window.ReviewGrader.gradeLabBlanks(item, lb.slotValues[item.labNo] || {});
      lb.graded[item.labNo] = res;
      if (res.isFull) {
        lb.statusByNo[item.labNo] = "slashed";
        saveState();
      }
      render();
    };
    document.getElementById("btn-lb-fuzzy").onclick = () => {
      lb.statusByNo[item.labNo] = "fuzzy";
      advanceCardInList(list, item.labNo, (no) => { lb.labNo = no; });
    };
    document.getElementById("btn-lb-kill").onclick = () => {
      if (st === "slashed") {
        delete lb.statusByNo[item.labNo];
        saveState();
        render();
        return;
      }
      lb.statusByNo[item.labNo] = "slashed";
      advanceCardInList(list, item.labNo, (no) => { lb.labNo = no; });
    };
  }

  function renderNcre3AppMaterial(rawMat) {
    const lines = String(rawMat || "").split("\n");
    const pipeRowRe = /^\s*\|.*\|\s*$/;
    const mdSepRe = /^\s*\|[\s:-]+\|[\s|:-]*$/;
    const blocks = [];
    let i = 0;
    while (i < lines.length) {
      if (pipeRowRe.test(lines[i]) && /[A-Za-z0-9\u4e00-\u9fa5]/.test(lines[i])) {
        const tblLines = [];
        while (i < lines.length && pipeRowRe.test(lines[i])) {
          if (!mdSepRe.test(lines[i])) tblLines.push(lines[i]);
          i += 1;
        }
        if (tblLines.length >= 2) {
          const rows = tblLines.map((rl) => rl.trim().replace(/^\||\|$/g, "").split("|").map((c) => escapeHtml(c.trim())));
          const headHtml = `<thead><tr>${rows[0].map((c) => `<th>${c}</th>`).join("")}</tr></thead>`;
          const bodyHtml = `<tbody>${rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>`;
          blocks.push(`<div class="ncre-table-scroll" style="border-top:1px solid var(--border-subtle);"><table class="ncre-vlsm-table">${headHtml}${bodyHtml}</table></div>`);
          continue;
        }
      }
      const preLines = [];
      while (i < lines.length && !(pipeRowRe.test(lines[i]) && /[A-Za-z0-9\u4e00-\u9fa5]/.test(lines[i]))) {
        preLines.push(lines[i]);
        i += 1;
      }
      const joined = preLines.join("\n").replace(/^\n+|\n+$/g, "");
      if (joined.trim()) {
        blocks.push(`<div class="ncre-table-scroll"><pre class="ncre-terminal-pre is-ascii-topo">${escapeHtml(joined)}</pre></div>`);
      }
    }
    return blocks.join("");
  }

  /* ==================== 视图 C2：三级网络 15 道 20 分压轴路由汇聚应用大题 ==================== */
  function renderNcre3App20View() {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const ap = state.ncre3.app20;
    const list = getFilteredApp20Cards();
    const card = getCurrentApp20Card();

    if (!card) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:40px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">🎉 15 道 20 分压轴大题已全部攻克！</div>
          <button type="button" class="btn-primary" id="btn-ap-all">查看全部 15 道大题</button>
        </div>
      `;
      document.getElementById("btn-ap-all").onclick = () => { ap.statusFilter = "all"; render(); };
      return;
    }

    const pos = list.findIndex((c) => c.cardNo === card.cardNo);
    const st = ap.statusByNo[card.cardNo] || (isBankQuestionMastered(state.ncre3.bank, NCRE3_QMAP.get(card.questionId)) ? "slashed" : "todo");
    const draft = ap.draftText[card.cardNo] || "";
    const graded = ap.graded[card.cardNo];
    const qObj = NCRE3_QMAP.get(card.questionId) || { score: 20, keypoints: card.keypoints, fullScoreMini: card.fullScoreMini };

    slot.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">机考第45题 · ${escapeHtml(card.origNo)}（${pos + 1}/${list.length} · 20.0分）</span>
            <span class="badge-cat">CIDR路由汇聚与VLSM规划</span>
            ${st === "slashed" ? `<span class="badge-shuffle" style="color:var(--accent-emerald);border-color:var(--accent-emerald);">✓ 已斩</span>` : ""}
          </div>
        </div>

        <h3 style="margin:0 0 8px;font-size:17px;">${escapeHtml(card.title)}</h3>
        ${card.material ? `
          <div class="ncre-terminal-card" style="margin-bottom:10px;">
            <div class="ncre-terminal-bar"><span class="term-dots"><i></i><i></i><i></i></span><span>Topology &amp; Existing IP Allocation Table</span><span class="ncre-scroll-tip" style="margin-left:auto;font-size:11px;color:var(--accent-emerald);">⇄ 宽拓扑可横滑</span></div>
            ${renderNcre3AppMaterial(card.material)}
          </div>
        ` : ""}
        <div class="q-stem" style="margin-bottom:10px;">${window.ReviewGrader.formatRichText(card.stem)}</div>
        <div class="q-memory-banner">💡 满分口诀：${escapeHtml(card.mnemonic)}</div>

        <div style="margin-top:12px;">
          <textarea id="ap-answer-input" class="short-textarea" rows="5" placeholder="在此推导写出：(1) 聚合后CIDR网段与子网掩码；(2) 新部门划分的子网、掩码与可用IP范围；(3) 路由配置命令...">${escapeHtml(draft)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="btn-primary btn-compact" id="btn-ap-grade">✓ 智能踩点判分 (20分制)</button>
            <button type="button" class="btn-secondary btn-compact" id="btn-ap-prefill">✦ 填入标准满分答卷</button>
            <button type="button" class="btn-secondary btn-compact" id="btn-ap-clear">↺ 清空重推</button>
          </div>
        </div>

        ${(!ap.maskSteps || graded) ? `
          <div class="feedback-panel ${graded ? (graded.isFull ? "is-correct" : "is-wrong") : "is-study"}" style="margin-top:14px;">
            ${graded ? `
              <div class="feedback-head">${graded.isFull ? `⚡ 满分达成：${graded.score.toFixed(1)} / 20.0 分！已同步斩掉本题！` : `📊 智能踩点得分：${graded.score.toFixed(1)} / 20.0 分（核对下方二进制对齐步骤）：`}</div>
              <div style="display:flex;flex-direction:column;gap:5px;margin:8px 0;">
                ${(graded.keypointResults || []).map((kp) => `<div class="kp-row ${kp.matched ? "is-hit" : "is-miss"}">${kp.matched ? "✓ 命中采分点" : "○ 未命中采分点"}：${escapeHtml(kp.label)}</div>`).join("")}
              </div>
            ` : `<div class="feedback-head">📖 标准满分答卷与二进制对齐推导解析</div>`}
            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle);margin-top:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--accent-emerald);margin-bottom:4px;">【考场直接写的标准满分答卷】</div>
              <pre style="margin:0;white-space:pre-wrap;font-family:Consolas,monospace;font-size:13px;color:var(--code-fg);">${escapeHtml(card.fullScoreMini)}</pre>
            </div>
            <div class="explanation-text" style="margin-top:8px;">${window.ReviewGrader.formatRichText(card.standardAnswer)}</div>
          </div>
        ` : ""}

        <div class="slash-verdict-row" style="margin-top:14px;">
          <button type="button" class="btn-slash-fuzzy ${st === "fuzzy" ? "is-active" : ""}" id="btn-ap-fuzzy">⚠️ 算错 · 进二刷池</button>
          <button type="button" class="btn-slash-kill" id="btn-ap-kill">${st === "slashed" ? "✓ 已斩入库（点此撤回）" : "✓ 推导无误 · 立即斩掉"}</button>
        </div>
      </article>
    `;

    const ta = document.getElementById("ap-answer-input");
    if (ta) ta.oninput = () => { ap.draftText[card.cardNo] = ta.value; };
    document.getElementById("btn-ap-prefill").onclick = () => { ap.draftText[card.cardNo] = card.fullScoreMini; render(); };
    document.getElementById("btn-ap-clear").onclick = () => { ap.draftText[card.cardNo] = ""; delete ap.graded[card.cardNo]; render(); };
    document.getElementById("btn-ap-grade").onclick = () => {
      const res = window.ReviewGrader.gradeShortAnswer(qObj, ap.draftText[card.cardNo] || "");
      ap.graded[card.cardNo] = res;
      if (res.isFull) {
        ap.statusByNo[card.cardNo] = "slashed";
        state.ncre3.bank.everMastered[card.questionId] = true;
        saveState();
      }
      render();
    };
    document.getElementById("btn-ap-fuzzy").onclick = () => {
      ap.statusByNo[card.cardNo] = "fuzzy";
      advanceCardInList(list, card.cardNo, (no) => { ap.cardNo = no; });
    };
    document.getElementById("btn-ap-kill").onclick = () => {
      if (st === "slashed") {
        delete ap.statusByNo[card.cardNo];
        delete state.ncre3.bank.everMastered[card.questionId];
        saveState();
        render();
        return;
      }
      ap.statusByNo[card.cardNo] = "slashed";
      state.ncre3.bank.everMastered[card.questionId] = true;
      advanceCardInList(list, card.cardNo, (no) => { ap.cardNo = no; });
    };
  }

  /* ==================== 视图 D：双科真题题库 & 100分全真模考 ==================== */
  function getBankRecord(bState, q) {
    if (!bState.records[q.id]) {
      bState.records[q.id] = {
        draft: CHOICE_TYPES.has(q.type) ? [] : "",
        submitted: false,
        score: 0,
        maxScore: q.score || 1,
        status: "unanswered",
        isFull: false,
        keypointResults: []
      };
    }
    return bState.records[q.id];
  }

  function evaluateBankQuestion(bState, q) {
    const rec = getBankRecord(bState, q);
    const res = CHOICE_TYPES.has(q.type)
      ? window.ReviewGrader.gradeChoiceQuestion(q, rec.draft)
      : window.ReviewGrader.gradeShortAnswer(q, rec.draft);
    rec.submitted = true;
    rec.score = res.score;
    rec.maxScore = res.maxScore;
    rec.status = res.status;
    rec.isFull = res.isFull;
    rec.keypointResults = res.keypointResults || [];
    if (res.isFull) {
      bState.everMastered[q.id] = true;
      delete bState.wrongBook[q.id];
    } else {
      bState.wrongBook[q.id] = true;
    }
    saveState();
    return rec;
  }

  function renderExamReport(deckStats) {
    const slot = document.getElementById("exam-report-slot");
    if (!slot) return;
    const b = getActiveBankState();
    if (state[state.activeSubject].view !== "bank" || b.mode !== "exam" || !b.examSubmitted) {
      slot.innerHTML = "";
      return;
    }
    slot.innerHTML = `
      <div class="question-card" style="margin-bottom:14px;border-color:var(--accent-emerald);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:18px;">📊 100分全真模考 · 交卷诊断报告</h3>
            <p style="margin:4px 0 0;font-size:13px;color:var(--text-secondary);">用时 ${formatSec(b.examElapsedSec)} · 全对 ${deckStats.correctCount} 题 · 部分得分 ${deckStats.partialCount} 题 · 答错 ${deckStats.wrongCount} 题 · 未作答 ${deckStats.unansweredCount} 题</p>
          </div>
          <div style="font-size:28px;font-weight:900;color:var(--accent-emerald);">${deckStats.earnedScore.toFixed(1)} <span style="font-size:14px;color:var(--text-secondary);">/ ${deckStats.maxDeckScore.toFixed(0)} 分</span></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn-primary btn-compact" id="btn-exam-redo">↻ 重新组卷再考一套</button>
          <button type="button" class="btn-secondary btn-compact" id="btn-exam-wrong">⚑ 专刷错题本</button>
          <button type="button" class="btn-secondary btn-compact" id="btn-exam-exit">返回平时刷题</button>
        </div>
      </div>
    `;
    document.getElementById("btn-exam-redo").onclick = () => startSimulationExam100();
    document.getElementById("btn-exam-wrong").onclick = () => { buildSubjectDeck(state.activeSubject, "wrong", false); render(); };
    document.getElementById("btn-exam-exit").onclick = () => { buildSubjectDeck(state.activeSubject, "all", false); render(); };
  }

  function renderBankQuestionView() {
    const slot = document.getElementById("question-card-slot");
    if (!slot) return;
    const subj = state.activeSubject;
    const b = getActiveBankState();
    const qMap = getActiveQMap();

    if (!b.deckIds.length) {
      slot.innerHTML = `
        <div class="question-card" style="text-align:center;padding:42px 20px;">
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">当前筛选范围内暂无题目</div>
          <p style="color:var(--text-secondary);margin-bottom:18px;">错题本为空！可切回全库或开启 100 分全真模考。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btn-empty-all">🎯 返回全库刷题</button>
            <button type="button" class="btn-secondary" id="btn-empty-exam">◷ 开启 100 分全真模考</button>
          </div>
        </div>
      `;
      document.getElementById("btn-empty-all").onclick = () => { buildSubjectDeck(subj, "all", false); render(); };
      document.getElementById("btn-empty-exam").onclick = () => startSimulationExam100();
      return;
    }

    const q = qMap.get(Number(b.deckIds[b.currentIndex]));
    const rec = getBankRecord(b, q);
    const isStudy = b.mode === "study";
    const isExamRunning = b.mode === "exam" && !b.examSubmitted;
    const showFeedback = isStudy || (!isExamRunning && rec.submitted) || (b.mode === "exam" && b.examSubmitted);
    const isStarred = Boolean(b.starred[q.id]);

    if (CHOICE_TYPES.has(q.type) && !b.optionOrders[q.id]) {
      b.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
    }
    const optOrder = b.optionOrders[q.id] || [];
    const examTimerBadge = isExamRunning
      ? `<span class="q-exam-timer-pill">⏱ <span id="card-exam-timer-val">${formatSec(b.examElapsedSec)}</span></span>`
      : "";

    const speakStemBtn = subj === "cet4"
      ? `<button type="button" class="tut-mini-pill active" id="btn-bank-speak">🔊 朗读英文题干</button>`
      : "";

    let bodyHtml = "";
    if (CHOICE_TYPES.has(q.type)) {
      const optMap = new Map((q.options || []).map((o) => [o.id, o]));
      const selSet = new Set(Array.isArray(rec.draft) ? rec.draft : []);
      const ansSet = new Set(q.answer || []);
      const letters = ["A", "B", "C", "D"];
      const rowsHtml = optOrder.map((origId, dispIdx) => {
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
        return `
          <button type="button" class="${cls}" data-opt-id="${origId}">
            <span class="opt-letter">${letters[dispIdx] || origId}</span>
            <span class="opt-text">${escapeHtml(opt.text)}</span>
            ${tagHtml}
          </button>
        `;
      }).join("");

      const multiSub = q.type === "multiple" && !isStudy && (!rec.submitted || isExamRunning)
        ? `<button type="button" class="btn-primary" id="btn-submit-multi" style="margin-top:10px;width:100%;">✓ 提交多选题答案${isExamRunning ? "（暂存）" : ""}</button>`
        : "";
      bodyHtml = `<div class="options-list">${rowsHtml}</div>${multiSub}`;
    } else {
      const draftStr = String(rec.draft || "");
      const hasLego = subj === "cet4" && Array.isArray(q.legoSteps) && q.legoSteps.length > 0;
      if (hasLego && (!rec.legoPicked || typeof rec.legoPicked !== "object")) {
        rec.legoPicked = {};
      }
      let legoHtml = "";
      if (hasLego) {
        const doneSteps = q.legoSteps.filter((stStep, sIdx) => {
          const pk = rec.legoPicked[sIdx] || [];
          return pk.join(" ").trim().toLowerCase() === stStep.en.trim().toLowerCase();
        }).length;
        legoHtml = `
          <div class="lego-workshop-card">
            <div class="lego-workshop-head">
              <span class="lego-workshop-title">🧩 零背大段范文 · 5 句简单词搭积木工坊（不用死背长难句，点词块逐句搭完就是高分卷！）</span>
              <span class="badge-type">已搭 ${doneSteps} / ${q.legoSteps.length} 句</span>
            </div>
            <div class="lego-steps-list">
              ${q.legoSteps.map((stStep, sIdx) => {
                const pickedArr = rec.legoPicked[sIdx] || [];
                const isStepDone = pickedArr.join(" ").trim().toLowerCase() === stStep.en.trim().toLowerCase();
                const allChips = (stStep.chunks || []).concat(stStep.distractors || []);
                // Deterministic pseudo-order so chunks aren't trivially 1-2-3 while staying stable across renders
                const orderedChips = allChips.slice().sort((a, b2) => ((a.length * 7 + sIdx) % 11) - ((b2.length * 7 + sIdx) % 11));
                return `
                  <div class="lego-step-box ${isStepDone ? "is-step-done" : ""}" data-lego-step="${sIdx}">
                    <div class="lego-step-top">
                      <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                        <span class="lego-role-badge">${escapeHtml(stStep.role)}</span>
                        <span class="lego-step-cn">${escapeHtml(stStep.cn)}</span>
                      </div>
                      <div style="display:flex;gap:6px;flex-shrink:0;">
                        <button type="button" class="tut-mini-pill" id="btn-lego-spk-${sIdx}" data-lego-speak="${sIdx}">🔊 听这句</button>
                        ${!isStudy ? `<button type="button" class="tut-mini-pill ${isStepDone ? "active" : ""}" data-lego-fill="${sIdx}">${isStepDone ? "✓ 已搭好" : "+ 一键搭这句"}</button>` : ""}
                      </div>
                    </div>
                    <div class="lego-slot-bar">
                      ${pickedArr.length
                        ? pickedArr.map((ck, pIdx) => `<button type="button" class="lego-chip in-slot" data-lego-unpick="${sIdx}:${pIdx}">${escapeHtml(ck)} ✕</button>`).join("")
                        : `<span style="font-size:12px;color:var(--text-muted);">点下方简单词块拼出本句（8~13词）...</span>`}
                    </div>
                    ${!isStudy ? `
                      <div class="lego-chips-row">
                        ${orderedChips.map((ck, cIdx) => {
                          const used = pickedArr.includes(ck);
                          return `<button type="button" class="lego-chip ${used ? "is-used" : ""}" data-lego-pick="${sIdx}:${cIdx}" data-chip-val="${escapeHtml(ck)}" ${used ? "disabled" : ""}>${escapeHtml(ck)}</button>`;
                        }).join("")}
                      </div>
                    ` : ""}
                    <div class="lego-step-note">💡 ${escapeHtml(stStep.note)}</div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }
      bodyHtml = `
        <div class="short-answer-box">
          ${q.material ? (
            subj === "cet4" ? `
              <div class="cet4-passage-card" style="margin-bottom:10px;padding:10px 13px;border-radius:11px;background:var(--bg-card-elevated);border:1px solid rgba(129,140,248,0.32);border-left:4px solid var(--accent-amber);">
                <div style="font-size:12px;font-weight:800;color:var(--accent-amber);margin-bottom:4px;">📖 ${q.type === "translation" ? "切短句翻译审题导引" : "5句积木作文审题导引"}</div>
                <div style="font-size:13.2px;line-height:1.65;color:var(--text-primary);white-space:pre-wrap;">${escapeHtml(q.material)}</div>
              </div>
            ` : `
              <div class="ncre-terminal-card" style="margin-bottom:10px;">
                <div class="ncre-terminal-bar"><span class="term-dots"><i></i><i></i><i></i></span><span>🖧 拓扑参数与配置背景材料</span><span class="ncre-scroll-tip" style="margin-left:auto;font-size:11px;color:var(--accent-emerald);">⇄ 宽拓扑可横滑</span></div>
                ${renderNcre3AppMaterial(q.material)}
              </div>
            `
          ) : ""}
          ${legoHtml}
          <textarea id="short-answer-input" class="short-textarea" rows="${hasLego ? "3" : "6"}" placeholder="${hasLego ? "上方点选拼好的 5 句简单短句会自动合成为完整短文（也可自己自由写简单句）..." : (subj === "cet4" ? "在此输入你的英文译文或四级作文..." : "在此输入你的CIDR聚合网段、子网划分与路由配置命令...")}" ${isStudy ? "readonly" : ""}>${escapeHtml(draftStr)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            ${!isStudy ? `<button type="button" class="btn-primary btn-compact" id="btn-grade-short">${isExamRunning ? "✓ 暂存本题作答" : "✓ 智能踩点判分"}</button>` : ""}
            ${!isExamRunning ? `<button type="button" class="btn-secondary btn-compact" id="btn-short-prefill">${hasLego ? "⚡ 一键搭齐 5 句简单积木" : "✦ 填入高分参考范本"}</button>` : ""}
            ${hasLego ? `<button type="button" class="btn-secondary btn-compact" id="btn-lego-readall">🔊 连读 5 句成品</button>` : ""}
            ${!isStudy ? `<button type="button" class="btn-secondary btn-compact" id="btn-short-clear">↺ 清空</button>` : ""}
          </div>
        </div>
      `;
    }

    let feedbackHtml = "";
    if (showFeedback) {
      if (CHOICE_TYPES.has(q.type)) {
        const title = isStudy ? "📖 背题透视模式 · 已标绿正确项" : rec.isFull ? `✓ 回答正确！(+${q.score.toFixed(1)} 分)` : "✕ 回答有误（已加入错题本）";
        const stCls = isStudy ? "is-study" : rec.isFull ? "is-correct" : "is-wrong";
        feedbackHtml = `
          <div class="feedback-panel ${stCls}">
            <div class="feedback-head">${title}</div>
            ${q.memoryTip ? `<div class="q-memory-banner">⚡ ${escapeHtml(q.memoryTip)}</div>` : ""}
            <div class="explanation-text">${window.ReviewGrader.formatRichText(q.explanation || "")}</div>
          </div>
        `;
      } else {
        const kps = (rec.keypointResults && rec.keypointResults.length ? rec.keypointResults : (q.keypoints || []).map((k) => ({ label: k.label, matched: isStudy })))
          .map((kp) => `<div class="kp-row ${kp.matched ? "is-hit" : "is-miss"}">${kp.matched ? "✓ 命中采分点" : "○ 待补采分点"}：${escapeHtml(kp.label)}</div>`)
          .join("");
        const hasLegoFb = subj === "cet4" && Array.isArray(q.legoSteps) && q.legoSteps.length > 0;
        const legoFbBody = hasLegoFb
          ? `
            <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
              <div style="font-size:12.5px;font-weight:800;color:var(--accent-emerald);">🎯 5 句简单词拼出的清爽成品（不背百词长难句，5 句主谓宾照样稳拿高分！）</div>
              ${q.legoSteps.map((stStep, sIdx) => `
                <div class="lego-result-item">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span style="font-size:11.8px;font-weight:800;color:var(--accent-amber);">[${sIdx + 1}] ${escapeHtml(stStep.role)}</span>
                    <button type="button" class="tut-mini-pill" data-lego-speak="${sIdx}">🔊 朗读</button>
                  </div>
                  <div style="font-size:13.6px;font-weight:700;color:var(--text-primary);">${escapeHtml(stStep.en)}</div>
                  <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(stStep.cn)} ｜ 💡 ${escapeHtml(stStep.note)}</div>
                </div>
              `).join("")}
            </div>
          `
          : `
            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle);margin-top:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--accent-emerald);margin-bottom:4px;">【标准满分答卷】</div>
              <pre style="margin:0;white-space:pre-wrap;font-family:inherit;font-size:13.5px;color:var(--text-primary);">${escapeHtml(q.fullScoreMini || q.standardAnswer || "")}</pre>
            </div>
            ${q.standardAnswer && q.fullScoreMini && q.standardAnswer !== q.fullScoreMini ? `<div class="explanation-text" style="margin-top:8px;">${window.ReviewGrader.formatRichText(q.standardAnswer)}</div>` : ""}
          `;
        feedbackHtml = `
          <div class="feedback-panel ${isStudy ? "is-study" : rec.isFull ? "is-correct" : "is-wrong"}">
            <div class="feedback-head">${isStudy ? "📖 5 句简单积木拆解与采分要点" : `📊 智能评分：${rec.score.toFixed(1)} / ${q.score.toFixed(1)} 分`}</div>
            ${q.mnemonic ? `<div class="q-memory-banner">💡 结构口诀：${escapeHtml(q.mnemonic)}</div>` : ""}
            <div style="display:flex;flex-direction:column;gap:5px;margin:8px 0;">${kps}</div>
            ${legoFbBody}
          </div>
        `;
      }
    }

    slot.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">${escapeHtml(q.origNo)}（${q.score.toFixed(1)}分）</span>
            <span class="badge-cat">${escapeHtml(q.category)}</span>
            ${CHOICE_TYPES.has(q.type) ? `<span class="badge-shuffle">⇄ 选项已随机洗牌</span>` : ""}
          </div>
          <div class="q-actions-top">
            ${examTimerBadge}
            ${speakStemBtn}
            <span style="font-size:12.5px;color:var(--text-secondary);white-space:nowrap;">第 ${b.currentIndex + 1} / ${b.deckIds.length} 题</span>
            <button type="button" class="star-btn ${isStarred ? "active" : ""}" id="btn-star-q">${isStarred ? "★ 已收藏" : "☆ 收藏"}</button>
          </div>
        </div>

        <div class="q-stem">${window.ReviewGrader.formatRichText(q.stem)}</div>
        ${bodyHtml}
        ${feedbackHtml}

        <div class="card-nav-footer" style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-secondary btn-compact" id="btn-prev-q" ${b.currentIndex <= 0 ? "disabled" : ""}>← 上一题</button>
            <button type="button" class="btn-secondary btn-compact" id="btn-next-q" ${b.currentIndex >= b.deckIds.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          ${isExamRunning ? `<button type="button" class="btn-primary btn-compact" id="btn-submit-exam" style="background:var(--accent-coral);border-color:var(--accent-coral);color:#fff;">◷ 交卷并出诊断报告</button>` : ""}
        </div>
      </article>
    `;

    const spkBtn = document.getElementById("btn-bank-speak");
    if (spkBtn) spkBtn.onclick = () => speakEnglish(q.stem.replace(/\[Listening Dialogue\]/gi, ""));

    document.getElementById("btn-star-q").onclick = () => {
      if (b.starred[q.id]) delete b.starred[q.id];
      else b.starred[q.id] = true;
      saveState();
      render();
    };
    document.getElementById("btn-prev-q").onclick = () => { if (b.currentIndex > 0) { b.currentIndex -= 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
    document.getElementById("btn-next-q").onclick = () => { if (b.currentIndex < b.deckIds.length - 1) { b.currentIndex += 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };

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
            if (!isExamRunning) evaluateBankQuestion(b, q);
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
          if (!isExamRunning) evaluateBankQuestion(b, q);
          else { saveState(); showToast("已暂存本题答案"); }
          render();
        };
      }
    }

    const syncLegoDraft = () => {
      if (!Array.isArray(q.legoSteps) || !q.legoSteps.length) return;
      const parts = [];
      q.legoSteps.forEach((_st, i) => {
        const arr = (rec.legoPicked && rec.legoPicked[i]) || [];
        if (arr.length) parts.push(arr.join(" "));
      });
      rec.draft = parts.join(" ");
    };

    slot.querySelectorAll("[data-lego-speak]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-lego-speak"));
        const stStep = q.legoSteps && q.legoSteps[idx];
        if (stStep) speakEnglish(stStep.en, `btn-lego-spk-${idx}`);
      };
    });
    slot.querySelectorAll("[data-lego-fill]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-lego-fill"));
        const stStep = q.legoSteps && q.legoSteps[idx];
        if (!stStep) return;
        rec.legoPicked = rec.legoPicked || {};
        rec.legoPicked[idx] = (stStep.chunks || []).slice();
        syncLegoDraft();
        saveState();
        render();
        speakEnglish(stStep.en, `btn-lego-spk-${idx}`);
      };
    });
    slot.querySelectorAll("[data-lego-pick]").forEach((btn) => {
      btn.onclick = () => {
        const [sStr] = btn.getAttribute("data-lego-pick").split(":");
        const sIdx = Number(sStr);
        const val = btn.getAttribute("data-chip-val") || "";
        const stStep = q.legoSteps && q.legoSteps[sIdx];
        if (!stStep) return;
        if ((stStep.distractors || []).includes(val)) {
          showToast(`💡 语法避坑：${stStep.note}`);
          return;
        }
        rec.legoPicked = rec.legoPicked || {};
        const arr = (rec.legoPicked[sIdx] || []).slice();
        arr.push(val);
        rec.legoPicked[sIdx] = arr;
        syncLegoDraft();
        saveState();
        render();
        if (arr.length === (stStep.chunks || []).length) {
          speakEnglish(stStep.en, `btn-lego-spk-${sIdx}`);
        }
      };
    });
    slot.querySelectorAll("[data-lego-unpick]").forEach((btn) => {
      btn.onclick = () => {
        const [sStr, pStr] = btn.getAttribute("data-lego-unpick").split(":");
        const sIdx = Number(sStr), pIdx = Number(pStr);
        rec.legoPicked = rec.legoPicked || {};
        const arr = (rec.legoPicked[sIdx] || []).slice();
        arr.splice(pIdx, 1);
        rec.legoPicked[sIdx] = arr;
        syncLegoDraft();
        saveState();
        render();
      };
    });
    const rdAll = document.getElementById("btn-lego-readall");
    if (rdAll) {
      rdAll.onclick = () => speakEnglish(rec.draft || q.fullScoreMini || "", "btn-lego-readall");
    }

    const ta = document.getElementById("short-answer-input");
    if (ta) ta.oninput = () => { rec.draft = ta.value; saveState(); };
    const pf = document.getElementById("btn-short-prefill");
    if (pf) {
      pf.onclick = () => {
        if (Array.isArray(q.legoSteps) && q.legoSteps.length) {
          rec.legoPicked = {};
          q.legoSteps.forEach((stStep, i) => { rec.legoPicked[i] = (stStep.chunks || []).slice(); });
        }
        rec.draft = q.fullScoreMini || q.standardAnswer || "";
        saveState();
        render();
      };
    }
    const cl = document.getElementById("btn-short-clear");
    if (cl) {
      cl.onclick = () => {
        rec.legoPicked = {};
        rec.draft = "";
        rec.submitted = false;
        saveState();
        render();
      };
    }
    const gs = document.getElementById("btn-grade-short");
    if (gs) {
      gs.onclick = () => {
        if (isExamRunning) {
          saveState();
          showToast("已暂存本题作答");
          return;
        }
        evaluateBankQuestion(b, q);
        render();
      };
    }

    const subEx = document.getElementById("btn-submit-exam");
    if (subEx) {
      subEx.onclick = () => {
        stopExamTimer();
        b.deckIds.forEach((id) => {
          const qq = qMap.get(Number(id));
          if (!qq) return;
          const r = b.records[qq.id];
          const hasDraft = r && (Array.isArray(r.draft) ? r.draft.length > 0 : String(r.draft || "").trim().length > 0);
          if (hasDraft) {
            evaluateBankQuestion(b, qq);
          } else if (r) {
            r.submitted = false;
          }
        });
        b.examSubmitted = true;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    }
  }

  /* ==================== 右侧目录 / 答题卡矩阵 & 移动端底部拇指栏 ==================== */
  function renderSidebarDrawer(cet4M, ncre3M, deckStats) {
    const titleEl = document.getElementById("sidebar-matrix-title");
    const subHintEl = document.getElementById("sidebar-sub-hint");
    const matrixEl = document.getElementById("question-matrix");
    const breakdownEl = document.getElementById("stats-breakdown");
    const bdTitle = document.getElementById("stats-breakdown-title");
    const q1 = document.getElementById("qa-btn-1");
    const q2 = document.getElementById("qa-btn-2");
    const q3 = document.getElementById("qa-btn-3");
    const q4 = document.getElementById("qa-btn-4");

    const isCet4 = state.activeSubject === "cet4";
    const view = state[state.activeSubject].view;

    if (bdTitle) bdTitle.textContent = isCet4 ? "📊 英语四级 & 60天开口掌握明细" : "📊 计算机三级网络技术掌握明细";
    if (breakdownEl) {
      breakdownEl.innerHTML = isCet4
        ? `
          <div class="stat-line"><span>⚡ 8包发音活词卡 (379)</span><strong>已斩 ${cet4M.vocabSlashed} / ${cet4M.vocabTotal}</strong></div>
          <div class="stat-line"><span>💬 情景开口造句 (60)</span><strong>已通关 ${cet4M.spokenSlashed} / ${cet4M.spokenTotal}</strong></div>
          <div class="stat-line"><span>🎯 四级真题精练 (117)</span><strong>已掌握 ${cet4M.qMastered} / ${cet4M.qTotal}</strong></div>
        `
        : `
          <div class="stat-line"><span>🎯 机考单选8包 (240)</span><strong>已掌握 ${ncre3M.mcqMastered} / ${ncre3M.mcqTotal}</strong></div>
          <div class="stat-line"><span>💻 上机CLI综合靶场 (44)</span><strong>已斩 ${ncre3M.labSlashed} / ${ncre3M.labTotal}</strong></div>
          <div class="stat-line"><span>📐 20分路由汇聚大题 (15)</span><strong>已斩 ${ncre3M.appSlashed} / ${ncre3M.appTotal}</strong></div>
        `;
    }

    if (q1) {
      q1.textContent = "🎲 随机抽查 20 题";
      q1.onclick = () => { state[state.activeSubject].view = "bank"; buildSubjectDeck(state.activeSubject, "random20", true); closeSheet(); render(); };
    }
    if (q2) {
      q2.textContent = isCet4 ? "💬 开口造句沙盒" : "💻 上机CLI靶场";
      q2.onclick = () => { state[state.activeSubject].view = isCet4 ? "spoken" : "lab"; closeSheet(); saveState(); render(); };
    }
    if (q3) {
      q3.textContent = "◷ 100分全真模考";
      q3.onclick = () => startSimulationExam100();
    }
    if (q4) {
      q4.textContent = "📜 救命速查一页纸";
      q4.onclick = () => { state[state.activeSubject].view = "hub"; state[state.activeSubject].hubSub = "onepager"; closeSheet(); saveState(); render(); };
    }

    if (isCet4 && (view === "vocab" || view === "hub")) {
      const v = state.cet4.vocab;
      const list = view === "vocab" ? getFilteredVocabCards() : (CET4_SPOKEN.flashcards || []).slice(0, 60);
      const pool = (view === "vocab" && v.packFilter > 0)
        ? (CET4_SPOKEN.flashcards || []).filter((c) => c.packNo === v.packFilter)
        : (CET4_SPOKEN.flashcards || []);
      let pDone = 0, pFuzzy = 0;
      pool.forEach((c) => {
        if (v.statusByNo[c.cardNo] === "slashed") pDone += 1;
        else if (v.statusByNo[c.cardNo] === "fuzzy") pFuzzy += 1;
      });
      if (titleEl) titleEl.textContent = `活词块目录 (${pDone}/${pool.length})`;
      if (subHintEl) {
        if (view === "vocab" && v.studyMode === "spell") {
          subHintEl.textContent = "听音盲打模式已隐藏未斩英文词块防剧透";
        } else if (view === "vocab" && v.studyMode === "blind") {
          subHintEl.textContent = "闭卷模式已隐藏未斩中文释义防剧透";
        } else {
          subHintEl.textContent = "点击任意词块直达三维发音闪卡";
        }
      }
      document.getElementById("leg-correct").textContent = `已斩 ${pDone}`;
      document.getElementById("leg-partial").textContent = `二刷 ${pFuzzy}`;
      document.getElementById("leg-wrong").textContent = `本组 ${pool.length}`;
      document.getElementById("leg-unans").textContent = `待斩 ${Math.max(0, pool.length - pDone)}`;

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = (list.length ? list : pool).map((c) => {
        const st = v.statusByNo[c.cardNo] || "todo";
        const isCur = view === "vocab" && c.cardNo === v.cardNo;
        const isUnrevealedTodo = view === "vocab" && st !== "slashed" && !v.revealed[c.cardNo];
        const hideEn = isUnrevealedTodo && v.studyMode === "spell";
        const hideCn = isUnrevealedTodo && v.studyMode === "blind";
        const titleStr = hideEn
          ? `#${String(c.cardNo).padStart(3, "0")} · 🔒 [听音看义待盲打]`
          : `#${String(c.cardNo).padStart(3, "0")} · ${escapeHtml(c.term)}`;
        const subStr = hideCn
          ? `🔒 闭卷待斩 · ${escapeHtml(c.packLabel)}`
          : `${escapeHtml(c.pos)} ${escapeHtml(c.cn)}`;
        return `
          <button type="button" class="tut-dir-item ${isCur ? "is-current" : ""} ${st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""}" data-dir-v="${c.cardNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">${titleStr}</span>
              <span class="tut-dir-sub">${subStr}</span>
            </div>
            <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待斩"}</span>
          </button>
        `;
      }).join("");
      matrixEl.querySelectorAll("[data-dir-v]").forEach((b) => {
        b.onclick = () => {
          state.cet4.view = "vocab";
          v.cardNo = Number(b.getAttribute("data-dir-v"));
          closeSheet();
          saveState();
          render();
        };
      });
      return;
    }

    if (isCet4 && view === "spoken") {
      const sp = state.cet4.spoken;
      const list = getFilteredSentenceCards();
      const pool = sp.groupFilter === "all" ? (CET4_SPOKEN.sentenceChallenges || []) : (CET4_SPOKEN.sentenceChallenges || []).filter((c) => c.group === sp.groupFilter);
      const done = pool.filter((c) => sp.statusByNo[c.cardNo] === "slashed").length;
      const fz = pool.filter((c) => sp.statusByNo[c.cardNo] === "fuzzy").length;
      if (titleEl) titleEl.textContent = `开口造句目录 (${done}/${pool.length})`;
      if (subHintEl) subHintEl.textContent = "点击任意情景直达中译英实战";
      document.getElementById("leg-correct").textContent = `通关 ${done}`;
      document.getElementById("leg-partial").textContent = `二刷 ${fz}`;
      document.getElementById("leg-wrong").textContent = `本组 ${pool.length}`;
      document.getElementById("leg-unans").textContent = `待练 ${Math.max(0, pool.length - done)}`;

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = (list.length ? list : pool).map((c) => {
        const st = sp.statusByNo[c.cardNo] || "todo";
        return `
          <button type="button" class="tut-dir-item ${c.cardNo === sp.cardNo ? "is-current" : ""} ${st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""}" data-dir-sp="${c.cardNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">#${String(c.cardNo).padStart(2, "0")} · ${escapeHtml(c.promptCn)}</span>
              <span class="tut-dir-sub">${escapeHtml(c.sceneTag)}</span>
            </div>
            <span class="tut-dir-status">${st === "slashed" ? "✓ 通关" : st === "fuzzy" ? "⚠ 二刷" : "○ 待练"}</span>
          </button>
        `;
      }).join("");
      matrixEl.querySelectorAll("[data-dir-sp]").forEach((b) => {
        b.onclick = () => { sp.cardNo = Number(b.getAttribute("data-dir-sp")); closeSheet(); saveState(); render(); };
      });
      return;
    }

    if (!isCet4 && (view === "lab" || view === "hub")) {
      const lb = state.ncre3.lab;
      const list = view === "lab" ? getFilteredLabs() : (NCRE3_LAB.comprehensiveLabs || []);
      const pool = (view === "lab" && lb.typeFilter !== "all")
        ? (NCRE3_LAB.comprehensiveLabs || []).filter((c) => c.labType === lb.typeFilter)
        : (NCRE3_LAB.comprehensiveLabs || []);
      const done = pool.filter((c) => lb.statusByNo[c.labNo] === "slashed").length;
      const fz = pool.filter((c) => lb.statusByNo[c.labNo] === "fuzzy").length;
      if (titleEl) titleEl.textContent = `上机综合靶场 (${done}/${pool.length})`;
      if (subHintEl) subHintEl.textContent = "对标三级网络机考 41~44 综合填空大题";
      document.getElementById("leg-correct").textContent = `已斩 ${done}`;
      document.getElementById("leg-partial").textContent = `二刷 ${fz}`;
      document.getElementById("leg-wrong").textContent = `本组 ${pool.length}`;
      document.getElementById("leg-unans").textContent = `待破 ${Math.max(0, pool.length - done)}`;

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = (list.length ? list : pool).map((c) => {
        const st = lb.statusByNo[c.labNo] || "todo";
        return `
          <button type="button" class="tut-dir-item ${view === "lab" && c.labNo === lb.labNo ? "is-current" : ""} ${st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""}" data-dir-lb="${c.labNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">#${String(c.labNo).padStart(2, "0")} · ${escapeHtml(c.title)}</span>
              <span class="tut-dir-sub">${escapeHtml(c.groupLabel)}</span>
            </div>
            <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待破"}</span>
          </button>
        `;
      }).join("");
      matrixEl.querySelectorAll("[data-dir-lb]").forEach((b) => {
        b.onclick = () => { state.ncre3.view = "lab"; lb.labNo = Number(b.getAttribute("data-dir-lb")); closeSheet(); saveState(); render(); };
      });
      return;
    }

    if (!isCet4 && view === "app20") {
      const ap = state.ncre3.app20;
      const list = getFilteredApp20Cards();
      const pool = NCRE3_LAB.applicationCards || [];
      if (titleEl) titleEl.textContent = `20分压轴应用大题 (${ncre3M.appSlashed}/${pool.length})`;
      if (subHintEl) subHintEl.textContent = "CIDR路由汇聚与企业子网地址规划";
      document.getElementById("leg-correct").textContent = `已斩 ${ncre3M.appSlashed}`;
      document.getElementById("leg-partial").textContent = `二刷 ${ncre3M.appFuzzy}`;
      document.getElementById("leg-wrong").textContent = `本组 ${pool.length}`;
      document.getElementById("leg-unans").textContent = `待攻克 ${ncre3M.appTodo}`;

      matrixEl.classList.add("is-tutorial-list");
      matrixEl.innerHTML = (list.length ? list : pool).map((c) => {
        const st = ap.statusByNo[c.cardNo] || (isBankQuestionMastered(state.ncre3.bank, NCRE3_QMAP.get(c.questionId)) ? "slashed" : "todo");
        return `
          <button type="button" class="tut-dir-item ${c.cardNo === ap.cardNo ? "is-current" : ""} ${st === "slashed" ? "is-done" : st === "fuzzy" ? "is-fuzzy" : ""}" data-dir-ap="${c.cardNo}">
            <div class="tut-dir-left">
              <span class="tut-dir-title">${escapeHtml(c.origNo)} · ${escapeHtml(c.title)}</span>
              <span class="tut-dir-sub">口诀：${escapeHtml(c.mnemonic)}</span>
            </div>
            <span class="tut-dir-status">${st === "slashed" ? "✓ 已斩" : st === "fuzzy" ? "⚠ 二刷" : "○ 待斩"}</span>
          </button>
        `;
      }).join("");
      matrixEl.querySelectorAll("[data-dir-ap]").forEach((b) => {
        b.onclick = () => { ap.cardNo = Number(b.getAttribute("data-dir-ap")); closeSheet(); saveState(); render(); };
      });
      return;
    }

    // Bank Matrix (Styled glass matrix-cell!)
    const b = getActiveBankState();
    const qMap = getActiveQMap();
    const isExamLive = b.mode === "exam" && !b.examSubmitted;
    matrixEl.classList.remove("is-tutorial-list");
    if (titleEl) titleEl.textContent = `答题卡矩阵 (${deckStats.answeredCount}/${deckStats.deckTotal})`;
    if (subHintEl) subHintEl.textContent = isExamLive ? "100分全真机考计时中 · 点击题号快速跳题" : "点击题号直达 · 绿=已掌握 琥=部分 红=错题 灰=未答";
    if (isExamLive) {
      const starCnt = b.deckIds.filter((id) => b.starred[id]).length;
      document.getElementById("leg-correct").textContent = `已答 ${deckStats.answeredCount}`;
      document.getElementById("leg-partial").textContent = `标星 ${starCnt}`;
      document.getElementById("leg-wrong").textContent = `总分 ${deckStats.maxDeckScore}`;
      document.getElementById("leg-unans").textContent = `未答 ${deckStats.unansweredCount}`;
    } else {
      document.getElementById("leg-correct").textContent = `正确 ${deckStats.correctCount}`;
      document.getElementById("leg-partial").textContent = `部分 ${deckStats.partialCount}`;
      document.getElementById("leg-wrong").textContent = `错题 ${deckStats.wrongCount}`;
      document.getElementById("leg-unans").textContent = `未答 ${deckStats.unansweredCount}`;
    }

    matrixEl.innerHTML = b.deckIds.map((id, idx) => {
      const q = qMap.get(Number(id));
      const rec = b.records[id];
      const mastered = isBankQuestionMastered(b, q);
      let stCls = "";
      if (isExamLive) {
        const hasDraft = rec && (Array.isArray(rec.draft) ? rec.draft.length > 0 : String(rec.draft || "").trim().length > 0);
        if (hasDraft) stCls = "m-answered-exam";
      } else if (rec && rec.submitted) {
        stCls = rec.status === "correct" ? "m-correct" : rec.status === "partial" ? "m-partial" : "m-wrong";
      } else if (b.mode !== "exam" && mastered) {
        stCls = "m-correct";
      }
      const starHtml = b.starred[id] ? `<span class="cell-star">★</span>` : "";
      return `<button type="button" class="matrix-cell ${stCls} ${idx === b.currentIndex ? "m-current" : ""}" data-cell-idx="${idx}">${idx + 1}${starHtml}</button>`;
    }).join("");

    matrixEl.querySelectorAll("[data-cell-idx]").forEach((btn) => {
      btn.onclick = () => {
        b.currentIndex = Number(btn.getAttribute("data-cell-idx"));
        closeSheet();
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });
  }

  function renderMobileThumbBar(cet4M, ncre3M) {
    const prevBtn = document.getElementById("m-btn-prev");
    const nextBtn = document.getElementById("m-btn-next");
    const sheetLbl = document.getElementById("m-sheet-label");
    const actBtn = document.getElementById("m-btn-action");
    const actLbl = document.getElementById("m-action-label");
    const prevLbl = document.getElementById("m-prev-label");
    const nextLbl = document.getElementById("m-next-label");
    if (!prevBtn || !nextBtn || !sheetLbl || !actBtn) return;

    const isCet4 = state.activeSubject === "cet4";
    const curM = isCet4 ? cet4M : ncre3M;
    const view = state[state.activeSubject].view;
    prevBtn.disabled = false;
    nextBtn.disabled = false;

    if (view === "hub") {
      prevLbl.textContent = "模考";
      nextLbl.textContent = state[state.activeSubject].hubSub === "onepager" ? "作战盘" : "一页纸";
      sheetLbl.textContent = `总表 ${curM.totalDone}/${curM.totalItems}`;
      actLbl.textContent = "▶ 智能续刷";
      prevBtn.onclick = () => startSimulationExam100();
      nextBtn.onclick = () => {
        state[state.activeSubject].hubSub = state[state.activeSubject].hubSub === "onepager" ? "roadmap" : "onepager";
        saveState();
        render();
      };
      actBtn.onclick = () => launchSmartContinue();
      return;
    }

    prevLbl.textContent = "上一项";
    nextLbl.textContent = "下一项";

    if (isCet4 && view === "vocab") {
      const list = getFilteredVocabCards();
      const card = getCurrentVocabCard();
      const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
      sheetLbl.textContent = list.length ? `词卡 ${pos + 1}/${list.length}` : "词卡 0";
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos < 0 || pos >= list.length - 1;
      prevBtn.onclick = () => { if (pos > 0) { state.cet4.vocab.cardNo = list[pos - 1].cardNo; saveState(); render(); } };
      nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.cet4.vocab.cardNo = list[pos + 1].cardNo; saveState(); render(); } };
      const slashed = card && state.cet4.vocab.statusByNo[card.cardNo] === "slashed";
      actLbl.textContent = slashed ? "🔊 朗读词句" : "✓ 秒懂斩掉";
      actBtn.onclick = () => {
        if (!card) return;
        if (slashed) speakEnglish(card.chatEn);
        else {
          state.cet4.vocab.statusByNo[card.cardNo] = "slashed";
          advanceCardInList(list, card.cardNo, (no) => { state.cet4.vocab.cardNo = no; });
        }
      };
      return;
    }

    if (isCet4 && view === "spoken") {
      const list = getFilteredSentenceCards();
      const card = getCurrentSentenceCard();
      const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
      sheetLbl.textContent = list.length ? `造句 ${pos + 1}/${list.length}` : "造句 0";
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos < 0 || pos >= list.length - 1;
      prevBtn.onclick = () => { if (pos > 0) { state.cet4.spoken.cardNo = list[pos - 1].cardNo; saveState(); render(); } };
      nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.cet4.spoken.cardNo = list[pos + 1].cardNo; saveState(); render(); } };
      actLbl.textContent = "✓ 诊断口语";
      actBtn.onclick = () => { const b = document.getElementById("btn-sp-grade"); if (b) b.click(); };
      return;
    }

    if (!isCet4 && view === "lab") {
      const list = getFilteredLabs();
      const item = getCurrentLab();
      const pos = item ? list.findIndex((c) => c.labNo === item.labNo) : -1;
      sheetLbl.textContent = list.length ? `靶场 ${pos + 1}/${list.length}` : "靶场 0";
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos < 0 || pos >= list.length - 1;
      prevBtn.onclick = () => { if (pos > 0) { state.ncre3.lab.labNo = list[pos - 1].labNo; saveState(); render(); } };
      nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.ncre3.lab.labNo = list[pos + 1].labNo; saveState(); render(); } };
      actLbl.textContent = "✓ 核验配置";
      actBtn.onclick = () => { const b = document.getElementById("btn-lb-grade"); if (b) b.click(); };
      return;
    }

    if (!isCet4 && view === "app20") {
      const list = getFilteredApp20Cards();
      const card = getCurrentApp20Card();
      const pos = card ? list.findIndex((c) => c.cardNo === card.cardNo) : -1;
      sheetLbl.textContent = list.length ? `大题 ${pos + 1}/${list.length}` : "大题 0";
      prevBtn.disabled = pos <= 0;
      nextBtn.disabled = pos < 0 || pos >= list.length - 1;
      prevBtn.onclick = () => { if (pos > 0) { state.ncre3.app20.cardNo = list[pos - 1].cardNo; saveState(); render(); } };
      nextBtn.onclick = () => { if (pos >= 0 && pos < list.length - 1) { state.ncre3.app20.cardNo = list[pos + 1].cardNo; saveState(); render(); } };
      actLbl.textContent = "✓ 智能判分";
      actBtn.onclick = () => { const b = document.getElementById("btn-ap-grade"); if (b) b.click(); };
      return;
    }

    // Bank
    const b = getActiveBankState();
    sheetLbl.textContent = `题卡 ${b.currentIndex + 1}/${Math.max(1, b.deckIds.length)}`;
    prevBtn.disabled = b.currentIndex <= 0;
    nextBtn.disabled = b.currentIndex >= b.deckIds.length - 1;
    prevBtn.onclick = () => { if (b.currentIndex > 0) { b.currentIndex -= 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
    nextBtn.onclick = () => { if (b.currentIndex < b.deckIds.length - 1) { b.currentIndex += 1; saveState(); render(); window.scrollTo({ top: 0, behavior: "instant" }); } };
    actLbl.textContent = b.mode === "exam" && !b.examSubmitted ? "◷ 交卷评分" : "📖 透视/做题";
    actBtn.onclick = () => {
      if (b.mode === "exam" && !b.examSubmitted) {
        const sub = document.getElementById("btn-submit-exam");
        if (sub) sub.click();
      } else {
        b.mode = b.mode === "study" ? "practice" : "study";
        saveState();
        render();
      }
    };
  }

  /* ==================== 跨双科全库 855 项秒搜器 ==================== */
  function highlightMatchHtml(text, kw) {
    const safe = escapeHtml(text);
    if (!kw) return safe;
    const escKw = escapeHtml(kw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escKw})`, "gi"), '<mark class="search-hl">$1</mark>');
  }

  function renderSearchModal() {
    const modal = document.getElementById("search-modal-backdrop");
    if (!modal) return;
    if (!state.search.open) {
      modal.style.display = "none";
      return;
    }
    modal.style.display = "flex";

    const hotBox = document.getElementById("search-hot-chips");
    const tabsBox = document.getElementById("search-type-tabs");
    const listBox = document.getElementById("search-results-list");
    const clrBtn = document.getElementById("btn-clear-search");
    const kw = (state.search.query || "").trim();
    if (clrBtn) clrBtn.style.display = kw ? "inline-flex" : "none";

    const hotWords = state.activeSubject === "cet4"
      ? ["walk", "make sense", "trade-off", "address", "when it comes to", "scratch", "vulnerable", "heritage"]
      : ["OSPF", "set vlan", "155.52", "反掩码", "DHCP", "RPR", "PIX", "SNMP"];

    if (hotBox) {
      hotBox.innerHTML = `<span style="font-size:11.5px;color:var(--text-muted);">高频速查:</span>` + hotWords
        .map((w) => `<button type="button" class="search-hot-chip ${kw.toLowerCase() === w.toLowerCase() ? "active" : ""}" data-hot-kw="${escapeHtml(w)}">${escapeHtml(w)}</button>`)
        .join("");
      hotBox.querySelectorAll("[data-hot-kw]").forEach((b) => {
        b.onclick = () => {
          state.search.query = b.getAttribute("data-hot-kw");
          const inp = document.getElementById("global-search-input");
          if (inp) inp.value = state.search.query;
          renderSearchModal();
        };
      });
    }

    const lkw = kw.toLowerCase();
    const hits = [];
    if (lkw) {
      (CET4_SPOKEN.flashcards || []).forEach((c) => {
        const hay = `${c.term} ${c.cn} ${c.chatEn} ${c.chatCn} ${c.cetTip}`.toLowerCase();
        if (hay.includes(lkw)) {
          hits.push({ kind: "cet4_vocab", badge: `🎙️ 活词#${c.cardNo}`, cat: c.packLabel, title: `${c.term}  ${c.phonetic} — ${c.cn}`, tip: `${c.chatEn} ｜ ${c.cetTip}`, ref: c.cardNo });
        }
      });
      (CET4_SPOKEN.sentenceChallenges || []).forEach((c) => {
        const hay = `${c.promptCn} ${c.spokenEn} ${c.formalEn} ${c.tip}`.toLowerCase();
        if (hay.includes(lkw)) {
          hits.push({ kind: "cet4_spoken", badge: `💬 造句#${c.cardNo}`, cat: c.sceneTag, title: c.promptCn, tip: `口语: ${c.spokenEn}`, ref: c.cardNo });
        }
      });
      (CET4_BANK.questions || []).forEach((q) => {
        const optTxt = (q.options || []).map((o) => o.text).join(" ");
        const hay = `${q.stem} ${optTxt} ${q.memoryTip || ""} ${q.explanation || ""}`.toLowerCase();
        if (hay.includes(lkw)) {
          hits.push({ kind: "cet4_q", badge: `🎯 四级·${q.origNo}`, cat: q.category, title: q.stem.slice(0, 110), tip: q.memoryTip || q.mnemonic || "", ref: q.id });
        }
      });
      (NCRE3_LAB.comprehensiveLabs || []).forEach((c) => {
        const hay = `${c.title} ${c.scenario} ${c.codeOrTable} ${c.ruleTip}`.toLowerCase();
        if (hay.includes(lkw)) {
          hits.push({ kind: "ncre3_lab", badge: `💻 三级靶场#${c.labNo}`, cat: c.groupLabel, title: `${c.title} — ${c.scenario}`, tip: c.ruleTip, ref: c.labNo });
        }
      });
      (NCRE3_BANK.questions || []).forEach((q) => {
        const optTxt = (q.options || []).map((o) => o.text).join(" ");
        const hay = `${q.stem} ${optTxt} ${q.memoryTip || ""} ${q.explanation || ""} ${q.fullScoreMini || ""}`.toLowerCase();
        if (hay.includes(lkw)) {
          hits.push({ kind: "ncre3_q", badge: `🖧 三级·${q.origNo}`, cat: q.category, title: q.stem.slice(0, 110), tip: q.memoryTip || q.mnemonic || "", ref: q.id });
        }
      });
    }

    const sf = state.search.scopeFilter;
    const filtered = sf === "all" ? hits : hits.filter((h) => h.kind === sf);

    if (tabsBox) {
      const counts = {
        all: hits.length,
        cet4_vocab: hits.filter((h) => h.kind === "cet4_vocab").length,
        cet4_spoken: hits.filter((h) => h.kind === "cet4_spoken").length,
        cet4_q: hits.filter((h) => h.kind === "cet4_q").length,
        ncre3_lab: hits.filter((h) => h.kind === "ncre3_lab").length,
        ncre3_q: hits.filter((h) => h.kind === "ncre3_q").length
      };
      tabsBox.innerHTML = [
        { k: "all", t: `全部 (${counts.all})` },
        { k: "cet4_vocab", t: `🎙️ 活词 (${counts.cet4_vocab})` },
        { k: "cet4_spoken", t: `💬 造句 (${counts.cet4_spoken})` },
        { k: "cet4_q", t: `四级题 (${counts.cet4_q})` },
        { k: "ncre3_lab", t: `💻 靶场 (${counts.ncre3_lab})` },
        { k: "ncre3_q", t: `🖧 三级题 (${counts.ncre3_q})` }
      ].map((d) => `<button type="button" class="search-hot-chip ${sf === d.k ? "active" : ""}" data-srch-sf="${d.k}">${d.t}</button>`).join("");
      tabsBox.querySelectorAll("[data-srch-sf]").forEach((b) => {
        b.onclick = () => { state.search.scopeFilter = b.getAttribute("data-srch-sf"); renderSearchModal(); };
      });
    }

    if (listBox) {
      if (!lkw) {
        listBox.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-secondary);font-size:13.5px;">👆 点击上方高频热词或输入任意英文短语、中文意图、Cisco命令（如 <code>walk</code>、<code>OSPF</code>、<code>set vlan</code>）即刻跨双科检索</div>`;
      } else if (!filtered.length) {
        listBox.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-secondary);font-size:13.5px;">未搜到与「${escapeHtml(kw)}」匹配的条目，请换个关键词试试</div>`;
      } else {
        listBox.innerHTML = filtered.slice(0, 45).map((h, i) => `
          <div class="search-res-item" data-srch-jump="${i}">
            <div class="search-res-top">
              <div class="search-res-badges">
                <span class="badge-type">${escapeHtml(h.badge)}</span>
                <span class="badge-cat">${escapeHtml(h.cat)}</span>
              </div>
              <span class="tut-mini-pill">直达训练 →</span>
            </div>
            <div class="search-res-stem">${highlightMatchHtml(h.title, kw)}</div>
            ${h.tip ? `<div class="search-res-tip">${highlightMatchHtml(h.tip, kw)}</div>` : ""}
          </div>
        `).join("");
        listBox.querySelectorAll("[data-srch-jump]").forEach((el) => {
          el.onclick = () => {
            const h = filtered[Number(el.getAttribute("data-srch-jump"))];
            if (!h) return;
            state.search.open = false;
            if (h.kind === "cet4_vocab") {
              state.activeSubject = "cet4";
              state.cet4.view = "vocab";
              state.cet4.vocab.packFilter = 0;
              state.cet4.vocab.statusFilter = "all";
              state.cet4.vocab.cardNo = h.ref;
            } else if (h.kind === "cet4_spoken") {
              state.activeSubject = "cet4";
              state.cet4.view = "spoken";
              state.cet4.spoken.groupFilter = "all";
              state.cet4.spoken.statusFilter = "all";
              state.cet4.spoken.cardNo = h.ref;
            } else if (h.kind === "cet4_q") {
              state.activeSubject = "cet4";
              state.cet4.view = "bank";
              buildSubjectDeck("cet4", "all", false);
              state.cet4.bank.currentIndex = Math.max(0, state.cet4.bank.deckIds.indexOf(h.ref));
            } else if (h.kind === "ncre3_lab") {
              state.activeSubject = "ncre3";
              state.ncre3.view = "lab";
              state.ncre3.lab.typeFilter = "all";
              state.ncre3.lab.statusFilter = "all";
              state.ncre3.lab.labNo = h.ref;
            } else if (h.kind === "ncre3_q") {
              state.activeSubject = "ncre3";
              state.ncre3.view = "bank";
              buildSubjectDeck("ncre3", "all", false);
              state.ncre3.bank.currentIndex = Math.max(0, state.ncre3.bank.deckIds.indexOf(h.ref));
            }
            saveState();
            render();
            window.scrollTo({ top: 0, behavior: "instant" });
          };
        });
      }
    }
  }

  /* ==================== 抽屉、扫码离线中心与全局快捷键 ==================== */
  function openSheet() {
    document.getElementById("answer-sheet-drawer")?.classList.add("open", "sheet-open");
    document.getElementById("sheet-backdrop")?.classList.add("open", "sheet-open");
    document.body.classList.add("sheet-open");
  }

  function closeSheet() {
    document.getElementById("answer-sheet-drawer")?.classList.remove("open", "sheet-open");
    document.getElementById("sheet-backdrop")?.classList.remove("open", "sheet-open");
    document.body.classList.remove("sheet-open");
  }

  function renderQrModalUrl() {
    const qrBox = document.getElementById("ios-qr-svg-box");
    const urlInput = document.getElementById("ios-qr-url-input");
    const curUrl = state.selectedLanUrl || (location.protocol.startsWith("http") ? location.href.split("#")[0] : "https://pengxingrui4-lab.github.io/linux-exam-review/");
    if (urlInput) urlInput.value = curUrl;
    if (qrBox && window.QRCodeSVG && typeof window.QRCodeSVG.toSvg === "function") {
      try {
        qrBox.innerHTML = window.QRCodeSVG.toSvg(curUrl, { margin: 3, fg: "#0b101d", bg: "#ffffff" });
      } catch (_) {}
    }
  }

  function exportSyncCode() {
    saveState();
    const raw = localStorage.getItem(STORAGE_KEY) || "{}";
    const code = SYNC_PREFIX + btoa(unescape(encodeURIComponent(raw)));
    const ta = document.getElementById("ios-sync-textarea");
    const fb = document.getElementById("ios-sync-feedback");
    if (ta) ta.value = code;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    if (fb) fb.textContent = "✓ 已生成并复制双科进度同步码！发到另一台设备粘贴点「导入」即可。";
  }

  function importSyncCode() {
    const ta = document.getElementById("ios-sync-textarea");
    const fb = document.getElementById("ios-sync-feedback");
    const rawCode = (ta ? ta.value : "").trim();
    if (!rawCode.startsWith(SYNC_PREFIX)) {
      if (fb) fb.textContent = "✕ 同步码格式有误（须以 DUALSYNC2: 开头）";
      return;
    }
    try {
      const jsonStr = decodeURIComponent(escape(atob(rawCode.slice(SYNC_PREFIX.length))));
      const parsed = JSON.parse(jsonStr);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      loadState();
      render();
      if (fb) fb.textContent = "✓ 双科学习进度导入成功！";
    } catch (_) {
      if (fb) fb.textContent = "✕ 同步码解析失败，请确认复制完整。";
    }
  }

  function render() {
    syncThemeAndSubject();
    const cet4M = computeCet4Metrics();
    const ncre3M = computeNcre3Metrics();
    const deckStats = computeDeckStats(getActiveBankState(), getActiveQMap());

    renderHeaderAndNav(cet4M, ncre3M);
    renderControlBar(cet4M, ncre3M);
    renderExamReport(deckStats);

    const subj = state.activeSubject;
    const view = state[subj].view;
    if (view === "hub") renderHubView(cet4M, ncre3M);
    else if (subj === "cet4" && view === "vocab") renderCet4VocabView();
    else if (subj === "cet4" && view === "spoken") renderCet4SpokenView();
    else if (subj === "ncre3" && view === "lab") renderNcre3LabView();
    else if (subj === "ncre3" && view === "app20") renderNcre3App20View();
    else renderBankQuestionView();

    renderSidebarDrawer(cet4M, ncre3M, deckStats);
    renderMobileThumbBar(cet4M, ncre3M);
    renderSearchModal();
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-switch-subj]").forEach((btn) => {
      btn.onclick = () => {
        const nextSubj = btn.getAttribute("data-switch-subj");
        if (!nextSubj || nextSubj === state.activeSubject) return;
        stopSpeech();
        stopExamTimer();
        state.activeSubject = nextSubj;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      };
    });

    document.getElementById("btn-tts-setting")?.addEventListener("click", cycleTtsPreset);
    document.getElementById("btn-toggle-theme")?.addEventListener("click", () => {
      document.documentElement.classList.add("is-theme-switching");
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      render();
      void document.documentElement.offsetHeight;
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("is-theme-switching");
      });
    });

    document.getElementById("btn-open-search")?.addEventListener("click", () => {
      state.search.open = true;
      renderSearchModal();
      setTimeout(() => document.getElementById("global-search-input")?.focus(), 40);
    });
    document.getElementById("btn-close-search-modal")?.addEventListener("click", () => {
      state.search.open = false;
      renderSearchModal();
    });
    document.getElementById("global-search-input")?.addEventListener("input", (e) => {
      state.search.query = e.target.value;
      renderSearchModal();
    });
    document.getElementById("btn-clear-search")?.addEventListener("click", () => {
      state.search.query = "";
      const inp = document.getElementById("global-search-input");
      if (inp) { inp.value = ""; inp.focus(); }
      renderSearchModal();
    });

    document.getElementById("m-btn-sheet")?.addEventListener("click", openSheet);
    document.getElementById("btn-close-sheet")?.addEventListener("click", closeSheet);
    document.getElementById("sheet-backdrop")?.addEventListener("click", closeSheet);

    document.getElementById("btn-open-ios-modal")?.addEventListener("click", () => {
      const m = document.getElementById("ios-modal-backdrop");
      if (m) m.style.display = "flex";
      renderQrModalUrl();
    });
    document.getElementById("btn-close-ios-modal")?.addEventListener("click", () => {
      const m = document.getElementById("ios-modal-backdrop");
      if (m) m.style.display = "none";
    });
    document.querySelectorAll("[data-ios-tab]").forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.getAttribute("data-ios-tab");
        document.querySelectorAll("[data-ios-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        ["connect", "sync", "portable"].forEach((k) => {
          const pane = document.getElementById(`ios-pane-${k}`);
          if (pane) pane.style.display = k === tab ? "block" : "none";
        });
      };
    });
    document.getElementById("btn-copy-ios-url")?.addEventListener("click", () => {
      const inp = document.getElementById("ios-qr-url-input");
      if (inp && navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(() => {});
      showToast("✓ 链接已复制");
    });
    document.getElementById("btn-export-sync")?.addEventListener("click", exportSyncCode);
    document.getElementById("btn-import-sync")?.addEventListener("click", importSyncCode);

    document.getElementById("qa-reset-records")?.addEventListener("click", () => {
      if (state.activeSubject === "cet4") {
        const vw = state.cet4.view;
        if (vw === "vocab") state.cet4.vocab.statusByNo = {};
        else if (vw === "spoken") { state.cet4.spoken.statusByNo = {}; state.cet4.spoken.graded = {}; }
        else state.cet4.bank = makeBankSubState((CET4_BANK.questions || []).map((q) => q.id));
      } else {
        const vw = state.ncre3.view;
        if (vw === "lab") { state.ncre3.lab.statusByNo = {}; state.ncre3.lab.graded = {}; }
        else if (vw === "app20") { state.ncre3.app20.statusByNo = {}; state.ncre3.app20.graded = {}; }
        else state.ncre3.bank = makeBankSubState((NCRE3_BANK.questions || []).map((q) => q.id));
      }
      saveState();
      render();
      showToast("✓ 已重置当前模块学习记录");
    });

    // Only probe local LAN info when running on localhost / LAN IP (never 404 on GitHub Pages!)
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname)) {
      fetch("./api/server-info")
        .then((r) => (r.ok ? r.json() : null))
        .then((info) => {
          if (info && Array.isArray(info.lanUrls || info.urls)) {
            state.lanUrls = info.lanUrls || info.urls;
            if (state.lanUrls[0]) state.selectedLanUrl = state.lanUrls[0];
          }
        })
        .catch(() => {});
    }

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      const inInput = tag === "input" || tag === "textarea";
      if (e.key === "Escape") {
        if (state.search.open) { state.search.open = false; renderSearchModal(); }
        closeSheet();
        const im = document.getElementById("ios-modal-backdrop");
        if (im) im.style.display = "none";
        return;
      }
      if (inInput) return;
      if (e.key === "/") {
        e.preventDefault();
        state.search.open = true;
        renderSearchModal();
        setTimeout(() => document.getElementById("global-search-input")?.focus(), 40);
      } else if (e.key === " " && state.activeSubject === "cet4" && state.cet4.view === "vocab") {
        e.preventDefault();
        const rev = document.getElementById("btn-v-reveal");
        if (rev) rev.click();
        else { const spk = document.getElementById("btn-speak-term"); if (spk) spk.click(); }
      } else if (e.key === "ArrowLeft") {
        document.getElementById("m-btn-prev")?.click();
      } else if (e.key === "ArrowRight") {
        document.getElementById("m-btn-next")?.click();
      } else if (["1", "2", "3", "4"].includes(e.key) && state[state.activeSubject].view === "bank") {
        const opts = document.querySelectorAll("[data-opt-id]");
        const idx = Number(e.key) - 1;
        if (opts[idx]) opts[idx].click();
      }
    });

    window.addEventListener("resize", () => render());
  }

  function init() {
    loadState();
    if (!state.cet4.bank.deckIds.length) buildSubjectDeck("cet4", "all", false);
    if (!state.ncre3.bank.deckIds.length) buildSubjectDeck("ncre3", "all", false);
    bindGlobalEvents();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
