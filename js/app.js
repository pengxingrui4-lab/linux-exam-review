/**
 * Linux 核心考点通关台 - 前端主控制器与全局强耦合状态机
 */
(function () {
  "use strict";

  const STORAGE_KEY = "linux_exam_review_state_v1";
  const BANK = window.QUESTION_BANK || [];
  const BANK_MAP = new Map(BANK.map((q) => [q.id, q]));
  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const TYPE_NAMES = {
    single: "一、单选题",
    multiple: "二、多选题",
    blank: "三、填空题",
    judge: "四、判断题",
    short: "五、简答题"
  };

  // 全局状态
  const state = {
    theme: "dark",
    mode: "practice", // 'practice' (随机刷题) | 'study' (背题透视) | 'exam' (全真模拟考)
    scope: "all",     // 'all' | 'single' | 'multiple' | 'blank' | 'judge' | 'short' | 'random20' | 'wrong' | 'starred'
    deckIds: [],      // 当前抽题队列（存放 question.id，随机排列）
    currentIndex: 0,
    shuffleSeedCount: 1,
    optionOrders: {}, // { [qId]: ['C', 'A', 'D', 'B'] } 每次随机放置后的选项真实 id 序列
    records: {},      // { [qId]: { draft, submitted, score, maxScore, status, similarityPct, keypointResults, blankDetails } }
    wrongBook: {},    // { [qId]: true } 历史错题与未满分薄弱题
    starred: {},      // { [qId]: true } 星标收藏题
    showHintFrame: {},
    examSubmitted: false,
    examSeconds: 0,
    examTimerId: null,
    sheetOpen: false,
    lastFocusedInput: null
  };

  const IOS_SYMBOLS = ["/", "-", "--", "|", ">", "~", "$", "*", ".", "_", "chmod ", "/etc/"];

  function syncThemeMeta() {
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
    showToast._tid = setTimeout(() => el.classList.remove("show"), 1500);
  }

  function setSheetOpen(open) {
    state.sheetOpen = Boolean(open);
    const drawer = document.getElementById("answer-sheet-drawer");
    const backdrop = document.getElementById("sheet-backdrop");
    if (drawer) drawer.classList.toggle("open", state.sheetOpen);
    if (backdrop) backdrop.classList.toggle("open", state.sheetOpen);
  }

  function buildIosSymbolBarHtml() {
    const chips = IOS_SYMBOLS.map(
      (sym) => `<button type="button" class="sym-chip" data-insert-sym="${sym.replace(/"/g, "&quot;")}">${sym.trim() || sym}</button>`
    ).join("");
    return `<div class="ios-symbol-bar" aria-label="Linux 常用符号快捷输入"><span class="ios-sym-label">终端符号:</span>${chips}</div>`;
  }

  /** 初始化所有题目的随机选项放置顺序 */
  function reshuffleAllOptions() {
    BANK.forEach((q) => {
      state.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
    });
    state.shuffleSeedCount += 1;
  }

  /** 读取本地持久化存档 */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme === "light" || parsed.theme === "dark") state.theme = parsed.theme;
        if (parsed.records && typeof parsed.records === "object") state.records = parsed.records;
        if (parsed.wrongBook && typeof parsed.wrongBook === "object") state.wrongBook = parsed.wrongBook;
        if (parsed.starred && typeof parsed.starred === "object") state.starred = parsed.starred;
      }
    } catch (_) {
      // 忽略隐私模式或损坏缓存
    }
    document.documentElement.setAttribute("data-theme", state.theme);
    syncThemeMeta();
    reshuffleAllOptions();
    state.shuffleSeedCount = 1;
    buildDeck("all", true);
  }

  /** 保存至 localStorage */
  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme: state.theme,
          records: state.records,
          wrongBook: state.wrongBook,
          starred: state.starred
        })
      );
    } catch (_) {}
  }

  /** 根据范围构建并随机抽取题集 */
  function buildDeck(scope, shuffleQuestions) {
    state.scope = scope;
    let pool = [];
    if (scope === "all") {
      pool = BANK.map((q) => q.id);
    } else if (["single", "multiple", "blank", "judge", "short"].includes(scope)) {
      pool = BANK.filter((q) => q.type === scope).map((q) => q.id);
    } else if (scope === "random20") {
      pool = window.ReviewGrader.shuffleArray(BANK.map((q) => q.id)).slice(0, 20);
    } else if (scope === "wrong") {
      pool = BANK.filter((q) => state.wrongBook[q.id]).map((q) => q.id);
    } else if (scope === "starred") {
      pool = BANK.filter((q) => state.starred[q.id]).map((q) => q.id);
    }

    if (pool.length === 0) {
      return false;
    }

    state.deckIds = shuffleQuestions ? window.ReviewGrader.shuffleArray(pool) : pool;
    state.currentIndex = 0;
    // 每次重新抽题同步重排涉及题目的选项位置
    state.deckIds.forEach((id) => {
      const q = BANK_MAP.get(id);
      if (q) state.optionOrders[id] = window.ReviewGrader.generateOptionOrder(q);
    });
    return true;
  }

  /** 启动/停止模拟考试计时器 */
  function startExamTimer() {
    stopExamTimer();
    state.examSeconds = 0;
    state.examTimerId = setInterval(() => {
      if (state.mode === "exam" && !state.examSubmitted) {
        state.examSeconds += 1;
        const el = document.getElementById("exam-timer-val");
        if (el) el.textContent = formatTime(state.examSeconds);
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

  /** 获取或初始化某题的作答记录 */
  function getRecord(q) {
    if (!state.records[q.id]) {
      let defaultDraft = null;
      if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
        defaultDraft = [];
      } else if (q.type === "blank") {
        defaultDraft = (q.blanks || []).map(() => "");
      } else {
        defaultDraft = "";
      }
      state.records[q.id] = {
        draft: defaultDraft,
        submitted: false,
        score: 0,
        maxScore: q.score,
        status: "unanswered"
      };
    }
    return state.records[q.id];
  }

  /** 判断某题在模拟考中是否已填写草稿 */
  function hasDraftFilled(q, rec) {
    if (!rec) return false;
    if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
      return Array.isArray(rec.draft) && rec.draft.length > 0;
    }
    if (q.type === "blank") {
      return Array.isArray(rec.draft) && rec.draft.some((v) => String(v || "").trim().length > 0);
    }
    return String(rec.draft || "").trim().length > 0;
  }

  /** 对单道题目执行判分并更新错题本 */
  function evaluateQuestion(q) {
    const rec = getRecord(q);
    let res;
    if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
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

    // 满分可移出错题本（若用户想保留也可手动加星标），未满分自动记入错题/薄弱本
    if (!res.isFull) {
      state.wrongBook[q.id] = true;
    } else if (state.wrongBook[q.id]) {
      delete state.wrongBook[q.id];
    }
    saveState();
  }

  /** 计算当前题集（Active Deck）的实时耦合统计数据 */
  function computeDeckStats() {
    let answeredCount = 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let earnedScore = 0;
    let totalMaxScore = 0;
    const byType = {
      single: { earned: 0, max: 0, done: 0, total: 0 },
      multiple: { earned: 0, max: 0, done: 0, total: 0 },
      blank: { earned: 0, max: 0, done: 0, total: 0 },
      judge: { earned: 0, max: 0, done: 0, total: 0 },
      short: { earned: 0, max: 0, done: 0, total: 0 }
    };

    state.deckIds.forEach((id) => {
      const q = BANK_MAP.get(id);
      if (!q) return;
      totalMaxScore += q.score;
      byType[q.type].max += q.score;
      byType[q.type].total += 1;

      const rec = state.records[id];
      if (state.mode === "exam" && !state.examSubmitted) {
        if (hasDraftFilled(q, rec)) {
          answeredCount += 1;
          byType[q.type].done += 1;
        }
      } else if (rec && rec.submitted) {
        answeredCount += 1;
        earnedScore += rec.score;
        byType[q.type].earned += rec.score;
        byType[q.type].done += 1;
        if (rec.status === "correct") correctCount += 1;
        else if (rec.status === "partial") partialCount += 1;
        else wrongCount += 1;
      }
    });

    return {
      deckTotal: state.deckIds.length,
      answeredCount,
      correctCount,
      partialCount,
      wrongCount,
      unansweredCount: state.deckIds.length - answeredCount,
      earnedScore: window.ReviewGrader.round1(earnedScore),
      totalMaxScore: window.ReviewGrader.round1(totalMaxScore),
      wrongBookTotal: Object.keys(state.wrongBook).length,
      starredTotal: Object.keys(state.starred).length,
      byType
    };
  }

  /** 为简答题生成“半贴合示例（约 55%~70% 分数）”供用户直观体验贴合度越高分越高 */
  function getPartialSampleAnswer(q) {
    const samples = {
      56: "先用 su 切换到 root 用户，然后执行 visudo 打开 /etc/sudoers 文件添加用户权限。",
      57: "可以使用 who 命令查看当前登录系统的用户名和登录时间。",
      58: "/etc/passwd 用于保存系统用户的基本账号信息，包含用户名、UID、GID 和家目录。",
      59: "进程是程序的一次动态执行过程，基本状态有运行态、就绪态和阻塞等待态。",
      60: "日志文件用于排查系统故障和安全审计，通常存放在 /var/log 目录下。",
      61: "常用的文件查看命令有 cat 查看全部内容，以及 tail 查看文件末尾。",
      62: "SSH 用于加密的远程命令行登录管理，可以通过禁止 root 直接远程登录和修改默认 22 端口来提高安全性。",
      63: "常用压缩和解压命令有 tar -czvf / tar -xzvf，以及 gzip 和 gunzip。"
    };
    return samples[q.id] || "";
  }

  /** 渲染全局界面 */
  function render() {
    const stats = computeDeckStats();
    renderHeader(stats);
    renderControlBar(stats);
    renderExamReport(stats);
    renderQuestionCard();
    renderSidebar(stats);
    renderMobileThumbBar(stats);
  }

  /** 渲染顶栏（100% 耦合统计数字，小屏自适应紧凑文案防边缘半字裁切） */
  function renderHeader(stats) {
    const isMobile = window.innerWidth <= 480;
    const modeNames = isMobile
      ? {
          practice: "随机刷题",
          study: "背题速览",
          exam: state.examSubmitted ? "模拟考(已交)" : "模拟考场"
        }
      : {
          practice: "随机抽题刷题模式",
          study: "背题透视速览模式",
          exam: state.examSubmitted ? "全真模拟考（已交卷）" : "全真模拟考场（作答中）"
        };
    document.getElementById("pill-mode-text").textContent = modeNames[state.mode];
    document.getElementById("pill-shuffle-text").textContent = `选项随机洗牌 #${state.shuffleSeedCount}`;
    document.getElementById("pill-progress-text").textContent = isMobile
      ? `进度 ${stats.answeredCount}/${stats.deckTotal}`
      : `总进度 ${stats.answeredCount} / ${stats.deckTotal}`;

    const scorePill = document.getElementById("pill-score-text");
    if (state.mode === "exam" && !state.examSubmitted) {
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
      document.getElementById("exam-timer-val").textContent = formatTime(state.examSeconds);
    } else {
      timerWrap.style.display = "none";
    }

    const themeBtn = document.getElementById("btn-toggle-theme");
    const isNarrow = window.innerWidth <= 430;
    themeBtn.textContent = state.theme === "dark"
      ? (isNarrow ? "☀ 亮色" : "☀ 宣纸亮色")
      : (isNarrow ? "☾ 暗夜" : "☾ 极客暗夜");
    syncThemeMeta();
  }

  /** 渲染模式与抽题范围工具栏 */
  function renderControlBar(stats) {
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const m = btn.getAttribute("data-mode");
      btn.classList.remove("active", "exam-active");
      if (m === state.mode) {
        btn.classList.add(m === "exam" ? "exam-active" : "active");
      }
    });

    document.querySelectorAll("[data-scope]").forEach((btn) => {
      const sc = btn.getAttribute("data-scope");
      btn.classList.toggle("active", sc === state.scope);
      if (sc === "wrong") btn.textContent = `⚑ 错题/薄弱 (${stats.wrongBookTotal})`;
      if (sc === "starred") btn.textContent = `★ 收藏 (${stats.starredTotal})`;
    });
  }

  /** 渲染模拟考交卷成绩单 */
  function renderExamReport(stats) {
    const container = document.getElementById("exam-report-slot");
    if (state.mode !== "exam" || !state.examSubmitted) {
      container.innerHTML = "";
      return;
    }
    const rate = stats.totalMaxScore > 0 ? Math.round((stats.earnedScore / stats.totalMaxScore) * 100) : 0;
    container.innerHTML = `
      <section class="exam-report-card">
        <div class="report-header">
          <div>
            <h2 class="report-title">模拟考场成绩单 · 判分完成</h2>
            <div style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">
              用时 <code>${formatTime(state.examSeconds)}</code> · 满分题 <strong>${stats.correctCount}</strong> 道 · 部分得分 <strong>${stats.partialCount}</strong> 道 · 失分题 <strong>${stats.wrongCount}</strong> 道（已自动归入错题本）
            </div>
          </div>
          <div class="report-score-big">${stats.earnedScore} / ${stats.totalMaxScore} 分 (${rate}%)</div>
        </div>
      </section>
    `;
  }

  /** 渲染中央当前试题卡片 */
  function renderQuestionCard() {
    const container = document.getElementById("question-card-slot");
    if (!state.deckIds.length) {
      container.innerHTML = `
        <div class="question-card" style="text-align:center;padding:48px 24px;">
          <div style="font-size:20px;font-weight:700;margin-bottom:10px;">当前筛选范围内暂无题目</div>
          <p style="color:var(--text-secondary);margin-bottom:20px;">错题本或收藏夹为空，你可以切回全卷随机抽题继续刷题。</p>
          <button class="btn-primary" id="btn-back-all">🎲 返回全卷 63 题随机抽题</button>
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

    const qId = state.deckIds[state.currentIndex];
    const q = BANK_MAP.get(qId);
    const rec = getRecord(q);
    const fmt = window.ReviewGrader.formatRichText;
    const isStarred = Boolean(state.starred[q.id]);
    const isStudy = state.mode === "study";
    const isExamRunning = state.mode === "exam" && !state.examSubmitted;
    const showFeedback = isStudy || (!isExamRunning && rec.submitted) || (state.mode === "exam" && state.examSubmitted);

    const optOrder = state.optionOrders[q.id] || window.ReviewGrader.generateOptionOrder(q);
    state.optionOrders[q.id] = optOrder;

    // 构建顶部徽章
    const shuffleBadge =
      q.type === "single" || q.type === "multiple"
        ? `<span class="badge-shuffle" title="每次抽题或点击重排均会打乱 A/B/C/D 物理位置">⇄ 选项随机放置</span>`
        : "";

    let bodyHtml = "";

    // 1. 选择题 & 判断题渲染
    if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
      const optMap = new Map(q.options.map((o) => [o.id, o]));
      const selectedSet = new Set(Array.isArray(rec.draft) ? rec.draft : []);
      const answerSet = new Set(q.answer);

      const rowsHtml = optOrder
        .map((origId, idx) => {
          const opt = optMap.get(origId);
          const dispLetter = LETTERS[idx];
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

    // 2. 填空题渲染
    else if (q.type === "blank") {
      const inputs = Array.isArray(rec.draft) ? rec.draft : q.blanks.map(() => "");
      const blanksHtml = q.blanks
        .map((b, idx) => {
          const val = String(inputs[idx] || "").replace(/"/g, "&quot;");
          let borderStyle = "";
          if (showFeedback && !isStudy && rec.blankDetails && rec.blankDetails[idx]) {
            borderStyle = rec.blankDetails[idx].matched
              ? "border-color:var(--accent-emerald);"
              : "border-color:var(--accent-coral);";
          }
          return `
            <div class="blank-item">
              <span class="blank-label">${b.label}</span>
              <input
                type="text"
                class="blank-input"
                data-blank-idx="${idx}"
                value="${isStudy && !val ? b.standard : val}"
                placeholder="输入 ${b.label} 答案（区分 Linux 命令大小写）..."
                style="${borderStyle}"
                autocomplete="off"
                autocapitalize="none"
                autocorrect="off"
                spellcheck="false"
              />
            </div>
          `;
        })
        .join("");
      const symBar = !isStudy ? buildIosSymbolBarHtml() : "";
      bodyHtml = `<div class="blanks-wrap">${symBar}${blanksHtml}</div>`;
    }

    // 3. 简答题渲染
    else if (q.type === "short") {
      const draftText = String(rec.draft || "");
      const escapedVal = draftText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const hintOpen = Boolean(state.showHintFrame[q.id]);
      const hintBoxHtml = hintOpen
        ? `
          <div class="standard-box" style="margin-top:6px;border-style:dashed;">
            <div class="standard-box-title" style="color:var(--accent-sky);">💡 本题 ${q.keypoints.length} 个核心采分维度提示（尝试围绕以下要点组织语言）</div>
            <div class="keypoints-pills">
              ${q.keypoints.map((kp) => `<span class="kp-pill miss">${kp.label.split("（")[0]}</span>`).join("")}
            </div>
          </div>
        `
        : "";

      const symBar = !isStudy ? buildIosSymbolBarHtml() : "";
      bodyHtml = `
        <div class="short-editor-wrap">
          ${symBar}
          <textarea
            id="short-answer-input"
            class="short-textarea"
            placeholder="在此输入简答回答（支持随时修改并重复点击「智能评分」，命中核心采分点越全、表述越贴合标准答案，得分越高）..."
            autocomplete="off"
            autocapitalize="none"
            autocorrect="off"
            spellcheck="false"
          >${escapedVal}</textarea>
          <div class="short-helper-bar">
            <span>当前字数：<strong id="short-char-count">${draftText.trim().length}</strong> 字 · 满分 <strong>${q.score}</strong> 分</span>
            <div class="sample-btns">
              <button type="button" class="mini-btn" id="btn-short-hint">${hintOpen ? "▴ 收起要点提示" : "◈ 提示采分维度"}</button>
              <button type="button" class="mini-btn" id="btn-short-sample-mid">✦ 填入半贴合示例自测</button>
              <button type="button" class="mini-btn" id="btn-short-clear">↺ 清空重默</button>
            </div>
          </div>
          ${hintBoxHtml}
        </div>
      `;
    }

    // 构建底部主操作按钮区
    let actionButtonsHtml = "";
    if (!isStudy && !isExamRunning) {
      if (q.type === "multiple" || q.type === "blank") {
        actionButtonsHtml += `<button type="button" class="btn-primary" id="btn-submit-current">${rec.submitted ? "↻ 更新判分" : "✓ 提交判分"}</button>`;
      } else if (q.type === "short") {
        actionButtonsHtml += `<button type="button" class="btn-primary" id="btn-submit-current">✦ 智能贴合度评分</button>`;
      }
      if (rec.submitted) {
        actionButtonsHtml += `<button type="button" class="btn-secondary" id="btn-retry-current">↺ 重做本题${q.options && q.type !== "judge" ? "并重排选项" : ""}</button>`;
      } else if (q.type === "single" || q.type === "multiple") {
        actionButtonsHtml += `<button type="button" class="btn-secondary" id="btn-reshuffle-one">⇄ 重排本题选项</button>`;
      }
    } else if (isExamRunning) {
      actionButtonsHtml += `<button type="button" class="btn-amber" id="btn-submit-exam">✓ 交卷并计算总分</button>`;
    }

    // 构建判分与深度解析面板
    let feedbackHtml = "";
    if (showFeedback) {
      feedbackHtml = buildFeedbackHtml(q, rec, optOrder, isStudy);
    }

    container.innerHTML = `
      <article class="question-card">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge-type">${TYPE_NAMES[q.type]} · 原卷第 ${q.id} 题（${q.score.toFixed(1)} 分）</span>
            <span class="badge-cat">${q.category}</span>
            ${shuffleBadge}
          </div>
          <div class="q-actions-top">
            <span style="font-size:13px;color:var(--text-secondary);">抽题序号 ${state.currentIndex + 1} / ${state.deckIds.length}</span>
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" id="btn-star-current">
              ${isStarred ? "★ 已标记重点" : "☆ 标记"}
            </button>
          </div>
        </div>

        <h2 class="q-stem">${fmt(q.stem)}</h2>

        ${bodyHtml}

        ${feedbackHtml}

        <div class="q-footer-nav ${actionButtonsHtml ? "" : "mobile-empty-footer"}">
          <div class="nav-group nav-prev-next-group">
            <button type="button" class="btn-secondary" id="btn-prev-q" ${state.currentIndex === 0 ? "disabled" : ""}>← 上一题</button>
            <button type="button" class="btn-secondary" id="btn-next-q" ${state.currentIndex >= state.deckIds.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          <div class="nav-group">
            ${actionButtonsHtml}
          </div>
        </div>
      </article>
    `;

    bindQuestionCardEvents(q, rec, isStudy, isExamRunning);
  }

  /** 构建判分反馈、简答题采分点胶囊与标准答案卡片 */
  function buildFeedbackHtml(q, rec, optOrder, isStudy) {
    const fmt = window.ReviewGrader.formatRichText;
    let headlineHtml = "";
    let extraDetailHtml = "";

    if (isStudy && !rec.submitted) {
      headlineHtml = `<div class="score-headline correct">📖 背题速览模式 · 标准答案与考点精讲</div>`;
    } else if (q.type === "short") {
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
      const label =
        rec.status === "correct"
          ? `✓ 回答正确（+${rec.score.toFixed(1)} 分）`
          : rec.status === "partial"
          ? `◐ 部分正确（+${rec.score.toFixed(1)} / ${q.score.toFixed(1)} 分）`
          : `✕ 回答有误（0.0 / ${q.score.toFixed(1)} 分）`;
      headlineHtml = `<div class="score-headline ${cls}">${label}</div>`;
    }

    // 针对选择题动态计算当前随机位置下的正确字母（彻底杜绝洗牌字母穿帮）
    if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
      const optMap = new Map(q.options.map((o) => [o.id, o]));
      const ansLettersAndTexts = [];
      optOrder.forEach((origId, idx) => {
        if (q.answer.includes(origId)) {
          ansLettersAndTexts.push(`<strong>${LETTERS[idx]}</strong>（${fmt(optMap.get(origId).text)}）`);
        }
      });
      extraDetailHtml = `
        <div class="standard-box">
          <div class="standard-box-title">当前随机排列下的标准答案</div>
          <div>${ansLettersAndTexts.join(" 、 ")}</div>
        </div>
      `;
    } else if (q.type === "blank") {
      const lines = q.blanks.map((b, idx) => {
        const d = rec.blankDetails && rec.blankDetails[idx];
        const tag =
          d && !isStudy
            ? d.matched
              ? `<span style="color:var(--accent-emerald);font-weight:600;">[✓ 正确]</span>`
              : `<span style="color:var(--accent-coral);font-weight:600;">[✕ 你的输入: ${fmt(d.userValue || "空")}]</span>`
            : "";
        const aliasNote =
          b.accepted.length > 1
            ? `<span style="color:var(--text-secondary);font-size:12.5px;">（等价兼容：${b.accepted.map((a) => `<code>${a}</code>`).join(" / ")}）</span>`
            : "";
        return `<div><strong>${b.label}</strong>：<code class="inline-code">${b.standard}</code> ${aliasNote} ${tag}</div>`;
      });
      extraDetailHtml = `
        <div class="standard-box">
          <div class="standard-box-title">填空标准答案</div>
          <div style="display:flex;flex-direction:column;gap:6px;">${lines.join("")}</div>
        </div>
      `;
    } else if (q.type === "short") {
      const kps =
        rec.submitted && rec.keypointResults
          ? rec.keypointResults
          : q.keypoints.map((kp) => ({ label: kp.label, matched: true }));
      const pills = kps
        .map((kp) =>
          kp.matched
            ? `<span class="kp-pill hit">✓ ${kp.label}</span>`
            : `<span class="kp-pill miss">○ 待补充：${kp.label}</span>`
        )
        .join("");

      extraDetailHtml = `
        <div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:7px;font-weight:600;">
            ${rec.submitted ? "采分点命中诊断（绿色为已命中，琥珀色为补充后可提分的要点）：" : "核心采分点拆解："}
          </div>
          <div class="keypoints-pills">${pills}</div>
        </div>
        <div class="standard-box">
          <div class="standard-box-title">满分标准参考答案</div>
          <div>${fmt(q.standardAnswer)}</div>
        </div>
      `;
    }

    const typoHtml = q.typoNote
      ? `<div class="typo-alert"><strong>▲ 原卷误印 / 网页吞字符防坑提示：</strong>${fmt(q.typoNote)}</div>`
      : "";

    return `
      <section class="feedback-panel">
        <div class="feedback-top">${headlineHtml}</div>
        ${extraDetailHtml}
        ${typoHtml}
        <div class="explanation-text"><strong>◈ 考点精析：</strong>${fmt(q.explanation)}</div>
      </section>
    `;
  }

  /** 绑定当前试题卡片内部事件 */
  function bindQuestionCardEvents(q, rec, isStudy, isExamRunning) {
    // 收藏星标
    const starBtn = document.getElementById("btn-star-current");
    if (starBtn) {
      starBtn.onclick = () => {
        if (state.starred[q.id]) delete state.starred[q.id];
        else state.starred[q.id] = true;
        saveState();
        render();
      };
    }

    // 上一题 / 下一题
    const prevBtn = document.getElementById("btn-prev-q");
    const nextBtn = document.getElementById("btn-next-q");
    if (prevBtn) {
      prevBtn.onclick = () => {
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
          render();
        }
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (state.currentIndex < state.deckIds.length - 1) {
          state.currentIndex += 1;
          render();
        }
      };
    }

    // 选项点击
    document.querySelectorAll("[data-opt-id]").forEach((btn) => {
      btn.onclick = () => {
        if (isStudy) return;
        if (!isExamRunning && rec.submitted) return; // 刷题模式已判分时点“重做本题”再改

        const origId = btn.getAttribute("data-opt-id");
        if (q.type === "single" || q.type === "judge") {
          rec.draft = [origId];
          if (!isExamRunning) {
            evaluateQuestion(q);
          } else {
            saveState();
          }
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

    // 填空输入
    const allInputs = Array.from(document.querySelectorAll("[data-blank-idx], #short-answer-input"));
    state.lastFocusedInput = allInputs[0] || null;

    document.querySelectorAll("[data-blank-idx]").forEach((inp) => {
      const idx = Number(inp.getAttribute("data-blank-idx"));
      inp.onfocus = () => {
        state.lastFocusedInput = inp;
      };
      inp.oninput = () => {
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
        if (e.key === "Enter" && !isStudy && !isExamRunning) {
          e.preventDefault();
          inp.blur();
          evaluateQuestion(q);
          render();
        }
      };
    });

    // 简答输入与辅助按钮
    const shortArea = document.getElementById("short-answer-input");
    if (shortArea) {
      shortArea.onfocus = () => {
        state.lastFocusedInput = shortArea;
      };
      shortArea.oninput = () => {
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

    // Linux 终端符号快捷插入（防 iOS 软键盘失焦收起）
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
        target.focus();
        if (target.setSelectionRange) target.setSelectionRange(nextPos, nextPos);
        if (typeof target.oninput === "function") target.oninput();
      });
    });

    const hintBtn = document.getElementById("btn-short-hint");
    if (hintBtn) {
      hintBtn.onclick = () => {
        state.showHintFrame[q.id] = !state.showHintFrame[q.id];
        render();
      };
    }

    const sampleMidBtn = document.getElementById("btn-short-sample-mid");
    if (sampleMidBtn) {
      sampleMidBtn.onclick = () => {
        rec.draft = getPartialSampleAnswer(q);
        if (!isExamRunning) evaluateQuestion(q);
        render();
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

    // 提交当前题判分
    const submitBtn = document.getElementById("btn-submit-current");
    if (submitBtn) {
      submitBtn.onclick = () => {
        evaluateQuestion(q);
        render();
      };
    }

    // 重做当前题并重排选项
    const retryBtn = document.getElementById("btn-retry-current");
    if (retryBtn) {
      retryBtn.onclick = () => {
        rec.draft = q.type === "blank" ? q.blanks.map(() => "") : q.type === "short" ? "" : [];
        rec.submitted = false;
        rec.score = 0;
        rec.status = "unanswered";
        state.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
        state.shuffleSeedCount += 1;
        saveState();
        render();
      };
    }

    // 未作答时单独重排本题选项
    const reshuffleOneBtn = document.getElementById("btn-reshuffle-one");
    if (reshuffleOneBtn) {
      reshuffleOneBtn.onclick = () => {
        state.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
        state.shuffleSeedCount += 1;
        render();
      };
    }

    // 模拟考交卷
    const submitExamBtn = document.getElementById("btn-submit-exam");
    if (submitExamBtn) {
      submitExamBtn.onclick = () => submitFullExam();
    }
  }

  /** 模拟考整卷统一判分 */
  function submitFullExam() {
    stopExamTimer();
    state.deckIds.forEach((id) => {
      const q = BANK_MAP.get(id);
      if (q) evaluateQuestion(q);
    });
    state.examSubmitted = true;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** 渲染右侧答题卡矩阵与分类统计（与顶栏数据 100% 同源耦合） */
  function renderSidebar(stats) {
    document.getElementById("sidebar-matrix-title").textContent = `答题卡 · 题目矩阵 (${stats.deckTotal} 题)`;
    document.getElementById("leg-correct").textContent = `正确 ${stats.correctCount}`;
    document.getElementById("leg-partial").textContent = `部分 ${stats.partialCount}`;
    document.getElementById("leg-wrong").textContent = `错题 ${stats.wrongCount}`;
    document.getElementById("leg-unans").textContent = `未答 ${stats.unansweredCount}`;

    const matrixEl = document.getElementById("question-matrix");
    const isExamRunning = state.mode === "exam" && !state.examSubmitted;

    // 按当前抽题序列展示按钮，字面显示原卷题号以便定位考点，当前题蓝色外框高亮
    matrixEl.innerHTML = state.deckIds
      .map((id, idx) => {
        const q = BANK_MAP.get(id);
        const rec = state.records[id];
        let cls = "matrix-cell";
        if (idx === state.currentIndex) cls += " m-current";

        if (isExamRunning) {
          if (hasDraftFilled(q, rec)) cls += " m-answered-exam";
        } else if (rec && rec.submitted) {
          if (rec.status === "correct") cls += " m-correct";
          else if (rec.status === "partial") cls += " m-partial";
          else if (rec.status === "wrong") cls += " m-wrong";
        }

        const starMark = state.starred[id] ? `<span class="cell-star">★</span>` : "";
        return `
          <button
            type="button"
            class="${cls}"
            data-jump-idx="${idx}"
            title="抽题第 ${idx + 1} 题 · 原卷第 ${id} 题（${TYPE_NAMES[q.type]}）"
          >${id}${starMark}</button>
        `;
      })
      .join("");

    matrixEl.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.onclick = () => {
        state.currentIndex = Number(btn.getAttribute("data-jump-idx"));
        setSheetOpen(false);
        render();
        if (window.innerWidth <= 768) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    });

    // 渲染各题型实时得分明细
    const breakdownEl = document.getElementById("stats-breakdown");
    const rows = [
      ["单选题 (20)", stats.byType.single],
      ["多选题 (15)", stats.byType.multiple],
      ["填空题 (10)", stats.byType.blank],
      ["判断题 (10)", stats.byType.judge],
      ["简答题 (8)", stats.byType.short]
    ]
      .filter(([, info]) => info.total > 0)
      .map(([name, info]) => {
        const rightText = isExamRunning
          ? `已填 ${info.done}/${info.total}`
          : `${window.ReviewGrader.round1(info.earned).toFixed(1)} / ${window.ReviewGrader.round1(info.max).toFixed(1)} 分`;
        return `<div class="stat-line"><span>${name}</span><strong>${rightText}</strong></div>`;
      })
      .join("");
    breakdownEl.innerHTML = rows;
  }

  /** 渲染移动端底部单手拇指操控栏（与当前题型/模式 100% 强耦合） */
  function renderMobileThumbBar(stats) {
    const prevBtn = document.getElementById("m-btn-prev");
    const nextBtn = document.getElementById("m-btn-next");
    const sheetLabel = document.getElementById("m-sheet-label");
    const actionBtn = document.getElementById("m-btn-action");
    const actionLabel = document.getElementById("m-action-label");
    if (!prevBtn || !nextBtn || !actionBtn || !sheetLabel || !actionLabel) return;

    const total = state.deckIds.length;
    prevBtn.disabled = total === 0 || state.currentIndex <= 0;
    nextBtn.disabled = total === 0 || state.currentIndex >= total - 1;
    sheetLabel.textContent = total > 0 ? `卡 ${state.currentIndex + 1}/${total}` : "答题卡";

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

    const q = BANK_MAP.get(state.deckIds[state.currentIndex]);
    const rec = getRecord(q);
    const isStudy = state.mode === "study";
    const isExamRunning = state.mode === "exam" && !state.examSubmitted;
    const isStarred = Boolean(state.starred[q.id]);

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
        if (state.starred[q.id]) delete state.starred[q.id];
        else state.starred[q.id] = true;
        saveState();
        render();
      };
      return;
    }

    // 随机刷题模式
    const needsManualSubmit = q.type === "multiple" || q.type === "blank" || q.type === "short";
    if (needsManualSubmit && (!rec.submitted || q.type === "short")) {
      actionBtn.classList.add("is-emerald");
      actionLabel.textContent = q.type === "short"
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
        rec.draft = q.type === "blank" ? q.blanks.map(() => "") : q.type === "short" ? "" : [];
        rec.submitted = false;
        rec.score = 0;
        rec.status = "unanswered";
        state.optionOrders[q.id] = window.ReviewGrader.generateOptionOrder(q);
        state.shuffleSeedCount += 1;
        saveState();
        render();
      };
    } else {
      if (isStarred) actionBtn.classList.add("is-starred");
      actionLabel.textContent = isStarred ? "★ 已收藏" : "☆ 收藏";
      actionBtn.onclick = () => {
        if (state.starred[q.id]) delete state.starred[q.id];
        else state.starred[q.id] = true;
        saveState();
        render();
      };
    }
  }

  /** 初始化 iOS 手机端中心弹窗（自动探测公网/局域网 URL、渲染 SVG 二维码与跨端进度同步） */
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

    function updateQr(url) {
      if (!url) return;
      urlInput.value = url;
      if (window.QRCodeSVG) {
        try {
          qrBox.innerHTML = window.QRCodeSVG.toSvg(url, { margin: 3 });
        } catch (_) {
          qrBox.innerHTML = `<div style="color:#0f172a;font-size:12px;text-align:center;padding:12px;">链接较长，请直接复制右侧网址</div>`;
        }
      }
      pillsBox.querySelectorAll("[data-qr-url]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-qr-url") === url);
      });
    }

    const PERMANENT_CLOUD_URL = "https://pengxingrui4-lab.github.io/linux-exam-review/";

    async function refreshServerEndpoints() {
      const channels = [
        { label: "☁️ 永久云端网页（电脑关机也能用）", url: PERMANENT_CLOUD_URL }
      ];
      let statusMsg = "✓ 已部署 7×24 小时永久云端网页版！电脑关机后 iPhone 扫码或点链接仍可随时刷题，也可「添加到主屏幕」离线使用。";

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

    function openModal(defaultTab) {
      modal.style.display = "flex";
      if (defaultTab) switchTab(defaultTab);
      refreshServerEndpoints();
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

    openBtn.onclick = () => openModal("connect");
    if (closeBtn) closeBtn.onclick = () => { modal.style.display = "none"; };
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });

    modal.querySelectorAll("[data-ios-tab]").forEach((t) => {
      t.onclick = () => switchTab(t.getAttribute("data-ios-tab"));
    });

    if (urlInput) {
      urlInput.oninput = () => updateQr(urlInput.value.trim());
    }

    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(urlInput.value.trim());
          showToast("✓ 手机网页链接已复制");
        } catch (_) {
          urlInput.select();
          document.execCommand("copy");
          showToast("✓ 链接已复制");
        }
      };
    }

    // 进度导出与导入
    const exportBtn = document.getElementById("btn-export-sync");
    const importBtn = document.getElementById("btn-import-sync");
    const syncArea = document.getElementById("ios-sync-textarea");
    const syncFb = document.getElementById("ios-sync-feedback");

    if (exportBtn && syncArea) {
      exportBtn.onclick = async () => {
        const payload = {
          v: 1,
          t: state.theme,
          w: Object.keys(state.wrongBook).map(Number),
          s: Object.keys(state.starred).map(Number),
          r: state.records
        };
        const code = "LXSYNC1:" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
        syncArea.value = code;
        try {
          await navigator.clipboard.writeText(code);
          if (syncFb) syncFb.textContent = "✓ 进度同步码已生成并复制到剪贴板！可发到手机粘贴导入。";
        } catch (_) {
          syncArea.select();
          if (syncFb) syncFb.textContent = "✓ 进度同步码已生成，请全选复制下方文本框。";
        }
      };
    }

    if (importBtn && syncArea) {
      importBtn.onclick = () => {
        const raw = syncArea.value.trim();
        if (!raw.startsWith("LXSYNC1:")) {
          if (syncFb) syncFb.textContent = "✕ 格式有误：请粘贴以 LXSYNC1: 开头的完整进度同步码。";
          return;
        }
        try {
          const jsonStr = decodeURIComponent(escape(atob(raw.slice(8))));
          const data = JSON.parse(jsonStr);
          if (data.t === "light" || data.t === "dark") {
            state.theme = data.t;
            document.documentElement.setAttribute("data-theme", state.theme);
          }
          if (Array.isArray(data.w)) {
            data.w.forEach((id) => { state.wrongBook[id] = true; });
          }
          if (Array.isArray(data.s)) {
            data.s.forEach((id) => { state.starred[id] = true; });
          }
          if (data.r && typeof data.r === "object") {
            Object.assign(state.records, data.r);
          }
          saveState();
          render();
          if (syncFb) syncFb.textContent = "✓ 刷题进度、错题本与收藏已成功同步到本机！";
          showToast("✓ 刷题进度同步成功");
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
    if (banner && isIosDevice && !isStandalone && !sessionStorage.getItem("ios_banner_closed")) {
      banner.style.display = "flex";
      const guideBtn = document.getElementById("btn-banner-guide");
      const dismissBtn = document.getElementById("btn-banner-dismiss");
      if (guideBtn) guideBtn.onclick = () => openModal("connect");
      if (dismissBtn) {
        dismissBtn.onclick = () => {
          banner.style.display = "none";
          sessionStorage.setItem("ios_banner_closed", "1");
        };
      }
    }
  }

  /** 绑定顶栏与侧栏固定按钮及全局快捷键 */
  function bindGlobalEvents() {
    // 主题切换
    document.getElementById("btn-toggle-theme").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      saveState();
      renderHeader(computeDeckStats());
    };

    // 模式切换
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.onclick = () => {
        const targetMode = btn.getAttribute("data-mode");
        if (targetMode === state.mode && targetMode !== "exam") return;
        state.mode = targetMode;

        if (targetMode === "exam") {
          // 开启全真模拟考：重置当前作答状态，全卷 63 题与选项全部重新随机洗牌
          state.examSubmitted = false;
          BANK.forEach((q) => {
            delete state.records[q.id];
          });
          reshuffleAllOptions();
          buildDeck("all", true);
          startExamTimer();
        } else {
          stopExamTimer();
          state.examSubmitted = false;
        }
        render();
      };
    });

    // 范围筛选
    document.querySelectorAll("[data-scope]").forEach((btn) => {
      btn.onclick = () => {
        const sc = btn.getAttribute("data-scope");
        if (state.mode === "exam" && !state.examSubmitted) {
          stopExamTimer();
          state.mode = "practice";
        }
        buildDeck(sc, true);
        render();
        btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      };
    });

    // 移动端底部拇指栏上/下一题与上拉抽屉
    const mPrev = document.getElementById("m-btn-prev");
    const mNext = document.getElementById("m-btn-next");
    const mSheet = document.getElementById("m-btn-sheet");
    const closeSheetBtn = document.getElementById("btn-close-sheet");
    const sheetBackdrop = document.getElementById("sheet-backdrop");

    if (mPrev) {
      mPrev.onclick = () => {
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    }
    if (mNext) {
      mNext.onclick = () => {
        if (state.currentIndex < state.deckIds.length - 1) {
          state.currentIndex += 1;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    }
    if (mSheet) mSheet.onclick = () => setSheetOpen(!state.sheetOpen);
    if (closeSheetBtn) closeSheetBtn.onclick = () => setSheetOpen(false);
    if (sheetBackdrop) sheetBackdrop.onclick = () => setSheetOpen(false);

    // 移动端软键盘弹起时自动收起固定底栏防遮挡
    document.addEventListener("focusin", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if ((tag === "INPUT" || tag === "TEXTAREA") && !e.target.closest(".modal-card")) {
        document.body.classList.add("ios-kb-active");
      }
    });
    document.addEventListener("focusout", () => {
      setTimeout(() => {
        const active = document.activeElement;
        const tag = (active && active.tagName) || "";
        if ((tag !== "INPUT" && tag !== "TEXTAREA") || active.closest(".modal-card")) {
          document.body.classList.remove("ios-kb-active");
        }
      }, 120);
    });

    // 移动端题卡左右滑动手势切题（严格排除输入框、符号条与纵向滚动误触）
    const cardSlot = document.getElementById("question-card-slot");
    if (cardSlot) {
      let touchX = 0;
      let touchY = 0;
      let validSwipe = false;
      cardSlot.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) { validSwipe = false; return; }
        const t = e.target;
        if (t && t.closest("input, textarea, pre, code, .ios-symbol-bar, .sample-btns")) {
          validSwipe = false;
          return;
        }
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
        validSwipe = true;
      }, { passive: true });

      cardSlot.addEventListener("touchend", (e) => {
        if (!validSwipe || !e.changedTouches.length || !state.deckIds.length) return;
        const dx = e.changedTouches[0].clientX - touchX;
        const dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) >= 62 && Math.abs(dx) > Math.abs(dy) * 1.75) {
          if (dx < 0 && state.currentIndex < state.deckIds.length - 1) {
            state.currentIndex += 1;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else if (dx > 0 && state.currentIndex > 0) {
            state.currentIndex -= 1;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      }, { passive: true });
    }

    initIosCenterModal();

    // 右侧快捷操作按钮
    document.getElementById("qa-random20").onclick = () => {
      if (state.mode === "exam") {
        stopExamTimer();
        state.mode = "practice";
      }
      buildDeck("random20", true);
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-wrong").onclick = () => {
      if (state.mode === "exam") {
        stopExamTimer();
        state.mode = "practice";
      }
      buildDeck("wrong", true);
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-short").onclick = () => {
      if (state.mode === "exam") {
        stopExamTimer();
        state.mode = "practice";
      }
      buildDeck("short", true);
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-reshuffle").onclick = () => {
      state.deckIds = window.ReviewGrader.shuffleArray(state.deckIds);
      reshuffleAllOptions();
      state.currentIndex = 0;
      setSheetOpen(false);
      render();
    };

    document.getElementById("qa-reset-records").onclick = () => {
      state.records = {};
      if (state.mode === "exam") {
        state.examSubmitted = false;
        startExamTimer();
      }
      reshuffleAllOptions();
      state.deckIds = window.ReviewGrader.shuffleArray(state.deckIds);
      state.currentIndex = 0;
      saveState();
      setSheetOpen(false);
      render();
    };

    // 键盘快捷作答（焦点不在输入框时生效）
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (!state.deckIds.length) return;

      if (e.key === "ArrowLeft" && state.currentIndex > 0) {
        state.currentIndex -= 1;
        render();
      } else if (e.key === "ArrowRight" && state.currentIndex < state.deckIds.length - 1) {
        state.currentIndex += 1;
        render();
      } else if (/^[1-4a-dA-D]$/.test(e.key)) {
        const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = idxMap[e.key.toLowerCase()];
        const optBtns = document.querySelectorAll("[data-opt-id]");
        if (optBtns[idx]) optBtns[idx].click();
      } else if (e.key === "Enter") {
        const submitBtn = document.getElementById("btn-submit-current");
        if (submitBtn) {
          const q = BANK_MAP.get(state.deckIds[state.currentIndex]);
          const rec = getRecord(q);
          if (!rec.submitted) {
            submitBtn.click();
            return;
          }
        }
        if (state.currentIndex < state.deckIds.length - 1) {
          state.currentIndex += 1;
          render();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 800))
        ]);
      } catch (_) {}
    }
    loadState();
    bindGlobalEvents();
    render();
  });
})();
