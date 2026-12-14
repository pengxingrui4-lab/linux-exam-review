/**
 * Linux 核心考点通关台 - 随机抽题/选项洗牌与简答题三层混合贴合度评分引擎
 */
(function () {
  "use strict";

  const STOP_CHARS = new Set(
    "的了是在有和与及或等中可以能够使用通过进行一个一种用于我们什么如何哪些以及或者如果当后前下上里内将把被对为着过也还都就而并但即其该此这那请简述写出列出解释说明主要常见至少相关命令系统文件".split("")
  );

  /** 定点保留 1 位小数，消除 JS 浮点误差 */
  function round1(num) {
    return Math.round((Number(num) + Number.EPSILON) * 10) / 10;
  }

  /** Fisher-Yates 无偏随机洗牌（返回新数组） */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /** 为题目生成随机放置后的选项序列（判断题保持“对/错”直观顺序，单选/多选每次真随机洗牌） */
  function generateOptionOrder(question) {
    if (!question.options || !question.options.length) return [];
    const ids = question.options.map((o) => o.id);
    if (question.type === "judge") {
      return ids;
    }
    return shuffleArray(ids);
  }

  /** 还原 iOS 虚拟键盘/中文输入法自动转换的智能标点（保留严格英文大小写） */
  function normalizeIosInput(str) {
    return String(str || "")
      .replace(/——|\u2014/g, "--")
      .replace(/[\u2013\u2212\uff0d]/g, "-")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\uff0f/g, "/")
      .replace(/\uff5c/g, "|")
      .replace(/\uff5e/g, "~")
      .replace(/\uff1e/g, ">")
      .replace(/\uff1c/g, "<")
      .replace(/\uff04/g, "$")
      .replace(/\uff0a/g, "*")
      .replace(/[\u00a0\u3000]/g, " ");
  }

  /** 规范化填空输入 */
  function normalizeBlankInput(str) {
    return normalizeIosInput(str)
      .trim()
      .replace(/^["'`]+|["'`]+$/g, "")
      .replace(/\s+/g, " ");
  }

  /** 客观题（单选 / 多选 / 判断）判分 */
  function gradeChoiceQuestion(question, selectedIds) {
    const sel = Array.isArray(selectedIds) ? selectedIds.slice().sort() : [];
    const ans = question.answer.slice().sort();
    if (sel.length === 0) {
      return { score: 0, maxScore: question.score, status: "wrong", isFull: false };
    }
    const exact = sel.length === ans.length && sel.every((v, idx) => v === ans[idx]);
    if (exact) {
      return { score: question.score, maxScore: question.score, status: "correct", isFull: true };
    }
    // 标准考试多选题错选、漏选均不得分（0 分），标记为 wrong
    return { score: 0, maxScore: question.score, status: "wrong", isFull: false };
  }

  /** 填空题判分（支持多空按比例计分、多等价答案自动兼容） */
  function gradeBlankQuestion(question, userInputs) {
    const blanks = question.blanks || [];
    const inputs = Array.isArray(userInputs) ? userInputs : [];
    let hitCount = 0;
    const detail = blanks.map((b, idx) => {
      const raw = inputs[idx] || "";
      const norm = normalizeBlankInput(raw);
      const matched = b.accepted.some((acc) => {
        const normAcc = normalizeBlankInput(acc);
        return b.caseInsensitive
          ? norm.toLowerCase() === normAcc.toLowerCase()
          : norm === normAcc;
      });
      if (matched) hitCount += 1;
      return {
        label: b.label,
        userValue: raw,
        standard: b.standard,
        accepted: b.accepted,
        matched
      };
    });

    const ratio = blanks.length > 0 ? hitCount / blanks.length : 0;
    const score = round1(question.score * ratio);
    const status = hitCount === blanks.length ? "correct" : hitCount > 0 ? "partial" : "wrong";
    return {
      score,
      maxScore: question.score,
      status,
      isFull: hitCount === blanks.length,
      blankDetails: detail
    };
  }

  /** 提取中英文混合文本的特征二元组（Bigram）与英文/路径词元，用于计算与标准答案的贴合度 */
  function extractFeatures(text) {
    const clean = String(text || "")
      .toLowerCase()
      .replace(/[`"'“”‘’()（）[\]【】{}<>《》，,。！？!?:：；;、\n\r\t]+/g, " ")
      .trim();
    if (!clean) return [];

    const features = [];
    // 1. 提取英文/数字/路径/参数 token
    const asciiTokens = clean.match(/[a-z0-9_./=-]{2,}/g) || [];
    asciiTokens.forEach((t) => features.push("T:" + t));

    // 2. 提取去虚词后的中文字符 Bigram 及核心单字
    const cjkOnly = clean
      .replace(/[a-z0-9_./=-\s]+/g, "")
      .split("")
      .filter((ch) => !STOP_CHARS.has(ch));

    if (cjkOnly.length === 1) {
      features.push("C:" + cjkOnly[0]);
    } else {
      for (let i = 0; i < cjkOnly.length - 1; i++) {
        features.push("B:" + cjkOnly[i] + cjkOnly[i + 1]);
      }
    }
    return features;
  }

  /** 计算用户文本相对于标准答案的特征贴合度（兼顾核心表达召回率 Recall 与 Dice 紧密度） */
  function computeTextCloseness(userText, standardText) {
    const uFeats = extractFeatures(userText);
    const sFeats = extractFeatures(standardText);
    if (uFeats.length === 0 || sFeats.length === 0) return 0;

    const uSet = new Set(uFeats);
    const sSet = new Set(sFeats);

    // 防重复灌水检查：基于去重特征占总特征数的比例（避免长英文命令词被字符长度误伤）
    const uniqueRatio = uSet.size / Math.max(1, uFeats.length);
    const diversity = Math.min(1, uniqueRatio / 0.55);

    let overlap = 0;
    sSet.forEach((f) => {
      if (uSet.has(f)) overlap += 1;
    });

    const recall = overlap / sSet.size;
    const dice = (2 * overlap) / (uSet.size + sSet.size);
    // 召回率占 65%，Dice 相似度占 35%，兼顾详尽作答与精准凝练
    const rawCloseness = (recall * 0.65 + dice * 0.35) * Math.max(0.4, diversity);
    return Math.min(1, rawCloseness / 0.68); // 达到 68%+ 实词二元组覆盖即视为语言层面高度贴合
  }

  /** 针对“至少写出 K 个命令”类列举简答题（57/61/63）的等价命令池去重补偿 */
  function evaluateCommandPoolBonus(questionId, text) {
    if (questionId === 57) {
      // 至少 2 个查看当前登录用户信息命令
      const pool = [
        /\bwho\b(?!\s*am)/i,
        /(?:^|[\s,，、；;`1-9.])w(?:$|[\s,，、；;：:`])/im,
        /\busers\b/i,
        /\bwhoami\b|who\s+am\s+i/i,
        /\blast\b/i,
        /\bfinger\b/i,
        /\bid\b/i
      ];
      return { count: pool.filter((re) => re.test(text)).length, targetSlots: [0, 1] };
    }
    if (questionId === 61) {
      // 至少 3 个文件查看命令
      const pool = [
        /\bcat\b/i,
        /\btac\b/i,
        /\bnl\b/i,
        /\bmore\b/i,
        /\bless\b/i,
        /\bhead\b/i,
        /\btail\b/i,
        /\bod\b/i
      ];
      return { count: pool.filter((re) => re.test(text)).length, targetSlots: [0, 1, 2] };
    }
    if (questionId === 63) {
      // 至少 3 种压缩与解压缩命令族
      const pool = [
        /\btar\b/i,
        /\bgzip\b|\bgunzip\b/i,
        /\bzip\b|\bunzip\b/i,
        /\bbzip2\b|\bbunzip2\b/i,
        /\bxz\b|\bunxz\b/i,
        /\b7z\b/i
      ];
      return { count: pool.filter((re) => re.test(text)).length, targetSlots: [0, 1, 2] };
    }
    return null;
  }

  /**
   * 简答题三层混合智能贴合度评分引擎
   * - Layer 1 (62%): 核心采分点（Keypoints）语义正则簇匹配 + 列举题等价命令池补偿
   * - Layer 2 (16%): 关键技术术语与命令精确命中奖励（Tech Tokens）
   * - Layer 3 (22%): 标准答案去虚词 Bigram + Token 文本贴合度（越贴合标准答案表述，分数越高）
   */
  function gradeShortAnswer(question, userText) {
    const raw = normalizeIosInput(userText).trim();
    if (!raw || raw.length < 2) {
      return {
        score: 0,
        maxScore: question.score,
        similarityPct: 0,
        status: "wrong",
        isFull: false,
        keypointResults: (question.keypoints || []).map((kp) => ({
          label: kp.label,
          matched: false,
          weight: kp.weight
        })),
        matchedTokens: []
      };
    }

    // Layer 1: 采分点逐项判定
    const kpResults = (question.keypoints || []).map((kp) => {
      const matched = kp.patterns.some((re) => re.test(raw));
      return { label: kp.label, matched, weight: kp.weight };
    });

    // 等价列举命令池去重补偿（防止写满 3 个合法命令但落在同一类别而误扣分）
    const poolCheck = evaluateCommandPoolBonus(question.id, raw);
    if (poolCheck && poolCheck.count > 0) {
      let granted = 0;
      // 先统计已命中的目标槽位
      poolCheck.targetSlots.forEach((slotIdx) => {
        if (kpResults[slotIdx] && kpResults[slotIdx].matched) granted += 1;
      });
      // 若去重有效命令数多于已亮起的槽位数，补亮剩余命令槽位
      for (const slotIdx of poolCheck.targetSlots) {
        if (granted >= poolCheck.count) break;
        if (kpResults[slotIdx] && !kpResults[slotIdx].matched) {
          kpResults[slotIdx].matched = true;
          granted += 1;
        }
      }
    }

    let kpRatio = 0;
    kpResults.forEach((r) => {
      if (r.matched) kpRatio += r.weight;
    });
    kpRatio = Math.min(1, kpRatio);

    // Layer 2: 技术命令与关键术语命中率
    const tokens = question.techTokens || [];
    const lowerRaw = raw.toLowerCase();
    const matchedTokens = tokens.filter((tk) => lowerRaw.includes(tk.toLowerCase()));
    const targetTokenGoal = Math.max(1, Math.min(5, Math.ceil(tokens.length * 0.65)));
    const tokenRatio = Math.min(1, matchedTokens.length / targetTokenGoal);

    // Layer 3: 文本特征贴合度
    const textCloseness = computeTextCloseness(raw, question.standardAnswer);

    // 防无关灌水硬闸门：若核心采分点与技术术语均为 0，仅当文本高度相似才给微弱分，否则判 0 分
    let combinedRatio = 0;
    if (kpRatio === 0 && matchedTokens.length === 0) {
      combinedRatio = textCloseness > 0.35 ? textCloseness * 0.25 : 0;
    } else {
      combinedRatio = kpRatio * 0.62 + tokenRatio * 0.16 + textCloseness * 0.22;
      // 若所有采分点 100% 命中且关键技术术语与语句贴合度达标，平滑给予满分（兼容“至少写出K个”列举题）
      if (kpRatio >= 0.99 && combinedRatio >= 0.78) {
        combinedRatio = Math.min(1, 0.92 + ((combinedRatio - 0.78) / 0.22) * 0.08);
        if (textCloseness >= 0.34 && tokenRatio >= 0.70) {
          combinedRatio = 1.0;
        }
      }
    }

    combinedRatio = Math.max(0, Math.min(1, combinedRatio));
    const score = round1(question.score * combinedRatio);
    const similarityPct = Math.round((score / question.score) * 100);
    const isFull = score >= question.score;
    const status = isFull ? "correct" : score > 0 ? "partial" : "wrong";

    return {
      score,
      maxScore: question.score,
      similarityPct,
      status,
      isFull,
      keypointResults: kpResults,
      matchedTokens
    };
  }

  /** 将含有反引号 `code` 的字符串安全转义并渲染为带高亮 <code> 的 HTML */
  function formatRichText(str) {
    const escaped = String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    return escaped
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n/g, "<br>");
  }

  window.ReviewGrader = {
    round1,
    shuffleArray,
    generateOptionOrder,
    normalizeIosInput,
    gradeChoiceQuestion,
    gradeBlankQuestion,
    gradeShortAnswer,
    formatRichText
  };
})();
