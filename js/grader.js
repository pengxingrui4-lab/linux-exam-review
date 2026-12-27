/**
 * 四级与三级通关台 - 智能双模判分引擎
 * 1. 英语四级 · 60天实战开口：支持英文缩写还原、口语同义词块簇匹配、拼写盲打容错与汉译英/写作踩点评分
 * 2. 计算机三级 · 网络技术：支持 IPv4/IPv6 地址、VLSM/CIDR 掩码、Cisco CatOS/IOS 终端命令与综合填空精确判分
 */
(function () {
  "use strict";

  const STOP_CHARS = new Set(
    "的了是在有和与及或等中可以能够使用通过进行一个一种用于我们什么如何哪些以及或者如果当后前下上里内将把被对为着过也还都就而并但即其该此这那请简述写出列出解释说明主要常见至少相关系统综合论述比较要求过程方法".split("")
  );

  const EN_STOP_WORDS = new Set([
    "a", "an", "the", "is", "am", "are", "was", "were", "be", "been", "being",
    "to", "of", "in", "on", "at", "for", "with", "by", "as", "it", "this", "that"
  ]);

  function round1(num) {
    return Math.round((Number(num) + Number.EPSILON) * 10) / 10;
  }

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

  function generateOptionOrder(question) {
    if (!question.options || !question.options.length) return [];
    const ids = question.options.map((o) => o.id);
    if (question.type === "judge" || question.noShuffle) {
      return ids;
    }
    const tailAnchorRe = /^(以上(均|都)|其它(说法|三项)|其他说法|All of the above|None of the above)/i;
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
      .replace(/\uff1a/g, ":")
      .replace(/\uff0c/g, ",")
      .replace(/\uff0e|\u3002/g, ".")
      .replace(/[\u00a0\u3000]/g, " ");
  }

  function expandEnglishContractions(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/\bi'm\b/g, "i am")
      .replace(/\byou're\b/g, "you are")
      .replace(/\bwe're\b/g, "we are")
      .replace(/\bthey're\b/g, "they are")
      .replace(/\bit's\b/g, "it is")
      .replace(/\bthat's\b/g, "that is")
      .replace(/\bthere's\b/g, "there is")
      .replace(/\bcan't\b/g, "cannot")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bdon't\b/g, "do not")
      .replace(/\bdoesn't\b/g, "does not")
      .replace(/\bdidn't\b/g, "did not")
      .replace(/\bisn't\b/g, "is not")
      .replace(/\baren't\b/g, "are not")
      .replace(/\bwouldn't\b/g, "would not")
      .replace(/\bcouldn't\b/g, "could not")
      .replace(/\bshouldn't\b/g, "should not")
      .replace(/\bi've\b/g, "i have")
      .replace(/\bi'd\b/g, "i would")
      .replace(/\bi'll\b/g, "i will")
      .replace(/\blet's\b/g, "let us");
  }

  function normalizeBlankInput(str) {
    return normalizeIosInput(str)
      .trim()
      .replace(/^["'`]+|["'`]+$/g, "")
      .replace(/\s+/g, " ");
  }

  function escapeRegExp(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function gradeChoiceQuestion(question, selectedIds) {
    const sel = Array.isArray(selectedIds) ? selectedIds.slice().sort() : [];
    const ans = (question.answer || []).slice().sort();
    if (sel.length === 0) {
      return { score: 0, maxScore: question.score || 1, status: "wrong", isFull: false };
    }
    const exact = sel.length === ans.length && sel.every((v, idx) => v === ans[idx]);
    if (exact) {
      return { score: question.score || 1, maxScore: question.score || 1, status: "correct", isFull: true };
    }
    return { score: 0, maxScore: question.score || 1, status: "wrong", isFull: false };
  }

  /** 词块闪卡盲打拼写校验（自动剥离 sb./sth./... 占位符进行宽容精准比对） */
  function gradeSpellingAttempt(term, userInput) {
    const cleanTarget = expandEnglishContractions(normalizeIosInput(term))
      .replace(/\b(sb\.?|sth\.?|one's|someone|something)\b/gi, "")
      .replace(/[.…,!?()[\]/]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const cleanUser = expandEnglishContractions(normalizeIosInput(userInput))
      .replace(/\b(sb\.?|sth\.?|one's|someone|something)\b/gi, "")
      .replace(/[.…,!?()[\]/]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleanUser) return { ok: false, cleanTarget };
    if (cleanUser === cleanTarget) return { ok: true, cleanTarget };
    // Also accept raw exact match without stripping sb/sth
    const rawT = normalizeBlankInput(term).toLowerCase().replace(/[.…!?]+$/g, "");
    const rawU = normalizeBlankInput(userInput).toLowerCase().replace(/[.…!?]+$/g, "");
    return { ok: rawU === rawT, cleanTarget };
  }

  /** 60关实战开口造句智能诊断（兼容词块点选拼句与自由英文盲打） */
  function gradeSentenceChallenge(challenge, userSentence) {
    const raw = normalizeIosInput(userSentence).trim();
    if (!raw) {
      return {
        score: 0,
        maxScore: 100,
        pct: 0,
        isPass: false,
        isFull: false,
        kpResults: (challenge.keypoints || []).map((k) => ({ label: k.label, matched: false }))
      };
    }

    const normUser = expandEnglishContractions(raw)
      .replace(/[.,!?;:"()]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const normSpoken = expandEnglishContractions(normalizeIosInput(challenge.spokenEn || ""))
      .replace(/[.,!?;:"()]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const normFormal = expandEnglishContractions(normalizeIosInput(challenge.formalEn || ""))
      .replace(/[.,!?;:"()]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (normUser === normSpoken || normUser === normFormal) {
      return {
        score: 100,
        maxScore: 100,
        pct: 100,
        isPass: true,
        isFull: true,
        kpResults: (challenge.keypoints || []).map((k) => ({ label: k.label, matched: true }))
      };
    }

    const kps = challenge.keypoints || [];
    let hitCount = 0;
    const kpResults = kps.map((kp) => {
      const toks = kp.tokens || [];
      const matched = toks.some((tk) => {
        const ntk = expandEnglishContractions(normalizeIosInput(tk))
          .replace(/[.,!?;:"()]+/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        return ntk && normUser.includes(ntk);
      });
      if (matched) hitCount += 1;
      return { label: kp.label, matched };
    });

    const kpRatio = kps.length > 0 ? hitCount / kps.length : 0;
    const closeness = Math.max(
      computeTextCloseness(normUser, normSpoken),
      computeTextCloseness(normUser, normFormal)
    );
    const pct = Math.min(100, Math.round((kpRatio * 0.76 + closeness * 0.24) * 100));
    const finalPct = hitCount === kps.length && closeness >= 0.55 ? Math.max(92, pct) : pct;

    return {
      score: finalPct,
      maxScore: 100,
      pct: finalPct,
      isPass: finalPct >= 70,
      isFull: finalPct >= 90,
      kpResults
    };
  }

  /** 三级网络上机综合填空 / CLI 命令挖空靶场判分 */
  function gradeLabBlanks(labItem, slotValuesObj) {
    const blanks = labItem.blanks || [];
    const vals = slotValuesObj || {};
    let hits = 0;
    const details = blanks.map((b) => {
      const raw = String(vals[b.slot] || "").trim();
      const norm = normalizeBlankInput(raw).toLowerCase();
      const candidates = [b.answer].concat(Array.isArray(b.aliases) ? b.aliases : []).filter(Boolean);
      const matched = norm.length > 0 && candidates.some((c) => normalizeBlankInput(c).toLowerCase() === norm);
      if (matched) hits += 1;
      return {
        slot: b.slot,
        cue: b.cue,
        userValue: raw,
        answer: b.answer,
        matched
      };
    });
    const total = Math.max(1, blanks.length);
    const pct = Math.round((hits / total) * 100);
    return {
      hits,
      total,
      pct,
      isFull: hits === blanks.length,
      details
    };
  }

  function extractFeatures(text) {
    const clean = expandEnglishContractions(normalizeIosInput(text))
      .replace(/[`"'“”‘’()（）[\]【】{}<>《》，,。！？!?:：；;、\n\r\t]+/g, " ")
      .trim();
    if (!clean) return [];

    const features = [];
    const asciiTokens = clean.match(/[a-z0-9_./=-]{1,}/g) || [];
    asciiTokens.forEach((t) => {
      if ((t.length >= 2 && !EN_STOP_WORDS.has(t)) || /\d/.test(t)) {
        features.push("T:" + t);
      }
    });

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

  function computeTextCloseness(userText, standardText) {
    const uFeats = extractFeatures(userText);
    const sFeats = extractFeatures(standardText);
    if (uFeats.length === 0 || sFeats.length === 0) return 0;

    const uSet = new Set(uFeats);
    const sSet = new Set(sFeats);
    const uniqueRatio = uSet.size / Math.max(1, uFeats.length);
    const diversity = Math.min(1, uniqueRatio / 0.5);

    let overlap = 0;
    sSet.forEach((f) => {
      if (uSet.has(f)) overlap += 1;
    });

    const recall = overlap / sSet.size;
    const dice = (2 * overlap) / (uSet.size + sSet.size);
    const rawCloseness = (recall * 0.65 + dice * 0.35) * Math.max(0.4, diversity);
    return Math.min(1, rawCloseness / 0.64);
  }

  function gradeShortAnswer(question, userText) {
    const maxSc = Number(question.score || 10);
    const raw = normalizeIosInput(userText).trim();
    if (!raw) {
      return {
        score: 0,
        maxScore: maxSc,
        similarityPct: 0,
        status: "wrong",
        isFull: false,
        keypointResults: (question.keypoints || []).map((kp) => ({
          label: kp.label,
          matched: false,
          weight: kp.weight || (1 / Math.max(1, (question.keypoints || []).length))
        })),
        matchedTokens: []
      };
    }

    const normLower = expandEnglishContractions(raw).replace(/\s+/g, " ");
    const kps = question.keypoints || [];
    const defaultWeight = 1 / Math.max(1, kps.length);

    const kpResults = kps.map((kp) => {
      const w = kp.weight || defaultWeight;
      let matched = false;
      if (Array.isArray(kp.patterns) && kp.patterns.length) {
        matched = kp.patterns.some((pat) => {
          const re = typeof pat === "string" ? new RegExp(pat, "i") : pat;
          return re.test(raw) || re.test(normLower);
        });
      }
      if (!matched && Array.isArray(kp.tokens) && kp.tokens.length) {
        matched = kp.tokens.some((tk) => {
          const ntk = expandEnglishContractions(normalizeIosInput(tk)).replace(/\s+/g, " ").trim();
          if (!ntk) return false;
          return normLower.includes(ntk) || new RegExp(escapeRegExp(ntk), "i").test(raw);
        });
      }
      return { label: kp.label, matched, weight: w };
    });

    let kpRatio = 0;
    kpResults.forEach((r) => {
      if (r.matched) kpRatio += r.weight;
    });
    kpRatio = Math.min(1, kpRatio);

    const stdRef = question.fullScoreMini || question.standardAnswer || question.answerText || "";
    const textCloseness = computeTextCloseness(raw, stdRef);

    let combinedRatio = 0;
    if (kpRatio === 0) {
      combinedRatio = textCloseness > 0.35 ? textCloseness * 0.3 : 0;
    } else {
      combinedRatio = kpRatio * 0.84 + textCloseness * 0.16;
      if (kpRatio >= 0.98 && textCloseness >= 0.35) {
        combinedRatio = 1.0;
      }
      if (question.minChars && raw.length < question.minChars) {
        const lenFactor = Math.max(0.4, raw.length / question.minChars);
        combinedRatio = Math.min(combinedRatio, 0.45 + 0.5 * lenFactor);
      }
    }

    combinedRatio = Math.max(0, Math.min(1, combinedRatio));
    const score = round1(maxSc * combinedRatio);
    const similarityPct = maxSc > 0 ? Math.round((score / maxSc) * 100) : 0;
    const isFull = score >= maxSc - 0.05;
    const status = isFull ? "correct" : score > 0 ? "partial" : "wrong";

    return {
      score: isFull ? maxSc : score,
      maxScore: maxSc,
      similarityPct: isFull ? 100 : similarityPct,
      status,
      isFull,
      keypointResults: kpResults,
      matchedTokens: []
    };
  }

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

  /** myq《无机非金属材料》多空中文填空智能判分（支持无序集合与化学式/简称同义容错） */
  function gradeMyqFillBlanks(question, slotValues) {
    const blanks = question.blanks || [];
    const vals = slotValues || [];
    const normFill = (str) =>
      normalizeIosInput(str)
        .trim()
        .toLowerCase()
        .replace(/[，,、；;。．.\s'"`“”‘’()（）【】[\]~～\-–—至到%％]+/g, "");
    const rawClean = (str) =>
      normalizeIosInput(str)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "");

    const candidateMatch = (userRaw, blankDef) => {
      const nu = normFill(userRaw);
      const ru = rawClean(userRaw);
      if (!nu && !ru) return false;
      const cands = [blankDef.answer].concat(Array.isArray(blankDef.aliases) ? blankDef.aliases : []).filter(Boolean);
      return cands.some((c) => {
        const nc = normFill(c);
        const rc = rawClean(c);
        if (ru && rc && ru === rc) return true;
        if (nu && nc && nu === nc) return true;
        // Allow numeric percentage ranges like "3-5" matching "3~5%"
        if (nc && nc.length >= 2 && nu === nc) return true;
        return false;
      });
    };

    const details = new Array(blanks.length);
    let hits = 0;

    if (question.unordered) {
      const usedBlankIdx = new Set();
      blanks.forEach((b, i) => {
        const userVal = String(vals[i] || "").trim();
        let matched = false;
        let matchedDef = b;
        if (userVal) {
          for (let j = 0; j < blanks.length; j++) {
            if (usedBlankIdx.has(j)) continue;
            if (candidateMatch(userVal, blanks[j])) {
              matched = true;
              usedBlankIdx.add(j);
              matchedDef = blanks[j];
              break;
            }
          }
        }
        if (matched) hits += 1;
        details[i] = {
          index: i,
          label: b.label || `空${i + 1}`,
          userValue: userVal,
          answer: matched ? matchedDef.answer : b.answer,
          hint: b.hint || "",
          matched
        };
      });
      // Re-display unused canonical answers on missed slots nicely
      const unused = blanks.filter((_, j) => !usedBlankIdx.has(j));
      let uPtr = 0;
      for (let i = 0; i < details.length; i++) {
        if (!details[i].matched && uPtr < unused.length) {
          details[i].answer = unused[uPtr].answer;
          uPtr += 1;
        }
      }
    } else {
      blanks.forEach((b, i) => {
        const userVal = String(vals[i] || "").trim();
        const matched = candidateMatch(userVal, b);
        if (matched) hits += 1;
        details[i] = {
          index: i,
          label: b.label || `空${i + 1}`,
          userValue: userVal,
          answer: b.answer,
          hint: b.hint || "",
          matched
        };
      });
    }

    const total = Math.max(1, blanks.length);
    const maxScore = Number(question.score || 2);
    const ratio = hits / total;
    const score = round1(maxScore * ratio);
    const isFull = hits === blanks.length;
    return {
      hits,
      total,
      score: isFull ? maxScore : score,
      maxScore,
      status: isFull ? "correct" : hits > 0 ? "partial" : "wrong",
      isFull,
      details
    };
  }

  window.ReviewGrader = {
    round1,
    shuffleArray,
    generateOptionOrder,
    normalizeIosInput,
    expandEnglishContractions,
    gradeChoiceQuestion,
    gradeSpellingAttempt,
    gradeSentenceChallenge,
    gradeLabBlanks,
    gradeMyqFillBlanks,
    gradeShortAnswer,
    formatRichText
  };
})();
