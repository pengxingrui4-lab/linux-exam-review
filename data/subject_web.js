/**
 * 《Web程序设计》全集 210 题精校题库（融合学习通第1~4次练习去重 198 题 + 期末同考点高频简答/编程大题 12 题）
 * 分值结构：单选(55×0.5 = 27.5) + 多选(66×1.0 = 66.0) + 判断(28×0.5 = 14.0) + 填空(49×1.0 = 49.0) + 代码简答(7×3.0 = 21.0) + 综合编程(5×4.5 = 22.5) = 200.0 分
 * 特色：客观题每个选项独立绑定逐项精析（完美适配随机洗牌），全题库配套「期末同类考法·举一反三」变式卡片。
 */
window.SUBJECT_WEB = {
  id: "web",
  name: "Web程序设计",
  shortName: "Web程序设计",
  mobileName: "Web",
  icon: "💻",
  badgeText: "</>",
  accent: "emerald",
  subtitle: "210 题全集 · 满分 200",
  symbols: ["<", ">", "</", ".", "#", "===", "=>", "()", "\"\"", ";"],
  types: [
    { key: "single", label: "单选", title: "一、单选题" },
    { key: "multiple", label: "多选", title: "二、多选题" },
    { key: "judge", label: "判断", title: "三、判断题" },
    { key: "blank", label: "填空", title: "四、语法与代码填空题" },
    { key: "short", label: "代码简答", title: "五、核心原理与代码辨析题" },
    { key: "code", label: "综合编程", title: "六、前端综合编程大题" }
  ],
  questions: [
    {
          "id": 1,
          "origNo": "练习1#1",
          "type": "single",
          "score": 0.5,
          "category": "CSS弹性与网格布局",
          "stem": "CSS中实现flex布局的核心属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "display: grid;",
                      "explain": "开启二维网格（Grid）布局容器，适合同时划分行与列的二维排版，并非一维弹性盒布局。"
                },
                {
                      "id": "B",
                      "text": "display: block;",
                      "explain": "将元素设为常规块级元素，独占一行并按标准文档流垂直排列，不具备弹性容器特性。"
                },
                {
                      "id": "C",
                      "text": "display: flex;",
                      "explain": "将元素定义为块级弹性容器（Flex Container），使其直接子元素成为可按主轴与交叉轴灵活排布的弹性项。"
                },
                {
                      "id": "D",
                      "text": "display: inline-block;",
                      "explain": "将元素设为行内块级元素，可同行排列且支持设置宽高，属于传统流式排版而非弹性盒布局。"
                },
                {
                      "id": "E",
                      "text": "display: table;",
                      "explain": "让元素在布局上模拟 HTML `<table>` 表格容器行为，用于传统表格风格排版而非弹性布局。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "在 CSS3 中，为父元素设置 **`display: flex;`**（或 `inline-flex`）即可创建弹性容器，子元素自动成为弹性子项。",
          "variantTip": "**同类考法举一反三**：区分容器属性与子项属性——主轴方向用 `flex-direction`，主轴对齐用 `justify-content`，交叉轴对齐用 `align-items`；二维行列布局则改用 `display: grid`。"
    },
    {
          "id": 2,
          "origNo": "练习1#2",
          "type": "single",
          "score": 0.5,
          "category": "CSS盒模型与居中",
          "stem": "CSS中实现元素水平居中（块级元素）的常用方法是？",
          "options": [
                {
                      "id": "A",
                      "text": "设置text-align: center;",
                      "explain": "仅使块级容器内部的文本或行内级子元素水平居中，无法让定宽块级元素自身在父容器中居中。"
                },
                {
                      "id": "B",
                      "text": "设置display: inline;",
                      "explain": "将元素强制转为行内元素，会丧失块级元素直接设置 `width` 和 `height` 的布局能力。"
                },
                {
                      "id": "C",
                      "text": "设置position: absolute;",
                      "explain": "仅开启绝对定位脱离文档流，若不配合 `left: 50%` 与负位移偏移则无法实现水平居中。"
                },
                {
                      "id": "D",
                      "text": "设置margin:0 auto;",
                      "explain": "对已设定明确宽度的常规流块级元素，左右外边距设为 `auto` 会自动均分水平剩余空间从而实现水平居中。"
                },
                {
                      "id": "E",
                      "text": "设置float: center;",
                      "explain": "CSS 的 `float` 属性仅支持 `left`、`right`、`none`，不存在 `center` 取值。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "**定宽块级元素**水平居中的经典方案是设置 **`margin: 0 auto;`**；行内文本或行内元素水平居中才对父容器用 `text-align: center`。",
          "variantTip": "**同类考法举一反三**：若块级元素宽度未知或需同时水平垂直居中，现代布局首选给父容器设置 `display: flex; justify-content: center; align-items: center;`。"
    },
    {
          "id": 3,
          "origNo": "练习1#3",
          "type": "single",
          "score": 0.5,
          "category": "CSS视觉与透明度",
          "stem": "CSS中设置元素不透明度的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "opacity",
                      "explain": "CSS 标准不透明度属性，取值 `0`（全透明）到 `1`（不透明），会作用于整个元素及其所有后代内容。"
                },
                {
                      "id": "B",
                      "text": "visibility",
                      "explain": "控制元素可见性（`visible` 或 `hidden`），不支持连续透明度渐变，且 `hidden` 隐藏后仍占据原空间。"
                },
                {
                      "id": "C",
                      "text": "transparency",
                      "explain": "CSS 标准规范中不存在该属性名，属于按英文“透明度”字面直译构造的典型干扰项。"
                },
                {
                      "id": "D",
                      "text": "filter",
                      "explain": "CSS 图像滤镜属性，虽可用 `filter: opacity(50%)` 添加滤镜特效，但并非专门定义元素不透明度的基础属性。"
                },
                {
                      "id": "E",
                      "text": "alpha",
                      "explain": "并非独立 CSS 属性，而是颜色通道概念，常出现在 `rgba()` 或 `hsla()` 第四个参数中控制颜色透明度。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "**`opacity`** 用于设置元素的整体不透明度（范围 `0`~`1`），注意子元素也会继承该透明渲染效果且无法单独恢复不透明。",
          "variantTip": "**同类考法举一反三**：若仅需**背景半透明而文字不透明**，应改用 `rgba()` 背景色而非 `opacity`；另注意 `display: none` 隐藏后不占空间，`visibility: hidden` 仍占原空间。"
    },
    {
          "id": 4,
          "origNo": "练习1#4",
          "type": "single",
          "score": 0.5,
          "category": "HTML文档与元数据",
          "stem": "HTML中设置页面编码格式的meta标签属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "content",
                      "explain": "用于配合 `name` 或 `http-equiv` 属性填写具体元数据内容值，并非 HTML5 直接声明字符编码的属性名。"
                },
                {
                      "id": "B",
                      "text": "lang",
                      "explain": "HTML 全局属性，通常写在 `<html lang=\"zh-CN\">` 上声明页面自然语言种类，与字符编码格式无关。"
                },
                {
                      "id": "C",
                      "text": "charset",
                      "explain": "HTML5 `<meta>` 专用编码属性，如 `<meta charset=\"UTF-8\">`，直接声明文档字符集。"
                },
                {
                      "id": "D",
                      "text": "type",
                      "explain": "常用于 `<input>`、`\u003cscript>` 或 `<link>` 指定类型，`<meta>` 标签无此标准属性。"
                },
                {
                      "id": "E",
                      "text": "encoding",
                      "explain": "常见于 XML 文档头部声明（如 `encoding=\"UTF-8\"`），并非 HTML `<meta>` 标签的合法属性。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "HTML5 大幅简化了文档字符集声明，只需在 `<head>` 顶部编写 **`<meta charset=\"UTF-8\">`** 即可防止中文等非 ASCII 字符乱码。",
          "variantTip": "**同类考法举一反三**：移动端必考视口声明 `<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">`，此时用 `name` 与 `content` 配对。"
    },
    {
          "id": 5,
          "origNo": "练习1#5",
          "type": "single",
          "score": 0.5,
          "category": "CSS盒模型与边距",
          "stem": "CSS中设置元素内边距的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "border",
                      "explain": "用于设置元素边框的粗细、线型和颜色，处于内边距与外边距之间的边界层。"
                },
                {
                      "id": "B",
                      "text": "indent",
                      "explain": "CSS 中无独立的 `indent` 属性；若需设置段落首行文字缩进，应使用 `text-indent` 属性。"
                },
                {
                      "id": "C",
                      "text": "margin",
                      "explain": "用于设置元素边框外侧的外边距，控制当前盒子与相邻其他元素之间的外部间距。"
                },
                {
                      "id": "D",
                      "text": "padding",
                      "explain": "用于设置元素内容区（content）与边框（border）之间的内边距，该区域会渲染元素自身的背景。"
                },
                {
                      "id": "E",
                      "text": "spacing",
                      "explain": "CSS 无 `spacing` 属性；字距用 `letter-spacing`，单元格距用 `border-spacing`。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "CSS 盒模型由内向外依次为内容（`content`）、**内边距（`padding`）**、边框（`border`）和外边距（`margin`）。",
          "variantTip": "**同类考法举一反三**：默认 `content-box` 下加 `padding` 会撑大总宽高；设为 **`box-sizing: border-box`** 后，`padding` 与 `border` 均含在 `width` 内。"
    },
    {
          "id": 6,
          "origNo": "练习1#6",
          "type": "single",
          "score": 0.5,
          "category": "HTML元素显示分类",
          "stem": "以下哪种HTML元素属于行内元素？",
          "options": [
                {
                      "id": "A",
                      "text": "<p>",
                      "explain": "段落标签 `<p>` 默认属于块级元素（`block`），独占一行且上下自带默认外边距，不能嵌套其他块级元素。"
                },
                {
                      "id": "B",
                      "text": "<section>",
                      "explain": "文档章节标签 `<section>` 默认属于块级元素，用于划分页面中具有独立主题的内容区域。"
                },
                {
                      "id": "C",
                      "text": "<div>",
                      "explain": "通用流式布局容器 `<div>` 默认属于块级元素，前后自动换行，常用于搭建网页宏观布局结构。"
                },
                {
                      "id": "D",
                      "text": "<span>",
                      "explain": "通用行内容器 `<span>` 默认 `display: inline` 属于行内元素，不换行，常用于包裹局部文字设置样式。"
                },
                {
                      "id": "E",
                      "text": "<h1>",
                      "explain": "一级主标题 `<h1>` 默认属于块级元素，独占一行并以加粗大字号呈现页面最高层级标题。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "**`<span>`** 是最典型的无语义**行内元素（`inline`）**，不强制换行；而 `<div>`、`<p>`、`<h1>`、`<section>` 均为块级元素。",
          "variantTip": "**同类考法举一反三**：纯行内元素（`<span>`、`<a>`）**设置 `width`、`height` 及上下 `margin` 均无效**；而 `<img>`、`<input>` 属于可设宽高的替换/行内块级元素。"
    },
    {
          "id": 7,
          "origNo": "练习1#7 / 练习4#10",
          "type": "single",
          "score": 0.5,
          "category": "CSS盒模型与边距",
          "stem": "CSS中用于设置元素外边距的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "border",
                      "explain": "用于定义围绕内边距和内容区的边框线样式，不属于边框外侧的间距控制属性。"
                },
                {
                      "id": "B",
                      "text": "margin",
                      "explain": "用于定义元素边框外侧与其他元素之间的透明空白区域（外边距），支持正值、负值及 `auto`。"
                },
                {
                      "id": "C",
                      "text": "padding",
                      "explain": "用于定义元素内容与边框之间的内边距，属于盒子内部留白且会显示元素背景。"
                },
                {
                      "id": "D",
                      "text": "indent",
                      "explain": "并非合法 CSS 属性；控制段落首行缩进需写完整的 `text-indent`。"
                },
                {
                      "id": "E",
                      "text": "spacing",
                      "explain": "并非合法 CSS 属性；控制词间距用 `word-spacing`，表格相邻边框间距用 `border-spacing`。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "**`margin`** 用于控制元素边框外部与其他元素的间距（外边距），背景始终透明，且支持简写（按**上、右、下、左**顺时针顺序）。",
          "variantTip": "**同类考法举一反三**：常规流相邻块级元素的**垂直 `margin` 会发生折叠合并**（取较大值）；给父容器触发 BFC（如 `overflow: hidden`）可解决父子外边距塌陷。"
    },
    {
          "id": 8,
          "origNo": "练习1#8",
          "type": "single",
          "score": 0.5,
          "category": "CSS文本与字体排版",
          "stem": "以下哪种CSS属性用于设置文本的行高？",
          "options": [
                {
                      "id": "A",
                      "text": "font-height",
                      "explain": "CSS 规范中不存在 `font-height` 属性；若要设置文字的字号大小应使用 `font-size`。"
                },
                {
                      "id": "B",
                      "text": "font-spacing",
                      "explain": "CSS 规范中不存在 `font-spacing` 属性；调整字符间距应使用 `letter-spacing`。"
                },
                {
                      "id": "C",
                      "text": "text-spacing",
                      "explain": "并非控制文本行高的 CSS 属性，属于利用英文词根拼接构造的常见干扰项。"
                },
                {
                      "id": "D",
                      "text": "line-height",
                      "explain": "用于设置文本行框之间的垂直基准距离（行高），支持无单位倍数（推荐，如 `1.5`）、像素或百分比。"
                },
                {
                      "id": "E",
                      "text": "text-height",
                      "explain": "CSS 标准不存在 `text-height` 属性，容器高度用 `height`，文本行高只能用 `line-height`。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "**`line-height`** 用于定义文本的行高；当把单行文本的 `line-height` 设为与容器 `height` 相等时，可快速实现**单行文字垂直居中**。",
          "variantTip": "**同类考法举一反三**：推荐用无单位数值（如 `line-height: 1.5`）而非百分比 `150%`——无单位值会让后代元素按**自身 `font-size` 动态重算行高**，防止大字号文字重叠。"
    },
    {
          "id": 9,
          "origNo": "练习1#9",
          "type": "single",
          "score": 0.5,
          "category": "HTML5语义化标签",
          "stem": "HTML5中用于定义导航链接的语义化标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<article>",
                      "explain": "定义文档中独立完整、可单独聚合或转载的内容单元，例如一篇新闻正文、博客文章或评论卡片。"
                },
                {
                      "id": "B",
                      "text": "<header>",
                      "explain": "定义页面或某个内容区块的头部导言区，常放置网站 Logo 与主标题，并非专门指代导航链接组。"
                },
                {
                      "id": "C",
                      "text": "<aside>",
                      "explain": "定义与主内容弱相关的附属信息或侧边栏区域，如侧栏推荐阅读、广告位或术语注释。"
                },
                {
                      "id": "D",
                      "text": "<section>",
                      "explain": "定义文档中按主题划分的通用章节区块，通常包含一个标题，不具备导航菜单的专门语义。"
                },
                {
                      "id": "E",
                      "text": "<nav>",
                      "explain": "HTML5 专门用于包裹页面主要导航链接集合（如顶部主菜单、侧边目录或面包屑导航）的语义化标签。"
                }
          ],
          "answer": [
                "E"
          ],
          "explanation": "**`<nav>`**（navigation 的缩写）专门用于定义页面的主要导航链接区域，有助于屏幕阅读器无障碍跳转与搜索引擎理解站点结构。",
          "variantTip": "**同类考法举一反三**：并非所有链接组都要放进 `<nav>`——页脚 `<footer>` 里零散的备案号、服务条款等次要链接通常直接放在 `<footer>` 中即可，`<nav>` 聚焦于**主导航模块**。"
    },
    {
          "id": 10,
          "origNo": "练习1#10",
          "type": "single",
          "score": 0.5,
          "category": "HTML表单与控件",
          "stem": "在HTML中，用于创建下拉列表的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<datalist>",
                      "explain": "HTML5 输入候选列表标签，必须绑定 `<input list=\"id\">` 提供自动补全提示，不能单独生成传统下拉选择框。"
                },
                {
                      "id": "B",
                      "text": "<input type='text'>",
                      "explain": "创建单行自由文本输入框，供用户键盘输入任意文本，不提供固定选项的下拉菜单。"
                },
                {
                      "id": "C",
                      "text": "<select>",
                      "explain": "专门用于创建下拉选择列表控件的外层标签，内部嵌套 `<option>` 定义选项、可用 `<optgroup>` 分组。"
                },
                {
                      "id": "D",
                      "text": "<textarea>",
                      "explain": "创建支持换行的多行文本输入域，常用于个人简介或反馈意见输入，并非下拉列表。"
                },
                {
                      "id": "E",
                      "text": "<option>",
                      "explain": "定义下拉列表中的单个选项，须作为 `<select>`、`<optgroup>` 或 `<datalist>` 的子标签使用。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "HTML 用 **`<select>`** 创建下拉菜单，内嵌 `<option>` 定义选项；默认选中需在 `<option>` 上添加 **`selected`** 属性。",
          "variantTip": "**同类考法举一反三**：区分表单默认选中属性——下拉项 `<option>` 默认选中用 **`selected`**，而单选框 `radio` 与复选框 `checkbox` 默认勾选必须用 **`checked`**！"
    },
    {
          "id": 11,
          "origNo": "练习1#11",
          "type": "single",
          "score": 0.5,
          "category": "CSS选择器优先级",
          "stem": "以下哪种CSS选择器的优先级最高？",
          "options": [
                {
                      "id": "A",
                      "text": "伪类选择器（:hover）",
                      "explain": "伪类选择器权重为 `(0, 1, 0)`，与类选择器同级，在元素处于特定交互状态时生效，优先级低于 ID 选择器。"
                },
                {
                      "id": "B",
                      "text": "属性选择器（[type='text']）",
                      "explain": "属性选择器权重同样为 `(0, 1, 0)`，按元素属性及值匹配节点，优先级高于元素选择器但低于 ID 选择器。"
                },
                {
                      "id": "C",
                      "text": "ID选择器（#id）",
                      "explain": "ID 选择器权重为 `(1, 0, 0)`，在所有样式表选择器中等级最高，单个 ID 即可覆盖任意数量叠加的类选择器。"
                },
                {
                      "id": "D",
                      "text": "元素选择器（div）",
                      "explain": "元素（标签）选择器权重仅为 `(0, 0, 1)`，在题列五种选择器中优先级最低，仅高于通配符 `*`。"
                },
                {
                      "id": "E",
                      "text": "类选择器（.class）",
                      "explain": "类选择器权重为 `(0, 1, 0)`，与伪类、属性选择器并列第二等级，优先级低于 ID 选择器。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "选择器权重等级：**ID 选择器 `#id`** `(1,0,0)` > 类/伪类/属性选择器 `(0,1,0)` > 元素/伪元素选择器 `(0,0,1)` > 通配符 `*`。",
          "variantTip": "**同类考法举一反三**：常考复合选择器权重累加（如 `#nav .item a:hover` 为 `(1,2,1)`）；权重相同时按**后声明覆盖先声明**生效，而继承样式无权重（低于 `*`）。"
    },
    {
          "id": 12,
          "origNo": "练习1#12",
          "type": "single",
          "score": 0.5,
          "category": "CSS引入与文档结构",
          "stem": "在HTML中，用于插入外部CSS样式文件的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<div>",
                      "explain": "用于页面 `<body>` 内部划分结构的通用块级元素，属于文档内容节点，无法引入外部样式文件。"
                },
                {
                      "id": "B",
                      "text": "<meta>",
                      "explain": "用于配置字符集、视口、页面描述等文档级元数据，不具备拉取和加载外部 CSS 文件的功能。"
                },
                {
                      "id": "C",
                      "text": "\u003cscript>",
                      "explain": "用于编写内联脚本或通过 `src` 引入外部 JavaScript 文件，不能用于引入 CSS 样式表。"
                },
                {
                      "id": "D",
                      "text": "<link>",
                      "explain": "置于 `<head>` 内，用 `<link rel=\"stylesheet\" href=\"...\">` 引入外部 CSS 文件。"
                },
                {
                      "id": "E",
                      "text": "<style>",
                      "explain": "用于在 HTML 文件内部直接编写内部样式表代码，不能通过 `href` 或 `src` 属性链接外部 `.css` 文件。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "引入外部 CSS 的标准写法是在 `<head>` 中添加 **`<link rel=\"stylesheet\" href=\"style.css\">`**，实现结构与样式分离。",
          "variantTip": "**同类考法举一反三**：注意属性易混点——`<link>` 引 CSS 用 **`href`**，而 `\u003cscript>` 引 JS 用 **`src`**；此外内部样式写在 `<style>` 内，行内样式用 `style` 属性。"
    },
    {
          "id": 13,
          "origNo": "练习1#13",
          "type": "single",
          "score": 0.5,
          "category": "CSS定位与层叠",
          "stem": "CSS中设置元素绝对定位的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "position: absolute;",
                      "explain": "开启绝对定位，元素完全脱离正常文档流，相对于最近的非 `static` 定位祖先元素进行坐标偏移。"
                },
                {
                      "id": "B",
                      "text": "position: sticky;",
                      "explain": "开启粘性定位，在滚动未达阈值前表现为相对定位，到达阈值后吸附固定在最近滚动容器的视口位置。"
                },
                {
                      "id": "C",
                      "text": "position: relative;",
                      "explain": "开启相对定位，元素不脱离文档流（仍保留原占位空间），相对于自身原本的正常位置进行偏移。"
                },
                {
                      "id": "D",
                      "text": "position: static;",
                      "explain": "默认静态定位模式，遵循常规文档流，`top`、`right`、`bottom`、`left` 与 `z-index` 均无效。"
                },
                {
                      "id": "E",
                      "text": "position: fixed;",
                      "explain": "开启固定定位，元素脱离文档流并相对于浏览器视口固定位置，页面常规滚动时位置保持不动。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "**`position: absolute;`** 开启绝对定位（脱离文档流且不占原位），常配合父容器 `position: relative`（**子绝父相**）限定偏移参照框。",
          "variantTip": "**同类考法举一反三**：区分参照系——`relative` 不脱流、参照自身原位；`absolute` 脱流、参照最近非 `static` 祖先；`fixed` 脱流、参照浏览器视口（祖先设 `transform` 时除外）。"
    },
    {
          "id": 14,
          "origNo": "练习1#14",
          "type": "single",
          "score": 0.5,
          "category": "HTML5语义化标签",
          "stem": "在HTML中，用于定义页面主体内容的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<main>",
                      "explain": "HTML5 主体语义标签，专门包裹当前页面独有的核心主内容（排除跨页重复的页眉、导航栏、侧栏和页脚）。"
                },
                {
                      "id": "B",
                      "text": "<aside>",
                      "explain": "侧边栏或附属内容标签，用于承载与主内容间接相关的目录、推荐链接或边注信息。"
                },
                {
                      "id": "C",
                      "text": "<header>",
                      "explain": "页眉或区块头部标签，用于包裹网站标题、Logo 或文章导言信息，并非页面核心正文主体。"
                },
                {
                      "id": "D",
                      "text": "<nav>",
                      "explain": "导航语义标签，用于集中放置页面跳转链接菜单，属于站点导航区而非核心主体内容。"
                },
                {
                      "id": "E",
                      "text": "<footer>",
                      "explain": "页脚语义标签，用于放置页面或章节底部的版权信息、作者署名与备案链接。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "**`<main>`** 定义页面独有的核心主体内容；单页可见 `<main>` **最多一个**，且不可嵌套在 `<header>`、`<nav>`、`<footer>` 内。",
          "variantTip": "**同类考法举一反三**：熟记语义骨架：页眉 `<header>`、导航 `<nav>`、主体 `<main>`、章节 `<section>`、独立文章 `<article>`、侧栏 `<aside>`、页脚 `<footer>`。"
    },
    {
          "id": 15,
          "origNo": "练习2#1",
          "type": "single",
          "score": 0.5,
          "category": "HTML5语义化标签",
          "stem": "HTML5中新增的用于定义导航链接的语义化标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<nav>",
                      "explain": "HTML5 新增的导航语义标签（navigation 缩写），专门用于包裹站点主菜单、目录或分页等主要导航链接。"
                },
                {
                      "id": "B",
                      "text": "<header>",
                      "explain": "HTML5 新增的页眉语义标签，表示页面或区块的引导性头部容器，不专门代表导航链接组。"
                },
                {
                      "id": "C",
                      "text": "<menu>",
                      "explain": "用于表示一组可执行交互命令或工具栏按钮的列表（语义类似操作型 `<ul>`），并非页面跳转导航区标签。"
                },
                {
                      "id": "D",
                      "text": "<navigation>",
                      "explain": "HTML5 标准中不存在 `<navigation>` 完整拼写标签，规范统一采用简写标签 `<nav>`。"
                },
                {
                      "id": "E",
                      "text": "<navlink>",
                      "explain": "原生 HTML5 不存在 `<navlink>` 标签（`NavLink` 常见于 React Router 等前端框架组件）。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "HTML5 新增的 **`<nav>`** 标签专用于定义导航链接集合，替代了 HTML4 时代缺乏语义的 `<div class=\"nav\">` 写法。",
          "variantTip": "**同类考法举一反三**：警惕 HTML5 标签拼写陷阱——导航是简写 `<nav>`（无 `<navigation>`），插图与图注用 `<figure>` 和 `<figcaption>`，高亮文本用 `<mark>`。"
    },
    {
          "id": 16,
          "origNo": "练习2#2",
          "type": "single",
          "score": 0.5,
          "category": "CSS弹性与网格布局",
          "stem": "下列CSS布局属性中，用于创建弹性盒子布局的是？",
          "options": [
                {
                      "id": "A",
                      "text": "display",
                      "explain": "决定元素布局格式化上下文的核心属性，将其值设为 `flex` 或 `inline-flex` 即可创建弹性盒子布局容器。"
                },
                {
                      "id": "B",
                      "text": "float",
                      "explain": "浮动布局属性，使元素向左或向右脱离常规行流以实现文字环绕或传统分栏，无法创建弹性盒布局。"
                },
                {
                      "id": "C",
                      "text": "flex",
                      "explain": "弹性子项简写属性（`flex-grow`/`shrink`/`basis`），仅控制子项空间伸缩比例，自身无法创建弹性容器。"
                },
                {
                      "id": "D",
                      "text": "position",
                      "explain": "定位模式属性，用于控制相对、绝对、固定或粘性定位偏移，与创建弹性盒子容器无关。"
                },
                {
                      "id": "E",
                      "text": "grid",
                      "explain": "网格简写属性，用于一次性定义网格行列模板与自动流，创建网格容器同样必须依赖 `display: grid`。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "创建弹性盒容器须通过 **`display`** 属性（设 `display: flex` 或 `inline-flex`）；独立的 `flex` 属性仅作用于子项控制空间伸缩。",
          "variantTip": "**同类考法举一反三**：审题分清问**“属性名”**还是**“声明键值对”**！创建容器的属性名是 `display`（声明 `display: flex`）；子项 `flex: 1` 等价于 `flex: 1 1 0%`。",
          "typoNote": "易错提醒：本题问的是创建弹性盒子布局的 CSS「属性名」。开启弹性容器必须在父元素设置 `display: flex`（属性名是 `display`，`flex` 是属性值）；而独立的 `flex` 属性仅作用于子项控制伸缩比例，不能创建弹性盒布局。"
    },
    {
          "id": 17,
          "origNo": "练习2#3",
          "type": "single",
          "score": 0.5,
          "category": "JS数组遍历与操作",
          "stem": "JavaScript中，下列哪一种方法用于遍历数组的每个元素并执行回调函数？",
          "options": [
                {
                      "id": "A",
                      "text": "filter()",
                      "explain": "数组过滤方法，按回调函数的布尔返回值筛选符合条件的元素，并返回一个由通过元素组成的新数组。"
                },
                {
                      "id": "B",
                      "text": "sort()",
                      "explain": "数组原地排序方法，默认按字符串 UTF-16 码点排序（数值排序需传比较函数），会直接改变原数组顺序。"
                },
                {
                      "id": "C",
                      "text": "map()",
                      "explain": "数组映射方法，对每个元素执行回调并将每次的返回值收集组装成一个等长的新数组返回。"
                },
                {
                      "id": "D",
                      "text": "reduce()",
                      "explain": "数组归约汇总方法，携带累加器依次对元素执行回调，最终将整个数组聚合计算为单个返回值。"
                },
                {
                      "id": "E",
                      "text": "forEach()",
                      "explain": "数组纯粹遍历方法，按索引顺序对每个元素执行一次回调函数，无返回值（始终返回 `undefined`）。"
                }
          ],
          "answer": [
                "E"
          ],
          "explanation": "**`forEach()`** 按序遍历数组每个元素并执行回调 `(item, index, arr)`，返回 `undefined`，常用于执行打印或更新 DOM 等操作。",
          "variantTip": "**同类考法举一反三**：区分返回值——`forEach()` 返回 `undefined`（不可 `break`）；转换新数组用 **`map()`**；条件筛选用 **`filter()`**；归约单值用 **`reduce()`**。"
    },
    {
          "id": 18,
          "origNo": "练习2#4",
          "type": "single",
          "score": 0.5,
          "category": "CSS文本与字体排版",
          "stem": "下列CSS属性中，用于控制元素文本居中对齐的是？",
          "options": [
                {
                      "id": "A",
                      "text": "justify-content",
                      "explain": "弹性盒（Flex）或网格（Grid）容器属性，用于控制子项沿主轴方向的分布对齐，不控制常规块内纯文本居中。"
                },
                {
                      "id": "B",
                      "text": "float",
                      "explain": "浮动属性，控制盒子向左或向右浮动（无 `center` 值），不能用于设置元素内部文本居中对齐。"
                },
                {
                      "id": "C",
                      "text": "text-align",
                      "explain": "文本水平对齐属性，设为 `text-align: center` 可令块级容器内的文本及行内元素实现水平居中对齐。"
                },
                {
                      "id": "D",
                      "text": "vertical-align",
                      "explain": "行内元素或表格单元格（`<td>`/`<th>`）的垂直基线对齐属性（如 `middle`、`top`），不能控制水平方向居中。"
                },
                {
                      "id": "E",
                      "text": "align-items",
                      "explain": "弹性盒或网格容器属性，用于控制子项在交叉轴方向上的对齐方式，并非普通文本水平对齐属性。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "**`text-align`** 控制块级容器内文本及行内元素的水平对齐，常用值包括 `left`、`center`、`right` 与 `justify`（两端对齐）。",
          "variantTip": "**同类考法举一反三**：水平居中三件套——文本/行内内容用 `text-align: center`（可继承）；定宽块盒子自身用 `margin: 0 auto`；Flex 子项主轴用 `justify-content: center`。"
    },
    {
          "id": 19,
          "origNo": "练习2#5",
          "type": "single",
          "score": 0.5,
          "category": "JS变量与作用域",
          "stem": "JavaScript中，下列哪一个是声明块级作用域变量的关键字？",
          "options": [
                {
                      "id": "A",
                      "text": "window",
                      "explain": "浏览器宿主环境中的全局顶层对象（代表当前浏览器窗口），属于内置对象标识符而非变量声明关键字。"
                },
                {
                      "id": "B",
                      "text": "this",
                      "explain": "执行上下文绑定关键字，动态指向函数调用时的主体对象，不能用于声明变量。"
                },
                {
                      "id": "C",
                      "text": "var",
                      "explain": "ES5 传统变量声明关键字，仅具备函数作用域或全局作用域，在 `if`/`for` 花括号内声明会泄露到块外。"
                },
                {
                      "id": "D",
                      "text": "let",
                      "explain": "ES6 新增的块级作用域变量声明关键字，变量仅在当前 `{}` 块内有效，存在暂时性死区且禁止同级重复声明。"
                },
                {
                      "id": "E",
                      "text": "function",
                      "explain": "用于声明或定义函数的关键字，并非用于声明常规块级作用域变量的关键字。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "ES6 引入了 **`let`**（可重新赋值的块级变量）和 **`const`**（不可重新赋值的块级常量），彻底解决了传统 `var` 缺乏块级作用域和变量提升带来的污染问题。",
          "variantTip": "**同类考法举一反三**：`var` 仅函数作用域且有变量提升（提前读得 `undefined`）；`let` 和 `const` 具**块级作用域**与**暂时性死区**（提前读报错），`const` 声明时须初始化。"
    },
    {
          "id": 20,
          "origNo": "练习2#6",
          "type": "single",
          "score": 0.5,
          "category": "HTML表格与结构",
          "stem": "HTML中，用于定义表格头部单元格的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<table>",
                      "explain": "整个 HTML 表格的最外层根容器标签，用于包裹表头、表体、表尾及所有行与单元格。"
                },
                {
                      "id": "B",
                      "text": "<thead>",
                      "explain": "表格头部行分组容器（table head），用于包裹表头区域的一行或多行 `<tr>`，自身不是具体的单元格标签。"
                },
                {
                      "id": "C",
                      "text": "<td>",
                      "explain": "表格普通数据单元格标签（table data），用于存放常规数据内容，浏览器默认左对齐且常规字重显示。"
                },
                {
                      "id": "D",
                      "text": "<tr>",
                      "explain": "表格行容器标签（table row），用于定义表格中的一行，内部必须嵌套 `<th>` 或 `<td>` 才能存放内容。"
                },
                {
                      "id": "E",
                      "text": "<th>",
                      "explain": "表格头部单元格标签（table header cell），用于定义表头标题单元格，浏览器默认以粗体且水平居中样式渲染。"
                }
          ],
          "answer": [
                "E"
          ],
          "explanation": "审题紧盯“**头部单元格**”——单个表头单元格用 **`<th>`**（默认加粗居中），而包裹表头行的分组区域才用 `<thead>`，普通数据单元格用 `<td>`。",
          "variantTip": "**同类考法举一反三**：表格必考单元格跨行列合并属性（写在 `<th>` 或 `<td>` 上）——水平跨列用 **`colspan`**，垂直跨行用 **`rowspan`**；定义整个表格标题的标签则是 `<caption>`。"
    },
    {
          "id": 21,
          "origNo": "练习2#7",
          "type": "single",
          "score": 0.5,
          "category": "CSS选择器优先级",
          "stem": "下列CSS选择器中，优先级最高的是哪一种？",
          "options": [
                {
                      "id": "A",
                      "text": "属性选择器（[attr]）",
                      "explain": "属性选择器权重为 `(0, 1, 0)`，与类选择器、伪类选择器同级，优先级低于 ID 选择器。"
                },
                {
                      "id": "B",
                      "text": "通用选择器（*）",
                      "explain": "通用（通配符）选择器 `*` 权重为 `(0, 0, 0)`，不增加任何特异性权重，在所有选择器中优先级最低。"
                },
                {
                      "id": "C",
                      "text": "标签选择器（element）",
                      "explain": "标签（元素）选择器权重为 `(0, 0, 1)`，仅高于通用选择器 `*`，低于类、属性及 ID 选择器。"
                },
                {
                      "id": "D",
                      "text": "ID选择器（#id）",
                      "explain": "ID 选择器 `#id` 权重为 `(1, 0, 0)`，在题述五种 CSS 选择器中特异性等级最高。"
                },
                {
                      "id": "E",
                      "text": "类选择器（.class）",
                      "explain": "类选择器 `.class` 权重为 `(0, 1, 0)`，高于标签和通用选择器，但低于 ID 选择器。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "选择器优先级：**ID `#id`** `(1,0,0)` > 类/属性/伪类 `(0,1,0)` > 标签/伪元素 `(0,0,1)` > 通用 `*` `(0,0,0)`。",
          "variantTip": "**同类考法举一反三**：全局优先级排序为 **`!important` > 行内 `style` > `#id` > `.class` > 标签 > `*`**；另注意现代伪类 `:where()` 权重恒为 `0`。"
    },
    {
          "id": 22,
          "origNo": "练习2#8",
          "type": "single",
          "score": 0.5,
          "category": "CSS盒模型与边距",
          "stem": "下列CSS属性中，用于设置元素外边距的是？",
          "options": [
                {
                      "id": "A",
                      "text": "border",
                      "explain": "设置元素盒子的边框线宽度、样式和颜色，不负责控制边框外部的元素间距。"
                },
                {
                      "id": "B",
                      "text": "gap",
                      "explain": "专门用于设置 Flex、Grid 或多列布局容器内部相邻行与列子项之间的间隙槽，不控制元素外侧边缘的外边距。"
                },
                {
                      "id": "C",
                      "text": "padding",
                      "explain": "设置元素内容区与边框之间的内边距，属于盒子内部空间，并非外边距。"
                },
                {
                      "id": "D",
                      "text": "spacing",
                      "explain": "CSS 中不存在独立的 `spacing` 属性名，属于常见的英文词义混淆干扰项。"
                },
                {
                      "id": "E",
                      "text": "margin",
                      "explain": "用于设置元素边框以外与其他元素之间的距离（外边距），支持四个方向独立或简写配置。"
                }
          ],
          "answer": [
                "E"
          ],
          "explanation": "**`margin`** 是盒模型中控制元素外边距的属性，支持四值简写（顺时针：**上、右、下、左**）或拆分为 `margin-top` 等单边属性。",
          "variantTip": "**同类考法举一反三**：区分 **`margin` 与 `gap`**——Flex/Grid 父容器设 **`gap`**（含 `row-gap`/`column-gap`）仅在相邻子项间留白，首尾边缘不产生多余外距。"
    },
    {
          "id": 23,
          "origNo": "练习2#9",
          "type": "single",
          "score": 0.5,
          "category": "HTML5语义化标签",
          "stem": "在HTML中，用于定义页面主体内容的标签是下列哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "<section>",
                      "explain": "定义文档中按主题划分的局部章节或功能区块（页面中可有多个），不能代表整个页面的唯一主体内容区。"
                },
                {
                      "id": "B",
                      "text": "<div>",
                      "explain": "无语义的通用块级布局容器，仅用于样式排版或脚本挂载，无法向浏览器和辅助设备传达页面主体内容语义。"
                },
                {
                      "id": "C",
                      "text": "<body>",
                      "explain": "与 `<head>` 相对的文档体根容器，包裹页眉、导航、正文、侧栏、页脚等页面全部可见元素，而非专指核心主体内容区。"
                },
                {
                      "id": "D",
                      "text": "<header>",
                      "explain": "定义页面顶部页眉或区块引导头部，通常包含徽标与标题，不属于页面核心正文主体。"
                },
                {
                      "id": "E",
                      "text": "<main>",
                      "explain": "HTML5 专门定义页面核心主体内容的语义标签，聚焦当前页面独有的中心内容（排除页眉、导航和页脚等公共外围结构）。"
                }
          ],
          "answer": [
                "E"
          ],
          "explanation": "HTML5 中定义**页面核心主体内容**的语义标签是 **`<main>`**；而 `<body>` 是包含页眉、导航、主体和页脚等一切可见元素的文档体根容器。",
          "variantTip": "**同类考法举一反三**：区分两层含义——与 `<head>` 并列包裹网页**全部可见内容**的根标签选 **`<body>`**；与 `<header>`、`<footer>` 并列的核心正文语义标签选 **`<main>`**。",
          "typoNote": "辨析提示：`<body>` 是整个 HTML 文档的可见根容器（包含页眉、导航、主体、侧栏、页脚一切内容）；而题干所指的“页面主体内容”对应 HTML5 语义化标签 `<main>`（排除公共导航与页眉页脚后的核心主内容，与同套题库《练习1#14》考点一致）。"
    },
    {
          "id": 24,
          "origNo": "练习2#10",
          "type": "single",
          "score": 0.5,
          "category": "JS运算符与类型",
          "stem": "JavaScript中，下列哪一个运算符用于严格相等比较（不进行类型转换）？",
          "options": [
                {
                      "id": "A",
                      "text": "==",
                      "explain": "宽松相等运算符，当两侧操作数类型不同时会先执行隐式类型转换再比较值（如 `0 == ''` 为 `true`）。"
                },
                {
                      "id": "B",
                      "text": "!=",
                      "explain": "宽松不相等运算符，比较前会进行隐式类型转换，用于判断转换后的值是否不相等。"
                },
                {
                      "id": "C",
                      "text": "=",
                      "explain": "基础赋值运算符，作用是将右侧表达式的值存入左侧变量，若误写在条件判断中会导致赋值而非比较。"
                },
                {
                      "id": "D",
                      "text": "===",
                      "explain": "严格相等（全等）运算符，不进行任何隐式类型转换，仅当两侧数据类型相同且值也相等时才返回 `true`。"
                },
                {
                      "id": "E",
                      "text": "!==",
                      "explain": "严格不相等（不全等）运算符，不进行类型转换，用于判断两侧类型不同或值不相等，与“严格相等”语义相反。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "严格相等 **`===`** 要求两侧**类型与值均一致**才为 `true`（如 `1 === '1'` 为 `false`），可避免 `==` 隐式类型转换陷阱。",
          "variantTip": "**同类考法举一反三**：谨记 `===` 两大考点——① **`NaN === NaN` 为 `false`**（须用 `Number.isNaN()` 判断）；② 对象或数组用 `===` 比较的是**内存引用地址**而非内容。"
    },
    {
          "id": 25,
          "origNo": "练习2#11",
          "type": "single",
          "score": 0.5,
          "category": "JS数组遍历与操作",
          "stem": "在JavaScript中，下列哪一种方法用于向数组末尾添加一个元素？",
          "options": [
                {
                      "id": "A",
                      "text": "push()",
                      "explain": "向数组末尾追加一个或多个元素，直接原地修改原数组，并返回添加元素后数组的新长度（`length`）。"
                },
                {
                      "id": "B",
                      "text": "splice()",
                      "explain": "多功能数组剪接方法，通过指定起始下标、删除数量和插入元素在任意位置增删改，并非专用于末尾追加的方法。"
                },
                {
                      "id": "C",
                      "text": "shift()",
                      "explain": "删除并返回数组的第一个（头部）元素，使后续元素下标整体前移，属于头部删除操作。"
                },
                {
                      "id": "D",
                      "text": "unshift()",
                      "explain": "向数组的开头（头部）插入一个或多个元素并返回数组新长度，插入位置在首部而非末尾。"
                },
                {
                      "id": "E",
                      "text": "pop()",
                      "explain": "删除并返回数组的最后一个（末尾）元素，属于末尾移除操作而非添加操作。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "向数组**末尾添加**元素使用 **`push()`** 方法；与之配对的 **`pop()`** 用于从数组末尾弹出（移除）最后一个元素，二者共同构成“后进先出”的栈操作。",
          "variantTip": "**同类考法举一反三**：熟记首尾增删及返回值——尾增 **`push()`**、首增 **`unshift()`** 返回**新长度**；尾删 **`pop()`**、首删 **`shift()`** 返回**被删项**（均改原数组）。"
    },
    {
          "id": 26,
          "origNo": "练习2#12",
          "type": "single",
          "score": 0.5,
          "category": "CSS引入与文档结构",
          "stem": "在HTML中，用于嵌入外部CSS样式文件的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<meta>",
                      "explain": "定义网页字符编码、视口配置、SEO 关键词等文档元数据，不能用于引入外部 CSS 样式表文件。"
                },
                {
                      "id": "B",
                      "text": "<base>",
                      "explain": "指定当前文档内所有相对 URL 路径的默认基准根地址及默认打开目标窗口，无法加载外部样式表。"
                },
                {
                      "id": "C",
                      "text": "<link>",
                      "explain": "外部资源链接标签，置于 `<head>` 内通过 `rel=\"stylesheet\"` 与 `href` 引入外部 CSS 文件。"
                },
                {
                      "id": "D",
                      "text": "\u003cscript>",
                      "explain": "用于编写内联 JS 代码或通过 `src` 属性加载外部 JavaScript 脚本文件，不能加载 CSS 文件。"
                },
                {
                      "id": "E",
                      "text": "<style>",
                      "explain": "用于在 HTML 页面内部直接书写内嵌 CSS 规则块，标签自身不支持关联外部 `.css` 文件的属性。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "在 `<head>` 内用 **`<link rel=\"stylesheet\" href=\"...\">`** 引入外部 CSS，`rel=\"stylesheet\"` 不可省略。",
          "variantTip": "**同类考法举一反三**：对比 `<link>` 与 `@import`——`<link>` 是 HTML 标签，随页面**并行加载**无兼容问题；`@import` 是 CSS 规则（须置顶），等页面加载完才串行拉取，易出现无样式闪烁。"
    },
    {
          "id": 27,
          "origNo": "练习2#13",
          "type": "single",
          "score": 0.5,
          "category": "HTML超链接与嵌入",
          "stem": "HTML中，用于定义超链接目标地址的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "target",
                      "explain": "指定超链接打开的目标浏览上下文（如 `_blank` 新标签页打开、`_self` 当前页打开），而非目标 URL 地址。"
                },
                {
                      "id": "B",
                      "text": "title",
                      "explain": "HTML 全局属性，用于设置鼠标悬停在元素上时浮现的辅助提示说明文字（Tooltip）。"
                },
                {
                      "id": "C",
                      "text": "src",
                      "explain": "用于 `<img>`、`\u003cscript>`、`<iframe>` 等嵌入外部可替换资源路径，`<a>` 超链接不用 `src`。"
                },
                {
                      "id": "D",
                      "text": "href",
                      "explain": "Hypertext Reference 缩写，用于 `<a>` 标签指定超链接点击后跳转的目标网页 URL、页内锚点或协议地址。"
                },
                {
                      "id": "E",
                      "text": "alt",
                      "explain": "用于 `<img>` 标签定义图片加载失败时的替代文本及无障碍读屏说明，`<a>` 超链接标签无此标准属性。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "超链接 `<a>` 用 **`href`** 指定跳转目标地址（支持网址、相对路径、锚点 `#id`、`mailto:`），用 `target` 控制打开窗口位置。",
          "variantTip": "**同类考法举一反三**：区分 **`href` 与 `src`**——`href`（`<a>`/`<link>`）建立引用关联；`src`（`<img>`/`\u003cscript>`）嵌入替换资源，普通 `\u003cscript src>` 阻塞解析。"
    },
    {
          "id": 28,
          "origNo": "练习3#1",
          "type": "single",
          "score": 0.5,
          "category": "HTML超链接与嵌入",
          "stem": "在HTML中，使用iframe元素嵌入另一个HTML页面时，为了防止嵌入页面的内容在点击链接时在当前窗口跳转，应设置以下哪个属性？",
          "options": [
                {
                      "id": "A",
                      "text": "name",
                      "explain": "为 `<iframe>` 命名浏览上下文，供父页 `<a target=\"名\">` 投递链接，无法阻止内嵌页劫持当前窗口跳转。"
                },
                {
                      "id": "B",
                      "text": "sandbox",
                      "explain": "启用 HTML5 安全沙盒，默认禁止内嵌页通过 `target=\"_top\"` 或脚本对当前外层顶层窗口发起跳转。"
                },
                {
                      "id": "C",
                      "text": "target",
                      "explain": "`target` 是 `<a>`、`<form>`、`<base>` 的属性，`<iframe>` 标签自身无此标准属性。"
                },
                {
                      "id": "D",
                      "text": "srcdoc",
                      "explain": "用于在属性字符串中直接编写内联 HTML 代码作为 `<iframe>` 的呈现内容（优先级高于 `src`），与限制跳转无关。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "**`sandbox`** 开启 `<iframe>` 沙盒，默认禁止内嵌页运行脚本、弹窗及**劫持当前顶层窗口跳转**（除非配 `allow-top-navigation`）。",
          "variantTip": "**同类考法举一反三**：防内嵌页劫持顶层窗口或执行脚本用 **`sandbox`**；若让父页链接在指定框架打开，需给 `<iframe>` 设 **`name`** 且父页 `<a>` 设同名 **`target`**。",
          "typoNote": "审题要点：本题主语是设置 `<iframe>` 元素的属性。`<iframe>` 标签本身没有 `target` 属性；启用 `sandbox` 沙盒属性后，浏览器默认禁止嵌入页对顶层当前窗口（`_top`）触发导航跳转。"
    },
    {
          "id": 29,
          "origNo": "练习3#2",
          "type": "single",
          "category": "HTML表单控件",
          "score": 0.5,
          "stem": "在HTML表单中，若需要创建一个下拉选择框，且允许多选，应使用以下哪个属性？",
          "options": [
                {
                      "id": "A",
                      "text": "autocomplete",
                      "explain": "控制浏览器是否对表单字段启用历史输入自动填充提示，无法开启下拉框的多选功能。"
                },
                {
                      "id": "B",
                      "text": "multiple",
                      "explain": "布尔属性，添加在下拉框标签上即可允许用户按住快捷键同时选中多个列表项，符合题意。"
                },
                {
                      "id": "C",
                      "text": "required",
                      "explain": "表单校验布尔属性，仅用于强制用户在提交表单前必须完成选择或填写，不支持多选。"
                },
                {
                      "id": "D",
                      "text": "selected",
                      "explain": "作用于内部单个列表项子标签而非外层下拉框，用于指定页面初始加载时的默认选中项。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "在 HTML 中创建下拉选择框使用 `<select>` 标签，默认仅允许单选；为其添加布尔属性 **`multiple`**（即 `<select multiple>`）后，列表会展开为多选模式，允许用户同时选择多项。",
          "variantTip": "**同类考法举一反三**：区分 `<select>` 家族高频属性——`multiple` 管**能否多选**（写在外层 `<select>` 上，也可用于 `<input type=\"file\" multiple>` 多文件上传）；`selected` 管**默认选中哪一项**（写在子标签 `<option>` 上，区别于单选/复选框的 `checked`）；`size` 管下拉框**默认可见行数**。"
    },
    {
          "id": 30,
          "origNo": "练习3#3",
          "type": "single",
          "category": "HTML5表单校验",
          "score": 0.5,
          "stem": "在HTML表单中，若需要创建一个密码输入框，且要求输入的密码长度至少为8位，应使用<input>标签的哪个属性组合？",
          "options": [
                {
                      "id": "A",
                      "text": "type=\"password\" min=\"8\"",
                      "explain": "掩码密码框类型正确，但 min 属性仅用于限制数值或日期输入框的最小数值，不能校验字符位数。"
                },
                {
                      "id": "B",
                      "text": "type=\"password\" minlength=\"8\"",
                      "explain": "密码类型会将输入内容掩码隐藏，且最小长度属性可原生校验输入字符数不少于8位，完全正确。"
                },
                {
                      "id": "C",
                      "text": "type=\"text\" minlength=\"8\"",
                      "explain": "最小字符长度约束正确，但普通单行文本框会以明文直接暴露用户输入的密码，不符合安全要求。"
                },
                {
                      "id": "D",
                      "text": "type=\"password\" maxlength=\"8\"",
                      "explain": "密码框类型正确，但最大长度属性限制的是最多只能输入8个字符（上限），而非至少8位（下限）。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "HTML5 原生表单校验中，**密码框**必须使用 `type=\"password\"` 使字符掩码显示；限制文本输入的**最少字符个数**应使用 **`minlength=\"8\"`**，表单提交时若不足 8 位浏览器会自动拦截提示。",
          "variantTip": "**同类考法举一反三**：切勿混淆两组上下限属性——① **`minlength` / `maxlength`** 针对字符串型输入（`text`、`password`、`textarea`），约束的是**字符长度**；② **`min` / `max`** 针对数值与日期时间型输入（`number`、`range`、`date`），约束的是**数值大小或日期早晚**。进阶正则复杂度校验则搭配 `pattern` 属性。"
    },
    {
          "id": 31,
          "origNo": "练习3#4",
          "type": "single",
          "category": "HTML5语义标签",
          "score": 0.5,
          "stem": "在HTML5中，用于定义页面中导航链接集合的语义标签是下列哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "<header>",
                      "explain": "用于定义页面或内容区块的页眉头部（常放置网站标志与主标题），并非专门标记导航链接集合。"
                },
                {
                      "id": "B",
                      "text": "<navigator>",
                      "explain": "HTML5 标准中根本不存在该标签，切勿与浏览器 BOM 中的客户端信息对象混淆。"
                },
                {
                      "id": "C",
                      "text": "<menu>",
                      "explain": "表示用户可执行的一组操作命令或工具栏按钮列表，不用于标记网站的页面跳转主导航。"
                },
                {
                      "id": "D",
                      "text": "<nav>",
                      "explain": "语义即导航（navigation），专门用于包裹站点主菜单、侧边目录或面包屑等主导航链接区块。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "HTML5 新增的 **`<nav>`** 标签（navigation 的缩写）专用于定义页面中**主要导航链接的集合区域**，帮助屏幕阅读器快速定位导航地标并辅助搜索引擎识别站点结构。",
          "variantTip": "**同类考法举一反三**：警惕拼写陷阱——HTML 标签是缩写词 **`<nav>`**，而 JavaScript 的 BOM 对象才是全称 **`window.navigator`**（用于读取浏览器 UA、地理位置、剪贴板信息）；此外并非所有含 `<a>` 的地方都要套 `<nav>`，页脚零散的备案链接直接放在 `<footer>` 内即可。"
    },
    {
          "id": 32,
          "origNo": "练习3#5",
          "type": "single",
          "category": "HTML5语义标签",
          "score": 0.5,
          "stem": "以下关于HTML语义化标签的作用，描述错误的是哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "提高代码的可读性，便于开发团队维护页面结构",
                      "explain": "描述正确，语义化标签能直观反映区块职责，显著提升源码可读性与团队协作维护效率。"
                },
                {
                      "id": "B",
                      "text": "减少HTML代码的冗余，替代所有非语义化的<div>标签使用",
                      "explain": "描述错误，语义标签不能也不应消灭所有通用块容器，纯样式布局包装而无特定语义时仍需用通用容器。"
                },
                {
                      "id": "C",
                      "text": "提升页面的可访问性，帮助屏幕阅读器正确识别页面结构",
                      "explain": "描述正确，屏幕阅读器等无障碍辅助设备依赖语义地标帮助视障用户快速跳转导航与正文。"
                },
                {
                      "id": "D",
                      "text": "有利于搜索引擎优化（SEO），使爬虫更容易理解页面内容",
                      "explain": "描述正确，搜索引擎爬虫会依据标题、文章、导航等语义权重更精准地解析收录网页核心内容。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "HTML 语义化的核心原则是**“用正确的标签做正确的事”**，主要价值在于**可读可维护、无障碍访问（Accessibility）与搜索引擎优化（SEO）**。但当某层容器纯粹为了 CSS 布局包裹（如 Flex/Grid 辅助外框）且无任何内容语义时，依然应该使用无语义的 **`<div>`** 或 **`<span>`**，绝非替代所有 `<div>`。",
          "variantTip": "**同类考法举一反三**：期末常把绝对化表述作为错误项考查——例如“必须完全禁止使用 `<div>`”“语义标签自带华丽视觉特效”。记住：语义标签重点赋予文档**结构意义**而非视觉特效；无特定语义的纯块级包装用 `<div>`，纯行内包装用 `<span>`。"
    },
    {
          "id": 33,
          "origNo": "练习3#6",
          "type": "single",
          "category": "HTML5进度元素",
          "score": 0.5,
          "stem": "以下关于HTML的progress元素的描述，正确的是哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "progress元素仅能用于显示上传或下载进度，无法用于其他场景",
                      "explain": "描述错误，进度条元素适用于任何任务的完成度展示（如问卷步骤、加载进度），不局限于上传下载。"
                },
                {
                      "id": "B",
                      "text": "progress元素无法通过CSS修改样式，只能使用默认外观",
                      "explain": "描述错误，开发者可通过重置原生外观属性并配合宽高与浏览器伪元素自定义进度条的配色和圆角。"
                },
                {
                      "id": "C",
                      "text": "progress元素的value属性表示当前进度，max属性表示进度的最大值",
                      "explain": "描述正确，当前值属性反映实时已完成进度量，最大值属性定义任务总量（未指定时总量默认为1）。"
                },
                {
                      "id": "D",
                      "text": "progress元素用于表示任务的最小完成进度，仅能显示固定的数值",
                      "explain": "描述错误，它不仅可通过脚本动态更新实时完成进度，省略当前值属性时还能展示循环滚动的不确定进度。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "HTML5 的 **`<progress>`** 标签用于展示某项任务的完成进度：**`value`** 属性表示当前已完成量，**`max`** 属性表示任务总量（缺省默认为 `1.0`）；若省略 `value` 属性，则会呈现为持续动画的“不确定进度（indeterminate）”状态。",
          "variantTip": "**同类考法举一反三**：横向对比 HTML5 两个外形相似的条状标签——**`<progress>`** 表示**动态时间/任务的推进进度**（如文件下载了 60%）；**`<meter>`**（度量衡）表示**已知范围内的静态标量测量值或占比**（如磁盘已用容量、考试得分、电量高低，支持 `low`、`high`、`optimum` 阈值变色）。"
    },
    {
          "id": 34,
          "origNo": "练习3#7",
          "type": "single",
          "category": "CSS交互属性",
          "score": 0.5,
          "stem": "在HTML中，为了禁止用户选中页面中的文本内容，应使用以下哪个CSS属性？",
          "options": [
                {
                      "id": "A",
                      "text": "user-select",
                      "explain": "专门控制用户能否选中文本的CSS属性，将其值设为none即可禁止鼠标拖选或长按复制文字。"
                },
                {
                      "id": "B",
                      "text": "pointer-events",
                      "explain": "控制元素是否响应鼠标点击与悬停等指针事件，设为none会导致整个元素点击穿透而非单纯禁选文本。"
                },
                {
                      "id": "C",
                      "text": "text-transform",
                      "explain": "用于控制英文字母的大小写渲染转换（如全大写、全小写、首字母大写），与文本选中交互无关。"
                },
                {
                      "id": "D",
                      "text": "cursor",
                      "explain": "仅用于更改鼠标指针悬停在元素上方时的光标图标外观（如手型、十字），无法阻止拖选文本。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "在 CSS 中，**`user-select`** 属性用于控制用户是否能够选中元素内的文本内容：设置 **`user-select: none;`** 常用于按钮、游戏 HUD 或自定义拖拽控件以防止误选变蓝；反之 `user-select: all;` 可实现点击即全选。",
          "variantTip": "**同类考法举一反三**：区分三个高频 UI 交互 CSS 属性——① **`user-select: none`** 禁选文字但**保留点击事件**；② **`pointer-events: none`** 让鼠标事件直接“穿透”该图层（常用于水印遮罩层不挡下方按钮点击）；③ **`cursor: not-allowed`** 仅把鼠标图标变成红色禁用圈，**不会自动禁用点击或输入**，仍需配合 HTML `disabled` 或 JS 拦截。"
    },
    {
          "id": 35,
          "origNo": "练习3#8",
          "type": "single",
          "category": "CSS层叠优先级",
          "score": 0.5,
          "stem": "若需要在HTML页面中引入外部CSS样式表，且要求该样式表的优先级高于页面内部定义的样式，以下哪种方式是正确的？",
          "options": [
                {
                      "id": "A",
                      "text": "将外部样式表的<link>标签放置在<head>标签的最前端",
                      "explain": "同权重样式遵循后定义覆盖先定义的就近层叠规则，把外部样式放在头部最前端反而会被后续内部样式覆盖。"
                },
                {
                      "id": "B",
                      "text": "在HTML元素的style属性中定义样式",
                      "explain": "在元素标签上写行内样式属性既不属于引入外部样式表，还会反过来压制外部样式表的普通规则。"
                },
                {
                      "id": "C",
                      "text": "使用<link>标签引入外部样式表时，为其添加!important声明",
                      "explain": "最高优先级声明是写在CSS属性值末尾的语法标记，HTML的外部资源链接标签上根本不存在该属性。"
                },
                {
                      "id": "D",
                      "text": "在外部样式表的CSS规则中使用!important声明",
                      "explain": "在外部样式表的CSS属性值后添加最高优先级标记，可打破引入顺序限制并覆盖页面内部普通样式规则。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "外部样式表（`<link>`）与内部样式表（`<style>`）在选择器权重相同时，原本按文档先后顺序“后来者居上”。若要强制外部样式表中的特定规则高于内部样式（甚至普通行内样式），可在该 CSS 声明末尾添加 **`!important`**（如 `color: #f00 !important;`）；若不使用 `!important`，则需提高选择器权重或将 `<link>` 放在 `<style>` **之后**。",
          "variantTip": "**同类考法举一反三**：熟记 CSS 层叠优先级从高到低排序——**`!important` > 行内样式（`style=\"...\"`，权重 `1000`）> ID 选择器（`#id`，`100`）> 类/伪类/属性选择器（`.cls` / `:hover` / `[type]`，`10`）> 标签/伪元素选择器（`div` / `::before`，`1`）> 通配符/继承样式（`*`）**。同权重时，**后出现的规则覆盖先出现的规则**。"
    },
    {
          "id": 36,
          "origNo": "练习3#9",
          "type": "single",
          "category": "HTML5音视频",
          "score": 0.5,
          "stem": "在HTML5中，用于播放音频的<audio>元素的默认控件（controls属性）不包含以下哪一项功能？",
          "options": [
                {
                      "id": "A",
                      "text": "音量调节",
                      "explain": "默认音频控制栏基础功能之一，提供静音一键切换按钮与音量大小滑动调节条。"
                },
                {
                      "id": "B",
                      "text": "播放进度拖动",
                      "explain": "默认音频控制栏基础功能之一，提供可视化的时间轴进度条供用户拖拽跳转播放时间点。"
                },
                {
                      "id": "C",
                      "text": "播放暂停按钮",
                      "explain": "默认音频控制栏最核心的基础控件，用于控制音频媒体的开始播放与暂停。"
                },
                {
                      "id": "D",
                      "text": "倍速播放设置",
                      "explain": "HTML5标准规范定义的音频默认基础控制条不包含倍速按钮，倍速通常需通过脚本修改播放速率属性实现。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "根据 HTML5 规范，为 `<audio>` 添加布尔属性 **`controls`** 后，浏览器渲染的标准基础控件包含**播放/暂停按钮、播放时间与进度拖动条、音量调节/静音按钮**；而**倍速播放**不属于标准默认直出控件，开发中通常使用 JavaScript 设置 **`audio.playbackRate = 1.5`** 来自定义倍速功能。",
          "variantTip": "**同类考法举一反三**：掌握 `<audio>` 与 `<video>` 共享的高频属性与 DOM 接口——布尔属性有 `controls`（显示控件）、`autoplay`（自动播放，现代浏览器通常要求配合 **`muted`** 静音才放行）、`loop`（循环播放）；常用属性/方法有 `play()`、`pause()`、`currentTime`（当前秒数）、`duration`（总时长）、`volume`（`0.0~1.0`）与 `playbackRate`（倍速）。"
    },
    {
          "id": 37,
          "origNo": "练习3#10",
          "type": "single",
          "category": "Canvas画布",
          "score": 0.5,
          "stem": "以下关于HTML5的Canvas元素的描述，正确的是哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "Canvas绘制的图形是即时渲染的位图，无法通过DOM操作修改单个图形元素",
                      "explain": "描述正确，画布采用即时模式将图形光栅化为像素位图，不会为单个图形生成DOM节点，修改画面需擦除重绘。"
                },
                {
                      "id": "B",
                      "text": "Canvas绘图仅支持使用JavaScript进行操作，无法结合其他技术实现动画",
                      "explain": "描述错误，画布不仅可配合帧动画回调与CSS变换，还能结合WebGL着色器、视频流或图像合成实现丰富动画。"
                },
                {
                      "id": "C",
                      "text": "Canvas元素必须设置固定的宽度和高度属性，无法通过CSS样式调整尺寸",
                      "explain": "描述错误，未设置宽高时默认宽300像素、高150像素，且支持用CSS调整显示尺寸（仅需注意比例防拉伸模糊）。"
                },
                {
                      "id": "D",
                      "text": "Canvas元素的绘图上下文只能通过2D模式进行绘制，无法支持3D绘图",
                      "explain": "描述错误，除获取2d平面绘图上下文外，还可传入webgl或webgl2获取三维硬件加速渲染上下文。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "HTML5 **`<canvas>`** 是基于像素的**即时模式（Immediate Mode）位图画布**：调用 JS 绘图 API 后浏览器只保存画布像素矩阵，不保留图形对象树，因此无法通过 DOM 选择器修改已画出的某个圆或矩形。同时 `<canvas>` 既支持 `getContext('2d')` 二维绘图，也支持 `getContext('webgl')` 三维绘图。",
          "variantTip": "**同类考法举一反三**：期末必考 **`<canvas>` 与 `<svg>` 的核心对比**——① **渲染本质**：`Canvas` 是**位图**（放大易失真锯齿，适合高频重绘游戏/粒子海量大对象），`SVG` 是**矢量图**（任意缩放清晰，适合图标/地图/交互图表）；② **DOM 与事件**：`Canvas` 内部图形**无独立 DOM**（需自己算坐标判点击），`SVG` 每个 `<circle>`/`<rect>` **都是真实 DOM 节点**（可直接绑 `click` 事件并用 CSS 改色）。另外注意修改 `<canvas>` 像素分辨率应写 HTML 属性 `width=\"800\"` 而非单纯用 CSS 拉伸。"
    },
    {
          "id": 38,
          "origNo": "练习3#11",
          "type": "single",
          "category": "HTML5语义标签",
          "score": 0.5,
          "stem": "在HTML5中，用于定义文档中独立的、自包含的内容块（如博客文章、论坛帖子）的语义标签是下列哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "<aside>",
                      "explain": "用于定义侧边栏、广告、延伸阅读等与页面主体内容仅间接相关的附属信息区，而非独立文章主体。"
                },
                {
                      "id": "B",
                      "text": "<section>",
                      "explain": "用于按主题对文档划分通用章节或功能区块，通常依附于上下文，不强调脱离页面独立分发。"
                },
                {
                      "id": "C",
                      "text": "<article>",
                      "explain": "专门标记页面中独立、完整、脱离当前页面仍可单独分发或聚合的自包含内容块（如帖子、新闻、评论）。"
                },
                {
                      "id": "D",
                      "text": "<header>",
                      "explain": "用于定义文档或章节开头的页眉引导区域（常含标题与发布信息），不能代表整篇独立文章块。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "HTML5 中 **`<article>`** 标签代表文档、页面或站点中**独立的、完整的、可自包含分发或复用**的结构块，典型场景包括一篇完整的博客文章、一则新闻报道、一条论坛主帖或一条嵌套的用户评论。",
          "variantTip": "**同类考法举一反三**：精准区分最易混的三个分区语义标签——① **`<article>`** 看“**独立性**”：拿出去放到 RSS 订阅流里依然表意完整就用 `<article>`；② **`<section>`** 看“**主题分节**”：一篇文章内部按章节拆出的“引言/方法/结论”（通常带 `<h2>` 标题）用 `<section>`；③ **`<aside>`** 看“**旁支附属**”：侧边目录卡片、作者简介栏、相关推荐用 `<aside>`。两者可互相嵌套！"
    },
    {
          "id": 39,
          "origNo": "练习3#12",
          "type": "single",
          "category": "HTML元数据标签",
          "score": 0.5,
          "stem": "以下关于HTML的meta标签的描述，错误的是哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "<meta charset=\"UTF-8\">用于指定页面的字符编码，避免中文乱码",
                      "explain": "描述正确，在头部尽早声明UTF-8字符集能确保浏览器按统一多字节编码解析文档，防止中文乱码。"
                },
                {
                      "id": "B",
                      "text": "<meta name=\"description\">用于指定页面的描述内容，影响搜索结果的展示",
                      "explain": "描述正确，页面描述元数据常被搜索引擎提取作为搜索结果标题下方的摘要文案，影响用户点击率。"
                },
                {
                      "id": "C",
                      "text": "<meta name=\"viewport\">用于响应式页面的视口设置，适配移动端",
                      "explain": "描述正确，视口元数据可令移动端布局视口宽度等于设备逻辑宽度并设初始缩放为1，是响应式开发标配。"
                },
                {
                      "id": "D",
                      "text": "<meta name=\"keywords\">用于指定搜索引擎的关键词，对SEO有决定性作用",
                      "explain": "描述错误，因早期网页普遍恶意堆砌关键词作弊，现代主流搜索引擎早已忽略或极度弱化该标签权重。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "`<meta>` 标签位于 `<head>` 内提供文档元数据。其中 `<meta name=\"keywords\">` 在互联网早期曾用于标记搜索关键词，但因黑帽 SEO 滥用关键词堆砌，Google、百度等现代搜索引擎早已不再将其作为排名决定依据，因此“**对 SEO 有决定性作用**”的说法严重失实。",
          "variantTip": "**同类考法举一反三**：真正对网页 SEO 权重影响显著的 HTML 要素包括——网页标题 **`<title>`**、主次标题层级 **`<h1>`~`<h3>`**、语义化结构标签（`<article>`/`<main>`/`<nav>`）、图片的 **`alt` 替代文本**以及高质量正文与语义化链接文本；而移动端适配必背标准视口写法：`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`。"
    },
    {
          "id": 40,
          "origNo": "练习3#13",
          "type": "single",
          "category": "Web本地存储",
          "score": 0.5,
          "stem": "以下关于HTML5的localStorage和sessionStorage的区别，描述正确的是哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "两者的存储容量均为 5MB 左右，且仅能存储字符串类型的数据",
                      "explain": "描述正确，两种Web存储机制每个源的配额均约为5MB，且键值都只能存字符串（对象需转JSON字符串存取）。"
                },
                {
                      "id": "B",
                      "text": "sessionStorage的数据在同源页面之间共享，localStorage的数据仅在当前页面有效",
                      "explain": "作用范围完全写反：会话存储仅限当前浏览器标签页内有效，而本地持久存储才能在同源的不同标签页间共享。"
                },
                {
                      "id": "C",
                      "text": "两者均需要手动设置过期时间，否则数据会永久保留",
                      "explain": "描述错误，两者原生API均不支持设置过期时间戳，且会话存储无需手动干预就会在关闭标签页时自动清空。"
                },
                {
                      "id": "D",
                      "text": "localStorage的数据在浏览器关闭后会自动清除，sessionStorage的数据会长期保存",
                      "explain": "生命周期完全写反：本地持久存储在浏览器关闭后依然长期保留，而会话存储在当前标签页关闭后立即清除。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "`localStorage` 与 `sessionStorage` 同属 HTML5 **Web Storage API**，共同点是单域名容量均约 **`5MB`**、不会随每次 HTTP 请求自动发往服务器、且**只能存储字符串**（存取对象需配合 `JSON.stringify()` 与 `JSON.parse()`）。核心区别在于生命周期与作用域：**`localStorage`** 在同源所有窗口间共享且永久保存（除非手动删除）；**`sessionStorage`** 仅在当前标签页会话内有效，关闭标签页即自动销毁。",
          "variantTip": "**同类考法举一反三**：熟记 **Cookie vs `localStorage` vs `sessionStorage` 三方对比表**——① **容量**：Cookie 仅约 `4KB`，后两者约 `5MB`；② **网络开销**：Cookie 每次同源 HTTP 请求都会自动塞进请求头发给服务器，后两者纯保存在浏览器本地绝不自动上传；③ **API 方法**：后两者统一使用 `setItem(k, v)`、`getItem(k)`、`removeItem(k)`、`clear()`；④ **原生过期时间**：仅 Cookie 原生支持 `Expires` / `Max-Age` 过期设置。"
    },
    {
          "id": 41,
          "origNo": "练习3#14",
          "type": "single",
          "category": "响应式图片布局",
          "score": 0.5,
          "stem": "在HTML中，为了实现图片的响应式显示，使其在不同尺寸的设备上自动适配容器宽度，以下哪种做法是正确的？",
          "options": [
                {
                      "id": "A",
                      "text": "为<img>标签添加srcset和sizes属性，结合CSS设置max-width:100%",
                      "explain": "多图源候选属性可根据屏幕像素密度与视口宽度按需加载图片，配合最大宽度百分百即可弹性适配容器且不失真。"
                },
                {
                      "id": "B",
                      "text": "为<img>标签添加width和height属性固定尺寸",
                      "explain": "将图片宽高写死为固定像素值会导致窄屏手机端图片撑破父容器并出现横向滚动条，无法自适应。"
                },
                {
                      "id": "C",
                      "text": "使用<picture>标签的子元素<source>指定不同分辨率的图片，无需设置CSS",
                      "explain": "多源图片容器只负责按媒体查询切换图片文件，若不为内部兜底图像标签设置CSS宽度约束，大图仍会溢出容器。"
                },
                {
                      "id": "D",
                      "text": "将图片的尺寸设置为固定的百分比，无需使用响应式属性",
                      "explain": "同时把宽高写死为固定百分比会破坏图片固有长宽比导致画面挤压变形，且小屏加载高清原图浪费带宽。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "响应式图片最佳实践包含两层：① **CSS 弹性缩放层**：设置 **`max-width: 100%; height: auto;`**，使图片在窄容器内按原始宽高比等比缩小，且在宽容器内不超过自身原始分辨率以免拉伸模糊；② **HTML 按需加载层**：在 `<img>` 上配合 **`srcset`**（提供多分辨率图源）和 **`sizes`**（声明显示槽位宽度），让移动端节省流量、高清屏显示锐利。",
          "variantTip": "**同类考法举一反三**：区分 `width: 100%` 与 **`max-width: 100%`** 的细微考点——`width: 100%` 会强行把一张 `200px` 的小图标在 `1200px` 宽屏容器里拉大 6 倍导致马赛克模糊；而 `max-width: 100%` 只在容器比图片窄时缩小图片，容器更宽时图片最大保持自身 `200px` 原尺寸！若需针对横竖屏裁切完全不同构图的图片（艺术指导），则配合 `<picture>` + `<source media=\"...\">`。"
    },
    {
          "id": 42,
          "origNo": "练习3#15",
          "type": "single",
          "category": "表单事件与默认行为",
          "score": 0.5,
          "stem": "在HTML中，为了实现当用户点击表单提交按钮时，仅使用JavaScript验证表单数据而不触发页面跳转，应将<form>标签的onsubmit事件处理函数返回值设置为以下哪一项？",
          "options": [
                {
                      "id": "A",
                      "text": "null",
                      "explain": "返回空对象引用不会被浏览器判定为取消指令，表单依然会执行默认提交动作并导致页面刷新跳转。"
                },
                {
                      "id": "B",
                      "text": "undefined",
                      "explain": "事件处理函数无返回值或返回未定义时，浏览器默认放行表单提交，无法拦截页面跳转。"
                },
                {
                      "id": "C",
                      "text": "true",
                      "explain": "返回布尔真值表示表单校验通过，明确允许浏览器继续向目标地址发送表单请求并刷新页面。"
                },
                {
                      "id": "D",
                      "text": "false",
                      "explain": "在表单内联或DOM0级提交事件处理中返回严格布尔假值，浏览器会立即取消默认的表单提交与页面跳转。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "在传统 `<form onsubmit=\"return checkForm()\">` 或 `form.onsubmit = function() { ... }` 事件处理机制中，令函数最终 **`return false;`** 可直接阻止浏览器触发表单向 `action` 提交并刷新页面的默认行为，从而实现纯前端 JavaScript 校验拦截或改由 `fetch`/AJAX 异步提交。",
          "variantTip": "**同类考法举一反三**：重点对比现代 `addEventListener` 写法！如果使用 **`form.addEventListener('submit', (e) => { ... })`** 绑定事件，在回调函数里写 `return false` **完全无效**，此时必须显式调用事件对象的方法 **`e.preventDefault()`** 才能阻止表单默认提交跳转！"
    },
    {
          "id": 43,
          "origNo": "练习4#1",
          "type": "single",
          "category": "DOM事件流机制",
          "score": 0.5,
          "stem": "JavaScript中，用于阻止事件冒泡的方法是？",
          "options": [
                {
                      "id": "A",
                      "text": "stopImmediatePropagation()",
                      "explain": "除阻止事件向父级冒泡外，还会额外强行终止当前同一元素上后续绑定的其他同类型监听器执行，超出单纯止泡需求。"
                },
                {
                      "id": "B",
                      "text": "preventDefault()",
                      "explain": "仅用于取消浏览器针对该事件的默认动作（如超链接跳转或右键菜单），事件依然会正常向上冒泡给祖先节点。"
                },
                {
                      "id": "C",
                      "text": "return false",
                      "explain": "在标准事件监听器回调中返回布尔假值既不能阻止事件冒泡，也不能取消默认行为（仅在jQuery中才封装了双阻止）。"
                },
                {
                      "id": "D",
                      "text": "stopPropagation()",
                      "explain": "W3C标准事件对象专门用于阻止事件在DOM树中继续传播（含冒泡向父级传递）的核心方法，不影响同元素其他监听器。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "在 W3C DOM 事件流中，点击子元素后事件默认会沿 DOM 树逐层向上传递给父元素（即**事件冒泡**）。在事件回调中调用 **`event.stopPropagation()`** 即可阻断事件继续向父级节点冒泡。",
          "variantTip": "**同类考法举一反三**：必背 DOM 事件三组高频辨析——① **事件流三阶段**：捕获阶段（从 `window` 向下到目标）→ 目标阶段 → 冒泡阶段（从目标向上回 `window`），`addEventListener(type, fn, useCapture)` 第三个参数默认为 `false`（冒泡阶段触发），设为 `true` 则在捕获阶段触发；② **`stopPropagation()` vs `preventDefault()`**：前者管“**不传给父元素**”，后者管“**不做浏览器默认动作**”；③ **事件委托（事件代理）**：正是利用事件冒泡把监听器绑在父容器上，通过 `e.target` 识别实际点击的子元素。"
    },
    {
          "id": 44,
          "origNo": "练习4#2",
          "type": "single",
          "category": "HTML图像与属性",
          "score": 0.5,
          "stem": "HTML中，用于插入图片的标签属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "src",
                      "explain": "是source的缩写，作为图像标签的核心必选属性，专门用于指定待嵌入显示的图片文件URL路径。"
                },
                {
                      "id": "B",
                      "text": "img",
                      "explain": "这是HTML用于插入图像的空元素标签名称本身，而不是写在标签内部的标签属性名（注意审清题干问属性）。"
                },
                {
                      "id": "C",
                      "text": "link",
                      "explain": "这是在文档头部关联外部样式表或站点图标的独立标签名，并非用于插入图片的标签属性。"
                },
                {
                      "id": "D",
                      "text": "href",
                      "explain": "超文本引用属性，用于超链接标签或外部样式链接标签指定跳转与关联地址，图像标签不支持用它加载图片。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "审题注意问的是**“标签属性”**：HTML 插入图片使用 `<img>` 标签，而指定图片资源路径的**属性**是 **`src`**（即 `<img src=\"logo.png\" alt=\"说明\">`）。",
          "variantTip": "**同类考法举一反三**：牢记 **`src` 与 `href` 的本质区别**——① **`src`（Source，替换/嵌入型资源）**：用于 `<img>`、`\u003cscript>`、`<iframe>`、`<audio>`、`<video>`，浏览器会把资源下载下来**直接嵌入并替换到当前元素位置**（普通 `\u003cscript src>` 还会阻塞 HTML 解析）；② **`href`（Hypertext Reference，关联/跳转型引用）**：用于 `<a>`、`<link>`，仅建立当前文档与目标地址的**引用通道或样式关联**，不会替换标签本身。"
    },
    {
          "id": 45,
          "origNo": "练习4#3",
          "type": "single",
          "category": "HTML文档结构",
          "score": 0.5,
          "stem": "在HTML中，用于定义文档类型的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<head>",
                      "explain": "文档头部元数据容器标签，用于包裹页面标题、字符集声明和样式链接，不负责声明HTML文档类型版本。"
                },
                {
                      "id": "B",
                      "text": "<!DOCTYPE>",
                      "explain": "位于HTML文件第一行的文档类型声明标记，用于告知浏览器当前文档遵循HTML5规范并启用标准渲染模式。"
                },
                {
                      "id": "C",
                      "text": "<body>",
                      "explain": "文档主体内容标签，用于承载页面中所有对用户直接可见的文字、图片、音视频与表单交互元素。"
                },
                {
                      "id": "D",
                      "text": "<html>",
                      "explain": "HTML文档的最外层根元素标签，用于包裹头部与主体两大分支，本身紧随在文档类型声明之后。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "**`<!DOCTYPE>`**（HTML5 标准完整写法为简洁且不区分大小写的 **`<!DOCTYPE html>`**）必须置于 HTML 文档的最顶部（`<html>` 标签之前），用于向浏览器声明文档类型，确保浏览器开启**标准模式（Standards Mode）**而非向后兼容旧时代 Bug 的**怪异模式（Quirks Mode）**。",
          "variantTip": "**同类考法举一反三**：注意 `<!DOCTYPE html>` 的三个语法细节——① 它严格来说属于**文档类型声明（Declaration）**而非普通成对 HTML 元素，因此**没有结束标签**；② **不区分大小写**（`<!doctype html>` 同样合法）；③ 若遗漏 `<!DOCTYPE html>`，浏览器会退入**怪异模式**，导致盒模型宽高计算等 CSS 表现异常。"
    },
    {
          "id": 46,
          "origNo": "练习4#4",
          "type": "single",
          "category": "HTML5语义标签",
          "score": 0.5,
          "stem": "HTML5中，用于定义导航链接的语义化标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<footer>",
                      "explain": "用于定义页面底部或某个章节尾部的页脚区域，常放置版权信息、备案号及联系方式，而非主导航栏。"
                },
                {
                      "id": "B",
                      "text": "<section>",
                      "explain": "用于定义文档中按主题划分的通用内容章节区块，通常配合标题使用，不是专门的导航链接容器。"
                },
                {
                      "id": "C",
                      "text": "<header>",
                      "explain": "用于定义页面顶部或文章区块开头的页眉引导区，虽然内部常嵌套导航栏，但页眉标签本身并非专指导航链接。"
                },
                {
                      "id": "D",
                      "text": "<nav>",
                      "explain": "HTML5专门用于定义页面主要导航链接区域（如顶部主菜单、侧边目录导航）的语义化标签。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "HTML5 提供 **`<nav>`** 标签专门标记页面中的**主导航链接区块**（经常嵌套在 `<header>` 内部或独立作为侧边目录栏），使网页骨架清晰易读，并方便辅助读屏设备一键定位站点导航。",
          "variantTip": "**同类考法举一反三**：一张图记牢 HTML5 经典页面语义骨架——顶部页眉用 **`<header>`**，主导航菜单用 **`<nav>`**，每个页面**唯一**的核心主内容区用 **`<main>`**（同一页面不可出现多个可见 `<main>`），独立文章卡片用 **`<article>`**，主题分节用 **`<section>`**，侧边辅助栏用 **`<aside>`**，底部版权栏用 **`<footer>`**。"
    },
    {
          "id": 47,
          "origNo": "练习4#5",
          "type": "single",
          "category": "JS深拷贝与浅拷贝",
          "score": 0.5,
          "stem": "JavaScript中，用于深拷贝对象的方法是？",
          "options": [
                {
                      "id": "A",
                      "text": "Array.from()",
                      "explain": "用于将类数组或可迭代对象转为新数组实例，若元素是嵌套对象则只复制其内存引用地址，属于浅拷贝。"
                },
                {
                      "id": "B",
                      "text": "spread operator",
                      "explain": "对象或数组展开运算符只复制第一层属性值，深层嵌套的子对象依然与原对象共享同一内存地址，属于浅拷贝。"
                },
                {
                      "id": "C",
                      "text": "Object.assign()",
                      "explain": "将源对象的第一层可枚举自有属性复制到目标对象，遇到嵌套引用类型属性仍只拷贝引用地址，属于浅拷贝。"
                },
                {
                      "id": "D",
                      "text": "JSON.parse(JSON.stringify())",
                      "explain": "先将对象树完整序列化为JSON纯字符串再解析还原为全新对象，彻底切断多层嵌套引用关联，实现深拷贝。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "浅拷贝只复制对象的第一层属性，修改嵌套子对象会连带污染原对象；而 **`JSON.parse(JSON.stringify(obj))`** 通过“对象 → JSON 字符串 → 全新对象”的转换，在堆内存中开辟完全独立的深层嵌套结构，是前端最经典的快捷**深拷贝**写法。",
          "variantTip": "**同类考法举一反三**：期末高频追问 **`JSON.parse(JSON.stringify())` 深拷贝的局限性**——① 会**丢失**值为 `undefined`、`Function`（函数）和 `Symbol` 的属性；② `Date` 对象会变成普通字符串，`RegExp`/`Error` 会变成空对象 `{}`；③ 遇到**循环引用**对象会直接报错抛出 `TypeError`。如需完美解决，可手写递归深拷贝（配合 `WeakMap` 处理循环引用）或调用现代浏览器原生全局 API **`structuredClone(obj)`**。"
    },
    {
          "id": 48,
          "origNo": "练习4#6",
          "type": "single",
          "category": "JS数据类型判断",
          "score": 0.5,
          "stem": "JavaScript中，用于判断数组的方法是？",
          "options": [
                {
                      "id": "A",
                      "text": "typeofArray",
                      "explain": "JavaScript语言规范与内置对象中根本不存在该关键字或方法，属于拼接虚构的干扰项。"
                },
                {
                      "id": "B",
                      "text": "typeof",
                      "explain": "这是一元类型检测运算符而非方法，且对数组执行检测只会宽泛返回object字符串，无法区分数组与普通对象。"
                },
                {
                      "id": "C",
                      "text": "isArray",
                      "explain": "即Array构造器上的静态方法Array.isArray()，能精准可靠地判定任意值是否为真数组，且支持跨窗口环境。"
                },
                {
                      "id": "D",
                      "text": "instanceof",
                      "explain": "这是基于原型链检测的二元运算符而非方法，且在跨iframe窗口传递数组时会因全局Array构造器不同而误判。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "在 JavaScript 中，`typeof []` 返回的是 `\"object\"`，无法识别数组；ES5 起标准库专门提供了静态**方法** **`Array.isArray(value)`**，当且仅当传入值为真数组（而非类数组 `arguments` 或 `NodeList`）时返回 `true`。",
          "variantTip": "**同类考法举一反三**：全面掌握 JS 四大类型检测手段——① **`typeof`**：适合测基本类型与函数（注意历史遗留陷阱 **`typeof null === 'object'`**，`typeof function(){} === 'function'`）；② **`Array.isArray(x)`**：判断数组的**首选标准方法**；③ **`x instanceof Constructor`**：测原型链归属的**运算符**；④ **`Object.prototype.toString.call(x)`**：万能精准类型检测，对数组固定返回 `\"[object Array]\"`，对 `null` 返回 `\"[object Null]\"`。"
    },
    {
          "id": 49,
          "origNo": "练习4#7",
          "type": "single",
          "category": "CSS弹性盒布局",
          "score": 0.5,
          "stem": "CSS中，用于设置元素弹性布局的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "display: flex",
                      "explain": "将容器设为块级弹性盒布局模式（Flexbox），使其直接子元素成为弹性项目并支持主轴与交叉轴灵活对齐伸缩。"
                },
                {
                      "id": "B",
                      "text": "display: block",
                      "explain": "将元素设为传统块级框模式，默认独占一行自上而下垂直排列，不开启弹性盒布局上下文。"
                },
                {
                      "id": "C",
                      "text": "display: grid",
                      "explain": "将容器设为二维网格布局模式（Grid），适合同时按行与列划分二维网格区域，而非一维弹性盒布局。"
                },
                {
                      "id": "D",
                      "text": "display: inline",
                      "explain": "将元素设为常规行内框模式，元素随文本流同行排列且无法直接设置宽度、高度与上下外边距。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "为父容器设置 **`display: flex;`**（行内级弹性容器则为 `display: inline-flex;`）即可开启 **Flexbox 弹性盒布局**，此时容器内原有的子元素 `float`、`clear` 和 `vertical-align` 属性将自动失效，改由主轴（`justify-content`）与交叉轴（`align-items`）统一控制排布。",
          "variantTip": "**同类考法举一反三**：区分 **Flexbox 与 Grid 布局定位**及高频居中写法——`display: flex` 擅长**一维**（单行或单列轴向）的空间分配与对齐；`display: grid` 擅长**二维**（行与列同时约束）的页面网格切分。期末手写水平垂直居中必背三行黄金组合：`display: flex; justify-content: center; align-items: center;`。"
    },
    {
          "id": 50,
          "origNo": "练习4#8",
          "type": "single",
          "category": "CSS定位机制",
          "score": 0.5,
          "stem": "CSS中，用于设置元素绝对定位的属性值是？",
          "options": [
                {
                      "id": "A",
                      "text": "relative",
                      "explain": "相对定位，元素保留在正常文档流中原占有的空间不脱离，仅相对于自身原本的位置发生视觉偏移。"
                },
                {
                      "id": "B",
                      "text": "fixed",
                      "explain": "固定定位，元素脱离正常文档流，始终相对于浏览器可视窗口（视口）固定位置，不随页面滚动而移动。"
                },
                {
                      "id": "C",
                      "text": "static",
                      "explain": "静态定位，是position属性的初始默认值，元素按常规文档流排布，此时上下左右偏移与层级属性均无效。"
                },
                {
                      "id": "D",
                      "text": "absolute",
                      "explain": "绝对定位，元素完全脱离正常文档流不占原空间，相对于最近的非static定位祖先元素进行精准坐标偏移。"
                }
          ],
          "answer": [
                "D"
          ],
          "explanation": "CSS 中设置 **`position: absolute;`** 即开启**绝对定位**：元素会完全脱离常规文档流（原空间被后续元素顶替），其 `top`、`right`、`bottom`、`left` 偏移量**相对于最近一层 `position` 不为 `static` 的祖先元素**计算；若所有祖先均为默认 `static`，则相对于初始包含块定位。",
          "variantTip": "**同类考法举一反三**：牢记实战口诀**“子绝父相”**——子元素用 `position: absolute` 自由定位不占空间，父容器设 `position: relative` 作为定位参照基准且继续稳占文档流空间！另记第五种现代高频定位 **`position: sticky`（粘性定位）**：滚动到达阈值前表现为 `relative`，跨过阈值（如 `top: 0`）后自动吸顶表现为固定效果。"
    },
    {
          "id": 51,
          "origNo": "练习4#9",
          "type": "single",
          "category": "JS异步编程",
          "score": 0.5,
          "stem": "JavaScript中，用于异步操作的核心对象是？",
          "options": [
                {
                      "id": "A",
                      "text": "Array",
                      "explain": "内置有序列表数组构造器，用于同步存储和批量处理集合元素，本身不具备异步任务状态管理机制。"
                },
                {
                      "id": "B",
                      "text": "Promise",
                      "explain": "ES6原生异步编程核心对象，用状态机封装未来才会结束的异步操作结果，支持链式调用并解决回调地狱。"
                },
                {
                      "id": "C",
                      "text": "Object",
                      "explain": "所有普通键值对对象的基类构造器，用于组织静态数据属性与原型继承，不是异步流程控制核心对象。"
                },
                {
                      "id": "D",
                      "text": "Function",
                      "explain": "函数构造器，虽可充当传统异步回调函数载体，但本身缺乏统一的状态流转、异常冒泡与并发编排能力。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "**`Promise`** 是 JavaScript 异步编程的基石对象（也是 ES2017 `async/await` 语法糖的底层基础）。一个 `Promise` 实例拥有三种状态：**`pending`（进行中）**、**`fulfilled`（已成功）**、**`rejected`（已失败）**，状态一旦从 `pending` 变为成功或失败即永久凝固不可逆，并通过 `.then()` / `.catch()` / `.finally()` 放入**微任务队列**链式处理。",
          "variantTip": "**同类考法举一反三**：区分 `Promise` 四个常考静态并发方法——① **`Promise.all(arr)`**：全成功才成功，任一失败立即失败；② **`Promise.race(arr)`**：谁最先敲定（无论成功或失败）就采用谁的结果；③ **`Promise.allSettled(arr)`**：等所有任务都结束，汇总每个任务的成败状态对象永不失败；④ **`Promise.any(arr)`**：任一成功即成功，全部失败才报 `AggregateError`。"
    },
    {
          "id": 52,
          "origNo": "练习4#11",
          "type": "single",
          "category": "HTML表单控件",
          "score": 0.5,
          "stem": "HTML中，用于定义表单输入框的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<input>",
                      "explain": "HTML表单中最核心的通用输入框单标签，通过切换type属性即可呈现文本、密码、单选、复选、日期等数十种控件。"
                },
                {
                      "id": "B",
                      "text": "<select>",
                      "explain": "用于定义下拉列表选择框的双标签，需配合内部选项子标签供用户点选，而非通用文本输入框。"
                },
                {
                      "id": "C",
                      "text": "<textarea>",
                      "explain": "专门用于定义支持自动换行与多行输入的长文本域双标签（如评论框），而非通用表单input输入框。"
                },
                {
                      "id": "D",
                      "text": "<form>",
                      "explain": "表单最外层的语义容器标签，负责包裹各类输入控件并配置提交目标地址与HTTP请求方法。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "**`<input>`** 是 HTML 表单中使用频率最高的单标签（空元素）输入控件，默认 `type=\"text\"` 为单行文本输入框，通过更改 `type` 属性还可变为 `password`、`number`、`email`、`checkbox`、`radio`、`file`、`submit` 等丰富控件。",
          "variantTip": "**同类考法举一反三**：对比 `<input type=\"text\">` 与 **`<textarea>`** 的三大语法差异——① `<input>` 是**单标签空元素**（单行输入），默认文本写在 **`value` 属性**里；② `<textarea>` 是**成对双标签**（多行文本域），默认文本必须夹在 **`<textarea>默认内容</textarea>` 标签体之间**（它没有 HTML `value` 属性，只有 DOM `el.value` 属性！）；③ `<textarea>` 可通过 CSS `resize: none;` 禁止右下角拖拽拉伸。"
    },
    {
          "id": 53,
          "origNo": "练习4#12",
          "type": "single",
          "category": "CSS文本与溢出",
          "score": 0.5,
          "stem": "CSS中，用于设置元素文本溢出省略的属性是？",
          "options": [
                {
                      "id": "A",
                      "text": "overflow: hidden",
                      "explain": "负责将超出容器盒边界的内容裁剪隐藏，属于前置必要条件，但单独使用只会硬截断文字而不会补省略号。"
                },
                {
                      "id": "B",
                      "text": "text-overflow: ellipsis",
                      "explain": "专门规定当行内文本溢出容器裁剪边界时以省略号（...）提示用户，是实现文本溢出省略的核心属性。"
                },
                {
                      "id": "C",
                      "text": "text-wrap: wrap",
                      "explain": "用于控制文本自动换行策略（如允许换行或标题均衡排版），与单行文本超出显示省略号相反。"
                },
                {
                      "id": "D",
                      "text": "white-space: nowrap",
                      "explain": "用于强制文本在同一行内连续排版不自动折行，属于触发横向溢出的前置配合条件，单独使用不产生省略号。"
                }
          ],
          "answer": [
                "B"
          ],
          "explanation": "在 CSS 中，指定溢出文本显示为省略号（`...`）的专用属性声明是 **`text-overflow: ellipsis;`**（默认值 `clip` 为直接硬裁剪不加省略号）。注意它不会独立生效，单行文本省略必须三剑客同时配合。",
          "variantTip": "**同类考法举一反三**：期末简答/填空高频必背**“单行文本溢出省略号三件套”**（缺一不可，且容器须有明确宽度）：① **`white-space: nowrap;`**（强制不换行）；② **`overflow: hidden;`**（超出部分裁剪隐藏）；③ **`text-overflow: ellipsis;`**（裁剪处替换为省略号）。若考多行省略，则使用 `-webkit-line-clamp: 2; display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden;`。"
    },
    {
          "id": 54,
          "origNo": "练习4#13",
          "type": "single",
          "category": "ES6变量与作用域",
          "score": 0.5,
          "stem": "JavaScript中，用于声明块级作用域变量的关键字是？",
          "options": [
                {
                      "id": "A",
                      "text": "var",
                      "explain": "ES5传统变量声明关键字，只有函数级或全局作用域而无块级作用域，会穿透if与for的花括号且存在变量提升。"
                },
                {
                      "id": "B",
                      "text": "const",
                      "explain": "ES6用于声明块级作用域只读常量的关键字，声明时必须立即赋初值且不可重新绑定，并非可重新赋值的普通变量。"
                },
                {
                      "id": "C",
                      "text": "let",
                      "explain": "ES6专门用于声明块级作用域变量的关键字，作用域严格限制在当前花括号代码块内，且允许后续重新赋值。"
                },
                {
                      "id": "D",
                      "text": "class",
                      "explain": "ES6用于定义面向对象类的关键字（本质是基于原型继承的语法糖），不属于普通变量声明关键字。"
                }
          ],
          "answer": [
                "C"
          ],
          "explanation": "ES6 引入了 **`let`** 关键字专门用于声明**块级作用域变量**：它在 `{}` 代码块（如 `if` 分支、`for` 循环体）内声明的变量外部无法访问，同一作用域内禁止重复声明，允许后续重新赋值，且受**暂时性死区（TDZ）**保护（声明前访问直接报 `ReferenceError`）。",
          "variantTip": "**同类考法举一反三**：一张表秒杀 **`var` vs `let` vs `const`** 四大维度——① **块级作用域**：`var` 无，`let` / `const` 有；② **先访问后声明**：`var` 因变量提升读出 `undefined`，`let` / `const` 因暂时性死区报 `ReferenceError`；③ **同作用域重复声明**：`var` 允许覆盖，`let` / `const` 报语法错；④ **挂载全局 `window` 对象**：全局 `var` 会成为 `window` 的属性，全局 `let` / `const` 不会挂载到 `window` 上！"
    },
    {
          "id": 55,
          "origNo": "练习4#14",
          "type": "single",
          "category": "HTML表格结构",
          "score": 0.5,
          "stem": "HTML中，用于定义表格头部的标签是？",
          "options": [
                {
                      "id": "A",
                      "text": "<thead>",
                      "explain": "table head的缩写，专门用于划分并包裹表格头部行区域的语义结构标签，与表格主体和表格底部配套使用。"
                },
                {
                      "id": "B",
                      "text": "<tbody>",
                      "explain": "table body的缩写，专门用于划分并包裹表格核心主体数据行区域的语义结构标签，而非表格头部。"
                },
                {
                      "id": "C",
                      "text": "<th>",
                      "explain": "table header cell的缩写，用于定义单行内部具体的“表头单元格”（文字默认加粗居中），而非整个表格头部结构区。"
                },
                {
                      "id": "D",
                      "text": "<tr>",
                      "explain": "table row的缩写，用于定义表格中的普通“一行”，它需要被包裹在表格头部或表格主体结构标签内部。"
                }
          ],
          "answer": [
                "A"
          ],
          "explanation": "HTML 表格按结构分区划分为三部分：**`<thead>`** 定义**表格头部**区域，**`<tbody>`** 定义表格主体数据区域，**`<tfoot>`** 定义表格底部汇总区域。通常在 `<thead>` 内部包裹 `<tr>`，再在 `<tr>` 内放置表头单元格 `<th>`。",
          "variantTip": "**同类考法举一反三**：审题务必看清两字之差——问“定义**表格头部**（分区结构，常与 `<tbody>`、`<tfoot>` 并列）”选 **`<thead>`**；问“定义**表头单元格**（与普通数据单元格 `<td>` 并列，默认文字**加粗且水平居中**）”选 **`<th>`**；问“定义**表格标题**（紧跟在 `<table>` 开标签后显示在整表正上方）”选 **`<caption>`**；跨列合并属性是 `colspan`，跨行合并属性是 `rowspan`。"
    },
    {
          "id": 56,
          "origNo": "练习1#15",
          "type": "multiple",
          "score": 1.0,
          "category": "响应式图片加载",
          "stem": "在HTML+CSS响应式图片开发中，下列哪些技术可用于适配不同设备的图片加载？",
          "options": [
                {
                      "id": "A",
                      "text": "使用picture元素搭配source元素提供不同媒体条件的图片",
                      "explain": "`<picture>`搭配`<source>`可按视口媒体条件或图像格式按需切换加载最优图片资源。"
                },
                {
                      "id": "B",
                      "text": "使用img标签的sizes属性设置图片适配规则",
                      "explain": "`<img>`的`sizes`属性声明不同断点下图片的渲染槽位宽度，辅助浏览器从候选源中精准选图。"
                },
                {
                      "id": "C",
                      "text": "使用img标签的srcset属性提供多套图片资源",
                      "explain": "`<img>`的`srcset`属性提供多套不同宽度（`w`）或像素密度（`x`）的图片源供浏览器按需加载。"
                },
                {
                      "id": "D",
                      "text": "通过CSS background-image属性根据媒体查询切换图片",
                      "explain": "在CSS中结合`@media`媒体查询动态切换`background-image`，可按屏幕条件加载对应背景图。"
                },
                {
                      "id": "E",
                      "text": "为所有图片设置固定宽度100%",
                      "explain": "强制所有图片宽`100%`既会拉伸小图标失真，且仅缩放同一张原图，无法按设备切换加载资源。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "D"
          ],
          "explanation": "响应式图片按需加载旨在让不同视口与像素密度的设备下载最匹配的图像源：HTML层使用`<picture>`+`<source>`或`<img srcset=\"...\" sizes=\"...\">`，CSS层使用`@media`切换`background-image`；单纯设置宽度`100%`仅做客户端视觉缩放，无法减少移动端大图流量消耗。",
          "variantTip": "**同类考法举一反三**：区分“视觉缩放”与“按需加载”——`max-width: 100%; height: auto`仅防大图撑破容器；多分辨率按需下载必须靠`srcset`+`sizes`或`<picture>`。"
    },
    {
          "id": 57,
          "origNo": "练习1#16",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS复合选择器",
          "stem": "在CSS选择器中，下列哪些属于复合选择器的范畴？",
          "options": [
                {
                      "id": "A",
                      "text": "子选择器（如ul>li）",
                      "explain": "子选择器（如`ul>li`）通过`>`组合符连接两个选择器以匹配直接子元素，属于复合选择器。"
                },
                {
                      "id": "B",
                      "text": "类选择器（.class-name）",
                      "explain": "类选择器（`.class-name`）属于单一的基础（简单）选择器，未组合多个选择器。"
                },
                {
                      "id": "C",
                      "text": "后代选择器（如div p）",
                      "explain": "后代选择器（如`div p`）通过空格组合符连接祖先与后代选择器，属于典型的复合选择器。"
                },
                {
                      "id": "D",
                      "text": "伪类选择器（:hover）",
                      "explain": "单独的伪类选择器（`:hover`）用于匹配元素特定状态，属于简单选择器而非复合选择器。"
                },
                {
                      "id": "E",
                      "text": "通配选择器（*）",
                      "explain": "通配选择器（`*`）用于匹配页面所有元素，属于基础简单选择器，不属于复合选择器。"
                }
          ],
          "answer": [
                "A",
                "C"
          ],
          "explanation": "CSS选择器分为基础选择器（元素、类`.class`、ID `#id`、通配符`*`）与复合选择器（组合选择器）：后者通过组合关系连接多个选择器，包括后代选择器（空格）、子选择器（`>`）、相邻兄弟选择器（`+`）、通用兄弟选择器（`~`）及交集/并集选择器。",
          "variantTip": "**同类考法举一反三**：熟记四大关系组合符——空格（所有后代）、`>`（仅直接子代）、`+`（紧邻的下一个兄弟）、`~`（后续所有同级兄弟），以及逗号`,`并集选择器。",
          "typoNote": "术语提示：国内教材统称的“复合选择器”对应W3C规范中由组合符连接的复杂选择器（Complex Selector）与交集选择器；单一的`:hover`、`.class`、`*`均属简单选择器。"
    },
    {
          "id": 58,
          "origNo": "练习1#17",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML语义化标签",
          "stem": "在HTML语义化开发中，下列哪些场景适合使用<aside>标签？",
          "options": [
                {
                      "id": "A",
                      "text": "文章的作者简介区块",
                      "explain": "文章旁侧或文末的作者简介与正文主体间接相关、独立于核心叙事流，非常适合用`<aside>`包裹。"
                },
                {
                      "id": "B",
                      "text": "博客的相关推荐文章区块",
                      "explain": "博客的相关推荐文章区块属于正文的衍生辅助阅读导航，是`<aside>`的标准应用场景。"
                },
                {
                      "id": "C",
                      "text": "页面的侧边栏广告区域",
                      "explain": "页面的侧边栏广告区域与核心主文档内容相对独立，符合HTML5规范对`<aside>`的语义定义。"
                },
                {
                      "id": "D",
                      "text": "页面的页脚版权信息",
                      "explain": "页面的页脚版权声明、备案信息等底部区域应使用`<footer>`标签，而非`<aside>`。"
                },
                {
                      "id": "E",
                      "text": "文章的正文内容",
                      "explain": "文章的正文内容属于页面核心主体，应使用`<main>`、`<article>`及`<p>`，不可放入`<aside>`。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C"
          ],
          "explanation": "HTML5 `<aside>`专门表示与页面主体内容仅存在间接关联、移除后不影响主干完整性的旁支附属区块，典型场景包括侧边栏、广告位、作者简介卡片与相关推荐列表；主体正文用`<main>`/`<article>`，页脚版权信息用`<footer>`。",
          "variantTip": "**同类考法举一反三**：横向对比布局语义标签——`<header>`头部导引、`<nav>`主导航、`<main>`唯一核心主体、`<article>`独立完整内容、`<aside>`旁支侧栏、`<footer>`页脚版权。"
    },
    {
          "id": 59,
          "origNo": "练习1#18",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML语义化规范",
          "stem": "在HTML+CSS开发中，下列哪些操作符合语义化HTML的规范要求？",
          "options": [
                {
                      "id": "A",
                      "text": "使用<nav>标签标记页面的导航部分",
                      "explain": "使用`<nav>`标签标记主导航链接区块，便于屏幕阅读器与搜索引擎准确识别页面导航结构。"
                },
                {
                      "id": "B",
                      "text": "使用<div>标签包裹所有页面内容以统一样式",
                      "explain": "滥用无语义的`<div>`包裹所有内容（“div汤”）违背语义化规范，全局样式应通过`body`或继承设置。"
                },
                {
                      "id": "C",
                      "text": "使用<header>标签定义页面的头部区域",
                      "explain": "使用`<header>`标签定义页面或章节的引导性头部区域，完全符合HTML5结构语义化要求。"
                },
                {
                      "id": "D",
                      "text": "使用<article>标签表示独立的内容区块",
                      "explain": "使用`<article>`标签包裹新闻、博客帖子等可独立分发与复用的完整内容单元，语义准确。"
                },
                {
                      "id": "E",
                      "text": "使用<span>标签代替<p>标签包裹段落文本",
                      "explain": "`<span>`是无语义行内容器，用其代替`<p>`包裹段落会丢失段落语义并损害无障碍访问与SEO。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D"
          ],
          "explanation": "语义化HTML要求根据内容的真实结构含义选用恰当标签（如`<header>`、`<nav>`、`<main>`、`<article>`、`<p>`），避免满篇滥用无语义的`<div>`与`<span>`模拟排版，从而提升代码可维护性、SEO检索权重与无障碍阅读体验。",
          "variantTip": "**同类考法举一反三**：常见反语义化错误包括——仅用`<div>`/`<span>`搭建全页、为调整字号大小滥用`<h1>`~`<h6>`、用`<table>`做常规布局，或用连续`<br>`代替`<p>`分段。"
    },
    {
          "id": 60,
          "origNo": "练习1#19",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS关键帧规则",
          "stem": "在CSS动画开发中，下列哪些属性属于@keyframes规则的核心组成部分？",
          "options": [
                {
                      "id": "A",
                      "text": "from",
                      "explain": "`from`是`@keyframes`规则内置的起始关键帧关键字，语义上完全等价于`0%`。"
                },
                {
                      "id": "B",
                      "text": "0%",
                      "explain": "`0%`是`@keyframes`规则中的起始时间百分比选择器，用于定义动画开始瞬间的样式状态。"
                },
                {
                      "id": "C",
                      "text": "to",
                      "explain": "`to`是`@keyframes`规则内置的结束关键帧关键字，语义上完全等价于`100%`。"
                },
                {
                      "id": "D",
                      "text": "linear",
                      "explain": "`linear`（匀速）是`animation-timing-function`的缓动取值，并非`@keyframes`节点。"
                },
                {
                      "id": "E",
                      "text": "50%",
                      "explain": "`50%`属于`@keyframes`规则中`0%`~`100%`之间的中间百分比节点，用于定义动画半程时的样式。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "E"
          ],
          "explanation": "`@keyframes`规则通过关键帧节点定义动画序列各时刻的CSS样式，合法节点包括关键字`from`（等价于`0%`）、`to`（等价于`100%`）以及`0%`~`100%`间的任意百分比（如`50%`）；而`linear`、`ease`、`infinite`属于元素绑定动画时的`animation`子属性取值。",
          "variantTip": "**同类考法举一反三**：区分“定义关键帧”与“配置播放参数”——`@keyframes`内写`from`/`to`或百分比阶段；时长`animation-duration`、速度曲线`linear`、循环`infinite`均写在目标元素选择器上。",
          "typoNote": "规范术语提示：在W3C CSS Animations规范中，`from`、`to`、`0%`、`50%`严格称为“关键帧选择器（Keyframe Selectors）”，题干口语化称作组成部分属性。"
    },
    {
          "id": 61,
          "origNo": "练习1#20",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS溢出内容处理",
          "stem": "在CSS布局中，下列哪些属性可用于控制元素的溢出内容处理？",
          "options": [
                {
                      "id": "A",
                      "text": "white-space: nowrap",
                      "explain": "`white-space: nowrap`用于强制文本不自动换行，属于空白与换行控制属性而非溢出内容处理属性。"
                },
                {
                      "id": "B",
                      "text": "text-overflow: ellipsis",
                      "explain": "`text-overflow: ellipsis`用于在行内文本超出块容器边界时，将溢出末尾提示性地渲染为省略号。"
                },
                {
                      "id": "C",
                      "text": "overflow: hidden",
                      "explain": "`overflow: hidden`直接控制盒子的溢出处理方式，将超出容器边界的内容裁剪隐藏且不显示滚动条。"
                },
                {
                      "id": "D",
                      "text": "float: left",
                      "explain": "`float: left`属于浮动布局属性，控制元素脱离常规流向左靠齐，与元素溢出内容处理无关。"
                },
                {
                      "id": "E",
                      "text": "overflow: scroll",
                      "explain": "`overflow: scroll`直接控制盒子的溢出处理方式，为容器提供滚动条以滚动查看超出边界的内容。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "CSS中专门控制溢出内容处理（Overflow Handling）的属性是盒级溢出属性`overflow`（及`overflow-x`/`overflow-y`，取值`visible`、`hidden`、`scroll`、`auto`）与行内文本溢出提示属性`text-overflow`（取值`clip`、`ellipsis`）；`white-space: nowrap`仅控制禁止换行，`float: left`控制浮动。",
          "variantTip": "**同类考法举一反三**：问溢出处理只选`overflow`与`text-overflow`；问单行省略号三件套则需`white-space: nowrap`、`overflow: hidden`、`text-overflow: ellipsis`。",
          "typoNote": "边界注意点：`white-space: nowrap`的作用是禁止换行以制造单行横向溢出条件，本身不裁剪或省略内容；仅在实现单行省略号实战效果时才需与`overflow: hidden`、`text-overflow: ellipsis`配合。"
    },
    {
          "id": 62,
          "origNo": "练习1#21",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML5表单验证",
          "stem": "在HTML表单验证开发中，下列哪些属于HTML5内置的表单验证属性？",
          "options": [
                {
                      "id": "A",
                      "text": "minlength",
                      "explain": "`minlength`是HTML5内置表单验证属性，限定输入文本的最少字符数（上限对应`maxlength`）。"
                },
                {
                      "id": "B",
                      "text": "max",
                      "explain": "`max`是HTML5内置表单验证属性，限定数值或日期时间输入控件允许的最大值（对应下限`min`）。"
                },
                {
                      "id": "C",
                      "text": "validate",
                      "explain": "HTML5规范中不存在`validate`属性；表单默认开启验证，禁用内置验证应使用`<form novalidate>`。"
                },
                {
                      "id": "D",
                      "text": "required",
                      "explain": "`required`是HTML5内置布尔验证属性，规定提交表单前该字段必须填写或勾选，否则阻止提交。"
                },
                {
                      "id": "E",
                      "text": "pattern",
                      "explain": "`pattern`是HTML5内置正则验证属性，要求输入值必须完全匹配所指定的正则表达式规则。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D",
                "E"
          ],
          "explanation": "HTML5原生内置表单约束验证属性包括：`required`（必填）、`minlength`/`maxlength`（字符长度限制）、`min`/`max`/`step`（数值日期上下限与步长）、`pattern`（正则校验），配合`type=\"email\"`/`type=\"url\"`即可无需JS实现前端基础校验；规范中无`validate`属性。",
          "variantTip": "**同类考法举一反三**：常结合CSS表单伪类联考——校验通过匹配`:valid`、未通过匹配`:invalid`、必填匹配`:required`；关闭表单默认校验用`<form novalidate>`或按钮`formnovalidate`。"
    },
    {
          "id": 63,
          "origNo": "练习1#22",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS文字垂直居中",
          "stem": "在HTML+CSS的页面样式开发中，下列哪些方法可用于实现文字的垂直居中效果？",
          "options": [
                {
                      "id": "A",
                      "text": "对行内元素设置line-height等于其父元素的height",
                      "explain": "使单行文本的`line-height`等于定高父容器的`height`，行盒撑满高度即可令单行文字自然垂直居中。"
                },
                {
                      "id": "B",
                      "text": "对块级元素设置vertical-align: middle",
                      "explain": "`vertical-align`仅对行内元素、`inline-block`和`table-cell`生效，对普通块级元素无效。"
                },
                {
                      "id": "C",
                      "text": "使用Grid布局，设置align-content: center",
                      "explain": "在Grid网格容器上设置`align-content: center`可将网格轨道整体在垂直交叉轴上居中对齐。"
                },
                {
                      "id": "D",
                      "text": "使用Flexbox布局，设置align-items: center",
                      "explain": "在默认水平主轴的Flex弹性容器上设置`align-items: center`，可令子项或文本沿垂直交叉轴居中。"
                },
                {
                      "id": "E",
                      "text": "通过绝对定位设置top:50%和margin-top:负的元素高度一半",
                      "explain": "定高元素通过绝对定位`top: 50%`配合负的自身高度一半`margin-top`，可实现精确垂直居中。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D",
                "E"
          ],
          "explanation": "文字或元素垂直居中的有效方法包括：①单行文本设`line-height`等于容器`height`；②Flex布局设`align-items: center`或Grid布局设`align-content: center`/`align-items: center`；③绝对定位`top: 50%`配负`margin-top`（或`transform: translateY(-50%)`）。直接给普通块级元素设`vertical-align: middle`完全无效。",
          "variantTip": "**同类考法举一反三**：提防两大垂直居中失效陷阱——①对`display: block`元素直接设`vertical-align: middle`无效；②多行折行文本不能用`line-height`等于容器高（行距会暴增溢出），应改用Flex或Grid。"
    },
    {
          "id": 64,
          "origNo": "练习1#23",
          "type": "multiple",
          "score": 1.0,
          "category": "Sass预处理器特性",
          "stem": "在CSS预处理器（如Sass）应用中，下列哪些特性可提升HTML+CSS项目的开发效率？",
          "options": [
                {
                      "id": "A",
                      "text": "使用变量存储重复的颜色值",
                      "explain": "使用`$变量名`统一存储重复的颜色、字号与间距值，一处修改全局生效，显著提升维护效率。"
                },
                {
                      "id": "B",
                      "text": "直接编写原生CSS代码无需编译",
                      "explain": "浏览器无法直接解析`.sass`/`.scss`文件，Sass代码必须经编译器转换为原生CSS后才能运行。"
                },
                {
                      "id": "C",
                      "text": "通过嵌套语法简化选择器的层级编写",
                      "explain": "嵌套语法允许按HTML层级嵌套书写选择器并用`&`引用父选择器，大幅简化复杂层级选择器编写。"
                },
                {
                      "id": "D",
                      "text": "使用继承（@extend）复用样式规则",
                      "explain": "通过`@extend`继承指令可让多个选择器复用同一套公共样式块，有效减少重复CSS规则。"
                },
                {
                      "id": "E",
                      "text": "使用函数处理动态样式计算",
                      "explain": "支持内置色彩/数学函数及`@function`自定义函数，可在编译阶段自动完成动态样式计算。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D",
                "E"
          ],
          "explanation": "Sass等CSS预处理器通过变量（`$var`）、层级嵌套、混合宏（`@mixin`）、继承（`@extend`）、函数运算（`@function`）与模块化拆分显著提升样式开发效率；但浏览器仅识别标准原生CSS，一切预处理器源码都必须先编译为`.css`文件才能被页面加载生效。",
          "variantTip": "**同类考法举一反三**：对比“Sass变量`$color`”与“原生CSS变量`--color`”——Sass变量在编译期静态替换，无法用JS运行时直接改；原生CSS变量无需编译且支持JS动态换肤。"
    },
    {
          "id": 65,
          "origNo": "练习1#24",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS盒模型属性",
          "stem": "在CSS样式设计中，下列哪些属性可用于控制元素的盒模型相关特性？",
          "options": [
                {
                      "id": "A",
                      "text": "width",
                      "explain": "`width`用于定义盒模型内容区（或`border-box`下边框盒）的水平宽度，属于盒模型核心尺寸属性。"
                },
                {
                      "id": "B",
                      "text": "margin",
                      "explain": "`margin`用于控制盒模型边框外部与相邻元素之间的外边距空间，属于盒模型四大组成属性。"
                },
                {
                      "id": "C",
                      "text": "padding",
                      "explain": "`padding`用于控制盒模型内容区与边框之间的内边距留白，属于盒模型四大组成属性。"
                },
                {
                      "id": "D",
                      "text": "font-size",
                      "explain": "`font-size`属于字体排版属性，仅控制文字字号大小，不属于定义盒子几何边界的盒模型属性。"
                },
                {
                      "id": "E",
                      "text": "border",
                      "explain": "`border`用于控制围绕在内边距外的边框线宽、线型与颜色，属于盒模型四大组成属性。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "E"
          ],
          "explanation": "CSS盒模型由内向外包含内容区（由`width`、`height`控制）、内边距（`padding`）、边框（`border`）和外边距（`margin`）四大几何部分，并由`box-sizing`控制宽高计算口径；而`font-size`、`color`等属于字体与文本样式属性。",
          "variantTip": "**同类考法举一反三**：注意盒模型拓展陷阱——`outline`（外轮廓）和`box-shadow`（盒阴影）虽绘制在边框外，但**不占据布局空间**，不影响盒模型的几何宽高计算。"
    },
    {
          "id": 66,
          "origNo": "练习1#25",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML5表单新控件",
          "stem": "在HTML表单开发中，下列哪些input类型属于HTML5新增的语义化表单控件？",
          "options": [
                {
                      "id": "A",
                      "text": "email",
                      "explain": "`type=\"email\"`是HTML5新增语义化控件，自带邮箱格式校验并在移动端唤起邮箱专用键盘。"
                },
                {
                      "id": "B",
                      "text": "password",
                      "explain": "`type=\"password\"`（密码掩码框）早在HTML 2.0/HTML4传统规范中就已存在，并非HTML5新增。"
                },
                {
                      "id": "C",
                      "text": "text",
                      "explain": "`type=\"text\"`（单行纯文本框，也是缺省默认类型）属于最早的HTML传统基础控件，非HTML5新增。"
                },
                {
                      "id": "D",
                      "text": "number",
                      "explain": "`type=\"number\"`是HTML5新增数值输入控件，自带微调箭头并支持`min`、`max`、`step`范围约束。"
                },
                {
                      "id": "E",
                      "text": "date",
                      "explain": "`type=\"date\"`是HTML5新增日期选择控件，支持现代浏览器直接弹出原生年月日日历面板。"
                }
          ],
          "answer": [
                "A",
                "D",
                "E"
          ],
          "explanation": "HTML5为`<input>`新增了丰富的语义化类型，包括`email`、`url`、`tel`、`number`、`range`、`search`、`color`及日期时间系列（`date`、`time`、`month`、`week`、`datetime-local`）；而`text`、`password`、`radio`、`checkbox`、`submit`、`reset`、`file`、`hidden`均属HTML4原有的传统类型。",
          "variantTip": "**同类考法举一反三**：速记新旧分界线——带格式校验（`email`/`url`）、数值滑块（`number`/`range`）、日历（`date`/`time`）、取色器（`color`）全为HTML5新增；基础文本密码单复选按钮全为HTML4旧有。"
    },
    {
          "id": 67,
          "origNo": "练习1#26",
          "type": "multiple",
          "score": 1.0,
          "category": "响应式布局技术",
          "stem": "在HTML+CSS的应用实践中，下列哪些属于实现页面响应式布局的常用技术手段？",
          "options": [
                {
                      "id": "A",
                      "text": "为元素设置固定宽度的像素值以适配所有设备",
                      "explain": "固定像素（`px`）宽度无法随屏幕尺寸伸缩，在小屏设备上会产生横向滚动条，属于定宽静态布局。"
                },
                {
                      "id": "B",
                      "text": "使用媒体查询（Media Queries）设置不同屏幕尺寸的样式规则",
                      "explain": "媒体查询（`@media`）可根据不同屏幕宽度断点切换样式规则，是响应式布局最核心的技术手段。"
                },
                {
                      "id": "C",
                      "text": "使用网格布局（Grid）构建二维页面结构",
                      "explain": "CSS Grid支持`fr`弹性单位、`minmax()`与自动折列，适合构建自适应多屏幕的二维响应式页面结构。"
                },
                {
                      "id": "D",
                      "text": "给所有元素添加绝对定位（absolute）固定位置",
                      "explain": "给所有元素加`position: absolute`会脱离文档流并写死位置，在不同屏幕下极易造成重叠或裁切。"
                },
                {
                      "id": "E",
                      "text": "采用弹性盒模型（Flexbox）布局元素排列",
                      "explain": "Flexbox弹性盒支持比例伸缩与`flex-wrap: wrap`自动换行，是实现一维响应式元素排列的常用方案。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "实现页面响应式布局的核心技术包括：视口配置（`viewport`）、媒体查询（`@media`）、Flexbox弹性盒布局、CSS Grid二维网格布局、流式百分比/视口相对单位（`%`、`vw`、`rem`）以及响应式图片。固定`px`总宽与全页面绝对定位均无法自适应多端屏幕。",
          "variantTip": "**同类考法举一反三**：响应式布局常与CSS相对单位联考——推荐使用`%`、`vw`/`vh`、`rem`、`em`、`fr`配合`min-width`/`max-width`断点；把主容器写死固定`px`宽度是典型错误项。"
    },
    {
          "id": 68,
          "origNo": "练习1#27",
          "type": "multiple",
          "score": 1.0,
          "category": "移动端视口适配",
          "stem": "在HTML+CSS的移动端开发中，下列哪些meta标签配置是适配移动端的必要设置？",
          "options": [
                {
                      "id": "A",
                      "text": "viewport: initial-scale=1.0",
                      "explain": "`initial-scale=1.0`将页面首次加载缩放比锁定为`1:1`，是移动端视口适配的核心必要参数之一。"
                },
                {
                      "id": "B",
                      "text": "viewport: user-scalable=no",
                      "explain": "`user-scalable=no`强制禁止用户双指缩放，并非移动端适配必要设置，且违背WCAG无障碍规范。"
                },
                {
                      "id": "C",
                      "text": "charset=utf-8",
                      "explain": "`charset=utf-8`用于声明文档字符编码防乱码，属所有网页通用基础配置，并非移动端视口适配设置。"
                },
                {
                      "id": "D",
                      "text": "viewport: maximum-scale=1.0",
                      "explain": "`maximum-scale=1.0`限制最大缩放倍数为1倍，会剥夺弱视用户放大阅读权限，非移动端适配必要设置。"
                },
                {
                      "id": "E",
                      "text": "viewport: width=device-width",
                      "explain": "`width=device-width`将布局视口宽度设为设备理想视口宽度，是防止手机端默认按`980px`缩小渲染的必要配置。"
                }
          ],
          "answer": [
                "A",
                "E"
          ],
          "explanation": "移动端浏览器默认按约`980px`的虚拟视口缩小渲染未适配网页，因此适配移动端的标准必要配置是`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`；而禁止缩放（`user-scalable=no`、`maximum-scale=1.0`）损害无障碍体验并非必要，`charset=utf-8`则是通用字符集声明。",
          "variantTip": "**同类考法举一反三**：牢记标准视口两要素只有`width=device-width`与`initial-scale=1.0`；凡带有禁止缩放`user-scalable=no`的选项在现代W3C与Lighthouse审计中均属反模式而非必要项。"
    },
    {
          "id": 69,
          "origNo": "练习2#14",
          "type": "multiple",
          "score": 1.0,
          "category": "JS事件冒泡机制",
          "stem": "在Web开发中，下列属于JavaScript事件冒泡相关特性的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "所有浏览器均默认开启事件冒泡特性",
                      "explain": "历史上Netscape 4仅支持事件捕获，且标准DOM中`focus`、`blur`、`mouseenter`等事件默认并不冒泡。"
                },
                {
                      "id": "B",
                      "text": "事件从触发元素向上传播至父元素、祖先元素",
                      "explain": "事件冒泡阶段正是从最内层触发元素（`event.target`）逐级向上传播至父元素、祖先直至文档根节点。"
                },
                {
                      "id": "C",
                      "text": "可通过stopPropagation()方法阻止事件冒泡",
                      "explain": "在事件监听器中调用`event.stopPropagation()`方法可立即阻止事件继续向父级与祖先节点冒泡。"
                },
                {
                      "id": "D",
                      "text": "事件委托利用了事件冒泡的特性实现",
                      "explain": "事件委托正是利用事件冒泡原理，在父容器统一绑定监听并通过`event.target`高效处理子元素事件。"
                },
                {
                      "id": "E",
                      "text": "事件捕获阶段的传播方向与冒泡阶段一致",
                      "explain": "事件捕获阶段从外层根节点向内传播至目标元素，与事件冒泡由内向外的传播方向完全相反。"
                }
          ],
          "answer": [
                "B",
                "C",
                "D"
          ],
          "explanation": "W3C标准DOM事件流包含捕获阶段（由外向内）、目标阶段和冒泡阶段（由内向外向上传播至父级与祖先）。利用事件冒泡可实现“事件委托”以减少监听器数量并支持动态子元素；调用`event.stopPropagation()`可阻断冒泡。注意并非所有事件都冒泡（如`focus`/`blur`/`mouseenter`不冒泡）。",
          "variantTip": "**同类考法举一反三**：严防混淆两个高频事件方法——`event.stopPropagation()`用于**阻止事件捕获/冒泡传播**；`event.preventDefault()`用于**阻止浏览器默认行为**（如链接跳转、表单提交），不会阻止冒泡！"
    },
    {
          "id": 70,
          "origNo": "练习2#15",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML性能优化属性",
          "stem": "下列HTML属性中，用于优化Web页面性能的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "link标签的as='script'",
                      "explain": "配合`<link rel=\"preload\">`声明预加载脚本资源类型与优先级，有效优化关键脚本加载性能。"
                },
                {
                      "id": "B",
                      "text": "script标签的defer属性",
                      "explain": "`\u003cscript defer>`令外部脚本异步并行下载且不阻塞HTML解析，待DOM解析完成后按序执行以加速首屏。"
                },
                {
                      "id": "C",
                      "text": "img标签的loading='lazy'",
                      "explain": "`<img loading='lazy'>`开启原生图片懒加载，仅当图片临近视口时才请求下载，显著减少首屏带宽开销。"
                },
                {
                      "id": "D",
                      "text": "a标签的target='_blank'",
                      "explain": "`<a>`标签的`target='_blank'`仅控制在新标签页打开超链接，属于导航交互属性而非性能优化属性。"
                },
                {
                      "id": "E",
                      "text": "link标签的rel='stylesheet'",
                      "explain": "`<link rel='stylesheet'>`是引入外部样式表的常规基础声明（默认阻塞渲染），并非专门的性能优化属性。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C"
          ],
          "explanation": "HTML常用原生性能优化属性包括：脚本非阻塞加载（`\u003cscript defer>`、`\u003cscript async>`）、图片与框架原生懒加载（`loading=\"lazy\"`），以及资源预加载提示（`<link rel=\"preload\" as=\"script\">`、`prefetch`、`preconnect`）；而`target=\"_blank\"`和常规`rel=\"stylesheet\"`不属于性能优化属性。",
          "variantTip": "**同类考法举一反三**：必考`\u003cscript>`中`defer`与`async`的区别——两者下载均不阻塞HTML解析；但`defer`在HTML解析完后**按顺序**执行，而`async`下载完**立即中断解析执行**且顺序不确定。"
    },
    {
          "id": 71,
          "origNo": "练习2#16",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS元素定位机制",
          "stem": "下列CSS属性中，用于控制元素定位方式的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "display",
                      "explain": "`display`用于设置元素生成的显示框类型与格式化上下文（如`block`、`flex`），并非控制定位方式。"
                },
                {
                      "id": "B",
                      "text": "top",
                      "explain": "`top`属于定位边偏移属性，仅在非`static`定位下控制上侧偏移距离，本身不能决定元素的定位方式。"
                },
                {
                      "id": "C",
                      "text": "position",
                      "explain": "`position`直接控制元素的定位方式（如`static`、`relative`、`absolute`、`fixed`）。"
                },
                {
                      "id": "D",
                      "text": "float",
                      "explain": "W3C规范将普通流、浮动（`float`）与绝对定位体系并列为三大定位机制，`float`控制元素向左右浮动定位。"
                },
                {
                      "id": "E",
                      "text": "margin",
                      "explain": "`margin`属于盒模型外边距属性，用于调整相邻元素间的空白距离，不属于控制定位方式的属性。"
                }
          ],
          "answer": [
                "C",
                "D"
          ],
          "explanation": "根据W3C CSS 2.1第9.3节（Positioning schemes，定位机制），CSS有三种基本定位机制：常规流、浮动定位（由`float`控制）和定位布局（由`position`控制，含`static`、`relative`、`absolute`、`fixed`、`sticky`）。`top`/`left`等仅是配合定位调整坐标的边偏移属性，`display`控制框显示类型，`margin`控制外边距。",
          "variantTip": "**同类考法举一反三**：区分“定位方式”与“边偏移”——决定以何种机制定位看`position`（及三大定位机制中的`float`）；决定定位后偏移多远看`top`/`right`/`bottom`/`left`（`static`下无效）。",
          "typoNote": "易混边界提示：`top`属于边偏移属性（Box Offset），必须依附非`static`的`position`才生效，自身不能指定定位方式；而W3C规范明确将`float`与`position`共同列为定位机制控制属性。"
    },
    {
          "id": 72,
          "origNo": "练习2#17",
          "type": "multiple",
          "score": 1.0,
          "category": "标准DOM操作方法",
          "stem": "下列JavaScript操作DOM元素的方法中，属于标准DOM API的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "document.querySelector()",
                      "explain": "`document.querySelector()`是W3C标准DOM元素查询方法，按CSS选择器返回匹配的第一个元素节点。"
                },
                {
                      "id": "B",
                      "text": "document.all()",
                      "explain": "`document.all()`是早期IE4引入的非标准私有遗留接口，现已被废弃，不属于标准DOM API。"
                },
                {
                      "id": "C",
                      "text": "document.getElementById()",
                      "explain": "W3C DOM Core核心标准方法，按元素唯一`id`高效获取对应的DOM元素节点对象。"
                },
                {
                      "id": "D",
                      "text": "element.innerHTML",
                      "explain": "`element.innerHTML`在语法上是元素的属性（Property）而非函数方法（Method），不满足“方法”限定。"
                },
                {
                      "id": "E",
                      "text": "document.write()",
                      "explain": "`document.write()`是向HTML文档解析流直接写入字符串的旧式文档流方法，并非操作DOM元素节点的方法。"
                }
          ],
          "answer": [
                "A",
                "C"
          ],
          "explanation": "满足“操作DOM元素的标准DOM API方法”需兼具两点：①属于W3C/WHATWG标准DOM元素操作接口（排除早期IE非标准的`document.all()`，以及操作文档字符流而非DOM节点的`document.write()`）；②语法上属于函数方法（如`getElementById()`、`querySelector()`），而非属性（如`element.innerHTML`）。",
          "variantTip": "**同类考法举一反三**：看清问“方法”还是“属性”——标准方法有`getElementById()`、`querySelector()`、`createElement()`；标准属性有`innerHTML`、`textContent`。",
          "typoNote": "教材与规范边界：`element.innerHTML`早期源于IE扩展，现已被HTML5纳入标准DOM属性；本题因明确限定“操作DOM元素的方法”，故按属性与方法的严格语法界限将其排除。"
    },
    {
          "id": 73,
          "origNo": "练习2#18",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS盒模型组成",
          "stem": "下列关于CSS盒模型的组成部分，正确的说法有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "边框（border）是盒模型的可见边界，默认可见",
                      "explain": "边框（`border`）的`border-style`默认值为`none`，初始默认并不显示，需显式设置样式后才可见。"
                },
                {
                      "id": "B",
                      "text": "内边距（padding）是内容区与边框之间的空白区域",
                      "explain": "内边距（`padding`）位于内容区与边框之间，用于形成内部留白缓冲空间并会透出元素的背景。"
                },
                {
                      "id": "C",
                      "text": "内容区（content）是盒模型的核心，用于显示元素内容",
                      "explain": "内容区（`content`）是盒模型的最核心区域，直接用于承载和渲染文本、图像及子元素内容。"
                },
                {
                      "id": "D",
                      "text": "盒模型的总宽度仅由内容区宽度和内边距宽度决定",
                      "explain": "标准盒模型的可见总宽度由内容区宽度、左右`padding`和左右`border`共同决定（外部占位还含`margin`）。"
                },
                {
                      "id": "E",
                      "text": "外边距（margin）用于控制相邻盒之间的距离，可设为负值",
                      "explain": "外边距（`margin`）用于控制相邻盒子间的外部间距，且CSS规范允许设为负值以实现反向偏移或重叠。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "CSS盒模型由内向外依次为：内容区（`content`）、内边距（`padding`，不可为负且渲染背景）、边框（`border`，默认`border-style: none`不可见）和外边距（`margin`，完全透明且允许设为负值）。标准`content-box`下可见盒总宽等于`width`加左右`padding`再加左右`border`。",
          "variantTip": "**同类考法举一反三**：熟记`padding`与`margin`两大差异——①`margin`可设负值，而`padding`严禁为负；②元素背景默认覆盖`content`+`padding`+`border`，而`margin`区域永远透明。"
    },
    {
          "id": 74,
          "origNo": "练习2#19",
          "type": "multiple",
          "score": 1.0,
          "category": "Sass预处理器",
          "stem": "下列CSS预处理器相关特性中，属于Sass/SCSS核心功能的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "@import指令",
                      "explain": "`@import`指令（及新版`@use`）用于拆分并导入模块化样式文件，属于Sass/SCSS核心功能之一。"
                },
                {
                      "id": "B",
                      "text": "CSS原生的calc()函数",
                      "explain": "`calc()`是W3C原生CSS3内置的运行时动态长度计算函数，并非Sass预处理器专有核心功能。"
                },
                {
                      "id": "C",
                      "text": "嵌套规则",
                      "explain": "嵌套规则允许按HTML结构在父选择器内嵌套子选择器及`&`伪类，是Sass/SCSS的核心语法特性。"
                },
                {
                      "id": "D",
                      "text": "HTML语义化标签支持",
                      "explain": "HTML语义化标签（如`<header>`、`<nav>`）属于HTML5标记语言规范，与CSS预处理器Sass无关。"
                },
                {
                      "id": "E",
                      "text": "变量（$变量名）",
                      "explain": "以`$`开头的变量（如`$theme-color`）用于集中抽离与复用样式值，是Sass/SCSS最基础的核心功能。"
                }
          ],
          "answer": [
                "A",
                "C",
                "E"
          ],
          "explanation": "Sass/SCSS的核心功能包括`$`变量定义、选择器与属性嵌套、模块化文件导入（`@import`/`@use`）、混合器（`@mixin`/`@include`）、继承（`@extend`）及函数运算。原生CSS的`calc()`函数由浏览器运行时直接解析，HTML语义化标签属于HTML5范畴。",
          "variantTip": "**同类考法举一反三**：区分三类变量语法前缀——**Sass/SCSS**用`$`（`$color`），**Less**用`@`（`@color`），**原生CSS变量**用双连字符`--`声明并配合`var(--color)`调用。"
    },
    {
          "id": 75,
          "origNo": "练习2#20",
          "type": "multiple",
          "score": 1.0,
          "category": "JS异步编程方式",
          "stem": "在Web程序设计中，下列属于JavaScript异步编程实现方式的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "Promise对象",
                      "explain": "`Promise`是ES6标准异步编程对象，通过状态机与`.then()`/`.catch()`链式调用管理异步流程。"
                },
                {
                      "id": "B",
                      "text": "HTML的meta标签",
                      "explain": "HTML的`<meta>`标签仅用于声明页面字符集、视口等静态文档元数据，与JS异步编程无关。"
                },
                {
                      "id": "C",
                      "text": "setTimeout函数",
                      "explain": "`setTimeout`是经典定时器异步函数，将回调交由宿主环境延时推入任务队列异步执行，不阻塞主线程。"
                },
                {
                      "id": "D",
                      "text": "CSS的transition属性",
                      "explain": "CSS的`transition`属性用于实现样式值平滑过渡动效，属于CSS表现层渲染而非JS异步编程。"
                },
                {
                      "id": "E",
                      "text": "async/await语法",
                      "explain": "`async/await`是ES2017基于`Promise`的异步语法糖，能以同步线性的清晰结构编写异步代码。"
                }
          ],
          "answer": [
                "A",
                "C",
                "E"
          ],
          "explanation": "JavaScript单线程依靠事件循环（Event Loop）实现异步非阻塞编程，核心实现方式涵盖：回调函数与定时器（`setTimeout`/`setInterval`）、ES6 `Promise`对象、Generator生成器以及ES2017 `async/await`语法糖；HTML `<meta>`与CSS `transition`不属于JS编程机制。",
          "variantTip": "**同类考法举一反三**：进阶常考事件循环队列优先级——`Promise.then`与`await`后续代码属于**微任务**（本轮同步代码结束后立即清空），`setTimeout`回调属于**宏任务**（排在微任务之后执行）。"
    },
    {
          "id": 76,
          "origNo": "练习2#21",
          "type": "multiple",
          "score": 1.0,
          "category": "Canvas位图绘图",
          "stem": "下列关于HTML5 Canvas绘图的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "Canvas绘图的上下文对象（CanvasRenderingContext2D）是绘图操作的核心接口",
                      "explain": "`getContext('2d')`返回的`CanvasRenderingContext2D`对象是执行2D绘图的核心接口。"
                },
                {
                      "id": "B",
                      "text": "Canvas绘制的图形可通过CSS直接修改其矢量属性",
                      "explain": "Canvas绘制结果即时光栅化为像素，无独立图形DOM节点，无法用CSS修改矢量属性（SVG才支持）。"
                },
                {
                      "id": "C",
                      "text": "Canvas是基于位图的绘图API，可通过JavaScript绘制图形",
                      "explain": "Canvas是基于像素位图的即时模式绘图API，必须借助JavaScript调用绘图接口才能生成图像。"
                },
                {
                      "id": "D",
                      "text": "Canvas的绘图结果可直接被搜索引擎索引",
                      "explain": "Canvas画布渲染为纯位图像素且无内部文本DOM结构，无法直接被搜索引擎抓取索引（需提供降级文本）。"
                },
                {
                      "id": "E",
                      "text": "Canvas支持绘制路径、渐变、图像等多种图形元素",
                      "explain": "Canvas 2D API原生支持绘制几何路径、贝塞尔曲线、文本、线性/径向渐变以及位图图像合成。"
                }
          ],
          "answer": [
                "A",
                "C",
                "E"
          ],
          "explanation": "HTML5 `<canvas>`是基于**位图（像素）**的即时绘图画布，依赖JavaScript获取`CanvasRenderingContext2D`上下文对象绘制路径、渐变、文本与图像；绘制后不保留独立图形DOM节点，故不能用CSS修改画布内单个图形，也无法被搜索引擎直接索引。",
          "variantTip": "**同类考法举一反三**：高频对比**Canvas与SVG**——Canvas是**位图**、靠JS逐帧绘制、无内部DOM、放大失真、适合高频游戏动画；SVG是**XML矢量图**、每个图形皆为DOM节点（可用CSS改样式）、无限放大不失真。"
    },
    {
          "id": 77,
          "origNo": "练习2#22",
          "type": "multiple",
          "score": 1.0,
          "category": "前端三层协同开发",
          "stem": "以下关于HTML、CSS与JavaScript结合开发Web页面的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "CSS的animation属性无法与JavaScript的requestAnimationFrame结合使用",
                      "explain": "CSS的`animation`动画与JS的`requestAnimationFrame`逐帧动画完全可以在同一页面中协同互补使用。"
                },
                {
                      "id": "B",
                      "text": "HTML的id属性可被JavaScript作为唯一标识获取对应元素",
                      "explain": "HTML规范要求`id`在页内唯一，JS可通过`document.getElementById()`将其作为唯一标识精准获取元素。"
                },
                {
                      "id": "C",
                      "text": "JavaScript可通过DOM操作动态修改HTML元素内容",
                      "explain": "JavaScript负责页面行为交互层，可通过DOM API动态增删节点及修改HTML元素文本或结构内容。"
                },
                {
                      "id": "D",
                      "text": "所有低版本浏览器均完全支持ES6语法编写的JavaScript代码",
                      "explain": "低版本浏览器（如IE11及更早）并不完全支持ES6语法，实际工程需经Babel转译降级才能兼容运行。"
                },
                {
                      "id": "E",
                      "text": "CSS的flex布局可用于控制HTML元素的排列方式",
                      "explain": "CSS的`flex`弹性盒布局专门用于灵活控制HTML容器内子元素的排列方向、换行与对齐分布。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "Web页面由HTML（结构层，通过唯一`id`与语义标签组织骨架）、CSS（表现层，通过Flex/Grid与动画控制排列和视觉）与JavaScript（行为层，通过DOM操作动态更新内容与交互）协同构建；针对旧版浏览器需借助Babel等工具处理ES6+兼容性。",
          "variantTip": "**同类考法举一反三**：多选题中遇到“所有低版本浏览器均完全支持……”“……完全无法与……结合使用”等极端绝对化论断时优先排查兼容性与协同反例，往往属于典型干扰项。"
    },
    {
          "id": 78,
          "origNo": "练习2#23",
          "type": "multiple",
          "score": 1.0,
          "category": "JS原型与原型链",
          "stem": "下列关于JavaScript原型继承的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "子对象可通过原型链访问父对象的属性和方法",
                      "explain": "读取对象属性时若自身不存在，JS引擎会沿内部原型链逐级向上查找并访问父原型对象的属性和方法。"
                },
                {
                      "id": "B",
                      "text": "原型继承是JavaScript唯一的继承方式",
                      "explain": "并非唯一继承方式，JS还可采用借用构造函数（`call`/`apply`）、组合继承及`class extends`。"
                },
                {
                      "id": "C",
                      "text": "构造函数的prototype属性是其实例的原型对象",
                      "explain": "通过`new`调用构造函数创建实例时，实例的内部原型会自动指向该构造函数的`prototype`属性对象。"
                },
                {
                      "id": "D",
                      "text": "每个JavaScript对象都有一个原型对象（prototype）",
                      "explain": "`Object.prototype`等对象原型为`null`，且普通对象无显式`prototype`属性。"
                },
                {
                      "id": "E",
                      "text": "修改原型对象的属性不会影响已创建的实例",
                      "explain": "原型属性由所有实例沿原型链动态共享查找，修改原型对象的属性会立即反映在已创建的实例上。"
                }
          ],
          "answer": [
                "A",
                "C"
          ],
          "explanation": "JavaScript原型继承的核心机制：构造函数拥有`prototype`属性，其`new`出的实例内部`[[Prototype]]`（可通过`Object.getPrototypeOf()`读取）指向该`prototype`对象；实例通过原型链动态共享访问父原型的属性与方法，直至顶端`Object.prototype`的原型`null`为止。",
          "variantTip": "**同类考法举一反三**：严格区分`prototype`与`__proto__`——`prototype`是**构造函数独有**的显式属性；`[[Prototype]]`（`__proto__`）是**实例对象**指向其原型对象的内部引用；原型链终点为`null`。",
          "typoNote": "严谨规范提示：部分入门资料笼统称“每个对象都有原型”，但按ECMAScript规范，`Object.prototype`与`Object.create(null)`的内部原型均为`null`，且普通对象没有`.prototype`属性。"
    },
    {
          "id": 79,
          "origNo": "练习2#24",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS选择器规范",
          "stem": "下列关于CSS选择器的说法，符合Web程序设计规范的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "ID选择器以#开头，同一HTML页面中仅能使用一次",
                      "explain": "ID选择器以`#`开头匹配元素`id`，且HTML规范要求同一文档内相同的`id`属性值必须全局唯一。"
                },
                {
                      "id": "B",
                      "text": "通配符选择器*的优先级高于元素选择器",
                      "explain": "通配符选择器`*`的权重为`(0,0,0)`，严格低于元素选择器的权重`(0,0,1)`。"
                },
                {
                      "id": "C",
                      "text": "属性选择器可通过HTML元素的自定义属性匹配元素",
                      "explain": "属性选择器（如`[data-id=\"1\"]`）不仅支持标准属性，也可直接精准匹配HTML元素的`data-*`自定义属性。"
                },
                {
                      "id": "D",
                      "text": "类选择器以.开头，可在同一HTML页面中多次使用",
                      "explain": "类选择器以`.`开头匹配`class`属性，可在同一HTML页面中被多个不同元素重复复用。"
                },
                {
                      "id": "E",
                      "text": "伪类选择器如:hover可用于匹配元素的特定状态，属于JavaScript语法范畴",
                      "explain": "`:hover`等伪类选择器属于纯正的W3C CSS选择器语法范畴，用于匹配元素特定状态，并非JavaScript语法。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D"
          ],
          "explanation": "CSS选择器规范要点：ID选择器（`#id`）权重`(1,0,0)`且同一页面`id`唯一；类选择器（`.class`）权重`(0,1,0)`可多处复用；属性选择器（`[attr]`，支持匹配自定义属性）与伪类选择器（`:hover`）同属CSS语法且权重均为`(0,1,0)`；元素选择器`(0,0,1)`高于通配符`*` `(0,0,0)`。",
          "variantTip": "**同类考法举一反三**：熟记选择器权重阶梯——`!important` > 内联`style` > `#id` > `.class` / `[attr]` / `:hover` > `div` / `::before` > 通配符`*` `(0,0,0)`。"
    },
    {
          "id": 80,
          "origNo": "练习2#25",
          "type": "multiple",
          "score": 1.0,
          "category": "JS闭包原理与应用",
          "stem": "下列关于JavaScript闭包的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "闭包的生命周期与定义它的函数一致，不会被垃圾回收",
                      "explain": "闭包生命周期可长于外层函数；但当闭包自身不再被任何活动变量引用时，仍会被垃圾回收器正常回收。"
                },
                {
                      "id": "B",
                      "text": "闭包可用于实现变量的私有化，避免全局变量污染",
                      "explain": "闭包可将变量隐藏在外部函数局部作用域内并仅暴露受控方法，从而实现变量私有化、避免全局变量污染。"
                },
                {
                      "id": "C",
                      "text": "闭包是指函数能够访问其外部函数作用域的变量",
                      "explain": "闭包的核心特征是内部函数捆绑了定义时的词法作用域，能够跨作用域访问外部函数作用域中的变量。"
                },
                {
                      "id": "D",
                      "text": "闭包会导致内存泄漏，因此应避免使用闭包",
                      "explain": "闭包是模块化、防抖节流的核心语言特性，合理释放无用引用即可避免内存泄漏，绝不应避免使用闭包。"
                },
                {
                      "id": "E",
                      "text": "所有JavaScript函数都天然具备闭包特性",
                      "explain": "使用`new Function()`动态构造的函数仅绑定全局环境而不捕获局部词法作用域，不创建当前上下文闭包。"
                }
          ],
          "answer": [
                "B",
                "C"
          ],
          "explanation": "闭包（Closure）是函数与其捆绑的周边词法环境的组合，使内部函数即使在外部函数执行结束后仍能访问外部函数作用域的变量，常用于数据私有化、模块化与柯里化。闭包本身不等于内存泄漏，解除对闭包函数的引用后，垃圾回收器（GC）会正常回收其占用的内存。",
          "variantTip": "**同类考法举一反三**：闭包内存考点两句话——①闭包**会被GC回收**（无活动引用指向该闭包函数时即回收）；②闭包**不一定内存泄漏**（仅长期意外持有无用大对象或DOM引用不释放才泄漏）。",
          "typoNote": "规范细节提示：ECMAScript规范与MDN明确指出`new Function()`创建的函数不会为其创建上下文形成闭包（只指向全局作用域）；且工程与教材定义中闭包特指内部函数引用外部函数局部变量。"
    },
    {
          "id": 81,
          "origNo": "练习2#26",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML5语义标签",
          "stem": "在HTML5规范中，下列新增的语义化标签有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "<header>",
                      "explain": "`<header>`是HTML5新增结构语义化标签，专门用于定义页面或独立章节的头部引导区域。"
                },
                {
                      "id": "B",
                      "text": "<article>",
                      "explain": "`<article>`是HTML5新增结构语义化标签，专门用于定义博客文章、新闻等完整独立的内容区块。"
                },
                {
                      "id": "C",
                      "text": "<div>",
                      "explain": "`<div>`是HTML4早已存在的通用无语义块级容器，仅用于样式布局分组，并非HTML5新增语义标签。"
                },
                {
                      "id": "D",
                      "text": "<footer>",
                      "explain": "`<footer>`是HTML5新增结构语义化标签，专门用于定义页面或章节区块的页脚版权与摘要区域。"
                },
                {
                      "id": "E",
                      "text": "<span>",
                      "explain": "`<span>`是HTML4早已存在的通用无语义行内容器，仅用于包裹行内局部文本，并非HTML5新增语义标签。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D"
          ],
          "explanation": "HTML5新增了一系列结构语义化标签以取代满篇无语义的`<div>`和`<span>`，核心包括`<header>`、`<nav>`、`<main>`、`<article>`、`<section>`、`<aside>`、`<footer>`、`<figure>`/`<figcaption>`、`<time>`、`<mark>`；而`<div>`与`<span>`属于HTML4传统无语义容器。",
          "variantTip": "**同类考法举一反三**：区分新旧标签——`<div>`/`<span>`无语义且旧有；`<p>`/`<h1>`/`<table>`有语义但属HTML4旧有；`<header>`/`<nav>`/`<article>`/`<footer>`才是HTML5新增。"
    },
    {
          "id": 82,
          "origNo": "练习3#16",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS自定义属性",
          "stem": "在CSS中，下列关于自定义属性（CSS变量）的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "自定义属性的值可以通过JavaScript动态修改",
                      "explain": "CSS变量存在于运行时样式树中，可通过JS的`style.setProperty()`动态修改实现实时换肤。"
                },
                {
                      "id": "B",
                      "text": "自定义属性以--开头命名，如--main-color",
                      "explain": "W3C规范要求CSS自定义属性名必须以双连字符`--`开头（如`--main-color`），且严格区分大小写。"
                },
                {
                      "id": "C",
                      "text": "自定义属性的值只能是颜色值，无法是长度或百分比",
                      "explain": "自定义属性不仅能存颜色，还可存储长度（`px`/`rem`）、百分比、字体族、阴影甚至纯数值供`calc()`计算。"
                },
                {
                      "id": "D",
                      "text": "自定义属性的作用域仅局限于当前选择器及其后代元素",
                      "explain": "自定义属性遵循DOM树层叠继承规则，其有效作用域仅限于定义它的选择器所匹配的元素及其后代元素。"
                },
                {
                      "id": "E",
                      "text": "自定义属性只能在:root伪类中定义，无法在其他选择器中定义",
                      "explain": "自定义属性并非只能在`:root`中定义，完全可以在`.card`、`.dark`等任意局部选择器中定义或覆写。"
                },
                {
                      "id": "F",
                      "text": "使用var()函数可以调用自定义属性，如color: var(--main-color)",
                      "explain": "通过`var()`函数即可读取自定义属性值，并支持传入第二个参数作为未定义时的回退默认值。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D",
                "F"
          ],
          "explanation": "CSS自定义属性（CSS变量）以`--`开头命名（区分大小写），可存储颜色、长度、百分比等任意合法CSS值片段，使用`var(--name, fallback)`调用；它遵循DOM继承机制，作用域为当前选择器匹配元素及其后代（写在`:root`上即为全局作用域），且支持通过JavaScript动态读写。",
          "variantTip": "**同类考法举一反三**：谨记CSS变量三大细节——①命名区分大小写；②`var(--x, 10px)`支持第二个回退默认值参数；③`var()`只能用在CSS**属性值**中，不能用于拼接选择器或属性名。"
    },
    {
          "id": 83,
          "origNo": "练习3#17",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS样式优先级",
          "stem": "在CSS中，下列关于样式优先级（权重）的规则，说法正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "!important声明的优先级高于所有常规样式",
                      "explain": "`!important`拥有最高覆盖权，优先级高于包括内联`style`在内的所有未加`!important`的常规样式。"
                },
                {
                      "id": "B",
                      "text": "后代选择器的优先级高于子元素选择器",
                      "explain": "后代空格与子代`>`组合符自身权重均为`0`，在所连选择器相同时（如`div p`与`div>p`）两者优先级完全相等。"
                },
                {
                      "id": "C",
                      "text": "通配符选择器（*）的优先级高于元素选择器",
                      "explain": "通配符选择器`*`的权重为`(0,0,0)`，低于元素选择器的`(0,0,1)`，任何具体元素规则都会覆盖通配符规则。"
                },
                {
                      "id": "D",
                      "text": "类选择器的优先级高于属性选择器",
                      "explain": "类选择器、属性选择器与伪类选择器的特异性权重同为`(0,1,0)`，三者优先级完全相等。"
                },
                {
                      "id": "E",
                      "text": "ID选择器的优先级高于类选择器",
                      "explain": "ID选择器的权重为`(1,0,0)`，严格高于权重为`(0,1,0)`的类选择器（再多类选择器叠加也无法跨级超越ID）。"
                },
                {
                      "id": "F",
                      "text": "内联样式（style属性）的优先级高于外部样式表",
                      "explain": "HTML元素`style`属性中的内联样式权重为`(1,0,0,0)`，在常规样式中高于外部与内部样式表。"
                }
          ],
          "answer": [
                "A",
                "E",
                "F"
          ],
          "explanation": "CSS优先级权重从高到低依次为：`!important`声明 > 内联样式（`style`属性，`1,0,0,0`） > ID选择器（`1,0,0`） > 类选择器 / 属性选择器 / 伪类选择器（三者同级，`0,1,0`） > 元素选择器 / 伪元素选择器（二者同级，`0,0,1`） > 通配符`*`与组合符`>`、`+`、`~`、空格（均为`0`）。",
          "variantTip": "**同类考法举一反三**：谨防“同级选择器争高低”陷阱——**类 = 属性 = 伪类**`(0,1,0)`，**元素 = 伪元素**`(0,0,1)`，**后代空格 = 子代`>` = 兄弟`+`/`~` = `*`**`(0)`；同权重按后声明覆盖先声明。"
    },
    {
          "id": 84,
          "origNo": "练习3#18",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS文本样式属性",
          "stem": "下列CSS属性中，属于文本样式属性的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "background-color",
                      "explain": "`background-color`用于设置元素盒子的背景填充颜色，属于背景样式属性而非文本样式属性。"
                },
                {
                      "id": "B",
                      "text": "border-radius",
                      "explain": "`border-radius`用于设置元素边框四角的圆角曲率半径，属于边框装饰属性而非文本样式属性。"
                },
                {
                      "id": "C",
                      "text": "letter-spacing",
                      "explain": "`letter-spacing`用于控制文本字符之间的水平字间距，属于标准的CSS文本排版样式属性。"
                },
                {
                      "id": "D",
                      "text": "line-height",
                      "explain": "`line-height`用于设置文本行盒的高度与垂直行距，属于核心的文本与字体排版样式属性。"
                },
                {
                      "id": "E",
                      "text": "text-align",
                      "explain": "`text-align`用于控制块容器内行内文本的水平对齐方式（左、中、右、两端对齐），属核心文本属性。"
                },
                {
                      "id": "F",
                      "text": "font-size",
                      "explain": "`font-size`用于控制文字字符的字号大小，属于网页文本渲染最基础的字体文本样式属性。"
                }
          ],
          "answer": [
                "C",
                "D",
                "E",
                "F"
          ],
          "explanation": "常用CSS文本与字体排版属性涵盖字号字体（`font-size`、`font-family`、`font-weight`、`font-style`）、间距行高（`letter-spacing`、`word-spacing`、`line-height`）及对齐修饰（`text-align`、`text-indent`、`text-decoration`、`color`）；`background-color`与`border-radius`属于盒背景与边框属性。",
          "variantTip": "**同类考法举一反三**：常结合**CSS继承性**考——`font-size`、`line-height`、`letter-spacing`、`text-align`、`color`自动继承；`background-color`等不可继承。"
    },
    {
          "id": 85,
          "origNo": "练习3#19",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS关键帧动画",
          "stem": "在CSS中，下列关于动画（animation）属性的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "animation-duration定义动画完成一个周期的时长",
                      "explain": "`animation-duration`专门定义动画完成一个完整播放周期所需的时长（单位为`s`或`ms`）。"
                },
                {
                      "id": "B",
                      "text": "animation-direction仅支持normal（正向播放），无法反向播放",
                      "explain": "该属性除`normal`外，还支持`reverse`、正反交替`alternate`及`alternate-reverse`。"
                },
                {
                      "id": "C",
                      "text": "animation-name用于指定关键帧动画的名称",
                      "explain": "`animation-name`用于指定目标元素需要绑定的`@keyframes`关键帧动画规则名称。"
                },
                {
                      "id": "D",
                      "text": "animation-iteration-count定义动画的播放次数，支持infinite表示无限循环",
                      "explain": "`animation-iteration-count`定义动画播放次数，可设具体正数，也支持`infinite`实现无限循环播放。"
                },
                {
                      "id": "E",
                      "text": "@keyframes规则用于定义动画的关键帧",
                      "explain": "`@keyframes`规则用于分段定义动画在起始、中间与结束各时间节点上的关键帧CSS样式。"
                },
                {
                      "id": "F",
                      "text": "animation-timing-function仅支持linear、ease等预设值，无法自定义贝塞尔曲线",
                      "explain": "该属性除预设关键字外，还支持`cubic-bezier()`自定义贝塞尔曲线与`steps()`步进函数。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D",
                "E"
          ],
          "explanation": "CSS动画由`@keyframes`关键帧定义与`animation`八大子属性配合实现：`animation-name`绑定名称、`animation-duration`设周期时长、`animation-timing-function`设速度曲线（支持预设值与`cubic-bezier()`自定义曲线）、`animation-iteration-count`设次数或`infinite`、`animation-direction`支持正向/反向/交替播放。",
          "variantTip": "**同类考法举一反三**：牢记另外两个高频子属性——让动画结束后**保持最后一帧状态不回弹**用`animation-fill-mode: forwards`；鼠标悬停**暂停动画**用`animation-play-state: paused`。"
    },
    {
          "id": 86,
          "origNo": "练习3#20",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS层叠与堆叠",
          "stem": "下列CSS属性中，会影响元素堆叠顺序的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "opacity:0.5",
                      "explain": "`opacity`小于`1`（如`0.5`）时会为元素创建全新的层叠上下文，从而改变自身及后代的堆叠顺序。"
                },
                {
                      "id": "B",
                      "text": "transform: scale(1.1)",
                      "explain": "`transform`不为`none`（如`scale(1.1)`）时同样会触发创建新的层叠上下文，影响元素的Z轴堆叠顺序。"
                },
                {
                      "id": "C",
                      "text": "float: left",
                      "explain": "`float: left`属于水平浮动排版属性，既不会创建层叠上下文，也无法激活`z-index`调控Z轴层级。"
                },
                {
                      "id": "D",
                      "text": "display: inline-block",
                      "explain": "`display: inline-block`仅改变框类型为行内块以同行排列，不创建层叠上下文，也不激活`z-index`。"
                },
                {
                      "id": "E",
                      "text": "z-index",
                      "explain": "`z-index`是最直接指定定位元素（或Flex/Grid子项）在Z轴方向堆叠层级高低的核心属性。"
                },
                {
                      "id": "F",
                      "text": "position: relative",
                      "explain": "`position: relative`使元素跃升为定位元素，默认绘制层级高于普通流块元素，并能激活`z-index`。"
                }
          ],
          "answer": [
                "A",
                "B",
                "E",
                "F"
          ],
          "explanation": "影响元素Z轴层叠上下文（Stacking Context）与定位堆叠顺序的核心属性包括：①非`static`的`position`（如`position: relative`/`absolute`/`fixed`/`sticky`）；②`z-index`显式指定层级；③会隐式创建新层叠上下文的CSS3属性，如`opacity < 1`（`opacity: 0.5`）、`transform != none`（`transform: scale(1.1)`）、`filter != none`等。",
          "variantTip": "**同类考法举一反三**：排查“`z-index`失效”的两大真因——①元素仍是默认`position: static`（且非Flex/Grid子项）；②祖先元素设了`opacity < 1`或`transform`创建了局部层叠上下文，限制了子元素层级！",
          "typoNote": "深度规范补充：本题按“定位层叠与创建层叠上下文”核心机制判定；`float`与`inline-block`虽在W3C同层叠上下文内部绘制次序中高于普通块盒背景，但均不创建层叠上下文且不能激活`z-index`。"
    },
    {
          "id": 87,
          "origNo": "练习3#21",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS浮动与清浮",
          "stem": "在CSS中，下列关于浮动（float）布局的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "inline-block元素也会产生高度塌陷问题",
                      "explain": "`inline-block`元素仍处于正常文档流中并参与行盒高度计算，可正常撑开父容器，不会引发高度塌陷。"
                },
                {
                      "id": "B",
                      "text": "浮动元素的父元素如果没有设置高度，会出现高度塌陷问题",
                      "explain": "浮动子元素脱离正常文档流，若父元素未设固定高度且未触发BFC或清浮，就会产生父容器高度塌陷。"
                },
                {
                      "id": "C",
                      "text": "浮动元素会覆盖在非浮动元素的上方，影响文本的环绕效果",
                      "explain": "浮动盒虽会盖住普通块盒的背景，但非浮动块内的行内文本会自动避让并环绕浮动元素，不会被覆盖遮挡。"
                },
                {
                      "id": "D",
                      "text": "浮动元素会脱离正常文档流，向父元素的左侧或右侧对齐",
                      "explain": "设置`float`后元素脱离常规块级纵向文档流，向父容器内容区的左侧或右侧移动对齐。"
                },
                {
                      "id": "E",
                      "text": "浮动元素的margin属性无法正常生效",
                      "explain": "浮动元素四个方向的`margin`不仅完全正常生效，而且浮动盒的外边距绝不会与相邻元素发生折叠。"
                },
                {
                      "id": "F",
                      "text": "clear属性用于清除浮动元素的影响，常用值为both",
                      "explain": "`clear`属性用于清除浮动元素对后续元素排列的影响，最常用取值为`both`（两侧均不允许紧邻浮动盒）。"
                }
          ],
          "answer": [
                "B",
                "D",
                "F"
          ],
          "explanation": "CSS浮动（`float`）使元素脱离常规文档流向左右对齐，其`margin`正常生效且不发生外边距合并；下方普通块元素的背景会延伸至浮动盒下，但**文本会自动环绕浮动盒不被覆盖**；父元素未设高度时会发生**高度塌陷**，常用`::after { content: \"\"; display: block; clear: both; }`或父级触发BFC（如`overflow: hidden`）解决。",
          "variantTip": "**同类考法举一反三**：对比`float`与`position: absolute`——两者都脱离文档流并致父级高度塌陷；但`absolute`会**彻底遮盖**下方盒子与文字，而`float`会让下方元素的**文本自动环绕**！"
    },
    {
          "id": 88,
          "origNo": "练习3#22",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS伪类与伪元素",
          "stem": "下列CSS选择器中，属于伪类选择器的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": ":hover",
                      "explain": "`:hover`属于动态用户行为伪类选择器，用于匹配鼠标指针正悬停在其上方的元素状态。"
                },
                {
                      "id": "B",
                      "text": ":focus",
                      "explain": "`:focus`属于动态用户行为伪类选择器，用于匹配当前获得键盘或点击输入焦点的元素状态。"
                },
                {
                      "id": "C",
                      "text": ":nth-child(2)",
                      "explain": "`:nth-child(2)`属于CSS3结构伪类选择器，用于匹配作为其父元素第2个子元素的目标节点。"
                },
                {
                      "id": "D",
                      "text": ":active",
                      "explain": "`:active`属于动态用户行为伪类选择器，用于匹配正被用户按下激活瞬间的元素状态。"
                },
                {
                      "id": "E",
                      "text": ":root",
                      "explain": "`:root`属于CSS3结构伪类选择器，匹配文档根元素（HTML中即`<html>`，常用于定义全局CSS变量）。"
                },
                {
                      "id": "F",
                      "text": "::before",
                      "explain": "`::before`采用双冒号语法，属于**伪元素选择器**而非伪类选择器，用于在元素内容前生成虚拟子元素。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "D",
                "E"
          ],
          "explanation": "CSS严格区分**伪类选择器（单冒号`:`）**与**伪元素选择器（CSS3双冒号`::`）**：伪类用于匹配真实DOM元素处于特定交互状态或结构位置（如`:hover`、`:focus`、`:active`、`:nth-child()`、`:root`）；伪元素用于创建不在DOM树中的抽象虚拟元素或片段（如`::before`、`::after`、`::first-line`、`::placeholder`）。",
          "variantTip": "**同类考法举一反三**：秒分伪类与伪元素——单冒号（`:hover`、`:focus`、`:nth-child()`、`:root`）全为**伪类**；双冒号（`::before`、`::after`、`::first-line`）全为**伪元素**。"
    },
    {
          "id": 89,
          "origNo": "练习3#23",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS标准盒模型",
          "stem": "在CSS中，下列关于盒模型（Box Model）的组成部分，属于W3C标准盒模型（标准模式）包含的内容有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "margin（外边距）",
                      "explain": "`margin` 是盒模型最外层的透明间距区，控制元素与相邻元素的外部距离，属于盒模型四大组成部分。"
                },
                {
                      "id": "B",
                      "text": "padding（内边距）",
                      "explain": "`padding` 位于内容区与边框之间，控制内容与边框的内部缓冲距离并渲染背景，属于盒模型四大组成部分。"
                },
                {
                      "id": "C",
                      "text": "border（边框）",
                      "explain": "`border` 围绕在内边距和内容区外侧，构成元素盒自身可视范围的边界线，属于盒模型四大组成部分。"
                },
                {
                      "id": "D",
                      "text": "scrollbar（滚动条）",
                      "explain": "`scrollbar` 仅在内容溢出触发滚动时生成于边框内侧，不属于 W3C 盒模型定义的四大基本结构部分。"
                },
                {
                      "id": "E",
                      "text": "content（内容区）",
                      "explain": "`content` 是盒模型最核心的内容承载区，用于渲染文本与子元素，属于 W3C 标准盒模型四大组成部分。"
                },
                {
                      "id": "F",
                      "text": "outline（轮廓）",
                      "explain": "`outline` 绘制在 `border` 外围，仅起视觉高亮作用且不占任何布局空间，不属于盒模型的组成部分。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "E"
          ],
          "explanation": "W3C 标准盒模型由内向外依次包含 **`content`（内容区）**、**`padding`（内边距）**、**`border`（边框）** 和 **`margin`（外边距）** 四大组成部分；`outline` 不占布局空间，`scrollbar` 不属于盒模型基本结构。",
          "variantTip": "**同类考法举一反三**：盒模型含四部分，但标准模式 `content-box` 下 `width` 仅指 `content` 宽，`border-box` 下 `width` 含 `content+padding+border`。"
    },
    {
          "id": 90,
          "origNo": "练习3#24",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS背景样式属性",
          "stem": "下列CSS属性中，属于背景样式属性的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "color",
                      "explain": "`color` 用于设置元素的前景文本颜色及 `currentColor` 基准值，属于文本颜色属性而非背景样式属性。"
                },
                {
                      "id": "B",
                      "text": "background-position",
                      "explain": "`background-position` 用于指定背景图像在定位区域内的起始偏移位置，属于标准的 CSS 背景样式属性。"
                },
                {
                      "id": "C",
                      "text": "font-weight",
                      "explain": "`font-weight` 用于控制文本字体的粗细字重（如 `normal`、`bold`），属于字体排版属性而非背景属性。"
                },
                {
                      "id": "D",
                      "text": "background-size",
                      "explain": "`background-size` 用于设置背景图像的缩放尺寸（如 `cover`、`contain`），属于背景样式属性。"
                },
                {
                      "id": "E",
                      "text": "background-image",
                      "explain": "`background-image` 用于为元素指定背景图片或渐变图层（如 `url()`），属于核心 CSS 背景样式属性。"
                },
                {
                      "id": "F",
                      "text": "background-repeat",
                      "explain": "`background-repeat` 用于控制背景图像的平铺重复方式（如 `no-repeat`），属于 CSS 背景样式属性。"
                }
          ],
          "answer": [
                "B",
                "D",
                "E",
                "F"
          ],
          "explanation": "CSS 背景家族属性均以 `background` 开头，核心子属性包括 `background-color`、`background-image`、`background-repeat`、`background-position`、`background-size`、`background-attachment`、`background-origin` 与 `background-clip`。",
          "variantTip": "**同类考法举一反三**：`background` 简写中 `background-size` 须紧跟位置后并用 `/` 分隔（如 `center/cover`）；`background-clip` 控制背景绘制裁剪区。"
    },
    {
          "id": 91,
          "origNo": "练习3#25",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS组合选择器",
          "stem": "下列CSS选择器中，属于复合选择器（组合选择器）的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "子元素选择器（如ul>li）",
                      "explain": "子元素选择器通过大于号 `>` 连接两个选择器，仅匹配直接子代元素，属于典型的复合（组合）选择器。"
                },
                {
                      "id": "B",
                      "text": "ID选择器（如#id-name）",
                      "explain": "ID 选择器以 `#` 开头直接按元素唯一 `id` 属性匹配单个节点，属于单一简单选择器而非组合选择器。"
                },
                {
                      "id": "C",
                      "text": "相邻兄弟选择器（如h2+p）",
                      "explain": "相邻兄弟选择器通过加号 `+` 连接两个选择器，匹配紧邻其后且同父级的下一个兄弟元素，属于组合选择器。"
                },
                {
                      "id": "D",
                      "text": "后代选择器（如div p）",
                      "explain": "后代选择器通过空格连接两个选择器，匹配祖先元素内部任意层级的目标后代元素，属于复合（组合）选择器。"
                },
                {
                      "id": "E",
                      "text": "伪类选择器（如:hover）",
                      "explain": "伪类选择器（如 `:hover`）用于匹配元素特定状态，在 W3C 规范中归属于简单选择器而非组合选择器。"
                },
                {
                      "id": "F",
                      "text": "类选择器（如.class-name）",
                      "explain": "类选择器以点号 `.` 开头匹配具有对应 `class` 类名的元素，属于最常用的基础（简单）选择器。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D"
          ],
          "explanation": "W3C CSS 组合选择器（Combinators）通过关系符连接多个选择器，共四类：**后代选择器**（空格）、**直接子元素选择器**（`>`）、**相邻兄弟选择器**（`+`）和**通用兄弟选择器**（`~`）。",
          "variantTip": "**同类考法举一反三**：区分兄弟组合器——相邻兄弟 `h2 + p` 仅匹配紧跟 `<h2>` 后的首个同级 `<p>`；通用兄弟 `h2 ~ p` 匹配之后同级所有 `<p>`，且组合符本身不增加特异度权重。"
    },
    {
          "id": 92,
          "origNo": "练习3#26",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS盒模型尺寸计算",
          "stem": "下列CSS属性中，会影响元素盒模型宽度计算的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "margin",
                      "explain": "`margin` 位于边框外侧，仅控制盒子与其他元素的外部间距，不计入元素盒子自身的渲染宽度 `offsetWidth`。"
                },
                {
                      "id": "B",
                      "text": "outline",
                      "explain": "`outline` 绘制在边框外围且完全不占据文档流空间，无论设多宽都不会影响盒模型宽度或周围元素布局。"
                },
                {
                      "id": "C",
                      "text": "width",
                      "explain": "`width` 直接定义内容区宽度或边框盒总宽度，是计算元素盒模型实际渲染宽度的核心基准属性。"
                },
                {
                      "id": "D",
                      "text": "border",
                      "explain": "`border` 定义边框厚度，`content-box` 下向外累加撑大盒宽，`border-box` 下向内挤压内容区。"
                },
                {
                      "id": "E",
                      "text": "box-sizing",
                      "explain": "`box-sizing` 决定盒尺寸计算模式，直接改变 `padding` 与 `border` 是否额外累加到元素总宽度上。"
                },
                {
                      "id": "F",
                      "text": "padding",
                      "explain": "`padding` 定义内边距大小，在标准模式 `content-box` 下左右内边距会直接累加撑大元素盒子渲染总宽。"
                }
          ],
          "answer": [
                "C",
                "D",
                "E",
                "F"
          ],
          "explanation": "元素盒子自身的实际渲染宽度（至 `border` 外边缘为止，对应 `offsetWidth`）由 **`width`**、**`padding`**、**`border`** 和 **`box-sizing`** 共同决定：`content-box` 下盒宽为 `width + 左右padding + 左右border`，`border-box` 下盒宽即为 `width`；`margin` 属盒外间距，`outline` 不占空间。",
          "variantTip": "**同类考法举一反三**：分清“盒子自身渲染宽度（`offsetWidth`，算至 `border`）”与“页面占用总外部空间（需再加左右 `margin`）”；未设 `width` 的块级元素设水平 `margin` 也会挤压可用宽。",
          "typoNote": "按 W3C CSS Box Sizing 规范与 MDN 标准，`margin` 作用于盒子外部间距，不计入盒子自身实际大小；若变形题明确询问“元素在文档流所占总外部空间宽度”，则需额外计入左右 `margin`。"
    },
    {
          "id": 93,
          "origNo": "练习3#27",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS伪元素机制",
          "stem": "在CSS中，下列关于伪元素（pseudo-element）的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "::after的内容会被包含在元素的内容区域内",
                      "explain": "`::after` 生成的伪元素作为宿主元素的最后一个虚拟子项，默认包含在宿主元素的格式化框（内容区域）内。"
                },
                {
                      "id": "B",
                      "text": "::before用于在元素内容之前插入内容",
                      "explain": "`::before` 配合 `content` 属性可在目标元素原有内容之前（作为首个虚拟子项）插入装饰性生成内容。"
                },
                {
                      "id": "C",
                      "text": "使用单冒号（:）和双冒号（::）语法均可",
                      "explain": "CSS3 新增伪元素（如 `::selection`）强制要求双冒号 `::`，仅四个 CSS2 旧伪元素兼容单冒号。"
                },
                {
                      "id": "D",
                      "text": "伪元素用于创建不在DOM中的抽象元素",
                      "explain": "伪元素用于创建不在真实 HTML DOM 文档树中的抽象虚拟元素并赋予样式，常规 DOM 查询无法直接获取该节点。"
                },
                {
                      "id": "E",
                      "text": "伪元素可以绑定多个类选择器",
                      "explain": "伪元素不是真实 DOM 节点，无 `class` 属性，且只能置于选择器最末尾，后面不可再拼接类选择器。"
                },
                {
                      "id": "F",
                      "text": "::first-line用于选择块级元素的第一行文本",
                      "explain": "`::first-line` 专门用于匹配并格式化块级容器的第一行文本，对纯行内（`inline`）元素不生效。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D",
                "F"
          ],
          "explanation": "CSS 伪元素（如 `::before`、`::after`、`::first-line`、`::first-letter`、`::selection`）用于在文档树之外创建抽象虚拟元素：`::before`/`::after` 须配合 `content` 属性并在宿主元素框内部渲染，`::first-line` 仅对块级容器生效，CSS3 规范统一使用双冒号 `::`。",
          "variantTip": "**同类考法举一反三**：伪元素三大考点：① `::before`/`::after` 漏写 `content` 不渲染；② `<img>`、`<input>` 不支持伪元素插入内容；③ 选择器末尾最多跟一个伪元素。"
    },
    {
          "id": 94,
          "origNo": "练习3#28",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS视口与响应式",
          "stem": "在CSS中，下列关于响应式布局的常用单位或技术，属于视口相关的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "vh（视口高度的1/100）",
                      "explain": "`vh` 是视口高度相对单位，`1vh` 等于浏览器可视窗口（视口）高度的 `1%`，直接与视口尺寸实时关联。"
                },
                {
                      "id": "B",
                      "text": "media query（媒体查询）",
                      "explain": "`media query`（如 `@media (max-width:768px)`）检测视口宽高动态切换样式，属视口响应式技术。"
                },
                {
                      "id": "C",
                      "text": "rem（根元素字体大小）",
                      "explain": "`rem` 是相对于文档根元素 `<html>` 的 `font-size` 计算的字体相对单位，本身不直接绑定视口尺寸。"
                },
                {
                      "id": "D",
                      "text": "百分比（%）",
                      "explain": "百分比 `%` 总是相对于父元素或包含块的对应属性值进行换算，并非直接相对于浏览器视口尺寸。"
                },
                {
                      "id": "E",
                      "text": "em（父元素字体大小）",
                      "explain": "`em` 是相对于当前元素自身（设字号时为父元素）`font-size` 计算的字体相对单位，不属于视口单位。"
                },
                {
                      "id": "F",
                      "text": "vw（视口宽度的1/100）",
                      "explain": "`vw` 是视口宽度相对单位，`1vw` 等于浏览器可视窗口（视口）宽度的 `1%`，随视口缩放实时变化。"
                }
          ],
          "answer": [
                "A",
                "B",
                "F"
          ],
          "explanation": "响应式布局中直接关联浏览器**视口（Viewport）**的常用单位包括 **`vw`**、**`vh`**、**`vmin`**、**`vmax`**（及动态视口单位 `dvh`/`svh`），核心视口断点适配技术为 **`@media` 媒体查询**（配合 `<meta name=\"viewport\">`）。",
          "variantTip": "**同类考法举一反三**：`1vmin` 取 `1vw` 与 `1vh` 中较小值，`1vmax` 取较大值，常用于横竖屏自适应；`rem` 需配合脚本或 `clamp()`/`vw` 动态调整 `<html>` 字号才能联动视口。"
    },
    {
          "id": 95,
          "origNo": "练习3#29",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS相对长度单位",
          "stem": "下列CSS单位中，属于相对长度单位的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "rem",
                      "explain": "`rem` 相对于根元素 `<html>` 的 `font-size` 动态换算，是响应式排版最常用的字体相对长度单位。"
                },
                {
                      "id": "B",
                      "text": "cm",
                      "explain": "`cm`（厘米）对应固定物理尺寸，在 W3C CSS 规范中归类为绝对长度单位，通常仅用于打印样式表。"
                },
                {
                      "id": "C",
                      "text": "%",
                      "explain": "`%`（百分比）始终相对于父元素或包含块的对应尺寸按比例动态换算，在前端课程体系中归属相对单位。"
                },
                {
                      "id": "D",
                      "text": "px",
                      "explain": "`px`（CSS 参考像素，`1px = 1/96in`）在现代 W3C CSS3 规范与标准教材中统一归类为绝对长度单位。"
                },
                {
                      "id": "E",
                      "text": "em",
                      "explain": "`em` 相对于元素自身字号（设 `font-size` 时相对父元素字号）按倍数缩放，属于经典字体相对长度单位。"
                },
                {
                      "id": "F",
                      "text": "vw",
                      "explain": "`vw` 相对于浏览器视口宽度的 `1/100` 动态计算，随窗口宽度改变而自动伸缩，属于视口相对长度单位。"
                }
          ],
          "answer": [
                "A",
                "C",
                "E",
                "F"
          ],
          "explanation": "CSS 常用**相对单位**包括字体相对单位（`em`、`rem`、`ex`、`ch`）、视口相对单位（`vw`、`vh`、`vmin`、`vmax`）及相对包含块/父元素的 `%`；**绝对长度单位**包括 `px`、`cm`、`mm`、`in`、`pt`、`pc`。",
          "variantTip": "**同类考法举一反三**：对比 `em` 与 `rem` 嵌套表现——多层嵌套设 `font-size` 时 `em` 会逐层连乘导致尺寸失控，而 `rem` 始终只以根元素 `<html>` 字号为唯一基准。",
          "typoNote": "通用前端教材与 W3Schools 将 `%` 归入相对长度单位；在 W3C CSS Values 底层语法中，`%` 为独立 `<percentage>` 类型，常与 `<length>` 组成 `<length-percentage>`（纯 `<length>` 属性如 `border-width` 不接受 `%`）。"
    },
    {
          "id": 96,
          "origNo": "练习3#30",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS属性选择器",
          "stem": "下列CSS选择器中，属于属性选择器的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "div:first-child",
                      "explain": "`div:first-child` 使用冒号语法匹配作为父元素首个子节点的 `<div>`，属于结构伪类选择器而非属性选择器。"
                },
                {
                      "id": "B",
                      "text": ".container",
                      "explain": "`.container` 以点号开头匹配 `class` 中含 `container` 的元素，属于类选择器而非方括号属性选择器。"
                },
                {
                      "id": "C",
                      "text": "[type=\"text\"]",
                      "explain": "`[type=\"text\"]` 使用方括号精确匹配 `type` 属性值等于 `\"text\"` 的元素，属于标准精确值属性选择器。"
                },
                {
                      "id": "D",
                      "text": "p[lang|=\"en\"]",
                      "explain": "连字符属性选择器，用 `|=` 匹配 `lang` 为 `\"en\"` 或以 `\"en-\"` 开头的 `<p>`。"
                },
                {
                      "id": "E",
                      "text": "a[href^=\"https\"]",
                      "explain": "子串前缀属性选择器，用 `^=` 匹配 `href` 以 `\"https\"` 开头的超链接。"
                },
                {
                      "id": "F",
                      "text": "#header",
                      "explain": "`#header` 以井号 `#` 开头按唯一标识符匹配 `id=\"header\"` 的元素，属于 ID 选择器而非属性选择器。"
                }
          ],
          "answer": [
                "C",
                "D",
                "E"
          ],
          "explanation": "CSS 属性选择器均以方括号 **`[...]`** 为语法标志，涵盖 `[attr]`、`[attr=val]`、`[attr~=val]`、`[attr|=val]`，以及 CSS3 子串匹配 **`[attr^=val]`**（前缀）、**`[attr$=val]`**（后缀）和 **`[attr*=val]`**（任意位置包含）。",
          "variantTip": "**同类考法举一反三**：熟记 CSS3 三个子串属性选择器——`^=` 匹配前缀（如 `https`）、`$=` 匹配后缀（如 `.pdf`）、`*=` 匹配包含子串；属性选择器与类选择器、伪类的权重同为 `(0,0,1,0)`。"
    },
    {
          "id": 97,
          "origNo": "练习3#31",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS关键帧动画",
          "stem": "在CSS中，下列关于关键帧动画（@keyframes）的说法，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "关键帧可以用百分比（0%、50%、100%）定义动画的不同阶段",
                      "explain": "`@keyframes` 支持用 `0%`、`50%`、`100%` 等百分比节点精细定义动画在时间轴各进度阶段的样式状态。"
                },
                {
                      "id": "B",
                      "text": "关键帧动画无法与transition动画同时使用",
                      "explain": "`animation` 关键帧动画可与 `transition` 过渡在同一元素上共存，分别处理自动帧动画与状态触发过渡。"
                },
                {
                      "id": "C",
                      "text": "animation属性无法同时关联多个关键帧动画",
                      "explain": "`animation` 支持以英文逗号分隔同时关联多个关键帧动画（如 `fadeIn 1s, moveUp 1s`）并行合成播放。"
                },
                {
                      "id": "D",
                      "text": "关键帧也可以用from（等价于0%）和to（等价于100%）定义",
                      "explain": "在 `@keyframes` 中，`from` 等价于起始帧 `0%`，`to` 等价于结束帧 `100%`，可与百分比混用。"
                },
                {
                      "id": "E",
                      "text": "同一动画只能定义一组关键帧，无法包含多组关键帧",
                      "explain": "同一个 `@keyframes` 规则体内可包含多组不同百分比（如 `0%`、`50%`、`100%`）的关键帧样式块。"
                },
                {
                      "id": "F",
                      "text": "关键帧中可以修改任意CSS属性，包括自定义属性",
                      "explain": "并非任意 CSS 属性都能平滑插值动画，离散属性无法连续过渡，自定义属性 `--*` 也需 `@property` 注册类型。"
                }
          ],
          "answer": [
                "A",
                "D"
          ],
          "explanation": "CSS `@keyframes` 通过百分比（`0%`~`100%`）或关键字 **`from`（`0%`）**、**`to`（`100%`）** 定义多阶段动画序列；`animation` 支持逗号绑定多组动画并可与 `transition` 共存，但仅可动画属性支持连续插值。",
          "variantTip": "**同类考法举一反三**：`transition` 仅含起止两态且需事件触发；`animation` 支持多中间帧、自动播放、`infinite` 循环及 `animation-fill-mode: forwards` 保持终态。"
    },
    {
          "id": 98,
          "origNo": "练习3#32",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS网格轨道定义",
          "stem": "在CSS Grid布局中，下列用于定义网格轨道大小的属性有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "grid-template-columns",
                      "explain": "`grid-template-columns` 显式定义网格容器中每一列轨道的宽度与列数，如 `repeat(3, 1fr)`。"
                },
                {
                      "id": "B",
                      "text": "grid-template-rows",
                      "explain": "`grid-template-rows` 用于显式定义网格容器中每一行轨道的高度尺寸与行数，属于核心网格轨道属性。"
                },
                {
                      "id": "C",
                      "text": "grid-gap",
                      "explain": "`grid-gap`（现标准为 `gap`）用于设置行列轨道之间的间距沟槽，并不定义网格轨道自身的宽高大小。"
                },
                {
                      "id": "D",
                      "text": "grid-auto-rows",
                      "explain": "`grid-auto-rows` 用于指定超出显式网格时浏览器自动生成的隐式行轨道的默认高度尺寸。"
                },
                {
                      "id": "E",
                      "text": "align-content",
                      "explain": "`align-content` 控制整个网格轨道集合在容器交叉轴/块轴方向上的整体对齐与空间分布方式。"
                },
                {
                      "id": "F",
                      "text": "justify-items",
                      "explain": "`justify-items` 控制网格子项在各自所属网格单元格内部沿主轴/行轴方向的对齐方式。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D"
          ],
          "explanation": "在 CSS Grid 布局中，定义**网格轨道（Grid Track）大小**的属性包括显式轨道属性 **`grid-template-columns`**、**`grid-template-rows`** 以及隐式轨道属性 **`grid-auto-rows`**、**`grid-auto-columns`**。",
          "variantTip": "**同类考法举一反三**：Grid 专属单位与函数——`fr` 按比例分剩余空间，`minmax()` 限轨道区间，`repeat(auto-fill, minmax(200px, 1fr))` 实现自适应多列网格。"
    },
    {
          "id": 99,
          "origNo": "练习3#33",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS可见性与溢出",
          "stem": "下列CSS属性中，用于控制元素可见性或溢出的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "opacity",
                      "explain": "`opacity` 控制元素整体不透明度（`0`~`1`），设为 `0` 时视觉完全透明隐藏，常用于控制可见性与渐变过渡。"
                },
                {
                      "id": "B",
                      "text": "display",
                      "explain": "`display` 设为 `none` 时将元素彻底隐藏并移出渲染树，不再占据任何布局空间，是核心显隐控制属性。"
                },
                {
                      "id": "C",
                      "text": "visibility",
                      "explain": "`visibility` 直接控制元素可见性，设为 `hidden` 时元素视觉隐藏且不响应点击，但保留原有文档流空间。"
                },
                {
                      "id": "D",
                      "text": "cursor",
                      "explain": "`cursor` 用于定义鼠标指针悬停在元素上方时的光标形状（如 `pointer` 手型），与可见性或溢出无关。"
                },
                {
                      "id": "E",
                      "text": "z-index",
                      "explain": "`z-index` 控制定位元素或弹性/网格子项在层叠上下文中的前后堆叠顺序，不控制可见性或溢出裁剪。"
                },
                {
                      "id": "F",
                      "text": "overflow",
                      "explain": "`overflow`（如 `hidden`、`scroll`、`auto`）专门控制子内容超出容器尺寸边界时的溢出裁剪或滚动行为。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "F"
          ],
          "explanation": "CSS 控制**元素可见性/显隐**的三大常用属性为 **`display`**（`none`）、**`visibility`**（`hidden`）与 **`opacity`**（`0`）；控制**内容超出容器溢出处理**的核心属性为 **`overflow`**（含 `overflow-x`/`overflow-y`）。",
          "variantTip": "**同类考法举一反三**：三大隐藏对比——`display: none` 不占空间不响应事件；`visibility: hidden` 占空间不响应事件；`opacity: 0` 占空间且默认**仍会响应点击事件**！"
    },
    {
          "id": 100,
          "origNo": "练习3#34",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS定位与文档流",
          "stem": "在CSS中，下列关于定位（position）属性的取值，会使元素脱离正常文档流的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "inherit",
                      "explain": "`inherit` 仅继承父元素 `position` 值，非独立定位模式，父级默认 `static` 时仍在正常流中。"
                },
                {
                      "id": "B",
                      "text": "absolute",
                      "explain": "`absolute`（绝对定位）使元素完全脱离正常文档流且不占原空间，相对于最近的非 `static` 祖先元素定位。"
                },
                {
                      "id": "C",
                      "text": "static",
                      "explain": "`static` 是默认静态定位，元素保持在正常文档流中排布，`top`、`left`、`z-index` 对其均不生效。"
                },
                {
                      "id": "D",
                      "text": "sticky",
                      "explain": "`sticky`（粘性定位）结合了相对与固定定位特性，元素始终不脱离正常文档流，原始占位空间始终保留。"
                },
                {
                      "id": "E",
                      "text": "relative",
                      "explain": "`relative`（相对定位）仅相对自身原始位置视觉偏移，元素不脱离正常文档流，原有布局空间完整保留。"
                },
                {
                      "id": "F",
                      "text": "fixed",
                      "explain": "`fixed`（固定定位）使元素完全脱离正常文档流且不占空间，默认相对于浏览器可视窗口（视口）固定定位。"
                }
          ],
          "answer": [
                "B",
                "F"
          ],
          "explanation": "在 `position` 的五个标准取值中，仅 **`absolute`（绝对定位）** 和 **`fixed`（固定定位）** 会使元素**脱离正常文档流**（不占原空间）；`static`、`relative`、`sticky` 均保留在正常文档流中。",
          "variantTip": "**同类考法举一反三**：“子绝父相”中 `absolute` 找最近非 `static` 祖先；`fixed` 默认相对视口，但若祖先设了 `transform` 或 `filter`，会改为相对该祖先定位！"
    },
    {
          "id": 101,
          "origNo": "练习3#35",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS弹性盒布局",
          "stem": "下列CSS属性中，属于Flex布局（弹性盒布局）的常用属性有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "display: flex",
                      "explain": "`display: flex` 用于将父元素声明为块级弹性容器，是开启一维 Flex 弹性盒布局的核心前提声明。"
                },
                {
                      "id": "B",
                      "text": "align-items",
                      "explain": "`align-items` 是 Flex 容器核心属性，定义所有弹性子项在交叉轴上的单行对齐方式（如 `center`）。"
                },
                {
                      "id": "C",
                      "text": "grid-template-columns",
                      "explain": "`grid-template-columns` 属于 CSS Grid 网格布局划分列轨道的属性，在 Flex 容器上无效。"
                },
                {
                      "id": "D",
                      "text": "flex-wrap",
                      "explain": "`flex-wrap` 是 Flex 容器常用属性，控制子项超出主轴时单行压缩（`nowrap`）或换行（`wrap`）。"
                },
                {
                      "id": "E",
                      "text": "justify-content",
                      "explain": "`justify-content` 是 Flex 容器核心属性，定义弹性子项在主轴上的对齐方式与剩余空间分配策略。"
                },
                {
                      "id": "F",
                      "text": "float: left",
                      "explain": "`float: left` 属传统浮动布局，且当元素成为 Flex 容器直接子项时，其 `float` 属性会自动失效。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D",
                "E"
          ],
          "explanation": "Flex 弹性盒布局通过 `display: flex`（或 `inline-flex`）开启，容器核心属性含 `flex-direction`、`flex-wrap`、`justify-content`、`align-items`、`align-content`、`gap`；子项属性含 `order`、`flex`（`flex-grow`/`flex-shrink`/`flex-basis`）与 `align-self`。",
          "variantTip": "**同类考法举一反三**：元素成为 Flex 直接子项后，其 **`float`**、**`clear`** 和 **`vertical-align`** 属性将全部失效；单独调整某子项交叉轴对齐请用 `align-self`。"
    },
    {
          "id": 102,
          "origNo": "练习4#15",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS复合选择器",
          "stem": "下列CSS选择器中，属于复合选择器的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "子元素选择器",
                      "explain": "子元素选择器（如 `ul > li`）由两个选择器通过组合符 `>` 组合而成，仅选中直接子代，属于复合选择器。"
                },
                {
                      "id": "B",
                      "text": "并集选择器",
                      "explain": "并集选择器（如 `h1, .title`）通过英文逗号组合多个选择器以复用同一组样式声明，属于复合选择器。"
                },
                {
                      "id": "C",
                      "text": "ID选择器",
                      "explain": "ID 选择器（如 `#app`）仅由单个井号与 `id` 名构成，属于四大基础选择器之一而非复合选择器。"
                },
                {
                      "id": "D",
                      "text": "类选择器",
                      "explain": "类选择器（如 `.card`）仅由单个点号与类名构成，属于单一基础选择器，不属于复合选择器。"
                },
                {
                      "id": "E",
                      "text": "后代选择器",
                      "explain": "后代选择器（如 `.nav a`）通过空格组合祖先与后代选择器以匹配任意层级后代，属于典型复合选择器。"
                }
          ],
          "answer": [
                "A",
                "B",
                "E"
          ],
          "explanation": "CSS 选择器分为**基础选择器**（标签、类 `.class`、ID `#id`、通配符 `*`）与**复合选择器**（由基础选择器组合而成，含后代选择器、子元素选择器 `>`、兄弟选择器 `+`/`~`、交集选择器及逗号并集选择器）。",
          "variantTip": "**同类考法举一反三**：特异度计算切忌混淆——后代/子代/交集选择器将链上各选择器权重**相加**（如 `ul > li.on` 为 `(0,0,1,2)`），而逗号并集选择器各分支**独立计算权重**，绝不累加！"
    },
    {
          "id": 103,
          "origNo": "练习4#16",
          "type": "multiple",
          "score": 1.0,
          "category": "JS基本数据类型",
          "stem": "在JavaScript中，以下哪些是基本数据类型？",
          "options": [
                {
                      "id": "A",
                      "text": "Object",
                      "explain": "`Object`（对象）在栈中存引用地址、堆中存键值对集合，属于引用数据类型（复杂类型）而非基本类型。"
                },
                {
                      "id": "B",
                      "text": "Number",
                      "explain": "`Number`（数值型，含整数、浮点数及 `NaN`）按值直接存储，属于 JavaScript 基本数据类型。"
                },
                {
                      "id": "C",
                      "text": "Array",
                      "explain": "`Array`（数组）在 JS 中本质是特殊对象（`typeof [] === \"object\"`），属于引用数据类型。"
                },
                {
                      "id": "D",
                      "text": "String",
                      "explain": "`String`（字符串型）表示不可变的文本字符序列，按值传递且不可原地修改，属于 JavaScript 基本数据类型。"
                },
                {
                      "id": "E",
                      "text": "Boolean",
                      "explain": "`Boolean`（布尔型，仅含 `true` 和 `false`）用于逻辑判断，按值存储，属于 JS 基本数据类型。"
                }
          ],
          "answer": [
                "B",
                "D",
                "E"
          ],
          "explanation": "ECMAScript 共定义 **7 种基本（原始）数据类型**：**`Number`**、**`String`**、**`Boolean`**、**`Undefined`**、**`Null`**、**`Symbol`**（ES6）和 **`BigInt`**（ES2020）；`Object`、`Array`、`Function`、`Date`、`RegExp` 等均属于**引用数据类型**。",
          "variantTip": "**同类考法举一反三**：必记 `typeof` 两大陷阱：① `typeof null` 返回 `\"object\"`（历史缺陷，但 `null` 仍是基本类型）；② 判别数组须用 `Array.isArray()`。"
    },
    {
          "id": 104,
          "origNo": "练习4#17",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML5语义化标签",
          "stem": "在HTML5中，以下哪些是新增的语义化标签？",
          "options": [
                {
                      "id": "A",
                      "text": "footer",
                      "explain": "`<footer>` 是 HTML5 新增结构语义化标签，用于定义页面或独立章节区块底部的页脚署名与版权区。"
                },
                {
                      "id": "B",
                      "text": "span",
                      "explain": "`<span>` 是 HTML4 起即存在的通用行内无语义容器标签，仅用于包裹局部文本挂载样式，非 HTML5 新增。"
                },
                {
                      "id": "C",
                      "text": "header",
                      "explain": "`<header>` 是 HTML5 新增结构语义化标签，用于定义页面顶部或文章区块的介绍性页眉与标题区域。"
                },
                {
                      "id": "D",
                      "text": "div",
                      "explain": "`<div>` 是 HTML4 起广泛使用的通用块级无语义布局容器，本身不表达内容语义，并非 HTML5 新增标签。"
                },
                {
                      "id": "E",
                      "text": "nav",
                      "explain": "`<nav>` 是 HTML5 新增结构语义化标签，专门用于包裹页面的主导航链接区域，便于无障碍与搜索引擎识别。"
                }
          ],
          "answer": [
                "A",
                "C",
                "E"
          ],
          "explanation": "HTML5 新增的核心结构语义化标签包括 **`<header>`**、**`<nav>`**、**`<main>`**、**`<article>`**、**`<section>`**、**`<aside>`**、**`<footer>`**、**`<figure>`** 与 **`<figcaption>`**；`<div>` 和 `<span>` 属于传统无语义通用容器。",
          "variantTip": "**同类考法举一反三**：HTML5 语义化三大作用：① 增强屏幕阅读器无障碍访问；② 提升 SEO 搜索引擎爬虫结构理解；③ 提高代码可维护性。注意每个页面可视状态下 `<main>` 标签应当唯一。"
    },
    {
          "id": 105,
          "origNo": "练习4#18",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML块级与行内",
          "stem": "在HTML中，以下哪些属于块级元素？",
          "options": [
                {
                      "id": "A",
                      "text": "h1",
                      "explain": "`<h1>` 是一级标题标签，默认 `display: block`，独占一行且可设置宽高与上下外边距，属于块级元素。"
                },
                {
                      "id": "B",
                      "text": "span",
                      "explain": "`<span>` 是通用文本容器标签，默认 `display: inline`，同行排列且直接设宽高无效，属于行内元素。"
                },
                {
                      "id": "C",
                      "text": "a",
                      "explain": "`<a>` 是超链接标签，默认 `display: inline`，随文本流同行排列而不强制换行，属于典型行内元素。"
                },
                {
                      "id": "D",
                      "text": "p",
                      "explain": "`<p>` 是文本段落标签，默认 `display: block`，前后自动换行并撑满父容器可用宽度，属于块级元素。"
                },
                {
                      "id": "E",
                      "text": "div",
                      "explain": "`<div>` 是最基础的通用块级容器，默认 `display: block`，独占一行并用于划分页面布局结构，属于块级元素。"
                }
          ],
          "answer": [
                "A",
                "D",
                "E"
          ],
          "explanation": "HTML **块级元素**默认独占一行、宽度撑满父容器且支持设置宽高与四向内外边距，常见有 `<div>`、`<p>`、`<h1>`~`<h6>`、`<ul>`/`<ol>`/`<li>`、`<table>`、`<form>` 及 `<header>`/`<section>` 等；`<span>`、`<a>`、`<strong>`、`<em>` 属行内元素。",
          "variantTip": "**同类考法举一反三**：纯行内元素设宽高及垂直 `margin` 无效；`<img>`、`<input>`、`<button>` 可同行设宽高；注意 `<p>` 标签内部严禁嵌套 `<div>` 等块级元素！"
    },
    {
          "id": 106,
          "origNo": "练习4#19",
          "type": "multiple",
          "score": 1.0,
          "category": "JS原生DOM事件",
          "stem": "JavaScript中，以下哪些是常见的事件类型？",
          "options": [
                {
                      "id": "A",
                      "text": "keydown",
                      "explain": "`keydown` 是标准 DOM 键盘事件，当用户按下任意键盘按键时立即触发，属于常见原生事件类型。"
                },
                {
                      "id": "B",
                      "text": "mouseover",
                      "explain": "`mouseover` 是标准 DOM 鼠标事件，当指针移入目标元素或其子元素上时触发（支持事件冒泡）。"
                },
                {
                      "id": "C",
                      "text": "fadeIn",
                      "explain": "`fadeIn` 是第三方 jQuery 库提供的淡入动画方法（`.fadeIn()`），并非浏览器原生 DOM 事件类型。"
                },
                {
                      "id": "D",
                      "text": "click",
                      "explain": "`click` 是最常用的标准 DOM 鼠标与指针点击事件，在同一元素上完成按下并释放主按键时触发。"
                },
                {
                      "id": "E",
                      "text": "load",
                      "explain": "`load` 是标准生命周期事件，当整个页面及样式图片等依赖资源（或单个 `<img>`）加载完成时触发。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D",
                "E"
          ],
          "explanation": "JavaScript 常见原生 DOM/BOM 事件涵盖：**鼠标事件**（`click`、`dblclick`、`mouseover`、`mouseout`、`mouseenter`、`mouseleave`）、**键盘事件**（`keydown`、`keyup`）、**表单事件**（`input`、`change`、`submit`、`focus`、`blur`）和**生命周期事件**（`DOMContentLoaded`、`load`）。",
          "variantTip": "**同类考法举一反三**：对比两组高频事件：① `mouseover` 冒泡而 `mouseenter` 不冒泡；② `DOMContentLoaded` 在 DOM 树建成即触发，比等待图片的 `load` 更早。"
    },
    {
          "id": 107,
          "origNo": "练习4#20",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS页面布局属性",
          "stem": "在WEB程序设计中，下列属于CSS布局相关属性的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "position",
                      "explain": "`position` 控制元素的定位机制（相对、绝对、固定、粘性定位）及坐标偏移，是层叠与悬浮布局核心属性。"
                },
                {
                      "id": "B",
                      "text": "font-size",
                      "explain": "`font-size` 仅用于设置文字字符的字号尺寸大小，属于字体排版外观属性，不承担页面区块布局职责。"
                },
                {
                      "id": "C",
                      "text": "margin",
                      "explain": "`margin` 控制元素盒外边距，既用于调节模块间距，也可通过 `margin: 0 auto` 实现定宽块级元素水平居中。"
                },
                {
                      "id": "D",
                      "text": "color",
                      "explain": "`color` 用于定义元素内文本的前景颜色，属于纯视觉色彩装饰属性，不属于控制空间排布的布局属性。"
                },
                {
                      "id": "E",
                      "text": "display",
                      "explain": "`display` 决定元素生成框类型与格式化上下文（如 `block`、`flex`、`grid`），是布局总开关。"
                }
          ],
          "answer": [
                "A",
                "C",
                "E"
          ],
          "explanation": "CSS 布局相关属性负责控制盒子的生成模式、几何位置、空间排布与间距，核心代表有 **`display`**、**`position`**、**`float`/`clear`**、**`margin`/`padding`**、**`flex`** 与 **`grid`** 系列属性；`font-size`、`color` 属于文本字体外观属性。",
          "variantTip": "**同类考法举一反三**：现代布局速记——定宽块级水平居中用 `margin: 0 auto`；一维对齐首选 `display: flex`；二维网格首选 `display: grid`；吸顶栏用 `position: sticky`。"
    },
    {
          "id": 108,
          "origNo": "练习4#21",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML块级元素识别",
          "stem": "HTML中常用的块级元素有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "<span>",
                      "explain": "`<span>` 是无语义行内文本容器，默认与其他行内内容同行显示且不可直接设宽高，属于行内元素。"
                },
                {
                      "id": "B",
                      "text": "<div>",
                      "explain": "`<div>` 是最常用的通用块级布局容器标签，默认独占一行并支持完整的盒模型宽高与内外边距控制。"
                },
                {
                      "id": "C",
                      "text": "<h1>",
                      "explain": "`<h1>` 是最高层级章节标题标签，默认以块级框渲染，前后自动换行并带默认上下外边距，属于块级元素。"
                },
                {
                      "id": "D",
                      "text": "<a>",
                      "explain": "`<a>` 是超链接锚点标签，默认 `display: inline` 嵌入文本流中同行排布而不打断换行，属于行内元素。"
                },
                {
                      "id": "E",
                      "text": "<p>",
                      "explain": "`<p>` 是段落标签，默认以块级框渲染并独占一行，用于承载自然段文本内容，属于常用块级元素。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "HTML 常用块级元素包括 `<div>`、`<h1>`~`<h6>`、`<p>`、`<ul>`/`<ol>`/`<li>`、`<table>`、`<form>`、`<hr>` 及 HTML5 语义区块 `<header>`/`<nav>`/`<section>`/`<article>`/`<footer>`；`<span>` 和 `<a>` 默认均为行内元素。",
          "variantTip": "**同类考法举一反三**：HTML4 禁行内包块级，但 HTML5 赋予 `<a>` 透明内容模型：只要内部不含其他交互控件（如 `<button>`），允许用 `<a>` 直接包裹整块 `<div>` 卡片。"
    },
    {
          "id": 109,
          "origNo": "练习4#22",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS前端布局控制",
          "stem": "在WEB前端开发中，常用于控制页面布局的CSS属性包含以下哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "position",
                      "explain": "`position` 指定元素的定位模式（如 `relative`、`absolute`），直接控制元素空间坐标布局。"
                },
                {
                      "id": "B",
                      "text": "margin",
                      "explain": "`margin` 设置盒模型外边距，用于控制相邻模块间的排布距离及定宽块级元素的水平居中对齐。"
                },
                {
                      "id": "C",
                      "text": "font-size",
                      "explain": "`font-size` 指定文本字体的字号尺寸，属于文字排版外观样式而非控制页面盒子排布结构的布局属性。"
                },
                {
                      "id": "D",
                      "text": "display",
                      "explain": "`display` 指定元素的显示框模型（如 `flex` 弹性布局、`grid` 网格布局），是页面结构布局的核心属性。"
                },
                {
                      "id": "E",
                      "text": "color",
                      "explain": "`color` 设置文本的前景渲染颜色，仅改变文字视觉色彩而不影响盒模型的几何尺寸或页面空间排布。"
                }
          ],
          "answer": [
                "A",
                "B",
                "D"
          ],
          "explanation": "Web 前端中控制页面结构排布与定位的核心 CSS 布局属性包括 **`display`**、**`position`**、**`margin`**、**`padding`**、**`float`**、**`flex`** 与 **`grid`** 系列；`font-size`、`color` 属于文本与字体视觉外观属性。",
          "variantTip": "**同类考法举一反三**：注意常规流垂直 `margin` 两大特性：① 上下相邻块级元素的垂直外边距会发生**折叠（取较大值而非相加）**；② 父级无上边框/内边距且未触发 BFC 时，首子元素 `margin-top` 会穿透父级。"
    },
    {
          "id": 110,
          "origNo": "练习4#23",
          "type": "multiple",
          "score": 1.0,
          "category": "JS闭包与作用域链",
          "stem": "在JavaScript中，下列关于闭包的描述正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "闭包只能在全局作用域中创建",
                      "explain": "闭包并非只能在全局作用域创建，实际开发中通常是在嵌套的外层函数作用域或模块内部定义并返回而形成。"
                },
                {
                      "id": "B",
                      "text": "闭包无法访问函数内的局部变量",
                      "explain": "闭包的核心特性恰恰是突破外层函数执行完毕的限制，使内层函数依然能够持续访问并读写外层函数的局部变量。"
                },
                {
                      "id": "C",
                      "text": "闭包的作用域链包含外层函数的变量对象",
                      "explain": "闭包函数在定义时会将外层函数的变量对象（现代规范为词法环境）持久保留在自身的作用域链中。"
                },
                {
                      "id": "D",
                      "text": "闭包是指有权访问另一个函数作用域中变量的函数",
                      "explain": "根据红宝书与 MDN 经典定义，闭包是指有权访问另一个（外层）函数词法作用域中变量的函数。"
                },
                {
                      "id": "E",
                      "text": "闭包会导致内存泄漏问题",
                      "explain": "表述过于绝对：闭包按需保留变量属于正常内存驻留，仅在滥用且未清理全局或事件引用时才可能引发内存泄漏。"
                }
          ],
          "answer": [
                "C",
                "D"
          ],
          "explanation": "**闭包（Closure）**是指**有权访问另一个函数作用域中变量的函数**，底层通过内层函数作用域链持久引用外层函数的词法环境（变量对象）实现；现代引擎采用标记-清除垃圾回收，正常释放引用的闭包会自动回收，不会必然导致内存泄漏。",
          "variantTip": "**同类考法举一反三**：闭包三大高频实战场景：私有变量模块化封装、函数柯里化、防抖（`debounce`）与节流（`throttle`）保存定时器状态；经典 `for(var i=0;...)` 异步陷阱可用 `let` 或闭包解决。",
          "typoNote": "区分“正常内存驻留”与“内存泄漏”：现代 JS 引擎通过标记-清除自动回收不再可达的闭包；仅当未清理全局变量引用、未解绑 DOM 监听器或早期 IE 循环引用时才可能发生内存泄漏，故断言“闭包会导致内存泄漏”不严谨。"
    },
    {
          "id": 111,
          "origNo": "练习4#24",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS弹性主轴属性",
          "stem": "CSS Flex布局中，以下哪些属于主轴方向属性？",
          "options": [
                {
                      "id": "A",
                      "text": "justify-content",
                      "explain": "`justify-content` 定义弹性子项在主轴上的对齐与空间分配（如 `center`）。"
                },
                {
                      "id": "B",
                      "text": "flex-direction",
                      "explain": "`flex-direction` 直接决定主轴的延伸方向（如 `row`、`column`），属于核心主轴定义属性。"
                },
                {
                      "id": "C",
                      "text": "flex-wrap",
                      "explain": "`flex-wrap` 控制单行排不下时是否换行及多行沿交叉轴堆叠的方向，不属于主轴方向或主轴对齐属性。"
                },
                {
                      "id": "D",
                      "text": "align-items",
                      "explain": "`align-items` 定义弹性子项在交叉轴（与主轴垂直）上的单行对齐方式，属于交叉轴属性而非主轴属性。"
                },
                {
                      "id": "E",
                      "text": "align-content",
                      "explain": "`align-content` 定义多行弹性布局中多根轴线在交叉轴方向上的整体对齐分布，同样属于交叉轴属性。"
                }
          ],
          "answer": [
                "A",
                "B"
          ],
          "explanation": "CSS Flex 双轴模型中，直接控制**主轴（Main Axis）方向与主轴排布**的属性为 **`flex-direction`**（定义主轴方向）和 **`justify-content`**（定义主轴对齐）；`align-items`、`align-content`、`align-self` 均作用于**交叉轴**。",
          "variantTip": "**同类考法举一反三**：设 `flex-direction: column` 时主轴变为**垂直方向**，此时垂直居中用 `justify-content: center`，水平居中互换为 `align-items: center`！"
    },
    {
          "id": 112,
          "origNo": "练习4#25",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS选择器优先级",
          "stem": "下列关于CSS选择器优先级的描述，正确的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "继承样式优先级高于直接样式",
                      "explain": "继承样式没有自身特异度权重，优先级低于任何直接命中元素的规则（甚至低于零权重的通配符 `*`）。"
                },
                {
                      "id": "B",
                      "text": "ID选择器优先级低于类选择器",
                      "explain": "ID 选择器权重 `(0,1,0,0)` 高于类选择器 `(0,0,1,0)`，再多类选择器叠加也无法超越 ID。"
                },
                {
                      "id": "C",
                      "text": "类选择器优先级高于元素选择器",
                      "explain": "类选择器（权重 `(0,0,1,0)`）的特异度优先级高于元素/标签选择器（权重 `(0,0,0,1)`）。"
                },
                {
                      "id": "D",
                      "text": "通用选择器*优先级最低",
                      "explain": "通用（通配符）选择器 `*` 的特异度权重为 `(0,0,0,0)`，在所有直接匹配元素的选择器中优先级最低。"
                },
                {
                      "id": "E",
                      "text": "内联样式优先级高于外部样式表",
                      "explain": "常规层叠规则（不含 `!important`）下，`style` 内联样式权重高于外部与内部样式表选择器。"
                }
          ],
          "answer": [
                "C",
                "D",
                "E"
          ],
          "explanation": "CSS 常规优先级从高到低依次为：**`!important` > 内联样式 `style` `(1,0,0,0)` > ID 选择器 `(0,1,0,0)` > 类/伪类/属性选择器 `(0,0,1,0)` > 元素/伪元素选择器 `(0,0,0,1)` > 通配符 `*` `(0,0,0,0)` > 继承样式**；同权重下后声明覆盖先声明。",
          "variantTip": "**同类考法举一反三**：现代逻辑伪类权重——`:where()` 权重恒为 **`0`**；`:is()` 与 `:not()` 自身无权重，取括号内**最高那一项选择器**的权重（如 `:not(#id)` 等同 ID）。"
    },
    {
          "id": 113,
          "origNo": "练习4#26",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML表单控件标签",
          "stem": "在HTML中，以下哪些标签用于实现表单功能？",
          "options": [
                {
                      "id": "A",
                      "text": "p",
                      "explain": "`<p>` 是用于展示静态自然段文本的段落排版标签，不具备任何用户输入采集或表单数据提交功能。"
                },
                {
                      "id": "B",
                      "text": "input",
                      "explain": "`<input>` 是最核心的表单输入控件标签，通过 `type` 属性可实现文本框、密码框、单选、复选等多种输入。"
                },
                {
                      "id": "C",
                      "text": "button",
                      "explain": "`<button>` 是按钮控件标签，置于 `<form>` 内默认 `type=\"submit\"`，点击可触发表单提交。"
                },
                {
                      "id": "D",
                      "text": "div",
                      "explain": "`<div>` 是通用的块级布局容器标签，本身没有任何表单语义，也不会随表单提交任何键值对数据。"
                },
                {
                      "id": "E",
                      "text": "form",
                      "explain": "`<form>` 是表单区域的根容器标签，用于包裹表单控件并通过 `action`、`method` 统一管理数据提交。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "HTML 表单核心标签包括容器 **`<form>`** 以及输入与交互控件 **`<input>`**、**`<button>`**、**`<select>`/`<option>`**、**`<textarea>`**、**`<label>`** 和分组标签 `<fieldset>`/`<legend>`；`<p>` 与 `<div>` 为普通文本和布局标签。",
          "variantTip": "**同类考法举一反三**：表单提交两大考点：① 控件须设 **`name` 属性**才会随表单提交数据（仅设 `id` 不提交）；② `<form>` 内普通按钮须写 `type=\"button\"` 防误触发提交。"
    },
    {
          "id": 114,
          "origNo": "练习4#27",
          "type": "multiple",
          "score": 1.0,
          "category": "CSS布局与弹性子项",
          "stem": "CSS中，以下哪些属性可用于控制元素布局？",
          "options": [
                {
                      "id": "A",
                      "text": "font-size",
                      "explain": "`font-size` 用于设置文字的字号大小，属于字体排版渲染属性，不用于控制页面容器与子元素的布局结构。"
                },
                {
                      "id": "B",
                      "text": "margin",
                      "explain": "`margin` 用于控制盒模型外边距，调节相邻元素间距或利用 `auto` 分配水平剩余空间，属于常用布局属性。"
                },
                {
                      "id": "C",
                      "text": "color",
                      "explain": "`color` 用于设置元素内文本的前景颜色，属于纯视觉色彩样式属性，不参与元素的位置与尺寸布局控制。"
                },
                {
                      "id": "D",
                      "text": "display",
                      "explain": "`display` 用于定义元素的显示框类型及内部布局模式（如 `block`、`flex`、`grid`），是布局控制核心入口。"
                },
                {
                      "id": "E",
                      "text": "flex",
                      "explain": "`flex` 是弹性子项简写属性（含 `flex-grow`、`flex-shrink` 等），控制子项主轴空间伸缩布局。"
                }
          ],
          "answer": [
                "B",
                "D",
                "E"
          ],
          "explanation": "控制元素布局的 CSS 属性包括盒模型空间属性（**`margin`**、`padding`、`width`）、显示框与格式化上下文（**`display`**）、定位浮动（`position`、`float`）及弹性/网格属性（**`flex`**、`grid`）；`font-size` 和 `color` 属文本字体外观属性。",
          "variantTip": "**同类考法举一反三**：必背 `flex` 展开值——`flex: 1` 即 **`1 1 0%`**（等比瓜分空间），`flex: auto` 即 `1 1 auto`，默认 `initial` 即 **`0 1 auto`**。"
    },
    {
          "id": 115,
          "origNo": "练习4#28",
          "type": "multiple",
          "score": 1.0,
          "category": "HTML5语义化结构",
          "stem": "在HTML5中，下列属于语义化标签的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "<span>",
                      "explain": "`<span>` 是传统的无语义行内通用包裹标签，仅用于对局部文字应用样式，不具备任何文档结构语义。"
                },
                {
                      "id": "B",
                      "text": "<div>",
                      "explain": "`<div>` 是传统的无语义块级通用分组容器标签，仅用于样式布局划分，无法向浏览器表达内容语义角色。"
                },
                {
                      "id": "C",
                      "text": "<article>",
                      "explain": "`<article>` 是 HTML5 语义化标签，代表页面中独立完整、可脱离上下文单独分发复用的内容块（如博文）。"
                },
                {
                      "id": "D",
                      "text": "<header>",
                      "explain": "`<header>` 是 HTML5 语义化标签，代表整个页面或独立章节区块（如 `<article>`）的页眉标题与引导区。"
                },
                {
                      "id": "E",
                      "text": "<footer>",
                      "explain": "`<footer>` 是 HTML5 语义化标签，代表整个页面或章节区块底部的页脚区（常含署名、版权与相关链接）。"
                }
          ],
          "answer": [
                "C",
                "D",
                "E"
          ],
          "explanation": "HTML5 语义化标签以见名知意的标签准确描述文档结构角色，常见有 **`<article>`**、**`<header>`**、**`<footer>`**、**`<nav>`**、**`<main>`**、**`<section>`**、**`<aside>`** 等；`<div>` 与 `<span>` 属于无语义通用容器。",
          "variantTip": "**同类考法举一反三**：辨析语义边界——脱离页面仍可独立成篇分发（如博文、新闻）用 `<article>`；按主题划分带标题章节用 `<section>`；纯为布局写样式而无语义用 `<div>`。"
    },
    {
          "id": 116,
          "origNo": "练习4#29",
          "type": "multiple",
          "score": 1.0,
          "category": "Web前端核心技术",
          "stem": "在WEB程序设计中，以下哪些属于前端核心技术？",
          "options": [
                {
                      "id": "A",
                      "text": "Python",
                      "explain": "Python 是常用于服务端后端、人工智能与数据分析的编程语言，浏览器无法在客户端原生直接执行 Python。"
                },
                {
                      "id": "B",
                      "text": "javascript",
                      "explain": "JavaScript 是浏览器原生支持的脚本语言，作为前端行为层核心技术，负责动态交互、DOM 更新与异步通信。"
                },
                {
                      "id": "C",
                      "text": "css",
                      "explain": "CSS（层叠样式表）是前端表现层核心技术，负责控制网页的视觉外观、色彩字体、响应式布局与动画效果。"
                },
                {
                      "id": "D",
                      "text": "Java",
                      "explain": "Java 是运行在 JVM 上的静态强类型后端与企业级编程语言（与 JavaScript 无血缘关系），不属于前端核心技术。"
                },
                {
                      "id": "E",
                      "text": "Html",
                      "explain": "HTML（超文本标记语言）是前端结构层基石技术，负责搭建网页文档的骨架结构、内容组织与语义化标记。"
                }
          ],
          "answer": [
                "B",
                "C",
                "E"
          ],
          "explanation": "Web 前端标准技术栈由**三大核心技术**构成：**HTML**（结构层，定义页面内容与语义）、**CSS**（表现层，定义视觉样式与布局）和 **JavaScript**（行为层，定义动态交互与逻辑）；Python 与 Java 主要用于服务端后端开发。",
          "variantTip": "**同类考法举一反三**：遵循前端“结构、表现、行为相分离”原则——HTML 专注语义结构，CSS 以外部样式表独立管理布局外观，JS 用 `addEventListener` 非侵入式绑定事件，避免耦合内联样式与 `onclick`。"
    },
    {
          "id": 117,
          "origNo": "练习4#30",
          "type": "multiple",
          "score": 1.0,
          "category": "JS实现DOM操作",
          "stem": "以下哪些操作可通过JavaScript实现DOM操作？",
          "options": [
                {
                      "id": "A",
                      "text": "修改CSS样式",
                      "explain": "通过 DOM 元素的 `style` 或 `classList` 动态修改行内样式与类名，属于典型 DOM 样式操作。"
                },
                {
                      "id": "B",
                      "text": "创建新DOM元素",
                      "explain": "调用 `document.createElement()` 创建节点并配合 `append()` 挂载，属标准 DOM 操作。"
                },
                {
                      "id": "C",
                      "text": "修改DOM元素内容",
                      "explain": "通过读写元素的 `textContent`、`innerHTML` 或表单 `value` 更新内容，属于核心 DOM 操作。"
                },
                {
                      "id": "D",
                      "text": "定义变量存储数据",
                      "explain": "使用 `let`、`const` 声明变量存储数据属于 ECMAScript 核心基础语法，不涉及 DOM 文档树节点。"
                },
                {
                      "id": "E",
                      "text": "发送HTTP请求",
                      "explain": "使用 `fetch()` 或 `XMLHttpRequest` 发送请求属网络通信 Web API，并非 DOM 节点操作。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C"
          ],
          "explanation": "浏览器端 JavaScript 由 **ECMAScript**（核心语法）、**DOM（文档对象模型）**与 **BOM / Web APIs** 组成；其中 **DOM 操作**专门针对 HTML 文档树节点的查询、**创建增删**、**内容修改**、**属性/CSS 样式修改**及事件监听。",
          "variantTip": "**同类考法举一反三**：对比 `textContent` 与 `innerHTML`——前者仅作纯文本写入，性能好且天然防 **XSS 攻击**；后者会解析 HTML 标签，直接拼接用户输入易引发 XSS 漏洞！"
    },
    {
          "id": 118,
          "origNo": "练习4#31",
          "type": "multiple",
          "score": 1.0,
          "category": "JS原始与引用类型",
          "stem": "下列属于JavaScript基本数据类型的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "Object",
                      "explain": "`Object` 是复杂结构数据的基类，按引用地址访问堆内存空间，属于引用数据类型而非基本数据类型。"
                },
                {
                      "id": "B",
                      "text": "Boolean",
                      "explain": "`Boolean`（布尔型）仅含 `true` 与 `false` 两个逻辑值，值不可变且按值直接存储，属于 JS 基本数据类型。"
                },
                {
                      "id": "C",
                      "text": "Array",
                      "explain": "`Array`（数组）是有序集合容器，原型链继承自 `Object.prototype`，属于引用数据类型而非基本数据类型。"
                },
                {
                      "id": "D",
                      "text": "Number",
                      "explain": "`Number`（数值型）基于 IEEE 754 双精度浮点数表示整数与小数，按值存储访问，属于 JS 基本数据类型。"
                },
                {
                      "id": "E",
                      "text": "String",
                      "explain": "`String`（字符串型）表示 UTF-16 不可变文本序列，按值比较与传递，属于 JavaScript 基本数据类型。"
                }
          ],
          "answer": [
                "B",
                "D",
                "E"
          ],
          "explanation": "JavaScript 数据类型分为两类：**7 种基本（原始）数据类型**（**`Boolean`**、**`Number`**、**`String`**、`Undefined`、`Null`、`Symbol`、`BigInt`，赋值为值拷贝）与**引用数据类型**（统称 `Object`，含普通对象、数组 `Array`、函数 `Function` 等，赋值为地址拷贝）。",
          "variantTip": "**同类考法举一反三**：基本类型赋值改副本不影响原值；引用类型 `let x = y; x.push(1);` 因共享堆内存地址会同步改变原数组（浅拷贝可用 `[...y]` 或 `y.slice()`）。"
    },
    {
          "id": 119,
          "origNo": "练习4#32",
          "type": "multiple",
          "score": 1.0,
          "category": "JS异步编程机制",
          "stem": "在WEB程序设计中，下列属于JavaScript异步处理方式的有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "同步for循环",
                      "explain": "同步 `for` 循环在主线程调用栈中连续顺序执行，结束前一直占用线程，属于典型同步控制流而非异步处理。"
                },
                {
                      "id": "B",
                      "text": "alert()弹窗",
                      "explain": "`alert()` 警告弹窗会同步挂起并彻底阻塞 JS 主线程执行与页面渲染，直至用户点击确定，属于同步阻塞调用。"
                },
                {
                      "id": "C",
                      "text": "async/await",
                      "explain": "`async/await` 是 ES2017 基于 `Promise` 的异步语法糖，能以同步书写结构非阻塞地等待异步任务完成。"
                },
                {
                      "id": "D",
                      "text": "回调函数",
                      "explain": "回调函数（如传入 `setTimeout` 或异步请求完成后的回调）是 JavaScript 最基础、最传统的异步处理方式。"
                },
                {
                      "id": "E",
                      "text": "Promise",
                      "explain": "`Promise` 是 ES6 异步状态容器，通过链式 `.then()` 管理异步结果并避免回调地狱。"
                }
          ],
          "answer": [
                "C",
                "D",
                "E"
          ],
          "explanation": "JavaScript 依靠**事件循环（Event Loop）**实现非阻塞异步编程，核心异步处理方式包括**回调函数（Callback）**、**`Promise` 对象**以及 **`async/await` 异步函数**；同步 `for` 循环与模态弹窗 `alert()` 均会同步阻塞主线程。",
          "variantTip": "**同类考法举一反三**：事件循环执行顺序——同步代码跑完后，每次**先清空全部微任务**（`Promise.then`、`await` 后续代码），再取出**一个宏任务**（`setTimeout`）执行！"
    },
    {
          "id": 120,
          "origNo": "练习4#33",
          "type": "multiple",
          "score": 1.0,
          "category": "Web前端性能优化",
          "stem": "以下哪些属于WEB前端性能优化的常用手段？",
          "options": [
                {
                      "id": "A",
                      "text": "减少HTTP请求次数",
                      "explain": "减少 HTTP 请求次数（如合并小图标为 SVG 雪碧图、复用强缓存与协商缓存）可显著降低网络往返延迟开销。"
                },
                {
                      "id": "B",
                      "text": "使用模块化加载资源",
                      "explain": "使用模块化组织并结合动态 `import()` 按需懒加载、代码分割与 Tree-Shaking，可大幅削减首屏资源加载体积。"
                },
                {
                      "id": "C",
                      "text": "使用CDN资源",
                      "explain": "使用 CDN（内容分发网络）可将静态资源分发至离用户最近的边缘节点，显著加快资源下载并减轻源站负载。"
                },
                {
                      "id": "D",
                      "text": "增加页面图片大小",
                      "explain": "增大图片体积会严重拖慢网络下载与图像解码耗时，正确做法是压缩图片、采用 WebP/AVIF 格式及图片懒加载。"
                },
                {
                      "id": "E",
                      "text": "压缩CSS和JS文件",
                      "explain": "压缩 CSS 和 JS 文件（构建期 Minify 配合传输期 Gzip/Brotli 压缩）能大幅缩减静态资源的网络传输字节数。"
                }
          ],
          "answer": [
                "A",
                "B",
                "C",
                "E"
          ],
          "explanation": "Web 前端性能优化常用手段涵盖：**减少 HTTP 请求**、**压缩 CSS/JS 静态资源**、**使用 CDN 边缘加速**、**模块化按需加载与代码分割**、图片压缩转 WebP 与懒加载（`loading=\"lazy\"`）、合理配置 HTTP 缓存以及渲染端防抖节流与减少重排。",
          "variantTip": "**同类考法举一反三**：对比 `\u003cscript>` 异步属性——**`defer`** 并行下载、等 HTML 解析完按书写顺序执行；**`async`** 下载完立即中断解析并执行，多脚本顺序不固定！"
    },
    {
          "id": 121,
          "origNo": "练习4#34",
          "type": "multiple",
          "score": 1.0,
          "category": "JS数组遍历高阶方法",
          "stem": "在JavaScript中，可用于遍历数组的方法有哪些？",
          "options": [
                {
                      "id": "A",
                      "text": "map()",
                      "explain": "`map()` 依次遍历数组每个元素执行回调，并将每次回调返回值组装成一个等长的新数组返回（不改原数组）。"
                },
                {
                      "id": "B",
                      "text": "prompt()",
                      "explain": "`prompt()` 是 `window` 对象提供的模态输入对话框方法，用于同步获取用户输入文本，与数组遍历无关。"
                },
                {
                      "id": "C",
                      "text": "forEach()",
                      "explain": "`forEach()` 按索引升序为数组每个元素执行一次回调函数，常用于执行遍历副作用，返回值恒为 `undefined`。"
                },
                {
                      "id": "D",
                      "text": "filter()",
                      "explain": "`filter()` 依次遍历数组每个元素执行断言回调，将所有返回真值的元素筛选收集为一个新数组返回。"
                },
                {
                      "id": "E",
                      "text": "alert()",
                      "explain": "`alert()` 是 `window` 对象提供的模态警告框方法，仅用于弹出纯文本提示框，不具备任何数组遍历能力。"
                }
          ],
          "answer": [
                "A",
                "C",
                "D"
          ],
          "explanation": "JavaScript 常用数组遍历迭代高阶方法包括 **`forEach()`**、**`map()`**、**`filter()`**、`reduce()`、`some()`、`every()`、`find()`、`findIndex()`；而 `alert()`、`prompt()`、`confirm()` 均属于 BOM `window` 模态弹窗方法。",
          "variantTip": "**同类考法举一反三**：遍历返回值对比——`forEach()` 返 `undefined` 且不可 `break`；`map()` 返等长新数组；`filter()` 返子集新数组；`some()`/`every()` 返布尔值可短路。"
    },
    {
          "id": 122,
          "origNo": "练习1#40",
          "type": "judge",
          "category": "CSS层叠与继承",
          "score": 0.5,
          "stem": "在CSS中，子元素的样式会自动继承父元素的所有样式属性",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "误把字体颜色等文本属性的可继承性推广到了全部CSS属性；若边框和宽高也自动继承，每个嵌套子标签都会重复套边框导致布局崩溃。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：CSS仅允许字体、字号、文本颜色、行高等外观排印类属性默认继承，盒模型与定位布局属性默认均不继承。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 CSS 中，子元素只会默认继承父元素的**文本、字体与列表相关属性**（如 `color`、`font-size`、`font-family`、`line-height`、`text-align`、`visibility` 等）；而**盒模型、背景、定位与布局类属性**（如 `width`、`height`、`margin`、`padding`、`border`、`background`、`position`）默认**不会自动继承**。正确表述应为：“子元素仅自动继承父元素的部分可继承属性（如文本与字体样式），而非所有属性”。",
          "variantTip": "**同类考法举一反三**：期末高频细节陷阱——① 就算父元素设了 `color: red`，子元素 **`<a>` 超链接的文字颜色默认也不会变红**（因为浏览器默认样式表给 `a` 标签显式指定了蓝色，覆盖了继承值，需直接对 `a` 选择器设色）；② 若确实想强制某个不可继承属性（如 `border`）继承父级，可显式写关键字 **`border: inherit;`**。"
    },
    {
          "id": 123,
          "origNo": "练习1#41",
          "type": "judge",
          "category": "CSS伪类选择器",
          "score": 0.5,
          "stem": "在CSS中，伪类选择器:hover可用于为元素设置鼠标悬停时的样式",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：:hover是CSS标准动态交互伪类选择器，专门匹配用户鼠标指针悬停在元素上方时的状态以触发样式反馈。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "可能将悬停伪类:hover与鼠标按下未松开时的激活伪类:active或输入框获得焦点时的:focus记混了。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。CSS 伪类选择器 **`:hover`** 用于选择鼠标指针浮动悬停在其上的元素（不仅可用于 `<a>` 超链接，也可用于 `<button>`、`<div>`、`<tr>` 等任意 HTML 元素），常配合 `transition` 实现按钮变色或卡片微浮起动效。",
          "variantTip": "**同类考法举一反三**：当同时为 `<a>` 链接定义四种状态伪类时，必须严格遵守经典的 **LVHA（LoVe HAte）书写顺序**：**`:link`**（未访问）→ **`:visited`**（已访问）→ **`:hover`**（鼠标悬停）→ **`:active`**（鼠标按下瞬间）。因为这四个伪类权重完全相同，若把 `:hover` 写在 `:visited` 前面，访问过的链接悬停样式就会被覆盖失效！另外注意区分单冒号**伪类**（`:hover`、`:first-child`，表状态）与双冒号**伪元素**（`::before`、`::after`，创建虚拟子元素）。"
    },
    {
          "id": 124,
          "origNo": "练习1#42",
          "type": "judge",
          "category": "HTML图像标签",
          "score": 0.5,
          "stem": "Html的img元素的src属性用于指定图片的路径",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：<img>标签通过核心属性src（source缩写）指定待加载图像的相对路径、绝对路径或Base64数据地址。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "可能把图像标签指定路径用的src属性与超链接<a>或样式表<link>指定目标地址用的href属性搞混了。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。HTML 的 **`<img>`** 元素是自闭合空元素，必须通过 **`src`** 属性指定所嵌入图片文件的 URL 地址（支持相对路径如 `./images/banner.jpg`、完整的 `https://` 绝对 URL 或 `data:image/...` Base64 内联编码）。",
          "variantTip": "**同类考法举一反三**：复习 `<img>` 四大核心属性——① **`src`**：指定图片路径（必填）；② **`alt`**：图片加载失败时的替代文本及读屏/SEO 描述（强烈建议必填）；③ **`title`**：鼠标**悬停**在图片上时弹出的气泡提示文字（切勿与 `alt` 混淆！）；④ **`loading=\"lazy\"`**：HTML5 原生图片懒加载属性，滚动到视口附近才请求图片。"
    },
    {
          "id": 125,
          "origNo": "练习1#43",
          "type": "judge",
          "category": "CSS基础选择器",
          "score": 0.5,
          "stem": "在CSS中，通配选择器*仅能用于选择页面中的所有文本节点",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "混淆了DOM树中的“元素节点”与“纯文本节点”，CSS选择器匹配的目标是HTML元素标签（及伪元素），无法直接单独选中纯文本节点。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：CSS通配选择器*匹配的是文档中所有的HTML元素节点（如html、body、div、p等），绝非仅匹配文本节点。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 CSS 中，**通配选择器 `*`** 用于匹配页面中的**所有 HTML 元素节点**（常用于重置默认内外边距，如 `* { margin: 0; padding: 0; box-sizing: border-box; }`）。CSS 选择器本身操作的是元素框，并不直接以裸文本节点为匹配目标（注意 `*` 默认也不自动包含 `::before` / `::after` 伪元素）。",
          "variantTip": "**同类考法举一反三**：注意通配选择器 `*` 的**优先级权重为 `0`（`(0, 0, 0)`）**——虽然它权重最低，能被任何标签选择器（如 `p`）覆盖，但它属于“直接选中每个子元素”，因此**高于从父元素继承来的样式**（继承没有自身权重）！例如父级 `div { color: red; }` 遇到全局 `* { color: black; }` 时，内部 `<p>` 会因为被 `*` 直接命中而显示黑色而非继承红色。"
    },
    {
          "id": 126,
          "origNo": "练习1#44",
          "type": "judge",
          "category": "HTML元素嵌套规则",
          "score": 0.5,
          "stem": "Html的p元素内部可以直接嵌套另一个p元素",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "误以为所有块级标签都能像<div>一样任意嵌套其他块级标签，忽略了HTML5规范对段落标签内容模型的严格限制。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：<p>的内容模型仅允许包含行内短语元素（如span、a、strong、img），遇到嵌套的<p>或<div>浏览器会自动提前闭合前一个<p>。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。根据 W3C HTML5 规范，段落标签 **`<p>`** 的内容模型仅允许包含**短语内容（Phrasing Content，即常规行内元素与纯文本）**，严禁嵌套另一个 `<p>` 或 `<div>`、`<h1>`~`<h6>`、`<ul>` 等块级元素。若源码硬写 `<p>外<p>内</p></p>`，浏览器解析器会在遇到第二个 `<p>` 前**强制隐式闭合**第一个 `<p>`，还在末尾留下一个多余的空 `<p></p>`。",
          "variantTip": "**同类考法举一反三**：期末最爱考的两大**HTML 非法嵌套铁律**——① **`<p>` 标签内不能套任何块级标签**（含 `<p>`、`<div>`、`<table>`、`<ul>`），同样 `<h1>`~`<h6>` 标题内也不能套块级标签；② **`<a>` 超链接内严禁嵌套另一个 `<a>` 或 `<button>` 等可交互控件**（HTML5 允许 `<a>` 包裹整个块级卡片 `<div>`，但前提是里面不能再有别的链接或按钮）。"
    },
    {
          "id": 127,
          "origNo": "练习1#45",
          "type": "judge",
          "category": "CSS基础选择器",
          "score": 0.5,
          "stem": "在CSS中，使用类选择器时需要在选择符前加#符号",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "把ID选择器的井号（#）前缀与类选择器的英文句点（.）前缀张冠李戴了，这是初学者最常见的符号混淆。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：CSS中类选择器必须以英文圆点（.类名）开头，而以井号（#标识名）开头的是ID选择器。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 CSS 中，**类选择器（Class Selector）**对应 HTML 的 `class` 属性，选择符前必须加**英文圆点 `.`**（如 `.card { ... }`）；而在选择符前加 **`#` 符号**的是 **ID 选择器**（对应 HTML 的 `id` 属性，如 `#navbar { ... }`）。",
          "variantTip": "**同类考法举一反三**：速记 CSS 基础选择器前缀符号全集——**`.`** 是类选择器（`.btn`），**`#`** 是 ID 选择器（`#app`），**无前缀字母**是元素/标签选择器（`div`），**`*`** 是通配选择器，**`[attr]`** 是属性选择器（`[type=\"text\"]`），**`>`** 是直接子代组合器（`ul > li`），**空格**是全部后代组合器（`ul li`），**`+`** 是紧邻兄弟选择器，**`~`** 是后续通用兄弟选择器。"
    },
    {
          "id": 128,
          "origNo": "练习1#46",
          "type": "judge",
          "category": "CSS盒模型",
          "score": 0.5,
          "stem": "在CSS中，使用margin属性可以设置元素内部与内容之间的间距",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "颠倒了盒模型内外边距的概念：把元素边框外部与其他相邻元素之间的外边距（margin）错记成了边框内部的内边距（padding）。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：设置元素边框内部与内容区域之间间距的属性是padding（内边距），而margin（外边距）控制的是边框外部与其他元素的距离。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 CSS 盒模型中，由内向外依次为：**内容区（`content`）→ 内边距（`padding`）→ 边框（`border`）→ 外边距（`margin`）**。其中设置元素边框内部与内容之间缓冲间距的是 **`padding`**（且背景色/背景图默认会铺满 `padding` 区）；而 **`margin`** 控制的是盒子边框外部与相邻元素之间的透明间距。",
          "variantTip": "**同类考法举一反三**：盒模型期末两大必考深水区——① **`box-sizing` 尺寸计算**：默认 **`content-box`**（标准盒模型）下元素总占宽 = `width + 左右padding + 左右border`；设为 **`border-box`**（怪异/IE 盒模型，现代开发推荐）后，`padding` 和 `border` 会向内挤压，元素总占宽严格等于设定的 `width`！② **`margin` 塌陷（合并）**：常规文档流中**垂直相邻**的两个块级盒子，上下 `margin` 不会相加而是**取两者较大值**（水平 `margin` 永不合并）。"
    },
    {
          "id": 129,
          "origNo": "练习1#47",
          "type": "judge",
          "category": "HTML块级与行内",
          "score": 0.5,
          "stem": "Html的div元素默认是行内元素，无法设置宽高",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "把典型块级容器<div>与典型行内容器<span>的特性彻底记反了；无法直接设宽高且同行排列的是<span>而非<div>。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：<div>默认是标准块级元素（display: block），独占一行且完全支持直接设置width、height及四个方向的内外边距。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。HTML 的 **`<div>`** 元素默认是典型的**块级元素（`display: block`）**，其特点是默认独占一行、宽度默认撑满父容器，且**可以直接设置 `width` 和 `height`**。默认属于行内元素（`display: inline`）且无法直接设置宽高的无语义容器是 **`<span>`**。",
          "variantTip": "**同类考法举一反三**：全面对比三种核心显示框类型——① **块级 `block`**（`div`、`p`、`h1`~`h6`、`ul`、`li`）：独占一行，宽高与四向 `margin`/`padding` 全生效；② **行内 `inline`**（`span`、`a`、`strong`、`em`）：同行排列，**`width`/`height` 无效**，且**垂直方向 `margin-top`/`margin-bottom` 无效**（仅水平 `margin` 生效）；③ **行内块 `inline-block`**（或如替换元素 `img`、`input`、`button`）：**既能同行排列，又能自由设置宽高**！"
    },
    {
          "id": 130,
          "origNo": "练习1#48",
          "type": "judge",
          "category": "CSS引入方式",
          "score": 0.5,
          "stem": "在Html中，所有CSS样式都只能通过外部样式表引入",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "将工程规范推荐的“结构与样式分离（优先用外部样式表）”误当成了HTML语法层面的唯一强制途径。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：HTML支持外部样式表（<link>）、内部嵌入样式表（<style>）和元素行内样式（style属性）三种原生CSS使用方式。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。虽然大型项目出于可维护性与多页缓存复用考虑**最推荐使用外部样式表**，但 HTML 标准共支持 **3 种基本 CSS 引入方式**：① **外部样式表**：在 `<head>` 中用 `<link rel=\"stylesheet\" href=\"app.css\">` 引入；② **内部（嵌入式）样式表**：在 `<head>` 中编写 `<style>...</style>` 标签；③ **行内（内联）样式**：直接在 HTML 标签上写 `style=\"color: blue;\"` 属性（此外 CSS 内还可用 `@import`）。",
          "variantTip": "**同类考法举一反三**：期末常考 **`<link>` 与 `@import` 引入外部样式的区别**——① **归属**：`<link>` 是 HTML 标签，还可定义网站图标 `rel=\"icon\"`；`@import` 是纯 CSS 语法规则（必须写在样式表最开头）；② **加载时机**：`<link>` 与页面 HTML **并行下载**渲染更快，而 `@import` 往往要等页面加载后再串行请求易产生样式闪烁；③ **DOM 控制**：JavaScript 可方便地动态创建或切换 `<link>` 元素进行换肤，无法直接作为 DOM 节点操作 `@import`。"
    },
    {
          "id": 131,
          "origNo": "练习1#49",
          "type": "judge",
          "category": "HTML表格样式",
          "score": 0.5,
          "stem": "Html表格的table元素默认带有边框，无需额外设置",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "可能平时习惯看到办公软件如Word或Excel插入的表格自带网格线，误以为浏览器渲染裸<table>标签也会默认画出边框。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：HTML的<table>、<th>、<td>在浏览器默认样式下均无可见边框，必须通过CSS的border属性显式设置。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在浏览器默认渲染样式中，原生 **`<table>`** 及其单元格 `<th>`、`<td>` **默认没有任何可见边框**（仅按行列对齐排布内容）。若要显示现代美观的单线表格边框，需通过 CSS 为 `table, th, td` 显式设置 `border: 1px solid #ccc;`（早期 HTML4 虽有已废弃的 `border=\"1\"` 属性，但同样需额外设置而非默认自带）。",
          "variantTip": "**同类考法举一反三**：写 CSS 表格边框必考属性 **`border-collapse: collapse;`**！如果只给 `table, th, td` 加 `border: 1px solid #333;`，相邻单元格之间会出现难看的**双线空隙**（因为默认是 `border-collapse: separate`）；在 `table` 上加上 **`border-collapse: collapse;`** 即可将相邻边框合并为干净利落的**细单线表格**！"
    },
    {
          "id": 132,
          "origNo": "练习1#50",
          "type": "judge",
          "category": "HTML超链接",
          "score": 0.5,
          "stem": "Html的a元素的target属性设置为_blank时，会在新窗口打开链接",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：<a>标签的target属性默认值为_self（当前页打开），设为_blank时会指示浏览器在全新的标签页或窗口中打开目标链接。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "注意target属性值前面的下划线_不是拼写错误，_blank正是HTML标准规定的新建空白浏览上下文关键字（切勿漏写下划线）。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。HTML 超链接 **`<a>`** 标签的 `target` 属性用于指定在何处打开链接文档：默认值为 **`_self`**（在当前窗口/标签页原地跳转），设置为 **`_blank`** 时则会在新的浏览器标签页或新窗口中打开目标地址。",
          "variantTip": "**同类考法举一反三**：注意两处高频细节——① **下划线陷阱**：若漏写前导下划线写成 `target=\"blank\"`（无 `_`），第一次点击虽会开一个名为 `\"blank\"` 的新窗口，但后续所有写了 `target=\"blank\"` 的链接都会**复用覆盖同一个窗口**，只有带下划线的 **`_blank`** 才是每次都开新标签页！另外 `_parent` 在父框架打开，`_top` 在最顶层窗口跳出所有 `<iframe>` 打开。② **安全规范**：跨域外链用 `target=\"_blank\"` 时建议顺带加上 `rel=\"noopener noreferrer\"` 防止新页面通过 `window.opener` 反控原页面（现代浏览器已默认隐式开启 `noopener`）。"
    },
    {
          "id": 133,
          "origNo": "练习2#39",
          "type": "judge",
          "category": "JS脚本加载机制",
          "score": 0.5,
          "stem": "HTML的script标签必须放在body标签的末尾才能正常执行",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "把日常开发中“为防阻塞渲染与防获取不到DOM而推荐把脚本放body末尾”的最佳实践，误当成了HTML语法层面的硬性规定。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：\u003cscript>既可放在<head>内也可放在<body>任意位置正常执行；放在<head>中配合defer或DOMContentLoaded事件同样能安全操作DOM。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。HTML 的 **`\u003cscript>`** 标签语法上可以放置在 **`<head>`** 或 **`<body>`** 的任意位置并正常执行。把普通 `\u003cscript>` 放在 `</body>` 结束标签之前只是一种传统的性能优化与防错习惯（确保上方 DOM 已解析生成）；在现代开发中，将 `\u003cscript src=\"app.js\" defer>\u003c/script>` 放在 `<head>` 中同样能不阻塞解析并在 DOM 就绪后安全执行。",
          "variantTip": "**同类考法举一反三**：期末重磅考点——外链 `\u003cscript>` 的 **普通加载 vs `defer` vs `async` 三者区别**：① **无属性普通 `\u003cscript>`**：立即暂停 HTML 解析 → 下载脚本 → 立即执行 → 恢复 HTML 解析（阻塞渲染）；② **`defer`（延迟执行）**：与 HTML 解析**并行下载**，等整个 HTML 文档**解析完毕后、`DOMContentLoaded` 触发前**，严格**按书写先后顺序**执行（最推荐操作 DOM 的脚本使用）；③ **`async`（异步独立执行）**：与 HTML **并行下载**，**谁先下载完就立刻打断解析先执行谁**，**不保证多个脚本的执行顺序**（适合无依赖的独立统计埋点脚本）。"
    },
    {
          "id": 134,
          "origNo": "练习2#40",
          "type": "judge",
          "category": "ES6常量与引用",
          "score": 0.5,
          "stem": "JavaScript中，用const声明的对象不能修改其内部属性",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "误以为const会把引用类型对象在堆内存中的数据一并深层冻结为不可变对象，混淆了“栈内存引用地址不可变”与“堆内存对象属性不可变”。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：const锁定的只是变量指向的那块堆内存引用地址不能被重新赋值指向别处，而该对象内部属性的增删改完全合法。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 JavaScript 中，用 **`const`** 声明引用类型（对象 `Object` 或数组 `Array`）时，`const` 保证的仅仅是**变量栈内存中保存的引用地址（指针）固定不变**，而堆内存中该对象**内部的属性值依然可以自由新增、修改或删除**。例如 `const user = { age: 18 }; user.age = 20;` 完全合法；只有写 `user = { age: 20 };` 企图更换引用指向时才会抛出 `TypeError: Assignment to constant variable`。",
          "variantTip": "**同类考法举一反三**：如果面试或期末真题问“如何让对象自身的直接属性也禁止被修改、新增或删除？”，答案是使用 **`Object.freeze(obj)`**（冻结对象）！更进一步注意：`Object.freeze()` 本身也是**浅冻结**——若 `obj` 内部还嵌套了子对象，仍需递归调用 `Object.freeze()` 才能实现彻底的深冻结。"
    },
    {
          "id": 135,
          "origNo": "练习2#41",
          "type": "judge",
          "category": "JS作用域与提升",
          "score": 0.5,
          "stem": "JavaScript中，用var声明的变量不存在变量提升",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "把ES6中let和const受“暂时性死区（TDZ）”限制不能在声明前访问的特性，张冠李戴记到了ES5的var关键字头上。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：var声明的变量存在显著的变量提升（Hoisting），声明会被提升到当前函数或全局作用域顶部并默认初始化为undefined。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。JavaScript 中使用 **`var`** 声明的变量**存在变量提升（Hoisting）**：在代码执行前的编译预解析阶段，引擎会将 `var a = 10;` 拆分为两部分——**变量声明 `var a;` 被提升到所属函数或全局作用域的最顶端并初始化为 `undefined`**，而赋值动作 `a = 10;` 留在原地。因此在 `var` 声明语句之前读取该变量不会报错，而是得到 `undefined`。",
          "variantTip": "**同类考法举一反三**：对比三类提升行为——① **`var` 变量提升**：只提升声明并初始化为 `undefined`，不提升赋值；② **`function fn() {}` 函数声明提升**：**整体提升**（声明和函数体一起提升到顶部，因此在函数定义前就能直接正常调用 `fn()`！但注意 `var fn = function() {}` 函数表达式只按 `var` 规则提升为 `undefined`，提前调用会报 `TypeError: fn is not a function`）；③ **`let` / `const` 暂时性死区（TDZ）**：从块顶部到声明语句前统称死区，提前访问一律抛出 **`ReferenceError`**。"
    },
    {
          "id": 136,
          "origNo": "练习2#42",
          "type": "judge",
          "category": "CSS过渡与动画",
          "score": 0.5,
          "stem": "CSS的transition属性可实现元素属性从一个值到另一个值的过渡动画，无需JavaScript",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：CSS3的transition过渡属性只需配合:hover、:focus或:checked等纯CSS状态触发器，即可平滑补间属性变化而无需一行JS代码。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "可能误以为凡是网页上的动态平滑过渡效果都必须依赖JavaScript定时器逐帧计算，忽略了CSS3原生硬件加速过渡动画能力。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。CSS3 的 **`transition`**（过渡）属性（包含 `transition-property`、`transition-duration`、`transition-timing-function`、`transition-delay` 四要素，简写如 `transition: transform 0.3s ease;`）能够在元素的 CSS 属性值发生变化时（例如纯 CSS 的 `:hover` 鼠标悬停或 `:focus` 聚焦），由浏览器自动平滑计算中间帧完成过渡动画，全程无需 JavaScript 参与。",
          "variantTip": "**同类考法举一反三**：期末高频对比 **CSS `transition`（过渡）vs `animation`（关键帧动画）**：① **触发方式**：`transition` 属于“被动响应”，**必须有状态变化触发**（如 `:hover` 或 JS 切换类名）；`animation` 配合 `@keyframes` 可在**页面加载后自动播放**，无需外部触发；② **关键帧与循环**：`transition` 只有“起点 → 终点”两态且播完即止；`animation` 可定义 `0%`、`50%`、`100%` 任意多段中间关键帧，并支持 `infinite` 无限循环、`alternate` 往返播放和 `animation-play-state: paused` 暂停控制！另外注意 `display: none` 到 `display: block` 传统上无法用 `transition` 渐隐，常改用 `opacity` + `visibility` 过渡。"
    },
    {
          "id": 137,
          "origNo": "练习2#43",
          "type": "judge",
          "category": "HTML语法规范",
          "score": 0.5,
          "stem": "在HTML中，所有标签都必须成对出现且有闭合标签",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "忽略了HTML规范中大量存在的空元素（单标签），如换行<br>、图片<img>、输入框<input>等天生没有闭合结束标签。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：HTML元素分为成对出现的双标签（容器元素）和单独出现的空元素（Void Elements / 单标签），空元素无需也不能写闭合标签。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。HTML 标签分为两类：绝大多数可包裹子内容的容器标签是**双标签**（如 `<div>...</div>`、`<p>...</p>`）；但 HTML 中还存在一类没有内部子内容的**空元素（Void Elements，俗称单标签）**，如 **`<br>`、`<hr>`、`<img>`、`<input>`、`<meta>`、`<link>`、`<source>`**，它们**不需要成对出现，也没有对应的结束标签**。",
          "variantTip": "**同类考法举一反三**：牢记两组反差极大的高频考点——① **HTML5 空元素斜杠规范**：在 HTML5 标准中，单标签写 `<br>` 或兼容 XHTML 风格的 `<br />` 浏览器均能识别，但**严禁写成 `</br>` 或 `<img></img>`**；② **千万不能简写成单标签的三个双标签陷阱**：**`\u003cscript src=\"a.js\">\u003c/script>`**、**`<textarea></textarea>`**、**`<iframe></iframe>`** 哪怕中间没有任何文字内容，它们也**不是空元素**，**必须完整写出成对闭合标签**，否则会导致页面后续整片内容被吞掉不显示！"
    },
    {
          "id": 138,
          "origNo": "练习2#44",
          "type": "judge",
          "category": "CSS选择器权重",
          "score": 0.5,
          "stem": "CSS的id选择器优先级高于类选择器",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：CSS特异性权重体系中，ID选择器权重级别为(1,0,0)，严格高于类选择器的权重级别(0,1,0)。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "切勿把ID选择器与类选择器的权重高低记反；由于ID在页面中定位唯一元素而类面向一类通用元素，更精确的ID天然拥有更高优先级。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。根据 W3C CSS 选择器特异性（Specificity）计算规则，选择器权重按三元组 `(ID数, 类/伪类/属性数, 元素/伪元素数)` 逐位比较，**不跨级进位**：一个 ID 选择器 `#box` 的权重为 **`(1, 0, 0)`**，而一个类选择器 `.item` 的权重为 **`(0, 1, 0)`**，即便连续叠加十几个类选择器，优先级依然低于单个 ID 选择器。",
          "variantTip": "**同类考法举一反三**：实战算权重练手——遇到复合选择器就按位累加对比：例如 `#nav .list li` 的权重是 `(1, 1, 1)`，而 `.header .nav .active:hover` 虽然写了 3 个类和 1 个伪类，权重仅为 `(0, 4, 0)`，按从左到右逐位比大小，`(1, 1, 1)` 完胜 `(0, 4, 0)`！再记两个现代伪类特例：**`:not(...)`** 与 **`:is(...)`** 自身不占权重，其权重等于括号内优先级最高的选择器；而 **`:where(...)`** 的权重永远恒为 **`0`**。"
    },
    {
          "id": 139,
          "origNo": "练习2#45",
          "type": "judge",
          "category": "JS异步与事件循环",
          "score": 0.5,
          "stem": "JavaScript的setTimeout函数会立即阻塞后续代码执行",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "把JS的异步非阻塞定时器误解成了传统多线程语言中的线程休眠阻塞函数（如sleep），误以为代码会停在原地傻等倒计时结束。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：setTimeout是典型的异步非阻塞API，调用后仅向宿主注册定时任务并立刻放行后续同步代码，回调须等同步栈清空且到时后才执行。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。JavaScript 是单线程事件驱动语言，**`setTimeout(fn, delay)`** 是**异步非阻塞**函数：调用时浏览器定时器线程开始后台计时，主线程**不会等待**，而是**立即向下继续执行后续所有同步代码**；等到计时期满且当前调用栈与微任务队列清空后，回调函数 `fn` 才会从**宏任务队列**中取出执行。",
          "variantTip": "**同类考法举一反三**：经典面试/期末代码输出题——即使把延迟时间设为 **0 毫秒**：`console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);`，输出顺序依然是 **`1 → 4 → 3 → 2`**！牢记**事件循环（Event Loop）铁律**：**先跑完所有同步代码（`1`、`4`）→ 再清空本轮所有微任务（`Promise.then` 输出 `3`）→ 最后才取下一个宏任务（`setTimeout` 输出 `2`）**。"
    },
    {
          "id": 140,
          "origNo": "练习2#46",
          "type": "judge",
          "category": "CSS定位机制",
          "score": 0.5,
          "stem": "CSS的position:fixed元素会相对于父元素定位",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "混淆了fixed固定定位与absolute绝对定位的参照基准（甚至absolute也不是无条件相对于直接父元素，而是相对于最近的定位祖先）。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：position: fixed固定定位的元素脱离文档流，默认始终相对于浏览器可视窗口（Viewport）定位，页面滚动时位置固定不变。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 CSS 标准中，设置 **`position: fixed;`**（固定定位）的元素会完全脱离正常文档流，其定位参照基准是**浏览器视口（Viewport，即可视窗口）**，而不是父元素——因此常用于制作回到顶部悬浮球、顶部常驻导航栏或弹窗遮罩层，任凭页面上下滚动它都稳稳停在屏幕固定位置。",
          "variantTip": "**同类考法举一反三**：一次性把四种 `position` 的**定位参照物**对号入座——① **`static`**：无定位偏移（默认文档流）；② **`relative`**：相对于**元素自身在文档流中的原始位置**；③ **`absolute`**：相对于**最近的非 `static` 定位祖先元素**（注意不一定是亲生父元素，若直接父元素是 `static` 会继续往上找！）；④ **`fixed`**：相对于**浏览器视口**（补充高阶坑点：唯独当某个祖先被设了非 `none` 的 `transform`、`filter` 或 `perspective` 属性时，`fixed` 才会退化为相对于该特殊祖先定位）。"
    },
    {
          "id": 141,
          "origNo": "练习2#47",
          "type": "judge",
          "category": "CSS弹性盒布局",
          "score": 0.5,
          "stem": "使用CSS flex布局时，flex-direction属性仅能设置为row或column",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "只记住了最常用的水平行（row）与垂直列（column）两个正向主轴值，漏掉了弹性布局原生支持的水平反向与垂直反向两个合法值。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：flex-direction共有row、row-reverse、column、column-reverse四个主轴方向取值，并非仅限于row和column。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。在 CSS Flex 弹性盒布局中，容器属性 **`flex-direction`** 用于决定主轴（Main Axis）的方向即子项目的排列方向，共支持 **4 个核心属性值**：**`row`**（默认值，水平从左到右）、**`row-reverse`**（水平反向从右到左）、**`column`**（垂直从上到下）以及 **`column-reverse`**（垂直反向从下到上）。",
          "variantTip": "**同类考法举一反三**：牢记 Flex **主轴与交叉轴的联动翻转陷阱**——① **`justify-content`** 永远负责**主轴**对齐，**`align-items`** 永远负责**交叉轴**对齐！② 当默认 `flex-direction: row` 时，`justify-content` 管水平、`align-items` 管垂直；一旦改成 **`flex-direction: column`**，主轴变成了垂直方向，此时 **`justify-content` 就变成了管垂直方向，`align-items` 变成了管水平方向**！此外弹性容器默认不换行（`flex-wrap: nowrap`），空间不足时子项默认按 `flex-shrink: 1` 缩小，若需自动折行须设 `flex-wrap: wrap`。"
    },
    {
          "id": 142,
          "origNo": "练习2#48",
          "type": "judge",
          "category": "HTML元数据标签",
          "score": 0.5,
          "stem": "HTML的meta标签仅能用于设置页面字符编码",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "因新建HTML模板第一眼最常看到<meta charset=\"UTF-8\">，便以偏概全地以为<meta>标签只有声明字符编码这一种用途。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：除设置字符编码外，<meta>还广泛用于移动端视口适配（viewport）、SEO页面描述摘要、自动刷新跳转及安全策略配置。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。HTML 的 **`<meta>`**（元数据）标签用途十分广泛，声明字符集 `<meta charset=\"UTF-8\">` 只是其核心用途之一；它还用于配置**响应式移动端视口**（`name=\"viewport\"`）、**网页描述摘要与作者信息**（`name=\"description\"` / `name=\"author\"`）、**搜索引擎抓取指令**（`name=\"robots\"`）、**模拟 HTTP 响应头指令**（如 `http-equiv=\"refresh\"` 定时刷新跳转或 `Content-Security-Policy` 安全策略）以及社交媒体分享卡片等。",
          "variantTip": "**同类考法举一反三**：熟记 `<meta>` 标签的三种属性组合形态——① **`charset` 形态**：`<meta charset=\"UTF-8\">`（HTML5 极简字符集声明）；② **`name + content` 形态**：定义页面级元数据，如必背视口 `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">` 和页面摘要 `<meta name=\"description\" content=\"...\">`；③ **`http-equiv + content` 形态**：等效 HTTP 头部行为，如 5 秒后自动跳转：`<meta http-equiv=\"refresh\" content=\"5;url=https://example.com\">`。"
    },
    {
          "id": 143,
          "origNo": "练习2#49",
          "type": "judge",
          "category": "HTML图像与SEO",
          "score": 0.5,
          "stem": "HTML的img标签的alt属性仅用于提升 accessibility（无障碍性），不影响SEO",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "只记住了alt属性供屏幕阅读器朗读的无障碍作用，忽略了搜索引擎爬虫同样高度依赖alt文本来理解图片主题并建立图片搜索索引。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：<img>的alt属性兼具三大作用——图片裂图时的降级替代文本、视障读屏无障碍辅助以及直接助力搜索引擎图片与页面SEO。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。HTML 中 `<img>` 标签的 **`alt`**（alternative text，替代文本）属性绝不仅服务于无障碍访问，它同时具备**三大核心价值**：① **容错降级**：当网络异常或路径失效导致图片无法显示时，在原位展示文字说明；② **无障碍访问（Accessibility）**：供视障用户的屏幕阅读器朗读图像含义；③ **提升 SEO（搜索引擎优化）**：搜索引擎爬虫无法像人眼那样直接“看懂”所有图片业务语义，`alt` 属性是爬虫理解图像主题、提升网页相关性权重与被图片搜索收录的关键依据。",
          "variantTip": "**同类考法举一反三**：注意 `alt` 属性的两个实用规范——① 如果一张图片纯粹是无实际意义的**背景装饰线条或圆点**，为了不打扰视障用户的读屏软件啰嗦朗读文件名，标准做法是显式保留**空字符串属性 `alt=\"\"`**（而不是直接删掉不写 `alt`，不写 `alt` 有些读屏器反而会把冗长的文件路径念出来！）；② 区分 **`alt` vs `title`**：`alt` 是裂图/读屏/爬虫看的“替代文本”，`title` 是鼠标移上去悬停才浮现的“提示气泡”。"
    },
    {
          "id": 144,
          "origNo": "练习2#50",
          "type": "judge",
          "category": "JS数组遍历方法",
          "score": 0.5,
          "stem": "JavaScript中，数组的forEach方法会修改原数组",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "把单纯执行遍历回调的forEach与会原地篡改数组的splice、sort、reverse等变异方法搞混了，或把回调里人为手写改数组算在了forEach方法本身头上。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：按照ECMAScript标准规范，forEach方法本身只按序对每个元素执行一次回调函数并返回undefined，不会自动修改原数组。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。根据 ECMAScript / MDN 标准规范，数组的 **`forEach()`** 方法本身是一个**非变异（Non-mutating）纯遍历方法**：它只负责按索引顺序为每个元素调用一次回调函数，方法自身**不会修改原数组**，且返回值恒为 **`undefined`**（如果在回调中仅给形参重新赋值如 `arr.forEach(x => { x = x * 2 })`，原基本类型数组元素丝毫不会改变；除非开发者自己在回调里显式通过 `arr[index] = ...` 或修改嵌套对象属性才会有外部副作用）。",
          "variantTip": "**同类考法举一反三**：期末必考 **JS 数组方法“改不改原数组”阵营划分** & **`forEach` 三大易错点**：① **会直接原地修改原数组的 7 大变异方法**：`push()`、`pop()`、`shift()`、`unshift()`、`splice()`、**`sort()`**、**`reverse()`**（尤其小心 `sort` 和 `reverse` 会改原数组！）；② **不修改原数组、返回新数组的方法**：`map()`、`filter()`、`slice()`、`concat()`（以及 ES2023 新增的 `toSorted()`、`toReversed()`）；③ **`forEach` 专属坑点**：`forEach` 返回值是 `undefined`（不可链式 `.filter()`），且**内部不能使用 `break` 或 `continue` 中断循环**（写 `return` 也只能跳过当次回调相当于 `continue`，想中途跳出请用 `for...of` 或 `some()` / `every()`）！"
    },
    {
          "id": 145,
          "origNo": "练习4#35",
          "type": "judge",
          "category": "HTML表格结构",
          "score": 0.5,
          "stem": "在HTML表格中，<tr>标签用于定义表格的行，<td>标签用于定义表格的数据单元格。",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：<tr>即table row用于定义表格的一行，嵌套在其内部的<td>即table data用于定义具体的标准数据单元格。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "切勿将代表表格行（table row）的<tr>与代表数据单元格（table data）的<td>职责记反。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。在 HTML 表格的基础嵌套层级 `<table> → <tr> → <td> / <th>` 中，**`<tr>`**（table row）标签用于定义表格中的一行，而嵌套在 `<tr>` 内部的 **`<td>`**（table data）标签用于定义存放普通数据的标准单元格（表头单元格则使用 `<th>`）。",
          "variantTip": "**同类考法举一反三**：复习表格单元格合并高频考题——合并操作写在 **`<td>` 或 `<th>`** 上（绝不是写在 `<tr>` 上！）：① **水平跨列合并**（左右打通多列）用 **`colspan=\"2\"`**；② **垂直跨行合并**（上下打通多行）用 **`rowspan=\"2\"`**。计算口诀：某单元格设了 `colspan=\"2\"`，则**当前同一行 `<tr>`** 里就要少写 `1` 个 `<td>`；设了 `rowspan=\"2\"`，则**紧接着的下一行 `<tr>`** 里就要少写 `1` 个对应列的 `<td>`！"
    },
    {
          "id": 146,
          "origNo": "练习4#36",
          "type": "judge",
          "category": "Web前端基础概念",
          "score": 0.5,
          "stem": "HTML是HyperText Markup Language的缩写，它是一种编程语言。",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "看到HTML全称末尾带有Language（语言）一词便望文生义地当成了编程语言，忽略了Markup（标记）与Programming（编程）的本质差异。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：HTML全称虽为超文本标记语言，但它仅用于标记文档结构与内容语义，不具备变量、条件分支与循环等图灵完备逻辑，不属于编程语言。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**（前半句全称对，后半句定性错）。HTML 确实是 **`HyperText Markup Language`（超文本标记语言）**的缩写，但它是一种用于描述网页内容结构与语义的**标记语言（Markup Language）**，没有变量运算、`if/else` 分支判断或 `for/while` 循环逻辑，因此**不是编程语言**。",
          "variantTip": "**同类考法举一反三**：牢记现代 Web 前端**三大核心技术的职责分工**——① **HTML（结构层）**：**超文本标记语言**，搭建网页的骨架与内容语义；② **CSS（表现层）**：`Cascading Style Sheets`（**层叠样式表**），负责网页的排版布局、色彩外观与视觉过渡；③ **JavaScript（行为层）**：前端三大基石中真正的**脚本编程语言**，负责逻辑运算、DOM 动态更新、用户事件交互与网络异步通信。"
    },
    {
          "id": 147,
          "origNo": "练习4#37",
          "type": "judge",
          "category": "HTML5语义标签",
          "score": 0.5,
          "stem": "HTML5新增了语义化标签，如<header>、<footer>，可提升网页的可访问性与SEO。",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "判定正确：HTML5引入的<header>、<footer>、<nav>、<main>、<article>等语义标签明确了文档结构地标，显著利于无障碍读屏与搜索引擎爬虫解析。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "无需怀疑，语义化标签在代码可读性之外最核心的两大外部收益正是提升无障碍可访问性（Accessibility）与搜索引擎优化（SEO）。"
                }
          ],
          "answer": [
                "T"
          ],
          "explanation": "该说法**正确**。相比 HTML4 时代大量使用无特定含义的 `<div id=\"header\">`、`<div id=\"footer\">`，HTML5 原生提供了 **`<header>`、`<footer>`、`<nav>`、`<main>`、`<article>`、`<section>`、`<aside>`** 等语义化结构标签，既让屏幕阅读器能识别页面区域地标以提升**可访问性（Accessibility）**，也让搜索引擎爬虫更准确地理解页面主次层级以利好 **SEO**。",
          "variantTip": "**同类考法举一反三**：警惕 `<header>` 与 `<footer>` 的一个高频反常识变形判断题——**“同一个 HTML 页面中，`<header>` 和 `<footer>` 各自只能出现一次”是错误的！** 因为 `<header>` 和 `<footer>` 不仅能作为整个网页的全局页眉页脚，还可以合法地出现在每个 `<article>` 或 `<section>` 内部作为该篇文章/章节的小头部和小尾部（唯独禁止 `<header>` 套 `<header>`、`<footer>` 套 `<footer>`）；全页面真正要求可见实例**只能有一个**的主结构标签是 **`<main>`**！"
    },
    {
          "id": 148,
          "origNo": "练习4#38",
          "type": "judge",
          "category": "HTML语法规范",
          "score": 0.5,
          "stem": "在HTML中，所有标签都必须成对出现，即同时有开始标签和结束标签。",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "误以为HTML像严格XML数据标签一样每个元素都必须写开始标签与结束标签，忽略了<img>、<input>、<br>、<hr>等单标签空元素。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：HTML中存在大量不包含子节点内容的空元素（单标签），它们只有单个开始标签而不能写结束标签，无需成对出现。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。HTML 中的标签并非全部成对出现：用于包裹文本或子元素的容器标签需要成对写出开始标签与结束标签（如 `<p>段落</p>`、`<a>链接</a>`）；但像 **`<img>`、`<input>`、`<br>`、`<hr>`、`<meta>`、`<link>`** 这类自身不能包裹子内容的**空元素（Void Elements / 单标签）**只需单独写出一个标签即可，没有也不允许添加结束标签。",
          "variantTip": "**同类考法举一反三**：从 DOM 操作角度联动记忆**单标签与双标签的区别**——① **双标签**（如 `<div>`、`<p>`、`<span>`）可以容纳文本或子标签，在 JS 中用 **`el.innerHTML` 或 `el.textContent`** 读写内部内容；② **表单空元素 `<input>`** 是单标签，没有闭合标签体，因此在 JS 中读写用户输入的值**必须用 `inputEl.value`**，写 `inputEl.innerHTML` 是拿不到输入框内容的！"
    },
    {
          "id": 149,
          "origNo": "练习4#39",
          "type": "judge",
          "category": "HTML全局属性",
          "score": 0.5,
          "stem": "HTML的class属性用于为元素指定唯一的标识，同一页面内不可重复使用。",
          "options": [
                {
                      "id": "T",
                      "text": "正确",
                      "explain": "将id属性“全页面唯一标识、不可重复”的规则与class属性“分类复用、可多元素共享”的规则彻底弄反了。"
                },
                {
                      "id": "F",
                      "text": "错误",
                      "explain": "判定正确：用于指定页面唯一标识且不可重复的是id属性；而class属性专为元素归类设计，同一页面可多处重复使用且单元素可绑多个类。"
                }
          ],
          "answer": [
                "F"
          ],
          "explanation": "该说法**错误**。题干描述的“为元素指定唯一标识，同一页面内不可重复使用”实际上是 **`id` 属性**的规范！而 HTML 的 **`class` 属性**用于为元素指定样式类名或逻辑分组，**不仅可以在同一页面的多个不同元素上重复复用**，而且**同一个元素还可以同时拥有多个类名**（类名之间用空格分隔，如 `<div class=\"card card-featured mt-2\">`）。",
          "variantTip": "**同类考法举一反三**：全方位对比 **`id` 与 `class` 在 HTML / CSS / JS 三端的联动考点**——① **HTML 端**：`id` 全页唯一（还可配合 `<a href=\"#top\">` 做页内锚点跳转，或配合 `<label for=\"username\">` 关联表单控件），`class` 可多元素复用且单元素可空格分隔写多个；② **CSS 端**：`#id` 权重 `(1,0,0)` 高于 `.class` 权重 `(0,1,0)`；③ **JS DOM 查询与操作端**：按 ID 查单个元素用 `document.getElementById('box')` 或 `querySelector('#box')`；按类名操作样式首选 **`el.classList.add('active')` / `remove()` / `toggle()` / `contains()`**！"
    },
    {
          "id": 150,
          "origNo": "练习1#28",
          "type": "blank",
          "score": 1.0,
          "category": "CSS选择器与外边距",
          "stem": "CSS中用于选择页面内所有class为\"container\"元素的选择器是____，用于设置元素外边距的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": ".container",
                      "accepted": [
                            ".container"
                      ],
                      "caseInsensitive": false,
                      "explain": "CSS 类选择器以英文点号 `.` 开头后接类名，且类名严格区分大小写，故填 `.container`。"
                },
                {
                      "label": "第 2 空",
                      "standard": "margin",
                      "accepted": [
                            "margin",
                            "margin属性"
                      ],
                      "caseInsensitive": true,
                      "explain": "`margin` 用于控制元素边框外侧与其他元素之间的外边距距离，支持 1~4 个方向简写值。"
                }
          ],
          "explanation": "CSS 类选择器通过前导点号 `.`（如 `.container`） 匹配所有 `class` 含 `container` 的元素；盒模型中 `margin` 控制外边距，而 `padding` 控制内边距。",
          "variantTip": "**同类考法举一反三**：类选择器 `.cls` 可复用（权重 `0,0,1,0`），ID 选择器 `#id` 全页唯一（权重 `0,1,0,0`）；块级定宽元素常用 `margin: 0 auto` 实现水平居中。"
    },
    {
          "id": 151,
          "origNo": "练习1#29",
          "type": "blank",
          "score": 1.0,
          "category": "语义化标签与对齐",
          "stem": "HTML5中用于定义页面导航区域的语义化标签是____，CSS中用于设置元素文本居中对齐的属性值是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<nav>",
                      "accepted": [
                            "<nav>",
                            "nav",
                            "<nav></nav>"
                      ],
                      "caseInsensitive": true,
                      "explain": "HTML5 `<nav>`（navigation）专门用于包裹主导航栏、侧边目录或面包屑等主导航链接区块。"
                },
                {
                      "label": "第 2 空",
                      "standard": "center",
                      "accepted": [
                            "center",
                            "text-align: center",
                            "text-align:center",
                            "text-align: center;",
                            "text-align:center;"
                      ],
                      "caseInsensitive": true,
                      "explain": "题干问“属性值”，`text-align` 取值为 `center` 时可令块容器内的行内文本水平居中对齐。"
                }
          ],
          "explanation": "HTML5 用语义化 `<nav>` 替代无语义 `<div class=\"nav\">` 提升 SEO 与无障碍识别；CSS 中 `text-align: center` 控制行内内容水平居中。",
          "variantTip": "**同类考法举一反三**：注意审清问“属性名”（填 `text-align`）还是“属性值”（填 `center`）；单行文本垂直居中常令 `line-height` 等于容器 `height`。"
    },
    {
          "id": 152,
          "origNo": "练习1#30",
          "type": "blank",
          "score": 1.0,
          "category": "外链样式与内边距",
          "stem": "在HTML中，可用于插入外部CSS样式表的标签是____，CSS中用于设置元素内边距的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<link>",
                      "accepted": [
                            "<link>",
                            "link",
                            "<link/>",
                            "<link />"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<link>` 是单标签（空元素），置于 `<head>` 内配合 `rel=\"stylesheet\"` 与 `href` 引入外部 CSS。"
                },
                {
                      "label": "第 2 空",
                      "standard": "padding",
                      "accepted": [
                            "padding",
                            "padding属性"
                      ],
                      "caseInsensitive": true,
                      "explain": "`padding` 定义元素内容区（content）与边框（border）之间的内边距，背景色会延伸覆盖该区域。"
                }
          ],
          "explanation": "外部样式表通过 `<head>` 中的 `<link rel=\"stylesheet\" href=\"style.css\">` 引入，实现结构与样式分离；`padding` 用于控制盒子内边距。",
          "variantTip": "**同类考法举一反三**：引入外部 CSS 用 `<link href=\"...\">`，内嵌样式用 `<style>`，引入外部 JS 则用 `\u003cscript src=\"...\">\u003c/script>`，切勿混用 `href` 与 `src`。"
    },
    {
          "id": 153,
          "origNo": "练习1#31",
          "type": "blank",
          "score": 1.0,
          "category": "ID选择器与段落",
          "stem": "CSS中用于选择页面内id为\"header\"元素的选择器是____，HTML中用于定义段落的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "#header",
                      "accepted": [
                            "#header"
                      ],
                      "caseInsensitive": false,
                      "explain": "CSS ID 选择器必须以井号 `#` 开头且 ID 名区分大小写，匹配 `id=\"header\"` 应填 `#header`。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<p>",
                      "accepted": [
                            "<p>",
                            "p",
                            "<p></p>"
                      ],
                      "caseInsensitive": true,
                      "explain": "HTML `<p>`（paragraph）是块级双标签，用于定义文本段落，浏览器默认在其上下添加外边距。"
                }
          ],
          "explanation": "`#header` 精准匹配页面中唯一 `id=\"header\"` 的元素（权重高于类选择器）；`<p>` 用于包裹自然段文本，内部不可嵌套其他块级标签。",
          "variantTip": "**同类考法举一反三**：熟记选择器前导符——ID 用 `#header`、类用 `.box`、属性用 `[type=\"text\"]`；注意 `<p>` 标签内不能嵌套 `<div>` 否则会被浏览器自动截断。"
    },
    {
          "id": 154,
          "origNo": "练习1#32",
          "type": "blank",
          "score": 1.0,
          "category": "绝对定位与输入框",
          "stem": "CSS中用于设置元素绝对定位的属性是____，HTML中用于定义表单输入框的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "position: absolute",
                      "accepted": [
                            "position: absolute",
                            "position:absolute",
                            "position: absolute;",
                            "position:absolute;",
                            "absolute",
                            "position"
                      ],
                      "caseInsensitive": true,
                      "explain": "设置绝对定位的标准 CSS 声明为 `position: absolute`，元素会脱离文档流并相对最近已定位祖先偏移。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<input>",
                      "accepted": [
                            "<input>",
                            "input",
                            "<input/>",
                            "<input />"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<input>` 是表单核心单标签，通过切换 `type` 属性可呈现单行文本、密码、单选、复选等控件。"
                }
          ],
          "explanation": "`position: absolute` 使元素脱离标准流，常配合父级 `position: relative` 实现“子绝父相”布局；`<input>` 是 HTML 表单最常用的输入控件标签。",
          "variantTip": "**同类考法举一反三**：牢记“子绝父相”口诀——子元素 `position: absolute` 若无已定位（非 `static`）祖先，则会一路向上相对于初始包含块（视口）定位。"
    },
    {
          "id": 155,
          "origNo": "练习1#33",
          "type": "blank",
          "score": 1.0,
          "category": "HTML换行与宽度",
          "stem": "在HTML中，可用于插入换行的标签是____，CSS中用于设置元素宽度的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<br>",
                      "accepted": [
                            "<br>",
                            "br",
                            "<br/>",
                            "<br />"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<br>`（line break）是 HTML 空元素单标签，用于在段落或行内文本中强制插入换行而不另起新段落。"
                },
                {
                      "label": "第 2 空",
                      "standard": "width",
                      "accepted": [
                            "width",
                            "width属性"
                      ],
                      "caseInsensitive": true,
                      "explain": "CSS `width` 属性用于设置块级或行内块元素的宽度（默认 `content-box` 下指内容区宽度）。"
                }
          ],
          "explanation": "HTML5 中强制换行推荐写 `<br>`（兼容 `<br/>`），水平分隔线为 `<hr>`；CSS `width` 对默认行内元素（`display: inline`）不生效。",
          "variantTip": "**同类考法举一反三**：区分 `<br>`（纯换行）与 `<hr>`（水平分割线）；注意给 `<span>`、`<a>` 等纯 `inline` 元素直接设 `width`/`height` 无效，需转 `inline-block` 或 `block`。"
    },
    {
          "id": 156,
          "origNo": "练习1#34",
          "type": "blank",
          "score": 1.0,
          "category": "有序列表与背景色",
          "stem": "HTML中用于定义有序列表的标签是____，CSS中用于设置元素背景颜色的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<ol>",
                      "accepted": [
                            "<ol>",
                            "ol",
                            "<ol></ol>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<ol>`（ordered list）用于定义自带编号顺序的有序列表，其直接子元素必须是列表项 `<li>`。"
                },
                {
                      "label": "第 2 空",
                      "standard": "background-color",
                      "accepted": [
                            "background-color",
                            "background"
                      ],
                      "caseInsensitive": true,
                      "explain": "`background-color` 专门设置元素的纯色背景，支持十六进制、`rgb()`、`rgba()` 及颜色关键字。"
                }
          ],
          "explanation": "HTML 列表中 `<ol>` 表示有序列表（默认数字 1,2,3...），`<ul>` 表示无序列表；CSS `background-color` 用于指定元素背景填充色。",
          "variantTip": "**同类考法举一反三**：HTML 三大列表标签为有序 `<ol>+<li>`、无序 `<ul>+<li>`、定义列表 `<dl>+<dt>+<dd>`；去掉列表默认圆点或序号用 `list-style: none`。"
    },
    {
          "id": 157,
          "origNo": "练习1#35",
          "type": "blank",
          "score": 1.0,
          "category": "相对定位与图片",
          "stem": "CSS中用于设置元素相对定位的属性是____，HTML中用于定义图片的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "position: relative",
                      "accepted": [
                            "position: relative",
                            "position:relative",
                            "position: relative;",
                            "position:relative;",
                            "relative",
                            "position"
                      ],
                      "caseInsensitive": true,
                      "explain": "`position: relative` 开启相对定位，元素相对于自身原文档流位置偏移且不会脱离标准流（保留原占位）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<img>",
                      "accepted": [
                            "<img>",
                            "img",
                            "<img/>",
                            "<img />"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<img>` 是嵌入图像的空元素标签，必须配合 `src`（图片路径）与 `alt`（加载失败替代文本）使用。"
                }
          ],
          "explanation": "相对定位 `position: relative` 不脱离文档流，常作为绝对定位子元素的参照容器；`<img>` 是行内替换元素，可直接设置宽高。",
          "variantTip": "**同类考法举一反三**：`relative` 保留原空间且相对自身偏移，`absolute` 脱离文档流且相对最近非 `static` 祖先偏移；`<img>` 底部默认微缝隙可用 `vertical-align: middle` 消除。"
    },
    {
          "id": 158,
          "origNo": "练习1#36",
          "type": "blank",
          "score": 1.0,
          "category": "无序列表与字号",
          "stem": "HTML中用于定义无序列表的标签是____，CSS中用于设置元素字体大小的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<ul>",
                      "accepted": [
                            "<ul>",
                            "ul",
                            "<ul></ul>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<ul>`（unordered list）用于定义并列无先后顺序的列表（如导航菜单），内部嵌套 `<li>` 列表项。"
                },
                {
                      "label": "第 2 空",
                      "standard": "font-size",
                      "accepted": [
                            "font-size"
                      ],
                      "caseInsensitive": true,
                      "explain": "`font-size` 用于设置文本字号大小，常用单位包括 `px`、相对根元素的 `rem` 及相对父元素的 `em`。"
                }
          ],
          "explanation": "`<ul>` 是网页导航菜单、商品卡片列表最常用的无序列表容器；`font-size` 控制文字尺寸且具有 CSS 继承性，子元素默认继承父级字号。",
          "variantTip": "**同类考法举一反三**：字体相关高频属性区分——字号 `font-size`、字重粗细 `font-weight`（如 `bold`/`700`）、字体族 `font-family`、倾斜风格 `font-style: italic`。"
    },
    {
          "id": 159,
          "origNo": "练习1#37",
          "type": "blank",
          "score": 1.0,
          "category": "表格标签与文字色",
          "stem": "在HTML中，用于定义表格的标签是____，CSS中用于设置元素文本颜色的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<table>",
                      "accepted": [
                            "<table>",
                            "table",
                            "<table></table>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<table>` 是 HTML 二维数据表格的根容器标签，内部由行 `<tr>`、表头 `<th>` 与单元格 `<td>` 组成。"
                },
                {
                      "label": "第 2 空",
                      "standard": "color",
                      "accepted": [
                            "color"
                      ],
                      "caseInsensitive": true,
                      "explain": "CSS 中设置前景文本颜色直接用 `color`（注意不存在 `font-color` 或 `text-color` 属性！）。"
                }
          ],
          "explanation": "`<table>` 用于展示结构化行列数据；CSS 设置文字颜色属性固定为 `color`，这是初学者最易误写为 `font-color` 的高频考点。",
          "variantTip": "**同类考法举一反三**：牢记 CSS 没有 `font-color`！前景字色用 `color`，背景色用 `background-color`；合并表格相邻边框必写 `border-collapse: collapse`。"
    },
    {
          "id": 160,
          "origNo": "练习1#38",
          "type": "blank",
          "score": 1.0,
          "category": "文档主体与内嵌样式",
          "stem": "在HTML中，用于定义页面主体内容的标签是____，用于设置元素样式的内嵌CSS代码需写在____标签内。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<body>",
                      "accepted": [
                            "<body>",
                            "body",
                            "<body></body>",
                            "<main>",
                            "main",
                            "<main></main>"
                      ],
                      "caseInsensitive": true,
                      "explain": "HTML 文档结构中所有浏览器可视主体内容均置于 `<body>` 标签内（HTML5 语义化主内容区也可用 `<main>`）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<style>",
                      "accepted": [
                            "<style>",
                            "style",
                            "<style></style>"
                      ],
                      "caseInsensitive": true,
                      "explain": "内嵌式（内部）CSS 样式表需写在 `<head>` 区域内的 `<style>...</style>` 双标签之间。"
                }
          ],
          "explanation": "HTML 基础骨架包含 `<head>`（元数据与 `<style>`/`<link>` 样式）和 `<body>`（页面可视主体）；`<style>` 实现单页内嵌 CSS。",
          "variantTip": "**同类考法举一反三**：CSS 三种引入方式优先级对比——行内样式 `style=\"...\"` 权重最高（`1,0,0,0`），内嵌 `<style>` 与外链 `<link>` 权重相同，按书写先后就近覆盖。"
    },
    {
          "id": 161,
          "origNo": "练习1#39",
          "type": "blank",
          "score": 1.0,
          "category": "固定定位与超链接",
          "stem": "CSS中用于设置元素固定定位的属性是____，HTML中用于定义超链接的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "position: fixed",
                      "accepted": [
                            "position: fixed",
                            "position:fixed",
                            "position: fixed;",
                            "position:fixed;",
                            "fixed",
                            "position"
                      ],
                      "caseInsensitive": true,
                      "explain": "`position: fixed` 开启固定定位，元素脱离文档流并始终相对于浏览器视口（viewport）固定位置。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<a>",
                      "accepted": [
                            "<a>",
                            "a",
                            "<a></a>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<a>`（anchor）用于创建超链接或页面锚点，通过 `href` 指定跳转目标地址，`target=\"_blank\"` 新窗口打开。"
                }
          ],
          "explanation": "`position: fixed` 常用于吸顶导航栏与“返回顶部”悬浮按钮，页面滚动时位置不变；`<a>` 标签实现跨页跳转、锚点定位与下载链接。",
          "variantTip": "**同类考法举一反三**：`<a>` 伪类顺序须遵循 LVHA 法则（`:link` → `:visited` → `:hover` → `:active`），否则已访问或悬停状态样式可能被覆盖失效。"
    },
    {
          "id": 162,
          "origNo": "练习2#27",
          "type": "blank",
          "score": 1.0,
          "category": "表单邮箱与视频",
          "stem": "在HTML5中，用于定义表单输入框的类型为邮箱的属性是type=\"____\"，用于定义视频的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "email",
                      "accepted": [
                            "email",
                            "type=\"email\"",
                            "type='email'"
                      ],
                      "caseInsensitive": true,
                      "explain": "题干已给出 `type=\"____\"`，填入 `email` 即可开启 HTML5 邮箱格式原生校验（检查是否含 `@` 及域名）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<video>",
                      "accepted": [
                            "<video>",
                            "video",
                            "<video></video>"
                      ],
                      "caseInsensitive": true,
                      "explain": "HTML5 `<video>` 双标签无需第三方 Flash 插件即可原生播放视频，常配 `controls`、`autoplay`、`muted`。"
                }
          ],
          "explanation": "HTML5 新增 `type=\"email\"`、`url`、`number`、`date` 等语义化输入类型及原生表单验证，并用 `<video>` 与 `<audio>` 实现原生多媒体嵌入。",
          "variantTip": "**同类考法举一反三**：现代浏览器要求 `<video>` 必须同时添加 `muted`（静音）属性才允许 `autoplay` 自动播放；多格式兼容可在内部嵌套多个 `<source>` 子标签。"
    },
    {
          "id": 163,
          "origNo": "练习2#28",
          "type": "blank",
          "score": 1.0,
          "category": "类型转换与数组拼接",
          "stem": "JavaScript中用于处理字符串长度的属性是length，用于将字符串转换为数字的方法是____，用于将数组元素拼接为字符串的方法是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "Number()",
                      "accepted": [
                            "Number()",
                            "Number",
                            "parseInt()",
                            "parseInt",
                            "parseFloat()",
                            "parseFloat",
                            "Number.parseInt()",
                            "Number.parseFloat()"
                      ],
                      "caseInsensitive": false,
                      "explain": "JS 中 `Number()`（或 `parseInt()`/`parseFloat()`）可将字符串显式转为数值，注意内置函数名严格区分大小写。"
                },
                {
                      "label": "第 2 空",
                      "standard": "join()",
                      "accepted": [
                            "join()",
                            "join",
                            "Array.prototype.join()",
                            "Array.prototype.join"
                      ],
                      "caseInsensitive": false,
                      "explain": "数组实例方法 `join(separator)` 将所有元素按指定分隔符拼接为一个字符串返回（默认以英文逗号分隔）。"
                }
          ],
          "explanation": "`Number('12.5')` 整体转换数值（含非数字字符返回 `NaN`），`parseInt`/`parseFloat` 支持前缀解析；`arr.join('-')` 与 `str.split('-')` 互为逆操作。",
          "variantTip": "**同类考法举一反三**：牢记一对互逆高频考点——数组转字符串用 `arr.join(',')`，字符串按分隔符拆回数组用 `str.split(',')`；两者都不会修改原数据。"
    },
    {
          "id": 164,
          "origNo": "练习2#29",
          "type": "blank",
          "score": 1.0,
          "category": "变量声明与DOM获取",
          "stem": "JavaScript中用于声明变量的关键字有var、let和____，用于获取DOM元素的常用方法是getElementById和____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "const",
                      "accepted": [
                            "const"
                      ],
                      "caseInsensitive": false,
                      "explain": "ES6 新增 `let` 与 `const`，其中全小写关键字 `const` 用于声明块级作用域只读常量（声明时必须初始化）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "querySelector",
                      "accepted": [
                            "querySelector",
                            "querySelector()",
                            "document.querySelector",
                            "document.querySelector()",
                            "querySelectorAll",
                            "querySelectorAll()",
                            "document.querySelectorAll",
                            "document.querySelectorAll()",
                            "getElementsByClassName",
                            "getElementsByClassName()",
                            "getElementsByTagName",
                            "getElementsByTagName()",
                            "getElementsByName",
                            "getElementsByName()"
                      ],
                      "caseInsensitive": false,
                      "explain": "`querySelector`（或 `getElementsByClassName`）按选择器获取 DOM 节点，严格驼峰大小写。"
                }
          ],
          "explanation": "JS 变量声明由 ES5 的 `var` 演进为 ES6 的 `let` 与 `const`；DOM 查询除 `getElementById('id')` 外，现代开发首选 `querySelector('.cls')`。",
          "variantTip": "**同类考法举一反三**：注意参数前导符差异——`getElementById('box')` 参数**不加** `#`，而 `querySelector('#box')` 传完整 CSS 选择器**必加** `#` 或 `.`！"
    },
    {
          "id": 165,
          "origNo": "练习2#30",
          "type": "blank",
          "score": 1.0,
          "category": "显示类型与盒子阴影",
          "stem": "CSS中用于设置元素的显示类型的属性是display，其常用取值有block、inline和____，用于设置元素的阴影效果的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "inline-block",
                      "accepted": [
                            "inline-block",
                            "none",
                            "flex",
                            "grid"
                      ],
                      "caseInsensitive": true,
                      "explain": "`display` 经典三大基础模式为块级 `block`、行内 `inline` 与行内块 `inline-block`（既同行排列又可设宽高）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "box-shadow",
                      "accepted": [
                            "box-shadow"
                      ],
                      "caseInsensitive": true,
                      "explain": "CSS3 `box-shadow` 用于给元素框添加阴影效果，语法依次为：`水平偏移 垂直偏移 模糊半径 扩散半径 颜色`。"
                }
          ],
          "explanation": "`display: inline-block` 兼具行内元素不独占一行与块级元素可设宽高的优点；`box-shadow` 为卡片、弹窗生成立体投影而不占用额外布局尺寸。",
          "variantTip": "**同类考法举一反三**：区分元素盒子阴影 `box-shadow` 与文字阴影 `text-shadow`；隐藏元素时 `display: none` 不占空间，而 `visibility: hidden` 仍保留原占位。"
    },
    {
          "id": 166,
          "origNo": "练习2#31",
          "type": "blank",
          "score": 1.0,
          "category": "页面主体与外链属性",
          "stem": "在HTML中，用于定义页面主体内容的标签是____，用于引入外部CSS文件的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<body>",
                      "accepted": [
                            "<body>",
                            "body",
                            "<body></body>",
                            "<main>",
                            "main",
                            "<main></main>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<body>` 定义 HTML 文档的主体可视内容区域（若特指 HTML5 语义化主内容容器也可填 `<main>`）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "href",
                      "accepted": [
                            "href",
                            "href属性"
                      ],
                      "caseInsensitive": true,
                      "explain": "题干问“属性”，`<link rel=\"stylesheet\" href=\"...\">` 中通过 `href` 属性指定外部 CSS 文件的 URL 路径。"
                }
          ],
          "explanation": "HTML 页面主体写在 `<body>` 中；引入外部样式表时，`<link>` 标签使用 `href` 属性指定样式表地址，配合 `rel=\"stylesheet\"` 声明关联类型。",
          "variantTip": "**同类考法举一反三**：期末高频辨析 `href` vs `src`：`<a>` 与 `<link>` 使用 `href`（建立超文本引用关联），而 `<img>`、`\u003cscript>`、`<video>` 使用 `src`（嵌入替换资源）。"
    },
    {
          "id": 167,
          "origNo": "练习2#32",
          "type": "blank",
          "score": 1.0,
          "category": "字号与弹性盒布局",
          "stem": "CSS中用于设置元素字体大小的属性是____，用于实现弹性布局的核心属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "font-size",
                      "accepted": [
                            "font-size"
                      ],
                      "caseInsensitive": true,
                      "explain": "`font-size` 控制文字大小，浏览器默认根字号通常为 `16px`（即 `1rem = 16px`）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "display: flex",
                      "accepted": [
                            "display: flex",
                            "display:flex",
                            "display: flex;",
                            "display:flex;",
                            "flex",
                            "display"
                      ],
                      "caseInsensitive": true,
                      "explain": "在父容器上设置 `display: flex` 即可将其声明为 Flex 弹性容器，其所有直接子元素自动成为弹性项目。"
                }
          ],
          "explanation": "`font-size` 用于排版字号缩放；CSS3 弹性盒布局通过给父容器设置 `display: flex` 开启，随后子元素的 `float`、`clear` 与 `vertical-align` 自动失效。",
          "variantTip": "**同类考法举一反三**：开启 `display: flex` 后，主轴方向由 `flex-direction` 决定（默认 `row` 水平向右），主轴对齐用 `justify-content`，交叉轴对齐用 `align-items`。"
    },
    {
          "id": 168,
          "origNo": "练习2#33",
          "type": "blank",
          "score": 1.0,
          "category": "类型判断与异步对象",
          "stem": "JavaScript中用于判断数据类型的运算符是typeof和____，用于处理异步操作的常用对象是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "instanceof",
                      "accepted": [
                            "instanceof"
                      ],
                      "caseInsensitive": false,
                      "explain": "全小写运算符 `instanceof` 通过检查构造函数的 `prototype` 是否出现在对象的原型链上来判断引用类型。"
                },
                {
                      "label": "第 2 空",
                      "standard": "Promise",
                      "accepted": [
                            "Promise",
                            "Promise对象"
                      ],
                      "caseInsensitive": false,
                      "explain": "ES6 内置构造函数 `Promise`（首字母必须大写）用于封装异步操作并解决传统回调地狱（Callback Hell）。"
                }
          ],
          "explanation": "`typeof` 适合检测除 `null` 外的原始类型与函数，`instanceof` 适合检测对象/数组等引用类型实例；`Promise` 是现代 JS 异步编程的核心基石。",
          "variantTip": "**同类考法举一反三**：注意 `typeof []` 和 `typeof null` 都返回 `'object'`！区分数组与普通对象可用 `arr instanceof Array` 或更可靠的 `Array.isArray(arr)`。"
    },
    {
          "id": 169,
          "origNo": "练习2#34",
          "type": "blank",
          "score": 1.0,
          "category": "盒模型边距与圆角",
          "stem": "CSS中用于设置元素内外边距的属性是margin和____，用于设置元素的圆角边框的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "padding",
                      "accepted": [
                            "padding"
                      ],
                      "caseInsensitive": true,
                      "explain": "盒模型内外边距分别由外边距 `margin` 和内边距 `padding` 控制，多值简写均遵循“上、右、下、左”顺时针顺序。"
                },
                {
                      "label": "第 2 空",
                      "standard": "border-radius",
                      "accepted": [
                            "border-radius"
                      ],
                      "caseInsensitive": true,
                      "explain": "CSS3 `border-radius` 用于设置元素四角圆角半径；当正方形元素设为 `border-radius: 50%` 时即变为正圆形。"
                }
          ],
          "explanation": "`margin` 与 `padding` 共同决定盒模型的内外留白；`border-radius` 支持像素或百分比，常用于制作圆角按钮、胶囊标签与圆形头像。",
          "variantTip": "**同类考法举一反三**：`margin`/`padding` 简写规则——2 个值表示“上下 左右”，3 个值表示“上 左右 下”，4 个值按顺时针“上 右 下 左”依次生效。"
    },
    {
          "id": 170,
          "origNo": "练习2#35",
          "type": "blank",
          "score": 1.0,
          "category": "定位取值与背景平铺",
          "stem": "CSS中用于设置元素定位方式的属性是position，其常用取值有static、relative、absolute和____，用于设置背景图片的重复方式的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "fixed",
                      "accepted": [
                            "fixed",
                            "sticky"
                      ],
                      "caseInsensitive": true,
                      "explain": "`position` 四大经典取值为 `static`、`relative`、`absolute` 和固定定位 `fixed`。"
                },
                {
                      "label": "第 2 空",
                      "standard": "background-repeat",
                      "accepted": [
                            "background-repeat"
                      ],
                      "caseInsensitive": true,
                      "explain": "`background-repeat` 控制背景图平铺方式，默认沿双向平铺 `repeat`，设为 `no-repeat` 可禁止重复平铺。"
                }
          ],
          "explanation": "`position` 决定元素是否脱离文档流及定位参照系；背景图默认重复平铺，开发中常配合 `background-repeat: no-repeat` 与 `background-size: cover`。",
          "variantTip": "**同类考法举一反三**：CSS3 新增的 `position: sticky`（粘性定位）是 `relative` 与 `fixed` 的结合体——滚动到达阈值（如 `top: 0`）前随页面滚动，到达后吸顶固定。"
    },
    {
          "id": 171,
          "origNo": "练习2#36",
          "type": "blank",
          "score": 1.0,
          "category": "语义导航与音频标签",
          "stem": "在HTML5中，用于定义导航链接的语义化标签是____，用于定义音频的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<nav>",
                      "accepted": [
                            "<nav>",
                            "nav",
                            "<nav></nav>"
                      ],
                      "caseInsensitive": true,
                      "explain": "HTML5 `<nav>` 专门用于标记页面主导航链接区域，便于屏幕阅读器与搜索引擎快速定位导航菜单。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<audio>",
                      "accepted": [
                            "<audio>",
                            "audio",
                            "<audio></audio>"
                      ],
                      "caseInsensitive": true,
                      "explain": "HTML5 `<audio>` 双标签用于在网页中原生嵌入音频内容（如 MP3/WAV/Ogg），添加 `controls` 属性可显示播放控件。"
                }
          ],
          "explanation": "`<nav>` 与 `<audio>` 均属 HTML5 核心新增标签：前者强化文档结构语义，后者原生支持音频播放并可通过 JS `play()`/`pause()` API 控制。",
          "variantTip": "**同类考法举一反三**：`<audio>` 若不加 `controls` 属性在页面上默认完全不可见；其标签对内部填写的文字仅在极老旧不支持 HTML5 的浏览器中作为降级提示展示。"
    },
    {
          "id": 172,
          "origNo": "练习2#37",
          "type": "blank",
          "score": 1.0,
          "category": "表格与表头标签",
          "stem": "在HTML中，用于定义表格的标签是____，用于定义表格表头的标签是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "<table>",
                      "accepted": [
                            "<table>",
                            "table",
                            "<table></table>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<table>` 用于创建 HTML 表格整体容器，所有的行与单元格都必须嵌套在 `<table>...</table>` 内部。"
                },
                {
                      "label": "第 2 空",
                      "standard": "<th>",
                      "accepted": [
                            "<th>",
                            "th",
                            "<th></th>",
                            "<thead>",
                            "thead",
                            "<thead></thead>"
                      ],
                      "caseInsensitive": true,
                      "explain": "`<th>`（table header cell）定义表头单元格，浏览器默认加粗居中显示（表头结构分组标签 `<thead>` 亦合理兼容）。"
                }
          ],
          "explanation": "HTML 表格由 `<table>` 包裹，`<tr>` 定义行，`<th>` 定义表头单元格，`<td>` 定义普通数据单元格；完整语义表格还可划分 `<thead>`、`<tbody>`、`<tfoot>`。",
          "variantTip": "**同类考法举一反三**：表格跨行列合并高频属性——跨列（水平合并多列）在 `<th>`/`<td>` 上用 `colspan=\"n\"`，跨行（垂直合并多行）用 `rowspan=\"n\"`。"
    },
    {
          "id": 173,
          "origNo": "练习2#38",
          "type": "blank",
          "score": 1.0,
          "category": "事件冒泡与DOM创建",
          "stem": "JavaScript中用于添加事件监听的方法是addEventListener，用于阻止事件冒泡的方法是____，用于创建DOM元素的方法是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "stopPropagation",
                      "accepted": [
                            "stopPropagation",
                            "stopPropagation()",
                            "event.stopPropagation()",
                            "e.stopPropagation()",
                            "event.stopPropagation",
                            "e.stopPropagation"
                      ],
                      "caseInsensitive": false,
                      "explain": "事件对象方法 `stopPropagation`（严格驼峰大小写）用于阻断事件在 DOM 树上继续向父级冒泡（或向下捕获）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "createElement",
                      "accepted": [
                            "createElement",
                            "createElement()",
                            "document.createElement",
                            "document.createElement()"
                      ],
                      "caseInsensitive": false,
                      "explain": "`document.createElement(tagName)` 用于在内存中动态创建指定标签名的 DOM 元素节点，随后需挂载到文档树。"
                }
          ],
          "explanation": "`e.stopPropagation()` 阻止事件传播但不取消浏览器默认行为；`document.createElement()` 创建的新节点需配合 `appendChild()` 或 `append()` 插入页面才可见。",
          "variantTip": "**同类考法举一反三**：切勿混淆两个事件方法——阻止事件冒泡向上传播用 `e.stopPropagation()`，阻止超链接跳转或表单刷新提交等默认行为用 `e.preventDefault()`！"
    },
    {
          "id": 174,
          "origNo": "练习3#36",
          "type": "blank",
          "score": 1.0,
          "category": "JS对象构造器属性",
          "stem": "在JavaScript中，对象的____属性用于标识对象的类型，是每个对象默认都有的内置属性。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "constructor",
                      "accepted": [
                            "constructor"
                      ],
                      "caseInsensitive": false,
                      "explain": "每个对象默认从原型继承 `constructor` 属性，它指向创建该实例的构造函数，常用于标识对象的具体类型。"
                }
          ],
          "explanation": "在 JS 原型体系中，每个原型对象 `Fn.prototype` 默认自带 `constructor` 属性指回构造函数 `Fn` 本身，实例通过原型链即可访问 `obj.constructor` 识别类型。",
          "variantTip": "**同类考法举一反三**：原型链铁三角关系——构造函数有 `Fn.prototype`（显式原型），实例有 `obj.__proto__ === Fn.prototype`（隐式原型），且 `Fn.prototype.constructor === Fn`。"
    },
    {
          "id": 175,
          "origNo": "练习3#37",
          "type": "blank",
          "score": 1.0,
          "category": "JS循环跳转语句",
          "stem": "JavaScript中，通过____语句可以跳出当前循环或switch语句，继续执行后续代码。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "break",
                      "accepted": [
                            "break",
                            "break;"
                      ],
                      "caseInsensitive": false,
                      "explain": "全小写关键字 `break` 用于立即终止并彻底跳出当前 `for`/`while` 循环或 `switch` 分支结构，执行其后代码。"
                }
          ],
          "explanation": "`break` 在循环中用于提前结束整轮循环，在 `switch-case` 中用于防止代码穿透（fall-through）执行下一个 `case` 分支。",
          "variantTip": "**同类考法举一反三**：三类跳转语句严格区分——`break` 结束整个当前循环；`continue` 仅跳过本轮剩余代码直接进入下一轮循环；`return` 直接结束整个函数执行。"
    },
    {
          "id": 176,
          "origNo": "练习3#38",
          "type": "blank",
          "score": 1.0,
          "category": "JS数组无损合并",
          "stem": "在JavaScript中，使用____方法可以合并两个或多个数组，不会修改原数组，而是返回一个新数组。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "concat",
                      "accepted": [
                            "concat",
                            "concat()",
                            "Array.prototype.concat",
                            "Array.prototype.concat()"
                      ],
                      "caseInsensitive": false,
                      "explain": "数组方法 `concat()` 可将一个或多个数组（或值）拼接合并并返回一个浅拷贝新数组，绝不修改原数组。"
                }
          ],
          "explanation": "`arr1.concat(arr2)` 是非变异（纯）数组方法，原数组保持不变；ES6 中同样常用扩展运算符 `[...arr1, ...arr2]` 实现无损合并。",
          "variantTip": "**同类考法举一反三**：区分修改原数组的变异方法（`push`/`pop`/`shift`/`unshift`/`splice`/`sort`/`reverse`）与返回新数组的非变异方法（`concat`/`slice`/`map`/`filter`）。"
    },
    {
          "id": 177,
          "origNo": "练习3#39",
          "type": "blank",
          "score": 1.0,
          "category": "JS单次延时定时器",
          "stem": "在JavaScript中，使用____方法可以延迟执行一个函数，指定的毫秒数后调用该函数一次。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "setTimeout",
                      "accepted": [
                            "setTimeout",
                            "setTimeout()",
                            "window.setTimeout",
                            "window.setTimeout()"
                      ],
                      "caseInsensitive": false,
                      "explain": "全局方法 `setTimeout(fn, delay)`（注意 `T` 大写，`o` 小写）在等待指定毫秒数后将回调推入宏任务队列执行一次。"
                }
          ],
          "explanation": "`setTimeout` 实现单次延迟执行并返回定时器 ID，在触发前可调用 `clearTimeout(timerId)` 取消执行，常用于防抖（Debounce）与延时提示。",
          "variantTip": "**同类考法举一反三**：两大定时器对比——单次延时执行用 `setTimeout`（配 `clearTimeout`），每隔指定毫秒周期性重复执行用 `setInterval`（配 `clearInterval`）。"
    },
    {
          "id": 178,
          "origNo": "练习3#40",
          "type": "blank",
          "score": 1.0,
          "category": "JS数组条件过滤",
          "stem": "在JavaScript中，使用____方法可以创建一个新的数组，该数组由原数组中满足指定条件的元素组成。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "filter",
                      "accepted": [
                            "filter",
                            "filter()",
                            "Array.prototype.filter",
                            "Array.prototype.filter()"
                      ],
                      "caseInsensitive": false,
                      "explain": "高阶方法 `filter(callback)` 遍历数组，将所有令回调函数返回真值（truthy）的元素收集为一个新数组返回。"
                }
          ],
          "explanation": "`arr.filter(item => item > 60)` 专门用于按条件筛选子集，不改变原数组；若没有任何元素满足条件，则安全返回空数组 `[]`。",
          "variantTip": "**同类考法举一反三**：数组遍历高阶方法横向对比——筛选子集用 `filter`，一对一映射转换用 `map`，查找首个匹配元素用 `find`，累加聚合用 `reduce`。"
    },
    {
          "id": 179,
          "origNo": "练习3#41",
          "type": "blank",
          "score": 1.0,
          "category": "JS严格相等运算符",
          "stem": "JavaScript中，用于判断两个值是否严格相等（不会进行类型转换）的运算符是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "===",
                      "accepted": [
                            "==="
                      ],
                      "caseInsensitive": false,
                      "explain": "全等（严格相等）运算符 `===` 同时比较两侧操作数的数据类型与值，类型不同直接返回 `false`，不做隐式转换。"
                }
          ],
          "explanation": "JS 中 `==` 会在比较前进行复杂的隐式类型转换（如 `0 == ''` 为 `true`），而 `===` 要求类型与值均一致，工程规范要求一律优先使用 `===` 与 `!==`。",
          "variantTip": "**同类考法举一反三**：注意 `===` 的两个特殊边界——`NaN === NaN` 结果为 `false`（检测 `NaN` 应使用 `Number.isNaN()`），而 `+0 === -0` 结果为 `true`（`Object.is` 可区分两者）。"
    },
    {
          "id": 180,
          "origNo": "练习3#42",
          "type": "blank",
          "score": 1.0,
          "category": "JS模块化导出",
          "stem": "在JavaScript中，模块化规范CommonJS中，用于导出模块成员的关键字是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "module.exports",
                      "accepted": [
                            "module.exports",
                            "exports",
                            "module.exports / exports",
                            "module.exports/exports",
                            "exports / module.exports"
                      ],
                      "caseInsensitive": false,
                      "explain": "Node.js 采用的 CommonJS 规范通过 `module.exports`（或其初始引用别名 `exports`）向外暴露模块成员。"
                }
          ],
          "explanation": "CommonJS 模块中使用 `module.exports = {...}` 导出、使用 `require('./mod')` 同步导入；注意最终真正被导出的是 `module.exports` 所指向的对象。",
          "variantTip": "**同类考法举一反三**：CommonJS（`require` + `module.exports`，运行时加载）与 ES6 Module（`import` + `export` / `export default`，编译时静态绑定）是期末简答必考对比点。"
    },
    {
          "id": 181,
          "origNo": "练习3#43",
          "type": "blank",
          "score": 1.0,
          "category": "JS数组类型检测",
          "stem": "JavaScript中，判断一个变量是否为数组的最可靠方法是使用____操作符结合Array构造器。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "instanceof",
                      "accepted": [
                            "instanceof",
                            "Array.isArray",
                            "Array.isArray()",
                            "isArray"
                      ],
                      "caseInsensitive": false,
                      "explain": "题干限定“操作符结合 `Array` 构造器”即 `arr instanceof Array`，故填 `instanceof`。"
                }
          ],
          "explanation": "因为 `typeof []` 返回 `'object'` 无法区分数组与普通对象，结合构造器检测需用 `arr instanceof Array` 操作符或 `Array.isArray(arr)` 静态方法。",
          "variantTip": "**同类考法举一反三**：审题看清问“操作符”（填 `instanceof`，写法 `x instanceof Array`）还是问“方法”（填 `Array.isArray()` 或 `Object.prototype.toString.call(x)`）。"
    },
    {
          "id": 182,
          "origNo": "练习3#44",
          "type": "blank",
          "score": 1.0,
          "category": "JS异步等待关键字",
          "stem": "JavaScript中，用于暂停当前async函数执行并等待Promise解决的关键字是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "await",
                      "accepted": [
                            "await"
                      ],
                      "caseInsensitive": false,
                      "explain": "全小写关键字 `await` 只能在 `async` 函数（或 ES2022 顶层模块）中使用，暂停后续代码直至右侧 `Promise` 完成并返回结果。"
                }
          ],
          "explanation": "`async/await` 是基于 `Promise` 的语法糖：`async` 函数总是返回 `Promise`，内部 `await` 以同步直观的写法解包成功值，配合 `try...catch` 捕获拒绝异常。",
          "variantTip": "**同类考法举一反三**：若 `await` 等待的 `Promise` 变为 `rejected` 状态且未用 `try...catch` 包裹，会导致整个 `async` 函数返回的 `Promise` 直接进入 `rejected` 状态。"
    },
    {
          "id": 183,
          "origNo": "练习3#45",
          "type": "blank",
          "score": 1.0,
          "category": "JS数组尾部追加",
          "stem": "JavaScript中，使用____方法可以向数组的末尾添加一个或多个元素，并返回新的数组长度。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "push",
                      "accepted": [
                            "push",
                            "push()",
                            "Array.prototype.push",
                            "Array.prototype.push()"
                      ],
                      "caseInsensitive": false,
                      "explain": "数组方法 `push(...items)` 直接在原数组末尾追加一个或多个元素，注意其返回值是**追加后的新数组长度**而非新数组。"
                }
          ],
          "explanation": "`arr.push(x)` 会直接修改原数组并返回新的 `length` 值，时间复杂度 O(1)，是 JS 模拟栈（后进先出 LIFO）入栈操作的标准 API。",
          "variantTip": "**同类考法举一反三**：数组首尾增删四件套——尾部添加 `push`（返新长度）、尾部弹出 `pop`（返被删项）、头部添加 `unshift`（返新长度）、头部移除 `shift`（返被删项）。"
    },
    {
          "id": 184,
          "origNo": "练习3#46",
          "type": "blank",
          "score": 1.0,
          "category": "ES6块级作用域声明",
          "stem": "在JavaScript中，用于声明块级作用域变量的关键字是____和____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "let",
                      "accepted": [
                            "let",
                            "const"
                      ],
                      "caseInsensitive": false,
                      "explain": "`let` 用于声明可重新赋值的块级作用域变量（不存在 `var` 变量提升初始化，存在暂时性死区 TDZ）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "const",
                      "accepted": [
                            "const",
                            "let"
                      ],
                      "caseInsensitive": false,
                      "explain": "`const` 用于声明块级作用域常量，声明时必须赋初值且绑定引用不可更改（两空按 `let`、`const` 填写最规范）。"
                }
          ],
          "explanation": "ES6 引入 `let` 与 `const` 彻底让 `{}` 花括号（如 `if`、`for` 块）具备真正的块级作用域，且同一作用域内禁止重复声明。",
          "variantTip": "**同类考法举一反三**：经典面试题——`for (var i = 0; i < 3; i++)` 内延时打印全输出 `3`，将 `var` 改为 `let` 后每次迭代产生独立块级绑定，依次输出 `0, 1, 2`。"
    },
    {
          "id": 185,
          "origNo": "练习3#47",
          "type": "blank",
          "score": 1.0,
          "category": "DOM事件流三阶段",
          "stem": "JavaScript中，事件流的三个阶段依次是捕获阶段、目标阶段和____阶段。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "冒泡",
                      "accepted": [
                            "冒泡",
                            "冒泡阶段",
                            "事件冒泡",
                            "bubbling"
                      ],
                      "caseInsensitive": true,
                      "explain": "DOM 标准事件流依次经历从外向内的“捕获阶段”、到达触发源的“目标阶段”与从内向外回传的“冒泡”阶段。"
                }
          ],
          "explanation": "W3C DOM 事件流规定了捕获 → 目标 → 冒泡三阶段；`addEventListener(type, fn, useCapture)` 第三个参数默认为 `false`，即默认在冒泡阶段触发。",
          "variantTip": "**同类考法举一反三**：**事件委托（事件代理）**正是利用“事件冒泡”机制，将多个动态子元素的监听器统一绑定到父容器上，通过 `e.target` 精准识别实际点击源。"
    },
    {
          "id": 186,
          "origNo": "练习3#48",
          "type": "blank",
          "score": 1.0,
          "category": "JS字符串转整数",
          "stem": "JavaScript中，使用____方法可以将字符串转换为整数，该方法会忽略字符串开头的空白，直到遇到第一个非空白字符。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "parseInt",
                      "accepted": [
                            "parseInt",
                            "parseInt()",
                            "Number.parseInt",
                            "Number.parseInt()"
                      ],
                      "caseInsensitive": false,
                      "explain": "`parseInt(str, radix)`（注意 `I` 大写）自动忽略前导空白，从首个数字/正负号解析至首个非数字字符并返回整数。"
                }
          ],
          "explanation": "`parseInt('  42px', 10)` 返回整数 `42`（而 `Number('42px')` 返回 `NaN`）；若首个非空字符不是数字或符号（如 `'abc12'`），则返回 `NaN`。",
          "variantTip": "**同类考法举一反三**：实战调用 `parseInt(str, 10)` 建议显式传入第二个基数参数 `10`（十进制）；若需保留小数部分（如 `'3.14em'` → `3.14`），应改用 `parseFloat()`。"
    },
    {
          "id": 187,
          "origNo": "练习3#49",
          "type": "blank",
          "score": 1.0,
          "category": "Promise状态机",
          "stem": "在JavaScript中，异步编程的Promise对象有三种状态，分别是pending、fulfilled和____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "rejected",
                      "accepted": [
                            "rejected"
                      ],
                      "caseInsensitive": true,
                      "explain": "`Promise` 仅有三种状态：进行中 `pending`、已成功 `fulfilled` 和已失败 `rejected`。"
                }
          ],
          "explanation": "`Promise` 状态具有单向不可逆性：只能从 `pending` 变为 `fulfilled` 或从 `pending` 变为 `rejected`，一旦敲定（settled）便永久凝固不再改变。",
          "variantTip": "**同类考法举一反三**：`fulfilled` 触发 `.then()` 的第一个成功回调，`rejected` 触发 `.catch()`（或 `.then()` 的第二个回调），而 `.finally()` 无论成功失败都会执行。"
    },
    {
          "id": 188,
          "origNo": "练习3#50",
          "type": "blank",
          "score": 1.0,
          "category": "JS函数this指向",
          "stem": "在JavaScript中，函数内部通过____关键字可以访问当前函数所属的对象实例。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "this",
                      "accepted": [
                            "this"
                      ],
                      "caseInsensitive": false,
                      "explain": "全小写关键字 `this` 是函数执行上下文的动态绑定指针，作为对象方法或构造函数调用时指向所属对象实例。"
                }
          ],
          "explanation": "普通函数中 `this` 取决于**调用方式**：`obj.fn()` 指向 `obj`，`new Fn()` 指向新实例，独立调用非严格模式指向 `window`（严格模式为 `undefined`）。",
          "variantTip": "**同类考法举一反三**：注意箭头函数没有自己的 `this`！箭头函数内部的 `this` 在定义时静态继承外层词法作用域，且无法被 `call`、`apply`、`bind` 修改。"
    },
    {
          "id": 189,
          "origNo": "练习4#40",
          "type": "blank",
          "score": 1.0,
          "category": "类型检测与严格判等",
          "stem": "JavaScript中，用于检测数据类型的运算符是____，用于判断两个值是否绝对相等（包括类型）的运算符是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "typeof",
                      "accepted": [
                            "typeof",
                            "instanceof"
                      ],
                      "caseInsensitive": false,
                      "explain": "一元运算符 `typeof`（全小写）用于检测值的数据类型并返回小写类型字符串，如 `'number'`、`'string'`、`'function'`。"
                },
                {
                      "label": "第 2 空",
                      "standard": "===",
                      "accepted": [
                            "==="
                      ],
                      "caseInsensitive": false,
                      "explain": "严格相等运算符 `===` 要求两侧值的类型与内容完全一致才返回 `true`，避免了 `==` 隐式转换带来的意外 Bug。"
                }
          ],
          "explanation": "`typeof x === 'string'` 是前端判断基本类型的标准组合写法；牢记 `typeof` 返回值永远是字符串类型，且严格判等用三个等号 `===`。",
          "variantTip": "**同类考法举一反三**：`typeof` 共 8 种返回值：`'undefined'`、`'boolean'`、`'number'`、`'bigint'`、`'string'`、`'symbol'`、`'function'` 及 `'object'`（含 `null` 与数组）。"
    },
    {
          "id": 190,
          "origNo": "练习4#41",
          "type": "blank",
          "score": 1.0,
          "category": "数组判断与文本省略",
          "stem": "JavaScript中，判断一个变量是否为数组的方法是____，CSS中用于设置文本溢出显示省略号的属性组合是text-overflow: ellipsis、overflow: hidden和____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "Array.isArray()",
                      "accepted": [
                            "Array.isArray()",
                            "Array.isArray",
                            "isArray()",
                            "isArray"
                      ],
                      "caseInsensitive": false,
                      "explain": "ES5 静态方法 `Array.isArray(val)` 是判断变量是否为数组的最标准可靠方法，即使跨 `iframe` 也能准确识别。"
                },
                {
                      "label": "第 2 空",
                      "standard": "white-space: nowrap",
                      "accepted": [
                            "white-space: nowrap",
                            "white-space:nowrap",
                            "white-space: nowrap;",
                            "white-space:nowrap;"
                      ],
                      "caseInsensitive": true,
                      "explain": "单行省略号三件套：不换行 `white-space: nowrap`、隐藏 `overflow: hidden` 与 `ellipsis`。"
                }
          ],
          "explanation": "JS 用 `Array.isArray()` 精准判定数组；CSS 单行省略号必须先用 `white-space: nowrap` 阻止文本自动折行，否则文本只会向下撑高而不会触发水平溢出省略。",
          "variantTip": "**同类考法举一反三**：多行（如 2 行）溢出省略需改用 `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`。"
    },
    {
          "id": 191,
          "origNo": "练习4#42",
          "type": "blank",
          "score": 1.0,
          "category": "绝对定位与DOM查询",
          "stem": "在CSS中，用于实现元素绝对定位的属性是____，而JavaScript中用于获取DOM元素的常用方法之一是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "position: absolute",
                      "accepted": [
                            "position: absolute",
                            "position:absolute",
                            "position: absolute;",
                            "position:absolute;",
                            "absolute",
                            "position"
                      ],
                      "caseInsensitive": true,
                      "explain": "CSS 实现绝对定位需设置 `position: absolute`，再配合 `top`/`right`/`bottom`/`left` 偏移量精准控制坐标。"
                },
                {
                      "label": "第 2 空",
                      "standard": "document.querySelector()",
                      "accepted": [
                            "document.querySelector()",
                            "document.querySelector",
                            "querySelector()",
                            "querySelector",
                            "document.getElementById()",
                            "document.getElementById",
                            "getElementById()",
                            "getElementById",
                            "document.querySelectorAll()",
                            "document.querySelectorAll",
                            "querySelectorAll()",
                            "querySelectorAll",
                            "document.getElementsByClassName()",
                            "document.getElementsByClassName",
                            "getElementsByClassName()",
                            "getElementsByClassName",
                            "document.getElementsByTagName()",
                            "document.getElementsByTagName",
                            "getElementsByTagName()",
                            "getElementsByTagName"
                      ],
                      "caseInsensitive": false,
                      "explain": "`document.querySelector()` 或 `getElementById()` 为常用 DOM 获取方法，区分大小写。"
                }
          ],
          "explanation": "绝对定位 `position: absolute` 用于角标、下拉浮层等脱离标准流的叠放布局；JS 通过 `querySelector` 或 `getElementById` 获取节点后即可动态修改其样式或内容。",
          "variantTip": "**同类考法举一反三**：`querySelectorAll()` 返回的是**静态** `NodeList`（支持 `forEach`），而 `getElementsByClassName()` 返回的是随 DOM 增删实时变化的**动态** `HTMLCollection`。"
    },
    {
          "id": 192,
          "origNo": "练习4#43",
          "type": "blank",
          "score": 1.0,
          "category": "媒体查询与阻止冒泡",
          "stem": "在CSS中，用于实现响应式布局的媒体查询语法是@media ____，而JavaScript中用于阻止事件冒泡的方法是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "screen",
                      "accepted": [
                            "screen",
                            "only screen",
                            "all",
                            "screen and (max-width: 768px)",
                            "(max-width: 768px)",
                            "媒体类型 and (媒体特性)",
                            "mediatype and (expressions)"
                      ],
                      "caseInsensitive": true,
                      "explain": "响应式媒体查询针对屏幕设备的标准引导关键字为 `@media screen`（后常接 `and (max-width: 768px)` 等断点条件）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "event.stopPropagation()",
                      "accepted": [
                            "event.stopPropagation()",
                            "e.stopPropagation()",
                            "stopPropagation()",
                            "stopPropagation",
                            "event.stopPropagation",
                            "e.stopPropagation"
                      ],
                      "caseInsensitive": false,
                      "explain": "调用事件对象的 `stopPropagation()` 方法可阻止当前事件沿 DOM 树向上冒泡触发父级元素上的同类事件监听器。"
                }
          ],
          "explanation": "CSS3 响应式设计核心是 `@media screen and (max-width: ...)` 按视口宽度切换布局；JS 中通过 `e.stopPropagation()` 隔离嵌套元素间的点击冒泡干扰。",
          "variantTip": "**同类考法举一反三**：编写 `@media` 条件时，`and` 两侧**必须留空格**（如 `@media screen and (max-width: 768px)`），若漏掉空格连写会导致整条媒体查询语法失效！"
    },
    {
          "id": 193,
          "origNo": "练习4#44",
          "type": "blank",
          "score": 1.0,
          "category": "CSS选择器优先级",
          "stem": "在WEB开发中，CSS选择器的优先级规则中，ID选择器的优先级____类选择器，属性选择器的优先级____伪类选择器。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "高于",
                      "accepted": [
                            "高于",
                            "大于",
                            ">",
                            "优于"
                      ],
                      "caseInsensitive": true,
                      "explain": "ID 选择器权重为 `(0,1,0,0)`，类选择器权重为 `(0,0,1,0)`，因此 ID 选择器的优先级高于（大于）类选择器。"
                },
                {
                      "label": "第 2 空",
                      "standard": "等于",
                      "accepted": [
                            "等于",
                            "相同",
                            "等同于",
                            "=",
                            "=="
                      ],
                      "caseInsensitive": true,
                      "explain": "属性选择器（如 `[type=\"text\"]`）、伪类选择器（如 `:hover`）与类选择器同属 `(0,0,1,0)` 级，两者优先级相等！"
                }
          ],
          "explanation": "CSS 选择器权重四元组中：行内样式 `(1,0,0,0)` > ID `(0,1,0,0)` > 类 / 属性 / 伪类 `(0,0,1,0)` > 标签 / 伪元素 `(0,0,0,1)` > 通配符 `*` `(0,0,0,0)`。",
          "variantTip": "**同类考法举一反三**：类 `.btn`、属性 `[disabled]`、伪类 `:hover` 权重完全相等（均为 `0,0,1,0`），同时命中时后写覆盖先写；伪元素 `::after` 则与标签同属 `0,0,0,1`。"
    },
    {
          "id": 194,
          "origNo": "练习4#45",
          "type": "blank",
          "score": 1.0,
          "category": "前端三层分离职责",
          "stem": "在WEB前端开发中，CSS用于控制页面的____，JavaScript用于实现页面的____交互效果。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "样式",
                      "accepted": [
                            "样式",
                            "外观",
                            "表现",
                            "外观样式",
                            "视觉样式",
                            "布局与样式",
                            "样式与布局",
                            "表现层"
                      ],
                      "caseInsensitive": true,
                      "explain": "Web 前端标准三层分离中，HTML 负责结构层，CSS 负责表现层——即控制页面的视觉外观、布局与“样式”。"
                },
                {
                      "label": "第 2 空",
                      "standard": "动态",
                      "accepted": [
                            "动态",
                            "行为",
                            "动态行为",
                            "行为与",
                            "用户",
                            "逻辑"
                      ],
                      "caseInsensitive": true,
                      "explain": "JavaScript 负责行为层，结合题干后文“交互效果”，此处填“动态”（或“行为”），构成实现页面动态交互效果。"
                }
          ],
          "explanation": "现代 Web 前端工程遵循“结构（HTML）、表现/样式（CSS）、行为/动态交互（JavaScript）”三层分离原则，降低耦合度并提升可维护性。",
          "variantTip": "**同类考法举一反三**：熟记前端三剑客标准对应词——HTML 管**结构/内容**（Structure），CSS 管**表现/样式**（Presentation），JavaScript 管**行为/动态交互**（Behavior）。"
    },
    {
          "id": 195,
          "origNo": "练习4#46",
          "type": "blank",
          "score": 1.0,
          "category": "盒模型总宽度计算",
          "stem": "CSS的盒模型中，元素总宽度的计算公式为：内容宽度 + ____ + ____ +左右外边距。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "左右内边距",
                      "accepted": [
                            "左右内边距",
                            "内边距",
                            "左右内边距宽度",
                            "左内边距+右内边距",
                            "padding-left+padding-right",
                            "padding-left + padding-right",
                            "左右padding",
                            "padding",
                            "左右边框",
                            "左右边框宽度"
                      ],
                      "caseInsensitive": true,
                      "explain": "由内向外第一层附加宽度为“左右内边距”（`padding-left + padding-right`，注意必须算左右两侧之和）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "左右边框",
                      "accepted": [
                            "左右边框",
                            "左右边框宽度",
                            "边框",
                            "边框宽度",
                            "左边框+右边框",
                            "border-left+border-right",
                            "border-left + border-right",
                            "左右border",
                            "border",
                            "左右内边距",
                            "内边距"
                      ],
                      "caseInsensitive": true,
                      "explain": "由内向外第二层附加宽度为“左右边框”（`border-left + border-right`），再加上左右外边距即为外部总占宽。"
                }
          ],
          "explanation": "W3C 标准盒模型（`box-sizing: content-box`）中，元素在页面所占总宽度 = `width`（内容宽度）+ 左右内边距 + 左右边框宽度 + 左右外边距。",
          "variantTip": "**同类考法举一反三**：切忌只加单边！如 `width:100px; padding:10px; border:2px solid; margin:5px`，标准总宽为 `100+20+4+10=134px`，`border-box` 下为 `110px`。"
    },
    {
          "id": 196,
          "origNo": "练习4#47",
          "type": "blank",
          "score": 1.0,
          "category": "CSS内外边距属性",
          "stem": "在CSS中，用于设置元素外边距的属性是____，用于设置内边距的属性是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "margin",
                      "accepted": [
                            "margin"
                      ],
                      "caseInsensitive": true,
                      "explain": "`margin` 用于设置元素边框外部与其他相邻盒子之间的透明外边距，可取负值，垂直方向相邻块可能发生外边距合并。"
                },
                {
                      "label": "第 2 空",
                      "standard": "padding",
                      "accepted": [
                            "padding"
                      ],
                      "caseInsensitive": true,
                      "explain": "`padding` 用于设置元素内容与边框之间的内边距，不可取负值，默认盒模型下增大 `padding` 会撑大盒子尺寸。"
                }
          ],
          "explanation": "`margin`（外边距，管盒子与外部间距）与 `padding`（内边距，管边框与内部内容间距）是 CSS 盒模型排版最基础的一对空间控制属性。",
          "variantTip": "**同类考法举一反三**：`margin` 的两大高频特性——① 可以设为**负值**（`padding` 设负值无效）；② 普通文档流中上下相邻块级元素的垂直 `margin` 会发生**外边距折叠（取较大者）**，左右水平 `margin` 不会折叠。"
    },
    {
          "id": 197,
          "origNo": "练习4#48",
          "type": "blank",
          "score": 1.0,
          "category": "块级变量与异步语法",
          "stem": "JavaScript中，用于声明块级作用域变量的关键字是____，而实现异步操作的常用语法结构之一是____。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "let",
                      "accepted": [
                            "let",
                            "const",
                            "let/const",
                            "let / const",
                            "let和const",
                            "let、const"
                      ],
                      "caseInsensitive": false,
                      "explain": "题干明确说“块级作用域变量”，标准填全小写关键字 `let`（只读常量用 `const`，并列填 `let/const` 亦兼容）。"
                },
                {
                      "label": "第 2 空",
                      "standard": "async/await",
                      "accepted": [
                            "async/await",
                            "async / await",
                            "Promise",
                            "回调函数",
                            "callback"
                      ],
                      "caseInsensitive": false,
                      "explain": "JS 实现异步操作的现代主流语法结构为 `async/await`（或基于 `Promise` 对象链式调用，注意 `Promise` 首字母大写）。"
                }
          ],
          "explanation": "ES6+ 现代前端开发中，块级变量声明统一采用 `let`/`const` 取代 `var`，异步流程控制统一采用 `Promise` 与 `async/await` 语法结构。",
          "variantTip": "**同类考法举一反三**：JS 异步演进路线——回调函数（易陷回调地狱）→ ES6 `Promise`（`.then/.catch` 链式微任务）→ ES2017 `async/await`（用同步风格写异步逻辑）。"
    },
    {
          "id": 198,
          "origNo": "练习4#49",
          "type": "blank",
          "score": 1.0,
          "category": "JS三类变量声明",
          "stem": "JavaScript中，用于声明变量的关键字有____、let和const，其中具有块级作用域的是____与const。",
          "blanks": [
                {
                      "label": "第 1 空",
                      "standard": "var",
                      "accepted": [
                            "var"
                      ],
                      "caseInsensitive": false,
                      "explain": "JS 三大变量声明关键字为 ES5 的 `var` 与 ES6 的 `let`、`const`；`var` 仅具函数作用域/全局作用域且存在变量提升。"
                },
                {
                      "label": "第 2 空",
                      "standard": "let",
                      "accepted": [
                            "let"
                      ],
                      "caseInsensitive": false,
                      "explain": "`var` 无块级作用域，具有块级作用域（受 `{}` 限制且存在暂时性死区）的是全小写关键字 `let` 与 `const`。"
                }
          ],
          "explanation": "`var` 存在变量提升、允许重复声明且会穿透 `if`/`for` 代码块；ES6 的 `let` 与 `const` 引入块级作用域与暂时性死区（TDZ），从根源消除了变量污染。",
          "variantTip": "**同类考法举一反三**：全局作用域下用 `var a = 1` 声明会自动挂载为 `window.a` 属性，而用 `let b = 2` 或 `const c = 3` 声明则不会污染全局 `window` 对象。"
    },
    {
          "id": 199,
          "origNo": "期末同型·简答1",
          "type": "short",
          "score": 3.0,
          "category": "语义化与表单校验",
          "stem": "简述 HTML5 语义化结构标签体系与表单原生验证机制：\n(1) 说明 `<header>`、`<nav>`、`<main>`、`<article>`、`<aside>`、`<footer>` 六大语义化结构标签各自的页面职责；\n(2) 阐述使用语义化标签替代全篇 `<div>` 的三大核心优势；\n(3) 说明表单原生验证属性 `required`、`minlength`、`pattern` 与 `type=\"email\"` 的校验作用及提交拦截机制，并写出简短示例。",
          "standardAnswer": "(1) 六大语义化结构标签职责：\n- `<header>`：定义页面或内容区块的页眉（常放品牌 Logo、主标题）。\n- `<nav>`：定义主导航链接区域（顶部菜单、目录或面包屑导航）。\n- `<main>`：定义当前文档唯一的主体核心内容区（每页仅限一个非隐藏 `<main>`）。\n- `<article>`：定义可独立分发或复用的完整内容块（如博客文章、新闻帖子）。\n- `<aside>`：定义与主内容间接相关的侧边栏或附属信息（推荐阅读、目录栏）。\n- `<footer>`：定义页面或章节底部页脚（版权声明、备案号、友情链接）。\n\n(2) 语义化三大核心优势：\n① **利于 SEO（搜索引擎优化）**：爬虫能精准识别文档层级权重，提升检索排名；\n② **提升无障碍访问（A11y）**：便于屏幕阅读器识别地标区域，辅助视障用户导航；\n③ **增强代码可读性与可维护性**：告别“div 嵌套地狱”，团队协作结构一目了然。\n\n(3) 表单原生验证属性与校验机制：\n- `required`：必填校验，值为空时禁止提交表单；\n- `minlength=\"6\"`：限制输入字符的最小长度；\n- `pattern=\"^[A-Za-z0-9]{4,12}$\"`：按指定正则表达式校验输入格式；\n- `type=\"email\"`：自动校验输入是否符合 `用户名@域名` 邮箱格式。\n- **校验触发机制**：点击提交触发 `submit` 前，浏览器自动执行约束验证；若任一控件未通过，自动拦截提交、聚焦首个非法控件并弹出原生提示气泡（可配合 CSS `:valid` / `:invalid` 伪类或 JS `form.checkValidity()` 定制交互，在 `<form novalidate>` 下可关闭原生气泡）。\n```html\n<form action=\"/register\" method=\"post\">\n  \u003c!-- 必填且自动校验邮箱格式 -->\n  <input type=\"email\" name=\"email\" required />\n  \u003c!-- 必填、最少6位且匹配字母数字正则 -->\n  <input type=\"password\" name=\"pwd\"\n         required minlength=\"6\"\n         pattern=\"^[A-Za-z0-9]{6,16}$\" />\n  <button type=\"submit\">立即注册</button>\n</form>\n```",
          "partialSample": "【速记口诀：六大标签三优势，四项校验拦提交】\n1. 六大职责：<header>页眉、<nav>主导航、<main>唯一主体、<article>独立文章、<aside>附属侧栏、<footer>页脚。\n2. 三大优势：① 利于 SEO 搜索引擎检索排名；② 提升无障碍（A11y）屏幕阅读器访问；③ 增强代码可读性与可维护性。\n3. 原生校验：required 必填、minlength 最小长度、pattern 正则匹配、type=\"email\" 校验邮箱格式；submit 提交前浏览器自动约束验证并拦截非法提交，可配合 :invalid 伪类、form.checkValidity() 或 novalidate 定制。\n示例：<input type=\"email\" required minlength=\"6\" />",
          "techTokens": [
                "<header>",
                "<nav>",
                "<main>",
                "<article>",
                "required",
                "minlength",
                "pattern",
                "checkValidity"
          ],
          "explanation": "本题串联 HTML5 两大基石考点：第 (1)(2) 问考查结构层语义标签职责及对爬虫（SEO）、读屏设备（无障碍）与开发者维护的价值；第 (3) 问考查 HTML5 原生表单约束验证属性及浏览器在 `submit` 前自动校验拦截的机制。",
          "variantTip": "**同类考法举一反三**：注意 `<section>`（带标题的主题分块）与 `<article>`（脱离上下文仍完整的独立文章）的辨析；表单若需完全接管为自定义 JS 校验提示，需在 `<form>` 上添加布尔属性 `novalidate` 关闭浏览器默认气泡。",
          "keypoints": [
            {
              "label": "① 准确阐明 header/nav/main/article/aside/footer 六大标签职责",
              "weight": 0.3,
              "patterns": [/header[\s\S]*nav[\s\S]*main[\s\S]*article[\s\S]*aside[\s\S]*footer/i]
            },
            {
              "label": "② 答出 SEO、无障碍访问（读屏器）与代码可维护性三大优势",
              "weight": 0.25,
              "patterns": [/(?:SEO|搜索引擎)[\s\S]*(?:无障碍|屏幕阅读器|读屏|A11y)[\s\S]*(?:可读性|可维护|维护)/i]
            },
            {
              "label": "③ 说明 required、minlength、pattern 与 type=\"email\" 校验规则",
              "weight": 0.25,
              "patterns": [/required[\s\S]*minlength[\s\S]*pattern[\s\S]*email/i]
            },
            {
              "label": "④ 阐述表单提交前自动拦截机制及 :invalid / checkValidity 配合",
              "weight": 0.2,
              "patterns": [/(?:拦截|阻止提交|禁止提交|约束验证)[\s\S]*(?:invalid|checkValidity|novalidate)/i]
            }
          ]
    },
    {
          "id": 200,
          "origNo": "期末同型·简答2",
          "type": "short",
          "score": 3.0,
          "category": "CSS盒模型与清浮动",
          "stem": "结合 CSS 盒模型与浮动布局原理回答下列问题：\n(1) 对比标准盒模型（`box-sizing: content-box`）与怪异/IE 盒模型（`box-sizing: border-box`）的宽度计算差异；若某元素设置 `width: 200px; padding: 20px; border: 5px solid #333; margin: 10px`，分别计算两种模式下元素可见框宽度与外部布局总占宽；\n(2) 解释子元素设置 `float: left` 后未设高度的父容器发生“高度塌陷”的原因；\n(3) 写出基于 BFC 与 `.clearfix::after` 伪元素的两种主流清除浮动方案代码。",
          "standardAnswer": "(1) 标准盒模型与 IE/怪异盒模型宽度计算差异：\n- **标准盒模型（`box-sizing: content-box`，默认值）**：CSS `width` 仅指内容区（content）宽度。\n  - 元素可见框宽度 = `200 + 20×2 + 5×2 = 250px`；\n  - 含外边距布局总占宽 = `250 + 10×2 = 270px`。\n- **怪异/IE 盒模型（`box-sizing: border-box`）**：CSS `width` 已包含 `content + padding + border`（此时内容区宽度被内缩为 `200 - 40 - 10 = 150px`）。\n  - 元素可见框宽度 = `200px`；\n  - 含外边距布局总占宽 = `200 + 10×2 = 220px`。\n\n(2) 父容器高度塌陷原因：\n子元素设置 `float: left/right` 后会**脱离普通文档流**（半脱离），未显式指定 `height` 的块级父容器在计算自身高度时无法感知浮动子元素的高度，导致父容器高度塌陷（计算高度坍缩为 `0`），进而使后续标准流兄弟元素向上错位重叠。\n\n(3) 两种主流清除浮动 CSS 方案：\n```css\n/* 方案一：触发父容器 BFC（推荐无副作用的 flow-root） */\n.parent-bfc {\n  display: flow-root; /* 或 overflow: hidden; */\n}\n\n/* 方案二：经典 .clearfix 伪元素闭合浮动（无溢出裁剪风险） */\n.clearfix::after {\n  content: \"\";\n  display: block;\n  clear: both;\n  height: 0;\n  visibility: hidden;\n}\n```",
          "partialSample": "【速记口诀：标准外扩怪异内缩，浮动塌陷双法闭合】\n1. 盒模型计算：标准盒 content-box 的 width 仅含内容区，可见框宽 200+40+10=250px，总占宽 250+20=270px；怪异盒 border-box 的 width 含内容+padding+border，可见框宽 200px，总占宽 200+20=220px。\n2. 高度塌陷：子元素设 float: left 脱离普通文档流，未设高度的父容器无法感知其高度，导致父容器计算高度塌陷为 0。\n3. 两种清浮动代码（触发 BFC 与伪元素闭合）：\n.parent-bfc { display: flow-root; }\n.clearfix::after {\n  content: \"\"; display: block; clear: both;\n}",
          "techTokens": [
                "content-box",
                "border-box",
                "float",
                "BFC",
                "flow-root",
                "::after",
                "clear: both"
          ],
          "explanation": "本题综合考查盒模型数值计算与浮动副作用治理。工程实践中常全局设置 `*, *::before, *::after { box-sizing: border-box; }` 防止内边距撑破栅格；BFC 在计算高度时会将内部浮动子元素一并纳入（“BFC 闭合浮动”），而 `::after` 伪元素通过在容器末尾生成块级节点执行 `clear: both` 撑开父容器。",
          "variantTip": "**同类考法举一反三**：BFC 除清除内部浮动外，还有两大期末高频用途——① **阻止父子或相邻块垂直外边距（margin）塌陷合并**；② **令自适应主栏不与左侧浮动栏重叠**（自适应两栏布局）。注意 `overflow: hidden` 虽能触发 BFC，但会裁切超出父盒的下拉菜单或阴影，现代 CSS 首选 `display: flow-root`。",
          "keypoints": [
            {
              "label": "① 阐明 content-box 与 border-box 差异并算对 250px/270px 与 200px/220px",
              "weight": 0.35,
              "patterns": [/content-box[\s\S]*(?:250|270)[\s\S]*border-box[\s\S]*(?:200|220)/i]
            },
            {
              "label": "② 解释 float 子元素脱离文档流导致父容器计算高度坍缩",
              "weight": 0.2,
              "patterns": [/float[\s\S]*脱离[\s\S]*文档流[\s\S]*(?:塌陷|坍缩)/i]
            },
            {
              "label": "③ 给出触发 BFC（display: flow-root 或 overflow: hidden）方案",
              "weight": 0.2,
              "patterns": [/BFC[\s\S]*(?:flow-root|overflow\s*:\s*(?:hidden|auto))/i]
            },
            {
              "label": "④ 完整写出 .clearfix::after 伪元素（含 content、display: block、clear: both）",
              "weight": 0.25,
              "patterns": [/::?after[\s\S]*content[\s\S]*display\s*:\s*(?:block|table)[\s\S]*clear\s*:\s*both/i]
            }
          ]
    },
    {
          "id": 201,
          "origNo": "期末同型·简答3",
          "type": "short",
          "score": 3.0,
          "category": "CSS优先级与层叠",
          "stem": "详述 CSS 选择器优先级（Specificity）权重计算与层叠判定规则：\n(1) 按优先级从高到低列出完整层级（涵盖 `!important`、行内样式、ID、类/伪类/属性、标签/伪元素、通配符 `*` 与继承样式）及四元组 `(a, b, c, d)` 计分规则；\n(2) 说明关系组合符（空格、`>`、`+`、`~`）与否定伪类 `:not()` 对权重的影响；\n(3) 计算并比较 `#nav .item a:hover` 与 `#nav ul li.active a` 的权重高低；若 `.menu .link` 与 `nav [data-link]:hover` 同时作用于同一 `<a>` 元素，说明最终谁生效及原因。",
          "standardAnswer": "(1) CSS 优先级从高到低层级与四元组 `(a, b, c, d)` 规则：\n1. **`!important` 声明**：凌驾于一切选择器权重之上（最高优先级）；\n2. **行内样式 `style=\"...\"`**：记为 `(1, 0, 0, 0)`；\n3. **ID 选择器（如 `#app`）**：每出现 1 个，`b` 位加 1，记 `(0, 1, 0, 0)`；\n4. **类 `.cls`、伪类 `:hover`、属性选择器 `[type]`**：每出现 1 个，`c` 位加 1，记 `(0, 0, 1, 0)`；\n5. **标签选择器 `div`、伪元素 `::before`/`::after`**：每出现 1 个，`d` 位加 1，记 `(0, 0, 0, 1)`；\n6. **通配符 `*`**：权重为 `(0, 0, 0, 0)`，不增加任何位数；\n7. **继承样式**：无自身直接匹配权重（低于通配符 `*` 的直接命中）。\n*注：四元组从左至右逐位比较（`a → b → c → d`），低位数量再多也不会向高位十进制进位！*\n\n(2) 组合符与 `:not()` 权重规则：\n- 后代空格、子代 `>`、相邻兄弟 `+`、通用兄弟 `~` 等组合符权重均为 `0`；\n- `:not(X)` 伪类本身不计权重，括号内参数 `X` 按其实际选择器类型正常计分。\n\n(3) 实例计算与同权重层叠判定：\n- `#nav .item a:hover`：含 1 个 ID（`#nav`）、2 个类/伪类（`.item`、`:hover`）、1 个标签（`a`），权重为 **`(0, 1, 2, 1)`**；\n- `#nav ul li.active a`：含 1 个 ID（`#nav`）、1 个类（`.active`）、3 个标签（`ul, li, a`），权重为 **`(0, 1, 1, 3)`**；\n- 比较 `c` 位 `2 > 1`，故 **`#nav .item a:hover` 优先级更高**。\n- 对比 `.menu .link` `(0, 0, 2, 0)` 与 `nav [data-link]:hover` `(0, 0, 2, 1)`：后者多了标签 `nav`（`d` 位 `1 > 0`），故 **`nav [data-link]:hover` 优先**；若去掉 `nav` 变为 `[data-link]:hover` `(0, 0, 2, 0)`，则两者权重完全相等，按 **CSS 层叠“后声明覆盖前声明（就近覆盖）”** 原则，样式表中书写在后面的规则最终生效。\n```css\n/* 权重均为 (0, 0, 2, 0) 时，后声明者胜出 */\n.menu .link { color: #2563eb; }\n[data-link]:hover { color: #dc2626; } /* 同权重后写生效 */\n```",
          "partialSample": "【速记口诀：四位逐比不进位，同权后写覆盖前】\n1. 权重层级：!important > 行内样式(1,0,0,0) > ID(0,1,0,0) > 类/伪类(:hover)/属性(0,0,1,0) > 标签/伪元素(::after)(0,0,0,1) > 通配符*(0,0,0,0) > 继承样式；四元组从左至右逐位比较且绝不进位。\n2. 特殊计分：组合符（空格、>、+、~）权重为 0；:not(X) 本身不计权重，仅括号内参数 X 按实际选择器计分。\n3. 实例判定：#nav .item a:hover 为 (0, 1, 2, 1) > #nav ul li.active a 的 (0, 1, 1, 3)，前者优先；nav [data-link]:hover 为 (0, 0, 2, 1) > .menu .link 的 (0, 0, 2, 0)，前者生效（若同为 (0, 0, 2, 0) 则后声明覆盖前声明）。\n示例：.menu .link { color: blue; }",
          "techTokens": [
                "!important",
                ":hover",
                "::after",
                ":not",
                "(0, 1, 2, 1)",
                "(0, 1, 1, 3)"
          ],
          "explanation": "本题系统梳理 CSS 层叠与优先级核心算法。需特别区分伪类（单冒号如 `:hover`、`:nth-child`，与类同属 `c` 位）和伪元素（双冒号如 `::before`、`::after`，与标签同属 `d` 位），以及继承样式权重低于通配符 `*` 的高频陷阱。",
          "variantTip": "**同类考法举一反三**：若父元素 `#box { color: red !important; }`，子元素 `<p>` 设置 `p { color: blue; }`，最终 `<p>` 是**蓝色**！因为父级的 `!important` 对子元素而言只是**继承样式**，任何直接命中子元素自身的规则（哪怕标签 `p` 或通配符 `*`）都会覆盖继承来的样式。",
          "keypoints": [
            {
              "label": "① 完整列出 !important、行内、ID、类/伪类/属性、标签/伪元素、通配与继承层级",
              "weight": 0.35,
              "patterns": [/!important[\s\S]*行内[\s\S]*ID[\s\S]*(?:伪类|属性)[\s\S]*(?:伪元素|标签)[\s\S]*通配[\s\S]*继承/i]
            },
            {
              "label": "② 说明四元组逐位比较不进位及组合符/:not() 计分规则",
              "weight": 0.2,
              "patterns": [/(?:不进位|不会向高位)[\s\S]*:not/i]
            },
            {
              "label": "③ 准确算出 (0, 1, 2, 1) > (0, 1, 1, 3) 权重对比结论",
              "weight": 0.25,
              "patterns": [/0,\s*1,\s*2,\s*1[\s\S]*0,\s*1,\s*1,\s*3/i]
            },
            {
              "label": "④ 判准实例权重并说明同权重下按书写先后（后声明覆盖前声明）生效",
              "weight": 0.2,
              "patterns": [/0,\s*0,\s*2,\s*(?:0|1)[\s\S]*(?:后声明|后写|书写在后|就近)/i]
            }
          ]
    },
    {
          "id": 202,
          "origNo": "期末同型·简答4",
          "type": "short",
          "score": 3.0,
          "category": "弹性与网格布局居中",
          "stem": "对比 CSS3 现代布局体系并完成居中方案编写：\n(1) 从布局维度、核心容器属性与适用场景对比 Flexbox 弹性布局与 CSS Grid 网格布局；\n(2) 已知父容器 `<div class=\"parent\"><div class=\"box\">内容</div></div>`（父容器有固定高度，`.box` 宽高未知），写出 3 种令 `.box` 在父容器内**水平垂直同时居中**的主流 CSS 方案。",
          "standardAnswer": "(1) Flexbox 与 CSS Grid 核心体系对比：\n- **布局维度与定位**：\n  - **Flexbox（一维布局）**：每次重点沿单根轴线（水平主轴或垂直主轴）分配空间与对齐项目，适合内容驱动型组件；\n  - **Grid（二维布局）**：同时划分“行（row）与列（column）”二维网格轨道，适合布局驱动型整体页面骨架。\n- **核心属性体系**：\n  - Flex 容器：`display: flex`、`flex-direction`（主轴方向）、`flex-wrap`（换行）、`justify-content`（主轴对齐）、`align-items`（交叉轴对齐）；项目属性 `flex: 1`（`flex-grow / flex-shrink / flex-basis` 简写）。\n  - Grid 容器：`display: grid`、`grid-template-columns` / `grid-template-rows`（轨道划分，支持 `fr` 弹性份数与 `repeat()`）、`gap`（行列间距）、`grid-template-areas`；项目属性 `grid-column` / `grid-row`（跨轨合并）。\n- **典型分工**：导航条、按钮组、单行自适应工具栏优先用 **Flex**；多列等宽响应式卡片墙、仪表盘整体大布局优先用 **Grid**（两者常嵌套配合）。\n\n(2) 未知宽高子盒子水平垂直居中的 3 种主流方案：\n```css\n/* 方案一：Flexbox 主轴 + 交叉轴双居中（最通用） */\n.parent {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n/* 方案二：CSS Grid 单属性极简居中 */\n.parent {\n  display: grid;\n  place-items: center; /* align-items + justify-items */\n}\n\n/* 方案三：子绝父相 + transform 位移自身宽高 50% */\n.parent {\n  position: relative;\n}\n.box {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n```",
          "partialSample": "【速记口诀：一维弹性二维网格，双轴居中三套拳】\n1. 维度与属性：Flexbox 是一维单轴弹性布局（核心属性 display: flex、justify-content、align-items）；CSS Grid 是二维行列网格布局（核心属性 display: grid、grid-template-columns、gap）。\n2. 场景分工：导航条、单行工具栏等组件对齐优先用 Flex；多列等宽响应式卡片墙与整体页面骨架优先用 Grid。\n3. 未知宽高水平垂直居中 3 种主流方案：\n.parent {\n  display: flex;\n  justify-content: center; align-items: center;\n}\n.parent { display: grid; place-items: center; }\n.parent { position: relative; }\n.box {\n  position: absolute; top: 50%; left: 50%;\n  transform: translate(-50%, -50%);\n}",
          "techTokens": [
                "display: flex",
                "justify-content",
                "align-items",
                "display: grid",
                "grid-template-columns",
                "place-items",
                "translate(-50%, -50%)"
          ],
          "explanation": "本题聚焦 CSS3 布局双核心。针对“未知宽高”条件，传统负 `margin-left/top` 无法使用，而 `transform: translate(-50%, -50%)` 的百分比是以**元素自身实际渲染宽高**为基准计算的，与 Flex / Grid 双居中并列为期末必背三大未知宽高居中方案。",
          "variantTip": "**同类考法举一反三**：除了上述 3 种方案，在 `display: flex` 或 `display: grid` 父容器中直接给子元素设置 `.box { margin: auto; }` 也能利用自动吞噬剩余空间的特性实现水平垂直居中！",
          "keypoints": [
            {
              "label": "① 准确区分 Flex 一维布局与 Grid 二维行列网格布局及核心属性",
              "weight": 0.35,
              "patterns": [/一维[\s\S]*二维[\s\S]*grid-template-columns/i]
            },
            {
              "label": "② 写出 Flexbox（display: flex + justify-content + align-items）居中方案",
              "weight": 0.25,
              "patterns": [/display\s*:\s*flex[\s\S]*justify-content\s*:\s*center[\s\S]*align-items\s*:\s*center/i]
            },
            {
              "label": "③ 写出 Grid（display: grid + place-items: center 或 margin: auto）居中方案",
              "weight": 0.2,
              "patterns": [/display\s*:\s*grid[\s\S]*(?:place-items\s*:\s*center|justify-content\s*:\s*center)/i]
            },
            {
              "label": "④ 写出绝对定位 top/left: 50% 配合 transform: translate(-50%, -50%) 方案",
              "weight": 0.2,
              "patterns": [/position\s*:\s*absolute[\s\S]*50%[\s\S]*translate\(\s*-50%\s*,\s*-50%\s*\)/i]
            }
          ]
    },
    {
          "id": 203,
          "origNo": "期末同型·简答5",
          "type": "short",
          "score": 3.0,
          "category": "JS数据类型与判等",
          "stem": "系统阐述 JavaScript 数据类型体系、类型检测与相等性判定规则：\n(1) 列出 JS 原始（基本）类型与引用类型，并说明两者在内存存储及变量赋值拷贝上的本质差异；\n(2) 对比 `typeof`、`instanceof` 与 `Object.prototype.toString.call()` 三种类型检测手段的优缺点；\n(3) 对比宽松相等 `==` 与严格相等 `===` 的判定规则，并给出典型陷阱示例。",
          "standardAnswer": "(1) 数据类型分类与内存拷贝差异：\n- **原始（基本）数据类型（7 种）**：`number`、`string`、`boolean`、`undefined`、`null`、`symbol`、`bigint`。按值直接存储在**栈内存**，变量赋值时复制独立的值副本，互不影响。\n- **引用数据类型（`object` 统称）**：含普通对象 `Object`、数组 `Array`、函数 `Function`、`Date`、`RegExp` 等。实体存于**堆内存**，栈中仅保存堆内存引用地址；直接赋值只复制地址指针，多变量共享同一对象（修改属性会相互影响）。\n\n(2) 三大类型检测手段对比：\n- **`typeof`**：能精准识别除 `null` 外的原始类型及函数（`typeof fn === 'function'`）；**局限**：历史 Bug 导致 `typeof null === 'object'`，且无法区分数组、正则与普通对象（均返回 `'object'`）。\n- **`instanceof`**：通过检查右侧构造函数的 `prototype` 是否在左侧对象的原型链上来判断具体引用类型（如 `[] instanceof Array` 为 `true`）；**局限**：不能检测基本类型字面量，且跨 `iframe` 多全局环境会失效。\n- **`Object.prototype.toString.call(val)`**：读取内部标签返回 `\"[object Type]\"`（如 `\"[object Null]\"`、`\"[object Array]\"`），是跨环境精准识别**所有原始与引用类型**的终极通用方案（判断数组亦可直接用 `Array.isArray()`）。\n\n(3) `==` 与 `===` 判等规则差异：\n- **宽松相等 `==`**：若两侧类型不同会先执行**隐式类型转换**再比较（如 `null == undefined` 为 `true`；布尔与字符串转数值导致 `0 == ''`、`false == '0'` 均为 `true`），极易引发隐蔽逻辑漏洞。\n- **严格相等 `===`**：**不进行任何类型转换**，先比类型后比值，类型不同直接返回 `false`（注意特殊边界：`NaN === NaN` 为 `false`，`+0 === -0` 为 `true`；ES6 `Object.is(NaN, NaN)` 返回 `true`）。\n```javascript\nconsole.log(typeof null); // 'object' (历史遗留陷阱)\nconsole.log(Object.prototype.toString.call([]));\n// 输出: '[object Array]'\nconsole.log(0 == '');  // true  (隐式转数字 0 == 0)\nconsole.log(0 === ''); // false (number !== string)\n```",
          "partialSample": "【速记口诀：七基栈值引用堆址，三检类型严判全等】\n1. 类型与内存：7种原始类型（number、string、boolean、undefined、null、symbol、bigint）按值存栈内存，赋值复制独立副本；引用类型（Object、Array、Function）实体存堆内存、栈存地址，赋值拷贝指针共享同一对象。\n2. 类型检测：typeof 测原始类型与函数，但 typeof null === 'object' 且分不清数组与对象（数组可用 Array.isArray）；instanceof 查原型链测引用类型，不能测基本类型且跨 iframe 失效；Object.prototype.toString.call(v) 返回 \"[object Type]\" 精准识别全部类型。\n3. 相等判定：== 先做隐式类型转换再比较（如 0 == '' 为 true）；=== 严格相等不转换，先比类型后比值（特例 NaN === NaN 为 false）。\n示例：Object.prototype.toString.call([]) // [object Array]",
          "techTokens": [
                "typeof",
                "instanceof",
                "Object.prototype.toString.call",
                "Array.isArray",
                "===",
                "NaN"
          ],
          "explanation": "本题浓缩了 JavaScript 类型系统最核心的四大高频考点：栈/堆内存模型、`typeof null` 历史缺陷、原型链与 `toString.call` 类型鉴别，以及 `==` 隐式转换与 `===` 严格相等规范。",
          "variantTip": "**同类考法举一反三**：一道经典输出题——`[] == ![]` 结果居然是 `true`！原因：`![]` 先把真值对象转为布尔并取反得 `false`，随后 `[] == false` 两侧均转数字：`[].toString()` 为 `''` 转数字 `0`，`false` 转数字 `0`，最终 `0 == 0` 得 `true`。牢记工程中一律用 `===`！",
          "keypoints": [
            {
              "label": "① 完整区分 7 种原始类型与引用类型及栈/堆内存拷贝差异",
              "weight": 0.25,
              "patterns": [/number[\s\S]*string[\s\S]*undefined[\s\S]*null[\s\S]*栈[\s\S]*堆/i]
            },
            {
              "label": "② 指明 typeof 的适用范围及 typeof null === 'object' 与无法区分数组的局限",
              "weight": 0.25,
              "patterns": [/typeof\s+null[\s\S]*object/i]
            },
            {
              "label": "③ 阐明 instanceof 原型链检测原理与 Object.prototype.toString.call 万能检测",
              "weight": 0.25,
              "patterns": [/instanceof[\s\S]*Object\.prototype\.toString\.call/i]
            },
            {
              "label": "④ 对比 == 隐式转换陷阱与 === 严格不转换规则（含 NaN 特例）",
              "weight": 0.25,
              "patterns": [/隐式(?:类型)?转换[\s\S]*===[\s\S]*NaN/i]
            }
          ]
    },
    {
          "id": 204,
          "origNo": "期末同型·简答6",
          "type": "short",
          "score": 3.0,
          "category": "块作用域与this",
          "stem": "深入对比 ES6 变量声明机制与箭头函数特性：\n(1) 从作用域范围、变量提升（Hoisting）、暂时性死区（TDZ）、重复声明及全局对象挂载方面对比 `var` 与 `let` / `const`（并说明为何 `const` 声明的对象仍能修改内部属性）；\n(2) 对比普通函数与 ES6 箭头函数在 `this` 绑定机制上的核心差异，并列出箭头函数的三大使用限制。",
          "standardAnswer": "(1) `var` 与 ES6 `let` / `const` 核心差异：\n- **作用域范围**：`var` 仅具函数作用域或全局作用域（会穿透 `if`/`for` 花括号）；`let` 与 `const` 具有**块级作用域**（严格限制在 `{}` 内）。\n- **变量提升与暂时性死区（TDZ）**：`var` 存在变量提升并自动初始化为 `undefined`，声明前访问不报错；`let`/`const` 虽被词法环境感知但**未初始化**，从块顶部到声明语句前形成**暂时性死区（TDZ）**，提前访问直接抛出 `ReferenceError`。\n- **重复声明与全局挂载**：同一作用域内 `var` 允许重复声明且全局声明会挂载到 `window`；`let`/`const` 禁止重复声明，也不会挂载到 `window`。\n- **`const` 常量本质**：声明时必须初始化，锁死的是**栈内存中的变量值或引用地址不可变**；若 `const obj = {}` 保存的是对象引用，只要不更换 `obj` 指向的地址，修改堆内存中对象的属性（如 `obj.a = 1`）完全合法（若需彻底冻结属性需用 `Object.freeze(obj)`）。\n\n(2) 普通函数与箭头函数 `this` 绑定差异及使用限制：\n- **普通函数（动态 `this`）**：`this` 在**函数被调用时**动态决定——独立调用指向 `window`（严格模式为 `undefined`），`obj.fn()` 指向 `obj`，`call/apply/bind` 显式指定，`new Fn()` 指向新实例。\n- **箭头函数（词法静态 `this`）**：箭头函数**没有自己的 `this` 绑定**，其内部 `this` 在**函数定义时**静态捕获并永久继承外层最近非箭头函数作用域的 `this`。\n- **箭头函数三大使用限制**：\n  ① 不能作为构造函数使用 `new` 调用（无 `prototype` 属性，调用即抛 `TypeError`）；\n  ② 没有自身的 `arguments` 伪数组对象（需改用剩余参数 `...args`）；\n  ③ `call()`、`apply()`、`bind()` 无法改变箭头函数的 `this` 指向（故不宜用作依赖动态 `this` 的对象方法或 DOM 事件回调）。\n```javascript\nconst timer = {\n  count: 0,\n  start() {\n    // 箭头函数静态继承 start() 的 this (即 timer 实例)\n    setTimeout(() => {\n      this.count++;\n    }, 100);\n  }\n};\n```",
          "partialSample": "【速记口诀：块级死区锁栈址，箭头词法三禁用】\n1. var 与 let/const：var 为函数作用域、有变量提升、可重复声明且全局挂载 window；let/const 具块级作用域、存在暂时性死区（TDZ，声明前访问抛 ReferenceError）、禁止重复声明且不挂载 window。const 锁死栈内存中的值或引用地址不可变，故修改堆中对象属性合法。\n2. this 绑定：普通函数的 this 在调用时动态决定；箭头函数没有自己的 this，在函数定义时静态继承外层词法作用域的 this。\n3. 箭头函数三限制：① 不能用 new 作构造函数；② 没有 arguments 对象（改用 ...args）；③ call/apply/bind 无法改变其 this 指向。\n示例：setTimeout(() => { this.count++; }, 100);",
          "techTokens": [
                "let",
                "const",
                "TDZ",
                "ReferenceError",
                "this",
                "arguments",
                "bind"
          ],
          "explanation": "本题将 ES6 词法作用域（`let`/`const` + TDZ）与执行上下文（动态 `this` vs 词法箭头函数 `this`）深度结合，既是笔试简答高频大题，也是阅读代码写输出结果题的核心理论依据。",
          "variantTip": "**同类考法举一反三**：小心对象字面量陷阱——`const user = { name: 'Tom', say: () => console.log(this.name) }` 中，对象字面量的 `{}` **不是**函数作用域！因此箭头函数 `say` 向外捕获的是全局作用域 `window`，`user.say()` 不会输出 `'Tom'`；定义对象方法应使用简写普通方法 `say() { ... }`。",
          "keypoints": [
            {
              "label": "① 准确对比块级作用域、变量提升与暂时性死区（TDZ 抛 ReferenceError）",
              "weight": 0.3,
              "patterns": [/块级作用域[\s\S]*(?:暂时性死区|TDZ)[\s\S]*ReferenceError/i]
            },
            {
              "label": "② 阐明重复声明、window 挂载差异及 const 锁死栈引用地址原理",
              "weight": 0.2,
              "patterns": [/const[\s\S]*(?:引用地址|栈内存)/i]
            },
            {
              "label": "③ 对比普通函数调用时动态绑定与箭头函数定义时静态继承词法 this",
              "weight": 0.3,
              "patterns": [/箭头函数[\s\S]*(?:没有自己的\s*`?this|词法|外层)[\s\S]*(?:定义时|静态)/i]
            },
            {
              "label": "④ 列出箭头函数不可 new、无 arguments、不可被 call/apply/bind 改绑三大限制",
              "weight": 0.2,
              "patterns": [/new[\s\S]*arguments[\s\S]*(?:call|bind)/i]
            }
          ]
    },
    {
          "id": 205,
          "origNo": "期末同型·简答7",
          "type": "short",
          "score": 3.0,
          "category": "本地存储与模块化",
          "stem": "综合对比浏览器客户端存储方案与 JavaScript 模块化规范：\n(1) 从存储容量、生命周期、标签页共享作用域及是否随 HTTP 请求自动发送四个维度对比 `localStorage`、`sessionStorage` 与 `Cookie`，并写出 `localStorage` 存取 JS 对象的标准代码；\n(2) 从导入导出语法、加载解析时机及导出值机制对比 CommonJS 与 ES6 Module（ESM）。",
          "standardAnswer": "(1) `localStorage`、`sessionStorage` 与 `Cookie` 四维全面对比：\n- **存储容量**：`Cookie` 极小（约 `4KB`）；`localStorage` 与 `sessionStorage` 均约 `5MB`。\n- **生命周期**：`localStorage` **永久持久化保存**（除非代码调用 `removeItem`/`clear` 或用户手动清除）；`sessionStorage` 仅在**当前会话窗口有效**，关闭当前标签页或浏览器即自动销毁；`Cookie` 默认随浏览器关闭失效，设 `Expires`/`Max-Age` 后按过期时间存活。\n- **作用域范围**：`localStorage` 与 `Cookie` 在**同源（协议+域名+端口相同）所有标签页间共享**；`sessionStorage` 既要求同源，又**严格隔离在当前独立标签页**内。\n- **HTTP 通信开销**：`Cookie` 每次同源 HTTP 请求都会自动附带在 `Cookie` 请求头中发往服务端；Web Storage 纯存于本地客户端，**绝不随 HTTP 请求自动发送**。\n```javascript\n// Web Storage 只能存字符串，对象须配 JSON 序列化\nconst profile = { id: 101, theme: 'dark' };\nlocalStorage.setItem('profile', JSON.stringify(profile));\nconst saved = JSON.parse(\n  localStorage.getItem('profile') || 'null'\n);\n```\n\n(2) CommonJS 与 ES6 Module（ESM）模块化核心差异：\n- **语法关键字**：CommonJS 使用 `module.exports` / `exports` 导出、`require()` 导入；ESM 使用 `export` / `export default` 导出、`import ... from` 导入（浏览器 `\u003cscript type=\"module\">` 原生支持）。\n- **加载与分析时机**：CommonJS 是**运行时动态同步加载**；ESM 是**编译时静态解析**，便于打包工具做 Tree-Shaking 无用代码摇树优化。\n- **导出值机制**：CommonJS 导出的是**值的浅拷贝**（一旦导出，模块内部改写基本类型变量不影响外部已读值）；ESM 导出的是**值的动态只读引用（Live Binding）**，模块内部更新变量会实时同步反映到导入方。",
          "partialSample": "【速记口诀：四维存读序列化，动拷静引两模块】\n1. 存储四维对比：① 容量：Cookie 约 4KB，localStorage 与 sessionStorage 约 5MB；② 生命周期：localStorage 永久保存，sessionStorage 关当前标签页即销毁，Cookie 按过期时间存活；③ 作用域：Cookie 与 localStorage 同源多标签页共享，sessionStorage 仅限当前标签页；④ 通信：仅 Cookie 随同源 HTTP 请求头自动发送，Web Storage 不随请求发送。\n2. 存取对象标准代码：\nlocalStorage.setItem('u', JSON.stringify(profile));\nconst saved = JSON.parse(localStorage.getItem('u'));\n3. 模块化对比：CommonJS 用 module.exports 导出、require() 导入，属运行时动态同步加载、导出值的浅拷贝；ESM 用 export 导出、import 导入，属编译时静态解析（支持 Tree-Shaking）、导出动态只读引用。",
          "techTokens": [
                "localStorage",
                "sessionStorage",
                "Cookie",
                "JSON.stringify",
                "JSON.parse",
                "module.exports",
                "require",
                "export"
          ],
          "explanation": "本题前半部分考查客户端状态管理选型（鉴权小体积凭证配 `HttpOnly Cookie`，前端主题/草稿缓存配 `localStorage`，单页向导临时态配 `sessionStorage`）；后半部分考查 Node.js 传统 CommonJS 与现代前端工程化标准 ES Module 的底层差异。",
          "variantTip": "**同类考法举一反三**：大坑提醒——`localStorage.setItem('obj', { a: 1 })` 若忘记调 `JSON.stringify()`，对象会被隐式调用 `.toString()` 存成无用的字符串 `\"[object Object]\"`，后续调 `JSON.parse()` 会直接抛出 `SyntaxError`！",
          "keypoints": [
            {
              "label": "① 准确对比三者在容量（4KB vs 5MB）、生命周期与标签页作用域上的差异",
              "weight": 0.3,
              "patterns": [/(?=[\s\S]*4\s*KB)(?=[\s\S]*5\s*MB)(?=[\s\S]*localStorage)(?=[\s\S]*sessionStorage)/i]
            },
            {
              "label": "② 指明 Cookie 随 HTTP 请求自动发送而 Web Storage 仅存本地不发送，并写出 JSON 存取代码",
              "weight": 0.25,
              "patterns": [/HTTP[\s\S]*JSON\.stringify[\s\S]*JSON\.parse/i]
            },
            {
              "label": "③ 对比 CommonJS（require/module.exports）与 ESM（import/export）语法",
              "weight": 0.25,
              "patterns": [/module\.exports[\s\S]*require[\s\S]*export[\s\S]*import/i]
            },
            {
              "label": "④ 阐明运行时加载/值拷贝 vs 编译时静态分析（Tree-Shaking）/动态只读引用",
              "weight": 0.2,
              "patterns": [/(?:运行时|动态)[\s\S]*(?:编译时|静态)[\s\S]*(?:拷贝|引用)/i]
            }
          ]
    },
    {
          "id": 206,
          "origNo": "期末同型·编程1",
          "type": "code",
          "score": 4.5,
          "category": "响应式导航与网格",
          "stem": "【HTML5 + CSS3 响应式导航与三列卡片网格编写】请编写完整的 HTML5 结构与 CSS3 样式代码，实现课程门户首页核心布局：\n(1) 使用语义化标签 `<header>`（左侧站点名 `.logo` + 右侧 `<nav>` 导航链接组）与 `<main>`（含 `.card-grid` 容器及 3 张 `<article class=\"card\">` 课程卡片）；\n(2) 使用 Flexbox 实现顶部 `<header>` 左右两端对齐与垂直居中，导航项水平间距均匀；\n(3) 使用 CSS Grid 实现 `.card-grid` 在桌面端呈 **3 列等宽网格**（间距 `20px`），通过 `@media (max-width: 768px)` 在移动端自动切换为 **1 列布局**，并为 `.card:hover` 添加平滑上浮阴影过渡动效。",
          "standardAnswer": "**核心实现思路**：\n- 结构层采用 `<header>`、`<nav>`、`<main>`、`<article>` 语义化骨架；\n- 导航栏一维水平排版采用 `display: flex` + `justify-content: space-between`；\n- 卡片区二维网格采用 `display: grid` + `repeat(3, 1fr)`，在常态 `.card` 声明 `transition` 配合 `:hover` 上浮，并在 `@media` `768px` 断点改单列 `1fr`。\n\n```html\n<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\"\n        content=\"width=device-width, initial-scale=1.0\" />\n  <title>Web程序设计课程门户</title>\n  <style>\n    * { box-sizing: border-box; margin: 0; padding: 0; }\n\n    /* (2) Flexbox 顶部导航两端对齐 + 垂直居中 */\n    .site-header {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      padding: 16px 24px;\n      background-color: #1e293b;\n      color: #ffffff;\n    }\n    .site-nav {\n      display: flex;\n      gap: 20px;\n    }\n    .site-nav a {\n      color: #e2e8f0;\n      text-decoration: none;\n    }\n\n    /* (3) Grid 桌面端三列等宽卡片网格 + hover 平滑上浮 */\n    .main-wrap {\n      max-width: 1100px;\n      margin: 24px auto;\n      padding: 0 16px;\n    }\n    .card-grid {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      gap: 20px;\n    }\n    .card {\n      padding: 20px;\n      border: 1px solid #e2e8f0;\n      border-radius: 10px;\n      background-color: #ffffff;\n      transition: transform 0.25s ease, box-shadow 0.25s ease;\n    }\n    .card:hover {\n      transform: translateY(-6px);\n      box-shadow: 0 10px 20px rgba(15, 23, 42, 0.12);\n    }\n\n    /* 移动端断点 (<=768px) 响应式切换为单列 */\n    @media screen and (max-width: 768px) {\n      .card-grid {\n        grid-template-columns: 1fr;\n      }\n    }\n  </style>\n</head>\n<body>\n  \u003c!-- (1) HTML5 语义化头部与主内容区 -->\n  <header class=\"site-header\">\n    <strong class=\"logo\">WebCourse</strong>\n    <nav class=\"site-nav\">\n      <a href=\"#html\">HTML5</a>\n      <a href=\"#css\">CSS3</a>\n      <a href=\"#js\">JavaScript</a>\n    </nav>\n  </header>\n\n  <main class=\"main-wrap\">\n    <section class=\"card-grid\">\n      <article class=\"card\">\n        <h3>语义化结构</h3>\n        <p>掌握 HTML5 标准文档骨架与表单验证。</p>\n      </article>\n      <article class=\"card\">\n        <h3>现代弹性网格</h3>\n        <p>熟练组合 Flexbox 与 CSS Grid 响应式排版。</p>\n      </article>\n      <article class=\"card\">\n        <h3>DOM 与异步交互</h3>\n        <p>精通事件委托、ES6 模块化与异步请求。</p>\n      </article>\n    </section>\n  </main>\n</body>\n</html>\n```",
          "partialSample": "【速记模板：语义骨架四标签 + Flex两端导航 + Grid三列网格 + 768断点单列与hover上浮】\n要点：<header>/<nav>/<main>/<article> 语义骨架；Flex 两端对齐导航；Grid 三列等宽配 transition 上浮阴影与 @media 单列响应。\n<style>\nheader {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n}\nnav { display: flex; gap: 20px; }\n.card-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n.card {\n  padding: 20px; border-radius: 10px;\n  transition: transform 0.25s, box-shadow 0.25s;\n}\n.card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);\n}\n@media (max-width: 768px) {\n  .card-grid { grid-template-columns: 1fr; }\n}\n</style>\n<header>\n  <strong class=\"logo\">WebCourse</strong>\n  <nav>\n    <a href=\"#html\">HTML5</a>\n    <a href=\"#css\">CSS3</a>\n  </nav>\n</header>\n<main>\n  <section class=\"card-grid\">\n    <article class=\"card\"><h3>课程卡片</h3></article>\n  </section>\n</main>",
          "techTokens": [
                "<header>",
                "<nav>",
                "<main>",
                "justify-content",
                "grid-template-columns",
                "transition",
                "translateY",
                "@media"
          ],
          "explanation": "本题是 HTML5 + CSS3 期末最经典的综合布局编程题。解题关键点：① 头部别忘声明响应式 `<meta name=\"viewport\">` 与全局 `box-sizing: border-box`；② 导航栏是一维排列用 `Flexbox`；③ 卡片墙是规整行列用 `Grid` 的 `repeat(3, 1fr)`；④ `transition` 必须写在常态 `.card` 上（而非 `:hover` 上），才能保证鼠标移入与移出都有双向平滑动画！",
          "variantTip": "**同类考法举一反三**：若题目要求“无需写 `@media` 媒体查询，自动按最小列宽 `260px` 响应式折行填充卡片”，可将轨道直接改写为一行黄金公式：`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));`！",
          "keypoints": [
            {
              "label": "① 正确使用 <header>、<nav>、<main>、<article> 语义化 HTML5 标签",
              "weight": 0.2,
              "patterns": [/<header[\s\S]*<nav[\s\S]*<main[\s\S]*<article/i]
            },
            {
              "label": "② 使用 display: flex + justify-content: space-between + align-items: center 实现导航",
              "weight": 0.25,
              "patterns": [/display\s*:\s*flex[\s\S]*justify-content\s*:\s*space-between[\s\S]*align-items\s*:\s*center/i]
            },
            {
              "label": "③ 使用 display: grid 与 grid-template-columns: repeat(3, 1fr)（或 1fr 1fr 1fr）及 gap",
              "weight": 0.25,
              "patterns": [/display\s*:\s*grid[\s\S]*grid-template-columns\s*:\s*(?:repeat\(\s*3\s*,\s*1fr\s*\)|1fr\s+1fr\s+1fr)/i]
            },
            {
              "label": "④ 编写 @media (max-width: 768px) 切换单列及 :hover + transition + transform 过渡动效",
              "weight": 0.3,
              "patterns": [/transition[\s\S]*:hover[\s\S]*transform[\s\S]*@media[\s\S]*max-width\s*:\s*768px[\s\S]*grid-template-columns\s*:\s*(?:1fr|repeat\(\s*1)/i]
            }
          ]
    },
    {
          "id": 207,
          "origNo": "期末同型·编程2",
          "type": "code",
          "score": 4.5,
          "category": "DOM事件流与委托",
          "stem": "【DOM 事件流与事件委托实战编程】已知页面存在动态待办列表 `<ul id=\"todo-list\">`，其中每个 `<li class=\"todo-item\">` 内包含文本 `<span class=\"todo-text\">任务名</span>` 与删除按钮 `<button type=\"button\" class=\"del-btn\">删除</button>`：\n(1) 利用**事件冒泡与事件委托**，仅在父元素 `#todo-list` 上绑定**一个** `click` 事件监听器：点击 `.del-btn` 时移除其所在的 `<li>` 节点；点击 `.todo-text` 时切换所属 `<li>` 的 `done` 完成状态类名（确保后续动态新增的 `<li>` 无需重新绑定也能生效）；\n(2) 说明事件对象中 `e.target` 与 `e.currentTarget` 的指向区别；\n(3) 对比 `e.preventDefault()` 与 `e.stopPropagation()` 的职责差异。",
          "standardAnswer": "(1) 基于事件委托的待办列表交互完整实现：\n```javascript\nconst todoList = document.getElementById('todo-list');\n\n// 仅在父容器 ul 上绑定 1 个监听器（利用事件冒泡统一代理）\ntodoList.addEventListener('click', (e) => {\n  // 向上匹配实际触发源所在的按钮或文本及所属 li\n  const delBtn = e.target.closest('.del-btn');\n  if (delBtn && todoList.contains(delBtn)) {\n    const li = delBtn.closest('.todo-item');\n    if (li) li.remove(); // 移除对应待办项\n    return;\n  }\n\n  const textEl = e.target.closest('.todo-text');\n  if (textEl && todoList.contains(textEl)) {\n    const li = textEl.closest('.todo-item');\n    // 切换完成样式类名 done\n    if (li) li.classList.toggle('done');\n  }\n});\n\n// 附：动态新增待办项（无需重复绑定事件即可自动拥有交互）\nfunction addTodoItem(title) {\n  const li = document.createElement('li');\n  li.className = 'todo-item';\n  const span = document.createElement('span');\n  span.className = 'todo-text';\n  span.textContent = title; // 防 XSS 注入\n  const btn = document.createElement('button');\n  btn.type = 'button';\n  btn.className = 'del-btn';\n  btn.textContent = '删除';\n  li.append(span, btn);\n  todoList.appendChild(li);\n}\n```\n\n(2) `e.target` 与 `e.currentTarget` 指向区别：\n- **`e.target`**：指向**真正触发事件的最内层具体元素**（如用户实际点击的 `<button class=\"del-btn\">` 或 `<span>`）；\n- **`e.currentTarget`**：始终指向**当前绑定该事件监听器的元素**（本例中恒为父容器 `<ul id=\"todo-list\">`，普通函数回调中与 `this` 一致）。\n\n(3) `e.preventDefault()` 与 `e.stopPropagation()` 职责差异：\n- **`e.preventDefault()`**：取消浏览器的**默认行为**（如阻止 `<a>` 标签跳转、阻止 `<form>` 表单默认刷新提交），但**不会阻止**事件继续冒泡；\n- **`e.stopPropagation()`**：阻断事件在 DOM 树中的**继续传播**（阻止继续向上冒泡或向下捕获），但**不会取消**元素的浏览器默认行为。",
          "partialSample": "【速记模板：父容器单监听代理 + closest向上匹配 + 删节点切done类 + 四属性方法辨析】\nconst todoList = document.getElementById('todo-list');\ntodoList.addEventListener('click', (e) => {\n  const li = e.target.closest('.todo-item');\n  if (!li || !todoList.contains(li)) return;\n  if (e.target.closest('.del-btn')) {\n    li.remove();\n  } else if (e.target.closest('.todo-text')) {\n    li.classList.toggle('done');\n  }\n});\n核心辨析：e.target 指向实际触发事件的最内层具体元素，e.currentTarget 始终指向绑定事件监听器的父容器；e.preventDefault() 取消浏览器默认行为（不阻止冒泡），e.stopPropagation() 阻断事件在 DOM 树中继续冒泡或捕获传播（不取消默认行为）。",
          "techTokens": [
                "addEventListener",
                "e.target",
                "e.currentTarget",
                "closest",
                "classList.toggle",
                "preventDefault",
                "stopPropagation"
          ],
          "explanation": "事件委托有两大核心工程收益：① 监听器数量从 $O(N)$ 降至 $O(1)$，大幅节省内存；② 后续通过 AJAX 或 `createElement` 动态插入的新 `<li>` 自动具备事件响应。代码中使用 `e.target.closest('.del-btn')` 比单纯判断 `e.target.classList.contains` 更健壮（即使按钮内部还嵌套了图标 `<i>` 也能准确向上定位到按钮）。",
          "variantTip": "**同类考法举一反三**：并非所有 DOM 事件都支持冒泡！例如焦点事件 `focus`/`blur`（需改用支持冒泡的 `focusin`/`focusout`）、鼠标移入 `mouseenter`/`mouseleave`（需改用冒泡的 `mouseover`/`mouseout`）以及媒体 `play`/`load` 默认不冒泡，做事件委托时务必留心。",
          "keypoints": [
            {
              "label": "① 在父容器 #todo-list 上通过 addEventListener('click', ...) 实现事件委托",
              "weight": 0.25,
              "patterns": [/(?:getElementById\(\s*['"]todo-list['"]\s*\)|querySelector\(\s*['"]#todo-list['"]\s*\))[\s\S]*addEventListener\(\s*['"]click['"]/i]
            },
            {
              "label": "② 利用 e.target 识别 .del-btn 删除所属 li 并识别 .todo-text 切换 classList.toggle('done')",
              "weight": 0.3,
              "patterns": [/target[\s\S]*(?:remove\(\)|removeChild)[\s\S]*classList\.toggle\(\s*['"]done['"]\s*\)/i]
            },
            {
              "label": "③ 准确辨析 e.target（实际触发源）与 e.currentTarget（绑定监听器的父容器）",
              "weight": 0.2,
              "patterns": [/target[\s\S]*currentTarget[\s\S]*(?:绑定|监听)/i]
            },
            {
              "label": "④ 准确对比 e.preventDefault()（取消默认行为）与 e.stopPropagation()（阻断事件传播）",
              "weight": 0.25,
              "patterns": [/preventDefault[\s\S]*默认行为[\s\S]*stopPropagation[\s\S]*(?:冒泡|传播)/i]
            }
          ]
    },
    {
          "id": 208,
          "origNo": "期末同型·编程3",
          "type": "code",
          "score": 4.5,
          "category": "表单校验与防提交",
          "stem": "【表单前端综合校验与防默认提交交互编程】现有用户注册表单 `<form id=\"reg-form\">`，内含邮箱输入框 `#email`、密码框 `#password`、确认密码框 `#confirm-pwd` 及提示区 `<p id=\"msg\"></p>`。请编写完整的 JavaScript 交互脚本：\n(1) 监听表单的 `submit` 事件并拦截浏览器默认刷新跳转；\n(2) 读取各输入值并去除首尾空白（密码保留原值或按需校验），依次完成三项校验：① 邮箱格式合法；② 密码长度不少于 8 位且**同时包含英文字母与数字**；③ 确认密码与密码完全一致；若任一校验失败，在 `#msg` 中输出具体错误原因并中止后续流程；\n(3) 全部校验通过后，在 `#msg` 显示成功提示，并组装 `{ email, password, createdAt }` 用户注册数据对象输出至控制台。",
          "standardAnswer": "**核心实现思路**：\n- 在 `<form>` 上监听 `submit` 事件（兼容按钮点击与回车提交），首行调 `e.preventDefault()` 阻断页面默认刷新；\n- 对邮箱使用 `.trim()` 去空白后做正则 `.test()` 校验，对密码分别校验长度 `>= 8`、含字母 `/[A-Za-z]/`、含数字 `/\\d/` 及两次输入严格全等 `===`；\n- 使用 `textContent` 安全渲染提示文本（防 XSS），全部通过后组装 `{ email, password, createdAt }` 对象。\n\n```javascript\nconst regForm = document.getElementById('reg-form');\nconst emailInput = document.getElementById('email');\nconst pwdInput = document.getElementById('password');\nconst confirmInput = document.getElementById('confirm-pwd');\nconst msgEl = document.getElementById('msg');\n\n// 统一封装提示信息渲染辅助函数\nfunction showFeedback(text, isError = true) {\n  msgEl.textContent = text;\n  msgEl.style.color = isError ? '#dc2626' : '#16a34a';\n}\n\n// (1) 监听表单 submit 事件并阻止默认刷新提交\nregForm.addEventListener('submit', (e) => {\n  e.preventDefault();\n\n  const email = emailInput.value.trim();\n  const password = pwdInput.value;\n  const confirmPwd = confirmInput.value;\n\n  // (2) 逐项前端规则校验\n  // ① 校验标准邮箱格式\n  const emailReg = /^[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,}$/;\n  if (!emailReg.test(email)) {\n    showFeedback('请输入合法的电子邮箱地址！');\n    emailInput.focus();\n    return;\n  }\n\n  // ② 校验密码：至少 8 位，且同时包含字母与数字\n  const hasLetter = /[A-Za-z]/.test(password);\n  const hasDigit = /\\d/.test(password);\n  if (password.length < 8 || !hasLetter || !hasDigit) {\n    showFeedback('密码须至少 8 位且同时包含字母与数字！');\n    pwdInput.focus();\n    return;\n  }\n\n  // ③ 校验两次密码输入是否严格一致\n  if (password !== confirmPwd) {\n    showFeedback('两次输入的密码不一致，请重新核对！');\n    confirmInput.focus();\n    return;\n  }\n\n  // (3) 校验全部通过：组装提交载荷并给予正向反馈\n  const payload = {\n    email,\n    password,\n    createdAt: new Date().toISOString()\n  };\n  console.log('注册校验通过，待提交数据：', payload);\n  showFeedback('注册校验通过！正在提交数据...', false);\n});\n```",
          "partialSample": "【速记模板：监听submit阻默认 + 邮箱密码三项正则校验 + textContent安全提示 + 组装对象输出】\nconst $ = (id) => document.getElementById(id);\nconst msgEl = $('msg');\n$('reg-form').addEventListener('submit', (e) => {\n  e.preventDefault();\n  const email = $('email').value.trim();\n  const pwd = $('password').value;\n  const confirmPwd = $('confirm-pwd').value;\n  if (!/^[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,}$/.test(email)) {\n    msgEl.textContent = '请输入合法的电子邮箱地址！';\n    return;\n  }\n  const valid = /[A-Za-z]/.test(pwd) && /\\d/.test(pwd);\n  if (pwd.length < 8 || !valid) {\n    msgEl.textContent = '密码须至少8位且同时含字母与数字！';\n    return;\n  }\n  if (pwd !== confirmPwd) {\n    msgEl.textContent = '两次输入的密码不一致！';\n    return;\n  }\n  const payload = {\n    email,\n    password: pwd,\n    createdAt: new Date().toISOString()\n  };\n  console.log('注册校验通过：', payload);\n  msgEl.textContent = '注册校验通过，正在提交数据...';\n});\n要点：首行 e.preventDefault() 拦截表单默认刷新跳转，用正则 .test() 逐项校验并用 textContent 防 XSS 渲染提示。",
          "techTokens": [
                "addEventListener",
                "submit",
                "preventDefault",
                "trim()",
                "test(",
                "textContent",
                "createdAt"
          ],
          "explanation": "本题贴近真实前端表单业务：事件必须绑定在 `<form>` 的 `submit` 事件上（而非仅绑在按钮 `click` 上，以兼容输入框回车键提交）；密码复杂度校验拆分为 `length < 8`、`/[A-Za-z]/.test` 与 `/\\d/.test` 比单写冗长零宽断言正则更清晰易读、零误判；输出提示一律用 `textContent` 防止 XSS。",
          "variantTip": "**同类考法举一反三**：若用一条正向预查正则表达“8~20位且同时含字母和数字”，标准写法为 `/^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d!@#$%^&*]{8,20}$/`；此外，前端校验主要用于提升即时交互体验，**绝不能替代后端接口的二次安全校验**。",
          "keypoints": [
            {
              "label": "① 监听 form 的 submit 事件并调用 e.preventDefault() 拦截默认刷新提交",
              "weight": 0.25,
              "patterns": [/addEventListener\(\s*['"]submit['"][\s\S]*preventDefault\(\s*\)/i]
            },
            {
              "label": "② 读取 .value.trim() 并用正则表达式 .test() 校验邮箱格式",
              "weight": 0.25,
              "patterns": [/\.value[\s\S]*@[\s\S]*\.test\(/i]
            },
            {
              "label": "③ 校验密码长度 >= 8 且同时含字母与数字，并严格比对两次密码一致（!==）",
              "weight": 0.3,
              "patterns": [/(?:length\s*<\s*8|\{8,)[\s\S]*(?:!==|===)\s*confirm/i]
            },
            {
              "label": "④ 更新 #msg 文本提示（textContent）并在通过后组装用户数据对象",
              "weight": 0.2,
              "patterns": [/textContent[\s\S]*createdAt/i]
            }
          ]
    },
    {
          "id": 209,
          "origNo": "期末同型·编程4",
          "type": "code",
          "score": 4.5,
          "category": "原型链与类继承",
          "stem": "【JavaScript 原型链与 ES6 Class 继承编程】请按面向对象规范完成类设计与原型链解析：\n(1) 使用 ES6 `class` 定义基类 `User`，在 `constructor(name, role = 'student')` 中初始化实例属性，并定义原型方法 `getInfo()` 返回 `\"用户: 姓名 (角色)\"`；\n(2) 使用 `extends` 定义子类 `Admin` 继承 `User`，在 `constructor(name, permissions = [])` 中调用 `super(name, 'admin')` 继承父类属性并初始化 `this.permissions`，重写 `getInfo()` 通过 `super.getInfo()` 复用父类结果并拼接权限列表；\n(3) 实例化 `const admin = new Admin('Alice', ['audit', 'publish'])`，用严格等式阐明 `prototype`、`__proto__`（`Object.getPrototypeOf`）与 `constructor` 三者的指向关系及原型链查找路径。",
          "standardAnswer": "(1)(2) ES6 `class` 基类 `User` 与子类 `Admin` 继承完整代码：\n```javascript\n// (1) 定义基类 User\nclass User {\n  constructor(name, role = 'student') {\n    this.name = name;\n    this.role = role;\n  }\n\n  // 定义在 User.prototype 上的共享原型方法\n  getInfo() {\n    return `用户: ${this.name} (${this.role})`;\n  }\n}\n\n// (2) 定义子类 Admin 继承自 User\nclass Admin extends User {\n  constructor(name, permissions = []) {\n    // 必须先调用 super() 初始化父类实例上下文，才能访问 this\n    super(name, 'admin');\n    this.permissions = permissions;\n  }\n\n  // 重写原型方法并借助 super.getInfo() 复用父类逻辑\n  getInfo() {\n    const base = super.getInfo();\n    return `${base} | 权限: ${this.permissions.join(', ')}`;\n  }\n}\n\nconst admin = new Admin('Alice', ['audit', 'publish']);\nconsole.log(admin.getInfo());\n// 输出: 用户: Alice (admin) | 权限: audit, publish\n```\n\n(3) `prototype`、`__proto__`（`Object.getPrototypeOf`）与 `constructor` 指向关系：\n- **显式原型与构造器互指**：每个类（构造函数）拥有 `prototype` 属性，其下的 `constructor` 指回类本身：\n  `Admin.prototype.constructor === Admin`（`true`），`User.prototype.constructor === User`（`true`）。\n- **实例隐式原型指向类显式原型**：实例的 `[[Prototype]]`（通过标准 `Object.getPrototypeOf(admin)` 或 `admin.__proto__` 访问）指向所属类的 `prototype`：\n  `Object.getPrototypeOf(admin) === Admin.prototype`（`true`）。\n- **子类原型继承父类原型（完整原型链）**：\n  `Object.getPrototypeOf(Admin.prototype) === User.prototype`（`true`），\n  `Object.getPrototypeOf(User.prototype) === Object.prototype`（`true`），\n  `Object.getPrototypeOf(Object.prototype) === null`（原型链终点为 `null`）。",
          "partialSample": "【速记模板：基类User原型方法 + extends子类先调super + super.getInfo复用 + 原型链等式至null】\nclass User {\n  constructor(name, role = 'student') {\n    this.name = name;\n    this.role = role;\n  }\n  getInfo() {\n    return '用户: ' + this.name + ' (' + this.role + ')';\n  }\n}\nclass Admin extends User {\n  constructor(name, permissions = []) {\n    super(name, 'admin');\n    this.permissions = permissions;\n  }\n  getInfo() {\n    return super.getInfo() + ' | 权限: ' +\n      this.permissions.join(', ');\n  }\n}\nconst admin = new Admin('Alice', ['audit', 'publish']);\n原型链严格等式：① 显式原型与构造器互指：Admin.prototype.constructor === Admin；② 实例隐式原型指类显式原型：Object.getPrototypeOf(admin) === Admin.prototype（即 admin.__proto__）；③ 原型链向上继承至终点：Object.getPrototypeOf(Admin.prototype) === User.prototype -> Object.prototype -> null。",
          "techTokens": [
                "class",
                "constructor",
                "extends",
                "super",
                "prototype",
                "Object.getPrototypeOf",
                "null"
          ],
          "explanation": "ES6 `class` 本质上是基于原型继承的语法糖：类中直接书写的方法会自动挂载到 `Class.prototype` 上（且不可枚举）；派生子类 `constructor` 中**必须先调用 `super()` 之后才能使用 `this`**，否则会直接抛出 `ReferenceError`。",
          "variantTip": "**同类考法举一反三**：注意 ES6 `extends` 实际建立了**两条**继承链——① 实例方法链：`Admin.prototype.__proto__ === User.prototype`；② 静态方法链：`Admin.__proto__ === User`（使子类能直接继承父类的 `static` 静态方法）！",
          "keypoints": [
            {
              "label": "① 正确编写 class User 的 constructor 属性初始化与 getInfo 原型方法",
              "weight": 0.25,
              "patterns": [/class\s+User[\s\S]*constructor[\s\S]*getInfo\(\s*\)/i]
            },
            {
              "label": "② 使用 class Admin extends User 并在 constructor 首步调用 super() 初始化属性",
              "weight": 0.25,
              "patterns": [/class\s+Admin\s+extends\s+User[\s\S]*super\(/i]
            },
            {
              "label": "③ 在子类中重写 getInfo() 并通过 super.getInfo() 复用基类方法",
              "weight": 0.2,
              "patterns": [/super\.getInfo\(\s*\)/i]
            },
            {
              "label": "④ 准确阐明 prototype、Object.getPrototypeOf/__proto__、constructor 指向及终点 null",
              "weight": 0.3,
              "patterns": [/Admin\.prototype\.constructor\s*===\s*Admin[\s\S]*(?:getPrototypeOf|__proto__)[\s\S]*User\.prototype[\s\S]*null/i]
            }
          ]
    },
    {
          "id": 210,
          "origNo": "期末同型·编程5",
          "type": "code",
          "score": 4.5,
          "category": "异步请求与缓存降级",
          "stem": "【Promise / `async-await` 异步数据加载与 `localStorage` 缓存降级编程】请编写异步请求与离线容错函数 `loadCourseData(url)`：\n(1) 使用 `async / await` 与 `fetch(url)` 发起异步 GET 请求，检查 HTTP 响应状态 `res.ok`（若状态码非 200~299 则主动 `throw new Error`），并调用 `await res.json()` 解析返回数据；\n(2) 请求成功后，将最新 JSON 数据通过 `JSON.stringify()` 序列化存入 `localStorage`（键名为 `'course_cache'`），并返回 `{ source: 'network', data }`；\n(3) 使用 `try...catch` 捕获网络断连或 HTTP 异常：进入 `catch` 时从 `localStorage` 读取 `'course_cache'`，若存在有效缓存则通过 `JSON.parse()` 反序列化并返回 `{ source: 'cache', data }` 实现平滑降级；若无本地缓存则返回空兜底 `{ source: 'empty', data: [] }`。",
          "standardAnswer": "**核心实现思路**：\n- `fetch` 仅在断网时自动 `reject`，对 HTTP 404/500 状态仍会 `resolve`，故须显式判断 `if (!res.ok) throw new Error(...)` 主动抛错进入 `catch`；\n- 正常响应时用 `await res.json()` 解析并用 `JSON.stringify` 写入 `localStorage`；异常时从 `localStorage.getItem` 读取并用 `JSON.parse` 反序列化降级返回。\n\n```javascript\nconst CACHE_KEY = 'course_cache';\n\n/**\n * 异步加载课程数据，支持 localStorage 离线缓存平滑降级\n * @param {string} url 接口地址\n */\nasync function loadCourseData(url) {\n  try {\n    // (1) 发起 fetch 请求并校验 HTTP 2xx 成功状态\n    const res = await fetch(url);\n    if (!res.ok) {\n      throw new Error(`HTTP 请求失败，状态码: ${res.status}`);\n    }\n\n    // 注意 res.json() 返回的也是 Promise，必须加 await\n    const data = await res.json();\n\n    // (2) 序列化最新数据写入 localStorage 持久化缓存\n    localStorage.setItem(CACHE_KEY, JSON.stringify(data));\n    return { source: 'network', data };\n  } catch (err) {\n    console.warn('网络请求异常，尝试读取本地缓存降级：', err.message);\n\n    // (3) 异常降级：读取并安全反序列化 localStorage 缓存\n    const rawCache = localStorage.getItem(CACHE_KEY);\n    if (rawCache) {\n      try {\n        const cachedData = JSON.parse(rawCache);\n        return { source: 'cache', data: cachedData };\n      } catch (parseErr) {\n        // 损坏的脏缓存及时清理，防止反复解析报错\n        localStorage.removeItem(CACHE_KEY);\n      }\n    }\n\n    // 无可用缓存时返回安全空结构兜底，保障页面不白屏\n    return { source: 'empty', data: [] };\n  }\n}\n\n// 调用示例\nloadCourseData('/api/courses').then((result) => {\n  console.log(`数据来源: ${result.source}`, result.data);\n});\n```",
          "partialSample": "【速记模板：async/try包裹fetch + 验!res.ok主动抛错 + 成功写localStorage + catch读缓存空兜底】\nasync function loadCourseData(url) {\n  const KEY = 'course_cache';\n  try {\n    const res = await fetch(url);\n    if (!res.ok) {\n      throw new Error('HTTP请求失败: ' + res.status);\n    }\n    const data = await res.json();\n    localStorage.setItem(KEY, JSON.stringify(data));\n    return { source: 'network', data };\n  } catch (err) {\n    const raw = localStorage.getItem(KEY);\n    if (raw) {\n      const cached = JSON.parse(raw);\n      return { source: 'cache', data: cached };\n    }\n    return { source: 'empty', data: [] };\n  }\n}\n要点：fetch 遇 HTTP 404/500 不会自动 reject，须判 !res.ok 主动 throw new Error 进入 catch，结合 JSON.stringify/JSON.parse 实现离线缓存平滑降级。",
          "techTokens": [
                "async",
                "await",
                "fetch",
                "res.ok",
                "res.json()",
                "localStorage.setItem",
                "localStorage.getItem",
                "JSON.parse"
          ],
          "explanation": "本题融合了现代前端最常用的异步通信与容错模式。两大必考细节：① **`fetch` 遇到 404 或 500 状态码时不会自动 `reject`**（只有断网或跨域失败才会 `reject`），因此必须手动判断 `if (!res.ok) throw new Error(...)` 才能跳入 `catch` 触发缓存降级；② `res.json()` 是异步流读取方法，前面必须加 `await`。",
          "variantTip": "**同类考法举一反三**：若题目进一步要求“给请求增加 5 秒超时自动取消控制”，可创建 `const ctrl = new AbortController()`，用 `setTimeout(() => ctrl.abort(), 5000)` 配合 `fetch(url, { signal: ctrl.signal })` 实现标准超时熔断！",
          "keypoints": [
            {
              "label": "① 正确声明 async 函数，用 try...catch 包裹 await fetch(url) 与 await res.json()",
              "weight": 0.3,
              "patterns": [/async\s+function\s+loadCourseData[\s\S]*try[\s\S]*await\s+fetch[\s\S]*await\s+res\.json\(\s*\)[\s\S]*catch/i]
            },
            {
              "label": "② 显式检查 !res.ok（或 res.status）并主动 throw new Error 拦截 HTTP 4xx/5xx",
              "weight": 0.2,
              "patterns": [/(?:!res\.ok|res\.status)[\s\S]*throw\s+new\s+Error/i]
            },
            {
              "label": "③ 成功后调用 JSON.stringify 与 localStorage.setItem('course_cache', ...) 写入缓存",
              "weight": 0.25,
              "patterns": [/localStorage\.setItem[\s\S]*JSON\.stringify/i]
            },
            {
              "label": "④ catch 中调用 localStorage.getItem 与 JSON.parse 反序列化降级并提供空数组兜底",
              "weight": 0.25,
              "patterns": [/localStorage\.getItem[\s\S]*JSON\.parse[\s\S]*\[\s*\]/i]
            }
          ]
    }
  ]
};
