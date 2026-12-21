/**
 * 《密码学与网络安全》全卷 123 题精校题库
 * 分值结构：单选(50×0.8=40.0) + 判断(30×0.5=15.0) + 简答(25×0.8=20.0) + 计算分析(11×1.0=11.0) + 综合论述(7×2.0=14.0) = 100.0 分
 * 注意：客观题选项每次随机打乱，解析均直述概念与推导结果，不含任何硬编码选项字母。
 */
window.SUBJECT_CRYPTO = {
  "id": "crypto",
  "name": "密码学与网络安全",
  "shortName": "密码学与网安",
  "icon": "🔐",
  "badgeText": "🔐",
  "accent": "violet",
  "subtitle": "123 题精校 · 满分 100",
  "symbols": [
    "mod ",
    "≡",
    "φ(n)",
    "gcd(",
    "⊕",
    "^",
    "→",
    "C(n,2)"
  ],
  "types": [
    {
      "key": "single",
      "label": "单选",
      "title": "一、单选题"
    },
    {
      "key": "judge",
      "label": "判断",
      "title": "一、判断题"
    },
    {
      "key": "short",
      "label": "简答",
      "title": "二、简答题"
    },
    {
      "key": "calc",
      "label": "计算分析",
      "title": "二、密码计算与规则分析"
    },
    {
      "key": "essay",
      "label": "综合论述",
      "title": "二、综合论述题"
    }
  ],
  "questions": [
    {
      "id": 1,
      "origNo": "单选 1",
      "type": "single",
      "score": 0.8,
      "category": "安全体系与访问控制",
      "stem": "在X.800安全体系结构中，保证收到的数据没有修改、插入、删除或重发的安全服务是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "认证"
        },
        {
          "id": "B",
          "text": "访问控制"
        },
        {
          "id": "C",
          "text": "数据完整性"
        },
        {
          "id": "D",
          "text": "不可否认性"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "X.800 安全服务中，数据完整性保证接收数据在传输过程中未遭未授权修改、插入、删除或重放。"
    },
    {
      "id": 2,
      "origNo": "单选 2",
      "type": "single",
      "score": 0.8,
      "category": "安全体系与访问控制",
      "stem": "将访问许可权分配给一定的角色，用户通过饰演不同的角色获得角色所拥有的访问许可权，这种访问控制策略是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "强制访问控制（MAC）"
        },
        {
          "id": "B",
          "text": "自主访问控制（DAC）"
        },
        {
          "id": "C",
          "text": "基于角色的访问控制（RBAC）"
        },
        {
          "id": "D",
          "text": "基于任务的访问控制（TBAC）"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "基于角色的访问控制（RBAC）将访问权限授予角色，用户通过担任角色间接获取相应权限，简化权限管理。"
    },
    {
      "id": 3,
      "origNo": "单选 3",
      "type": "single",
      "score": 0.8,
      "category": "安全体系与访问控制",
      "stem": "下列攻击类型中，属于被动攻击的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "伪装攻击"
        },
        {
          "id": "B",
          "text": "重放攻击"
        },
        {
          "id": "C",
          "text": "流量分析"
        },
        {
          "id": "D",
          "text": "拒绝服务攻击"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "被动攻击仅监听或分析通信而不篡改数据流，包括消息内容泄露与流量分析；伪装、重放、拒绝服务均属主动攻击。"
    },
    {
      "id": 4,
      "origNo": "单选 4",
      "type": "single",
      "score": 0.8,
      "category": "安全体系与访问控制",
      "stem": "计算机病毒与蠕虫的主要区别是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "病毒自行传播，蠕虫依附其他程序传播"
        },
        {
          "id": "B",
          "text": "蠕虫自行传播，病毒依附其他程序传播"
        },
        {
          "id": "C",
          "text": "二者没有区别"
        },
        {
          "id": "D",
          "text": "病毒只破坏硬件"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "蠕虫可独立运行并利用网络或系统漏洞自行传播；计算机病毒必须寄生依附于宿主程序或文件才能激活传播。"
    },
    {
      "id": 5,
      "origNo": "单选 5",
      "type": "single",
      "score": 0.8,
      "category": "数论与代数基础",
      "stem": "计算 -17 mod 7 = （ ）",
      "options": [
        {
          "id": "A",
          "text": "-3"
        },
        {
          "id": "B",
          "text": "3"
        },
        {
          "id": "C",
          "text": "-4"
        },
        {
          "id": "D",
          "text": "4"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "由带余除法 `-17 = (-3) × 7 + 4`，余数满足 `0 ≤ r < 7`，故 `-17 mod 7 = 4`。"
    },
    {
      "id": 6,
      "origNo": "单选 6",
      "type": "single",
      "score": 0.8,
      "category": "数论与代数基础",
      "stem": "欧几里得算法求最大公约数所依据的定理是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "gcd(a,b)=gcd(b,a mod b)"
        },
        {
          "id": "B",
          "text": "a^p≡a (mod p)"
        },
        {
          "id": "C",
          "text": "a^φ(m)≡1 (mod m)"
        },
        {
          "id": "D",
          "text": "m≡b_i (mod n_i)"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "欧几里得（辗转相除）算法依据定理 `gcd(a, b) = gcd(b, a mod b)`，反复取余直至余数为 0。"
    },
    {
      "id": 7,
      "origNo": "单选 7",
      "type": "single",
      "score": 0.8,
      "category": "数论与代数基础",
      "stem": "设m是大于1的整数，若(a,m)=1，则a^φ(m)≡1 (mod m)，这一定理称为（ ）。",
      "options": [
        {
          "id": "A",
          "text": "费马小定理"
        },
        {
          "id": "B",
          "text": "欧拉定理"
        },
        {
          "id": "C",
          "text": "中国剩余定理"
        },
        {
          "id": "D",
          "text": "欧几里得定理"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "欧拉定理指出：对大于 1 的整数 `m`，若 `gcd(a, m) = 1`，则 `a^φ(m) ≡ 1 (mod m)`；当 `m` 为素数时特化为费马小定理。"
    },
    {
      "id": 8,
      "origNo": "单选 8",
      "type": "single",
      "score": 0.8,
      "category": "数论与代数基础",
      "stem": "模8运算中，整数3的乘法逆元是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "1"
        },
        {
          "id": "B",
          "text": "3"
        },
        {
          "id": "C",
          "text": "5"
        },
        {
          "id": "D",
          "text": "不存在"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "因 `3 × 3 = 9 = 1 × 8 + 1 ≡ 1 (mod 8)`，故模 8 下整数 3 的乘法逆元为其自身 `3`。"
    },
    {
      "id": 9,
      "origNo": "单选 9",
      "type": "single",
      "score": 0.8,
      "category": "数论与代数基础",
      "stem": "已知5是模17的原根，查表可知10对模17的离散对数为（ ）。",
      "options": [
        {
          "id": "A",
          "text": "3"
        },
        {
          "id": "B",
          "text": "5"
        },
        {
          "id": "C",
          "text": "7"
        },
        {
          "id": "D",
          "text": "9"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "模 17 下逐次计算 `5^x mod 17`：`x=1..7` 依次为 `5, 8, 6, 13, 14, 2, 10`，由 `5^7 ≡ 10 (mod 17)` 得离散对数为 `7`。"
    },
    {
      "id": 10,
      "origNo": "单选 10",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "关于高级加密标准AES，下列说法正确的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "分组长度和密钥长度都固定为128bit"
        },
        {
          "id": "B",
          "text": "分组长度固定为128bit，密钥长度为128/192/256bit"
        },
        {
          "id": "C",
          "text": "分组长度为128/192/256bit，密钥长度固定为128bit"
        },
        {
          "id": "D",
          "text": "分组长度和密钥长度都可变"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "NIST 标准化的 AES 分组长度固定为 `128 bit`，支持 `128 / 192 / 256 bit` 三种密钥长度（分别迭代 10/12/14 轮）。"
    },
    {
      "id": 11,
      "origNo": "单选 11",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "在分组密码的工作模式中，对相同的明文分组总是产生相同密文分组的工作模式是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "电子密码本模式(ECB)"
        },
        {
          "id": "B",
          "text": "密码分组链接模式(CBC)"
        },
        {
          "id": "C",
          "text": "密文反馈模式(CFB)"
        },
        {
          "id": "D",
          "text": "计数器模式(CTR)"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "电子密码本模式（ECB）对各明文分组独立使用同一密钥加密，相同明文分组恒产生相同密文分组，无法隐藏明文统计规律。"
    },
    {
      "id": 12,
      "origNo": "单选 12",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "DES算法的明文分组长度、密钥长度、密文分组长度分别是（ ）bit。",
      "options": [
        {
          "id": "A",
          "text": "64;56;64"
        },
        {
          "id": "B",
          "text": "64;64;128"
        },
        {
          "id": "C",
          "text": "128;64;128"
        },
        {
          "id": "D",
          "text": "64;56;128"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "DES 对 `64 bit` 明文分组加密输出 `64 bit` 密文分组，输入 64 位密钥中含 8 位奇偶校验，实际有效密钥长度为 `56 bit`。"
    },
    {
      "id": 13,
      "origNo": "单选 13",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "DES算法采用的网络结构是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "Feistel网络"
        },
        {
          "id": "B",
          "text": "SP网络"
        },
        {
          "id": "C",
          "text": "LDAP"
        },
        {
          "id": "D",
          "text": "Merkle-Damgård结构"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "DES 采用 16 轮 Feistel 对合网络结构，加解密可复用同一硬件结构（仅子密钥顺序相反）；AES 则采用 SP 网络。"
    },
    {
      "id": 14,
      "origNo": "单选 14",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "GSM系统中A5流密码算法由三个LFSR组成，其级数分别为（ ）。",
      "options": [
        {
          "id": "A",
          "text": "19、22、23"
        },
        {
          "id": "B",
          "text": "16、18、20"
        },
        {
          "id": "C",
          "text": "17、21、25"
        },
        {
          "id": "D",
          "text": "8、16、32"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "GSM 语音加密流密码 A5/1 由三个钟控线性反馈移位寄存器（LFSR）构成，级数分别为 `19、22、23`（共 64 位状态）。"
    },
    {
      "id": 15,
      "origNo": "单选 15",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "祖冲之密码（ZUC）于哪一年被批准成为LTE/4G国际标准？（ ）",
      "options": [
        {
          "id": "A",
          "text": "2008年"
        },
        {
          "id": "B",
          "text": "2010年"
        },
        {
          "id": "C",
          "text": "2011年"
        },
        {
          "id": "D",
          "text": "2015年"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "我国自主设计的祖冲之序列密码算法（ZUC）于 `2011年` 9 月获 3GPP 批准成为 4G LTE 国际加密与完整性标准。"
    },
    {
      "id": 16,
      "origNo": "单选 16",
      "type": "single",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "维吉尼亚密码属于（ ）。",
      "options": [
        {
          "id": "A",
          "text": "单表代换密码"
        },
        {
          "id": "B",
          "text": "多表代换密码"
        },
        {
          "id": "C",
          "text": "置换密码"
        },
        {
          "id": "D",
          "text": "分组密码"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "维吉尼亚（Vigenère）密码利用密钥词循环控制多个移位代换表对明文字母加密，属于典型的多表代换密码。"
    },
    {
      "id": 17,
      "origNo": "单选 17",
      "type": "single",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "ElGamal公钥密码算法的安全性主要基于下列哪一数学难题？（ ）",
      "options": [
        {
          "id": "A",
          "text": "大整数分解问题"
        },
        {
          "id": "B",
          "text": "离散对数问题"
        },
        {
          "id": "C",
          "text": "背包问题"
        },
        {
          "id": "D",
          "text": "二次剩余问题"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "ElGamal 公钥加密与签名体制建立在有限域乘法群上的离散对数困难问题（DLP）之上。"
    },
    {
      "id": 18,
      "origNo": "单选 18",
      "type": "single",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "RSA公钥密码算法的安全性主要基于（ ）。",
      "options": [
        {
          "id": "A",
          "text": "离散对数问题"
        },
        {
          "id": "B",
          "text": "大整数分解的困难性"
        },
        {
          "id": "C",
          "text": "中国剩余定理"
        },
        {
          "id": "D",
          "text": "有限域运算"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "RSA 体制中模数 `n = p × q` 公开，求解私钥依赖于对大合数 `n` 进行素因子分解的计算困难性。"
    },
    {
      "id": 19,
      "origNo": "单选 19",
      "type": "single",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "公开密钥密码体制的概念由Diffie和Hellman于哪一年提出？（ ）",
      "options": [
        {
          "id": "A",
          "text": "1968年"
        },
        {
          "id": "B",
          "text": "1976年"
        },
        {
          "id": "C",
          "text": "1978年"
        },
        {
          "id": "D",
          "text": "1985年"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "`1976年` Diffie 与 Hellman 发表《密码学新方向》，首次提出公开密钥密码体制思想与 DH 密钥交换协议。"
    },
    {
      "id": 20,
      "origNo": "单选 20",
      "type": "single",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "Alice要给Bob发送加密消息，应采用（ ）对消息加密。",
      "options": [
        {
          "id": "A",
          "text": "Alice的公钥"
        },
        {
          "id": "B",
          "text": "Alice的私钥"
        },
        {
          "id": "C",
          "text": "Bob的公钥"
        },
        {
          "id": "D",
          "text": "Bob的私钥"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "公钥保密通信中，发送方用接收方（Bob）公开的加密公钥加密明文，唯有持有配对私钥的 Bob 才能解密。"
    },
    {
      "id": 21,
      "origNo": "单选 21",
      "type": "single",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "下列函数中，不属于构造双钥密码常用单向函数的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "多项式求根"
        },
        {
          "id": "B",
          "text": "离散对数"
        },
        {
          "id": "C",
          "text": "大整数分解"
        },
        {
          "id": "D",
          "text": "恺撒移位"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "恺撒移位仅做模 26 加减常数的对称可逆线性变换，正向与逆向同样简单，不能作为单向函数构造双钥密码。"
    },
    {
      "id": 22,
      "origNo": "单选 22",
      "type": "single",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "RSA算法中，加密指数e应满足的条件是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "1≤e<φ(n)且GCD(φ(n),e)=1"
        },
        {
          "id": "B",
          "text": "e必须等于3"
        },
        {
          "id": "C",
          "text": "e必须大于n"
        },
        {
          "id": "D",
          "text": "e与φ(n)不互质"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "RSA 加密指数 `e` 必须位于 `φ(n)` 范围内且与欧拉函数 `φ(n)` 互素（`gcd(φ(n), e) = 1`），以保证模 `φ(n)` 乘法逆元 `d` 存在。"
    },
    {
      "id": 23,
      "origNo": "单选 23",
      "type": "single",
      "score": 0.8,
      "category": "数字签名",
      "stem": "在公钥密码体制中，数字签名应使用（ ）。",
      "options": [
        {
          "id": "A",
          "text": "签名者私钥签名、验证者用签名者公钥验证"
        },
        {
          "id": "B",
          "text": "签名者公钥签名、验证者用签名者私钥验证"
        },
        {
          "id": "C",
          "text": "接收方公钥签名"
        },
        {
          "id": "D",
          "text": "接收方私钥验证"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "数字签名利用私钥唯一归属特性：由签名者使用自己的私钥生成签名，任何验证者使用签名者公开的公钥核验真伪。"
    },
    {
      "id": 24,
      "origNo": "单选 24",
      "type": "single",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "关于消息认证码MAC与消息检测码MDC，下列说法正确的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "MAC有密钥参与杂凑运算，MDC无密钥参与"
        },
        {
          "id": "B",
          "text": "MAC无密钥参与杂凑运算，MDC有密钥参与"
        },
        {
          "id": "C",
          "text": "二者都有密钥参与"
        },
        {
          "id": "D",
          "text": "二者都没有密钥参与"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "消息认证码（MAC）需收发双方共享秘密密钥参与计算；消息检测码（MDC）是无密钥参与的单向杂凑值。"
    },
    {
      "id": 25,
      "origNo": "单选 25",
      "type": "single",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "MD5算法输出的杂凑值长度为（ ）比特。",
      "options": [
        {
          "id": "A",
          "text": "128"
        },
        {
          "id": "B",
          "text": "160"
        },
        {
          "id": "C",
          "text": "256"
        },
        {
          "id": "D",
          "text": "512"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "MD5 以 512 比特为单位处理消息分组，经过 4 轮 64 步压缩运算，最终输出固定 `128` 比特的杂凑值。"
    },
    {
      "id": 26,
      "origNo": "单选 26",
      "type": "single",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "我国商用密码杂凑算法SM3的消息分组长度与输出杂凑值长度分别是（ ）比特。",
      "options": [
        {
          "id": "A",
          "text": "512;256"
        },
        {
          "id": "B",
          "text": "512;160"
        },
        {
          "id": "C",
          "text": "1024;256"
        },
        {
          "id": "D",
          "text": "128;256"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "我国商用密码杂凑算法 SM3 采用 Merkle-Damgård 迭代结构，消息分组长度为 `512` 比特，输出杂凑值长度为 `256` 比特。"
    },
    {
      "id": 27,
      "origNo": "单选 27",
      "type": "single",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "杂凑函数H(x)的基本特征是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "任意长输入映射为固定长输出"
        },
        {
          "id": "B",
          "text": "固定长输入映射为任意长输出"
        },
        {
          "id": "C",
          "text": "输入输出等长"
        },
        {
          "id": "D",
          "text": "只处理文本"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "杂凑函数 `H(x)` 的核心压缩特性是将任意有限长度的消息输入单向映射为固定长度的消息摘要输出。"
    },
    {
      "id": 28,
      "origNo": "单选 28",
      "type": "single",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "已知杂凑值y，求使H(x)=y的输入x在计算上不可行，这一性质称为（ ）。",
      "options": [
        {
          "id": "A",
          "text": "抗原象攻击"
        },
        {
          "id": "B",
          "text": "抗碰撞攻击"
        },
        {
          "id": "C",
          "text": "雪崩效应"
        },
        {
          "id": "D",
          "text": "混淆"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "已知摘要值 `y` 无法在计算可行时间内反推出满足 `H(x) = y` 的原输入 `x`，称为单向性，即抗原象攻击。"
    },
    {
      "id": 29,
      "origNo": "单选 29",
      "type": "single",
      "score": 0.8,
      "category": "数字签名",
      "stem": "在数字签名体制中，发送方对消息签名和接收方验证签名所使用的密钥分别是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "发送方公钥、发送方私钥"
        },
        {
          "id": "B",
          "text": "发送方私钥、发送方公钥"
        },
        {
          "id": "C",
          "text": "接收方公钥、接收方私钥"
        },
        {
          "id": "D",
          "text": "接收方私钥、接收方公钥"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "数字签名中发送方用自己的私钥对消息（或摘要）签名，接收方用发送方公开的公钥验证签名合法性。"
    },
    {
      "id": 30,
      "origNo": "单选 30",
      "type": "single",
      "score": 0.8,
      "category": "数字签名",
      "stem": "关于群签名，下列说法正确的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "任何人都可代表群体进行签名"
        },
        {
          "id": "B",
          "text": "接收方用公钥验证签名，但无法知道由群体中哪个成员所签"
        },
        {
          "id": "C",
          "text": "签名者必须对签名内容完全公开"
        },
        {
          "id": "D",
          "text": "群签名不能应用于项目投标"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "群签名允许群成员匿名代表群体签名：验证者用群公钥只能确认签名来自该群体而不知具体签名人，发生争议时仅群管理员可追溯身份。"
    },
    {
      "id": 31,
      "origNo": "单选 31",
      "type": "single",
      "score": 0.8,
      "category": "数字签名",
      "stem": "RSA数字签名属于（ ）。",
      "options": [
        {
          "id": "A",
          "text": "确定性数字签名"
        },
        {
          "id": "B",
          "text": "随机化数字签名"
        },
        {
          "id": "C",
          "text": "盲签名"
        },
        {
          "id": "D",
          "text": "一次性签名"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "教科书基本 RSA 签名 `s = m^d mod n` 无随机数参与，同一消息与私钥生成的签名值恒定不变，属于确定性数字签名。"
    },
    {
      "id": 32,
      "origNo": "单选 32",
      "type": "single",
      "score": 0.8,
      "category": "数字签名",
      "stem": "盲签名的主要特点是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "签名者必须知道文件内容"
        },
        {
          "id": "B",
          "text": "文件所有者不想让签名者知道文件内容时采用"
        },
        {
          "id": "C",
          "text": "只能签名一次"
        },
        {
          "id": "D",
          "text": "必须由仲裁者参与"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "盲签名通过盲因子先将消息盲化，使签名者在不知晓文件真实内容的前提下完成签名，常用于匿名电子现金与电子投票。"
    },
    {
      "id": 33,
      "origNo": "单选 33",
      "type": "single",
      "score": 0.8,
      "category": "数字签名",
      "stem": "数字签名的S-条件是指（ ）。",
      "options": [
        {
          "id": "A",
          "text": "收方能确认签名但不能伪造"
        },
        {
          "id": "B",
          "text": "发方发出签名消息后不能再否认"
        },
        {
          "id": "C",
          "text": "收方对已收签名消息不能否认"
        },
        {
          "id": "D",
          "text": "第三者可确认传送但不能伪造"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "数字签名安全条件中，S-条件（Sender 发方条件）指发方发出签名消息后不能再否认自己所签发的消息；收方能确认但不能伪造为 R1-条件，收方不能否认已收签名消息为 R2-条件。"
    },
    {
      "id": 34,
      "origNo": "单选 34",
      "type": "single",
      "score": 0.8,
      "category": "密码协议",
      "stem": "关于裁决协议，下列说法正确的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "裁决人直接参与协议执行的每一步"
        },
        {
          "id": "B",
          "text": "裁决人不直接参与协议，发生纠纷时才由双方提供证据由其裁决"
        },
        {
          "id": "C",
          "text": "裁决协议能够防止欺骗的发生"
        },
        {
          "id": "D",
          "text": "裁决协议建立在双方互不诚实的基础上"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "裁决协议中可信第三方（裁决人）不参与日常协议通信，无法事前阻止欺骗，仅在发生争议时依据双方提交的证据事后裁断。"
    },
    {
      "id": 35,
      "origNo": "单选 35",
      "type": "single",
      "score": 0.8,
      "category": "密码协议",
      "stem": "协议的三要素不包括（ ）。",
      "options": [
        {
          "id": "A",
          "text": "协议是有序的过程"
        },
        {
          "id": "B",
          "text": "至少需要两个参与者"
        },
        {
          "id": "C",
          "text": "必须完成某项任务"
        },
        {
          "id": "D",
          "text": "必须包含数字签名"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "协议三要素为：自始至终是有序的过程、至少需要两个参与者、通过执行协议必须完成某项任务；协议并不要求必须包含数字签名。"
    },
    {
      "id": 36,
      "origNo": "单选 36",
      "type": "single",
      "score": 0.8,
      "category": "密码协议",
      "stem": "大嘴青蛙协议属于（ ）。",
      "options": [
        {
          "id": "A",
          "text": "单钥三方协议"
        },
        {
          "id": "B",
          "text": "双钥协议"
        },
        {
          "id": "C",
          "text": "混合协议"
        },
        {
          "id": "D",
          "text": "无需第三方的两方协议"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "大嘴青蛙（Wide-Mouth Frog）协议由 Alice、Bob 与可信第三方 Trent 基于共享对称密钥完成会话密钥传递，属于单钥三方协议。"
    },
    {
      "id": 37,
      "origNo": "单选 37",
      "type": "single",
      "score": 0.8,
      "category": "密码协议",
      "stem": "在两方秘密分拆协议中，设消息为M、随机比特串为R，则分给Bob的S为（ ）。",
      "options": [
        {
          "id": "A",
          "text": "M⊕R"
        },
        {
          "id": "B",
          "text": "M+R"
        },
        {
          "id": "C",
          "text": "M×R"
        },
        {
          "id": "D",
          "text": "R"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "两方秘密分拆协议利用异或可逆性：生成与消息 `M` 等长的随机串 `R`，将 `S = M ⊕ R` 交给一方、`R` 交给另一方，两者合并异或即可恢复 `M`。"
    },
    {
      "id": 38,
      "origNo": "单选 38",
      "type": "single",
      "score": 0.8,
      "category": "密码协议",
      "stem": "可证明安全性分析法的核心思想是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "逐个用已知攻击方法测试"
        },
        {
          "id": "B",
          "text": "将方案安全性规约为公认的计算难题"
        },
        {
          "id": "C",
          "text": "用自然语言描述协议流程"
        },
        {
          "id": "D",
          "text": "统计协议消息数量"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "可证明安全性分析的核心是归约思想：严格证明若存在多项式时间敌手能攻破该方案，则可利用其求解大数分解或离散对数等公认难题。"
    },
    {
      "id": 39,
      "origNo": "单选 39",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "在PKI中，用于集中存放CA颁发的证书和证书撤销列表，并支持分布式存放以提高查询效率的组件是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "注册机构RA"
        },
        {
          "id": "B",
          "text": "证书发布库"
        },
        {
          "id": "C",
          "text": "密钥备份与恢复"
        },
        {
          "id": "D",
          "text": "PKI应用接口"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "证书发布库（通常基于 LDAP 目录服务）用于集中或分布式存放并发布 CA 颁发的数字证书与证书撤销列表（CRL），支持高效检索。"
    },
    {
      "id": 40,
      "origNo": "单选 40",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "在PKI中，负责签发数字证书的实体是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "注册机构RA"
        },
        {
          "id": "B",
          "text": "证书发布库"
        },
        {
          "id": "C",
          "text": "证书机构CA"
        },
        {
          "id": "D",
          "text": "密钥恢复中心"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "证书机构（CA）是 PKI 信任核心，负责签发、管理与撤销数字证书；注册机构（RA）仅负责用户身份审核，无权签发证书。"
    },
    {
      "id": 41,
      "origNo": "单选 41",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "X.509第三版证书在第二版基础上增加了（ ）字段。",
      "options": [
        {
          "id": "A",
          "text": "签名算法标识符"
        },
        {
          "id": "B",
          "text": "主体公钥信息"
        },
        {
          "id": "C",
          "text": "扩展信息"
        },
        {
          "id": "D",
          "text": "CA的数字签名"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "X.509 v2 引入了发方和主体唯一标识符，X.509 v3 在第二版基础上新增了扩展信息（Extensions）字段以支持密钥用法、主题备用名等策略。"
    },
    {
      "id": 42,
      "origNo": "单选 42",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "CA签发数字证书时，参与HASH运算生成MDC的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "证书所有字段"
        },
        {
          "id": "B",
          "text": "除最后“CA的签名”字段外的所有字段"
        },
        {
          "id": "C",
          "text": "仅主体名字段"
        },
        {
          "id": "D",
          "text": "仅公钥匙段"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "CA 签发证书时，先对除末尾“CA的签名”字段外的全部待签证书主体字段做 Hash 生成 MDC，再用 CA 私钥对该 MDC 签名后填入签名字段。"
    },
    {
      "id": 43,
      "origNo": "单选 43",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "在保密通信中，两个通信终端用户在一次通话或交换数据时所使用的密钥称为（ ）。",
      "options": [
        {
          "id": "A",
          "text": "基本密钥"
        },
        {
          "id": "B",
          "text": "主机主密钥"
        },
        {
          "id": "C",
          "text": "密钥加密密钥"
        },
        {
          "id": "D",
          "text": "会话密钥"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "两个通信终端在单次通话或一次数据交换会话期间临时协商使用、通信结束即销毁的密钥称为会话密钥。"
    },
    {
      "id": 44,
      "origNo": "单选 44",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "密钥层次结构中，自上而下顺序正确的是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "基本密钥→主机主密钥→密钥加密密钥→会话密钥→工作密钥"
        },
        {
          "id": "B",
          "text": "工作密钥→会话密钥→密钥加密密钥→主机主密钥→基本密钥"
        },
        {
          "id": "C",
          "text": "主机主密钥→基本密钥→会话密钥→工作密钥→密钥加密密钥"
        },
        {
          "id": "D",
          "text": "基本密钥→会话密钥→主机主密钥→工作密钥→密钥加密密钥"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "五层密钥管理体系由高到低依次为：基本密钥 → 主机主密钥 → 密钥加密密钥 → 会话密钥 → 工作密钥，高层密钥逐级保护下层密钥。"
    },
    {
      "id": 45,
      "origNo": "单选 45",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "端到端加密方式的主要缺点是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "中间节点消息以明文存在"
        },
        {
          "id": "B",
          "text": "需要大量密码机"
        },
        {
          "id": "C",
          "text": "不能防止业务流分析攻击"
        },
        {
          "id": "D",
          "text": "报头必须加密"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "端到端加密仅加密报文载荷，消息报头（源/目的地址与路由信息）必须保持明文供中间节点路由转发，故不能防止业务流分析攻击。"
    },
    {
      "id": 46,
      "origNo": "单选 46",
      "type": "single",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "在密钥分配中心（KDC）模式中，会话密钥由（ ）产生。",
      "options": [
        {
          "id": "A",
          "text": "用户A"
        },
        {
          "id": "B",
          "text": "用户B"
        },
        {
          "id": "C",
          "text": "密钥分配中心KDC"
        },
        {
          "id": "D",
          "text": "密钥传递中心KTC"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "在密钥分配中心（KDC）模式中，会话密钥由 KDC 生成并加密分发给通信双方；而在密钥传递中心（KTC）模式中由通信一方生成并经 KTC 转发。"
    },
    {
      "id": 47,
      "origNo": "单选 47",
      "type": "single",
      "score": 0.8,
      "category": "防火墙与入侵检测",
      "stem": "工作于OSI会话层，除基本包过滤外还检查握手信息SYN、ACK及序列号合法性的防火墙是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "静态包过滤防火墙"
        },
        {
          "id": "B",
          "text": "电路级网关"
        },
        {
          "id": "C",
          "text": "应用级网关"
        },
        {
          "id": "D",
          "text": "空气隙防火墙"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "电路级网关工作在 OSI 会话层，除包头检查外还核验 TCP 握手 SYN/ACK 标志与序列号合法性，在内外网间建立受控会话中继连接。"
    },
    {
      "id": 48,
      "origNo": "单选 48",
      "type": "single",
      "score": 0.8,
      "category": "防火墙与入侵检测",
      "stem": "防火墙对数据流的处理方式是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "允许、拒绝、丢弃三种"
        },
        {
          "id": "B",
          "text": "只允许和拒绝两种"
        },
        {
          "id": "C",
          "text": "只有过滤一种"
        },
        {
          "id": "D",
          "text": "允许、记录、转发三种"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "防火墙对数据流有三种基本处理动作：允许（Permit 放行）、拒绝（Reject 拦截并返回不可达通知）、丢弃（Drop 静默丢包不回响应）。"
    },
    {
      "id": 49,
      "origNo": "单选 49",
      "type": "single",
      "score": 0.8,
      "category": "防火墙与入侵检测",
      "stem": "NIDS（基于网络的入侵检测系统）主要分析的数据来源是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "主机系统审计日志"
        },
        {
          "id": "B",
          "text": "网络数据包"
        },
        {
          "id": "C",
          "text": "应用程序日志"
        },
        {
          "id": "D",
          "text": "数据库记录"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "基于网络的入侵检测系统（NIDS）在网段旁路或串联监听，直接捕获并分析原始网络数据包；主机审计与应用日志属于 HIDS 的数据源。"
    },
    {
      "id": 50,
      "origNo": "单选 50",
      "type": "single",
      "score": 0.8,
      "category": "IPSec与VPN",
      "stem": "IPSec协议簇中，只提供认证不提供加密的协议是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "AH"
        },
        {
          "id": "B",
          "text": "ESP"
        },
        {
          "id": "C",
          "text": "IKE"
        },
        {
          "id": "D",
          "text": "GRE"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "IPSec 协议簇中，认证头（AH）仅提供数据源认证、数据完整性与抗重放保护，不提供数据加密；封装安全载荷（ESP）可提供加密与认证。"
    },
    {
      "id": 51,
      "origNo": "判断 51",
      "type": "judge",
      "score": 0.5,
      "category": "安全体系与访问控制",
      "stem": "强制访问控制策略MAC由操作系统内核强制实施授权规则，检查主体和对象的安全属性后决定是否允许访问。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "强制访问控制（MAC）由操作系统安全内核依据主体与客体的安全级别标签强制执行访问裁决，普通用户无权更改权限规则。"
    },
    {
      "id": 52,
      "origNo": "判断 52",
      "type": "judge",
      "score": 0.5,
      "category": "安全体系与访问控制",
      "stem": "当程序依附于其他程序传播时称为蠕虫，自行传播时称为病毒。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "概念颠倒：依附于其他宿主程序传播的是计算机病毒，无需宿主即可独立自行传播的是蠕虫。"
    },
    {
      "id": 53,
      "origNo": "判断 53",
      "type": "judge",
      "score": 0.5,
      "category": "安全体系与访问控制",
      "stem": "多级安全模型的信息密级由低到高依次划分为秘密级、机密级、绝密级。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "多级安全（MLS）模型中，涉密信息的密级从低到高依次划分为秘密级、机密级、绝密级。"
    },
    {
      "id": 54,
      "origNo": "判断 54",
      "type": "judge",
      "score": 0.5,
      "category": "数论与代数基础",
      "stem": "模运算中，乘法消去律无条件成立。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "模运算乘法消去律有条件限制：若 `ac ≡ bc (mod m)`，仅当 `gcd(c, m) = 1`（被消因子与模数互素）时才能消去 `c` 得 `a ≡ b (mod m)`。"
    },
    {
      "id": 55,
      "origNo": "判断 55",
      "type": "judge",
      "score": 0.5,
      "category": "数论与代数基础",
      "stem": "费马小定理指出：p为素数时，对任意整数a有a^p≡a (mod p)。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "费马小定理对素数 `p` 和任意整数 `a` 恒有 `a^p ≡ a (mod p)`；当 `gcd(a, p) = 1` 时两边消去 `a` 即得 `a^(p-1) ≡ 1 (mod p)`。"
    },
    {
      "id": 56,
      "origNo": "判断 56",
      "type": "judge",
      "score": 0.5,
      "category": "数论与代数基础",
      "stem": "已知y≡g^x (mod m)求x的离散对数问题，目前最好算法的时间复杂度是亚指数级的。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "一般有限域上的离散对数问题目前已知最优通用求解算法（如数域筛法）的时间复杂度为亚指数级，支撑了公钥体制的计算安全性。"
    },
    {
      "id": 57,
      "origNo": "判断 57",
      "type": "judge",
      "score": 0.5,
      "category": "对称密码体制",
      "stem": "DES采用Feistel网络结构，满足对合性，因此加密和解密可以使用同一个芯片。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "Feistel 网络满足加解密结构对合性，DES 解密与加密流程完全一致，仅需将 16 轮子密钥逆序输入同一芯片即可完成解密。"
    },
    {
      "id": 58,
      "origNo": "判断 58",
      "type": "judge",
      "score": 0.5,
      "category": "对称密码体制",
      "stem": "AES算法的分组长度和密钥长度都是可变的。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "Rijndael 原型分组可变，但正式标准 AES 的分组长度固定为 `128 bit` 不可变，仅密钥长度支持 `128 / 192 / 256 bit`。"
    },
    {
      "id": 59,
      "origNo": "判断 59",
      "type": "judge",
      "score": 0.5,
      "category": "对称密码体制",
      "stem": "同步流密码中密钥流独立于明文，因此对失步敏感但没有差错传播。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "同步流密码的密钥流完全独立于明文与密文，单比特密文差错仅影响对应位明文（无差错传播），但增删比特导致失步后后续解密将全部出错。"
    },
    {
      "id": 60,
      "origNo": "判断 60",
      "type": "judge",
      "score": 0.5,
      "category": "公钥密码体制",
      "stem": "在公钥密码体制中，由公钥及算法描述容易计算出对应的私钥。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "公钥密码体制建立在陷门单向函数之上，核心安全前提就是仅凭公开的公钥和算法描述在计算上不可行推导出私钥。"
    },
    {
      "id": 61,
      "origNo": "判断 61",
      "type": "judge",
      "score": 0.5,
      "category": "公钥密码体制",
      "stem": "Diffie-Hellman密钥交换协议能够有效抵抗中间人攻击。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "基础 Diffie-Hellman 协议没有对双方交换的公开值做身份认证，攻击者可截获并替换为自己的参数实施中间人攻击。"
    },
    {
      "id": 62,
      "origNo": "判断 62",
      "type": "judge",
      "score": 0.5,
      "category": "公钥密码体制",
      "stem": "公钥算法运算量大、速度慢，因此常用于密钥传递而非实时数据加密。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "公钥密码涉及大整数模幂等高复杂度运算，处理速度远慢于对称密码，工程上多用于分发对称会话密钥与数字签名。"
    },
    {
      "id": 63,
      "origNo": "判断 63",
      "type": "judge",
      "score": 0.5,
      "category": "公钥密码体制",
      "stem": "陷门单向函数在不知道陷门信息时求逆困难，知道陷门信息后求逆容易。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "陷门单向函数正向计算容易，在未知秘密陷门信息时求逆计算不可行，一旦掌握陷门信息（如私钥因子）即可高效求逆。"
    },
    {
      "id": 64,
      "origNo": "判断 64",
      "type": "judge",
      "score": 0.5,
      "category": "杂凑函数与消息认证",
      "stem": "MD5算法输出的杂凑值长度为160比特。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "MD5 算法输出的杂凑值长度为 `128` 比特；`160` 比特是 SHA-1 算法的输出长度。"
    },
    {
      "id": 65,
      "origNo": "判断 65",
      "type": "judge",
      "score": 0.5,
      "category": "杂凑函数与消息认证",
      "stem": "SM3算法采用Merkle-Damgård结构，消息分组512比特、输出杂凑值256比特。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "我国商用密码杂凑算法 SM3 采用经典的 Merkle-Damgård 迭代压缩结构，按 `512` 比特分组处理并输出 `256` 比特杂凑值。"
    },
    {
      "id": 66,
      "origNo": "判断 66",
      "type": "judge",
      "score": 0.5,
      "category": "杂凑函数与消息认证",
      "stem": "消息检测码MDC的计算需要收发双方共享密钥。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "消息检测码（MDC）是无密钥的单向杂凑值，无需共享密钥；需要收发双方共享秘密密钥的是消息认证码（MAC）。"
    },
    {
      "id": 67,
      "origNo": "判断 67",
      "type": "judge",
      "score": 0.5,
      "category": "数字签名",
      "stem": "RSA属于确定性数字签名，对同一消息的签名永不变化。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "基本 RSA 签名运算不含随机参数，使用同一私钥对同一消息多次签名得到的结果完全一致，属于确定性数字签名。"
    },
    {
      "id": 68,
      "origNo": "判断 68",
      "type": "judge",
      "score": 0.5,
      "category": "数字签名",
      "stem": "数字签名中，发送方用接收方的私钥对消息进行签名。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "数字签名必须由发送方使用发送方自己的私钥进行签名，接收方使用发送方的公钥验证签名（发送方也不可能持有接收方私钥）。"
    },
    {
      "id": 69,
      "origNo": "判断 69",
      "type": "judge",
      "score": 0.5,
      "category": "数字签名",
      "stem": "不可否认签名要求在有签名者合作的情况下才能验证签名，可防止恶意复制散布。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "不可否认签名要求必须有签名者在线交互合作才能验证签名真伪，可防止数字产品被第三方擅自复制验证与散布，同时通过否认协议防止签名者抵赖。"
    },
    {
      "id": 70,
      "origNo": "判断 70",
      "type": "judge",
      "score": 0.5,
      "category": "密码协议",
      "stem": "在裁决协议中，可信第三方Trent直接参与协议执行的每一步。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "直接参与每一步通信的是仲裁协议中的仲裁者；裁决协议中裁决人 Trent 不参与日常协议步骤，仅在出现纠纷时介入裁断。"
    },
    {
      "id": 71,
      "origNo": "判断 71",
      "type": "judge",
      "score": 0.5,
      "category": "密码协议",
      "stem": "一个人通过执行一系列步骤来完成某项任务，也构成协议。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "协议三要素要求至少有两个或两个以上的参与者共同交互，单人执行一系列步骤仅算个人操作流程，不构成协议。"
    },
    {
      "id": 72,
      "origNo": "判断 72",
      "type": "judge",
      "score": 0.5,
      "category": "PKI与密钥管理",
      "stem": "注册机构RA可以代替CA签发数字证书。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "注册机构（RA）仅负责用户身份审核与注册受理，不持有 CA 签名私钥，不能代替证书机构（CA）签发数字证书。"
    },
    {
      "id": 73,
      "origNo": "判断 73",
      "type": "judge",
      "score": 0.5,
      "category": "PKI与密钥管理",
      "stem": "CA签发证书时对除“CA的签名”字段外的所有字段做HASH得到MDC，再用CA私钥签名。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "CA 签发数字证书时，对除末尾“CA的签名”字段外的全部主体信息做 Hash 生成 MDC，再用 CA 私钥加密（签名）该 MDC 形成证书签名字段。"
    },
    {
      "id": 74,
      "origNo": "判断 74",
      "type": "judge",
      "score": 0.5,
      "category": "PKI与密钥管理",
      "stem": "脱机证书撤销状态检查的三项检查包括有效期检验、证书链验证和序列号未出现在CRL中。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "基于 CRL 的脱机证书有效性检查包含三项核心核验：证书在有效期内、证书链签名验证通过、证书序列号未出现在最新 CRL 撤销列表中。"
    },
    {
      "id": 75,
      "origNo": "判断 75",
      "type": "judge",
      "score": 0.5,
      "category": "PKI与密钥管理",
      "stem": "端到端加密中，消息报头（源/目的地址）不能加密，以明文传送。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "端到端加密中沿途路由器不解密载荷，为使数据包能被中间节点正确选路转发，消息报头（源/目的地址）必须保持明文传输。"
    },
    {
      "id": 76,
      "origNo": "判断 76",
      "type": "judge",
      "score": 0.5,
      "category": "PKI与密钥管理",
      "stem": "会话密钥只在通信的持续范围内有效，通信结束后会被清除。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "会话密钥仅服务于单次通信会话周期，会话结束立即销毁清除，从而大幅缩小密文分析窗口与密钥泄露影响面。"
    },
    {
      "id": 77,
      "origNo": "判断 77",
      "type": "judge",
      "score": 0.5,
      "category": "防火墙与入侵检测",
      "stem": "状态检测防火墙能够在OSI所有7层上对数据包进行过滤。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "传统状态检测防火墙主要工作在网络层和传输层（OSI 第 3~4 层）维护连接状态表，并未在全部 7 层（尤其是深度应用层载荷）进行全面过滤。"
    },
    {
      "id": 78,
      "origNo": "判断 78",
      "type": "judge",
      "score": 0.5,
      "category": "防火墙与入侵检测",
      "stem": "电路级网关只过滤IP头，不检查TCP握手信息。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "F"
      ],
      "explanation": "电路级网关工作在 OSI 会话层，核心机制正是检查 TCP 三次握手（SYN、ACK 及序列号）合法性并中继建立会话连接。"
    },
    {
      "id": 79,
      "origNo": "判断 79",
      "type": "judge",
      "score": 0.5,
      "category": "防火墙与入侵检测",
      "stem": "异常检测基于正常行为描述库，误用检测基于异常行为（入侵特征）描述库。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "异常检测通过比对主体活动是否偏离正常行为描述库来发现未知入侵；误用检测通过匹配已知攻击特征（异常行为描述库）来识别入侵。"
    },
    {
      "id": 80,
      "origNo": "判断 80",
      "type": "judge",
      "score": 0.5,
      "category": "IPSec与VPN",
      "stem": "TLS VPN最大的优点是用户无需安装和配置专门的客户端软件。",
      "options": [
        {
          "id": "T",
          "text": "正确（√）"
        },
        {
          "id": "F",
          "text": "错误（×）"
        }
      ],
      "answer": [
        "T"
      ],
      "explanation": "TLS（SSL）VPN 可直接依托终端通用的标准 Web 浏览器完成安全隧道接入，免除了专用 VPN 客户端的安装与配置维护工作。"
    },
    {
      "id": 81,
      "origNo": "主观 1",
      "type": "short",
      "score": 0.8,
      "category": "安全体系与访问控制",
      "stem": "简述X.800定义的5类安全服务。",
      "standardAnswer": "ITU-T X.800 安全体系结构定义的 5 类安全服务如下：\n1. 认证（鉴别，Authentication）：确认通信实体身份及数据源的真实性；\n2. 访问控制（Access Control）：防止对系统资源的非授权使用；\n3. 数据机密性（保密性，Data Confidentiality）：保护数据免遭非授权泄露与流量分析；\n4. 数据完整性（Data Integrity）：保证收到的数据未遭未授权修改、插入、删除或重放；\n5. 不可否认性（抗抵赖，Non-repudiation）：防止通信发送方或接收方事后否认已发生的消息传输行为。",
      "partialSample": "1. 认证（鉴别）服务：确认通信实体身份与数据源真实性；\n2. 访问控制服务：防止对系统资源的非授权使用；\n3. 数据机密性服务：保护数据免遭非授权泄露；\n4. 数据完整性服务：确保数据未遭非法篡改或重放；\n5. 不可否认性（抗抵赖）服务：防止收发双方事后否认已发生的通信行为。",
      "keypoints": [
        {
          "label": "① 认证（鉴别）与访问控制",
          "weight": 0.4,
          "patterns": [
            /(认证|鉴别)[\s\S]*访问控制|访问控制[\s\S]*(认证|鉴别)/i
          ]
        },
        {
          "label": "② 数据机密性（保密性）",
          "weight": 0.2,
          "patterns": [
            /机密性|保密性/i
          ]
        },
        {
          "label": "③ 数据完整性",
          "weight": 0.2,
          "patterns": [
            /完整性/i
          ]
        },
        {
          "label": "④ 不可否认性（抗抵赖）",
          "weight": 0.2,
          "patterns": [
            /不可否认|抗抵赖|防抵赖/i
          ]
        }
      ],
      "techTokens": [
        "X.800",
        "认证",
        "访问控制",
        "数据机密性",
        "数据完整性",
        "不可否认性"
      ],
      "explanation": "紧扣 X.800 五大安全服务标准术语作答：认证、访问控制、数据机密性、数据完整性、不可否认性。"
    },
    {
      "id": 82,
      "origNo": "主观 2",
      "type": "short",
      "score": 0.8,
      "category": "安全体系与访问控制",
      "stem": "简述X.800定义的8种特定安全机制。",
      "standardAnswer": "X.800 定义的 8 种特定安全机制（可嵌入特定协议层实现安全服务）包括：\n1. 加密（Encipherment）；\n2. 数字签名（Digital Signature）；\n3. 访问控制（Access Control）；\n4. 数据完整性（Data Integrity）；\n5. 认证交换（Authentication Exchange）；\n6. 业务流填充（流量填充，Traffic Padding）；\n7. 路由控制（Routing Control）；\n8. 公证（Notarization）。",
      "partialSample": "1. 加密机制；\n2. 数字签名机制；\n3. 访问控制机制；\n4. 数据完整性机制；\n5. 认证交换机制；\n6. 业务流填充机制；\n7. 路由控制机制；\n8. 公证机制。",
      "keypoints": [
        {
          "label": "① 加密与数字签名机制",
          "weight": 0.25,
          "patterns": [
            /加密[\s\S]*数字签名|数字签名[\s\S]*加密/i
          ]
        },
        {
          "label": "② 访问控制与数据完整性机制",
          "weight": 0.25,
          "patterns": [
            /访问控制[\s\S]*完整性|完整性[\s\S]*访问控制/i
          ]
        },
        {
          "label": "③ 认证交换与业务流填充",
          "weight": 0.25,
          "patterns": [
            /(认证交换|鉴别交换)[\s\S]*(填充)|(填充)[\s\S]*(认证交换|鉴别交换)/i
          ]
        },
        {
          "label": "④ 路由控制与公证机制",
          "weight": 0.25,
          "patterns": [
            /路由控制[\s\S]*公证|公证[\s\S]*路由控制/i
          ]
        }
      ],
      "techTokens": [
        "加密",
        "数字签名",
        "访问控制",
        "数据完整性",
        "认证交换",
        "业务流填充",
        "路由控制",
        "公证"
      ],
      "explanation": "前四项与常见密码服务同名（加密、数字签名、访问控制、数据完整性），后四项专用于通信防护（认证交换、业务流填充、路由控制、公证）。"
    },
    {
      "id": 83,
      "origNo": "主观 3",
      "type": "calc",
      "score": 1,
      "category": "数论与代数基础",
      "stem": "简述欧几里得算法的基本步骤，并用该算法求gcd(1970,1066)。",
      "standardAnswer": "1. 欧几里得算法基本步骤：对正整数 `a, b`，依据 `gcd(a, b) = gcd(b, a mod b)` 反复用除数除以余数做带余除法 `r_{k-1} = q_k × r_k + r_{k+1}`，当余数为 `0` 时，最后一个非零余数即为最大公约数。\n2. 计算 `gcd(1970, 1066)`：\n`1970 = 1 × 1066 + 904`；\n`1066 = 1 × 904 + 162`；\n`904 = 5 × 162 + 94`；\n`162 = 1 × 94 + 68`；\n`94 = 1 × 68 + 26`；\n`68 = 2 × 26 + 16`；\n`26 = 1 × 16 + 10`；\n`16 = 1 × 10 + 6`；\n`10 = 1 × 6 + 4`；\n`6 = 1 × 4 + 2`；\n`4 = 2 × 2 + 0`。\n余数为 0 时最后一个非零余数为 `2`，故 `gcd(1970, 1066) = 2`。",
      "partialSample": "1. 基本步骤：依据 gcd(a, b) = gcd(b, a mod b) 反复进行辗转相除，当余数为 0 时，最后一个非零余数即为最大公约数。\n2. 求 gcd(1970, 1066)：由 1970 与 1066 依次辗转相除得余数 904、162、94、68、26、16、10、6、4、2、0，最后一个非零余数为 2，故 gcd(1970, 1066) = 2。",
      "keypoints": [
        {
          "label": "① 写出辗转相除原理 gcd(a,b)=gcd(b,a mod b) 及终止条件（最后一个非零余数）",
          "weight": 0.3,
          "patterns": [
            /mod|余数[\s\S]*(非零|为\s*0)|辗转相除/i
          ]
        },
        {
          "label": "② 写出前段核心带余除法步骤（904、162、94、68、26）",
          "weight": 0.35,
          "patterns": [
            /904[\s\S]*162[\s\S]*94/i
          ]
        },
        {
          "label": "③ 收敛至余数 0 并得出正确结果 gcd(1970,1066) = 2",
          "weight": 0.35,
          "patterns": [
            /(gcd|\(1970\s*,\s*1066\)|最大公约数|结果|得)[^0-9\n]{0,12}2(\D|$)|=\s*2(\D|$)/i
          ]
        }
      ],
      "techTokens": [
        "gcd(a, b)",
        "a mod b",
        "904",
        "162",
        "94",
        "26",
        "gcd(1970, 1066) = 2"
      ],
      "explanation": "先简述基于 `gcd(a,b)=gcd(b,a mod b)` 直至余数为 0 取最后非零余数的步骤，再逐步列式算至 `4 = 2×2 + 0`，得最大公约数 `2`。"
    },
    {
      "id": 84,
      "origNo": "主观 4",
      "type": "short",
      "score": 0.8,
      "category": "数论与代数基础",
      "stem": "简述中国剩余定理的内容。",
      "standardAnswer": "中国剩余定理（CRT）：设正整数 `n_1, n_2, ..., n_k` 两两互素（即 `i ≠ j` 时 `gcd(n_i, n_j) = 1`），令总模数 `M = n_1 × n_2 × ... × n_k`，且 `M_i = M / n_i`，`M_i^{-1}` 为 `M_i` 模 `n_i` 的乘法逆元（满足 `M_i × M_i^{-1} ≡ 1 (mod n_i)`）。\n则对任意整数 `b_1, b_2, ..., b_k`，一元线性同余方程组 `m ≡ b_i (mod n_i)`（`i = 1, 2, ..., k`）在模 `M` 意义下存在唯一解：\n`m ≡ (b_1 M_1 M_1^{-1} + b_2 M_2 M_2^{-1} + ... + b_k M_k M_k^{-1}) (mod M)`。",
      "partialSample": "1. 前提与定义：设正整数模数 n_1, n_2, …, n_k 两两互素，令总模数 M = ∏n_i，M_i = M / n_i，且 y_i 为 M_i 模 n_i 的乘法逆元；\n2. 定理结论：同余方程组 x ≡ b_i (mod n_i) 在模 M 下存在唯一解 x ≡ ∑(b_i × M_i × y_i) (mod M)。",
      "keypoints": [
        {
          "label": "① 前提条件：各模数 n_1..n_k 两两互素",
          "weight": 0.3,
          "patterns": [
            /两两互素|两两互质|互素|互质/i
          ]
        },
        {
          "label": "② 定义 M = ∏n_i、M_i = M/n_i 及其模 n_i 乘法逆元",
          "weight": 0.35,
          "patterns": [
            /M_i|M\s*\/\s*n|逆元/i
          ]
        },
        {
          "label": "③ 结论：模 M 下有唯一解并给出求和构造式",
          "weight": 0.35,
          "patterns": [
            /唯一解[\s\S]*(mod\s*M|求和|∑|\+)|(mod\s*M)[\s\S]*唯一解/i
          ]
        }
      ],
      "techTokens": [
        "两两互素",
        "M = n_1",
        "M_i = M / n_i",
        "逆元",
        "唯一解",
        "mod M"
      ],
      "explanation": "答出三要素即可拿满：① 模数两两互素；② `M`、`M_i = M/n_i` 与模逆元 `M_i^{-1}` 的定义；③ 模 `M` 下唯一解公式。"
    },
    {
      "id": 85,
      "origNo": "主观 5",
      "type": "short",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "简述流密码与分组密码的主要区别。",
      "standardAnswer": "流密码与分组密码的主要区别如下：\n1. 加密处理单元不同：流密码将明文按单个比特或字节逐位连续转换；分组密码将明文划分为固定长度的分组（如 64 bit 或 128 bit）整块加密。\n2. 记忆性（内部状态）不同：流密码是有记忆密码，输出依赖随时间变化的内部状态与密钥流；分组密码（基本模式）是无记忆变换，在固定密钥下对每个分组做相同的确定性映射。\n3. 设计核心不同：流密码核心是构造高伪随机性的密钥流发生器（如 LFSR）与明文异或；分组密码核心是通过代换与置换实现混淆和扩散（如 Feistel 或 SP 网络）。",
      "partialSample": "1. 处理粒度不同：流密码按比特或字节逐位加密，分组密码将明文划分为固定长度分组整块加密；\n2. 记忆性不同：流密码依赖内部状态属有记忆变换，分组密码在固定密钥下属无记忆变换；\n3. 核心机制不同：流密码靠伪随机密钥流与明文异或，分组密码靠代换与置换实现混淆和扩散。",
      "keypoints": [
        {
          "label": "① 处理粒度差异（逐比特/字节 vs 固定长度分组）",
          "weight": 0.35,
          "patterns": [
            /(比特|字节|逐位)[\s\S]*固定长|固定长[\s\S]*(比特|字节|逐位)/i,
            /逐(位|比特)\s*(vs|与|对比)\s*(定长)?分(块|组)/i
          ]
        },
        {
          "label": "② 记忆性差异（有记忆内部状态 vs 无记忆分组映射）",
          "weight": 0.3,
          "patterns": [
            /记忆|内部状态/i
          ]
        },
        {
          "label": "③ 核心机制差异（密钥流发生器异或 vs 混淆与扩散/Feistel/SP）",
          "weight": 0.35,
          "patterns": [
            /密钥流[\s\S]*(混淆|扩散|Feistel|SP|代换)|(混淆|扩散)[\s\S]*密钥流/i
          ]
        }
      ],
      "techTokens": [
        "逐位",
        "固定长度",
        "有记忆",
        "无记忆",
        "密钥流",
        "混淆",
        "扩散"
      ],
      "explanation": "从“处理粒度（位/字节 vs 定长块）、记忆性（有记忆 vs 无记忆）、核心机制（伪随机密钥流 vs 混淆扩散）”三点对比最清晰。"
    },
    {
      "id": 86,
      "origNo": "主观 6",
      "type": "short",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "简述同步流密码与自同步流密码的区别。",
      "standardAnswer": "同步流密码与自同步流密码的区别如下：\n1. 密钥流生成依赖性：同步流密码的密钥流完全独立于明文和密文消息流；自同步流密码的密钥流生成依赖于密钥以及固定数量的前驱密文字符。\n2. 同步特性：同步流密码要求收发双方保持严格同步，一旦丢失或插入字符导致失步，后续解密将全部失效，需额外重同步机制；自同步流密码在经过固定位数的密文传输后可自动恢复同步。\n3. 差错传播：同步流密码没有差错传播（1 比特密文翻转仅影响对应 1 比特明文）；自同步流密码存在有限位数的差错传播。",
      "partialSample": "1. 密钥流依赖性：同步流密码的密钥流独立于明文和密文，自同步流密码的密钥流依赖于固定数量的前驱密文；\n2. 同步恢复能力：同步流密码失步后须靠额外机制重同步，自同步流密码经固定位数传输后可自动恢复同步；\n3. 差错传播：同步流密码没有差错传播，自同步流密码存在有限位数的差错传播。",
      "keypoints": [
        {
          "label": "① 密钥流是否独立于明文/密文（独立 vs 依赖前驱密文）",
          "weight": 0.35,
          "patterns": [
            /独立于(明文|密文)[\s\S]*(前驱|前面|之前|依赖).*密文/i,
            /独立(于)?明密文[\s\S]*依赖前(驱)?密文/i
          ]
        },
        {
          "label": "② 失步与自同步能力（失步需额外同步 vs 自动恢复同步）",
          "weight": 0.35,
          "patterns": [
            /失步[\s\S]*(自动.*同步|自同步|恢复同步)/i
          ]
        },
        {
          "label": "③ 差错传播对比（无差错传播 vs 有限差错传播）",
          "weight": 0.3,
          "patterns": [
            /(无|没有)差错传播[\s\S]*(有限|存在).*差错传播|差错传播/i
          ]
        }
      ],
      "techTokens": [
        "独立于明文",
        "前驱密文",
        "失步",
        "自动恢复同步",
        "无差错传播",
        "有限位数的差错传播"
      ],
      "explanation": "围绕“密钥流是否依赖历史密文 → 是否可自动重同步 → 有无差错传播”三组对立性质作答。"
    },
    {
      "id": 87,
      "origNo": "主观 7",
      "type": "short",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "简述DES算法加密的三个主要步骤。",
      "standardAnswer": "DES 算法对 64 bit 明文分组加密包含以下三个主要步骤：\n1. 初始置换 `IP`：将输入的 64 位明文按固定置换表重排位置，拆分为左半部分 `L_0` 和右半部分 `R_0`（各 32 位）；\n2. 16 轮相同结构的 Feistel 乘积迭代运算：在第 `i` 轮（`1 ≤ i ≤ 16`）由 48 位轮子密钥 `K_i` 控制轮函数 `f`（含扩展置换 E、子密钥异或、8 个 S 盒非线性压缩代换、P 盒置换），执行 `L_i = R_{i-1}`、`R_i = L_{i-1} ⊕ f(R_{i-1}, K_i)`；\n3. 左右交换与逆初始置换 `IP^{-1}`：第 16 轮结束后交换左右两部分得到 `(R_{16}, L_{16})`，再经逆初始置换 `IP^{-1}` 输出 64 位密文分组。",
      "partialSample": "1. 初始置换 IP：将 64 位输入明文按置换表重排，拆分为左右各 32 位；\n2. 16 轮 Feistel 迭代：在每轮 48 位子密钥控制下经轮函数（含 S 盒代换与 P 盒置换）完成 16 轮迭代运算；\n3. 逆初始置换 IP^-1：第 16 轮后交换左右半部，经逆初始置换输出 64 位密文。",
      "keypoints": [
        {
          "label": "① 初始置换 IP（64 位明文重排并分为左右各 32 位）",
          "weight": 0.3,
          "patterns": [
            /初始置换|\bIP\b/i
          ]
        },
        {
          "label": "② 16 轮 Feistel 迭代变换（子密钥参与轮函数 S 盒/P 盒运算）",
          "weight": 0.4,
          "patterns": [
            /16\s*轮[\s\S]*(迭代|Feistel|子密钥|轮函数)/i
          ]
        },
        {
          "label": "③ 逆初始置换 IP^-1（末轮左右交换后输出 64 位密文）",
          "weight": 0.3,
          "patterns": [
            /逆初始置换|IP\s*\^\s*-1|IP⁻¹/i
          ]
        }
      ],
      "techTokens": [
        "初始置换",
        "IP",
        "16 轮",
        "Feistel",
        "S 盒",
        "逆初始置换",
        "IP^{-1}"
      ],
      "explanation": "首尾对称记住三步：`初始置换 IP` → `16 轮子密钥控制的 Feistel 迭代` → `左右交换与逆初始置换 IP^{-1}`。"
    },
    {
      "id": 88,
      "origNo": "主观 8",
      "type": "short",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "什么是陷门单向函数？它与单向函数有何区别？",
      "standardAnswer": "1. 陷门单向函数定义：是一族带秘密参数（称为“陷门信息”）的可逆函数 `f_k(x)`。对定义域内任意 `x`，正向计算 `y = f_k(x)` 很容易；在不知道陷门信息 `k` 时，由 `y` 求逆计算 `x` 在计算上不可行；但一旦掌握秘密陷门信息 `k`，即可在多项式时间内高效求出 `x = f_k^{-1}(y)`。\n2. 与普通单向函数的区别：普通单向函数对所有人都无法高效求逆（无陷门，适用于单向杂凑函数）；陷门单向函数存在秘密陷门使其对陷门持有者高效可逆（适用于构造公钥密码体制，公钥对应正向函数、私钥对应陷门）。",
      "partialSample": "1. 陷门单向函数定义：正向计算很容易，不知道秘密陷门信息时反向求逆在计算上不可行，但掌握秘密陷门后即可高效求逆的函数。\n2. 与单向函数的区别：普通单向函数无陷门、对任何人皆不可逆（用于单向杂凑），陷门单向函数含秘密陷门使其可逆（用于构造公钥密码）。",
      "keypoints": [
        {
          "label": "① 正向易算且无陷门信息时求逆计算不可行",
          "weight": 0.35,
          "patterns": [
            /正向.*(容易|易)[\s\S]*(不知道|无|没有).*陷门[\s\S]*(困难|不可行)/i,
            /正向.*易.*无陷门.*难/i
          ]
        },
        {
          "label": "② 掌握秘密陷门信息后可高效求逆",
          "weight": 0.35,
          "patterns": [
            /(知道|掌握|拥有|利用).*陷门[\s\S]*(容易|高效|可逆|求出)/i,
            /掌握.*陷门.*(易|可).*求逆/i
          ]
        },
        {
          "label": "③ 指出与普通单向函数的区别（是否存在秘密陷门使其可逆及对应应用场景）",
          "weight": 0.3,
          "patterns": [
            /(普通)?单向函数[\s\S]*(无陷门|不能求逆|不可逆|公钥|杂凑)/i
          ]
        }
      ],
      "techTokens": [
        "正向计算",
        "陷门信息",
        "求逆",
        "计算上不可行",
        "单向函数",
        "公钥密码"
      ],
      "explanation": "突出“无陷门难求逆、有陷门易求逆”的双重属性，并点明普通单向函数对任何人都不可逆。"
    },
    {
      "id": 89,
      "origNo": "主观 9",
      "type": "short",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "简述公钥密码体制的三项主要用途。",
      "standardAnswer": "公钥密码体制的三项主要用途包括：\n1. 加密/解密（数据保密通信）：发送方用接收方的公钥加密消息，接收方用自己的私钥解密，保护数据机密性；\n2. 数字签名（身份认证与抗抵赖）：发送方用自己的私钥对消息摘要签名，验证方用发送方公钥核验，提供完整性、数据源认证与不可否认性；\n3. 密钥交换（密钥分配与协商）：通信双方利用公钥机制（如 Diffie-Hellman 或用公钥加密传输会话密钥）在不安全信道上安全建立共享对称会话密钥。",
      "partialSample": "1. 加密/解密：用接收方公钥加密、私钥解密以保证数据保密通信；\n2. 数字签名：用发送方私钥签名、公钥验证以实现认证与抗抵赖；\n3. 密钥交换：在不安全信道上安全协商或分配对称会话密钥。",
      "keypoints": [
        {
          "label": "① 加密/解密（用接收方公钥加密保证机密性）",
          "weight": 0.34,
          "patterns": [
            /加密.*解密|数据保密|保密通信/i
          ]
        },
        {
          "label": "② 数字签名（用发送方私钥签名提供认证与不可否认性）",
          "weight": 0.33,
          "patterns": [
            /数字签名/i
          ]
        },
        {
          "label": "③ 密钥交换 / 密钥分配（安全协商或传递会话密钥）",
          "weight": 0.33,
          "patterns": [
            /密钥交换|密钥分配|密钥协商|密钥传递/i
          ]
        }
      ],
      "techTokens": [
        "加密/解密",
        "数字签名",
        "密钥交换",
        "公钥",
        "私钥",
        "会话密钥"
      ],
      "explanation": "经典三大用途：加密/解密、数字签名、密钥交换（或密钥分配）。"
    },
    {
      "id": 90,
      "origNo": "主观 10",
      "type": "short",
      "score": 0.8,
      "category": "公钥密码体制",
      "stem": "简述Diffie-Hellman密钥交换协议的基本过程。",
      "standardAnswer": "Diffie-Hellman（DH）密钥交换协议的基本过程如下：\n1. 全局公开参数约定：通信双方 Alice 与 Bob 选定并公开一个大素数 `p` 以及模 `p` 的一个本原根（生成元）`g`；\n2. 生成并交换公开值：Alice 随机选取保密私钥 `x`（`1 < x < p-1`），计算公钥 `X = g^x mod p` 发送给 Bob；Bob 随机选取保密私钥 `y`（`1 < y < p-1`），计算公钥 `Y = g^y mod p` 发送给 Alice；\n3. 独立计算共享密钥：Alice 计算 `K = Y^x mod p`，Bob 计算 `K = X^y mod p`。由于 `(g^y)^x ≡ (g^x)^y ≡ g^(xy) (mod p)`，双方在不传输密钥本身的情况下获得相同的共享会话密钥 `K`。",
      "partialSample": "1. 约定公开参数：通信双方选定并公开大素数 p 与模 p 的本原根 g；\n2. 交换公开值：Alice 选私钥 x 算 X = g^x mod p 发给 Bob，Bob 选私钥 y 算 Y = g^y mod p 发给 Alice；\n3. 计算共享密钥：Alice 算 Y^x mod p，Bob 算 X^y mod p，双方共同得到共享密钥 K = g^(xy) mod p。",
      "keypoints": [
        {
          "label": "① 公开参数：大素数 p 与本原根（生成元）g",
          "weight": 0.25,
          "patterns": [
            /素数[\s`]*p[\s\S]*(原根|本原根|生成元)[\s`（(）)]*g/i
          ]
        },
        {
          "label": "② 各自选私钥 x, y 并交换公钥 X = g^x mod p 与 Y = g^y mod p",
          "weight": 0.4,
          "patterns": [
            /g\s*\^\s*x[\s\S]*g\s*\^\s*y/i
          ]
        },
        {
          "label": "③ 各自幂运算导出相同共享密钥 K = Y^x mod p = X^y mod p = g^(xy) mod p",
          "weight": 0.35,
          "patterns": [
            /(Y\s*\^\s*x|X\s*\^\s*y|g\s*\^\s*\(?xy\)?)[\s\S]*共享.*密钥/i,
            /共享密钥\s*K\s*=\s*g\s*\^\s*\(?xy\)?|g\s*\^\s*\(?xy\)?[\s\S]*mod\s*p/i
          ]
        }
      ],
      "techTokens": [
        "素数 p",
        "本原根",
        "g^x mod p",
        "g^y mod p",
        "Y^x mod p",
        "X^y mod p",
        "共享会话密钥"
      ],
      "explanation": "按“公开 `(p, g)` → 各自选私钥算 `g^x mod p`、`g^y mod p` 互发 → 各自求幂得 `g^(xy) mod p`”三步书写，公式清晰。"
    },
    {
      "id": 91,
      "origNo": "主观 11",
      "type": "short",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "简述单向杂凑函数应满足的三条性质。",
      "standardAnswer": "密码学安全单向杂凑函数 `H(x)` 应满足以下三条核心安全性质（同时具备任意长输入压缩为定长输出且正向易计算的基本特征）：\n1. 单向性（抗原象攻击）：对任意给定的杂凑值 `y`，在计算上不可行找到输入 `x` 使得 `H(x) = y`；\n2. 抗弱碰撞性（抗第二原象攻击）：对任意给定的消息 `x`，在计算上不可行找到另一条不同消息 `x' ≠ x` 使得 `H(x') = H(x)`；\n3. 抗强碰撞性（抗碰撞攻击）：在计算上不可行找到任意一对不同的消息 `(x, x')`（`x ≠ x'`）使得 `H(x) = H(x')`。",
      "partialSample": "1. 单向性（抗原象攻击）：给定杂凑值 y，在计算上无法反推出输入 x 使 H(x) = y；\n2. 抗弱碰撞性（抗第二原象攻击）：给定消息 x，难以找到另一不同消息 x' 使 H(x') = H(x)；\n3. 抗强碰撞性：难以找到任意一对不同消息 (x, x') 使 H(x) = H(x')。",
      "keypoints": [
        {
          "label": "① 单向性（抗原象攻击：给定 y 难求 x 使 H(x)=y）",
          "weight": 0.34,
          "patterns": [
            /单向性|抗原象|原象攻击/i
          ]
        },
        {
          "label": "② 抗弱碰撞性（抗第二原象攻击：给定 x 难找 x'≠x 使 H(x')=H(x)）",
          "weight": 0.33,
          "patterns": [
            /抗弱碰撞|弱碰撞|第二原象/i
          ]
        },
        {
          "label": "③ 抗强碰撞性（抗碰撞攻击：难找任意一对 x≠x' 使 H(x)=H(x')）",
          "weight": 0.33,
          "patterns": [
            /抗强碰撞|强碰撞|任意一对/i
          ]
        }
      ],
      "techTokens": [
        "单向性",
        "抗原象攻击",
        "抗弱碰撞性",
        "抗第二原象攻击",
        "抗强碰撞性",
        "H(x) = H(x')"
      ],
      "explanation": "准确区分“抗原象（单向性）、抗第二原象（抗弱碰撞）、抗强碰撞”三层递进安全性定义。"
    },
    {
      "id": 92,
      "origNo": "主观 12",
      "type": "short",
      "score": 0.8,
      "category": "杂凑函数与消息认证",
      "stem": "简述MAC与MDC的区别及各自构造方法。",
      "standardAnswer": "1. MAC 与 MDC 的核心区别：\n   - 消息检测码 `MDC`（Manipulation Detection Code）运算**无密钥参与**，仅能生成公开摘要以检测篡改，自身需配合加密或数字签名等安全信道保护，否则攻击者可同时替换消息与 MDC；\n   - 消息认证码 `MAC`（Message Authentication Code）运算**有收发双方共享的秘密密钥参与**，无须额外加密即可同时验证数据完整性与数据源真实性。\n2. 各自构造方法：\n   - `MDC` 构造方法：直接采用无密钥单向杂凑算法（基于 Merkle-Damgård 迭代压缩结构或海绵结构，如 `MD5`、`SHA-256`、`SM3`）对消息计算摘要；\n   - `MAC` 构造方法：① 基于杂凑函数融合共享密钥构造（如 `HMAC`）；② 基于分组密码工作模式构造（如 `CBC-MAC`、`CMAC`）。",
      "partialSample": "1. MAC 与 MDC 的区别：\n  ① MAC 有收发双方共享的秘密密钥参与，可直接认证数据源与完整性；\n  ② MDC 无密钥参与，仅生成公开摘要用于检测篡改。\n2. 各自构造方法：\n  ① MDC 直接采用 SHA-256、SM3 等单向杂凑函数构造；\n  ② MAC 采用带密钥杂凑（HMAC）或分组密码（CBC-MAC）构造。",
      "keypoints": [
        {
          "label": "① 密钥与功能区别（MAC 含共享密钥可认证源与完整性；MDC 无密钥）",
          "weight": 0.4,
          "patterns": [
            /MAC[\s\S]*(有密钥|共享.*密钥)[\s\S]*MDC[\s\S]*(无密钥|没有密钥)|MDC[\s\S]*(无密钥|没有密钥)[\s\S]*MAC[\s\S]*(有密钥|共享.*密钥)/i
          ]
        },
        {
          "label": "② MDC 构造方法（无密钥单向杂凑函数 / Merkle-Damgård 结构如 SM3/SHA/MD5）",
          "weight": 0.3,
          "patterns": [
            /MDC[\s\S]*(单向杂凑|Merkle|SM3|SHA|MD5)/i
          ]
        },
        {
          "label": "③ MAC 构造方法（基于带密钥杂凑 HMAC 或基于分组密码 CBC-MAC）",
          "weight": 0.3,
          "patterns": [
            /HMAC|CBC-MAC|分组密码|带密钥.*杂凑/i
          ]
        }
      ],
      "techTokens": [
        "MAC",
        "MDC",
        "共享的秘密密钥",
        "无密钥",
        "Merkle-Damgård",
        "HMAC",
        "CBC-MAC"
      ],
      "explanation": "先对比“有无共享密钥 + 能否独立认证数据源”，再分别给出 MDC（单向 Hash）与 MAC（HMAC / CBC-MAC）的构造路线。"
    },
    {
      "id": 93,
      "origNo": "主观 13",
      "type": "short",
      "score": 0.8,
      "category": "数字签名",
      "stem": "简述数字签名应满足的四项基本要求。",
      "standardAnswer": "一个安全的数字签名体制应满足以下四项基本要求：\n1. 收方条件一（`R1-条件`，不可伪造性）：接收方能够确认或证实发送方的签名，但不能伪造签名；\n2. 发方条件（`S-条件`，发方不可否认性）：发送方发出签名的消息给接收方后，事后不能再否认他所签发的消息；\n3. 收方条件二（`R2-条件`，收方不可否认性）：接收方对已收到的签名消息不能否认（不能抵赖收到或讹称其他内容）；\n4. 第三者仲裁条件：第三者（如仲裁机构/法官）可以确认收发双方之间的消息传送，但不能伪造这一签名传送过程。",
      "partialSample": "1. 接收方能够确认发送方的签名，但不能伪造签名（R1-条件）；\n2. 发送方发出签名消息后，事后不能再否认所签发的消息（S-条件）；\n3. 接收方对已收到的签名消息不能否认（R2-条件）；\n4. 第三方仲裁者可以确认双方的消息传送，但不能伪造签名。",
      "keypoints": [
        {
          "label": "① 收方能确认发方签名但不能伪造（R1-条件）",
          "weight": 0.25,
          "patterns": [
            /(收方|接收方)[\s\S]{0,15}(确认|证实|验证)[\s\S]*不能伪造|R1/i
          ]
        },
        {
          "label": "② 发方发出签名消息后不能再否认（S-条件）",
          "weight": 0.25,
          "patterns": [
            /(发方|发送方)[\s\S]*不能(再|抵赖)?(否认|抵赖)|S-条件/i,
            /(发方|发送方).*不(能)?否认/i
          ]
        },
        {
          "label": "③ 收方对已收到的签名消息不能否认（R2-条件）",
          "weight": 0.25,
          "patterns": [
            /(收方|接收方)[\s\S]*(已收|收到)[\s\S]*不能(否认|抵赖)|R2/i,
            /(收方|接收方).*已收.*不(能)?否认/i
          ]
        },
        {
          "label": "④ 第三者可确认双方消息传送但不能伪造",
          "weight": 0.25,
          "patterns": [
            /(第三者|第三方|仲裁)[\s\S]*确认[\s\S]*不能伪造/i
          ]
        }
      ],
      "techTokens": [
        "R1-条件",
        "S-条件",
        "R2-条件",
        "不能伪造",
        "不能再否认",
        "第三者"
      ],
      "explanation": "该题与单选 33 完全互证：按“收方能验不能伪造（R1）、发方不能否认（S）、收方不能否认已收（R2）、第三者可确认不能伪造”四条作答。"
    },
    {
      "id": 94,
      "origNo": "主观 14",
      "type": "short",
      "score": 0.8,
      "category": "数字签名",
      "stem": "简述数字签名与消息认证的主要区别。",
      "standardAnswer": "数字签名与消息认证（如 MAC）的主要区别如下：\n1. 抗抵赖（不可否认性）能力不同：消息认证仅用于保护收发双方免受第三方篡改或伪造攻击，无法解决通信双方内部的欺骗与抵赖（因收发双方共享对称密钥，接收方也能自行计算出合法 MAC）；数字签名具备法律意义上的不可否认性，可防止发方抵赖或收方自造伪证。\n2. 密钥体制与第三方可验证性不同：消息认证通常采用对称共享密钥，第三方无法在不获知共享密钥的情况下公证是谁生成了认证码；数字签名采用非对称公私钥对，仅签名者持有私钥能签名，任何第三方均可凭公开公钥独立验证并裁决纠纷。",
      "partialSample": "1. 密钥机制不同：消息认证通常使用收发双方共享的对称密钥，数字签名使用非对称体制中签名者独有的私钥；\n2. 抗抵赖能力不同：消息认证仅防外部攻击，不能解决通信双方内部的欺骗与抵赖；数字签名具备不可否认性；\n3. 第三方仲裁不同：数字签名支持第三方凭公开公钥独立验证并裁决纠纷，对称消息认证则不能。",
      "keypoints": [
        {
          "label": "① 消息认证仅防外部第三方攻击，不能解决收发双方内部欺骗与抵赖",
          "weight": 0.35,
          "patterns": [
            /(内部|双方)[\s\S]*(欺骗|抵赖|否认)|不可否认性/i
          ]
        },
        {
          "label": "② 密钥机制差异（消息认证基于共享对称密钥 vs 数字签名基于签名者独有私钥）",
          "weight": 0.35,
          "patterns": [
            /共享.*密钥[\s\S]*私钥|对称[\s\S]*非对称/i,
            /对称(密)?钥[\s\S]*私钥/i
          ]
        },
        {
          "label": "③ 第三方公开验证与仲裁能力（数字签名支持第三方凭公钥独立验证仲裁）",
          "weight": 0.3,
          "patterns": [
            /(第三方|第三者|仲裁)[\s\S]*(公钥|验证|裁决)/i,
            /第三方.*公钥.*仲裁/i
          ]
        }
      ],
      "techTokens": [
        "消息认证",
        "共享对称密钥",
        "不可否认性",
        "私钥",
        "公钥",
        "第三方"
      ],
      "explanation": "核心抓住“对称共享密钥导致收方也能伪造故无法防内部抵赖” vs “非对称私钥唯一持有支持第三方公开验证与抗抵赖”。"
    },
    {
      "id": 95,
      "origNo": "主观 15",
      "type": "short",
      "score": 0.8,
      "category": "密码协议",
      "stem": "简述协议的三要素，并说明仲裁协议与裁决协议在第三方参与方式上的区别。",
      "standardAnswer": "1. 协议的三要素：\n   - 协议自始至终是一个有序的过程（每一步必须依次执行，前一步未完成不得执行后一步）；\n   - 协议至少需要两个或两个以上的参与者；\n   - 通过执行协议必须能够完成某项明确的任务。\n2. 仲裁协议与裁决协议在第三方参与方式上的区别：\n   - **仲裁协议**：可信第三方（仲裁者）**直接实时参与**协议执行的每一步通信，所有关键消息经仲裁者中转或监督，能事前防止欺骗发生，但第三方通信与计算负担重；\n   - **裁决协议**：可信第三方（裁决人）**不直接参与**常规协议执行步骤，双方自行直接交互；仅在事后发生纠纷时，双方将证据提交给裁决人由其公正裁断（不能事前防止欺骗，但可事后追责）。",
      "partialSample": "1. 协议的三要素：\n  ① 协议自始至终是一个有序的过程；\n  ② 协议至少需要两个参与者；\n  ③ 执行协议必须能完成某项明确的任务。\n2. 第三方参与方式的区别：\n  ① 仲裁协议：仲裁者直接全程参与协议执行的每一步，可事前防止欺骗；\n  ② 裁决协议：裁决人不直接参与常规执行，仅在发生纠纷时凭证据进行事后裁决。",
      "keypoints": [
        {
          "label": "① 完整答出协议三要素（有序过程、至少两个参与者、完成某项任务）",
          "weight": 0.4,
          "patterns": [
            /有序[\s\S]*两个.*参与者[\s\S]*完成.*任务/i,
            /有序[\s\S]*(2|两).*参与[\s\S]*完成任务/i
          ]
        },
        {
          "label": "② 仲裁协议：仲裁者直接参与协议执行的每一步",
          "weight": 0.3,
          "patterns": [
            /仲裁[\s\S]*(直接参与|每一步|全程参与)/i
          ]
        },
        {
          "label": "③ 裁决协议：裁决人不直接参与常规执行，仅在发生纠纷时凭证据事后裁决",
          "weight": 0.3,
          "patterns": [
            /裁决[\s\S]*(不直接参与|纠纷|争议)[\s\S]*(证据|裁决|裁断)/i
          ]
        }
      ],
      "techTokens": [
        "有序的过程",
        "两个参与者",
        "完成某项任务",
        "仲裁协议",
        "裁决协议",
        "发生纠纷"
      ],
      "explanation": "与单选 34、35 及判断 70、71 完全互证：先列三要素，再对比第三方“全程实时介入（仲裁）”与“日常不介入、纠纷时事后凭据裁断（裁决）”。"
    },
    {
      "id": 96,
      "origNo": "主观 16",
      "type": "short",
      "score": 0.8,
      "category": "密码协议",
      "stem": "简述安全协议按功能分类的三种类型。",
      "standardAnswer": "安全协议（密码协议）按所实现的安全功能主要划分为以下三种类型：\n1. 密钥建立（密钥交换 / 密钥分配）协议：在通信实体间安全生成、分发或协商共享会话密钥（如 Diffie-Hellman 协议、大嘴青蛙协议）；\n2. 认证协议（身份认证与消息认证协议）：用于确认通信对端真实身份及消息新鲜性、完整性，防止假冒与重放；\n3. 认证与密钥建立（认证密钥协商）协议（注：部分教材亦将第三类归纳为电子商务/应用层专门安全协议，如电子支付 SET、公平交换与秘密分拆协议，实际传输协议如 Needham-Schroeder、Kerberos、IKE/TLS 同时融合身份认证与密钥协商两项功能）。",
      "partialSample": "1. 密钥建立（密钥交换/分配）协议：用于在通信双方间安全生成或协商会话密钥；\n2. 身份认证协议：用于确认通信对端的真实身份及消息新鲜性；\n3. 认证与密钥建立组合协议：在单套协议中同时完成身份认证与共享会话密钥协商（如 Kerberos、IKE）。",
      "keypoints": [
        {
          "label": "① 密钥建立 / 密钥交换（密钥分配）协议",
          "weight": 0.34,
          "patterns": [
            /密钥(建立|交换|分配|协商|管理)[\s\S]{0,25}协议/i
          ]
        },
        {
          "label": "② 认证协议（身份认证 / 鉴别协议）",
          "weight": 0.33,
          "patterns": [
            /(身份)?(认证|鉴别)协议/i
          ]
        },
        {
          "label": "③ 认证与密钥建立组合协议（或电子商务/应用安全协议）",
          "weight": 0.33,
          "patterns": [
            /认证(与|和)密钥(建立|交换|协商)|(密钥建立|密钥协商)(与|和)认证|(电子商务|应用层?专门|公平交换).*协议/i
          ]
        }
      ],
      "techTokens": [
        "密钥建立",
        "密钥交换",
        "认证协议",
        "认证与密钥建立",
        "Kerberos",
        "IKE"
      ],
      "explanation": "标准三分类为：① 密钥建立（交换/分配）协议；② 认证协议；③ 认证与密钥建立结合协议。"
    },
    {
      "id": 97,
      "origNo": "主观 17",
      "type": "short",
      "score": 0.8,
      "category": "密码协议",
      "stem": "简述对密码协议的四类攻击。",
      "standardAnswer": "针对密码协议的常见攻击主要分为以下四类：\n1. 被动攻击（窃听攻击）：攻击者仅在信道上监听并记录协议交互消息进行密码与流量分析，不篡改或干扰协议正常执行（对应仅已知协议/密文消息的窃听）；\n2. 主动攻击（外部篡改/伪造/中断）：攻击者主动介入通信信道，通过截获、篡改、删除、伪造消息或实施中间人攻击改变协议流向；\n3. 重放与并行会话（交错）攻击：攻击者截获先前合法协议执行过的旧消息在后续会话中重放，或在多个并发会话间交错拼接消息（反射攻击、类型缺陷攻击）骗取认证；\n4. 协议内部合法参与者的欺骗攻击：协议的一方（或合谋方）虽为合法主体，但背离诚实约定企图欺骗对方或事后抵赖。",
      "partialSample": "1. 被动攻击：仅在信道上窃听记录协议消息并进行流量分析；\n2. 主动攻击：外部攻击者主动截获、篡改、伪造消息或实施中间人攻击；\n3. 重放与并行会话交错攻击：截获旧消息重放，或在多会话间交错拼接消息骗取认证；\n4. 内部参与者欺骗攻击：合法参与方背离诚实约定企图欺骗对方或事后抵赖。",
      "keypoints": [
        {
          "label": "① 被动攻击（窃听协议消息与流量分析）",
          "weight": 0.25,
          "patterns": [
            /被动攻击|窃听/i
          ]
        },
        {
          "label": "② 主动攻击（篡改、伪造、假冒、中间人攻击）",
          "weight": 0.25,
          "patterns": [
            /主动攻击|中间人|篡改.*伪造/i
          ]
        },
        {
          "label": "③ 重放攻击与并行会话 / 交错攻击",
          "weight": 0.25,
          "patterns": [
            /重放|并行会话|交错攻击/i
          ]
        },
        {
          "label": "④ 内部参与者欺骗攻击（或选择协议/类型缺陷攻击）",
          "weight": 0.25,
          "patterns": [
            /(内部|参与者).*欺骗|选择协议|类型缺陷/i
          ]
        }
      ],
      "techTokens": [
        "被动攻击",
        "主动攻击",
        "重放",
        "并行会话",
        "中间人攻击",
        "欺骗攻击"
      ],
      "explanation": "涵盖外部被动窃听、外部主动篡改/中间人、协议逻辑层的重放与并行交错攻击，以及协议内部不诚实参与者的欺骗攻击四个维度。"
    },
    {
      "id": 98,
      "origNo": "主观 18",
      "type": "short",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "简述PKI的六大组成部分。",
      "standardAnswer": "公钥基础设施（PKI）的六大组成部分如下：\n1. 证书机构 `CA`（Certification Authority）：PKI 的核心信任实体，负责签发、管理与撤销数字证书；\n2. 注册机构 `RA`（Registration Authority）：负责审核申请者真实身份并受理证书注册或撤销申请；\n3. 证书发布库（目录服务器，如 LDAP）：集中或分布式存储并发布数字证书及证书撤销列表（CRL）供用户查询；\n4. 密钥备份与恢复系统：对用户的**加密密钥**进行安全备份与恢复（签名私钥不备份）；\n5. 证书撤销处理系统：处理私钥泄露或身份变更时的证书作废与状态查询（如 `CRL`、`OCSP`）；\n6. `PKI` 应用接口系统：为上层各类安全应用提供标准化的密码服务与证书调用接口（API）。",
      "partialSample": "1. 证书机构（CA）：负责签发、管理与撤销数字证书；\n2. 注册机构（RA）：负责审核申请者的真实身份；\n3. 证书发布库：采用目录服务存储并发布证书与撤销列表；\n4. 密钥备份与恢复系统：安全备份并恢复用户的加密密钥；\n5. 证书撤销处理系统：通过 CRL 或 OCSP 处理作废证书；\n6. PKI 应用接口：为上层应用提供标准化的证书与密码调用接口。",
      "keypoints": [
        {
          "label": "① 证书机构 CA 与注册机构 RA",
          "weight": 0.3,
          "patterns": [
            /(证书机构|CA)[\s\S]*(注册机构|RA)|(注册机构|RA)[\s\S]*(证书机构|CA)/i
          ]
        },
        {
          "label": "② 证书发布库（目录服务）",
          "weight": 0.2,
          "patterns": [
            /证书发布库|目录服务|证书库/i
          ]
        },
        {
          "label": "③ 密钥备份与恢复系统",
          "weight": 0.25,
          "patterns": [
            /密钥备份(与|和)?恢复/i
          ]
        },
        {
          "label": "④ 证书撤销系统（CRL/OCSP）与 PKI 应用接口",
          "weight": 0.25,
          "patterns": [
            /(撤销|CRL|OCSP)[\s\S]*(应用接口|API)|(应用接口|API)[\s\S]*(撤销|CRL|OCSP)/i
          ]
        }
      ],
      "techTokens": [
        "CA",
        "RA",
        "证书发布库",
        "密钥备份与恢复",
        "证书撤销",
        "PKI 应用接口"
      ],
      "explanation": "结合单选 39、40 记忆六大组件：CA、RA、证书发布库、密钥备份与恢复、证书撤销系统、PKI 应用接口。"
    },
    {
      "id": 99,
      "origNo": "主观 19",
      "type": "short",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "简述数字证书的验证原理。",
      "standardAnswer": "数字证书的验证原理包含签名真伪完整性核验与状态有效性核验：\n1. 签发构造基础：CA 签发证书时，对除末尾“CA 的签名”字段外的所有证书主体字段计算单向杂凑值 `MDC`，再用 CA 私钥对 `MDC` 签名写入证书签名字段。\n2. 状态与有效期检查：验证者检查当前时间处于证书有效期内，并通过 `CRL`（证书撤销列表）或 `OCSP` 确认该证书序列号未被撤销。\n3. 签名与杂凑比对验证：验证者获取签发该证书的合法 CA 公钥，解密“CA 的签名”字段还原出原始摘要 `MDC`；同时使用相同杂凑算法对证书除签名字段外的主体内容重新计算摘要 `MDC'`。若 `MDC' = MDC`，则证实证书确由该 CA 签发且主体身份与公钥绑定信息完整未遭篡改。",
      "partialSample": "1. 检查状态：核实当前时间处于证书有效期内，并通过 CRL 或 OCSP 确认证书未被撤销；\n2. 验证签名：使用签发该证书的 CA 公钥解密签名字段，还原出原始杂凑值 MDC；\n3. 重算比对：对除签名外的证书主体重新计算杂凑值 MDC'，若与原 MDC 一致则证书合法完整。",
      "keypoints": [
        {
          "label": "① 检查证书有效期及撤销状态（未出现在 CRL 中或经 OCSP 验证有效）",
          "weight": 0.3,
          "patterns": [
            /有效期[\s\S]*(CRL|OCSP|撤销)|(CRL|OCSP|撤销)[\s\S]*有效期/i
          ]
        },
        {
          "label": "② 用 CA 公钥解密/验证“CA 的签名”字段还原出原始杂凑值 MDC",
          "weight": 0.35,
          "patterns": [
            /CA\s*的?公钥[\s\S]*(解密|验证|还原)[\s\S]*(MDC|杂凑|摘要|签名)/i
          ]
        },
        {
          "label": "③ 对除签名外主体字段重算杂凑值 MDC' 并与原 MDC 比对一致",
          "weight": 0.35,
          "patterns": [
            /(重新计算|重算)[\s\S]*(MDC|杂凑|摘要)[\s\S]*(比对|相等|一致|=)/i
          ]
        }
      ],
      "techTokens": [
        "CA 公钥",
        "MDC",
        "有效期",
        "CRL",
        "OCSP",
        "CA 的签名"
      ],
      "explanation": "与单选 42、判断 73、74 串联作答：① 查有效期与 CRL 未撤销；② 用 CA 公钥解出原 `MDC`；③ 对除签名外字段重算 `MDC'` 比对相等。"
    },
    {
      "id": 100,
      "origNo": "主观 20",
      "type": "short",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "简述网络加密的四种方式，并指出端到端加密的特点与缺点。",
      "standardAnswer": "1. 网络加密的四种方式：\n   ① 链路加密；② 节点加密；③ 端到端加密；④ 混合加密（链路加密与端到端加密相结合）。\n2. 端到端加密的特点：\n   数据在发送源主机（应用层或传输层）完成加密，全程以密文形式穿过所有中间路由节点，直至目的终端才解密；中间节点无需配备密码机，即使中间节点不可信也不会泄露报文正文，硬件成本低、用户可控性强。\n3. 端到端加密的主要缺点：\n   为使沿途中间路由节点能够正确选路转发，消息报头（源/目的地址与路由控制信息）不能加密而必须以明文传送，因此**不能防止业务流分析攻击**。",
      "partialSample": "1. 网络加密的四种方式：包括链路加密、节点加密、端到端加密和混合加密。\n2. 端到端加密的特点与缺点：\n  ① 特点：数据在发送源端加密、目的端才解密，中间路由节点全程传输密文且无需密码设备；\n  ② 缺点：消息报头（源目地址）必须明文传输以供中间节点选路，因此不能防止业务流量分析攻击。",
      "keypoints": [
        {
          "label": "① 完整列出四种网络加密方式（链路、节点、端到端、混合加密）",
          "weight": 0.35,
          "patterns": [
            /链路加密[\s\S]*节点加密[\s\S]*端到端加密[\s\S]*混合加密/i,
            /链路.*节点.*端到端.*混合加密/i
          ]
        },
        {
          "label": "② 端到端加密特点（源端加密目的端解密、中间节点全程密文且无需密码设备）",
          "weight": 0.35,
          "patterns": [
            /(源端|源主机|发送端|发送方)[\s\S]{0,30}加密[\s\S]*(目的|接收)[\s\S]{0,15}解密|中间(路由)?节点[\s\S]*(密文|不解密|无需.*密码)/i
          ]
        },
        {
          "label": "③ 端到端加密缺点（报头/源目的地址须明文传输，不能防止业务流分析攻击）",
          "weight": 0.3,
          "patterns": [
            /(报头|地址).*明文[\s\S]*流(量)?分析|不能防.*流(量)?分析/i
          ]
        }
      ],
      "techTokens": [
        "链路加密",
        "节点加密",
        "端到端加密",
        "混合加密",
        "消息报头",
        "业务流分析"
      ],
      "explanation": "第四种方式是把链路与端到端结合的“混合加密”；端到端缺点与单选 45、判断 75 完全一致（报头明文 → 无法防业务流分析）。"
    },
    {
      "id": 101,
      "origNo": "主观 21",
      "type": "short",
      "score": 0.8,
      "category": "PKI与密钥管理",
      "stem": "简述密钥的层次结构，按从高到低列出5种密钥。",
      "standardAnswer": "密钥管理采用分层保护原则（高层密钥仅用于加密保护或派生下一层密钥，不直接加密业务数据）。按安全层级从高到低依次为以下 5 种密钥：\n1. **基本密钥**（最高层根基密钥，用于导出或保护主机主密钥）；\n2. **主机主密钥**（驻留于主机/硬件安全模块物理安全区内，保护下层密钥加密密钥）；\n3. **密钥加密密钥**（次主密钥 / KEK，在密钥分发传输中专门加密保护会话密钥）；\n4. **会话密钥**（单次通信会话持续期内使用的临时密钥，会话结束即销毁）；\n5. **工作密钥**（最底层直接对具体业务数据块执行加解密或计算 MAC 的业务密钥，更新最频繁）。",
      "partialSample": "1. 密钥层次结构原理：采用分层保护思想，高层密钥仅用于加密保护下层密钥，只有最底层密钥才直接加密业务数据。\n2. 从高到低的 5 种密钥：依次为 ① 基本密钥、② 主机主密钥、③ 密钥加密密钥、④ 会话密钥、⑤ 工作密钥。",
      "keypoints": [
        {
          "label": "① 列出全部 5 种密钥名称（基本密钥、主机主密钥、密钥加密密钥、会话密钥、工作密钥）",
          "weight": 0.45,
          "patterns": [
            /基本密钥[\s\S]*主机主密钥[\s\S]*密钥加密密钥[\s\S]*会话密钥[\s\S]*工作密钥/i
          ]
        },
        {
          "label": "② 严格满足从高到低的层级先后顺序",
          "weight": 0.3,
          "patterns": [
            /基本密钥[\s\S]{0,80}主机主密钥[\s\S]{0,80}密钥加密密钥[\s\S]{0,100}会话密钥[\s\S]{0,100}工作密钥/i
          ]
        },
        {
          "label": "③ 说明分层保护思想（高层保护下层、底层直接加密数据且生命周期最短）",
          "weight": 0.25,
          "patterns": [
            /(高层|上层)[\s\S]{0,20}保护[\s\S]{0,20}(下层|低层)|分层保护|加密保护/i
          ]
        }
      ],
      "techTokens": [
        "基本密钥",
        "主机主密钥",
        "密钥加密密钥",
        "会话密钥",
        "工作密钥"
      ],
      "explanation": "与单选 44 完全互证，严格按“基本密钥 → 主机主密钥 → 密钥加密密钥 → 会话密钥 → 工作密钥”自上而下顺序作答。"
    },
    {
      "id": 102,
      "origNo": "主观 22",
      "type": "short",
      "score": 0.8,
      "category": "防火墙与入侵检测",
      "stem": "简述防火墙必须满足的三项要求及默认规则。",
      "standardAnswer": "1. 防火墙必须满足的三项基本要求（设计准则）：\n   ① 内部网络和外部网络之间的**所有数据流必须经过防火墙**（物理与逻辑上的唯一必经关卡，无旁路）；\n   ② **只有符合安全策略的数据流**才能被允许通过防火墙；\n   ③ **防火墙自身必须具有极高的可靠性与抗渗透能力**（即防火墙系统本身对入侵免疫）。\n2. 防火墙的两类默认规则：\n   - **默认拒绝策略**（白名单原则）：凡是未被安全规则显式允许的通信一律禁止（安全性高，工程首选）；\n   - **默认允许策略**（黑名单原则）：凡是未被安全规则显式禁止的通信一律放行（易漏防未知威胁）。",
      "partialSample": "1. 必须满足的三项要求：\n  ① 内外网间所有数据流必须经过防火墙；\n  ② 只有符合安全策略的数据流才能通过；\n  ③ 防火墙自身必须对渗透攻击免疫。\n2. 两类默认规则：\n  ① 默认拒绝：凡未被明确允许的通信一律禁止（安全性高）；\n  ② 默认允许：凡未被明确禁止的通信一律放行。",
      "keypoints": [
        {
          "label": "① 要求一与二：内外网所有数据流必经防火墙，且仅符合安全策略的数据流可通过",
          "weight": 0.4,
          "patterns": [
            /所有数据流.*经过防火墙[\s\S]*安全策略|安全策略[\s\S]*所有数据流.*经过/i,
            /流量必经[\s\S]*安全策略/i
          ]
        },
        {
          "label": "② 要求三：防火墙自身对渗透免疫（自身高度安全不可被攻破）",
          "weight": 0.3,
          "patterns": [
            /自身[\s\S]*(免疫|安全|不可.*侵入|抗渗透|可靠)/i
          ]
        },
        {
          "label": "③ 说明默认规则（默认拒绝“未显式允许即禁止”与默认允许“未显式禁止即允许”）",
          "weight": 0.3,
          "patterns": [
            /默认拒绝|未被?(显式|明确)?允许.*禁止/i
          ]
        }
      ],
      "techTokens": [
        "所有数据流",
        "安全策略",
        "渗透免疫",
        "默认拒绝",
        "默认允许"
      ],
      "explanation": "三项硬准则（所有流量必经、仅合规流量放行、自身抗渗透免疫）+ 默认规则（默认拒绝 vs 默认允许，推荐默认拒绝）。"
    },
    {
      "id": 103,
      "origNo": "主观 23",
      "type": "short",
      "score": 0.8,
      "category": "防火墙与入侵检测",
      "stem": "简述静态包过滤防火墙与电路级网关的主要区别。",
      "standardAnswer": "静态包过滤防火墙与电路级网关的主要区别如下：\n1. 工作 OSI 层次不同：静态包过滤工作在 **OSI 网络层**（兼顾传输层端口号）；电路级网关工作在 **OSI 会话层**。\n2. 状态与握手检查深度不同：静态包过滤孤立地逐包检查 IP 头与 TCP/UDP 头（源/目的 IP、端口、标志位），不跟踪会话上下文状态，易受伪造包与碎片攻击；电路级网关除基本包过滤外，还严格检查 **TCP 握手信息（SYN、ACK 标志）及序列号合法性**，维护活动会话表。\n3. 连接转发方式不同：静态包过滤直接路由转发原始数据包，内外网主机直接建立连接；电路级网关截断内外网直连，由网关作为会话中继代理将内网连接与外网连接拼接为虚电路，隐藏内网拓扑。",
      "partialSample": "1. 工作层次不同：静态包过滤工作在网络层，电路级网关工作在会话层；\n2. 检查机制不同：静态包过滤孤立逐包查 IP 与端口，电路级网关还严格检查 TCP 握手（SYN/ACK）与序列号合法性；\n3. 连接方式不同：静态包过滤直接路由转发数据包，电路级网关建立虚电路充当会话中继代理以隐藏内网。",
      "keypoints": [
        {
          "label": "① 工作层次对比（静态包过滤在网络层 vs 电路级网关在会话层）",
          "weight": 0.35,
          "patterns": [
            /网络层[\s\S]*会话层|会话层[\s\S]*网络层/i
          ]
        },
        {
          "label": "② 检查机制对比（孤立逐包过滤 IP/端口 vs 检查 TCP 握手 SYN/ACK 与序列号合法性）",
          "weight": 0.35,
          "patterns": [
            /(SYN|ACK|握手|序列号)/i
          ]
        },
        {
          "label": "③ 连接方式对比（直接路由转发数据包 vs 建立会话层虚电路中继、隐藏内网主机直连）",
          "weight": 0.3,
          "patterns": [
            /中继|虚电路|代理|隐藏内网/i
          ]
        }
      ],
      "techTokens": [
        "网络层",
        "会话层",
        "SYN",
        "ACK",
        "序列号",
        "虚电路",
        "中继"
      ],
      "explanation": "结合单选 47 与判断 78 作答：网络层 vs 会话层；孤立查五元组 vs 检查 TCP 握手 SYN/ACK 及序列号；直接转发 vs 会话中继。"
    },
    {
      "id": 104,
      "origNo": "主观 24",
      "type": "short",
      "score": 0.8,
      "category": "防火墙与入侵检测",
      "stem": "简述异常检测与误用检测的原理差异。",
      "standardAnswer": "入侵检测系统（IDS）中异常检测与误用检测的原理差异如下：\n1. **异常检测**（Anomaly Detection，基于行为）：\n   - 原理：先通过统计学习建立用户或系统的**正常行为描述库**（正常基线轮廓），运行时将当前观测活动与正常轮廓比对，若偏离程度超过阈值即判定为入侵；\n   - 优缺点：无需预先知道攻击签名，**能检测未知的新型（零日）攻击**，但正常行为建模难、**误报率较高**。\n2. **误用检测**（Misuse Detection，基于特征/签名）：\n   - 原理：预先收集已知攻击模式建立**异常行为（入侵特征/攻击签名）描述库**，将待检网络包或日志与特征库进行模式匹配，命中特征即报警；\n   - 优缺点：对已知攻击**检测准确率高、误报率低**，但**无法检测特征库以外的未知新型攻击**（漏报未知攻击，需持续更新特征库）。",
      "partialSample": "1. 异常检测：基于系统正常行为描述库，偏离正常阈值即判为入侵，能发现未知攻击但误报率较高；\n2. 误用检测：基于已知入侵特征描述库进行匹配，对已知攻击准确率高、误报率低，但无法检测未知攻击。",
      "keypoints": [
        {
          "label": "① 异常检测原理：基于正常行为描述库（基线），偏离正常阈值即判为异常",
          "weight": 0.3,
          "patterns": [
            /异常检测[\s\S]*正常行为/i
          ]
        },
        {
          "label": "② 误用检测原理：基于异常行为/已知入侵特征描述库，命中攻击特征即报警",
          "weight": 0.3,
          "patterns": [
            /误用检测[\s\S]*(异常行为|入侵特征|攻击特征|特征库)/i
          ]
        },
        {
          "label": "③ 检测未知攻击与误报/漏报对比（异常检测可发现未知攻击但误报高；误用检测准确误报低但难防未知攻击）",
          "weight": 0.4,
          "patterns": [
            /未知.*攻击[\s\S]*误报|误报[\s\S]*未知.*攻击/i
          ]
        }
      ],
      "techTokens": [
        "异常检测",
        "正常行为描述库",
        "误用检测",
        "入侵特征",
        "未知的新型",
        "误报率"
      ],
      "explanation": "先按判断 79 原话答准知识库基石（异常检测建“正常行为库”，误用检测建“入侵特征库”），再对比“未知攻击检出能力”与“误报/漏报率”。"
    },
    {
      "id": 105,
      "origNo": "主观 25",
      "type": "short",
      "score": 0.8,
      "category": "IPSec与VPN",
      "stem": "简述IPSec的三个组成协议及其功能。",
      "standardAnswer": "IPSec 协议簇主要由以下三个核心协议组成：\n1. **认证头协议 `AH`**（Authentication Header）：为 IP 数据包提供无连接的数据完整性校验、数据源身份认证以及抗重放攻击保护，但**不提供数据加密（机密性）服务**；\n2. **封装安全载荷协议 `ESP`**（Encapsulating Security Payload）：提供数据机密性（加密保护），并可同时（可选）提供数据源认证、数据完整性校验与抗重放保护；\n3. **因特网密钥交换协议 `IKE`**（Internet Key Exchange）：在通信双方之间完成身份认证、自动协商建立与维护安全关联（`SA`），并安全动态地生成和分发 AH/ESP 所需的会话密钥。",
      "partialSample": "1. 认证头协议（AH）：提供数据源认证、数据完整性与抗重放保护，但不提供数据加密；\n2. 封装安全载荷协议（ESP）：提供数据加密（机密性）以及可选的认证与完整性保护；\n3. 因特网密钥交换协议（IKE）：负责身份认证、自动协商安全关联（SA）并动态分发密钥。",
      "keypoints": [
        {
          "label": "① AH（认证头）：提供数据源认证、完整性与抗重放，不提供加密",
          "weight": 0.34,
          "patterns": [
            /\bAH\b[\s\S]*(认证|完整性)[\s\S]*不.*加密/i
          ]
        },
        {
          "label": "② ESP（封装安全载荷）：提供数据加密（机密性）及可选认证完整性",
          "weight": 0.33,
          "patterns": [
            /\bESP\b[\s\S]*(加密|机密性)/i
          ]
        },
        {
          "label": "③ IKE（因特网密钥交换）：自动协商安全关联 SA 并交换/分发密钥",
          "weight": 0.33,
          "patterns": [
            /\bIKE\b[\s\S]*(密钥|安全关联|\bSA\b)/i
          ]
        }
      ],
      "techTokens": [
        "AH",
        "ESP",
        "IKE",
        "不提供数据加密",
        "机密性",
        "SA"
      ],
      "explanation": "紧扣三大组件：`AH`（只认证不加密）、`ESP`（既加密又可认证）、`IKE`（协商 SA 与动态交换密钥）。"
    },
    {
      "id": 106,
      "origNo": "主观 26",
      "type": "calc",
      "score": 1,
      "category": "数论与代数基础",
      "stem": "用中国剩余定理解同余方程组：m≡2 (mod 3)，m≡3 (mod 5)，m≡2 (mod 7)。要求写出求解过程。",
      "standardAnswer": "解：已知模数 `n_1 = 3, n_2 = 5, n_3 = 7` 两两互素，`b_1 = 2, b_2 = 3, b_3 = 2`。\n1. 计算总模数与各 `M_i`：\n   `M = 3 × 5 × 7 = 105`；\n   `M_1 = 105 / 3 = 35`，`M_2 = 105 / 5 = 21`，`M_3 = 105 / 7 = 15`。\n2. 求各 `M_i` 模 `n_i` 的乘法逆元 `M_i^{-1}`：\n   `35 ≡ 2 (mod 3)`，由 `2 × 2 = 4 ≡ 1 (mod 3)` 得 `M_1^{-1} = 2`；\n   `21 ≡ 1 (mod 5)`，得 `M_2^{-1} = 1`；\n   `15 ≡ 1 (mod 7)`，得 `M_3^{-1} = 1`。\n3. 代入中国剩余定理公式合成：\n   `m ≡ b_1 M_1 M_1^{-1} + b_2 M_2 M_2^{-1} + b_3 M_3 M_3^{-1}`\n   `  = 2 × 35 × 2 + 3 × 21 × 1 + 2 × 15 × 1`\n   `  = 140 + 63 + 30 = 233 ≡ 23 (mod 105)`。\n验算：`23 = 7×3 + 2 ≡ 2 (mod 3)`，`23 = 4×5 + 3 ≡ 3 (mod 5)`，`23 = 3×7 + 2 ≡ 2 (mod 7)`，成立。故解为 `m ≡ 23 (mod 105)`（最小非负整数解为 `23`）。",
      "partialSample": "1. 计算模数：M = 3×5×7 = 105，得 M_1 = 35、M_2 = 21、M_3 = 15；\n2. 求逆元与求和：各乘法逆元依次为 2、1、1，求和得 2×35×2 + 3×21×1 + 2×15×1 = 140 + 63 + 30 = 233；\n3. 取模化简：233 mod 105 = 23，故方程组通解为 m ≡ 23 (mod 105)。",
      "keypoints": [
        {
          "label": "① 算出 M = 105 及 M_1 = 35, M_2 = 21, M_3 = 15",
          "weight": 0.3,
          "patterns": [
            /105[\s\S]*35[\s\S]*21[\s\S]*15/i
          ]
        },
        {
          "label": "② 求出三个模逆元（2, 1, 1）并完成求和 140 + 63 + 30 = 233",
          "weight": 0.35,
          "patterns": [
            /(140[\s\S]*63[\s\S]*30|233)|(逆元[\s\S]*2[\s\S]*1[\s\S]*1)/i
          ]
        },
        {
          "label": "③ 模 105 化简得出正确通解 m ≡ 23 (mod 105)（最小正整数解 23）",
          "weight": 0.35,
          "patterns": [
            /\b23\b[\s\S]*105|(m|解)[^0-9\n]{0,10}23(\D|$)/i
          ]
        }
      ],
      "techTokens": [
        "105",
        "35",
        "21",
        "15",
        "233",
        "23",
        "mod 105"
      ],
      "explanation": "经典“韩信点兵（三人同行七十稀，五树梅花廿一枝，七子团圆正半月）”标准题：`M=105`，`140+63+30=233`，`233 mod 105 = 23`。"
    },
    {
      "id": 107,
      "origNo": "主观 27",
      "type": "calc",
      "score": 1,
      "category": "对称密码体制",
      "stem": "恺撒密码将字母按顺序推后3位加密。请用恺撒密码对明文 students 进行加密，写出密文（小写字母）。",
      "standardAnswer": "恺撒密码加密变换为 `C = (P + 3) mod 26`（按字母表顺序向后推移 3 位）。对明文 `students` 逐字母变换如下：\n- `s` → `v`\n- `t` → `w`\n- `u` → `x`\n- `d` → `g`\n- `e` → `h`\n- `n` → `q`\n- `t` → `w`\n- `s` → `v`\n因此加密所得小写密文为：`vwxghqwv`。",
      "partialSample": "1. 加密规则：按 C = (P + 3) mod 26 将明文 students 各字母依次向后推移 3 位（如 s 变为 v、t 变为 w）；\n2. 加密密文：所得小写密文为 vwxghqwv。",
      "keypoints": [
        {
          "label": "① 完整准确写出密文字符串 vwxghqwv",
          "weight": 0.7,
          "patterns": [
            /vwxghqwv/i
          ]
        },
        {
          "label": "② 说明后移 3 位规则 (P+3) mod 26 或展示逐字母映射过程",
          "weight": 0.3,
          "patterns": [
            /\+\s*3|s\s*(->|→|变[成化为]?)\s*v|(后移|向后移[动推]?)\s*3/i
          ]
        }
      ],
      "techTokens": [
        "vwxghqwv",
        "(P + 3) mod 26",
        "s → v",
        "n → q"
      ],
      "explanation": "注意逐位核对首尾重复字母：`students` 首尾都是 `s`（对 `v`），第 2、7 位都是 `t`（对 `w`），中间 `uden` → `xghq`，拼合即 `vwxghqwv`。"
    },
    {
      "id": 108,
      "origNo": "主观 28",
      "type": "short",
      "score": 0.8,
      "category": "对称密码体制",
      "stem": "简述DES与AES的主要参数对比，并说明AES一轮运算包含的四个步骤。",
      "standardAnswer": "1. DES 与 AES 的主要参数对比：\n   - **网络结构**：DES 采用 **Feistel 网络**（加解密对合）；AES 采用 **SP（代换-置换）网络**；\n   - **分组长度**：DES 为 `64 bit`；AES 固定为 `128 bit`；\n   - **密钥长度**：DES 有效密钥为 `56 bit`（含 8 位校验共 64 bit）；AES 支持 `128 / 192 / 256 bit` 三种长度；\n   - **迭代轮数**：DES 固定 `16` 轮；AES 随密钥长度分别为 `10 / 12 / 14` 轮。\n2. AES 标准一轮运算包含的四个步骤：\n   ① **字节代换**（`SubBytes`）：通过非线性 S 盒对状态矩阵每个字节独立做代换（提供混淆）；\n   ② **行移位**（`ShiftRows`）：对状态矩阵第 0~3 行分别循环左移 0、1、2、3 个字节；\n   ③ **列混淆**（`MixColumns`）：在有限域 `GF(2^8)` 上对状态矩阵每列做矩阵乘法线性混合（最后第 10/12/14 轮省略该步）；\n   ④ **轮密钥加**（`AddRoundKey`）：将状态矩阵与当前 128 位轮子密钥逐比特异或。",
      "partialSample": "1. DES 与 AES 主要参数对比：\n  ① DES 采用 Feistel 结构，分组 64 位、密钥 56 位、迭代 16 轮；\n  ② AES 采用 SP 结构，分组 128 位，支持 128/192/256 位密钥，对应迭代 10/12/14 轮。\n2. AES 一轮运算的四个步骤：\n  ① 字节代换（SubBytes）；\n  ② 行移位（ShiftRows）；\n  ③ 列混淆（MixColumns）；\n  ④ 轮密钥加（AddRoundKey）。",
      "keypoints": [
        {
          "label": "① DES 参数（64 bit 分组、56 bit 密钥、16 轮、Feistel 结构）",
          "weight": 0.25,
          "patterns": [
            /64[\s\S]*56[\s\S]*16/i
          ]
        },
        {
          "label": "② AES 参数（128 bit 分组、128/192/256 bit 密钥、10/12/14 轮、SP 结构）",
          "weight": 0.25,
          "patterns": [
            /128[\s\S]*192[\s\S]*256/i
          ]
        },
        {
          "label": "③ AES 轮运算前两步：字节代换（SubBytes）与行移位（ShiftRows）",
          "weight": 0.25,
          "patterns": [
            /(字节代换|SubBytes)[\s\S]*(行移位|ShiftRows)/i
          ]
        },
        {
          "label": "④ AES 轮运算后两步：列混淆（MixColumns）与轮密钥加（AddRoundKey）",
          "weight": 0.25,
          "patterns": [
            /(列混淆|MixColumns|列混合)[\s\S]*(轮密钥加|AddRoundKey)/i
          ]
        }
      ],
      "techTokens": [
        "64 bit",
        "56 bit",
        "128 bit",
        "128 / 192 / 256 bit",
        "字节代换",
        "行移位",
        "列混淆",
        "轮密钥加"
      ],
      "explanation": "参数从“结构、分组长、密钥长、轮数”四维对照；AES 单轮四步口诀：“字节代换 → 行移位 → 列混淆（末轮无） → 轮密钥加”。"
    },
    {
      "id": 109,
      "origNo": "主观 29",
      "type": "calc",
      "score": 1,
      "category": "公钥密码体制",
      "stem": "设RSA算法中p=5，q=11，e=3，对26个字母中的第12个字母L加密。求公开密钥、私有密钥及密文字母，要求有计算过程。",
      "standardAnswer": "解：已知 `p = 5, q = 11, e = 3`。\n1. 计算模数与欧拉函数：\n   `n = p × q = 5 × 11 = 55`；\n   `φ(n) = (p - 1)(q - 1) = 4 × 10 = 40`。\n2. 求公开密钥与私有密钥：\n   公开密钥为 `(e, n) = (3, 55)`；\n   由 `e × d ≡ 1 (mod φ(n))` 即 `3d ≡ 1 (mod 40)`，因 `3 × 27 = 81 = 2 × 40 + 1 ≡ 1 (mod 40)`，解得 `d = 27`，故私有密钥为 `(d, n) = (27, 55)`（或写 `d = 27`）。\n3. 对第 12 个字母 `L` 加密：\n   按题述序号编码 `A=1, B=2, ..., L=12`（明文数值 `m = 12`）：\n   `c = m^e mod n = 12^3 mod 55 = 1728 mod 55`。\n   因 `55 × 31 = 1705`，`1728 - 1705 = 23`，得 `c = 23`，对应字母表第 23 个字母 **`W`**。\n   （注：若按 `A=0..Z=25` 编码使 `L=11`，则 `11^3 mod 55 = 1331 mod 55 = 11` 仍为 `L`；题干明确指“第 12 个字母 L”，标准序号取 `m = 12` 得密文数值 `23`、密文字母 `W`。）",
      "partialSample": "1. 求公开密钥：计算 n = 5×11 = 55，φ(n) = 4×10 = 40，得公开密钥为 (3, 55)；\n2. 求私有密钥：由 3d ≡ 1 (mod 40) 解得私钥 d = 27（即 (27, 55)）；\n3. 求密文字母：第 12 个字母 L 对应 m = 12，算得 c = 12^3 mod 55 = 1728 mod 55 = 23，对应第 23 个字母即密文 W。",
      "keypoints": [
        {
          "label": "① 算出 n = 55 与 φ(n) = 40，写出公钥 (3, 55)",
          "weight": 0.3,
          "patterns": [
            /55[\s\S]*40[\s\S]*\(?\s*3\s*[,，]\s*55\s*\)?/i
          ]
        },
        {
          "label": "② 由 3d ≡ 1 (mod 40) 求出私钥 d = 27（私钥 (27, 55)）",
          "weight": 0.35,
          "patterns": [
            /d\s*=\s*27|\(\s*27\s*[,，]\s*55\s*\)/i
          ]
        },
        {
          "label": "③ 计算 12^3 mod 55 = 23 得出密文字母 W（兼容 0 起始编码 L=11 推导）",
          "weight": 0.35,
          "patterns": [
            /(1728|\b23\b)[\s\S]*\bW\b|11\s*\^\s*3[\s\S]*1331/i
          ]
        }
      ],
      "techTokens": [
        "n = 55",
        "φ(n)",
        "40",
        "(3, 55)",
        "d = 27",
        "1728",
        "23",
        "W"
      ],
      "explanation": "题干明确给出“第 12 个字母 L”，直接取 `m = 12`，计算 `12^3 = 1728 = 31×55 + 23` 得第 23 个字母 `W`（私钥 `3×27 = 81 ≡ 1 mod 40` 得 `d = 27`）。"
    },
    {
      "id": 110,
      "origNo": "主观 30",
      "type": "calc",
      "score": 1,
      "category": "公钥密码体制",
      "stem": "设p=23，g=5，Alice选私钥x=6，Bob选私钥y=15，用Diffie-Hellman协议协商共享密钥。写出双方交换的公钥及共享密钥。",
      "standardAnswer": "解：已知公开参数 `p = 23, g = 5`，Alice 私钥 `x = 6`，Bob 私钥 `y = 15`。\n1. 计算双方交换的公开密钥：\n   - Alice 发送给 Bob 的公钥 `X = g^x mod p = 5^6 mod 23`：\n     因 `5^2 = 25 ≡ 2 (mod 23)`，故 `5^6 = (5^2)^3 ≡ 2^3 = 8 (mod 23)`，即 `X = 8`；\n   - Bob 发送给 Alice 的公钥 `Y = g^y mod p = 5^15 mod 23`：\n     因 `5^12 = (5^6)^2 ≡ 8^2 = 64 ≡ 18 (mod 23)`，`5^3 = 125 ≡ 10 (mod 23)`，故 `5^15 ≡ 18 × 10 = 180 = 7 × 23 + 19 ≡ 19 (mod 23)`，即 `Y = 19`。\n2. 计算双方协商出的共享密钥 `K`：\n   - Alice 计算：`K = Y^x mod p = 19^6 mod 23 ≡ (-4)^6 mod 23 = 4096 mod 23 = 2`（`178 × 23 = 4094`）；\n   - Bob 计算：`K = X^y mod p = 8^15 mod 23 = 2^45 mod 23`，因 `2^11 = 2048 = 89 × 23 + 1 ≡ 1 (mod 23)`，故 `2^45 = (2^11)^4 × 2 ≡ 2 (mod 23)`。\n综上：Alice 公钥为 `8`，Bob 公钥为 `19`，共享会话密钥为 `2`。",
      "partialSample": "1. 双方交换的公钥：\n  ① Alice 计算并发送公钥 X = 5^6 mod 23 = 8；\n  ② Bob 计算并发送公钥 Y = 5^15 mod 23 = 19。\n2. 协商的共享密钥：双方计算共享密钥 K = 19^6 mod 23 = 8^15 mod 23 = 2。",
      "keypoints": [
        {
          "label": "① 算出 Alice 交换公钥 X = 5^6 mod 23 = 8",
          "weight": 0.33,
          "patterns": [
            /(5\s*\^\s*6(\s*mod\s*23)?|\bX\b)[\s\S]{0,30}=\s*8(\D|$)|Alice.*公钥[^0-9\n]{0,15}8(\D|$)/i
          ]
        },
        {
          "label": "② 算出 Bob 交换公钥 Y = 5^15 mod 23 = 19",
          "weight": 0.33,
          "patterns": [
            /(5\s*\^\s*15(\s*mod\s*23)?|\bY\b)[\s\S]{0,30}=\s*19(\D|$)|Bob.*公钥[^0-9\n]{0,15}19(\D|$)/i
          ]
        },
        {
          "label": "③ 算出共享密钥 K = 19^6 mod 23 = 8^15 mod 23 = 2",
          "weight": 0.34,
          "patterns": [
            /(共享.*密钥|K)\s*(=|为|是)[^0-9\n]{0,15}\b2\b(\D|$)|mod\s*23\s*=\s*2(\D|$)/i
          ]
        }
      ],
      "techTokens": [
        "5^6 mod 23",
        "8",
        "5^15 mod 23",
        "19",
        "19^6 mod 23",
        "2"
      ],
      "explanation": "手算技巧：先利用 `5^2 = 25 ≡ 2 (mod 23)` 把底数 5 降为 2，于是 `5^6 ≡ 2^3 = 8`、`8^15 = 2^45`，再结合 `2^11 = 2048 ≡ 1 (mod 23)` 秒得 `K = 2`！"
    },
    {
      "id": 111,
      "origNo": "主观 31",
      "type": "calc",
      "score": 1,
      "category": "数字签名",
      "stem": "在RSA签名体制中，设p=5，q=11，e=3，对消息m=8签名。求私有密钥d及签名s，并验证签名。",
      "standardAnswer": "解：已知 `p = 5, q = 11, e = 3`，待签消息 `m = 8`。\n1. 求私有密钥 `d`：\n   `n = p × q = 55`，`φ(n) = (5 - 1)(11 - 1) = 40`。\n   由 `e × d ≡ 1 (mod 40)` 即 `3d ≡ 1 (mod 40)`，因 `3 × 27 = 81 ≡ 1 (mod 40)`，得私有密钥 `d = 27`。\n2. 计算数字签名 `s`：\n   `s = m^d mod n = 8^27 mod 55`。\n   用平方乘求模：`8^2 = 64 ≡ 9 (mod 55)`；`8^4 ≡ 9^2 = 81 ≡ 26 (mod 55)`；`8^8 ≡ 26^2 = 676 ≡ 16 (mod 55)`；`8^16 ≡ 16^2 = 256 ≡ 36 (mod 55)`。\n   因 `27 = 16 + 8 + 2 + 1`，故 `s ≡ 36 × 16 × 9 × 8 = 576 × 72 ≡ 26 × 17 = 442 = 8 × 55 + 2 ≡ 2 (mod 55)`，得签名 `s = 2`。\n3. 验证签名：\n   计算 `m' = s^e mod n = 2^3 mod 55 = 8 mod 55 = 8`。\n   因 `m' = m = 8`，等式成立，签名验证通过。",
      "partialSample": "1. 求私有密钥 d：计算 n = 55，φ(n) = 4×10 = 40，由 3d ≡ 1 (mod 40) 解得 d = 27；\n2. 求签名 s：对 m = 8 计算签名 s = 8^27 mod 55 = 2；\n3. 验证签名：计算 s^e mod n = 2^3 mod 55 = 8 = m，与原消息相等，验证通过。",
      "keypoints": [
        {
          "label": "① 算出 n = 55, φ(n) = 40 并求得私钥 d = 27",
          "weight": 0.3,
          "patterns": [
            /40[\s\S]*d\s*=\s*27|d\s*=\s*27/i
          ]
        },
        {
          "label": "② 算出签名值 s = 8^27 mod 55 = 2",
          "weight": 0.4,
          "patterns": [
            /(8\s*\^\s*27|签名\s*s)\s*[\s\S]{0,60}=\s*2(\D|$)|s\s*=\s*2(\D|$)/i
          ]
        },
        {
          "label": "③ 完成验签计算 s^e mod n = 2^3 mod 55 = 8 = m",
          "weight": 0.3,
          "patterns": [
            /2\s*\^\s*3[\s\S]*=\s*8/i
          ]
        }
      ],
      "techTokens": [
        "n = 55",
        "40",
        "d = 27",
        "8^27 mod 55",
        "s = 2",
        "2^3 mod 55 = 8"
      ],
      "explanation": "验签反算极快：算得 `s = 2` 后立即可用 `2^3 = 8 ≡ m (mod 55)` 反向自检确认 `8^27 mod 55 = 2` 绝对无误！"
    },
    {
      "id": 112,
      "origNo": "主观 32",
      "type": "calc",
      "score": 1,
      "category": "密码协议",
      "stem": "在两方秘密分拆协议中，设消息M=11010010，Trent生成的随机比特串R=01101101。计算S并说明重组过程。",
      "standardAnswer": "解：已知消息 `M = 11010010`，随机比特串 `R = 01101101`。\n1. 计算分拆串 `S`（按位模 2 加 / 异或 `S = M ⊕ R`，相同为 0、相异为 1）：\n   `M = 1 1 0 1 0 0 1 0`\n   `R = 0 1 1 0 1 1 0 1`\n   `S = 1 0 1 1 1 1 1 1`，即 `S = 10111111`。\n   Trent 将 `R = 01101101` 发给 Alice，将 `S = 10111111` 发给 Bob（单独任何一方均无法获知 `M` 的任何信息）。\n2. 秘密重组过程：\n   当 Alice 和 Bob 共同合作恢复秘密时，将两人持有的份额再次按位异或：\n   `S ⊕ R = (M ⊕ R) ⊕ R = M ⊕ (R ⊕ R) = M ⊕ 0 = 10111111 ⊕ 01101101 = 11010010 = M`，完整还原出原始秘密消息 `M`。",
      "partialSample": "1. 计算分拆串 S：按位异或得 S = M ⊕ R = 11010010 ⊕ 01101101 = 10111111。\n2. 秘密重组过程：两方汇总各自持有的份额再次按位异或，计算 S ⊕ R = 10111111 ⊕ 01101101 = 11010010，即可恢复原消息 M。",
      "keypoints": [
        {
          "label": "① 运用异或公式 S = M ⊕ R 正确算出 S = 10111111",
          "weight": 0.55,
          "patterns": [
            /10111111/i
          ]
        },
        {
          "label": "② 说明分发与重组过程：两人汇总各自份额计算 S ⊕ R = 11010010 恢复原消息 M",
          "weight": 0.45,
          "patterns": [
            /(S\s*[⊕^]\s*R|R\s*[⊕^]\s*S)[\s\S]*(11010010|\bM\b)|重组[\s\S]*11010010/i
          ]
        }
      ],
      "techTokens": [
        "M ⊕ R",
        "10111111",
        "S ⊕ R",
        "11010010"
      ],
      "explanation": "逐位核对 8 比特异或：`1⊕0=1, 1⊕1=0, 0⊕1=1, 1⊕0=1, 0⊕1=1, 0⊕1=1, 1⊕0=1, 0⊕1=1` → `10111111`；重组再异或 `R` 回到 `11010010`。"
    },
    {
      "id": 113,
      "origNo": "主观 33",
      "type": "calc",
      "score": 1,
      "category": "密码协议",
      "stem": "写出大嘴青蛙协议（单钥三方协议）的三个执行步骤，并说明该协议实现的功能。",
      "standardAnswer": "设通信双方 Alice、Bob 分别与可信第三方（KDC）Trent 预先共享对称主密钥 `K_A` 和 `K_B`。\n1. 大嘴青蛙协议的三个执行步骤：\n   - **步骤 1（Alice 生成会话密钥并发给 Trent）**：Alice 随机选取会话密钥 `K`，附上当前时间戳 `T_A` 与通信目标身份 `B`，用 `K_A` 加密后连同自身标识 `A` 发送给 Trent：`Alice → Trent: A, E_{K_A}(T_A, B, K)`；\n   - **步骤 2（Trent 验证并转发给 Bob）**：Trent 用 `K_A` 解密报文并核验时间戳 `T_A` 新鲜有效后，换上自己的时间戳 `T_T`、发送方标识 `A` 与会话密钥 `K`，用与 Bob 共享的 `K_B` 加密后发给 Bob：`Trent → Bob: E_{K_B}(T_T, A, K)`；\n   - **步骤 3（Bob 解密获取密钥并建立保密会话）**：Bob 用 `K_B` 解密报文，验证时间戳 `T_T` 有效并确认通信对端为 `A`，提取出共享会话密钥 `K`，随后 Alice 与 Bob 使用 `K` 加密后续会话数据。\n2. 协议实现的功能：\n   借助可信第三方 Trent，仅用两条协议传输消息即完成了**将会话密钥 `K` 由发起方 Alice 安全传递到接收方 Bob（密钥传递/分配）**，并实现了带时间戳新鲜性检验的对端身份认证。",
      "partialSample": "1. 三个执行步骤：\n  ① Alice 生成会话密钥 K，用共享密钥 K_A 加密 (T_A, B, K) 后连同身份 A 发给 Trent；\n  ② Trent 解密核验时间戳后，用共享密钥 K_B 加密新时间戳、身份 A 与密钥 K 转发给 Bob；\n  ③ Bob 用 K_B 解密验证并获得会话密钥 K。\n2. 协议实现的功能：由一方生成会话密钥，经单钥可信第三方协助安全传递会话密钥给通信对端并完成认证。",
      "keypoints": [
        {
          "label": "① 步骤1：Alice 产生会话密钥 K，用 K_A 加密 (T_A, B, K) 连同身份 A 发给 Trent",
          "weight": 0.3,
          "patterns": [
            /Alice[\s\S]*Trent[\s\S]*(K_A|共享.*密钥)[\s\S]*(T_A|时间戳|B)/i,
            /Alice[\s\S]*K_A[\s\S]*(T_A|B)[\s\S]*Trent/i
          ]
        },
        {
          "label": "② 步骤2：Trent 解密核验时间戳后，用 K_B 加密 (T_T, A, K) 转发给 Bob",
          "weight": 0.3,
          "patterns": [
            /Trent[\s\S]*Bob[\s\S]*(K_B|共享.*密钥)/i,
            /Trent[\s\S]*K_B[\s\S]*Bob/i
          ]
        },
        {
          "label": "③ 步骤3：Bob 用 K_B 解密验证并获得会话密钥 K（建立共享会话密钥）",
          "weight": 0.2,
          "patterns": [
            /Bob[\s\S]*解密[\s\S]*会话密钥/i
          ]
        },
        {
          "label": "④ 说明协议功能：由 Alice 生成会话密钥经可信第三方安全传递给 Bob（单钥三方密钥分配与认证）",
          "weight": 0.2,
          "patterns": [
            /(传递|分发|分配).*会话密钥|密钥(传递|分配)/i
          ]
        }
      ],
      "techTokens": [
        "Trent",
        "K_A",
        "K_B",
        "时间戳",
        "会话密钥 K",
        "密钥传递"
      ],
      "explanation": "大嘴青蛙协议是已知最简洁的 KTC 型对称三方密钥传递协议：特点是由发起方 Alice 自己选会话密钥 `K`，经 Trent 用时间戳换密转发给 Bob。"
    },
    {
      "id": 114,
      "origNo": "主观 34",
      "type": "calc",
      "score": 1,
      "category": "防火墙与入侵检测",
      "stem": "某静态包过滤防火墙规则表如下（接口1为外部网络，接口2为内部网络，规则均执行“拒绝”操作），请逐条解释过滤意图。",
      "table": [
        [
          "接口",
          "源IP",
          "源端口",
          "目的IP",
          "目的端口"
        ],
        [
          "1",
          "202.115.0.0",
          "*",
          "*",
          "*"
        ],
        [
          "1",
          "*",
          "*",
          "*",
          "23"
        ],
        [
          "2",
          "*",
          "*",
          "172.16.5.8",
          "*"
        ],
        [
          "2",
          "*",
          "*",
          "*",
          "80"
        ]
      ],
      "standardAnswer": "已知接口 `1` 连接外部网络（入站方向），接口 `2` 连接内部网络（出站方向），且 4 条规则动作均为**“拒绝”**，逐条过滤意图解释如下：\n1. **规则 1（接口 1，源 IP `202.115.0.0`，源/目的端口 `*`，目的 IP `*`）**：拒绝来自外部网络源地址（或网段）`202.115.0.0` 的一切数据包进入内部网络；\n2. **规则 2（接口 1，源/目的 IP `*`，目的端口 `23`）**：拒绝外部网络任何主机访问内部网络任何主机的 `23` 号端口，即**禁止外网用户对内网主机发起 `Telnet` 远程登录连接**；\n3. **规则 3（接口 2，源 IP `*`，目的 IP `172.16.5.8`，端口 `*`）**：拒绝内部网络任何主机访问外部目标主机 `172.16.5.8` 的一切网络服务；\n4. **规则 4（接口 2，源/目的 IP `*`，目的端口 `80`）**：拒绝内部网络任何主机访问外部网络任何主机的 `80` 号端口，即**禁止内网用户向外网发起 `HTTP`（Web 网页浏览）访问**。",
      "partialSample": "1. 规则 1：禁止外部网络源地址 202.115.0.0 的所有数据包进入内网；\n2. 规则 2：禁止外网访问内网 23 端口，即禁止外部发起 Telnet 远程登录；\n3. 规则 3：禁止内网任何主机访问外部目的地址 172.16.5.8；\n4. 规则 4：禁止内网主机访问外网 80 端口，即禁止内网访问外部 HTTP/Web 网站。",
      "keypoints": [
        {
          "label": "① 规则1：禁止外网源地址 202.115.0.0 的所有数据包进入内网",
          "weight": 0.25,
          "patterns": [
            /202\.115\.0\.0[\s\S]*(进入|内网|外部)/i
          ]
        },
        {
          "label": "② 规则2：禁止外网访问内网 23 端口（Telnet 远程登录服务）",
          "weight": 0.25,
          "patterns": [
            /23[\s\S]*(Telnet|远程登录)/i
          ]
        },
        {
          "label": "③ 规则3：禁止内网任何主机访问目的地址 172.16.5.8",
          "weight": 0.25,
          "patterns": [
            /172\.16\.5\.8/i
          ]
        },
        {
          "label": "④ 规则4：禁止内网主机访问外网 80 端口（HTTP / Web 服务）",
          "weight": 0.25,
          "patterns": [
            /80[\s\S]*(HTTP|Web|网页|网站)/i
          ]
        }
      ],
      "techTokens": [
        "202.115.0.0",
        "23",
        "Telnet",
        "172.16.5.8",
        "80",
        "HTTP"
      ],
      "explanation": "解题关键有二：① 分清接口方向（接口 1 是外→内，接口 2 是内→外）；② 点明知名端口号含义（`23` = `Telnet` 远程登录，`80` = `HTTP` Web 服务）。"
    },
    {
      "id": 115,
      "origNo": "主观 35",
      "type": "calc",
      "score": 1,
      "category": "PKI与密钥管理",
      "stem": "某网络有n=10个节点，采用链路加密。计算所需密码机数量N（公式N=2×C(n,2)），并说明链路加密在中间节点的处理方式及安全隐患。",
      "standardAnswer": "解：1. 计算所需密码机数量 `N`：\n   在 `n = 10` 个节点的全连通网络中，共有通信链路条数 `C(10, 2) = 10 × 9 / 2 = 45` 条。\n   链路加密要求在每条通信链路的两端各配置一台密码机，故所需密码机总数为：\n   `N = 2 × C(10, 2) = 2 × 45 = 90`（台）。\n2. 链路加密在中间节点的处理方式：\n   数据包每到达一个中间转发节点时，必须先由入链路密码机用上一跳链路密钥**解密还原为明文**，由节点读取明文报头完成路由选路后，再由出链路密码机用下一跳链路密钥**重新加密**发出。\n3. 安全隐患：\n   消息在所经过的每一个中间节点内部均**短暂以明文形式暴露**在节点内存中；一旦任意一个中间节点物理失守、被入侵或管理员不可信，通信机密性即告泄露（要求所有中间节点绝对可信，且密码机部署与密钥管理开销巨大）。",
      "partialSample": "1. 所需密码机数量：链路数 C(10, 2) = 45 条，每条链路两端各配一台，共需 N = 2×45 = 90 台；\n2. 中间节点处理方式：数据包到达中间节点后，须先用入链路密钥解密选路，再用下一跳链路密钥重新加密转发；\n3. 存在的安全隐患：消息在每个中间节点内部均短暂以明文形式存在，一旦任一中间节点被攻破就会导致泄密。",
      "keypoints": [
        {
          "label": "① 正确算出链路数 C(10,2)=45 及密码机总数 N = 90 台",
          "weight": 0.4,
          "patterns": [
            /45[\s\S]*90|\bN\s*=\s*90\b|90\s*台/i
          ]
        },
        {
          "label": "② 中间节点处理方式：先用入链路密钥解密、路由后再用下一段链路密钥重新加密",
          "weight": 0.3,
          "patterns": [
            /解密[\s\S]*(重新加密|再加密)/i
          ]
        },
        {
          "label": "③ 安全隐患：消息在中间节点以明文形式存在，中间节点被攻破即泄密（须所有中间节点可信）",
          "weight": 0.3,
          "patterns": [
            /中间节点[\s\S]*明文/i
          ]
        }
      ],
      "techTokens": [
        "C(10, 2)",
        "45",
        "90",
        "先解密",
        "重新加密",
        "明文形式"
      ],
      "explanation": "记住公式与核心痛点：`C(10,2) = 45` 条边 × 每边 `2` 台 = `90` 台密码机；中间节点“先解密再重加密”导致报文在节点内以明文暴露。"
    },
    {
      "id": 116,
      "origNo": "主观 36",
      "type": "essay",
      "score": 2,
      "category": "安全体系与访问控制",
      "stem": "综合论述网络安全攻击的分类：指出被动攻击与主动攻击各包含哪些类型，并说明二者的本质区别与典型防护思路。",
      "standardAnswer": "1. 被动攻击与主动攻击的具体类型：\n   - **被动攻击**包含 2 类：① **消息内容泄露**（搭线窃听获知敏感通信内容）；② **业务流量分析**（通过观测加密报文的源目地址、频度与长度推断通信双方身份与活动规律）。\n   - **主动攻击**包含 4 类：① **伪装（假冒）**（某实体假扮另一合法实体发送消息或获取特权）；② **重放**（截获合法历史数据单元并在稍后重新发送以产生非授权效果）；③ **消息篡改**（对合法消息部分内容进行修改、延迟或乱序重排）；④ **拒绝服务（DoS）**（耗尽目标资源或阻断信道，破坏系统正常可用性）。\n2. 二者的本质区别：\n   被动攻击仅对传输信道做非侵入式监听观测，**不修改任何数据也不影响系统资源的正常运作**，主要威胁信息的**机密性**；主动攻击直接介入通信或目标系统，**对数据流进行篡改、伪造或阻断**，主要破坏信息的**完整性、真实性（认证）与可用性**。\n3. 典型防护思路：\n   - 被动攻击不留痕迹、**极难被检测，但完全可以有效预防**——核心思路是“重点在防”，采用高强度**数据加密**（防内容泄露）配合**链路加密/流量填充**（防流量分析）；\n   - 主动攻击因物理与开放网络介质难以绝对杜绝介入、**难以彻底预防，但容易被检测**——核心思路是“重在检测与恢复”，综合运用**消息认证码（MAC）、数字签名、时间戳/随机数序列号（抗重放）、访问控制、防火墙与入侵检测系统（IDS）**及时发现篡改伪造并阻断恢复。",
      "partialSample": "1. 攻击包含的类型：\n  ① 被动攻击：包括消息内容泄露（窃听）与业务流量分析；\n  ② 主动攻击：包括伪装（假冒）、重放、消息篡改与拒绝服务。\n2. 本质区别：被动攻击不修改数据也不干扰系统，主要破坏机密性；主动攻击篡改数据或中断服务，主要破坏完整性、真实性与可用性。\n3. 典型防护思路：被动攻击难检测，重在采用加密事前预防；主动攻击难绝对预防，重在结合认证、数字签名与 IDS 及时检测恢复。",
      "keypoints": [
        {
          "label": "① 被动攻击两类：消息内容泄露（窃听）与业务流量分析",
          "weight": 0.25,
          "patterns": [
            /(内容泄露|窃听)[\s\S]*流(量)?分析|流(量)?分析[\s\S]*(内容泄露|窃听)/i
          ]
        },
        {
          "label": "② 主动攻击四类：伪装（假冒）、重放、消息篡改、拒绝服务",
          "weight": 0.25,
          "patterns": [
            /(伪装|假冒)[\s\S]*重放[\s\S]*篡改[\s\S]*拒绝服务/i
          ]
        },
        {
          "label": "③ 本质区别：是否修改数据/干扰系统（破坏机密性 vs 破坏完整性、真实性与可用性）",
          "weight": 0.25,
          "patterns": [
            /不(修改|篡改|影响)[\s\S]*机密性[\s\S]*(完整性|可用性)/i
          ]
        },
        {
          "label": "④ 防护思路对比：被动难检测重在加密预防；主动难绝对预防重在认证/签名/IDS检测与恢复",
          "weight": 0.25,
          "patterns": [
            /预防[\s\S]*检测|加密[\s\S]*(认证|数字签名|IDS|防火墙)/i
          ]
        }
      ],
      "techTokens": [
        "消息内容泄露",
        "业务流量分析",
        "伪装",
        "重放",
        "消息篡改",
        "拒绝服务",
        "机密性",
        "完整性"
      ],
      "explanation": "X.800 经典论述母题：被动 2 类（内容泄露、流量分析，难检测重在加密预防） vs 主动 4 类（伪装、重放、篡改、拒绝服务，难绝对阻止重在认证检测）。"
    },
    {
      "id": 117,
      "origNo": "主观 37",
      "type": "calc",
      "score": 1,
      "category": "公钥密码体制",
      "stem": "设p=5，q=11，n=55。要求：(1)计算φ(n)；(2)验证e=3是否合法；(3)求d；(4)用RSA对m=7加密并解密验证。",
      "standardAnswer": "解：已知 `p = 5, q = 11, n = 55`。\n(1) 计算欧拉函数 `φ(n)`：\n    `φ(55) = (p - 1)(q - 1) = (5 - 1) × (11 - 1) = 4 × 10 = 40`。\n(2) 验证 `e = 3` 是否合法：\n    RSA 要求 `1 < e < φ(n)` 且 `gcd(e, φ(n)) = 1`。现 `1 < 3 < 40`，且 `40 = 13 × 3 + 1`、`gcd(3, 40) = 1`（3 与 40 互素），故 `e = 3` 合法。\n(3) 求私钥指数 `d`：\n    由 `e × d ≡ 1 (mod φ(n))` 即 `3d ≡ 1 (mod 40)`，因 `3 × 27 = 81 = 2 × 40 + 1 ≡ 1 (mod 40)`，得 `d = 27`。\n(4) 对 `m = 7` 加密并解密验证：\n    - 加密：`c = m^e mod n = 7^3 mod 55 = 343 mod 55`。因 `55 × 6 = 330`，`343 - 330 = 13`，得密文 `c = 13`；\n    - 解密验证：`m' = c^d mod n = 13^27 mod 55`。\n      平方乘求模：`13^2 = 169 ≡ 4 (mod 55)`；`13^4 ≡ 16 (mod 55)`；`13^8 ≡ 256 ≡ 36 (mod 55)`；`13^16 ≡ 36^2 = 1296 = 23 × 55 + 31 ≡ 31 (mod 55)`。\n      因 `27 = 16 + 8 + 2 + 1`，故 `13^27 ≡ 31 × 36 × 4 × 13 = 1116 × 52 ≡ 16 × 52 = 832 = 15 × 55 + 7 ≡ 7 (mod 55)`。\n      得 `m' = 7 = m`，加解密验证一致。",
      "partialSample": "1. 计算 φ(n)：φ(55) = (5 - 1)×(11 - 1) = 40；\n2. 验证 e=3 合法性：因 1 < 3 < 40 且 gcd(3, 40) = 1（互素），故 e = 3 合法；\n3. 求私钥 d：由 3d ≡ 1 (mod 40) 解得 d = 27；\n4. 加密与解密验证：对 m = 7 加密得 c = 7^3 mod 55 = 343 mod 55 = 13，解密算 13^27 mod 55 = 7，验证正确。",
      "keypoints": [
        {
          "label": "① 算出 φ(55) = 40",
          "weight": 0.2,
          "patterns": [
            /(φ|phi|\(5-1\))[\s\S]{0,30}40/i
          ]
        },
        {
          "label": "② 说明 1 < 3 < 40 且 gcd(3, 40) = 1（互素），判定 e = 3 合法",
          "weight": 0.25,
          "patterns": [
            /(gcd\s*\(\s*(3\s*,\s*40|40\s*,\s*3)\s*\)\s*=\s*1|互素|互质)[\s\S]*合法/i
          ]
        },
        {
          "label": "③ 求出私钥 d = 27",
          "weight": 0.25,
          "patterns": [
            /d\s*=\s*27/i
          ]
        },
        {
          "label": "④ 算出加密密文 c = 7^3 mod 55 = 13 并完成解密 13^27 mod 55 = 7 验证",
          "weight": 0.3,
          "patterns": [
            /(343|7\s*\^\s*3)[\s\S]*13[\s\S]*(13\s*\^\s*27[\s\S]*7)/i
          ]
        }
      ],
      "techTokens": [
        "φ(55) = 40",
        "gcd(3, 40) = 1",
        "d = 27",
        "343",
        "c = 13",
        "13^27 mod 55",
        "7"
      ],
      "explanation": "按 `(1)~(4)` 四小问逐问标号作答：`φ(55)=40` → `gcd(3,40)=1` 合法 → `d=27` → `7^3 mod 55 = 343 mod 55 = 13` 且 `13^27 mod 55 = 7`。"
    },
    {
      "id": 118,
      "origNo": "主观 38",
      "type": "essay",
      "score": 2,
      "category": "对称密码体制",
      "stem": "综合比较流密码与分组密码：从加密方式、典型算法、安全性依赖、差错传播四个方面进行对比，并说明AES相较DES的优势。",
      "standardAnswer": "1. 流密码与分组密码四维度综合对比：\n   - **加密方式**：流密码以比特或字节为单位，由带记忆的内部状态连续生成密钥流与明文逐位异或加密；分组密码将明文切分为定长数据块（64/128 bit），在固定密钥控制下对每块做无记忆的多轮代换-置换迭代变换。\n   - **典型算法**：流密码代表有 `RC4`、GSM `A5/1`、我国 4G 国际标准祖冲之密码 `ZUC`；分组密码代表有 `DES`、`3DES`、`AES`、我国商用密码 `SM4`。\n   - **安全性依赖**：流密码取决于伪随机密钥流发生器的**极大周期、高线性复杂度、良好随机统计特性与抗相关性分析能力**；分组密码取决于非线性组件（S 盒）提供的**混淆**与线性层提供的**雪崩扩散效应**，以抵抗差分密码分析与线性密码分析。\n   - **差错传播**：同步流密码**无差错传播**（密文 1 bit 翻转仅导致明文对应 1 bit 出错，但对丢位失步敏感）；自同步流密码及分组密码（ECB/CBC 等模式）**存在显著差错传播**（1 bit 密文错误会导致整块 64/128 bit 甚至相邻分组解密全部乱码）。\n2. AES 相较 DES 的核心优势：\n   ① **密钥空间大幅跃升**：DES 仅 `56 bit` 密钥易被暴力穷举攻破，AES 支持 `128 / 192 / 256 bit` 密钥，彻底抵御穷举搜索；\n   ② **分组长度翻倍**：由 DES 的 `64 bit` 增至 `128 bit`，有效防范基于生日悖论的分组碰撞攻击；\n   ③ **结构并行度与软硬件性能更优**：AES 采用简洁规整的有限域 `GF(2^8)` SP 网络结构，在现代 8 位至 64 位处理器及硬件指令集（AES-NI）上的吞吐率与资源效率远优于大量比特级置换的 DES。",
      "partialSample": "1. 流密码与分组密码四方面对比：\n  ① 加密方式：流密码用有记忆密钥流逐比特异或，分组密码对定长数据块做无记忆多轮变换；\n  ② 典型算法：流密码有 RC4、A5/1、ZUC，分组密码有 DES、AES、SM4；\n  ③ 安全性依赖：流密码依赖密钥流大周期与高线性复杂度，分组密码依赖混淆与扩散；\n  ④ 差错传播：同步流密码无差错传播，分组密码密文出错会导致整块差错传播。\n2. AES 相较 DES 的优势：采用 128 位大分组与 128/192/256 位长密钥彻底抵御 DES 56 位穷举攻击，且 SP 结构软硬件运行速度更快、效率更高。",
      "keypoints": [
        {
          "label": "① 加密方式对比（逐比特有记忆密钥流异或 vs 定长块无记忆多轮迭代变换）",
          "weight": 0.2,
          "patterns": [
            /(比特|字节|密钥流)[\s\S]*(定长|固定长|数据块)/i
          ]
        },
        {
          "label": "② 典型算法列举（流密码 RC4/A5/ZUC vs 分组密码 DES/AES/SM4）",
          "weight": 0.2,
          "patterns": [
            /(RC4|A5|ZUC|祖冲之)[\s\S]*(DES|AES|SM4)/i
          ]
        },
        {
          "label": "③ 安全性依赖与差错传播对比（周期/线性复杂度 vs 混淆扩散；同步无差错传播 vs 分组整块差错传播）",
          "weight": 0.3,
          "patterns": [
            /(周期|线性复杂度|混淆|扩散)[\s\S]*差错传播/i
          ]
        },
        {
          "label": "④ AES 相较 DES 的三大优势（128/192/256长密钥抗穷举、128位大分组、SP结构软硬件高速高效）",
          "weight": 0.3,
          "patterns": [
            /128[\s\S]*(56|穷举)[\s\S]*(速度|效率|软硬件|SP)/i
          ]
        }
      ],
      "techTokens": [
        "密钥流",
        "ZUC",
        "A5/1",
        "DES",
        "AES",
        "差错传播",
        "混淆",
        "扩散",
        "128 bit",
        "56 bit"
      ],
      "explanation": "严格对应题干要求的“4 个对比维度 + AES 相较 DES 优势”共 5 个分段作答，条理分明不漏点。"
    },
    {
      "id": 119,
      "origNo": "主观 39",
      "type": "essay",
      "score": 2,
      "category": "公钥密码体制",
      "stem": "综合论述RSA公钥密码算法：说明其数学基础、密钥生成与加解密过程、安全性依据及速度特点。",
      "standardAnswer": "1. 数学基础：\n   RSA 建立在初等数论的**欧拉定理**（若 `gcd(a, n) = 1`，则 `a^φ(n) ≡ 1 (mod n)`）、费马小定理、中国剩余定理以及求解模线性同余逆元的**扩展欧几里得算法**之上。\n2. 密钥生成与加解密过程：\n   - **密钥生成**：① 随机选取两个保密大素数 `p` 和 `q`；② 计算公开模数 `n = p × q` 及秘密欧拉函数 `φ(n) = (p - 1)(q - 1)`；③ 选公开加密指数 `e` 满足 `1 < e < φ(n)` 且 `gcd(e, φ(n)) = 1`；④ 用扩展欧几里得算法求解密指数 `d ≡ e^{-1} (mod φ(n))`（使 `e × d ≡ 1 mod φ(n)`）；⑤ 发布公钥 `(e, n)`，秘密保存私钥 `(d, n)` 并销毁 `p, q, φ(n)`。\n   - **加密过程**：将明文分组表示为整数 `m`（`0 ≤ m < n`），计算密文 `c = m^e mod n`。\n   - **解密过程**：接收方利用私钥计算 `m = c^d mod n = m^(ed) mod n`（由 `ed = kφ(n) + 1` 及欧拉定理/CRT 保证还原出原明文 `m`）。\n3. 安全性依据：\n   RSA 的安全性基于**大合数 `n` 的素因子分解困难性**——敌手已知 `(e, n)`，若能将 `n` 分解出 `p, q` 即可算出 `φ(n)` 进而求出私钥 `d`；目前对数千比特大整数（如 2048/3072 bit）分解在计算上不可行。\n4. 速度特点：\n   由于涉及几千比特大整数的模幂运算，RSA **加解密运算量大，软件与硬件速度比 DES/AES 等对称密码慢 2~3 个数量级**。因此实际工程中不直接用 RSA 加密海量业务数据，而是用于**传递对称会话密钥（混合加密）**与**对消息摘要做数字签名**。",
      "partialSample": "1. 数学基础：建立在数论欧拉定理与扩展欧几里得求模逆元算法之上；\n2. 密钥生成与加解密：选大素数 p、q 算 n = pq 与 φ(n) = (p-1)(q-1)，选互素的 e 求逆元 d；加密算 c = m^e mod n，解密算 m = c^d mod n；\n3. 安全性依据：基于大整数（大合数 n = pq）素因子分解的计算困难性；\n4. 速度特点：大数模幂运算速度慢于对称密码，故常用于传递对称会话密钥和数字签名。",
      "keypoints": [
        {
          "label": "① 数学基础：欧拉定理 a^φ(n)≡1(mod n) 与扩展欧几里得求模逆元",
          "weight": 0.2,
          "patterns": [
            /欧拉定理/i
          ]
        },
        {
          "label": "② 密钥生成与加解密公式（n=pq, φ(n)=(p-1)(q-1), gcd(e,φ(n))=1, ed≡1 mod φ(n), c=m^e mod n, m=c^d mod n）",
          "weight": 0.35,
          "patterns": [
            /\(p\s*-\s*1\)\s*\(q\s*-\s*1\)[\s\S]*m\s*\^\s*e[\s\S]*c\s*\^\s*d/i
          ]
        },
        {
          "label": "③ 安全性依据：大整数（大合数 n=pq）素因子分解困难性",
          "weight": 0.25,
          "patterns": [
            /(大整数|大合数|素因子).*分解/i
          ]
        },
        {
          "label": "④ 速度特点与应用定位：大数模幂运算慢于对称密码数个数量级，常用于会话密钥传递与数字签名",
          "weight": 0.2,
          "patterns": [
            /(速度慢|慢于对称|运算量大)[\s\S]*(会话密钥|密钥传递|混合加密|签名)/i
          ]
        }
      ],
      "techTokens": [
        "欧拉定理",
        "n = p × q",
        "φ(n) = (p - 1)(q - 1)",
        "m^e mod n",
        "c^d mod n",
        "素因子分解",
        "会话密钥"
      ],
      "explanation": "按题干四问“数学基础 → 密钥生成与加解密公式 → 大整数分解安全性 → 速度慢故作混合密钥传递与签名”逐层展开。"
    },
    {
      "id": 120,
      "origNo": "主观 40",
      "type": "essay",
      "score": 2,
      "category": "杂凑函数与消息认证",
      "stem": "综合论述加密与认证的区别，并说明杂凑函数在数字签名、消息篡改检测和伪随机数发生器三方面的应用。",
      "standardAnswer": "1. 加密与认证的本质区别：\n   - **安全目标不同**：加密旨在提供**数据机密性**，防止被动窃听者获知明文内容；认证旨在提供**数据完整性与数据源真实性**，防止主动攻击者篡改、伪造、插入或重放消息。\n   - **相互不可替代**：单纯加密不一定具备认证能力（例如流密码密文被攻击者按位翻转后仍能正常解密，但明文已被篡改而不自知）；反之，单纯认证（如明文附带 MAC）可确保报文未被篡改且来源可信，但报文内容本身对外完全公开不保密。\n2. 杂凑函数在三方面的核心应用：\n   ① **数字签名（先杂凑后签名）**：公钥签名运算慢，先用杂凑函数将任意长原始文件压缩为定长短摘要（如 256 bit），再仅用私钥对摘要 `H(M)` 签名，既大幅提升签验效率，又消除教材 RSA 的乘法同态伪造隐患；\n   ② **消息篡改检测（完整性校验）**：在软件分发、文件存储或通信传输中生成无密钥 `MDC`（结合安全信道发布校验值）或带共享密钥的 `HMAC`，借助雪崩效应与抗碰撞性，任何 1 比特篡改都会使重算摘要剧烈变化而被立即检出；\n   ③ **伪随机数发生器（PRNG / 密钥派生）**：利用杂凑函数的单向性（抗原象）与伪随机雪崩扩散特性，对高熵秘密种子与递增计数器/状态连续迭代 `R_i = H(seed || i)`，生成统计均匀且攻击者无法由已知输出反推内部种子状态的密码学安全伪随机序列。",
      "partialSample": "1. 加密与认证的区别：加密保护数据机密性以防被动窃听，认证保护数据完整性与数据源真实性以防主动篡改伪造，二者功能互补不可互替。\n2. 杂凑函数在三方面的应用：\n  ① 数字签名：先将长消息压缩为定长短摘要 H(M) 再签名，大幅提升签验效率；\n  ② 消息篡改检测：通过比对收发前后的 MDC 或 HMAC 摘要，可检出任意比特篡改；\n  ③ 伪随机数发生器：利用单向性迭代运算种子（seed），生成不可预测且不可反推种子的伪随机流。",
      "keypoints": [
        {
          "label": "① 加密与认证的区别（机密性防窃听 vs 完整性与源真实性防篡改伪造，二者不可互替）",
          "weight": 0.3,
          "patterns": [
            /机密性[\s\S]*(完整性|真实性)/i
          ]
        },
        {
          "label": "② 数字签名应用：先对长消息做 Hash 得定长短摘要再对摘要签名，提速并防同态伪造",
          "weight": 0.24,
          "patterns": [
            /数字签名[\s\S]*(摘要|H\(M\)|定长|效率)/i
          ]
        },
        {
          "label": "③ 消息篡改检测应用：通过比对 MDC / HMAC 摘要变化检出任意比特篡改",
          "weight": 0.23,
          "patterns": [
            /篡改[\s\S]*(MDC|HMAC|MAC|比对|校验)/i,
            /(MDC|HMAC)[\s\S]*篡改/i
          ]
        },
        {
          "label": "④ 伪随机数发生器应用：利用单向性与雪崩效应迭代种子 H(seed||i) 输出不可预测且不可反推种子的随机流",
          "weight": 0.23,
          "patterns": [
            /(伪随机|PRNG)[\s\S]*(种子|seed|单向性|反推|迭代)/i,
            /(种子|seed|迭代)[\s\S]*伪随机/i
          ]
        }
      ],
      "techTokens": [
        "数据机密性",
        "数据完整性",
        "数字签名",
        "H(M)",
        "MDC",
        "HMAC",
        "伪随机数发生器",
        "单向性"
      ],
      "explanation": "紧扣“1 组核心辨析（机密性 vs 完整性/真实性）+ 3 大 Hash 应用（签摘要提速、MDC/HMAC 验篡改、单向迭代种子造 PRNG）”四块采分点。"
    },
    {
      "id": 121,
      "origNo": "主观 41",
      "type": "essay",
      "score": 2,
      "category": "数字签名",
      "stem": "综合论述数字签名：说明其四项基本要求、与公钥加密及消息认证的区别，并列举三种特殊功能签名及其特点。",
      "standardAnswer": "1. 数字签名的四项基本要求：\n   ① 收方能够确认发方的签名，但不能伪造（`R1-条件`）；\n   ② 发方发出签名消息后，事后不能再否认所签发的消息（`S-条件`）；\n   ③ 收方对已收到的签名消息不能否认（`R2-条件`）；\n   ④ 第三者可以确认收发双方的消息传送，但不能伪造这一过程。\n2. 与公钥加密及消息认证的区别：\n   - **与公钥加密的区别**：目的与密钥使用方向相反——公钥加密用**接收方公钥**加密、接收方私钥解密，保护**机密性**（一对多可发、仅一人能读）；数字签名用**发送方私钥**签名、发送方公钥验证，保护**真实性、完整性与不可否认性**（仅一人能签、所有人可验）。\n   - **与消息认证的区别**：消息认证基于收发双方**共享对称密钥**，仅防外部篡改，因收方也能生成合法 MAC 故无法防止双方内部欺骗与抵赖；数字签名基于发方独有私钥，支持**第三方公开验证与纠纷仲裁**。\n3. 三种特殊功能数字签名及其特点：\n   ① **盲签名**：消息拥有者先用盲因子遮蔽消息，使签名者在**不知晓文件具体内容**的情况下完成签名，适用于匿名电子现金与电子投票；\n   ② **群签名**：群内合法成员可**匿名代表整个群体**签名，验证者凭群公钥只能确认签名出自该群而无法获知具体成员身份，必要时仅群管理员可打开签名追责，适用于匿名项目投标；\n   ③ **不可否认签名**：验证签名时**必须有签名者本人的在线合作参与**才能完成验证，防止数字作品被恶意复制散布与私下转验，同时配有否认协议防止签名者无理抵赖。",
      "partialSample": "1. 四项基本要求：\n  ① 收方能验证发送方签名但不能伪造；\n  ② 发方发出签名后事后不能否认；\n  ③ 收方对已收到的签名消息不能否认；\n  ④ 第三方能确认双方消息传送但不能伪造。\n2. 与公钥加密及消息认证的区别：\n  ① 与公钥加密区别：公钥加密用接收方公钥保机密，数字签名用发送方私钥保认证与抗抵赖；\n  ② 与消息认证区别：消息认证用共享对称密钥难防内部抵赖，数字签名支持第三方凭公钥仲裁。\n3. 三种特殊签名及特点：\n  ① 盲签名：签名者不知消息具体内容，用于保护隐私；\n  ② 群签名：成员可匿名代表群体签名，群管理员可追查真实身份；\n  ③ 不可否认签名：验证签名时必须经过签名者合作。",
      "keypoints": [
        {
          "label": "① 四项基本要求（收方能验不能伪造 R1、发方不否认 S、收方不否认已收 R2、第三者可确认不伪造）",
          "weight": 0.25,
          "patterns": [
            /不能伪造[\s\S]*发方.*不能(再)?否认[\s\S]*(第三者|第三方)/i
          ]
        },
        {
          "label": "② 与公钥加密的区别（接收方公钥保机密 vs 发送方私钥保认证抗抵赖）",
          "weight": 0.25,
          "patterns": [
            /接收方公钥[\s\S]*发送方私钥|发送方私钥[\s\S]*接收方公钥/i
          ]
        },
        {
          "label": "③ 与消息认证的区别（共享对称密钥不能防内部抵赖 vs 非对称支持第三方仲裁）",
          "weight": 0.2,
          "patterns": [
            /消息认证[\s\S]*(共享|对称|内部|仲裁)/i
          ]
        },
        {
          "label": "④ 列举三种特殊签名及特点（盲签名不知内容、群签名匿名代表群体且管理员可追责、不可否认签名需签名者合作验证）",
          "weight": 0.3,
          "patterns": [
            /盲签名[\s\S]*群签名[\s\S]*不可否认签名/i
          ]
        }
      ],
      "techTokens": [
        "R1-条件",
        "S-条件",
        "接收方公钥",
        "发送方私钥",
        "消息认证",
        "盲签名",
        "群签名",
        "不可否认签名"
      ],
      "explanation": "把单选 29/30/31/32/33、判断 68/69 与简答 13/14 融会贯通：四项条件 + 两组对比（公钥加密、消息认证）+ 三类特殊签名（盲签名、群签名、不可否认签名）。"
    },
    {
      "id": 122,
      "origNo": "主观 42",
      "type": "essay",
      "score": 2,
      "category": "PKI与密钥管理",
      "stem": "综合论述PKI信任体系：说明数字证书的构造与验证原理、证书链的层级验证过程，以及RA与CA的职责边界。",
      "standardAnswer": "1. 数字证书的构造与验证原理：\n   - **构造**：X.509 数字证书将主体身份标识与主体公钥安全绑定。CA 签发证书时，对除末尾“CA 的签名”字段外的全部主体字段（版本号、序列号、签名算法、颁发者、有效期、主体名、主体公钥、扩展项）做单向杂凑生成 `MDC`，再用 **CA 私钥**对 `MDC` 数字签名后填入“CA 的签名”字段。\n   - **验证**：依赖方先检查当前时间在证书有效期内，且通过 `CRL`（证书撤销列表）或 `OCSP` 确认证书序列号未被吊销；再用 **CA 公钥**解密“CA 的签名”还原 `MDC`，同时对证书主体字段重算杂凑值 `MDC'`，若 `MDC' = MDC` 则证书合法可信。\n2. 证书链的层级验证过程：\n   大规模 PKI 采用树状层次信任结构（`根 CA → 中间子 CA → 终端实体`）。验证目标用户证书时，验证者从本地预置且绝对可信的**自签名根 CA 证书（信任锚）公钥**出发，先验证下一级中间 CA 证书的签名与有效期/CRL 状态以确认中间 CA 公钥合法，再逐级向下用上一级 CA 公钥验证下一级证书，直至成功核验目标终端证书，构成完整闭合的信任链。\n3. RA 与 CA 的职责边界：\n   - **注册机构 `RA`**：面向用户的业务受理与审核前端，负责审查核验申请人的真实身份资料、受理证书注册与吊销申请并将审核通过的请求提交给 CA；**RA 不持有 CA 签名私钥，严禁代替 CA 签发证书**。\n   - **证书机构 `CA`**：PKI 的核心签发与信任权威，在严密物理与密码保护下保管 CA 私钥，依据 RA 审核结果**正式签发数字证书、维护并签发证书撤销列表（CRL）**。",
      "partialSample": "1. 数字证书构造与验证原理：\n  ① 构造：CA 对证书主体计算摘要 MDC，并用 CA 私钥签名生成证书；\n  ② 验证：先核查有效期与 CRL，再用 CA 公钥还原 MDC 并与重算的主体摘要比对。\n2. 证书链层级验证过程：从本地可信根 CA 自签名证书出发，用上级 CA 公钥逐级向下验证子 CA 证书，直至确认终端用户证书合法。\n3. RA 与 CA 职责边界：RA 负责前端申请者身份审核受理但无权签发证书；CA 保管私钥专门负责正式签发与吊销证书。",
      "keypoints": [
        {
          "label": "① 证书构造与验证原理（除签名字段外做 Hash 得 MDC 并用 CA 私钥签名；查有效期/CRL 并用 CA 公钥还原比对 MDC'=MDC）",
          "weight": 0.35,
          "patterns": [
            /MDC[\s\S]*CA\s*私钥[\s\S]*CA\s*公钥/i
          ]
        },
        {
          "label": "② 证书链层级验证过程（从本地可信根 CA 自签名证书出发，逐级向下验证子 CA 直至终端证书）",
          "weight": 0.35,
          "patterns": [
            /根\s*CA[\s\S]*逐级[\s\S]*(终端|用户|目标|证书链)/i
          ]
        },
        {
          "label": "③ RA 与 CA 职责边界（RA 负责前端身份审核受理但无权签发；CA 保管私钥负责正式签发证书与 CRL）",
          "weight": 0.3,
          "patterns": [
            /RA[\s\S]*(审核|身份)[\s\S]*(无权|不能|严禁|不可|不).*签发[\s\S]*CA[\s\S]*签发/i
          ]
        }
      ],
      "techTokens": [
        "X.509",
        "MDC",
        "CA 私钥",
        "CA 公钥",
        "CRL",
        "根 CA",
        "证书链",
        "RA"
      ],
      "explanation": "围绕 PKI 三大核心考点展开：① `MDC + CA 私钥` 构造与验签 + `有效期/CRL` 状态检查；② `根 CA → 子 CA → 终端` 逐级信任链推导；③ `RA 审身份不签发 vs CA 管私钥签证书与 CRL`。"
    },
    {
      "id": 123,
      "origNo": "主观 43",
      "type": "essay",
      "score": 2,
      "category": "IPSec与VPN",
      "stem": "综合论述IPSec VPN：说明IPSec的组成协议、两种工作模式的封装差异，以及TLS VPN与IPSec VPN的比较结论。",
      "standardAnswer": "1. IPSec 的三个组成协议：\n   - **认证头 `AH`**：提供数据源认证、无连接数据完整性与抗重放保护，**不提供数据加密**；\n   - **封装安全载荷 `ESP`**：提供数据加密（机密性）以及可选的数据源认证、完整性与抗重放保护；\n   - **因特网密钥交换 `IKE`**：自动完成通信双方身份认证、协商建立安全关联（`SA`）并动态分发更新会话密钥。\n2. 两种工作模式的封装差异：\n   - **传输模式（Transport Mode）**：仅对原 IP 数据包的**上层有效载荷（如 TCP/UDP 段）**进行加密或认证，**保留原始 IP 报头不变**，将 AH/ESP 头直接插入原 IP 头与传输层头之间；开销小，主要用于**端主机到端主机**的直接安全通信，但暴露原主机 IP 地址。\n   - **隧道模式（Tunnel Mode）**：将**整个原始 IP 数据包（包含原内部 IP 报头与载荷）**作为一个整体全部加密/认证封装，并在最外层加上**全新的外部安全网关 IP 报头**；可彻底隐藏内部私有网络拓扑与真实源目 IP，主要用于**网关到网关（站点到站点 VPN）**或远程主机到企业网关的安全隧道。\n3. TLS VPN 与 IPSec VPN 的比较结论：\n   - **工作层次与透明性**：IPSec VPN 工作在网络层（第 3 层），对所有基于 IP 的上层应用透明提供整网级互通，最适合**固定分支机构站点间的网对网互联**，但远程移动终端往往需安装配置专用客户端且易受 NAT 穿越阻碍；\n   - **客户端部署与访问粒度**：TLS（SSL）VPN 工作在传输层与应用层之间，最大优势是**用户无需安装配置专门客户端软件**（利用通用 Web 浏览器即可零客户端接入），NAT 穿透性好且支持细粒度到具体 Web/应用URL级别的权限控制，最适合**移动办公人员远程安全接入**。",
      "partialSample": "1. IPSec 组成协议：\n  ① AH：提供数据源认证与完整性保护，不提供加密；\n  ② ESP：提供数据加密（机密性）及可选认证与完整性保护；\n  ③ IKE：负责自动协商安全关联（SA）并动态分发密钥。\n2. 两种工作模式的封装差异：\n  ① 传输模式：保留原 IP 报头不变、仅保护上层载荷，适用于主机到主机；\n  ② 隧道模式：封装整个原 IP 包并添加新的外部网关 IP 报头，适用于网关到网关。\n3. TLS VPN 与 IPSec VPN 比较：IPSec VPN 在网络层对全应用透明，适合固定站点互联；TLS VPN 基于浏览器无需安装专用客户端且支持细粒度控制，更适合远程移动接入。",
      "keypoints": [
        {
          "label": "① IPSec 三大协议（AH 只认证不加密、ESP 加密与可选认证、IKE 协商 SA 与密钥）",
          "weight": 0.25,
          "patterns": [
            /\bAH\b[\s\S]*\bESP\b[\s\S]*\bIKE\b/i
          ]
        },
        {
          "label": "② 传输模式封装（仅保护上层载荷、保留原始 IP 头不变，适用于主机到主机）",
          "weight": 0.25,
          "patterns": [
            /传输模式[\s\S]*(保留原|原\s*IP\s*(报)?头不变|上层.*载荷)/i
          ]
        },
        {
          "label": "③ 隧道模式封装（封装整个原 IP 包并添加全新外部网关 IP 头，隐藏内网拓扑，适用于网关到网关 VPN）",
          "weight": 0.25,
          "patterns": [
            /隧道模式[\s\S]*整个(原|原始)?\s*IP[\s\S]*新.*IP\s*(报)?头/i
          ]
        },
        {
          "label": "④ TLS VPN 与 IPSec VPN 比较结论（IPSec 网络层全应用透明适合站点互联；TLS VPN 无需安装专用客户端、细粒度控制适合远程移动接入）",
          "weight": 0.25,
          "patterns": [
            /TLS[\s\S]*(无需|不需要|免).*客户端[\s\S]*(远程|浏览器|细粒度)/i
          ]
        }
      ],
      "techTokens": [
        "AH",
        "ESP",
        "IKE",
        "传输模式",
        "隧道模式",
        "新的外部安全网关 IP 报头",
        "TLS",
        "无需安装配置专门客户端"
      ],
      "explanation": "压轴 VPN 综合题：先答 `AH/ESP/IKE` 三协议，再对比传输模式（保原 IP 头、主机对主机）与隧道模式（全包封装加新外部 IP 头、网关对网关），最后点明 IPSec 适合站点互联而 TLS VPN 零客户端浏览器接入适合移动办公。"
    }
  ]
};
