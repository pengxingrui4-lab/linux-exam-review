/**
 * 《Web程序设计》大题 & 代码题 0 基础速成教学专页数据模块
 * 覆盖：5 道综合编程大题 (#206~#210) + 7 道简答大题 (#199~#205) + 49 道填空必背英文词速查表 (#150~#198)
 */
window.WEB_TUTORIAL_DATA = {
  id: "web_tutorial",
  title: "Web大题0基础速成",
  subtitle: "12 关喂饭级拆解 · 直抄雷达 + 偷鸡骨架 + 点词通关",
  blankCheatSheet: {
    title: "📑 49 道填空题 · 高频英文词速查卡",
    subtitle: "浓缩全卷 49 题共 32 组必考词，单指点任意行即可翻牌自测",
    groups: [
      {
        key: "html",
        label: "HTML 标签属性",
        items: [
          { cue: "定义导航栏区域的 HTML5 语义标签（连考3次）", ans: "<nav>", note: "navigation 前3个字母" },
          { cue: "页面主体内容标签 / 内嵌 CSS 样式标签", ans: "<body> / <style>", note: "#160, #166" },
          { cue: "引入外部 CSS 文件的标签 + 路径属性", ans: "<link> + href", note: "外链CSS用 href，脚本用 src" },
          { cue: "段落标签 / 强制换行空标签 / 超链接标签", ans: "<p> / <br> / <a>", note: "#153, #155, #161" },
          { cue: "插入图片标签 / 表单输入框标签", ans: "<img> / <input>", note: "#154, #157" },
          { cue: "无序列表标签 / 有序列表标签", ans: "<ul> / <ol>", note: "u=unordered无序，o=ordered有序" },
          { cue: "定义表格标签 / 表格表头单元格标签", ans: "<table> / <th>", note: "th = table header 表头加粗居中" },
          { cue: "HTML5 视频标签 / 音频标签", ans: "<video> / <audio>", note: "#162, #171" },
          { cue: "表单邮箱输入框 type 属性值", ans: "email", note: "type=\"email\" 原生校验@格式" }
        ]
      },
      {
        key: "css",
        label: "CSS 布局盒模型",
        items: [
          { cue: "选 class=\"container\" / 选 id=\"header\"", ans: ".container / #header", note: "类加点 . ，ID加井号 #" },
          { cue: "元素外边距 / 内边距（连考4次！）", ans: "margin / padding", note: "margin在外推别人，padding在内垫自己" },
          { cue: "宽度 / 圆角边框 / 盒子阴影", ans: "width / border-radius / box-shadow", note: "#155, #165, #169" },
          { cue: "文字颜色 / 字体大小 / 文本居中对齐值", ans: "color / font-size / center", note: "#151, #158, #159" },
          { cue: "背景颜色 / 背景图片重复平铺方式", ans: "background-color / background-repeat", note: "#156, #170" },
          { cue: "开启弹性盒布局 / 行内块级显示类型", ans: "display: flex / inline-block", note: "#165, #167" },
          { cue: "相对定位 / 绝对定位 / 固定定位（连考5次！）", ans: "position: relative / position: absolute / position: fixed", note: "子绝(absolute)父相(relative)，吸顶用fixed" },
          { cue: "单行省略号必配的不换行属性", ans: "white-space: nowrap", note: "配 overflow:hidden + text-overflow:ellipsis" },
          { cue: "响应式媒体查询屏幕设备关键字", ans: "screen", note: "@media screen and (max-width:768px)" },
          { cue: "【中文空】盒模型总宽 = 内容宽度 + __ + __ + 左右外边距", ans: "左右内边距 + 左右边框", note: "#195 必考公式" },
          { cue: "【中文空】ID 优先级 __ 类；属性优先级 __ 伪类", ans: "高于 / 等于", note: "#193 属性与伪类同属第3级" },
          { cue: "【中文空】CSS 控制页面 __ ，JS 实现 __ 交互", ans: "样式 / 动态", note: "#194 前端三层职责" }
        ]
      },
      {
        key: "js",
        label: "JS 语法与异步",
        items: [
          { cue: "三种声明关键字 / 其中具块级作用域的两个", ans: "var, let, const（块级：let 和 const）", note: "连考4次 #164,#184,#197,#198" },
          { cue: "检测基本数据类型 / 严格相等（不隐式转换）", ans: "typeof / ===", note: "严格相等写3个等号 ===" },
          { cue: "顺原型链测对象/数组操作符 / 专测数组静态方法", ans: "instanceof / Array.isArray()", note: "arr instanceof Array" },
          { cue: "字符串转整数（忽略前导空白）/ 转数字函数", ans: "parseInt / Number()", note: "#163, #186" },
          { cue: "数组尾部追加 / 无损合并新数组 / 拼接成字符串 / 条件过滤", ans: "push / concat / join() / filter", note: "#163,#176,#178,#183" },
          { cue: "按选择器获取 DOM 元素 / 创建新 DOM 元素", ans: "querySelector / createElement", note: "或写 document.querySelector()" },
          { cue: "阻止事件向上冒泡方法 / 事件流第3阶段名称", ans: "stopPropagation / 冒泡", note: "捕获 → 目标 → 冒泡；或写 event.stopPropagation()" },
          { cue: "访问当前所属对象实例 / 标识对象类型的构造器属性", ans: "this / constructor", note: "#174, #188" },
          { cue: "跳出循环或 switch 语句 / CommonJS 导出关键字", ans: "break / module.exports", note: "#175, #180" },
          { cue: "单次延迟执行定时器 / 异步对象与第3种失败状态", ans: "setTimeout / Promise / rejected", note: "pending → fulfilled / rejected" },
          { cue: "暂停 async 函数等待结果关键字 / 常用异步语法组合", ans: "await / async/await", note: "#182, #197" }
        ]
      }
    ]
  },

  stages: [
    // ==================== 第 1 关：编程 #206 ====================
    {
      stageNo: 1,
      questionId: 206,
      kind: "code",
      examTag: "编程大题 1 · #206",
      score: 4.5,
      shortLabel: "1. Flex+Grid响应式",
      title: "响应式顶部导航与三列卡片网格",
      plainGoal: "画一个网页壳子：顶部导航一左一右对齐，底下卡片电脑端排 3 列、手机端（≤768px）变 1 列，鼠标悬停卡片往上飘一点。",
      copyFromPrompt: [
        { token: "<header>", meaning: "顶部页眉" },
        { token: ".logo", meaning: "左侧站点名类名" },
        { token: "<nav>", meaning: "右侧导航标签" },
        { token: "<main>", meaning: "主体容器" },
        { token: ".card-grid", meaning: "网格容器类名" },
        { token: "<article class=\"card\">", meaning: "课程卡片标签" },
        { token: "@media (max-width: 768px)", meaning: "手机断点整句已印在题干！" },
        { token: ".card:hover", meaning: "悬停选择器已印在题干！" }
      ],
      cheatTip: "千万别写颜色、字号和中文内容！标准答案的 repeat(3, 1fr) 直接偷懒写成 1fr 1fr 1fr（3列各1份），手机端改成 1fr（1列），少背一个单词照样满分！",
      codeBlocks: [
        {
          code: "header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
          badge: "→ 顶部导航：排成一排 + 左右顶到头 + 上下居中",
          tone: "sky"
        },
        {
          code: ".card-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 20px;\n}",
          badge: "→ 桌面端：开网格 + 3列等宽(1fr写3遍) + 间距20px",
          tone: "emerald"
        },
        {
          code: ".card { transition: 0.3s; }\n.card:hover { transform: translateY(-4px); }",
          badge: "→ 悬停动效：0.3秒平滑过渡 + 沿Y轴负方向往上飘4px",
          tone: "amber"
        },
        {
          code: "@media (max-width: 768px) {\n  .card-grid { grid-template-columns: 1fr; }\n}",
          badge: "→ 手机端变单列：前半句抄题干，把3个1fr改成1个1fr",
          tone: "emerald"
        },
        {
          code: "<header><b class=\"logo\"></b><nav></nav></header>\n<main><div class=\"card-grid\"><article class=\"card\"></article></div></main>",
          badge: "→ HTML空壳：全抄题干标签套起来，里面一个字都不用填！",
          tone: "sky"
        }
      ],
      rawSkeleton: "<style>\nheader { display: flex; justify-content: space-between; align-items: center; }\n.card-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; }\n.card { transition: 0.3s; }\n.card:hover { transform: translateY(-4px); }\n@media (max-width: 768px) { .card-grid { grid-template-columns: 1fr; } }\n</style>\n<header><b class=\"logo\"></b><nav></nav></header>\n<main><div class=\"card-grid\"><article class=\"card\"></article></div></main>",
      vocabCards: [
        { word: "space-between", splitHint: "space(空隙) - between(在两边之间)", memory: "把空隙留在中间 = Logo和菜单顶到左右两头" },
        { word: "grid-template-columns", splitHint: "grid - template(模板) - columns(列，记得加s)", memory: "定义网格有几列；后面配 1fr 1fr 1fr 就是3等份" },
        { word: "transition / translateY(-4px)", splitHint: "transition(过渡时间) + translateY(纵向平移)", memory: "网页坐标越往上越小，往上浮必须写负数 -4px" }
      ],
      quiz: {
        promptTitle: "点选下方词块填满 4 个核心采分空位，即可通关第 1 关：",
        templateLines: [
          "header { display: flex; justify-content: {{0}}; align-items: center; }",
          ".card-grid { display: grid; {{1}}: 1fr 1fr 1fr; gap: 20px; }",
          ".card { {{2}}: 0.3s; }",
          ".card:hover { transform: {{3}}; }"
        ],
        blanks: [
          { answer: "space-between", accepted: ["space-between"] },
          { answer: "grid-template-columns", accepted: ["grid-template-columns"] },
          { answer: "transition", accepted: ["transition"] },
          { answer: "translateY(-4px)", accepted: ["translateY(-4px)", "translateY(-6px)"] }
        ],
        wordPool: [
          "space-between",
          "grid-template-columns",
          "transition",
          "translateY(-4px)",
          "space-around",
          "grid-columns",
          "translateX(4px)"
        ]
      }
    },

    // ==================== 第 2 关：编程 #207 ====================
    {
      stageNo: 2,
      questionId: 207,
      kind: "code",
      examTag: "编程大题 2 · #207",
      score: 4.5,
      shortLabel: "2. 事件委托待办",
      title: "DOM 事件流与事件委托（动态待办列表）",
      plainGoal: "不在每个按钮上绑事件，只在外层父列表 #todo-list 绑 1 个点击监听：点删除钮就删掉那一行 li，点文字就切换 done 完成类名，顺带用两句话答出 2 组概念对比。",
      copyFromPrompt: [
        { token: "#todo-list", meaning: "父级 ul 选择器" },
        { token: "<li>", meaning: "列表项标签" },
        { token: ".del-btn", meaning: "删除按钮类名" },
        { token: ".todo-text", meaning: "任务文字类名" },
        { token: "done", meaning: "完成状态类名" },
        { token: "e.target / e.currentTarget", meaning: "第(2)问两兄弟已印好" },
        { token: "e.preventDefault() / e.stopPropagation()", meaning: "第(3)问两方法已印好" }
      ],
      cheatTip: "别写复杂的 while 循环找父节点！直接用 e.target.closest('li') 一把抓出当前行，再用 e.target.matches('类名') 判断点了谁，3 行代码通杀！",
      codeBlocks: [
        {
          code: "document.querySelector('#todo-list').addEventListener('click', e => {",
          badge: "→ ① 只在父容器 #todo-list 上绑定 1 个 click 监听器（事件委托）",
          tone: "sky"
        },
        {
          code: "  const li = e.target.closest('li');\n  if (!li) return;",
          badge: "→ ② 顺着实际被点击的元素往上找最近的 li 那一行",
          tone: "emerald"
        },
        {
          code: "  if (e.target.matches('.del-btn')) li.remove();\n  if (e.target.matches('.todo-text')) li.classList.toggle('done');\n});",
          badge: "→ ③ 点了删除钮就删整行 li；点了文字就开关切换 done 类名",
          tone: "emerald"
        },
        {
          code: "// (2) e.target 是实际点击触发的子元素；e.currentTarget 是绑定监听器的父容器 #todo-list\n// (3) e.preventDefault() 取消默认行为；e.stopPropagation() 阻止事件冒泡传播",
          badge: "→ ④ 后两问直接各写半句大白话对仗，白拿 45% 分值！",
          tone: "amber"
        }
      ],
      rawSkeleton: "document.querySelector('#todo-list').addEventListener('click', e => {\n  const li = e.target.closest('li');\n  if (!li) return;\n  if (e.target.matches('.del-btn')) li.remove();\n  if (e.target.matches('.todo-text')) li.classList.toggle('done');\n});\n// (2) e.target 是实际触发事件的子元素，e.currentTarget 是绑定监听器的父容器 #todo-list。\n// (3) e.preventDefault() 用于取消浏览器默认行为，e.stopPropagation() 用于阻止事件冒泡传播。",
      vocabCards: [
        { word: "closest('li') & matches('.del-btn')", splitHint: "closest(最近祖先) + matches(匹配选择器)", memory: "事件委托黄金搭档：matches认人，closest抓行" },
        { word: "classList.toggle('done')", splitHint: "classList(类名表) . toggle(开关切换)", memory: "有 done 就删、没 done 就加，一行顶 if/else 四行" },
        { word: "target vs currentTarget", splitHint: "target(靶心=点谁是谁) vs current(当前绑事件的爹)", memory: "点按钮时 target 是按钮，currentTarget 永远是父列表 ul" }
      ],
      quiz: {
        promptTitle: "填出事件委托最核心的 4 个采分词即可通关第 2 关：",
        templateLines: [
          "document.querySelector('#todo-list').{{0}}('click', e => {",
          "  const li = e.target.{{1}}('li');",
          "  if (e.target.matches('.del-btn')) li.{{2}}();",
          "  if (e.target.matches('.todo-text')) li.{{3}}('done');",
          "});"
        ],
        blanks: [
          { answer: "addEventListener", accepted: ["addEventListener"] },
          { answer: "closest", accepted: ["closest"] },
          { answer: "remove", accepted: ["remove"] },
          { answer: "classList.toggle", accepted: ["classList.toggle"] }
        ],
        wordPool: [
          "addEventListener",
          "closest",
          "remove",
          "classList.toggle",
          "onclick",
          "parentNode",
          "classList.change"
        ]
      }
    },

    // ==================== 第 3 关：编程 #208 ====================
    {
      stageNo: 3,
      questionId: 208,
      kind: "code",
      examTag: "编程大题 3 · #208",
      score: 4.5,
      shortLabel: "3. 表单防提交校验",
      title: "注册表单综合校验与防默认刷新提交",
      plainGoal: "拦住表单默认的刷新跳转，依次检查：① 邮箱带 @ 和点；② 密码≥8位且同时有字母和数字；③ 两次密码一样。错了就在 #msg 显示原因，全对就打印注册对象。",
      copyFromPrompt: [
        { token: "#reg-form", meaning: "表单 ID" },
        { token: "submit", meaning: "表单提交事件名" },
        { token: "#email / #password / #confirm-pwd", meaning: "三个输入框 ID" },
        { token: "#msg", meaning: "提示文字区 ID" },
        { token: "{ email, password, createdAt }", meaning: "要打印的对象键名已全给！" }
      ],
      cheatTip: "考场忘了复杂邮箱/密码正则千万别慌！邮箱直接写 /\\S+@\\S+\\.\\S+/.test(email)（非空+@+非空+.+非空），密码拆成 3 个小判断：length < 8 || !/[a-z]/i.test(pwd) || !/\\d/.test(pwd)，零出错稳拿满分！",
      codeBlocks: [
        {
          code: "document.querySelector('#reg-form').addEventListener('submit', e => {\n  e.preventDefault();",
          badge: "→ ① 监听 submit 并第一行立刻拦住浏览器默认刷新跳转（必考！）",
          tone: "amber"
        },
        {
          code: "  const email = document.querySelector('#email').value.trim();\n  const password = document.querySelector('#password').value;\n  const confirm = document.querySelector('#confirm-pwd').value;\n  const msg = document.querySelector('#msg');",
          badge: "→ ② 读出输入框的值（邮箱顺手 .trim() 去掉首尾空格）",
          tone: "sky"
        },
        {
          code: "  if (!/\\S+@\\S+\\.\\S+/.test(email)) return msg.textContent = '邮箱格式错误';\n  if (password.length < 8 || !/[a-z]/i.test(password) || !/\\d/.test(password) || password !== confirm) {\n    return msg.textContent = '密码需至少8位含字母数字且两次一致';\n  }",
          badge: "→ ③ 万能偷鸡校验：测邮箱@、测长度<8/没字母/没数字/两次不等，return中止",
          tone: "emerald"
        },
        {
          code: "  msg.textContent = '注册成功';\n  console.log({ email, password, createdAt: Date.now() });\n});",
          badge: "→ ④ 全部通过：#msg 提示成功，并组装带 createdAt 时间戳的对象打印",
          tone: "sky"
        }
      ],
      rawSkeleton: "document.querySelector('#reg-form').addEventListener('submit', e => {\n  e.preventDefault();\n  const email = document.querySelector('#email').value.trim();\n  const password = document.querySelector('#password').value;\n  const confirm = document.querySelector('#confirm-pwd').value;\n  const msg = document.querySelector('#msg');\n  if (!/\\S+@\\S+\\.\\S+/.test(email)) return msg.textContent = '邮箱格式错误';\n  if (password.length < 8 || !/[a-z]/i.test(password) || !/\\d/.test(password) || password !== confirm) {\n    return msg.textContent = '密码校验未通过';\n  }\n  msg.textContent = '注册成功';\n  console.log({ email, password, createdAt: Date.now() });\n});",
      vocabCards: [
        { word: "e.preventDefault()", splitHint: "prevent(阻止) + Default(默认刷新提交)", memory: "表单 submit 题不写这一句，页面直接刷新白干，占 25% 分值！" },
        { word: "/\\S+@\\S+\\.\\S+/.test(email)", splitHint: "\\S+(非空白) @ \\S+ \\.(真点号) \\S+ .test()", memory: "最好背的万能邮箱正则：有字 + @ + 有字 + 点 + 有字" },
        { word: "msg.textContent", splitHint: "text(纯文本) + Content(内容)", memory: "安全写入提示文字（不会触发 XSS，比 innerHTML 更规范）" }
      ],
      quiz: {
        promptTitle: "填出表单校验的 4 个生死采分词即可通关第 3 关：",
        templateLines: [
          "regForm.addEventListener('submit', e => {",
          "  {{0}};",
          "  const email = emailEl.{{1}};",
          "  if (!/\\S+@\\S+\\.\\S+/.{{2}}(email)) return msg.textContent = '邮箱错';",
          "  if (pwd.length < 8 || pwd {{3}} confirm) return msg.textContent = '密码错';",
          "});"
        ],
        blanks: [
          { answer: "e.preventDefault()", accepted: ["e.preventDefault()"] },
          { answer: "value.trim()", accepted: ["value.trim()"] },
          { answer: "test", accepted: ["test"] },
          { answer: "!==", accepted: ["!=="] }
        ],
        wordPool: [
          "e.preventDefault()",
          "value.trim()",
          "test",
          "!==",
          "e.stopPropagation()",
          "match",
          "==="
        ]
      }
    },

    // ==================== 第 4 关：编程 #209 ====================
    {
      stageNo: 4,
      questionId: 209,
      kind: "code",
      examTag: "编程大题 4 · #209",
      score: 4.5,
      shortLabel: "4. Class类继承",
      title: "ES6 Class 继承与原型链指向等式",
      plainGoal: "这题 80% 代码题干都帮你写好了！先写父类 User，再用 extends 写子类 Admin（用 super 借父类的属性和方法），最后默写一条指到 null 的原型链等式。",
      copyFromPrompt: [
        { token: "class User", meaning: "基类名" },
        { token: "constructor(name, role = 'student')", meaning: "父类构造参数原样照抄！" },
        { token: "getInfo()", meaning: "原型方法名" },
        { token: "extends / Admin", meaning: "继承关键字与子类名" },
        { token: "constructor(name, permissions = [])", meaning: "子类构造参数原样照抄！" },
        { token: "super(name, 'admin')", meaning: "连传什么参题干都印好了！" },
        { token: "super.getInfo()", meaning: "复用父类方法已印好！" },
        { token: "const admin = new Admin('Alice', ['audit', 'publish'])", meaning: "实例化代码整行照抄！" }
      ],
      cheatTip: "子类 constructor 里第一行必须先写 super(...) 才能用 this！最后一问原型链不用写长篇大论，直接默写两行 === 等式链一直指到终点 null 就拿满 30% 分！",
      codeBlocks: [
        {
          code: "class User {\n  constructor(name, role = 'student') { this.name = name; this.role = role; }\n  getInfo() { return `用户: ${this.name} (${this.role})`; }\n}",
          badge: "→ ① 基类 User：constructor 把参数挂到 this 上，再写 getInfo() 方法",
          tone: "sky"
        },
        {
          code: "class Admin extends User {\n  constructor(name, permissions = []) {\n    super(name, 'admin');\n    this.permissions = permissions;\n  }\n  getInfo() { return `${super.getInfo()} [${this.permissions}]`; }\n}",
          badge: "→ ② 子类 extends 继承：首行调 super() 借属性，重写方法调 super.getInfo()",
          tone: "emerald"
        },
        {
          code: "const admin = new Admin('Alice', ['audit', 'publish']);\n// Admin.prototype.constructor === Admin\n// Object.getPrototypeOf(admin) === Admin.prototype -> User.prototype -> Object.prototype -> null",
          badge: "→ ③ 原型链万能等式：实例原型 → 子类原型 → 父类原型 → Object原型 → null",
          tone: "amber"
        }
      ],
      rawSkeleton: "class User {\n  constructor(name, role = 'student') { this.name = name; this.role = role; }\n  getInfo() { return `用户: ${this.name} (${this.role})`; }\n}\nclass Admin extends User {\n  constructor(name, permissions = []) {\n    super(name, 'admin');\n    this.permissions = permissions;\n  }\n  getInfo() { return `${super.getInfo()} [${this.permissions}]`; }\n}\nconst admin = new Admin('Alice', ['audit', 'publish']);\n// Admin.prototype.constructor === Admin\n// Object.getPrototypeOf(admin) === Admin.prototype -> User.prototype -> Object.prototype -> null",
      vocabCards: [
        { word: "class Admin extends User", splitHint: "extends(扩展/继承，注意末尾有 s)", memory: "子类 extends 父类" },
        { word: "super(...) 与 super.getInfo()", splitHint: "super = 呼叫父类老爹", memory: "当函数调 super() 是跑父类构造器；加点调 super.xxx() 是借父类方法" },
        { word: "... -> Object.prototype -> null", splitHint: "原型链最终尽头永远是 null", memory: "漏写终点 null 会扣分，记住“万物归空 null”" }
      ],
      quiz: {
        promptTitle: "填出 Class 继承与原型链的 4 个核心词即可通关第 4 关：",
        templateLines: [
          "class Admin {{0}} User {",
          "  constructor(name, p = []) { {{1}}; this.permissions = p; }",
          "  getInfo() { return {{2}} + this.permissions; }",
          "}",
          "// 原型链查找终点：Admin.prototype -> User.prototype -> Object.prototype -> {{3}}"
        ],
        blanks: [
          { answer: "extends", accepted: ["extends"] },
          { answer: "super(name, 'admin')", accepted: ["super(name, 'admin')", "super(name,'admin')"] },
          { answer: "super.getInfo()", accepted: ["super.getInfo()"] },
          { answer: "null", accepted: ["null"] }
        ],
        wordPool: [
          "extends",
          "super(name, 'admin')",
          "super.getInfo()",
          "null",
          "implements",
          "this.getInfo()",
          "undefined"
        ]
      }
    },

    // ==================== 第 5 关：编程 #210 ====================
    {
      stageNo: 5,
      questionId: 210,
      kind: "code",
      examTag: "编程大题 5 · #210",
      score: 4.5,
      shortLabel: "5. 异步请求与缓存",
      title: "async/await 异步请求与 localStorage 离线降级",
      plainGoal: "这题 95% 的方法名全印在卷子上了！套一个 try...catch 壳子：有网成功就存进 localStorage 返回；断网报错进 catch 就从 localStorage 读旧缓存兜底返回。",
      copyFromPrompt: [
        { token: "loadCourseData(url)", meaning: "函数签名已给" },
        { token: "async / await / fetch(url)", meaning: "请求关键字已给" },
        { token: "res.ok / throw new Error", meaning: "状态检查已给" },
        { token: "await res.json()", meaning: "解析 JSON 已给" },
        { token: "JSON.stringify() / JSON.parse()", meaning: "序列化一对已给" },
        { token: "localStorage / 'course_cache'", meaning: "存储对象与键名已给" },
        { token: "{ source: 'network', data } 等 3 个返回对象", meaning: "返回值格式全印在题干！" }
      ],
      cheatTip: "死记两个最容易漏的细节：① fetch 遇到 404/500 不会自动报错，必须写 if (!res.ok) throw new Error('err')；② 存进去用 stringify(变字符串)，取出来用 parse(还原对象)！",
      codeBlocks: [
        {
          code: "async function loadCourseData(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('HTTP异常');\n    const data = await res.json();",
          badge: "→ ① try 里三步曲：await 发请求 → !res.ok 主动抛错 → await 解析 json",
          tone: "sky"
        },
        {
          code: "    localStorage.setItem('course_cache', JSON.stringify(data));\n    return { source: 'network', data };",
          badge: "→ ② 请求成功：stringify 转字符串存入 localStorage，返回 network 数据",
          tone: "emerald"
        },
        {
          code: "  } catch (e) {\n    const raw = localStorage.getItem('course_cache');\n    return raw ? { source: 'cache', data: JSON.parse(raw) } : { source: 'empty', data: [] };\n  }\n}",
          badge: "→ ③ catch 兜底：getItem 读缓存，有就 parse 还原返回，没有就返空数组 []",
          tone: "amber"
        }
      ],
      rawSkeleton: "async function loadCourseData(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('err');\n    const data = await res.json();\n    localStorage.setItem('course_cache', JSON.stringify(data));\n    return { source: 'network', data };\n  } catch (e) {\n    const raw = localStorage.getItem('course_cache');\n    return raw ? { source: 'cache', data: JSON.parse(raw) } : { source: 'empty', data: [] };\n  }\n}",
      vocabCards: [
        { word: "if (!res.ok) throw new Error('err')", splitHint: "!res.ok(状态码非200~299) -> 主动抛错跳进 catch", memory: "必占 20% 独立采分点！漏写这句遇到 404 不会走缓存降级" },
        { word: "setItem + JSON.stringify(data)", splitHint: "set(存) 配 string-ify(变成字符串)", memory: "localStorage 只能存字符串，存对象前必须先打包成字符串" },
        { word: "getItem + JSON.parse(raw)", splitHint: "get(取) 配 parse(解析还原对象)", memory: "取出来后用 JSON.parse 拆包还原，没缓存兜底返回 []" }
      ],
      quiz: {
        promptTitle: "填出异步请求与缓存降级的 4 个关键空位即可通关全部编程大题：",
        templateLines: [
          "async function loadCourseData(url) {",
          "  try {",
          "    const res = {{0}};",
          "    if ({{1}}) throw new Error('err');",
          "    const data = await res.json();",
          "    localStorage.setItem('course_cache', {{2}});",
          "    return { source: 'network', data };",
          "  } catch (e) {",
          "    const raw = localStorage.getItem('course_cache');",
          "    return raw ? { source: 'cache', data: {{3}} } : { source: 'empty', data: [] };",
          "  }",
          "}"
        ],
        blanks: [
          { answer: "await fetch(url)", accepted: ["await fetch(url)"] },
          { answer: "!res.ok", accepted: ["!res.ok"] },
          { answer: "JSON.stringify(data)", accepted: ["JSON.stringify(data)"] },
          { answer: "JSON.parse(raw)", accepted: ["JSON.parse(raw)"] }
        ],
        wordPool: [
          "await fetch(url)",
          "!res.ok",
          "JSON.stringify(data)",
          "JSON.parse(raw)",
          "fetch(url)",
          "res.error",
          "JSON.toObject(raw)"
        ]
      }
    },

    // ==================== 第 6 关：简答 #199 ====================
    {
      stageNo: 6,
      questionId: 199,
      kind: "short",
      examTag: "简答大题 1 · #199",
      score: 3.0,
      shortLabel: "6. 语义标签与表单",
      title: "HTML5 六大语义标签与表单原生校验",
      plainGoal: "不用写长篇解释！把题干给的 6 个标签各配 2 个中文字、说出 3 个好处（SEO / 读屏无障碍 / 好维护）、再把 4 个表单属性各配 2 个字 + “未通过自动拦截提交”就满分！",
      analogy: {
        icon: "🏠",
        title: "0 基础 10 秒画面记忆：给房子贴门牌 vs 全叫“房间”",
        text: "以前全写 <div> 就像整栋楼每个门牌都写“房间”，搜索引擎爬虫和盲人读屏软件根本摸不清哪是客厅哪是厨房；HTML5 语义化就是贴上「门头 header / 路标 nav / 主厅 main / 独立客房 article / 侧边储物间 aside / 地基页脚 footer」，表单属性 required 等就像门口保安，没填对直接拦住不让提交！"
      },
      copyFromPrompt: [
        { token: "<header> <nav> <main> <article> <aside> <footer>", meaning: "6个标签全在题干(1)里" },
        { token: "required / minlength / pattern / type=\"email\"", meaning: "4个校验属性全在题干(3)里" }
      ],
      mnemonic: "头导主文侧脚 · 搜障维三优 · 必短正邮拦提交",
      fastPoints: [
        "1. `<header>` **页眉**、`<nav>` **导航**、`<main>` **唯一主体**、`<article>` **独立文章**、`<aside>` **侧栏**、`<footer>` **页脚**。",
        "2. 三大优势：利于 **SEO**（搜索引擎抓取）、读屏器**无障碍**访问、提升代码**可维护性**。",
        "3. `required` **必填**、`minlength` **最短长度**、`pattern` **正则**、`type=\"email\"` **邮箱**；未通过则自动**拦截提交**（例：`<input type=\"email\" required>`）。"
      ],
      rawSkeleton: "1. <header>页眉、<nav>导航、<main>唯一主体、<article>独立文章、<aside>侧栏、<footer>页脚。\n2. 利于 SEO、读屏无障碍与代码可维护性。\n3. required必填、minlength最短、pattern正则、type=\"email\"邮箱，未通过则拦截提交（<input required>）。",
      quiz: {
        promptTitle: "点选补全第 6 关的 4 个核心采分词：",
        templateLines: [
          "1. <header>页眉、<nav>导航、<main>{{0}}、<article>独立文章、<aside>侧栏、<footer>页脚。",
          "2. 三大优势：利于 {{1}}、读屏{{2}}与代码可维护性。",
          "3. required必填、minlength最短、pattern正则、email邮箱，未通过则自动{{3}}（<input required>）。"
        ],
        blanks: [
          { answer: "唯一主体", accepted: ["唯一主体", "主体"] },
          { answer: "SEO", accepted: ["SEO", "搜索引擎优化"] },
          { answer: "无障碍", accepted: ["无障碍"] },
          { answer: "拦截提交", accepted: ["拦截提交", "阻止提交"] }
        ],
        wordPool: ["唯一主体", "SEO", "无障碍", "拦截提交", "多个主体", "异步刷新", "清空表单"]
      }
    },

    // ==================== 第 7 关：简答 #200 ====================
    {
      stageNo: 7,
      questionId: 200,
      kind: "short",
      examTag: "简答大题 2 · #200",
      score: 3.0,
      shortLabel: "7. 盒模型与清浮动",
      title: "标准盒 vs 怪异盒宽度计算 & 清除浮动",
      plainGoal: "算清两组超简单加法（标准盒往外加变胖 250/270，怪异盒包在里面不变 200/220），再答一句“float 脱离文档流致父高度塌陷”和两个清浮动药方（BFC / ::after clear:both）。",
      analogy: {
        icon: "📦",
        title: "0 基础 10 秒画面记忆：买鞋盒塞泡沫纸",
        text: "题目给 width:200, padding:20(左右共40), border:5(左右共10), margin:10(左右共20)：① 标准盒(content-box)的 200 是净鞋长，往外包泡沫和硬纸板后盒子变胖成 200+40+10=250（算上外间距占宽 270）；② 怪异盒(border-box)的 200 直接锁死外盒总宽就是 200（算上外间距占宽 220）！浮动塌陷就像孩子飘到半空（脱离文档流），没设高度的纸箱失去了支撑直接瘪成 0。"
      },
      copyFromPrompt: [
        { token: "content-box / border-box", meaning: "两种盒模型名已印好" },
        { token: "width:200 / padding:20 / border:5 / margin:10", meaning: "计算数字在题干里" },
        { token: "float: left / BFC / .clearfix::after", meaning: "清浮动两种方案名已印好！" }
      ],
      mnemonic: "标仅内容250/270 · 怪含边垫200/220 · 脱流塌陷 · BFC与after清浮",
      fastPoints: [
        "1. 标准盒 `content-box` width **仅算内容**（可见宽 `250px` / 总占宽 `270px`）；怪异盒 `border-box` **含内边距与边框**（可见宽 `200px` / 总占宽 `220px`）。",
        "2. 子元素设 `float` **脱离文档流**，导致未设高度的父容器发生高度**塌陷**。",
        "3. 清浮动方案：① 父容器设 `display: flow-root`（或 `overflow: hidden`）触发 **BFC**；② `.clearfix::after { content: ''; display: block; clear: both; }`。"
      ],
      rawSkeleton: "1. 标准盒 content-box 仅算内容（250px/270px）；怪异盒 border-box 含内边距边框（200px/220px）。\n2. 子元素 float 脱离文档流，致父容器高度塌陷。\n3. 父设 display: flow-root 触发 BFC，或用 .clearfix::after { content: ''; display: block; clear: both; } 清除浮动。",
      quiz: {
        promptTitle: "点选补全第 7 关盒模型数字与清浮动核心词：",
        templateLines: [
          "1. 标准盒 content-box 仅算内容（可见宽/总占宽为 {{0}}）；怪异盒 border-box 含内边距边框（{{1}}）。",
          "2. 子元素 float {{2}}，导致父容器高度塌陷。",
          "3. 父设 display: flow-root 触发 BFC，或用 ::after 配 {{3}} 清除浮动。"
        ],
        blanks: [
          { answer: "250px/270px", accepted: ["250px/270px", "250/270"] },
          { answer: "200px/220px", accepted: ["200px/220px", "200/220"] },
          { answer: "脱离文档流", accepted: ["脱离文档流"] },
          { answer: "clear: both", accepted: ["clear: both", "clear:both"] }
        ],
        wordPool: ["250px/270px", "200px/220px", "脱离文档流", "clear: both", "220px/240px", "阻塞渲染", "float: none"]
      }
    },

    // ==================== 第 8 关：简答 #201 ====================
    {
      stageNo: 8,
      questionId: 201,
      kind: "short",
      examTag: "简答大题 3 · #201",
      score: 3.0,
      shortLabel: "8. CSS优先级权重",
      title: "CSS 选择器优先级四元组与层叠比较",
      plainGoal: "按官衔从大到小背出 7 级顺序，记住“从左往右逐位比、绝不进位、符号0分、:not算括号里”，最后数一下题干两道算术题的 (a,b,c,d) 个数即可！",
      analogy: {
        icon: "👑",
        title: "0 基础 10 秒画面记忆：军衔比大小（1个将军碾压100个士兵）",
        text: "把 (a, b, c, d) 想成（皇帝行内, 将军#ID, 队长.类/:伪类/[属性], 士兵标签/::伪元素）：1个将军(0,1,0,0) 永远大于 99个队长(0,0,99,0)，绝不进位！第一组 #nav .item a:hover 有 1个ID、2个类/伪类(.item和:hover)、1个标签(a) = (0,1,2,1)，大于 (0,1,1,3)；第二组两队兵力都是 (0,0,2,1) 平手，谁写在后面谁赢（同权后写覆盖）！"
      },
      copyFromPrompt: [
        { token: "!important > 行内 > ID > 类/伪类/属性 > 标签/伪元素 > 通配* > 继承", meaning: "7个层级名全印在题干(1)括号里！" },
        { token: "空格 > + ~ 与 :not()", meaning: "组合符与否定伪类在题干(2)里" }
      ],
      mnemonic: "重行ID类标通继 · 逐位不进位 · 符零not算内 · 同权后写胜",
      fastPoints: [
        "1. 层级：`!important` > **行内样式** > **ID** > **类/伪类/属性** > **标签/伪元素** > **通配符 `*`** > **继承**；四元组 `(a,b,c,d)` 逐位比较且**不进位**。",
        "2. 关系组合符（`>` `+` `~`）**零权重**，否定伪类 `:not()` 本身不计分、**只计括号内**选择器权重。",
        "3. 第一组 `(0, 1, 2, 1) > (0, 1, 1, 3)` 前者生效；第二组同权 `(0, 0, 2, 1)`（若 `.menu .link` 缺标签为 `(0,0,2,0)` 则后者高；同权时按**后声明覆盖**生效）。"
      ],
      rawSkeleton: "1. 权重：!important > 行内 > ID > 类/伪类/属性 > 标签/伪元素 > 通配 * > 继承，四元组逐位比且不进位。\n2. 关系组合符零权重，:not() 只计括号内权重。\n3. 第一组 (0, 1, 2, 1) > (0, 1, 1, 3) 前者胜；第二组 (0, 0, 2, 0) 与 (0, 0, 2, 1) 后者胜（若同权重则按后写覆盖生效）。",
      quiz: {
        promptTitle: "点选补全第 8 关 CSS 优先级的 4 个采分关键点：",
        templateLines: [
          "1. !important > 行内 > ID > 类/伪类/属性 > 标签/伪元素 > 通配* > 继承，逐位比较且{{0}}。",
          "2. 关系组合符零权重，{{1}} 本身不计分、只计括号内权重。",
          "3. #nav .item a:hover 权重为 {{2}} > (0, 1, 1, 3)；同权重冲突时按{{3}}原则生效。"
        ],
        blanks: [
          { answer: "不进位", accepted: ["不进位"] },
          { answer: ":not()", accepted: [":not()", ":not"] },
          { answer: "(0, 1, 2, 1)", accepted: ["(0, 1, 2, 1)", "(0,1,2,1)"] },
          { answer: "后写覆盖", accepted: ["后写覆盖", "后声明覆盖"] }
        ],
        wordPool: ["不进位", ":not()", "(0, 1, 2, 1)", "后写覆盖", "满10进1", ":hover", "(0, 1, 1, 2)", "先写优先"]
      }
    },

    // ==================== 第 9 关：简答 #202 ====================
    {
      stageNo: 9,
      questionId: 202,
      kind: "short",
      examTag: "简答大题 4 · #202",
      score: 3.0,
      shortLabel: "9. Flex/Grid与3种居中",
      title: "Flex vs Grid 对比 & 未知宽高水平垂直居中 3 方案",
      plainGoal: "第一问就记 4 个字：“Flex 管一维单行/列，Grid 管二维行列网格”；第二问默写 3 套超短的水平垂直双居中 CSS（Flex 双 center、Grid 一句 place-items、子绝父相 50% 回退 -50%）。",
      analogy: {
        icon: "🎯",
        title: "0 基础 10 秒画面记忆：排队 vs 棋盘 · 靶心三连招",
        text: "Flex 像小朋友排成一排对齐（只管单方向一维），Grid 像画好横竖格子的象棋盘（同时管行和列二维 `grid-template-columns`）。让小盒子正中靶心最爽的是 Grid，只要 `display: grid; place-items: center` 两行搞定！"
      },
      copyFromPrompt: [
        { token: "Flexbox / CSS Grid", meaning: "两大布局名已给" },
        { token: ".parent / .box", meaning: "父子容器类名已印在题干(2)里！" }
      ],
      mnemonic: "Flex一维Grid二维 · 双center · place-items · 子绝父相50%退半",
      fastPoints: [
        "1. `Flex` 是一维局部单轴对齐（`justify-content`），`Grid` 是二维行列网格骨架（`grid-template-columns`）。",
        "2. 居中① **Flex 双中**：`.parent { display: flex; justify-content: center; align-items: center; }`；居中② **Grid 一句**：`.parent { display: grid; place-items: center; }`。",
        "3. 居中③ **子绝父相**：`.parent { position: relative; } .box { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }`。"
      ],
      rawSkeleton: "1. Flex 管一维单轴对齐，Grid 管二维行列网格（grid-template-columns）。\n2. 方案一：.parent { display: flex; justify-content: center; align-items: center; }\n方案二：.parent { display: grid; place-items: center; }\n方案三：.parent { position: relative; } .box { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }",
      quiz: {
        promptTitle: "点选补全第 9 关布局维度与三种居中的 4 个核心词：",
        templateLines: [
          "1. Flex 负责{{0}}单轴布局，Grid 负责{{1}}行列网格（grid-template-columns）。",
          "2. Flex居中：display: flex; justify-content: center; align-items: center;",
          "3. Grid居中：display: grid; {{2}};",
          "4. 定位居中：子设 position: absolute; top: 50%; left: 50%; transform: {{3}};"
        ],
        blanks: [
          { answer: "一维", accepted: ["一维"] },
          { answer: "二维", accepted: ["二维"] },
          { answer: "place-items: center", accepted: ["place-items: center", "place-items:center"] },
          { answer: "translate(-50%, -50%)", accepted: ["translate(-50%, -50%)", "translate(-50%,-50%)"] }
        ],
        wordPool: ["一维", "二维", "place-items: center", "translate(-50%, -50%)", "三维", "align-self: middle", "translate(50%, 50%)"]
      }
    },

    // ==================== 第 10 关：简答 #203 ====================
    {
      stageNo: 10,
      questionId: 203,
      kind: "short",
      examTag: "简答大题 5 · #203",
      score: 3.0,
      shortLabel: "10. JS类型·内存与===",
      title: "JS 数据类型（栈/堆）、类型检测与 == / === 判等",
      plainGoal: "答出三件事：① 7种基本类型存栈内存、引用类型存堆内存；② typeof 会把 null 误判成 object，最准万能法是 Object.prototype.toString.call()；③ == 会瞎转类型，=== 严判类型和值（且 NaN 连自己都不等）。",
      analogy: {
        icon: "🗝️",
        title: "0 基础 10 秒画面记忆：口袋装现金（栈）vs 口袋装仓库钥匙（堆）",
        text: "数字/字符串等 7 种原始类型很小，像口袋直接装 100 块现金（栈内存），复印一份给别人互不影响；对象/数组很大，本体放在大仓库（堆内存），口袋里只装一把仓库钥匙（引用地址），把钥匙配一把给别人，两个人改的是同一个仓库！"
      },
      copyFromPrompt: [
        { token: "typeof / instanceof / Object.prototype.toString.call()", meaning: "三大检测手段全印在题干(2)里，直接抄！" },
        { token: "== 与 ===", meaning: "两个判等符号已印在题干(3)里" }
      ],
      mnemonic: "7原存栈引存堆 · typeof错null · toString万能 · ===禁隐转NaN不自等",
      fastPoints: [
        "1. **7 种原始类型**（`number/string/boolean/undefined/null/symbol/bigint`）按值存**栈内存**；对象数组等**引用类型**本体存**堆内存**（栈存引用地址）。",
        "2. `typeof` 测基本类型但会误判 **`typeof null === 'object'`** 且分不清数组；`instanceof` 顺**原型链**测实例；`Object.prototype.toString.call()` **万能最准**。",
        "3. `==` 会做**隐式类型转换**（如 `0 == ''` 为真）；`===` **严判类型与值**不转换（特例：**`NaN !== NaN`** 不自等，需用 `Number.isNaN`）。"
      ],
      rawSkeleton: "1. 7种原始类型（number/string/boolean/undefined/null/symbol/bigint）按值存栈内存；引用类型存堆内存，赋值拷贝栈中地址。\n2. typeof 误判 typeof null === 'object' 且无法区分数组；instanceof 顺原型链检测；Object.prototype.toString.call() 万能精准。\n3. == 会发生隐式类型转换（如 0 == ''），=== 严判类型和值不转换（特例 NaN !== NaN）。",
      quiz: {
        promptTitle: "点选补全第 10 关 JS 类型与判等的 4 个必考词：",
        templateLines: [
          "1. 7种原始类型按值存{{0}}，对象等引用类型本体存{{1}}。",
          "2. typeof 的经典缺陷是 typeof null === '{{2}}'；Object.prototype.toString.call 万能最准。",
          "3. == 会发生{{3}}，=== 严格比对类型与值（且 NaN 不等于自身）。"
        ],
        blanks: [
          { answer: "栈内存", accepted: ["栈内存", "栈"] },
          { answer: "堆内存", accepted: ["堆内存", "堆"] },
          { answer: "object", accepted: ["object"] },
          { answer: "隐式类型转换", accepted: ["隐式类型转换", "隐式转换"] }
        ],
        wordPool: ["栈内存", "堆内存", "object", "隐式类型转换", "硬盘缓存", "null", "深拷贝"]
      }
    },

    // ==================== 第 11 关：简答 #204 ====================
    {
      stageNo: 11,
      questionId: 204,
      kind: "short",
      examTag: "简答大题 6 · #204",
      score: 3.0,
      shortLabel: "11. let/const与箭头this",
      title: "ES6 let/const 块作用域 & 箭头函数 this 三限制",
      plainGoal: "前半题夸 let/const 有块级作用域、有暂时性死区（提前用报 ReferenceError），并点破“const 只锁栈里的门牌地址，不锁堆屋里的家具”；后半题答“箭头函数没自己的 this，定义时静态继承外层”，再背 3 个禁用（禁 new / 无 arguments / 禁 bind）。",
      analogy: {
        icon: "🧭",
        title: "0 基础 10 秒画面记忆：const 锁门牌不锁装修 · 箭头函数认亲爹",
        text: "① const 声明对象就像规定“你家门牌号永远锁定 302 室不能搬家（锁栈内存地址）”，但你在 302 室里换沙发刷墙（改对象内部属性）完全合法！② 普通函数的 this 像墙头草“谁喊我我认谁”，箭头函数没自己的 this，出生在哪就一辈子认外层词法作用域当亲爹（静态继承）！"
      },
      copyFromPrompt: [
        { token: "var / let / const", meaning: "三个关键字在题干里" },
        { token: "变量提升(Hoisting) / 暂时性死区(TDZ)", meaning: "核心专业词已直接印在题干(1)里！" },
        { token: "this", meaning: "题干(2)核心词" }
      ],
      mnemonic: "块域死区禁重申 · const锁栈址 · 箭头静态继外this · 禁new无arg禁bind",
      fastPoints: [
        "1. `let/const` 具**块级作用域**、存在**暂时性死区（TDZ**，声明前访问抛 `ReferenceError`）、禁重复声明且不挂 `window`；`const` 仅锁死**栈内存引用地址**，故堆内对象属性仍可改。",
        "2. 普通函数 `this` 在调用时动态绑定；**箭头函数没有自己的 `this`**，在定义时**静态继承外层**词法 `this`。",
        "3. 箭头函数三大限制：不可用 **`new`** 当构造函数、内部无 **`arguments`**、不可被 **`call/apply/bind`** 改绑 `this`。"
      ],
      rawSkeleton: "1. let/const 具有块级作用域和暂时性死区（TDZ，提前访问抛 ReferenceError），禁重复声明且不挂 window；const 仅锁死栈内存引用地址，对象内部属性仍可修改。\n2. 普通函数调用时动态绑定 this；箭头函数没有自己的 this，定义时静态继承外层词法 this。\n3. 三大限制：不能用 new 实例化、没有 arguments 对象、不能用 call/apply/bind 改变 this。",
      quiz: {
        promptTitle: "点选补全第 11 关 ES6 作用域与箭头函数的 4 个采分词：",
        templateLines: [
          "1. let/const 具{{0}}和暂时性死区（TDZ 抛 ReferenceError）；const 仅锁死{{1}}，故对象属性可改。",
          "2. 箭头函数没有自己的 this，在定义时{{2}}外层词法 this。",
          "3. 箭头函数三限制：不可用 {{3}}、无 arguments、不可被 call/apply/bind 改绑。"
        ],
        blanks: [
          { answer: "块级作用域", accepted: ["块级作用域"] },
          { answer: "栈内存引用地址", accepted: ["栈内存引用地址", "栈内存地址", "引用地址"] },
          { answer: "静态继承", accepted: ["静态继承"] },
          { answer: "new", accepted: ["new"] }
        ],
        wordPool: ["块级作用域", "栈内存引用地址", "静态继承", "new", "全局作用域", "动态绑定", "return"]
      }
    },

    // ==================== 第 12 关：简答 #205 ====================
    {
      stageNo: 12,
      questionId: 205,
      kind: "short",
      examTag: "简答大题 7 · #205",
      score: 3.0,
      shortLabel: "12. 本地存储与模块化",
      title: "Cookie / WebStorage 三存储对比 & CommonJS vs ESM",
      plainGoal: "收官第 12 关！记住容量“4KB 对 5MB”、记住“只有 Cookie 每次随 HTTP 请求跑腿发送”、默写刚才编程第 5 关刚练熟的 JSON.stringify/parse，最后对比一句“CommonJS 用 require 运行时拷贝，ESM 用 import 编译时静态引用”！",
      analogy: {
        icon: "🗄️",
        title: "0 基础 10 秒画面记忆：随身通关文牒 vs 永久保险柜 vs 超市一次性寄存柜",
        text: "① Cookie(4KB) 像粘在衣服上的小纸条，每次发 HTTP 请求去服务器都要跟着来回跑；② localStorage(5MB) 像家里的永久大保险柜，关掉浏览器也在，同源标签页共享；③ sessionStorage(5MB) 像超市一次性扫码柜，仅限当前标签页，关掉标签页立刻清空！"
      },
      copyFromPrompt: [
        { token: "localStorage / sessionStorage / Cookie", meaning: "三兄弟名字全在题干(1)里" },
        { token: "CommonJS / ES6 Module (ESM)", meaning: "两大模块规范名全在题干(2)里" }
      ],
      mnemonic: "Cookie 4K随请求 · local永5M · session单页 · CJS运行时拷 · ESM编译时引",
      fastPoints: [
        "1. `Cookie` 仅 **`4KB`** 且每次**随 `HTTP` 请求自动发送**；`localStorage`（**永久**，同源共享）与 `sessionStorage`（**仅当前标签页**会话，关页即清）均 **`5MB`** 且仅存本地不发送。",
        "2. 存取对象代码：`localStorage.setItem('k', JSON.stringify(obj))` 与 `JSON.parse(localStorage.getItem('k'))`。",
        "3. 模块化：`CommonJS` 用 `require / module.exports`，**运行时**同步加载、导出**值的拷贝**；`ESM` 用 `import / export`，**编译时**静态解析、导出**动态只读引用**。"
      ],
      rawSkeleton: "1. Cookie 仅 4KB 且每次随 HTTP 请求自动发送；localStorage（永久保存、同源共享）与 sessionStorage（仅当前标签页有效、关页清除）均为 5MB 且仅存本地不发送。\n2. 存取对象：localStorage.setItem('k', JSON.stringify(obj))；JSON.parse(localStorage.getItem('k'))。\n3. CommonJS 用 require/module.exports，运行时加载并导出值的拷贝；ESM 用 import/export，编译时静态解析并导出只读引用。",
      quiz: {
        promptTitle: "点选补全收官第 12 关本地存储与模块化的 4 个采分词：",
        templateLines: [
          "1. Cookie 容量约 {{0}} 且每次随 HTTP 请求发送；localStorage 与 sessionStorage 容量约 {{1}} 仅存本地。",
          "2. 存对象用 JSON.stringify，读对象还原用 {{2}}。",
          "3. CommonJS 用 require 在运行时加载值拷贝；ESM 用 {{3}} 在编译时静态解析只读引用。"
        ],
        blanks: [
          { answer: "4KB", accepted: ["4KB", "4 KB"] },
          { answer: "5MB", accepted: ["5MB", "5 MB"] },
          { answer: "JSON.parse", accepted: ["JSON.parse", "JSON.parse()"] },
          { answer: "import / export", accepted: ["import / export", "import"] }
        ],
        wordPool: ["4KB", "5MB", "JSON.parse", "import / export", "50MB", "JSON.toString", "include"]
      }
    }
  ]
};
