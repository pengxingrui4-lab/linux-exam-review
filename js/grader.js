/**
 * 双科考点通关台 - 随机抽题/选项洗牌与主观题（简答/计算/论述）三层混合贴合度评分引擎
 */
(function () {
  "use strict";

  const STOP_CHARS = new Set(
    "的了是在有和与及或等中可以能够使用通过进行一个一种用于我们什么如何哪些以及或者如果当后前下上里内将把被对为着过也还都就而并但即其该此这那请简述写出列出解释说明主要常见至少相关系统综合论述比较要求过程方法".split("")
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

  /** 为题目生成随机放置后的选项序列（判断题与显式锁定题保持原序，含“以上/其它”兜底项自动锚定末尾） */
  function generateOptionOrder(question) {
    if (!question.options || !question.options.length) return [];
    const ids = question.options.map((o) => o.id);
    if (question.type === "judge" || question.noShuffle) {
      return ids;
    }
    const tailAnchorRe = /^(以上(均|都)|其它(说法|三项)|其他说法)/;
    const headIds = [];
    const tailIds = [];
    question.options.forEach((o) => {
      if (tailAnchorRe.test(String(o.text || "").trim())) {
        tailIds.push(o.id);
      } else {
        headIds.push(o.id);
      }
    });
    return shuffleArray(headIds).concat(tailIds);
  }

  /** 还原 iOS 虚拟键盘/中文输入法自动转换的智能标点，并兼容常见数学/密码符号写法 */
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
      .replace(/\uff08/g, "(")
      .replace(/\uff09/g, ")")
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
    const ans = (question.answer || []).slice().sort();
    if (sel.length === 0) {
      return { score: 0, maxScore: question.score, status: "wrong", isFull: false };
    }
    const exact = sel.length === ans.length && sel.every((v, idx) => v === ans[idx]);
    if (exact) {
      return { score: question.score, maxScore: question.score, status: "correct", isFull: true };
    }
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
      similarityPct: Math.round(ratio * 100),
      status,
      isFull: hitCount === blanks.length,
      blankDetails: detail
    };
  }

  /** 统一数学符号别名以便在计算题/密码学公式比对中兼容手打等价写法 */
  function canonicalizeMathAliases(str) {
    const subMap = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "ᵢ": "i", "ₖ": "k", "₋": "-", "₊": "+" };
    return String(str || "")
      .replace(/phi\s*\(/gi, "φ(")
      .replace(/Φ/g, "φ")
      .replace(/\bxor\b/gi, "⊕")
      .replace(/异或/g, "⊕")
      .replace(/≡/g, "=")
      .replace(/⁻¹/g, "^-1")
      .replace(/\^\{-1\}/g, "^-1")
      .replace(/[₀₁₂₃₄₅₆₇₈₉ᵢₖ₋₊]/g, (m) => subMap[m] || m);
  }

  /** 提取中英文/数学公式混合文本的特征二元组（Bigram）与数字/命令词元 */
  function extractFeatures(text) {
    const clean = canonicalizeMathAliases(normalizeIosInput(text))
      .toLowerCase()
      .replace(/[`"'“”‘’()（）[\]【】{}<>《》，,。！？!?:：；;、\n\r\t]+/g, " ")
      .trim();
    if (!clean) return [];

    const features = [];
    // 1. 提取英文/数字/IP/命令/数学表达式 token（含单数字与符号如 23, 80, d=27, φ, ⊕）
    const asciiTokens = clean.match(/[a-z0-9_./=^⊕φ+-]{1,}/g) || [];
    asciiTokens.forEach((t) => {
      if (t.length >= 2 || /\d|[⊕φ]/.test(t)) {
        features.push("T:" + t);
      }
    });

    // 2. 提取去虚词后的中文字符 Bigram 及核心单字
    const cjkOnly = clean
      .replace(/[a-z0-9_./=^⊕φ+-\s]+/g, "")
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

    const uniqueRatio = uSet.size / Math.max(1, uFeats.length);
    const diversity = Math.min(1, uniqueRatio / 0.52);

    let overlap = 0;
    sSet.forEach((f) => {
      if (uSet.has(f)) overlap += 1;
    });

    const recall = overlap / sSet.size;
    const dice = (2 * overlap) / (uSet.size + sSet.size);
    const rawCloseness = (recall * 0.65 + dice * 0.35) * Math.max(0.4, diversity);
    return Math.min(1, rawCloseness / 0.66);
  }

  /**
   * 主观题（简答 / 计算分析 / 综合论述）三层混合智能贴合度评分引擎
   * - Layer 1 (64%): 核心采分点（Keypoints）语义/数值正则簇匹配
   * - Layer 2 (16%): 关键技术术语、命令与计算结果精确命中奖励（Tech Tokens）
   * - Layer 3 (20%): 标准答案去虚词 Bigram + 公式 Token 文本贴合度
   */
  function gradeShortAnswer(question, userText) {
    const raw = normalizeIosInput(userText).trim();
    const aliasText = canonicalizeMathAliases(raw);
    if (!raw || raw.length < 1) {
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

    // Layer 1: 采分点逐项判定（同时支持 RegExp 与字符串模式，兼容原始归一化与别名展开文本）
    const kpResults = (question.keypoints || []).map((kp) => {
      const matched = (kp.patterns || []).some((pat) => {
        const re = typeof pat === "string" ? new RegExp(pat, "i") : pat;
        return re.test(raw) || re.test(aliasText);
      });
      return { label: kp.label, matched, weight: kp.weight };
    });

    let kpRatio = 0;
    kpResults.forEach((r) => {
      if (r.matched) kpRatio += r.weight;
    });
    kpRatio = Math.min(1, kpRatio);

    // Layer 2: 技术命令、公式结果与关键术语命中率
    const tokens = question.techTokens || [];
    const lowerRaw = raw.toLowerCase();
    const lowerAlias = aliasText.toLowerCase();
    const matchedTokens = tokens.filter((tk) => {
      const ltk = String(tk).toLowerCase();
      const atk = canonicalizeMathAliases(ltk);
      return lowerRaw.includes(ltk) || lowerAlias.includes(atk);
    });
    const targetTokenGoal = Math.max(1, Math.min(5, Math.ceil(tokens.length * 0.62)));
    const tokenRatio = tokens.length > 0 ? Math.min(1, matchedTokens.length / targetTokenGoal) : kpRatio;

    // Layer 3: 文本特征贴合度
    const textCloseness = computeTextCloseness(raw, question.standardAnswer);

    let combinedRatio = 0;
    if (kpRatio === 0 && matchedTokens.length === 0) {
      combinedRatio = textCloseness > 0.35 ? textCloseness * 0.25 : 0;
    } else {
      // 按考场踩点阅卷规律：核心采分点占 82% 主体分（高度总结极简提纲命中采分点即可稳拿 80%~92% 分），展开详尽度冲刺 100% 满分
      combinedRatio = kpRatio * 0.82 + tokenRatio * 0.06 + textCloseness * 0.12;
      if (kpRatio >= 0.99 && textCloseness >= 0.35 && tokenRatio >= 0.65) {
        combinedRatio = 1.0;
      }
      if (question.minChars && raw.length < question.minChars) {
        const lenFactor = Math.max(0.35, raw.length / question.minChars);
        combinedRatio = Math.min(combinedRatio, 0.4 + 0.55 * lenFactor);
      }
    }

    combinedRatio = Math.max(0, Math.min(1, combinedRatio));
    const score = round1(question.score * combinedRatio);
    const similarityPct = question.score > 0 ? Math.round((score / question.score) * 100) : 0;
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

  /** 将含有三反引号代码块 ```...```、单反引号 `code` 与 **重点加粗** 的字符串安全转义为富文本 HTML */
  function formatRichText(str) {
    const escaped = String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const renderInline = (segment) => {
      const codes = [];
      const tokenized = segment.replace(/`([^`\n]+)`/g, (_m, inner) => {
        const idx = codes.length;
        codes.push(`<code class="inline-code">${inner}</code>`);
        return `\x01CODE_${idx}\x02`;
      });
      return tokenized
        .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\x01CODE_(\d+)\x02/g, (_m, idx) => codes[Number(idx)])
        .replace(/\n/g, "<br>");
    };

    if (!escaped.includes("```")) {
      return renderInline(escaped);
    }

    return escaped
      .split(/(```[\s\S]*?```)/g)
      .map((chunk) => {
        if (chunk.startsWith("```") && chunk.endsWith("```") && chunk.length >= 6) {
          const inner = chunk.slice(3, -3).replace(/^[a-zA-Z0-9_-]*\n/, "").replace(/^\n+|\n+$/g, "");
          return `<pre class="code-block"><code>${inner}</code></pre>`;
        }
        return renderInline(chunk);
      })
      .join("")
      .replace(/<br>\s*(<pre class="code-block">)/g, "$1")
      .replace(/(<\/pre>)\s*<br>/g, "$1");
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
