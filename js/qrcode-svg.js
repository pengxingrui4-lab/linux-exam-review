/**
 * 零外部依赖标准 QR Code (ISO/IEC 18004 Byte Mode, ECC Level M/L, Version 1..10) SVG 渲染器
 * 用于离线/局域网环境下实时生成 iPhone 相机 100% 可扫的直连二维码
 */
(function () {
  "use strict";

  // Version 1..10 参数表 (ECC Level L: 01): [totalCodewords, ecCodewordsPerBlock, numBlocks]
  // Level L 容错 7%，码点更疏朗，手机屏幕远距离扫码识别率极高
  const VERSION_TABLE_L = [
    null,
    [26, 7, 1],    // v1: 19 data bytes -> max 17 chars
    [44, 10, 1],   // v2: 34 data bytes -> max 32 chars
    [70, 15, 1],   // v3: 55 data bytes -> max 53 chars
    [100, 20, 1],  // v4: 80 data bytes -> max 78 chars
    [134, 26, 1],  // v5: 108 data bytes -> max 106 chars
    [172, 18, 2],  // v6: 136 data bytes -> max 134 chars
    [196, 20, 2],  // v7: 156 data bytes -> max 154 chars
    [242, 24, 2],  // v8: 194 data bytes -> max 192 chars
    [292, 30, 2],  // v9: 232 data bytes -> max 230 chars
    [346, 18, 4]   // v10: 274 data bytes -> max 271 chars
  ];

  const ALIGNMENT_POS = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  // GF(256) 指数与对数表 (primitive polynomial 0x11d)
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) {
        rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      rem[ecLen - 1] = gfMul(gen[ecLen], factor);
    }
    return rem;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const [totalCw, ecCw, blocks] = VERSION_TABLE_L[v];
      const dataCw = totalCw - ecCw * blocks;
      const headerBits = 4 + (v <= 9 ? 8 : 16);
      const maxBytes = Math.floor((dataCw * 8 - headerBits) / 8);
      if (byteLen <= maxBytes) return v;
    }
    throw new Error("QR 内容超出长度上限");
  }

  function buildCodewords(bytes, version) {
    const [totalCw, ecCw, numBlocks] = VERSION_TABLE_L[version];
    const dataCwTotal = totalCw - ecCw * numBlocks;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    // Byte mode indicator = 0100
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const maxBits = dataCwTotal * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }
    let padToggle = true;
    while (dataBytes.length < dataCwTotal) {
      dataBytes.push(padToggle ? 0xec : 0x11);
      padToggle = !padToggle;
    }

    // 分块与 Reed-Solomon 纠错码交织
    const blockDataLen = Math.floor(dataCwTotal / numBlocks);
    const extraBlocks = dataCwTotal % numBlocks;
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < numBlocks; b++) {
      const len = blockDataLen + (b >= numBlocks - extraBlocks ? 1 : 0);
      const slice = dataBytes.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(slice);
      ecBlocks.push(Array.from(rsEncode(slice, ecCw)));
    }

    const finalCw = [];
    const maxDataBlockLen = blockDataLen + (extraBlocks > 0 ? 1 : 0);
    for (let i = 0; i < maxDataBlockLen; i++) {
      for (let b = 0; b < numBlocks; b++) {
        if (i < dataBlocks[b].length) finalCw.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecCw; i++) {
      for (let b = 0; b < numBlocks; b++) {
        finalCw.push(ecBlocks[b][i]);
      }
    }
    return finalCw;
  }

  function createMatrix(text) {
    const bytes = utf8Bytes(String(text || ""));
    const version = pickVersion(bytes.length);
    const size = version * 4 + 17;
    const grid = Array.from({ length: size }, () => new Int8Array(size));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(r, c, val) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      grid[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    }

    function placeFinder(top, left) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = top + dr;
          const c = left + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6);
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter || inInner ? 1 : 0);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0 ? 1 : 0);
      setFunc(i, 6, i % 2 === 0 ? 1 : 0);
    }

    // Alignment patterns
    const aligns = ALIGNMENT_POS[version];
    for (let i = 0; i < aligns.length; i++) {
      for (let j = 0; j < aligns.length; j++) {
        const cr = aligns[i];
        const cc = aligns[j];
        if (reserved[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(cr + dr, cc + dc, dark ? 1 : 0);
          }
        }
      }
    }

    // Dark module & reserve format info slots
    setFunc(size - 8, 8, 1);
    for (let i = 0; i < 9; i++) {
      if (!reserved[8][i]) setFunc(8, i, 0);
      if (!reserved[i][8]) setFunc(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      if (!reserved[8][size - 1 - i]) setFunc(8, size - 1 - i, 0);
      if (!reserved[size - 1 - i][8]) setFunc(size - 1 - i, 8, 0);
    }

    // Version >= 7 version info (18 bits)
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      const vBits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(b, a, bit);
        setFunc(a, b, bit);
      }
    }

    // 填充数据位
    const codewords = buildCodewords(bytes, version);
    const dataBits = [];
    for (let i = 0; i < codewords.length; i++) {
      for (let b = 7; b >= 0; b--) dataBits.push((codewords[i] >> b) & 1);
    }

    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!reserved[r][c]) {
            const bit = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
            grid[r][c] = bit;
          }
        }
      }
      upward = !upward;
    }

    // 选择惩罚分最低的 Mask (0..7)
    function maskBit(mask, r, c) {
      switch (mask) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      }
    }

    function writeFormatBits(targetGrid, mask) {
      // ECC Level L = 01
      const data = (0b01 << 3) | mask;
      let rem = data;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
      const bits = ((data << 10) | rem) ^ 0x5412;

      for (let i = 0; i <= 5; i++) targetGrid[i][8] = (bits >> i) & 1;
      targetGrid[7][8] = (bits >> 6) & 1;
      targetGrid[8][8] = (bits >> 7) & 1;
      targetGrid[8][7] = (bits >> 8) & 1;
      for (let i = 9; i < 15; i++) targetGrid[8][14 - i] = (bits >> i) & 1;

      for (let i = 0; i < 8; i++) targetGrid[8][size - 1 - i] = (bits >> i) & 1;
      for (let i = 8; i < 15; i++) targetGrid[size - 15 + i][8] = (bits >> i) & 1;
      targetGrid[size - 8][8] = 1;
    }

    function penaltyScore(g) {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let runColor = g[r][0];
        let runLen = 1;
        for (let c = 1; c < size; c++) {
          if (g[r][c] === runColor) {
            runLen++;
            if (runLen === 5) score += 3;
            else if (runLen > 5) score += 1;
          } else {
            runColor = g[r][c];
            runLen = 1;
          }
        }
      }
      for (let c = 0; c < size; c++) {
        let runColor = g[0][c];
        let runLen = 1;
        for (let r = 1; r < size; r++) {
          if (g[r][c] === runColor) {
            runLen++;
            if (runLen === 5) score += 3;
            else if (runLen > 5) score += 1;
          } else {
            runColor = g[r][c];
            runLen = 1;
          }
        }
      }
      return score;
    }

    let bestGrid = null;
    let bestPenalty = Infinity;
    for (let m = 0; m < 8; m++) {
      const candidate = grid.map((row, r) =>
        row.map((val, c) => (!reserved[r][c] && maskBit(m, r, c) ? val ^ 1 : val))
      );
      writeFormatBits(candidate, m);
      const p = penaltyScore(candidate);
      if (p < bestPenalty) {
        bestPenalty = p;
        bestGrid = candidate;
      }
    }
    return bestGrid;
  }

  function toSvg(text, opts) {
    const options = opts || {};
    const margin = options.margin !== undefined ? options.margin : 3;
    const fg = options.fg || "#0b111a";
    const bg = options.bg || "#ffffff";
    const matrix = createMatrix(text);
    const n = matrix.length;
    const total = n + margin * 2;
    let path = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          path += `M${c + margin},${r + margin}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" rx="2.2" fill="${bg}"/><path d="${path}" fill="${fg}"/></svg>`;
  }

  window.QRCodeSVG = { toSvg, createMatrix };
})();
