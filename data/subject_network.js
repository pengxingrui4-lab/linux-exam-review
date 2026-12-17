/**
 * 《路由与交换技术》全卷 123 题精校题库与主观题多维智能评分数据
 * 分值结构：单选(97×0.6 = 58.2) + 多选(8×0.6 = 4.8) + 简答(16×2.0 = 32.0) + 实验与计算专题(2×2.5 = 5.0) = 100.0 分
 * 注意：前端对选择题选项启用真随机洗牌并动态重标 A/B/C/D，所有解析均直指技术概念，严禁硬编码原卷选项字母。
 */
window.SUBJECT_NETWORK = {
  id: "network",
  name: "路由与交换技术",
  shortName: "路由与交换",
  icon: "🌐",
  badgeText: "⇄",
  accent: "sky",
  subtitle: "123 题精校 · 满分 100",
  symbols: ["show ip route", "vlan ", "trunk", "access-list ", "0.0.0.255", "192.168.", "/", "."],
  types: [
    { key: "single", label: "单选", title: "一、单选题" },
    { key: "multiple", label: "多选", title: "一、多选题" },
    { key: "short", label: "简答与实验", title: "二、简答与实验计算" }
  ],
  questions: [
    {
      id: 1,
      origNo: "选择题 1",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "以下不会在路由表里出现的是: （ ）",
      options: [
        { id: "A", text: "下一跳地址" },
        { id: "B", text: "网络地址" },
        { id: "C", text: "度量值" },
        { id: "D", text: "MAC地址" }
      ],
      answer: ["D"],
      explanation: "三层路由表用于网络层寻址转发，记录目的网络地址与掩码、路由来源协议、管理距离与度量值（Metric）、下一跳 IP 地址及出接口；MAC 地址属于数据链路层硬件地址，保存在 ARP 缓存表或二层交换机的 MAC 地址表中，不会出现在路由表里。"
    },
    {
      id: 2,
      origNo: "选择题 2",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "路由器是一种用于网络互连的计算机设备，但作为路由器，并不具备的是 （ ）",
      options: [
        { id: "A", text: "支持多种路由协议" },
        { id: "B", text: "多层交换功能" },
        { id: "C", text: "支持多种可路由协议" },
        { id: "D", text: "具有存储、转发、寻址功能" }
      ],
      answer: ["B"],
      explanation: "传统路由器是典型的网络层互联设备，具备存储转发与路由寻址功能，支持 RIP、OSPF 等多种路由协议以及 IP、IPX 等可路由协议；而“多层交换功能”（基于硬件 ASIC 的二/三/四层线速交换）属于三层或多层交换机的核心特性，并非传统路由器的基本属性。"
    },
    {
      id: 3,
      origNo: "选择题 3",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "路由器在转发数据包到非直连网段的过程中，依靠数据包中的哪一个选项来寻找下一跳地址 （ ）",
      options: [
        { id: "A", text: "帧头" },
        { id: "B", text: "IP报文头部" },
        { id: "C", text: "SSAP字段" },
        { id: "D", text: "DSAP字段" }
      ],
      answer: ["B"],
      explanation: "路由器在转发去往非直连网段的数据包时，会先剥离数据链路层帧头，读取网络层 IP 报文头部中的目的 IP 地址，再与路由表条目做最长前缀匹配以确定下一跳地址；帧头以及 LLC 子层的 DSAP、SSAP 字段均属于二层封装信息。"
    },
    {
      id: 4,
      origNo: "选择题 4",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "IP地址190.233.27.13是（ ）类地址",
      options: [
        { id: "A", text: "A" },
        { id: "B", text: "B" },
        { id: "C", text: "C" },
        { id: "D", text: "D" }
      ],
      answer: ["B"],
      explanation: "分类 IPv4 地址按首字节十进制范围划分：A 类为 `1~126`（`0xxxxxxx`），B 类为 `128~191`（`10xxxxxx`），C 类为 `192~223`（`110xxxxx`），D 类组播地址为 `224~239`。`190.233.27.13` 的首字节 `190` 落在 `128~191` 范围内，属于 B 类地址。"
    },
    {
      id: 5,
      origNo: "选择题 5",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "IP地址 224.0.0.5代表的是什么地址?  （ ）",
      options: [
        { id: "A", text: "主机地址" },
        { id: "B", text: "网络地址" },
        { id: "C", text: "组播地址" },
        { id: "D", text: "广播地址" }
      ],
      answer: ["C"],
      explanation: "IPv4 中 `224.0.0.0 ~ 239.255.255.255` 为 D 类组播（多播）地址空间。其中 `224.0.0.5` 是知名预留组播地址，专门指代所有运行 OSPF 协议的路由器（AllSPFRouters）。"
    },
    {
      id: 6,
      origNo: "选择题 6",
      type: "single",
      score: 0.6,
      category: "传输层与应用层协议",
      stem: "在TCP/IP协议栈中，下面哪一组选项能够唯一地确定一个TCP连接：（ ）",
      options: [
        { id: "A", text: "源IP地址和源端口号" },
        { id: "B", text: "源IP地址和目的端口号" },
        { id: "C", text: "目的地址和源端口号" },
        { id: "D", text: "源地址、目的地址、源端口号和目的端口号" }
      ],
      answer: ["D"],
      explanation: "在 TCP/IP 协议栈中，一条 TCP 连接由“套接字四元组”唯一确定，即：源 IP 地址、目的 IP 地址、源端口号和目的端口号。缺少其中任何一个要素都无法在多进程并发通信中唯一标识一条连接。"
    },
    {
      id: 7,
      origNo: "选择题 7",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "在访问控制列表中地址和通配符掩码为168.18.0.0  0.0.0.255所表示的IP地址范围是（ ）",
      options: [
        { id: "A", text: "168.18.67.1~168.18.70.255" },
        { id: "B", text: "168.18.0.1~168.18.0.255" },
        { id: "C", text: "168.18.63.1~168.18.64.255" },
        { id: "D", text: "168.18.64.255~168.18.67.255" }
      ],
      answer: ["B"],
      explanation: "ACL 通配符掩码（反掩码）中二进制 `0` 表示必须精确匹配，`1` 表示忽略（任意值）。`168.18.0.0 0.0.0.255` 表示前三个字节必须严格等于 `168.18.0`，第四个字节可取 `0~255` 任意值，对应可用主机范围为 `168.18.0.1~168.18.0.255`。"
    },
    {
      id: 8,
      origNo: "选择题 8",
      type: "single",
      score: 0.6,
      category: "设备基础与 IOS 配置",
      stem: "请问能够在路由器的下列哪个模式使用debug命令 （ ）",
      options: [
        { id: "A", text: "用户模式" },
        { id: "B", text: "特权模式" },
        { id: "C", text: "全局配置模式" },
        { id: "D", text: "接口配置模式" }
      ],
      answer: ["B"],
      explanation: "在路由器命令行界面中，`debug` 实时调试命令权限较高且消耗 CPU 资源，必须在特权执行模式（提示符 `Router#`）下直接运行；用户模式（`Router>`）无权执行，全局或接口配置模式下不直接执行 `debug`（除非前置 `do`）。"
    },
    {
      id: 9,
      origNo: "选择题 9",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "IP地址为：192.168.100.138,子网掩码为：255.255.255.192所在的网络地址是什么，和IP地址192.168.100.153是否在同一个网段？ （ ）",
      options: [
        { id: "A", text: "192.168.100.128，是" },
        { id: "B", text: "192.168.100.0,是" },
        { id: "C", text: "192.168.100.138,是" },
        { id: "D", text: "192.168.100.128,不是" }
      ],
      answer: ["A"],
      explanation: "子网掩码 `255.255.255.192`（即 `/26`）在第四字节借了 2 位，块大小为 `256 - 192 = 64`，子网依次为 `.0`、`.64`、`.128`（范围 `128~191`）、`.192`。`138` 与 `153` 均落在 `128~191` 区间内，因此所在网络地址为 `192.168.100.128`，且二者处于同一个网段。"
    },
    {
      id: 10,
      origNo: "选择题 10",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "一个B类网络,有5位掩码加入缺省掩码用来划分子网,每个子网最多（ ）台主机",
      options: [
        { id: "A", text: "510" },
        { id: "B", text: "512" },
        { id: "C", text: "1022" },
        { id: "D", text: "2046" }
      ],
      answer: ["D"],
      explanation: "B 类网络默认子网掩码为 16 位（`255.255.0.0`），借用 5 位划分子网后前缀变为 `/21`，剩余主机位数为 `32 - 21 = 11` 位。扣除全 0 网络地址和全 1 广播地址后，每个子网最多可容纳 `2^11 - 2 = 2048 - 2 = 2046` 台主机。"
    },
    {
      id: 11,
      origNo: "选择题 11",
      type: "multiple",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "下列对IEEE802.1Q标准的理解正确的是： （ ）",
      options: [
        { id: "A", text: "它在MAC层帧中插入了一个16bit的VLAN标识符" },
        { id: "B", text: "它通过插入3个bit位来定义802.1p优先级，对流入交换机的帧进行排序" },
        { id: "C", text: "一旦在交换机中启动了IEEE802.1Q VLAN标记功能，则所有进出交换机的帧都被加了标记" },
        { id: "D", text: "IEEE802.1Q解决了跨交换机的相同VLAN间的通信问题" }
      ],
      answer: ["B", "D"],
      explanation: "IEEE 802.1Q 在标准以太网帧的源 MAC 地址后插入 4 字节（32 bit）Tag 标签：其中包含 3 bit 的 `802.1p` 优先级字段（用于 QoS 帧优先级排序）和 12 bit（而非 16 bit）的 VLAN ID，用于在 Trunk 中继链路上实现跨交换机的同 VLAN 通信；Access 端口及 Trunk 本征 VLAN 的帧仍保持无标记转发，并非所有进出交换机的帧都打标记。"
    },
    {
      id: 12,
      origNo: "选择题 12",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "要想拒绝主机192.168.100.3/24访问服务器201.10.182.10/24的WWW服务，下面的访问控制列表配置及其模式均正确的是：（ ）",
      options: [
        { id: "A", text: "Router#ip access-list 101 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255 eq 80" },
        { id: "B", text: "Router(config)#ip access-list 10 deny tcp 192.168.100.30 0.0.0.255 201.10.182.10 0.0.0.255 eq 80" },
        { id: "C", text: "Router(config-serial1/0)#ip access-list 10 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255 eq 80" },
        { id: "D", text: "Router(config)#ip access-list 101 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255 eq 80" }
      ],
      answer: ["D"],
      typoNote: "原卷各选项统一写为“ip access-list 101 ...”且用网段通配符“0.0.0.255”；按配置模式（全局配置模式 Router(config)#）与扩展 ACL 编号（101）可唯一锁定正确配置。",
      explanation: "限制特定主机访问 WWW 服务（TCP 80 端口）必须使用扩展 ACL（编号 `100~199`），且必须在全局配置模式 `Router(config)#` 下定义。干扰项中或处于特权模式 `Router#`、接口模式 `Router(config-serial1/0)#`，或误用了标准 ACL 编号 `10` 及错误 IP `.30`，唯独在 `Router(config)#` 下使用扩展编号 `101` 匹配 `tcp ... eq 80` 的配置符合原卷命题要求（注：真实思科 IOS 严谨语法中编号型扩展 ACL 命令关键字为 `access-list 101 deny tcp host 192.168.100.3 host 201.10.182.10 eq 80`，命名型才前置 `ip access-list extended`）。"
    },
    {
      id: 13,
      origNo: "选择题 13",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "下列对访问控制列表的描述不正确的是：（ ）",
      options: [
        { id: "A", text: "访问控制列表能决定数据是否可以到达某处" },
        { id: "B", text: "访问控制列表可以用来定义某些过滤器" },
        { id: "C", text: "一旦定义了访问控制列表，则其所规范的某些数据包就会严格被允许或拒绝" },
        { id: "D", text: "访问控制列表可以应用于路由更新的过程当中" }
      ],
      answer: ["C"],
      typoNote: "原卷高频重现考点（第 13 题与第 55 题同题）。",
      explanation: "在路由器上仅仅编写定义了访问控制列表（ACL）规则并不会立即拦截流量，还必须使用 `ip access-group` 将其应用到具体接口的入站（`in`）或出站（`out`）方向（或用于 VTY `access-class`、路由协议 `distribute-list` 过滤路由更新）后才会真正生效。因此“一旦定义了访问控制列表，数据包就会严格被允许或拒绝”的表述不正确。"
    },
    {
      id: 14,
      origNo: "选择题 14",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "以下情况可以使用访问控制列表准确描述的是：（ ）",
      options: [
        { id: "A", text: "禁止有CIH病毒的文件到我的主机" },
        { id: "B", text: "只允许系统管理员可以访问我的主机" },
        { id: "C", text: "禁止所有使用Telnet的用户访问我的主机" },
        { id: "D", text: "禁止使用UNIX系统的用户访问我的主机" }
      ],
      answer: ["C"],
      explanation: "传统三/四层访问控制列表（ACL）只能依据 IP 报头（源/目的 IP 地址、协议号）和传输层报头（TCP/UDP 端口号，例如 Telnet 使用的 TCP 23 端口）过滤流量，无法深度检测应用层文件病毒特征（如 CIH 病毒），也无法直接识别登录人员的行政身份或终端操作系统类型。"
    },
    {
      id: 15,
      origNo: "选择题 15",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "路由器中时刻维持着一张路由表，这张路由表可以是静态配置的，也可以是（ ）产生的",
      options: [
        { id: "A", text: "生成树协议" },
        { id: "B", text: "链路控制协议" },
        { id: "C", text: "动态路由协议" },
        { id: "D", text: "被承载网络层协议" }
      ],
      answer: ["C"],
      explanation: "路由器路由表中的路由条目主要有三大来源：链路层协议 UP 后自动生成的直连路由（Connected）、管理员手工配置的静态路由（Static），以及通过 RIP、OSPF、EIGRP、BGP 等动态路由协议自动学习计算产生的动态路由。"
    },
    {
      id: 16,
      origNo: "选择题 16",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "以太网交换机的每一个端口可以看做一个 （ ）",
      options: [
        { id: "A", text: "冲突域" },
        { id: "B", text: "广播域" },
        { id: "C", text: "管理域" },
        { id: "D", text: "阻塞域" }
      ],
      answer: ["A"],
      explanation: "以太网交换机基于端口号和 MAC 地址表进行点对点微网段交换，每一个物理端口都构成一个独立的冲突域（彻底消除了跨端口冲突）；但未划分 VLAN 时，交换机所有端口仍处于同一个广播域中。"
    },
    {
      id: 17,
      origNo: "选择题 17",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "下面的描述正确的是： （ ）",
      options: [
        { id: "A", text: "集线器不能延伸网络的可操作的距离" },
        { id: "B", text: "集线器不能在网络上发送变弱的信号" },
        { id: "C", text: "集线器不能过滤网络流量" },
        { id: "D", text: "集线器不能放大变弱的信号" }
      ],
      answer: ["C"],
      explanation: "集线器（Hub）本质上是多端口中继器，工作在 OSI 物理层。它能够对衰减变弱的电信号进行整形放大并再生转发，从而延伸网络操作距离，但它不识别 MAC 地址或 IP 地址，无法过滤任何网络流量，所有端口共享同一个冲突域和广播域。"
    },
    {
      id: 18,
      origNo: "选择题 18",
      type: "single",
      score: 0.6,
      category: "传输层与应用层协议",
      stem: "DNS的作用是 （ ）",
      options: [
        { id: "A", text: "为客户机分配IP地址" },
        { id: "B", text: "访问HTTP的应用程序" },
        { id: "C", text: "将域名翻译为IP地址" },
        { id: "D", text: "将MAC地址翻译为IP地址" }
      ],
      answer: ["C"],
      explanation: "DNS（Domain Name System，域名系统）的核心作用是将便于人类记忆的主机域名（如 `www.example.com`）解析翻译为计算机网络通信所需的 IP 地址；自动分配 IP 地址的是 DHCP，将 MAC 地址映射为自身 IP 的是 RARP。"
    },
    {
      id: 19,
      origNo: "选择题 19",
      type: "multiple",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "如下图所示是一个简单的路由表，从这个路由表中，可以得出：（ ） \u0001",
      figureImage: "./icons/q19-route-table.png",
      figureCode: "Router#show ip route\nCodes: C - connected, S - static, R - RIP, B - BGP, O - OSPF ...\n\nC  1.1.1.0/24   is directly connected, FastEthernet0/0\nR  2.0.0.0/8    [120,1] via 1.1.1.1 (on FastEthernet0/0)\nR  3.0.0.0/8    [120,1] via 1.1.1.1 (on FastEthernet0/0)\nC  4.4.4.0/24   is directly connected, Loopback0\nC  5.5.5.0/24   is directly connected, Loopback1",
      options: [
        { id: "A", text: "这台路由器有三个端口连接了线缆并处于UP状态，FastEthernet0/0、Loopback0、Loopback1" },
        { id: "B", text: "这台路由器启动了OSPF路由协议" },
        { id: "C", text: "这台路由器只启动了RIP协议" },
        { id: "D", text: "这台路由器只能将目标是1.1.1.0/2.0.0.0/3.0.0.0/4.4.4.0/5.5.5.0网络的数据包发送出去，其他的数据都将被丢弃并返回目标网络不可达信息" }
      ],
      answer: ["C", "D"],
      explanation: "观察 `show ip route` 输出可知：① `Loopback0` 与 `Loopback1` 是路由器内部创建的逻辑环回虚拟接口，并非连接了物理线缆的实体端口，真正连接外部物理链路且 UP 的物理口只有 `FastEthernet0/0`；② 表中动态路由代码仅有 `R`（RIP，管理距离 120），没有任何 `O`（OSPF）路由条目，说明动态路由协议只学到了 RIP；③ 表中仅有 `1.1.1.0/24`、`2.0.0.0/8`、`3.0.0.0/8`、`4.4.4.0/24`、`5.5.5.0/24` 五条路由且无 `S*` 缺省路由，因此发往其他未知网段的数据包都会被丢弃并返回 ICMP 目标网络不可达信息。"
    },
    {
      id: 20,
      origNo: "选择题 20",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "当路由器接收的IP报文中的目标网络不在路由表中时，（没有缺省路由时）采取的策略是 （ ）",
      options: [
        { id: "A", text: "丢掉该报文" },
        { id: "B", text: "将该报文以广播的形式发送到所有直连端口" },
        { id: "C", text: "直接向支持广播的直连端口转发该报文" },
        { id: "D", text: "向源路由器发出请求，减小其报文大小" }
      ],
      answer: ["A"],
      explanation: "路由器严格按照路由表转发 IP 报文（不泛洪未知目的 IP）。当目的网络既不在路由表中，又没有配置缺省路由（`0.0.0.0/0`）兜底时，路由器会直接丢掉该报文，并向源主机返回 ICMP 目的不可达差错报文。"
    },
    {
      id: 21,
      origNo: "选择题 21",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "当路由器接收的IP报文的生存时间值等于1时，采取的策略是 （ ）",
      options: [
        { id: "A", text: "丢掉该报文" },
        { id: "B", text: "转发该报文" },
        { id: "C", text: "将该报文分段" },
        { id: "D", text: "其它三项答案均不对" }
      ],
      answer: ["A"],
      explanation: "IP 报文头部的生存时间（TTL）用于防止数据包在路由环路中无限循环。路由器在转发非本机接收的 IP 报文前会先将 TTL 减 1；当收到 `TTL = 1` 的待转发报文时，减 1 后变为 `0`，路由器必须丢掉该报文并向源端发送 ICMP 超时（Time Exceeded）报文。"
    },
    {
      id: 22,
      origNo: "选择题 22",
      type: "multiple",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "下列地址表示私有地址的是：（ ）",
      options: [
        { id: "A", text: "202.118.56.21" },
        { id: "B", text: "1.2.3.4" },
        { id: "C", text: "192.118.2.1" },
        { id: "D", text: "172.16.33.78" },
        { id: "E", text: "10.0.1.2" }
      ],
      answer: ["D", "E"],
      explanation: "RFC 1918 规定的三大私有 IPv4 地址段为：A 类 `10.0.0.0 ~ 10.255.255.255`（`10.0.0.0/8`）、B 类 `172.16.0.0 ~ 172.31.255.255`（`172.16.0.0/12`）、C 类 `192.168.0.0 ~ 192.168.255.255`（`192.168.0.0/16`）。`172.16.33.78` 与 `10.0.1.2` 均属私有地址；注意 `192.118.2.1` 第二字节是 `118` 而非 `168`，属于公网地址。"
    },
    {
      id: 23,
      origNo: "选择题 23",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "某台路由器上配置了如下一条访问列表 （ ）\naccess-list 4 permit 202.38.160.1 0.0.0.255\naccess-list 4 deny 202.38.0.0 0.0.255.255\n表示：",
      options: [
        { id: "A", text: "只禁止源地址为202.38.0.0网段的所有访问" },
        { id: "B", text: "只允许目的地址为202.38.0.0网段的所有访问" },
        { id: "C", text: "检查源IP地址，禁止202.38.0.0大网段的主机，但允许其中的202.38.160.0小网段上的主机" },
        { id: "D", text: "检查目的IP地址，禁止202.38.0.0大网段的主机，但允许其中的202.38.160.0小网段的主机" }
      ],
      answer: ["C"],
      explanation: "ACL 编号 `4` 属于标准访问控制列表（`1~99`），仅检查数据包的**源 IP 地址**，并按自上而下顺序逐条匹配：第一条 `permit 202.38.160.1 0.0.0.255` 优先放行了 `202.38.160.0/24` 小网段的主机；第二条 `deny 202.38.0.0 0.0.255.255` 随后拒绝了 `202.38.0.0/16` 大网段中的其余所有主机。"
    },
    {
      id: 24,
      origNo: "选择题 24",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "交换机如何转发收到的二层数据帧？ （ ）",
      options: [
        { id: "A", text: "比较数据帧的MAC地址是否在MAC端口对应表中命中，如果命中即向此端口转发" },
        { id: "B", text: "比较数据帧的MAC地址是否在MAC端口对应表中命中，如果没有命中即丢弃该帧" },
        { id: "C", text: "交换机存储此二层数据帧，待目的设备发出查询，再发向目的设备" },
        { id: "D", text: "交换机察看二层帧对应的IP地址是否在端口地址表中，如果在，则向所有端口转发" }
      ],
      answer: ["A"],
      explanation: "二层交换机收到数据帧后，读取帧头中的目的 MAC 地址并在本地 MAC 地址-端口映射表中查找：若命中表项，则直接向该对应端口单播转发（若源与目的同端口则过滤）；若未命中（未知单播帧），则向同 VLAN 除入端口外的所有其他端口泛洪，而非丢弃或查 IP 地址。"
    },
    {
      id: 25,
      origNo: "选择题 25",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "在以太网中，是根据（ ）地址来区分不同的设备的",
      options: [
        { id: "A", text: "IP地址" },
        { id: "B", text: "IPX地址" },
        { id: "C", text: "LLC地址" },
        { id: "D", text: "MAC地址" }
      ],
      answer: ["D"],
      explanation: "以太网工作在数据链路层（主要是 MAC 介质访问控制子层），在局域网二层通信中依靠网卡烧录的 48 位硬件 MAC 地址来唯一标识和区分不同设备。"
    },
    {
      id: 26,
      origNo: "选择题 26",
      type: "single",
      score: 0.6,
      category: "设备基础与 IOS 配置",
      stem: "路由器启动时访问不同类型存储器的先后顺序是：（ ）",
      options: [
        { id: "A", text: "ROM－>FLASH->NVRAM" },
        { id: "B", text: "FLASH－>ROM->NVRAM" },
        { id: "C", text: "ROM－>NVRAM->FLASH" },
        { id: "D", text: "FLASH－>NVRAM->ROM" }
      ],
      answer: ["A"],
      explanation: "思科路由器加电启动时的存储器访问顺序为：① 先执行 `ROM` 中的加电自检（POST）与 Bootstrap 引导微代码；② 在 `FLASH`（闪存）中查找并加载解压缩 IOS 操作系统镜像；③ 读取 `NVRAM`（非易失性随机存储器）中的启动配置文件 `startup-config` 并载入 `RAM` 运行，顺序为 `ROM -> FLASH -> NVRAM`。"
    },
    {
      id: 27,
      origNo: "选择题 27",
      type: "multiple",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "以下对于缺省路由描述正确的是： （ ）",
      options: [
        { id: "A", text: "缺省路由是优先被使用的路由" },
        { id: "B", text: "缺省路由是最后一条被使用的路由" },
        { id: "C", text: "缺省路由是一种特殊的静态路由" },
        { id: "D", text: "缺省路由是一种特殊的动态路由" }
      ],
      answer: ["B", "C"],
      explanation: "缺省路由（默认路由 `0.0.0.0/0`）的子网掩码前缀长度为 0，依据“最长前缀匹配”法则，只有在路由表中没有任何更精确的明细路由匹配时才会作为最后一条兜底路由被使用；管理员通过 `ip route 0.0.0.0 0.0.0.0 ...` 配置的缺省路由本质上是一种特殊的静态路由。"
    },
    {
      id: 28,
      origNo: "选择题 28",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "目前网络设备的MAC地址由（ ）位二进制数字构成，IP地址由___位二进制数字构成",
      options: [
        { id: "A", text: "48，16" },
        { id: "B", text: "64，32" },
        { id: "C", text: "48，32" },
        { id: "D", text: "48，48" }
      ],
      answer: ["C"],
      explanation: "以太网设备的物理 MAC 地址由 `48` 位二进制数（6 字节，常表示为 12 位十六进制数）构成；传统 IPv4 地址由 `32` 位二进制数（4 字节，点分十进制）构成。"
    },
    {
      id: 29,
      origNo: "选择题 29",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "在缺省的情况下，如果一台路由器在所有接口同时运行了RIP和OSPF两种动态路由协议，下列说法中正确的是: （ ）",
      options: [
        { id: "A", text: "针对到达同一网络的路径，在路由表中只会显示RIP发现的那一条，因为RIP协议的优先级更高" },
        { id: "B", text: "针对到达同一网络的路径，在路由表中只会显示OSPF发现的那一条，因为OSPF协议的优先级更高" },
        { id: "C", text: "针对到达同一网络的路径，在路由表中只会显示RIP发现的那一条，因为RIP协议的花费值（metric）更小" },
        { id: "D", text: "针对到达同一网络的路径，在路由表中只会显示OSPF发现的那一条，因为OSPF 协议的花费值（metric）更小" }
      ],
      answer: ["B"],
      explanation: "当一台路由器从不同路由协议学到去往同一目的网段的路由时，首先比较协议的管理距离（Administrative Distance / 路由优先级，数值越小可信度越高）：OSPF 默认管理距离为 `110`（华为优先级 `10`），高于 RIP 的默认管理距离 `120`（华为优先级 `100`），因此路由表中只会优选装入 OSPF 发现的路由（度量值 Metric 仅在同一协议内部比较时才起作用）。"
    },
    {
      id: 30,
      origNo: "选择题 30",
      type: "multiple",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "解决路由环问题的方法有 （ ）",
      options: [
        { id: "A", text: "水平分割" },
        { id: "B", text: "触发更新" },
        { id: "C", text: "路由器重启" },
        { id: "D", text: "定义最大跳步数" }
      ],
      answer: ["A", "B", "D"],
      explanation: "距离矢量路由协议（如 RIP）消除和抑制路由环路的经典机制包括：定义最大跳步数（如最大 15 跳，16 跳视为不可达）、水平分割（不向路由学习来源接口反向通告该路由）、毒性逆转、抑制计时器以及触发更新（拓扑变化时立即广播更新加速收敛）；“路由器重启”不能从协议机制上解决路由环路。"
    },
    {
      id: 31,
      origNo: "选择题 31",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "IP报文头中固定长度部分为（ ）字节",
      options: [
        { id: "A", text: "10" },
        { id: "B", text: "20" },
        { id: "C", text: "30" },
        { id: "D", text: "40" }
      ],
      answer: ["B"],
      explanation: "标准 IPv4 报文头部的固定字段部分共 5 行 × 32 bit = `20` 字节（当携带可选字段 Options 时最长可扩展到 60 字节）。"
    },
    {
      id: 32,
      origNo: "选择题 32",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "某公司申请到一个C类IP地址，但要连接6个子公司，最大的一个子公司有26台计算机，各个子公司需要在不同的网段中，如果使用统一的子网掩码划分子网，则掩码可以是：（ ）",
      options: [
        { id: "A", text: "255.255.255.0" },
        { id: "B", text: "255.255.255.128" },
        { id: "C", text: "255.255.255.192" },
        { id: "D", text: "255.255.255.224" }
      ],
      answer: ["D"],
      explanation: "C 类地址默认主机位为 8 位：① 需划分至少 6 个子网，由 `2^3 = 8 >= 6` 可知需借用 3 位网络位；② 最大子公司有 26 台主机，剩余 `8 - 3 = 5` 位主机位可提供 `2^5 - 2 = 30 >= 26` 个可用主机地址，恰好同时满足子网数与主机数需求。借 3 位对应的子网掩码为 `/27`，即 `255.255.255.224`（`128 + 64 + 32 = 224`）。"
    },
    {
      id: 33,
      origNo: "选择题 33",
      type: "single",
      score: 0.6,
      category: "生成树协议 (STP)",
      stem: "下列对生成树协议的理解正确的是：（ ）",
      options: [
        { id: "A", text: "生成树协议就是在交换网络中形成一个逻辑上的树形结构，从而避免某些物理上的环路形成的交换网中的无用帧形成的拥塞" },
        { id: "B", text: "生成树协议实际已经在交换网络中形成了一个物理上的树形结构" },
        { id: "C", text: "生成树协议状态一旦稳定，后续发送的数据包将都沿着这个树形路径转发到目的地" },
        { id: "D", text: "生成树协议只是为了消除环路的存在，并不能提供冗余备份地功能" }
      ],
      answer: ["A"],
      explanation: "生成树协议（STP）在保持物理冗余链路连接不变的前提下，通过交互 BPDU 并在逻辑上阻塞（Blocking）冗余端口，将存在物理环路的交换网修剪为一棵无环的逻辑树形拓扑，既消除了广播风暴与无用帧拥塞，又能在活动链路故障时自动激活备份端口实现冗余容错。"
    },
    {
      id: 34,
      origNo: "选择题 34",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "如下访问控制列表的含义是：（ ）\naccess-list 100 deny icmp 10.1.10.10 0.0.255.255 any host-unreachable",
      options: [
        { id: "A", text: "规则序列号是100，禁止发送到10.1.10.10主机的所有主机不可达报文" },
        { id: "B", text: "规则序列号是100，禁止发送到10.1.0.0/16网段的所有主机不可达报文" },
        { id: "C", text: "规则序列号是100，禁止从10.1.0.0/16网段发出的所有主机不可达报文" },
        { id: "D", text: "规则序列号是100，禁止从10.1.10.10主机发出的所有主机不可达报文" }
      ],
      answer: ["C"],
      explanation: "扩展 ACL 语法为 `access-list 编号 deny 协议 源地址 源通配符 目的地址 [消息类型]`。其中列表编号 `100` 匹配协议 `icmp`；源地址与通配符 `10.1.10.10 0.0.255.255` 忽略后两个字节，代表整个 `10.1.0.0/16` 源网段；目的地址 `any` 代表发往任意目标；`host-unreachable` 为主机不可达报文。因此该规则含义为禁止从 `10.1.0.0/16` 网段发出的所有 ICMP 主机不可达报文。"
    },
    {
      id: 35,
      origNo: "选择题 35",
      type: "multiple",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "OSPF协议具有如下特点： （ ）",
      options: [
        { id: "A", text: "最多可支持近百台路由器" },
        { id: "B", text: "如果网络的拓扑结构发生变化，OSPF 立即发送更新报文" },
        { id: "C", text: "算法本身保证了不会生成自环路由" },
        { id: "D", text: "区域划分减少了路由更新时占用的网络带宽" }
      ],
      answer: ["B", "C", "D"],
      explanation: "OSPF 作为链路状态路由协议具有以下核心优势：① 拓扑变化时立即触发增量 LSA 更新，收敛极快；② 基于 LSDB 运行 Dijkstra（SPF）最短路径树算法，算法本身保证了区域内不会产生自环路由；③ 支持分层多区域（Area）划分，有效限制 LSA 泛洪范围、减少路由更新占用的带宽，可支持成百上千台路由器的大型网络（而非仅限近百台）。"
    },
    {
      id: 36,
      origNo: "选择题 36",
      type: "single",
      score: 0.6,
      category: "传输层与应用层协议",
      stem: "RARP的作用是 （ ）",
      options: [
        { id: "A", text: "将自己的IP地址转换为MAC地址" },
        { id: "B", text: "将对方的IP地址转换为MAC地址" },
        { id: "C", text: "将对方的MAC地址转换为IP地址" },
        { id: "D", text: "知道自己的MAC地址，通过RARP协议得到自己的IP地址" }
      ],
      answer: ["D"],
      explanation: "ARP（地址解析协议）是已知对方 IP 地址查询对方 MAC 地址；而 RARP（逆地址解析协议，早期常用于无盘工作站启动）则正好相反，是设备已知自己的硬件 MAC 地址，向 RARP 服务器广播请求以获取分配给自己的 IP 地址。"
    },
    {
      id: 37,
      origNo: "选择题 37",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "当交换机检测到一个数据包携带的目的地址与源地址属于同一个端口时，交换机会怎样处理？ （ ）",
      options: [
        { id: "A", text: "把数据转发到网络上的其他端口" },
        { id: "B", text: "不再把数据转发到其他端口" },
        { id: "C", text: "在两个端口间传送数据" },
        { id: "D", text: "在工作在不同协议的网络间传送数据" }
      ],
      answer: ["B"],
      explanation: "这是二层交换机（透明网桥）的“过滤（Filtering）”功能：当交换机查 MAC 地址表发现数据帧的目的 MAC 地址与源 MAC 地址位于同一个端口下的共享网段时，说明目标主机已在源网段直接收到该帧，交换机便将该帧丢弃过滤，不再转发到其他端口，从而隔离冲突域。"
    },
    {
      id: 38,
      origNo: "选择题 38",
      type: "multiple",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "以下关于以太网交换机的说法哪些是正确的?  （ ）",
      options: [
        { id: "A", text: "以太网交换机是一种工作在网络层的设备" },
        { id: "B", text: "以太网交换机最基本的工作原理就是802.1D" },
        { id: "C", text: "生成树协议解决了以太网交换机组建虚拟私有网的需求" },
        { id: "D", text: "使用以太网交换机可以隔离冲突域" }
      ],
      answer: ["B", "D"],
      explanation: "二层以太网交换机工作在数据链路层（而非网络层），其最基础的自学习、转发、过滤及防环网桥原理遵循 IEEE `802.1D` 透明网桥标准；交换机的每个端口都是一个独立的冲突域，因此使用以太网交换机可以有效隔离冲突域（生成树协议用于消除二层环路，而非组建 VPN 虚拟私有网）。"
    },
    {
      id: 39,
      origNo: "选择题 39",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "下面哪些地址可以正确地表示MAC地址：（ ）",
      options: [
        { id: "A", text: "0067.8GCD.98EF" },
        { id: "B", text: "007D.7000.ES89" },
        { id: "C", text: "0000.3922.6DDB" },
        { id: "D", text: "0098.FFFF.0AS1" }
      ],
      answer: ["C"],
      explanation: "标准 48 位 MAC 地址由 12 个十六进制字符组成，合法字符仅限数字 `0~9` 和字母 `A~F`。干扰项中分别混入了非法非十六进制字符 `G` 或 `S`（如 `8GCD`、`ES89`、`0AS1`），唯有 `0000.3922.6DDB` 全部由合法的十六进制数字构成。"
    },
    {
      id: 40,
      origNo: "选择题 40",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "把一台WWW服务器从一个网段转移到另外一个网段，以下哪个措施能够最好地保持客户端浏览器与WWW服务器之间原有的映射关系? （ ）",
      options: [
        { id: "A", text: "改变服务器的IP地址和URL地址" },
        { id: "B", text: "改变服务器的IP地址而不改变URL地址" },
        { id: "C", text: "不改变服务器的IP地址而改变URL地址" },
        { id: "D", text: "不改变服务器的IP地址也不改变URL地址" }
      ],
      answer: ["D"],
      typoNote: "原卷已预填标准答案为“不改变服务器的 IP 地址也不改变 URL 地址”（基于同 VLAN 逻辑划分或 NAT 透明地址映射思想；若跨公网独立迁移且无 NAT 则常配合 DNS 更新改 IP 保 URL，本卷复习请以原卷标准答案“不改变服务器的 IP 地址也不改变 URL 地址”为准）。",
      explanation: "在园区网拓扑迁移或网络改造中，借助二层 VLAN 划分延伸或路由器静态 NAT 地址映射（参见简答题中 NAT“在网络改造中避免更改地址带来的风险”），可以将迁移位置的 WWW 服务器继续保留在原逻辑 VLAN/对外映射 IP 下，既不改变服务器对外 IP 地址也不改变 URL 地址，从而对客户端浏览器保持原有映射关系完全透明。"
    },
    {
      id: 41,
      origNo: "选择题 41",
      type: "single",
      score: 0.6,
      category: "生成树协议 (STP)",
      stem: "如果需要配置一个交换机作为网络的根桥，则应该配置下面哪个参数 （ ）",
      options: [
        { id: "A", text: "桥的HelloTime" },
        { id: "B", text: "桥的优先级" },
        { id: "C", text: "该桥所有端口配置为边缘端口" },
        { id: "D", text: "将给该桥所有端口的路径花费配置为最小" }
      ],
      answer: ["B"],
      explanation: "STP 选举根桥（Root Bridge）的唯一依据是比较各交换机的桥 ID（Bridge ID = 2 字节桥优先级 + 6 字节背板 MAC 地址），数值最小者当选根桥。由于 MAC 地址是硬件固化的，管理员若要指定某台交换机成为根桥，应调小该交换机的“桥的优先级”（默认 `32768`，需为 `4096` 的倍数，如设为 `0` 或 `4096`）。"
    },
    {
      id: 42,
      origNo: "选择题 42",
      type: "single",
      score: 0.6,
      category: "生成树协议 (STP)",
      stem: "广播风暴是如何产生的 （ ）",
      options: [
        { id: "A", text: "大量ARP报文产生" },
        { id: "B", text: "存在环路的情况下，如果端口收到一个广播报文，则广播报文会增生从而产生广播风暴" },
        { id: "C", text: "站点太多，产生的广播报文太多" },
        { id: "D", text: "交换机坏了，将所有的报文都广播" }
      ],
      answer: ["B"],
      explanation: "以太网交换机对收到的广播帧会向除接收端口外的所有同 VLAN 活动端口复制泛洪，且二层帧头没有类似 IP 报文的 TTL 生存时间字段。一旦交换网络中存在未阻塞的物理环路，只要进入一个广播帧就会在环路中无限循环复制增生，瞬间耗尽链路带宽和交换机 CPU，从而引发广播风暴。"
    },
    {
      id: 43,
      origNo: "选择题 43",
      type: "single",
      score: 0.6,
      category: "生成树协议 (STP)",
      stem: "下面关于生成树协议的原理描述，哪个是错误的 （ ）",
      options: [
        { id: "A", text: "从网络中的所有网桥中，选出一个作为根网桥（Root）" },
        { id: "B", text: "计算本网桥到根网桥的最短路径" },
        { id: "C", text: "对每个LAN，选出离根桥最近的那个网桥作为指定网桥，负责所在LAN上的数据转发" },
        { id: "D", text: "网桥选择若干个根端口，该端口给出的路径是此网桥到根桥的最佳路径" }
      ],
      answer: ["D"],
      explanation: "STP 四步核心选举规则为：① 全网选出唯一一个根网桥（Root Bridge）；② 每台非根网桥计算到达根桥的根路径开销，选出**有且仅有一个**根端口（Root Port），绝不是“若干个根端口”；③ 每个物理网段（LAN）选出离根桥最近的指定网桥及唯一指定端口负责转发；④ 其余既非根端口也非指定端口的端口进入阻塞状态破除环路。"
    },
    {
      id: 44,
      origNo: "选择题 44",
      type: "single",
      score: 0.6,
      category: "传输层与应用层协议",
      stem: "要从一台主机远程登录到另一台主机，使用的应用程序为 （ ）",
      options: [
        { id: "A", text: "HTTP" },
        { id: "B", text: "PING" },
        { id: "C", text: "TELNET" },
        { id: "D", text: "TRACERT" }
      ],
      answer: ["C"],
      explanation: "`TELNET`（默认 TCP 23 端口）是 TCP/IP 协议族中用于从一台主机通过命令行远程登录到另一台主机或网络设备的经典应用程序；`HTTP` 用于万维网网页浏览，`PING` 用于测试网络连通性，`TRACERT` 用于路由路径跟踪。"
    },
    {
      id: 45,
      origNo: "选择题 45",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "共享式以太网采用了（ ）协议以支持总线型的结构",
      options: [
        { id: "A", text: "ICMP" },
        { id: "B", text: "ARP" },
        { id: "C", text: "SPX" },
        { id: "D", text: "CSMA/CD" }
      ],
      answer: ["D"],
      explanation: "传统共享式总线型以太网（所有节点共享同一冲突域）采用 `CSMA/CD`（载波监听多路访问/冲突检测，先听后发、边发边听、冲突停发、随机退避重传）协议来协调多台主机对共享传输介质的争用。"
    },
    {
      id: 46,
      origNo: "选择题 46",
      type: "single",
      score: 0.6,
      category: "IP 地址与子网划分",
      stem: "IP协议的特征是 （ ）",
      options: [
        { id: "A", text: "可靠,无连接" },
        { id: "B", text: "不可靠,无连接" },
        { id: "C", text: "可靠,面向连接" },
        { id: "D", text: "不可靠,面向连接" }
      ],
      answer: ["B"],
      explanation: "网络层 IP 协议的设计哲学是“不可靠、无连接”（Best-Effort 尽最大努力交付）：发送数据包前不建立会话连接，也不保证数据包按序到达、不丢失或不重复；可靠性传输保障交由上层传输层的 TCP 协议按需实现。"
    },
    {
      id: 47,
      origNo: "选择题 47",
      type: "multiple",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "可能会使用以下哪些信息实现地址转换 （ ）",
      options: [
        { id: "A", text: "IP地址" },
        { id: "B", text: "TCP端口号" },
        { id: "C", text: "UDP端口号" },
        { id: "D", text: "其他都不是" }
      ],
      answer: ["A", "B", "C"],
      explanation: "传统静态/动态 NAT 利用网络层的 **IP 地址** 实现地址一对一映射；而应用最广的 NAPT（PAT，网络地址端口转换/NAT 过载）则同时利用 **IP 地址** 以及传输层的 **TCP 端口号**、**UDP 端口号**（对 ICMP 则用查询 ID）来区分多台内网主机的并发会话。"
    },
    {
      id: 48,
      origNo: "选择题 48",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "交换机如何知道将帧转发到哪个端口 （ ）",
      options: [
        { id: "A", text: "用MAC地址表" },
        { id: "B", text: "用ARP地址表" },
        { id: "C", text: "读取源ARP地址" },
        { id: "D", text: "读取源MAC地址" }
      ],
      answer: ["A"],
      explanation: "注意区分交换机的“地址学习”与“帧转发”两个动作：交换机通过读取数据帧的源 MAC 地址来动态构建和刷新表项；而在决定**将收到的帧转发到哪个端口**时，则是拿目的 MAC 地址去查询匹配本地的 **MAC 地址表**（CAM 表）。"
    },
    {
      id: 49,
      origNo: "选择题 49",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "哪种网络设备可以屏蔽过量的广播流量？（ ）",
      options: [
        { id: "A", text: "交换机" },
        { id: "B", text: "路由器" },
        { id: "C", text: "集线器" },
        { id: "D", text: "防火墙" }
      ],
      answer: ["B"],
      explanation: "集线器工作在物理层，二层交换机在不划 VLAN 时默认泛洪广播帧，二者都不能隔离广播域；而**路由器**工作在网络层，默认不转发二层广播帧和受限广播包，天然隔离广播域，能够有效屏蔽和阻断过量的广播流量扩散。"
    },
    {
      id: 50,
      origNo: "选择题 50",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "下列关于路由的描述中，哪一项较为接近静态路由的定义 （ ）",
      options: [
        { id: "A", text: "明确了目的地网络地址，但不能指定下一跳地址时采用的路由" },
        { id: "B", text: "由网络管理员手工设定的，明确指出了目的地网络和下一跳地址的路由" },
        { id: "C", text: "数据转发的路径没有明确指定，采用特定的算法来计算出一条最优的转发路径" },
        { id: "D", text: "其它说法都不正确" }
      ],
      answer: ["B"],
      explanation: "静态路由是指由网络管理员根据网络拓扑手工设定并写入配置的固定路由条目，明确指出了目的网络地址、子网掩码以及下一跳 IP 地址（或本地出接口），不会随拓扑变化自动重算。"
    },
    {
      id: 51,
      origNo: "选择题 51",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "下列关于路由的描述中，哪一项较为接近动态路由的定义 （ ）",
      options: [
        { id: "A", text: "明确了目的地网络地址，但不能指定下一跳地址时采用的路由" },
        { id: "B", text: "由网络管理员手工设定的，明确指出了目的地网络和下一跳地址的路由" },
        { id: "C", text: "数据转发的路径没有明确指定，采用特定的算法来计算出一条最优的转发路径" },
        { id: "D", text: "其他说法都不正确" }
      ],
      answer: ["C"],
      explanation: "动态路由无需管理员手工逐条指定转发路径，而是由路由器运行动态路由协议（如 RIP 的贝尔曼-福特算法、OSPF 的 SPF 算法），在邻居间自动交互路由或链路状态信息，并采用特定路由算法动态计算出最优转发路径。"
    },
    {
      id: 52,
      origNo: "选择题 52",
      type: "single",
      score: 0.6,
      category: "传输层与应用层协议",
      stem: "下列所述的哪一个是无连接的传输层协议？ （ ）",
      options: [
        { id: "A", text: "TCP" },
        { id: "B", text: "UDP" },
        { id: "C", text: "IP" },
        { id: "D", text: "SPX" }
      ],
      answer: ["B"],
      explanation: "审题需同时盯紧“无连接”和“传输层”两个限定词：`TCP` 与 `SPX` 是面向连接的传输层协议；`IP` 虽然无连接但属于网络层协议；唯有 `UDP`（用户数据报协议）是无连接的**传输层**协议。"
    },
    {
      id: 53,
      origNo: "选择题 53",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "以太网交换机一个端口在接收到数据帧时，如果没有在MAC地址表中查找到目的MAC地址，通常如何处理？ （ ）",
      options: [
        { id: "A", text: "把以太网帧复制到所有端口" },
        { id: "B", text: "把以太网帧单点传送到特定端口" },
        { id: "C", text: "把以太网帧发送到除本端口以外的所有端口" },
        { id: "D", text: "丢弃该帧" }
      ],
      answer: ["C"],
      explanation: "当以太网交换机收到目的 MAC 地址不在 MAC 地址表中的“未知单播帧”时，会执行泛洪（Flooding）操作：将该以太网帧复制并发送到同一 VLAN 内**除接收该帧的本端口以外**的所有其他活动端口（绝不会从原入端口倒灌发回）。"
    },
    {
      id: 54,
      origNo: "选择题 54",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "以太网是（ ）标准的具体实现",
      options: [
        { id: "A", text: "IEEE802.3" },
        { id: "B", text: "IEEE802.4" },
        { id: "C", text: "IEEE802.1Q" },
        { id: "D", text: "IEEE802.z" }
      ],
      answer: ["A"],
      explanation: "IEEE 局域网标准体系中，`IEEE 802.3` 定义了有线以太网（CSMA/CD）的物理层与 MAC 子层规范；`IEEE 802.4` 为令牌总线网，`IEEE 802.1Q` 为虚拟局域网 VLAN 标记标准。"
    },
    {
      id: 55,
      origNo: "选择题 55",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "下列对访问控制列表的描述不正确的是：（ ）",
      options: [
        { id: "A", text: "访问控制列表能决定数据是否可以到达某处" },
        { id: "B", text: "访问控制列表可以用来定义某些过滤器" },
        { id: "C", text: "一旦定义了访问控制列表，则其所规范的某些数据包就会严格被允许或拒绝" },
        { id: "D", text: "访问控制列表可以应用于路由更新的过程当中" }
      ],
      answer: ["C"],
      typoNote: "原卷高频重现考点（第 55 题与第 13 题同题）。",
      explanation: "定义 ACL 规则只是在全局配置中创建了匹配条件列表；若未通过 `ip access-group` 绑定到具体接口方向（或未关联到 VTY / 路由过滤策略），ACL 不会自动对任何数据包生效。因此“一旦定义了访问控制列表，数据包就会严格被允许或拒绝”的说法错误。"
    },
    {
      id: 56,
      origNo: "选择题 56",
      type: "single",
      score: 0.6,
      category: "设备基础与 IOS 配置",
      stem: "路由器特权执行模式的提示符是（ ）",
      options: [
        { id: "A", text: "Router>" },
        { id: "B", text: "Router (config)#" },
        { id: "C", text: "Router#" },
        { id: "D", text: "Router (config-if)#" }
      ],
      answer: ["C"],
      explanation: "思科 IOS 四种常见命令模式提示符：`Router>` 为用户执行模式；`Router#` 为特权执行模式（由用户模式输入 `enable` 进入）；`Router(config)#` 为全局配置模式；`Router(config-if)#` 为接口配置模式。"
    },
    {
      id: 57,
      origNo: "选择题 57",
      type: "single",
      score: 0.6,
      category: "设备基础与 IOS 配置",
      stem: "配置路由器 Console 口加密时，需进入的配置模式是（ ）",
      options: [
        { id: "A", text: "全局配置模式" },
        { id: "B", text: "线路配置模式" },
        { id: "C", text: "接口配置模式" },
        { id: "D", text: "特权执行模式" }
      ],
      answer: ["B"],
      explanation: "配置路由器本地控制台口（Console 口）登录密码时，需在全局配置模式下执行 `line console 0` 进入**线路配置模式**（提示符 `Router(config-line)#`），再依次输入 `password <口令>` 和 `login`。"
    },
    {
      id: 58,
      origNo: "选择题 58",
      type: "single",
      score: 0.6,
      category: "设备基础与 IOS 配置",
      stem: "保存路由器当前运行配置到启动配置的命令是（ ）",
      options: [
        { id: "A", text: "copy startup-config running-config" },
        { id: "B", text: "write memory" },
        { id: "C", text: "erase startup-config" },
        { id: "D", text: "reload" }
      ],
      answer: ["B"],
      explanation: "将 RAM 中的当前运行配置（`running-config`）保存到 NVRAM 启动配置（`startup-config`）的标准命令是 `write memory`（简写 `wr`）或 `copy running-config startup-config`；注意 `copy startup-config running-config` 方向完全相反，`erase startup-config` 是清空配置，`reload` 是重启设备。"
    },
    {
      id: 59,
      origNo: "选择题 59",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "静态路由配置命令中，用于指定下一跳 IP 地址的参数是（ ）",
      options: [
        { id: "A", text: "interface-type" },
        { id: "B", text: "ip-address" },
        { id: "C", text: "subnet-mask" },
        { id: "D", text: "distance" }
      ],
      answer: ["B"],
      explanation: "思科 IOS 静态路由标准语法为 `ip route <目的网络> <子网掩码> {<ip-address> | <exit-interface>} [distance]`。其中 `subnet-mask` 指定目的子网掩码，`ip-address` 用于指定下一跳路由器的接口 IP 地址，`interface-type` 指定本地出接口，`distance` 指定管理距离。"
    },
    {
      id: 60,
      origNo: "选择题 60",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "默认路由的目的网络和子网掩码是（ ）",
      options: [
        { id: "A", text: "0.0.0.0 0.0.0.0" },
        { id: "B", text: "255.255.255.255 0.0.0.0" },
        { id: "C", text: "192.168.0.0 255.255.255.0" },
        { id: "D", text: "172.16.0.0 255.240.0.0" }
      ],
      answer: ["A"],
      explanation: "IPv4 默认路由（缺省路由）使用全零的目的网络 `0.0.0.0` 和全零的子网掩码 `0.0.0.0`（即 `0.0.0.0/0`），可匹配任意目的 IP 地址，配置命令为 `ip route 0.0.0.0 0.0.0.0 <下一跳或出接口>`。"
    },
    {
      id: 61,
      origNo: "选择题 61",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "浮动静态路由的核心特点是（ ）",
      options: [
        { id: "A", text: "管理距离小于主路由" },
        { id: "B", text: "仅在主路径故障时生效" },
        { id: "C", text: "自动汇总多条路由" },
        { id: "D", text: "适用于直连网络" }
      ],
      answer: ["B"],
      explanation: "浮动静态路由通过配置一个**大于**主用路由（如 OSPF 110 或主静态路由 1）的管理距离（AD）来实现链路备份：正常情况下它不会出现在活动路由表中，**仅在主路径发生故障失效时**才自动浮出装入路由表接管转发。"
    },
    {
      id: 62,
      origNo: "选择题 62",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "RIPv2 与 RIPv1 相比，增强特性不包括（ ）",
      options: [
        { id: "A", text: "支持 VLSM" },
        { id: "B", text: "使用广播发送更新" },
        { id: "C", text: "支持身份验证" },
        { id: "D", text: "无类路由协议" }
      ],
      answer: ["B"],
      explanation: "RIPv1 是有类路由协议，不支持 VLSM 和认证，且使用 `255.255.255.255` 广播发送路由更新；RIPv2 升级为无类路由协议，支持 VLSM（变长子网掩码）、路由认证和手工汇总，并改用组播地址 `224.0.0.9` 发送更新，因此“使用广播发送更新”不属于 RIPv2 的增强特性。"
    },
    {
      id: 63,
      origNo: "选择题 63",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "RIP 协议的最大跳数限制是（ ）",
      options: [
        { id: "A", text: "15 跳" },
        { id: "B", text: "16 跳" },
        { id: "C", text: "120 跳" },
        { id: "D", text: "无限跳" }
      ],
      answer: ["A"],
      explanation: "RIP 以跳数（Hop Count）作为度量值，规定到达目的网络的最大有效可用跳数限制为 `15 跳`；一旦跳数达到 `16 跳` 即被标记为目标不可达，用以防止路由环路无限计数。"
    },
    {
      id: 64,
      origNo: "选择题 64",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "配置 RIPv2 时，禁用自动汇总的命令是（ ）",
      options: [
        { id: "A", text: "no auto-summary" },
        { id: "B", text: "disable auto-summary" },
        { id: "C", text: "no summary" },
        { id: "D", text: "auto-summary disable" }
      ],
      answer: ["A"],
      explanation: "RIPv2 在默认情况下仍会在主类网络边界自动汇总路由；为了完整支持不连续子网和 VLSM，需在 `router rip` 进程模式下执行 `no auto-summary` 命令关闭自动汇总。"
    },
    {
      id: 65,
      origNo: "选择题 65",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "EIGRP 使用的组播地址是（ ）",
      options: [
        { id: "A", text: "224.0.0.9" },
        { id: "B", text: "224.0.0.10" },
        { id: "C", text: "255.255.255.255" },
        { id: "D", text: "172.16.0.1" }
      ],
      answer: ["B"],
      explanation: "常见动态路由协议专用组播地址对比：EIGRP 使用 `224.0.0.10` 发送 Hello 与更新报文；RIPv2 使用 `224.0.0.9`；OSPF 使用 `224.0.0.5` 和 `224.0.0.6`。"
    },
    {
      id: 66,
      origNo: "选择题 66",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "EIGRP 内部路由的默认管理距离是（ ）",
      options: [
        { id: "A", text: "90" },
        { id: "B", text: "110" },
        { id: "C", text: "120" },
        { id: "D", text: "170" }
      ],
      answer: ["A"],
      explanation: "思科 IOS 默认管理距离（AD）速记：直连 `0`、静态 `1`、EIGRP 汇总 `5`、**EIGRP 内部路由 `90`**、OSPF `110`、RIP `120`、EIGRP 外部重分布路由 `170`。"
    },
    {
      id: 67,
      origNo: "选择题 67",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "查看 EIGRP 邻居表的命令是（ ）",
      options: [
        { id: "A", text: "show ip route" },
        { id: "B", text: "show ip eigrp neighbors" },
        { id: "C", text: "show ip eigrp topology" },
        { id: "D", text: "show ip protocols" }
      ],
      answer: ["B"],
      explanation: "EIGRP 维护三张核心表：查看邻居表使用 `show ip eigrp neighbors`；查看拓扑表使用 `show ip eigrp topology`；查看最终全局路由表使用 `show ip route`（`show ip protocols` 用于查看运行的路由协议参数）。"
    },
    {
      id: 68,
      origNo: "选择题 68",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "OSPF 默认的管理距离是（ ）",
      options: [
        { id: "A", text: "90" },
        { id: "B", text: "110" },
        { id: "C", text: "120" },
        { id: "D", text: "170" }
      ],
      answer: ["B"],
      explanation: "在思科 IOS 设备中，OSPF 协议的默认管理距离（Administrative Distance）为 `110`（注：90 为内部 EIGRP，120 为 RIP，170 为外部 EIGRP）。"
    },
    {
      id: 69,
      origNo: "选择题 69",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "OSPF 中用于唯一标识路由器的是（ ）",
      options: [
        { id: "A", text: "IP 地址" },
        { id: "B", text: "Router ID" },
        { id: "C", text: "接口编号" },
        { id: "D", text: "自治系统号" }
      ],
      answer: ["B"],
      explanation: "在 OSPF 路由域中，每台路由器都使用一个 32 位点分十进制格式的 `Router ID` 来唯一标识自身身份。确定优先级顺序为：手工配置 `router-id` > 最大的活动 Loopback 环回接口 IP > 最大的活动物理接口 IP。"
    },
    {
      id: 70,
      origNo: "选择题 70",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "广播多路访问网络中，OSPF 会选举 DR 和 BDR，选举依据不包括（ ）",
      options: [
        { id: "A", text: "接口优先级" },
        { id: "B", text: "Router ID" },
        { id: "C", text: "接口带宽" },
        { id: "D", text: "接口 IP 地址" }
      ],
      answer: ["C"],
      explanation: "在广播多路访问（BMA）网络中，OSPF 选举指定路由器（DR）和备份指定路由器（BDR）时：先比较各接口的 OSPF 优先级（越大越优，优先级为 0 不参与选举）；优先级相同时比较 `Router ID`（越大越优，未手工指定时由环回或物理接口 IP 决定）。**接口带宽**仅用于计算 OSPF 链路开销 Cost，不作为 DR/BDR 选举依据。"
    },
    {
      id: 71,
      origNo: "选择题 71",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "将静态路由重分布到 OSPF 时，需添加的关键参数是（ ）",
      options: [
        { id: "A", text: "metric" },
        { id: "B", text: "subnets" },
        { id: "C", text: "match" },
        { id: "D", text: "route-map" }
      ],
      answer: ["B"],
      explanation: "在思科 OSPF 进程下执行 `redistribute static` 重分布静态路由时，若不加 `subnets` 关键字，IOS 默认仅重分布主类（A/B/C 自然掩码）网络路由；必须加上 `subnets` 参数（`redistribute static subnets`），才能将划分子网后的无类静态路由一并引入 OSPF。"
    },
    {
      id: 72,
      origNo: "选择题 72",
      type: "single",
      score: 0.6,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "RIP 协议的默认种子度量值是（ ）",
      options: [
        { id: "A", text: "0" },
        { id: "B", text: "20" },
        { id: "C", text: "∞" },
        { id: "D", text: "64" }
      ],
      answer: ["C"],
      explanation: "在路由重分布（Redistribution）中，不同协议的默认种子度量值（Default Seed Metric）规定：重分布进 **RIP** 和 EIGRP 的外部路由默认种子度量值均为无穷大 `∞`（不可达），因此向 RIP 重分布路由时必须通过 `metric` 或 `default-metric` 手工指定 1~15 之间的跳数，否则路由无法通告（注：重分布进 OSPF 默认种子度量值为 `20`，IS-IS 为 `0`）。"
    },
    {
      id: 73,
      origNo: "选择题 73",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "只能属于一个 VLAN 且发送无标记帧的交换机端口模式是（ ）",
      options: [
        { id: "A", text: "trunk" },
        { id: "B", text: "access" },
        { id: "C", text: "dynamic auto" },
        { id: "D", text: "dynamic desirable" }
      ],
      answer: ["B"],
      explanation: "交换机 `access`（接入）端口通常用于连接 PC、服务器等终端主机，只能隶属于唯一一个 VLAN，且该端口收发的数据帧均为不带 802.1Q 标签的标准无标记以太网帧。"
    },
    {
      id: 74,
      origNo: "选择题 74",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "创建 VLAN 并命名的正确命令序列是（ ）",
      options: [
        { id: "A", text: "Switch (config)#name vlan 10 office" },
        { id: "B", text: "Switch (config)#vlan 10; Switch (config-vlan)#name office" },
        { id: "C", text: "Switch#vlan 10; Switch (vlan)#name office" },
        { id: "D", text: "Switch (config-if)#vlan 10 name office" }
      ],
      answer: ["B"],
      explanation: "在思科交换机上创建并命名 VLAN 的标准流程为：先在全局配置模式 `Switch(config)#` 下输入 `vlan 10` 创建 VLAN 并进入 VLAN 配置子模式 `Switch(config-vlan)#`，再输入 `name office` 为该 VLAN 命名。"
    },
    {
      id: 75,
      origNo: "选择题 75",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "VLAN 中继链路中，用于传输无标记帧的 VLAN 是（ ）",
      options: [
        { id: "A", text: "管理 VLAN" },
        { id: "B", text: "本征 VLAN" },
        { id: "C", text: "数据 VLAN" },
        { id: "D", text: "默认 VLAN" }
      ],
      answer: ["B"],
      explanation: "在 IEEE 802.1Q Trunk（中继）链路上，除一个特殊 VLAN 外其余所有 VLAN 的数据帧都会打上 4 字节 VLAN 标签；这个在 Trunk 链路上直接以**无标记帧（Untagged）**传输的特殊 VLAN 称为**本征 VLAN**（Native VLAN，默认为 VLAN 1，两端交换机必须保持一致）。"
    },
    {
      id: 76,
      origNo: "选择题 76",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "配置交换机端口为 trunk 模式的命令是（ ）",
      options: [
        { id: "A", text: "switchport mode access" },
        { id: "B", text: "switchport trunk encapsulation dot1q" },
        { id: "C", text: "switchport mode trunk" },
        { id: "D", text: "switchport trunk allowed vlan all" }
      ],
      answer: ["C"],
      explanation: "在交换机接口配置模式下，将端口强制设置为中继（Trunk）模式的命令是 `switchport mode trunk`（注：`switchport mode access` 设为接入模式，`switchport trunk encapsulation dot1q` 用于老款多层交换机指定 802.1Q 封装协议，`switchport trunk allowed vlan all` 用于设置允许通过的 VLAN 列表）。"
    },
    {
      id: 77,
      origNo: "选择题 77",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "单臂路由实现 VLAN 间通信时，路由器需配置（ ）",
      options: [
        { id: "A", text: "多个物理接口" },
        { id: "B", text: "子接口" },
        { id: "C", text: "trunk 接口" },
        { id: "D", text: "聚合接口" }
      ],
      answer: ["B"],
      typoNote: "原卷高频重现考点（第 77 题与第 81 题同题）。",
      explanation: "在“单臂路由（Router-on-a-Stick）”方案中，路由器仅用一条物理链路连接交换机的 Trunk 端口，通过在路由器该物理接口下划分多个逻辑**子接口**（如 `interface GigabitEthernet0/0.10`），在子接口上封装 `dot1Q <VLAN-ID>` 并配置各 VLAN 网关 IP 来实现 VLAN 间路由通信。"
    },
    {
      id: 78,
      origNo: "选择题 78",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "传统 VLAN 间路由的要求是（ ）",
      options: [
        { id: "A", text: "路由器单个物理接口" },
        { id: "B", text: "交换机端口配置为 trunk 模式" },
        { id: "C", text: "路由器和交换机均有多个物理接口" },
        { id: "D", text: "子接口封装 dot1q 协议" }
      ],
      answer: ["C"],
      typoNote: "原卷高频重现考点（第 78 题与第 83 题同题）。",
      explanation: "传统（早期多物理接口）VLAN 间路由不使用 Trunk 和子接口，而是为每一个 VLAN 单独分配路由器的一个物理接口与交换机对应 VLAN 的一个 Access 物理接口相连，因此要求**路由器和交换机均消耗多个物理接口**，扩展性较差。"
    },
    {
      id: 79,
      origNo: "选择题 79",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "以下哪种技术既能隔离广播域又能实现 VLAN 间通信？（ ）",
      options: [
        { id: "A", text: "静态路由" },
        { id: "B", text: "VLAN 中继" },
        { id: "C", text: "单臂路由" },
        { id: "D", text: "RIP 协议" }
      ],
      answer: ["C"],
      explanation: "VLAN 中继（Trunk）仅能让相同 VLAN 跨交换机通信，不能实现不同 VLAN 间互访；静态路由与 RIP 属于纯三层路由机制，本身不负责二层交换端口广播域划分；**单臂路由**结合了交换机 VLAN 隔离广播域与路由器子接口 `dot1Q` 三层路由转发，既保留了各 VLAN 独立的广播域隔离，又实现了不同 VLAN 间的受控通信。"
    },
    {
      id: 80,
      origNo: "选择题 80",
      type: "single",
      score: 0.6,
      category: "路由基础与路由表",
      stem: "查看路由器路由表的通用命令是（ ）",
      options: [
        { id: "A", text: "show ip route" },
        { id: "B", text: "show running-config" },
        { id: "C", text: "show ip protocols" },
        { id: "D", text: "show interfaces brief" }
      ],
      answer: ["A"],
      explanation: "在思科 IOS 路由器或三层交换机上，查看 IPv4 路由表全部条目的通用命令是 `show ip route`（`show running-config` 查看当前运行配置，`show ip protocols` 查看动态路由协议配置与计时器，`show ip interface brief` 查看接口 IP 与状态摘要）。"
    },
    {
      id: 81,
      origNo: "选择题 81",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "单臂路由实现 VLAN 间通信时，路由器需配置（ ）",
      options: [
        { id: "A", text: "多个物理接口" },
        { id: "B", text: "子接口" },
        { id: "C", text: "聚合接口" },
        { id: "D", text: "trunk 接口" }
      ],
      answer: ["B"],
      typoNote: "原卷高频重现考点（第 81 题与第 77 题同题）。",
      explanation: "单臂路由利用路由器一个物理接口派生出多个逻辑**子接口**（每个子接口绑定一个 `encapsulation dot1Q <VLAN号>` 并充当对应 VLAN 的默认网关），从而在单条物理链路上完成多 VLAN 间的三层包转发。"
    },
    {
      id: 82,
      origNo: "选择题 82",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "单臂路由中，交换机连接路由器的端口需配置为（ ）模式",
      options: [
        { id: "A", text: "access" },
        { id: "B", text: "trunk" },
        { id: "C", text: "dynamic auto" },
        { id: "D", text: "dynamic desirable" }
      ],
      answer: ["B"],
      explanation: "单臂路由中，交换机与路由器相连的那条链路需要同时承载多个不同 VLAN 的带标签数据帧（802.1Q Tagged Frames），因此交换机侧连接路由器的端口必须配置为 `trunk`（中继）模式。"
    },
    {
      id: 83,
      origNo: "选择题 83",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "传统 VLAN 间路由的要求是（ ）",
      options: [
        { id: "A", text: "路由器单个物理接口" },
        { id: "B", text: "交换机端口配置为 trunk 模式" },
        { id: "C", text: "路由器和交换机均有多个物理接口" },
        { id: "D", text: "子接口封装 dot1Q 协议" }
      ],
      answer: ["C"],
      typoNote: "原卷高频重现考点（第 83 题与第 78 题同题）。",
      explanation: "传统多物理链路 VLAN 间路由方案中，有 N 个需要互通的 VLAN，路由器就必须提供 N 个独立的物理接口，分别连到交换机划分到各 VLAN 的 N 个 Access 物理端口上，即要求**路由器和交换机均有多个物理接口**。"
    },
    {
      id: 84,
      origNo: "选择题 84",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "三层交换机实现 VLAN 间路由依赖的虚拟接口是（ ）",
      options: [
        { id: "A", text: "子接口" },
        { id: "B", text: "SVI" },
        { id: "C", text: "物理接口" },
        { id: "D", text: "聚合接口" }
      ],
      answer: ["B"],
      explanation: "三层交换机在内部集成了硬件路由引擎，通过为每个 VLAN 创建对应的 `SVI`（Switch Virtual Interface，交换虚拟接口，命令如 `interface vlan 10`）并配置 IP 地址作为该 VLAN 主机的默认网关，即可实现高速硬件级 VLAN 间路由。"
    },
    {
      id: 85,
      origNo: "选择题 85",
      type: "single",
      score: 0.6,
      category: "以太网交换与 VLAN",
      stem: "启用三层交换机路由功能的命令是（ ）",
      options: [
        { id: "A", text: "ip routing" },
        { id: "B", text: "router rip" },
        { id: "C", text: "ip nat inside" },
        { id: "D", text: "switchport mode trunk" }
      ],
      answer: ["A"],
      explanation: "思科三层交换机默认可能仅开启二层交换功能；在使用 SVI 或三层路由接口实现跨网段/跨 VLAN 转发前，必须在全局配置模式下执行 `ip routing` 命令显式开启三层 IP 路由功能。"
    },
    {
      id: 86,
      origNo: "选择题 86",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "标准 ACL 的过滤依据是（ ）",
      options: [
        { id: "A", text: "源 IP 地址" },
        { id: "B", text: "目的 IP 地址" },
        { id: "C", text: "端口号" },
        { id: "D", text: "协议类型" }
      ],
      answer: ["A"],
      explanation: "标准访问控制列表（Standard ACL，思科编号 `1~99` 及 `1300~1999`）只检查 IP 数据包头部的**源 IP 地址**，不检查目的 IP 地址、传输层协议类型或端口号。"
    },
    {
      id: 87,
      origNo: "选择题 87",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "标准 ACL 的放置位置应尽可能靠近（ ）",
      options: [
        { id: "A", text: "源端" },
        { id: "B", text: "目的端" },
        { id: "C", text: "核心交换机" },
        { id: "D", text: "出口路由器" }
      ],
      answer: ["B"],
      explanation: "由于标准 ACL 只能依据“源 IP 地址”过滤流量，若放置在靠近源端的位置，会把该源主机发往所有其他合法网段的流量也一并误杀拦截；因此标准 ACL 的放置原则是**尽可能靠近目的端**（而扩展 ACL 因能精确指定源、目的及端口，应尽可能靠近源端以尽早丢弃非法流量节约带宽）。"
    },
    {
      id: 88,
      origNo: "选择题 88",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "配置标准命名 ACL 的命令是（ ）",
      options: [
        { id: "A", text: "access-list 1 permit 192.168.0.0 0.0.0.255" },
        { id: "B", text: "ip access-list standard name" },
        { id: "C", text: "ip access-group 1 in" },
        { id: "D", text: "access-list 100 deny tcp any any eq 80" }
      ],
      answer: ["B"],
      explanation: "创建标准命名 ACL 的全局配置命令为 `ip access-list standard <名称>`（如 `ip access-list standard name`），回车后进入标准命名 ACL 子配置模式支持按序号增删规则；`access-list 1 ...` 与 `access-list 100 ...` 为编号型 ACL，`ip access-group 1 in` 为接口绑定命令。"
    },
    {
      id: 89,
      origNo: "选择题 89",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "扩展 ACL 的编号范围不包括（ ）",
      options: [
        { id: "A", text: "100-199" },
        { id: "B", text: "2000-2699" },
        { id: "C", text: "1-99" },
        { id: "D", text: "以上均不包括" }
      ],
      answer: ["C"],
      explanation: "思科 IOS IPv4 ACL 编号区间划分：标准 ACL 编号为 `1-99` 和扩展范围 `1300-1999`；扩展 ACL 编号为 `100-199` 和扩展范围 `2000-2699`。因此 `1-99` 属于标准 ACL 编号，不属于扩展 ACL 的编号范围。"
    },
    {
      id: 90,
      origNo: "选择题 90",
      type: "single",
      score: 0.6,
      category: "传输层与应用层协议",
      stem: "Telnet 服务对应的 TCP 端口号是（ ）",
      options: [
        { id: "A", text: "21" },
        { id: "B", text: "23" },
        { id: "C", text: "80" },
        { id: "D", text: "443" }
      ],
      answer: ["B"],
      explanation: "常见应用层协议知名 TCP 端口号：`21` 为 FTP 文件传输控制端口，**`23` 为 Telnet 远程登录端口**（SSH 为 `22`），`80` 为 HTTP 万维网端口，`443` 为 HTTPS 加密网页端口。"
    },
    {
      id: 91,
      origNo: "选择题 91",
      type: "single",
      score: 0.6,
      category: "访问控制列表 (ACL)",
      stem: "扩展 ACL 应放置在（ ）",
      options: [
        { id: "A", text: "靠近源端" },
        { id: "B", text: "靠近目的端" },
        { id: "C", text: "任意位置" },
        { id: "D", text: "核心路由器" }
      ],
      answer: ["A"],
      explanation: "扩展 ACL 能够同时精确匹配源 IP、目的 IP、协议（TCP/UDP/ICMP）及端口号，不会误伤发往其他合法目标的流量。将其放置在**尽可能靠近源端**的路由器接口上，可以在非法数据包刚进入网络时就地丢弃，避免无效占用骨干链路带宽。"
    },
    {
      id: 92,
      origNo: "选择题 92",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "静态 NAT 的特点是（ ）",
      options: [
        { id: "A", text: "多对一转换" },
        { id: "B", text: "一对多转换" },
        { id: "C", text: "一对一转换" },
        { id: "D", text: "动态分配地址" }
      ],
      answer: ["C"],
      explanation: "静态 NAT 将内部私有本地 IP 地址与外部公有全局 IP 地址进行手工固定的**一对一转换**映射，常用于将内网 Web、FTP 等服务器发布到公网上供外部用户稳定访问。"
    },
    {
      id: 93,
      origNo: "选择题 93",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "配置端口转发的命令中，需指定的参数不包括（ ）",
      options: [
        { id: "A", text: "协议类型（TCP/UDP）" },
        { id: "B", text: "本地 IP 和端口" },
        { id: "C", text: "全局 IP 和端口" },
        { id: "D", text: "ACL 编号" }
      ],
      answer: ["D"],
      explanation: "思科路由器配置端口转发（静态 PAT）的命令语法为：`ip nat inside source static {tcp | udp} <内部本地IP> <本地端口> <内部全局IP> <全局端口>`，需要指定协议类型（TCP/UDP）、本地 IP 和端口、全局 IP 和端口，属于静态显式绑定，无需指定 **ACL 编号**。"
    },
    {
      id: 94,
      origNo: "选择题 94",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "动态 NAT 中定义公有地址池的命令是（ ）",
      options: [
        { id: "A", text: "ip nat pool name start-ip end-ip netmask" },
        { id: "B", text: "ip nat inside source static" },
        { id: "C", text: "access-list permit source" },
        { id: "D", text: "ip nat inside source list pool" }
      ],
      answer: ["A"],
      explanation: "配置动态 NAT 时分两步：先用 `ip nat pool <名称> <起始公网IP> <结束公网IP> netmask <子网掩码>` 定义公有 IP 地址池，再用 ACL 匹配允许转换的内网网段并通过 `ip nat inside source list <ACL号> pool <池名>` 关联绑定。"
    },
    {
      id: 95,
      origNo: "选择题 95",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "动态 NAT 的地址转换方式是（ ）",
      options: [
        { id: "A", text: "私有地址随机映射到公有地址池" },
        { id: "B", text: "私有地址固定映射到公有地址" },
        { id: "C", text: "多个私有地址映射到一个公有地址" },
        { id: "D", text: "无需地址池直接转换" }
      ],
      answer: ["A"],
      explanation: "纯粹的动态 NAT（未加 `overload` 端口复用）在内部主机发起外网访问时，从预先定义的公有 IP 地址池中按需动态抽取一个空闲公有地址分配给该私有地址建立临时一对一映射（即**私有地址动态/随机映射到公有地址池**）；固定映射属静态 NAT，多对一端口复用属 PAT（NAT 过载）。"
    },
    {
      id: 96,
      origNo: "选择题 96",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "基于端口 NAT（NAT 过载）的核心优势是（ ）",
      options: [
        { id: "A", text: "支持外网访问内网服务器" },
        { id: "B", text: "节约公有 IP 地址" },
        { id: "C", text: "配置简单" },
        { id: "D", text: "转发速度快" }
      ],
      answer: ["B"],
      explanation: "基于端口的 NAT（PAT / NAPT / NAT 过载）通过附加不同的传输层源端口号来区分会话，允许成百上千台内网私有 IP 主机同时复用**同一个（或极少数）公有 IP 地址**访问互联网，其最核心的优势就是极大程度地**节约公有 IP 地址**，缓解 IPv4 地址枯竭。"
    },
    {
      id: 97,
      origNo: "选择题 97",
      type: "single",
      score: 0.6,
      category: "网络地址转换 (NAT)",
      stem: "配置基于端口 NAT 时，需添加的关键参数是（ ）",
      options: [
        { id: "A", text: "pool" },
        { id: "B", text: "static" },
        { id: "C", text: "overload" },
        { id: "D", text: "netmask" }
      ],
      answer: ["C"],
      explanation: "在思科 IOS 中配置 PAT（NAT 过载）时，需在映射命令末尾添加关键参数 `overload`（例如 `ip nat inside source list 1 interface GigabitEthernet0/1 overload` 或 `... pool <池名> overload`），以启用端口号复用；若漏写 `overload` 则退化为不复用端口的普通动态 NAT。"
    },
    {
      id: 98,
      origNo: "选择题 98",
      type: "single",
      score: 0.6,
      category: "生成树协议 (STP)",
      stem: "STP 中用于防止二层环路的端口状态是（ ）",
      options: [
        { id: "A", text: "转发状态" },
        { id: "B", text: "阻塞状态" },
        { id: "C", text: "学习状态" },
        { id: "D", text: "侦听状态" }
      ],
      answer: ["B"],
      explanation: "在 STP 端口状态中，**阻塞状态（Blocking）**的端口只接收 BPDU 报文以监听拓扑变化，既不学习 MAC 地址，也不接收或转发任何用户数据帧，从而在逻辑上切断物理环路、彻底防止二层广播风暴。"
    },
    {
      id: 99,
      origNo: "选择题 99",
      type: "single",
      score: 0.6,
      category: "生成树协议 (STP)",
      stem: "配置边缘端口的命令是（ ）",
      options: [
        { id: "A", text: "spanning-tree portfast" },
        { id: "B", text: "spanning-tree vlan root primary" },
        { id: "C", text: "spanning-tree bpduguard enable" },
        { id: "D", text: "spanning-tree cost" }
      ],
      answer: ["A"],
      explanation: "连接终端主机（PC/服务器）的交换机接入端口不会产生二层交换环路，可在接口模式下配置 `spanning-tree portfast` 将其设为边缘端口（PortFast），使端口跳过共 30 秒的侦听和学习延迟、直接进入转发状态（常配合 `spanning-tree bpduguard enable` 启用 BPDU 防护）。"
    },
    {
      id: 100,
      origNo: "选择题 100",
      type: "single",
      score: 0.6,
      category: "链路聚合与端口安全",
      stem: "思科设备中，链路聚合控制协议是（ ）",
      options: [
        { id: "A", text: "PAgP" },
        { id: "B", text: "LACP" },
        { id: "C", text: "STP" },
        { id: "D", text: "VTP" }
      ],
      answer: ["B"],
      typoNote: "专业术语辨析：“LACP”直译全称即“链路聚合控制协议”（IEEE 标准，思科设备支持）；“PAgP”全称为“端口聚合协议”（思科私有）。",
      explanation: "`LACP`（Link Aggregation Control Protocol）的中文标准全称正是**链路聚合控制协议**（IEEE 802.3ad / 802.1AX 国际标准，思科与华为等主流设备均支持）；`PAgP`（Port Aggregation Protocol，端口聚合协议）是思科私有的 EtherChannel 协商协议；`STP` 为生成树协议，`VTP` 为 VLAN 中继协议。"
    },
    {
      id: 101,
      origNo: "选择题 101",
      type: "single",
      score: 0.6,
      category: "链路聚合与端口安全",
      stem: "EtherChannel 最多可聚合的物理端口数量是（ ）",
      options: [
        { id: "A", text: "4 个" },
        { id: "B", text: "6 个" },
        { id: "C", text: "8 个" },
        { id: "D", text: "10 个" }
      ],
      answer: ["C"],
      explanation: "在思科以太网通道（EtherChannel）技术中，一个聚合通道组最多可将 **`8 个`** 速率、双工模式及 VLAN 配置一致的兼容物理以太网端口捆绑为一条高带宽逻辑链路（LACP 另支持最多 8 个热备端口，处于活动转发的物理端口上限均为 8 个）。"
    },
    {
      id: 102,
      origNo: "选择题 102",
      type: "single",
      score: 0.6,
      category: "链路聚合与端口安全",
      stem: "设备断开后仍保留的安全 MAC 地址类型是（ ）",
      options: [
        { id: "A", text: "静态安全 MAC 地址" },
        { id: "B", text: "动态安全 MAC 地址" },
        { id: "C", text: "粘滞安全 MAC 地址" },
        { id: "D", text: "以上均是" }
      ],
      answer: ["C"],
      explanation: "在交换机端口安全自动学习的 MAC 地址中，默认的“动态安全 MAC 地址”仅驻留在地址表中，一旦终端断开链路老化或交换机重启便会丢失；而开启**粘滞安全 MAC 地址（Sticky MAC）**后，交换机动态学到的设备 MAC 会被自动固化转换并写入 `running-config` 运行配置中，设备断开连接后依然保留在端口绑定列表中（手工绑定的静态安全 MAC 同样写入配置保留，故排除包含动态安全 MAC 的“以上均是”）。"
    },
    {
      id: 103,
      origNo: "选择题 103",
      type: "single",
      score: 0.6,
      category: "链路聚合与端口安全",
      stem: "端口安全违规模式中，会使端口进入 error-disabled 状态的是（ ）",
      options: [
        { id: "A", text: "Protect" },
        { id: "B", text: "Restrict" },
        { id: "C", text: "Shutdown" },
        { id: "D", text: "以上均是" }
      ],
      answer: ["C"],
      explanation: "端口安全三种违规处理模式（Violation Mode）对比：`Protect` 仅静默丢弃非法帧、不发告警；`Restrict` 丢弃非法帧并发送 SNMP/Syslog 告警、累加违规计数，端口保持开启；默认模式 **`Shutdown`** 一旦检测到违规，立即将端口置为 `error-disabled`（错误禁用）关闭状态并熄灭链路灯，需管理员 `shutdown` / `no shutdown` 恢复。"
    },
    {
      id: 104,
      origNo: "选择题 104",
      type: "single",
      score: 0.6,
      category: "链路聚合与端口安全",
      stem: "配置粘滞安全 MAC 地址的命令是（ ）",
      options: [
        { id: "A", text: "switchport port-security mac-address sticky" },
        { id: "B", text: "switchport port-security mac-address" },
        { id: "C", text: "switchport port-security maximum" },
        { id: "D", text: "switchport port-security violation" }
      ],
      answer: ["A"],
      explanation: "启用端口安全（`switchport port-security`）后，开启动态粘滞学习并固化安全 MAC 地址的接口配置命令为 `switchport port-security mac-address sticky`（`maximum` 用于设置最大允许 MAC 数，`violation` 用于设置违规惩罚动作）。"
    },
    {
      id: 105,
      origNo: "选择题 105",
      type: "single",
      score: 0.6,
      category: "链路聚合与端口安全",
      stem: "以下技术中，既能提高链路带宽又能提供冗余的是（ ）",
      options: [
        { id: "A", text: "STP" },
        { id: "B", text: "链路聚合" },
        { id: "C", text: "VLAN" },
        { id: "D", text: "ACL" }
      ],
      answer: ["B"],
      explanation: "`链路聚合`（EtherChannel / Eth-Trunk）将多条物理链路捆绑为一条逻辑通道：一方面多条链路同时转发流量实现负载均衡，成倍**提高链路带宽**；另一方面当其中某条物理链路断开时，流量毫秒级自动切换到组内其余活动物理链路上，提供高可用**链路冗余**（STP 虽有冗余但会阻塞备用链路无法叠加带宽）。"
    },
    {
      id: 106,
      origNo: "简答题 1",
      type: "short",
      score: 2.0,
      category: "生成树协议 (STP)",
      stem: "请简要说明交换网络中为什么会形成环路，以及产生广播风暴的原理？",
      standardAnswer: "1. 形成环路的原因：\n单链路的交换网络容易出现单点故障（一条链路断开即导致网络中断）。为了消除单点故障、提高网络可靠性，工程上通常在交换机之间部署冗余备份链路（从一点到达另一点存在多条物理路径），由此在物理拓扑上形成了二层环路。\n2. 产生广播风暴的原理：\n交换机对广播帧（及未知单播帧）的处理机制是：除接收该帧的源接口外，向同一广播域内的其他所有活动接口进行复制和泛洪扩散，且二层以太网帧头没有 TTL 生存时间字段。当交换网络存在未阻塞的环路时，只要网络中出现一个广播帧，各台交换机就会在环路中无休止地相互复制、循环扩散，短时间内使全网充斥海量广播帧，耗尽链路带宽与交换机 CPU 资源，最终导致网络性能严重下降甚至瘫痪中断。",
      partialSample: "为了防止单点故障，交换机之间会连接冗余链路，从而形成物理环路。交换机收到广播帧后会向除接收端口外的其他所有端口泛洪转发，在环路中广播帧会不断循环复制，导致广播风暴。",
      keypoints: [
        {
          label: "① 环路成因：为消除单点故障、提高可靠性而引入冗余备份链路",
          weight: 0.28,
          patterns: [/单点故障|冗余(链路|备份|路径)|多条(链路|路径)|备份链路/i]
        },
        {
          label: "② 交换机广播处理机制：除接收接口外向其他所有接口复制、泛洪扩散",
          weight: 0.28,
          patterns: [/除接收.*(接口|端口)外|其他所有(接口|端口).*(复制|扩散|泛洪|转发)|复制.*扩散/i]
        },
        {
          label: "③ 环路循环增生：广播帧在环路中不停循环复制扩散（无二层 TTL 终止）",
          weight: 0.22,
          patterns: [/不停地?(复制|扩散)|无休止|不断循环|循环(复制|扩散|转发)/i]
        },
        {
          label: "④ 风暴后果：耗尽网络带宽与设备 CPU 资源，导致全网性能下降或中断",
          weight: 0.22,
          patterns: [/带宽|CPU|性能下降|网络中断|瘫痪/i]
        }
      ],
      techTokens: ["单点故障", "冗余", "广播帧", "复制", "泛洪", "带宽", "CPU", "网络中断"],
      explanation: "按“因果四步链”记忆：① 防单点故障引冗余链路成环 → ② 交换机对广播帧除入端口外全端口复制扩散 → ③ 环路中广播帧无限循环增生 → ④ 耗尽带宽与 CPU 致网瘫痪。"
    },
    {
      id: 107,
      origNo: "简答题 2",
      type: "short",
      score: 2.0,
      category: "路由基础与路由表",
      stem: "二层交换机与路由器有什么区别？为什么二层交换机一般用于局域网内主机的互联，不能实现不同 IP 网络的主机互相访问？",
      standardAnswer: "1. 二层交换机与路由器的五大核心区别：\n① OSI 工作层次与寻址依据：二层交换机属于数据链路层设备，识别数据帧的 MAC 地址并查 MAC 地址表转发；路由器属于网络层设备，识别 IP 数据包的网络层 IP 地址并查路由表转发。\n② 数据处理与广播隔离：交换机转发二层数据帧，不隔离广播域，对未知单播帧泛洪扩散；路由器转发三层 IP 包，天然隔离广播域（默认不转发广播包），对路由表未知且无默认路由的数据包直接丢弃。\n③ 转发性能：交换机基于硬件 ASIC 芯片进行二层线速转发，转发性能强；传统路由器主要基于软件/网络处理器进行三层路由查表与重新封装，转发开销相对较大。\n④ 接口类型：交换机通常提供高密度的以太网接口，类型单一；路由器提供以太网口、串行口、光纤口等多种局域网与广域网异构接口，接口数量相对较少。\n⑤ 应用环境与跨网段原因：二层交换机不识别三层 IP 网络号、不维护路由表，也无法跨广播域进行三层路由寻址与帧头重封装，因此仅用于同一局域网（同网段）内大量终端接入互联；不同 IP 网络的主机处于不同广播域，必须依靠路由器查路由表完成网络间互联访问。",
      partialSample: "二层交换机工作在数据链路层，根据 MAC 地址表转发数据帧，不能隔离广播域；路由器工作在网络层，根据 IP 地址和路由表转发数据包，可以隔离广播。因为二层交换机不识别 IP 地址也没有路由表，所以只能用于局域网内互联，不能跨网段通信。",
      keypoints: [
        {
          label: "① OSI 层次与寻址：交换机在数据链路层查 MAC 地址，路由器在网络层查 IP 地址与路由表",
          weight: 0.25,
          patterns: [/数据链路层.*MAC|MAC.*网络层.*IP/i]
        },
        {
          label: "② 广播与未知帧处理：交换机不隔离广播/未知帧扩散，路由器隔离广播/未知包丢弃",
          weight: 0.25,
          patterns: [/不隔离广播|隔离广播|不转发广播|未知.*(扩散|泛洪).*丢弃/i]
        },
        {
          label: "③ 性能与接口差异：交换机硬件转发强、以太网口密度大；路由器支持广域网异构接口",
          weight: 0.25,
          patterns: [/硬件|转发性能|广域网接口|接口密度|异构接口/i]
        },
        {
          label: "④ 应用定位与跨网原因：交换机无三层路由表仅限局域网接入，跨 IP 网段须经路由器路由互联",
          weight: 0.25,
          patterns: [/局域网内|网络间(的)?互联|不识别.*IP|路由表.*跨|不同\s*IP\s*网络/i]
        }
      ],
      techTokens: ["数据链路层", "MAC 地址", "网络层", "IP 地址", "隔离广播域", "广域网", "路由表", "局域网"],
      explanation: "紧扣原卷五大维度作答：① 层次（二层 MAC vs 三层 IP）；② 广播（泛洪不隔广播 vs 丢弃未知并隔广播）；③ 性能（硬件线速 vs 三层查表）；④ 接口（高密以太网口 vs 多种广域网口）；⑤ 定位（局域网接入 vs 跨 IP 网段路由互联）。"
    },
    {
      id: 108,
      origNo: "简答题 3",
      type: "short",
      score: 2.0,
      category: "网络地址转换 (NAT)",
      stem: "请简要说明 NAT 可以解决的问题以及 NAT 受到的限制。",
      standardAnswer: "1. NAT（网络地址转换）可以解决的问题：\n① 有效缓解并解决 IPv4 公网地址空间不足（枯竭）的问题；\n② 实现内部私有 IP 地址网络与外部互联网（公网）的互联通信；\n③ 实现非注册 IP 地址网络与公网的互联；\n④ 在网络拓扑改造或运营商迁移中，隐藏内部拓扑结构，避免更改内网主机 IP 地址带来的配置风险。\n2. NAT 受到的限制（缺点）：\n① 转发时需实时修改 IP/传输层报头并重算校验和，会增加设备延迟、影响网络转发性能；\n② 不能处理 IP 报头被加密的报文（如部分 IPsec AH/ESP 模式流量）；\n③ 破坏了 IP 端到端透明性，无法直接实现端到端的路径跟踪（如 `traceroute`）；\n④ 某些在应用层载荷中内嵌了 IP 地址及端口信息的应用协议（如传统 FTP 主动模式、早期多媒体协议）可能无法直接正常工作（需 ALG 辅助）。",
      partialSample: "NAT 可以解决 IPv4 公网地址不足的问题，让内网私有 IP 地址能够访问公网，还能隐藏内网地址。但 NAT 会影响转发性能，破坏端到端连接，导致无法完整进行端到端路径跟踪。",
      keypoints: [
        {
          label: "① 解决问题（地址与互联）：缓解 IPv4 地址空间不足，实现私有/非注册 IP 网络与公网互联",
          weight: 0.3,
          patterns: [/地址(空间)?(不足|枯竭|短缺)|私有\s*IP.*公网|公网互联/i]
        },
        {
          label: "② 解决问题（改造与安全）：网络改造中避免更改内网地址的风险（隐藏内部网络）",
          weight: 0.2,
          patterns: [/网络改造|避免更改.*地址|隐藏内(部|网)/i]
        },
        {
          label: "③ 限制（性能与端到端）：影响网络转发性能，无法实现端到端路径跟踪（traceroute）",
          weight: 0.25,
          patterns: [/影响.*性能|转发性能|端到端|路径跟踪|traceroute/i]
        },
        {
          label: "④ 限制（加密与内嵌 IP 应用）：不能处理 IP 报头加密报文，部分内嵌 IP 地址的应用受限",
          weight: 0.25,
          patterns: [/报头(被)?加密|加密的报文|内嵌\s*IP|某些应用/i]
        }
      ],
      techTokens: ["地址空间不足", "私有 IP", "公网", "隐藏内部拓扑", "转发性能", "报头被加密", "traceroute", "端到端"],
      explanation: "对称记忆“四利四弊”：四利（省公网地址、私网连公网、非注册网连公网、网络改造免改地址）；四弊（损性能、不兼容报头加密、断 traceroute 端到端跟踪、内嵌 IP 应用受阻）。"
    },
    {
      id: 109,
      origNo: "简答题 4",
      type: "short",
      score: 2.0,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "请问距离矢量路由协议（如 RIP）和链路状态路由协议（如 OSPF）有什么区别？",
      standardAnswer: "1. 距离矢量路由协议（以 RIP 为代表）：\n① 发送对象：仅向直接相连的**相邻路由器（邻居）**发送路由信息；\n② 更新时机：**定时周期性**（如每 30 秒）广播或组播发送路由更新信息，收敛较慢；\n③ 更新内容：每次将**本机完整的全部路由表信息**作为更新报文发送，占用带宽较大，且仅了解“方向（下一跳）与距离（跳数）”，不知全网拓扑。\n2. 链路状态路由协议（以 OSPF 为代表）：\n① 发送对象：向本区域内**全网所有路由器**泛洪扩散链路状态信息（LSA）；\n② 更新时机：采用事件驱动的**触发更新**，当网络拓扑结构发生变化时**立即**发送更新信息（平时仅极低频刷新），收敛速度快；\n③ 更新内容：**只发送发生变化的增量链路状态信息**（需更新的信息），各路由器据此同步 LSDB 并独立运行 SPF 算法计算无环最短路径树。",
      partialSample: "距离矢量协议（RIP）是定期向相邻的邻居路由器发送路由信息，收敛慢；而链路状态协议（OSPF）是向全网扩散链路状态信息，并且在网络拓扑变化时立即发送更新。",
      keypoints: [
        {
          label: "① 通告范围对比：距离矢量仅向邻居发送 vs 链路状态向全网（区域内）扩散链路状态",
          weight: 0.34,
          patterns: [/(邻居|相邻)[\s\S]*(全网|扩散)/i]
        },
        {
          label: "② 更新时机对比：距离矢量定时周期更新 vs 链路状态在拓扑变化时立即触发更新",
          weight: 0.33,
          patterns: [/(定时|周期|定期)[\s\S]*(变化[\s\S]{0,15}立即|触发更新)/i]
        },
        {
          label: "③ 更新内容对比：距离矢量发送本机全部路由表 vs 链路状态只发送需更新的增量信息（LSA）",
          weight: 0.33,
          patterns: [/全部路由[\s\S]*(只发送|增量|需更新)/i]
        }
      ],
      techTokens: ["相邻路由器", "周期性", "全部路由表", "全网", "链路状态", "立即", "增量", "LSA"],
      explanation: "原卷最经典的“三组三句话”满分对照：① 发给谁（发给邻居 vs 全网扩散）；② 何时发（定时周期发 vs 拓扑变化立即发）；③ 发什么（整张全部路由表 vs 只发需更新的增量链路状态）。"
    },
    {
      id: 110,
      origNo: "简答题 5",
      type: "short",
      score: 2.0,
      category: "传输层与应用层协议",
      stem: "请问端口号的作用是什么？当一台客户端主机访问互联网某服务器的 WEB 服务时，传输层封装的源端口、目的端口分别是什么？",
      standardAnswer: "1. 传输层端口号的作用：\n用于区分和标识同一台主机上层（应用层）运行的不同应用服务进程，确保传输层收到数据段后能准确交付给对应的应用程序。\n2. 客户端向 WEB 服务器发送请求数据时：\n传输层（TCP）封装的**源端口**为客户端操作系统动态分配的大于 `1024` 的随机临时端口（如 `1150` 或 `49152` 等），**目的端口**为服务器端 WEB（HTTP）服务的知名端口号 `80`（若为 HTTPS 则为 `443`）。\n3. 服务器端向客户端返回响应数据时：\n源端口与目的端口对调，**源端口**为服务器 WEB 服务端口 `80`，**目的端口**为刚才客户端使用的随机端口（如 `1150`）。",
      partialSample: "传输层端口号的作用是用来区分主机上不同的应用层服务进程。客户端访问 WEB 服务器发数据时，目的端口是 80，源端口是大于 1024 的随机端口。",
      keypoints: [
        {
          label: "① 端口号作用：区分和标识上层应用层的不同应用服务进程",
          weight: 0.34,
          patterns: [/区分.*(应用|服务|进程)|标识.*(应用|进程)/i]
        },
        {
          label: "② 客户端发往服务器：源端口为大于 1024 的随机端口，目的端口为 WEB 服务端口 80",
          weight: 0.36,
          patterns: [/(1024|随机端口).*80|源端口.*随机.*目的端口.*80/i]
        },
        {
          label: "③ 服务器回发客户端：源端口为 80，目的端口为客户端原随机端口（如 1150）",
          weight: 0.3,
          patterns: [/服务器.*客户端.*源端口.*80|对调|源端口为\s*80.*目的端口/i]
        }
      ],
      techTokens: ["应用服务进程", "源端口", "目的端口", "1024", "随机", "80", "1150"],
      explanation: "必拿满分的隐藏细节：不仅要答出“区分应用层不同服务进程”和去程“源 >1024 随机端口、目的 80”，还要按原卷参考答案补上回程“服务器向客户端发数据时源端口为 80、目的端口为客户端随机端口（如 1150）”！"
    },
    {
      id: 111,
      origNo: "简答题 6",
      type: "short",
      score: 2.0,
      category: "以太网交换与 VLAN",
      stem: "简述二层以太网交换机的基本功能。",
      standardAnswer: "二层以太网交换机主要具备三大核心基本功能（及防环功能）：\n1. 地址学习功能（Learning）：交换机通过读取每个端口收到数据帧的**源 MAC 地址**，自动学习并记录“源 MAC 地址与入端口号”的映射关系，动态构建和刷新本地 MAC 地址表。\n2. 数据帧转发功能（Forwarding）：交换机提取收到数据帧的**目的 MAC 地址**查询 MAC 地址表；若命中表项，则将帧精准单播转发到对应目标端口；若目的 MAC 地址未知（或为广播帧），则向同 VLAN 内除接收端口外的所有其他端口泛洪（广播）转发。\n3. 帧过滤功能（Filtering）：当交换机查表发现目的 MAC 地址与源 MAC 地址归属于同一个端口时，会直接丢弃过滤该数据帧，不再向其他端口无谓转发，从而有效隔离冲突域、提高局域网传输效率（此外还支持运行 STP 消除二层环路）。",
      partialSample: "交换机主要有学习功能和转发功能：它会通过分析收到数据帧的源 MAC 地址来构建 MAC 地址表；转发时根据目的 MAC 地址查表发送到对应的端口，如果找不到就广播泛洪。",
      keypoints: [
        {
          label: "① 地址学习功能：解析收到数据帧的源 MAC 地址，动态构建与维护 MAC 地址表",
          weight: 0.34,
          patterns: [/学习.*源\s*MAC|源\s*MAC.*MAC\s*地址表/i]
        },
        {
          label: "② 转发与泛洪功能：按目的 MAC 查表精准转发，未知目的 MAC 则向其他端口泛洪广播",
          weight: 0.33,
          patterns: [/转发.*目的\s*MAC.*(未知|泛洪|广播)/i]
        },
        {
          label: "③ 过滤功能：同端口流量过滤不转发到其他端口，从而隔离冲突域、提升网络效率",
          weight: 0.33,
          patterns: [/过滤.*冲突域|同一(个)?端口.*过滤|过滤掉不需要/i]
        }
      ],
      techTokens: ["源 MAC 地址", "MAC 地址表", "目的 MAC 地址", "泛洪", "过滤功能", "隔离冲突域"],
      explanation: "三大关键词口诀：“学源 MAC 建表、查目的 MAC 转发（未知泛洪）、同口流量过滤隔冲突域”。"
    },
    {
      id: 112,
      origNo: "简答题 7",
      type: "short",
      score: 2.0,
      category: "路由基础与路由表",
      stem: "简述路由器的基本功能。",
      standardAnswer: "路由器的基本功能主要包括以下五个方面：\n1. 路由选择（路径决策）：通过运行动态路由协议（如 OSPF、RIP）或静态路由配置构建并维护路由表，依据数据包的目的 IP 地址查表计算出到达目标网络的最佳转发路径。\n2. 数据包转发：接收并解封装二层帧，按照路由表匹配结果将数据包重新封装后从对应出接口准确转发至下一跳或目的网络。\n3. 异构网络互联：提供以太网、光纤、串行广域网等多种接口，连接局域网（LAN）与广域网（WAN）等不同类型的异构网络，实现跨网段互联互通。\n4. 子网划分与隔离广播域：天然阻断二层广播扩散，支持将大型网络划分为多个独立子网（广播域），合理规划 IP 地址空间并提升网络性能。\n5. 安全过滤与防火墙/NAT 功能：支持配置访问控制列表（ACL）、NAT 地址转换等安全策略，过滤非法数据包、阻止未授权访问以保护内网安全。",
      partialSample: "路由器的基本功能包括路由选择和数据转发：通过动态路由协议或静态路由建立路由表，根据目的 IP 地址选择最佳路径，并将数据包从合适的端口转发到不同的网络中，连接局域网和广域网。",
      keypoints: [
        {
          label: "① 路由选择：通过静态或动态路由协议构建路由表，按目的 IP 选择最佳路径",
          weight: 0.28,
          patterns: [/路由选择|最佳路径|最优路径|构建.*路由表/i]
        },
        {
          label: "② 数据转发：依据路由表指示将 IP 数据包从相应接口转发至下一跳/目的网络",
          weight: 0.24,
          patterns: [/数据(包)?转发|转发至目的网络|从.*(端口|接口)转发/i]
        },
        {
          label: "③ 异构网络连接与子网划分：连接局域网/广域网等多种网络，划分子网并隔离广播",
          weight: 0.24,
          patterns: [/局域网.*广域网|多种类型的网络|异构网络|子网划分/i]
        },
        {
          label: "④ 安全访问控制：提供 ACL 访问控制列表/防火墙包过滤功能，阻止非法访问",
          weight: 0.24,
          patterns: [/防火墙|访问控制列表|ACL|过滤.*数据包|阻止非法访问/i]
        }
      ],
      techTokens: ["路由选择", "路由表", "最佳转发路径", "数据包转发", "广域网", "子网划分", "访问控制列表"],
      explanation: "五点速记法：① 路由选择（建表选最佳路径）；② 数据转发（按表转包）；③ 网络连接（连 LAN/WAN 异构网）；④ 子网划分（隔广播域）；⑤ 安全防护（ACL 包过滤防火墙）。"
    },
    {
      id: 113,
      origNo: "简答题 8",
      type: "short",
      score: 2.0,
      category: "以太网交换与 VLAN",
      stem: "简述划分 VLAN（虚拟局域网）的优点。",
      standardAnswer: "划分 VLAN（虚拟局域网）主要有以下三大核心优点：\n1. 提高网络性能（控制广播风暴）：VLAN 将一个大型物理局域网逻辑分割成多个更小的独立**广播域**。广播帧被严格限制在所属的单个 VLAN 内部传播，大幅减少了全网广播流量，有效遏制广播风暴、节省带宽并提升整体网络性能。\n2. 增强网络安全性：不同 VLAN 之间的主机在二层相互隔离，不能直接通信，必须经过路由器或三层交换机并受 ACL 权限策略控制才能互访（例如将财务部 VLAN 与其他部门隔离），有效防止未授权访问并降低内网嗅探与攻击风险。\n3. 简化与便于网络管理：突破物理地理位置的限制，管理员可按部门、职能或项目组灵活逻辑划分 VLAN；终端物理位置移动时无需重新布线即可保持原网络策略，极大方便了用户分组与安全策略统一配置。",
      partialSample: "划分 VLAN 可以隔离广播域，把广播帧限制在同一个 VLAN 内，减少广播流量提高网络性能；同时不同 VLAN 之间默认不能直接通信，增强了网络安全。",
      keypoints: [
        {
          label: "① 提高网络性能：缩小并隔离广播域，限制广播流量、抑制广播风暴",
          weight: 0.34,
          patterns: [/广播域|减少.*广播流量|广播风暴|提高.*性能/i]
        },
        {
          label: "② 增强网络安全性：不同 VLAN 二层隔离不能直接通信，需经三层设备授权控制",
          weight: 0.33,
          patterns: [/安全性|不能直接通信|未经授权|隔离.*攻击/i]
        },
        {
          label: "③ 便于灵活管理：不受物理位置限制，按部门/功能逻辑分组并统一下发管理策略",
          weight: 0.33,
          patterns: [/网络管理|便于.*管理|按(照)?部门|物理(地理)?位置/i]
        }
      ],
      techTokens: ["广播域", "广播风暴", "网络性能", "安全性", "不能直接通信", "三层交换机", "网络管理"],
      explanation: "三大黄金采分点缺一不可：① 控广播提性能（缩小广播域）；② 强安全防越权（二层逻辑隔离，跨 VLAN 须经三层路由受控）；③ 易管理破物理限制（按部门职能灵活编组）。"
    },
    {
      id: 114,
      origNo: "简答题 9",
      type: "short",
      score: 2.0,
      category: "以太网交换与 VLAN",
      stem: "如何实现 VLAN 间通信？主要有哪几种方法？",
      standardAnswer: "不同 VLAN 属于不同的广播域（通常对应不同 IP 子网），必须借助三层路由设备实现 VLAN 间通信，主要有以下两类（共三种具体实现）方法：\n1. 通过路由器实现：\n   - ① 传统多物理接口路由：将每个 VLAN 分别连接到路由器的一个独立物理接口（交换机侧均为 Access 口），由路由器转发跨 VLAN 数据包；缺点是消耗大量路由器物理接口、成本高且扩展性差。\n   - ② 单臂路由（Router-on-a-Stick）：路由器仅用一个物理接口连接交换机的 `Trunk` 端口，在该物理接口下创建多个逻辑**子接口**（如 `g0/0.10`），封装 `dot1Q` 协议并配置各 VLAN 网关 IP，节省了物理接口但单条链路易成带宽瓶颈。\n2. 通过三层交换机实现（企业主流方案）：\n   - 三层交换机兼具二层线速交换与三层硬件路由功能。全局启用 `ip routing` 后，为每个 VLAN 创建对应的 **SVI（交换虚拟接口，如 `interface vlan 10`）** 并配置网关 IP 地址，由内部 ASIC 硬件完成高速 VLAN 间路由，转发效率最高、延迟最低。",
      partialSample: "实现 VLAN 间通信可以用单臂路由，用一个路由器物理口连交换机 Trunk 口并在路由器上划分子接口；也可以用三层交换机配置 SVI 交换虚拟接口来实现。",
      keypoints: [
        {
          label: "① 传统路由器多物理接口方案：每个 VLAN 独占一个路由器物理接口，成本高且耗接口",
          weight: 0.25,
          patterns: [/独立物理接口|不同物理接口|多个物理接口|(占用|消耗)[\s\S]{0,12}物理接口/i]
        },
        {
          label: "② 单臂路由方案：路由器单物理接口连交换机 Trunk 口，划分子接口并封装 dot1Q",
          weight: 0.38,
          patterns: [/单臂路由|子接口[\s\S]{0,40}Trunk|Trunk[\s\S]{0,40}子接口/i]
        },
        {
          label: "③ 三层交换机方案：启用三层路由并为各 VLAN 配置 SVI（交换虚拟接口），高速低成本",
          weight: 0.37,
          patterns: [/三层交换机[\s\S]{0,80}(SVI|交换虚拟接口)|(SVI|interface\s+vlan)[\s\S]{0,80}三层交换机/i]
        }
      ],
      techTokens: ["物理接口", "单臂路由", "Trunk", "子接口", "dot1Q", "三层交换机", "SVI", "交换虚拟接口"],
      explanation: "答全演进三方案即可稳拿满分：① 传统路由器多物理口（耗端口）；② 单臂路由（1 条 Trunk + 路由器子接口封装 `dot1Q`）；③ 三层交换机 SVI（`interface vlan` 硬件线速转发，性能最优）。"
    },
    {
      id: 115,
      origNo: "简答题 10",
      type: "short",
      score: 2.0,
      category: "生成树协议 (STP)",
      stem: "简述 STP（生成树协议）的主要作用及缺点。",
      standardAnswer: "1. STP（生成树协议，IEEE 802.1D）的主要作用：\n① 防止二层网络环路与广播风暴：在含冗余链路的交换网络拓扑中，STP 通过交互计算并在逻辑上阻塞（Blocking）冗余端口，将物理环网修剪为无环树形拓扑，避免数据帧无限循环转发。\n② 实现冗余链路自动备份：当主用活动链路发生物理故障时，STP 能自动检测拓扑变化并激活原先被阻塞的备份端口进入转发状态，恢复网络连通性、保障高可靠性。\n2. 经典 STP 的主要缺点：\n① 收敛速度慢：网络拓扑发生变化后，经典 802.1D STP 需经历最大老化时间（20s）及侦听（15s）、学习（15s）转发延迟，通常需要 **30 ~ 50 秒** 才能完成重新收敛，期间业务通信中断（后续由 RSTP 快速生成树改进）。\n② 占用一定网络与设备资源（且单生成树无法跨链路负载分担）：运行中需周期性（每 2 秒）发送和计算 `BPDU`（桥协议数据单元）报文，占用少量链路带宽与交换机 CPU 资源。",
      partialSample: "STP 的主要作用是逻辑阻塞冗余端口以消除交换网络中的二层环路、防止广播风暴，并在主链路故障时启用备份链路。缺点是传统 STP 收敛速度很慢，通常要 30 到 50 秒。",
      keypoints: [
        {
          label: "① 作用一（破环防风暴）：逻辑阻塞特定端口，防止二层网络环路与数据帧无限循环",
          weight: 0.28,
          patterns: [/防止(二层|网络)?环路|消除环路|阻塞.*端口.*循环/i]
        },
        {
          label: "② 作用二（冗余链路备份）：活动链路故障时自动激活备份链路，保障网络高可靠性",
          weight: 0.24,
          patterns: [/链路备份|备份链路|自动激活|冗余.*可靠/i]
        },
        {
          label: "③ 缺点一（收敛速度慢）：拓扑变化后重新计算收敛耗时较长（约 30~50 秒）",
          weight: 0.28,
          patterns: [/收敛(速度)?慢|30\s*[-~至到]\s*50\s*秒|较长时间.*重新计算/i]
        },
        {
          label: "④ 缺点二（资源开销）：周期性交互 BPDU（桥协议数据单元）占用一定带宽与设备资源",
          weight: 0.2,
          patterns: [/BPDU|占用(一定)?(网络|带宽|CPU|设备).*资源/i]
        }
      ],
      techTokens: ["阻塞", "网络环路", "备份", "收敛速度慢", "30 ~ 50 秒", "BPDU"],
      explanation: "两作用 + 两缺点：① 逻辑阻塞破除二层环路；② 主链路断时自动启用备份链路；③ 802.1D 收敛慢（30~50 秒）；④ 周期交互 BPDU 占用一定网络带宽与计算资源。"
    },
    {
      id: 116,
      origNo: "简答题 11",
      type: "short",
      score: 2.0,
      category: "生成树协议 (STP)",
      stem: "STP（生成树协议）有哪几种端口角色及端口状态？",
      standardAnswer: "1. STP 的核心端口角色（3 种基本角色）：\n① 根端口（Root Port，RP）：在每台非根交换机上选举出的、到达根交换机根路径开销最小的唯一端口，负责接收根桥方向最优 BPDU 并向根桥转发流量（每台非根交换机有且仅有一个根端口）。\n② 指定端口（Designated Port，DP）：在每一个物理网段上选出的、转发最优 BPDU 的端口，负责向所连网段转发数据帧（根交换机的所有活动端口均为指定端口）。\n③ 预备/阻塞端口（Alternate / Non-Designated Port）：既非根端口也非指定端口的冗余端口，正常时处于阻塞状态破环；当根端口或主链路故障时可切换为根端口提供备份。\n2. IEEE 802.1D STP 的 5 种端口状态：\n① 阻塞（Blocking）：只接收 BPDU，不学习 MAC 地址，不转发用户数据帧，防止二层环路；\n② 侦听（Listening）：接收并发送 BPDU 以参与生成树角色选举，但不学习 MAC 地址，不转发数据帧；\n③ 学习（Learning）：接收并发送 BPDU，开始学习源 MAC 地址构建地址表，但仍不转发用户数据帧；\n④ 转发（Forwarding）：正常工作状态，正常收发 BPDU、学习 MAC 地址并转发用户数据帧；\n⑤ 禁用（Disabled）：端口物理关闭或故障，不参与任何 STP 运算与数据收发。",
      partialSample: "STP 端口角色有根端口、指定端口和预备阻塞端口。端口状态包括阻塞状态、侦听状态、学习状态和转发状态，转发状态可以正常转发数据帧。",
      keypoints: [
        {
          label: "① 端口角色：答全根端口（Root）、指定端口（Designated）、预备/非指定阻塞端口（Alternate）",
          weight: 0.35,
          patterns: [/根端口[\s\S]*指定端口[\s\S]*(预备|阻塞端口|替代端口|非指定端口)/i]
        },
        {
          label: "② 过渡防环状态：阻塞（Blocking）、侦听（Listening）、学习（Learning）三阶段及行为差异",
          weight: 0.35,
          patterns: [/阻塞[\s\S]*侦听[\s\S]*学习|Blocking[\s\S]*Listening[\s\S]*Learning/i]
        },
        {
          label: "③ 稳定与关闭状态：转发（Forwarding）正常收发帧 + 禁用（Disabled）不参与运算",
          weight: 0.3,
          patterns: [/转发[\s\S]*禁用|Forwarding[\s\S]*Disabled/i]
        }
      ],
      techTokens: ["根端口", "指定端口", "预备", "阻塞", "侦听", "学习", "转发", "禁用"],
      explanation: "必背数字“3 角色 + 5 状态”：3 角色 = 根端口（RP，非根桥唯一）+ 指定端口（DP，每网段唯一）+ 预备/阻塞端口（AP）；5 状态 = 阻塞（只收 BPDU）→ 侦听（收发 BPDU 选角色）→ 学习（学 MAC 不转帧）→ 转发（正常转帧）+ 禁用（Disabled，别漏写第 5 个禁用态！）。"
    },
    {
      id: 117,
      origNo: "简答题 12",
      type: "short",
      score: 2.0,
      category: "路由基础与路由表",
      stem: "简述路由器的工作原理。",
      standardAnswer: "路由器实现跨网段数据包寻址与转发的核心工作原理如下：\n1. 接收与解封装提取目的 IP：路由器从入接口收到数据帧后，先校验并剥离数据链路层帧头与帧尾，读取网络层 IP 报文头部中的**目的 IP 地址**。\n2. 查路由表进行最长前缀匹配（路由选择）：路由器将目的 IP 地址与本地路由表中的各条目的网络地址及子网掩码进行匹配（遵循最长前缀匹配原则）：\n   - 若命中直连路由，则通过 ARP 解析目标主机 MAC 直接交付；\n   - 若命中静态或动态非直连路由（或 `0.0.0.0/0` 缺省路由），则确定对应的**下一跳 IP 地址**与**本地出接口**；\n   - 若无任何路由匹配（且无缺省路由），则丢弃该数据包并向源端返回 ICMP 目的不可达报文。\n3. TTL 递减与二层重新封装转发：转发前将 IP 报头 `TTL` 减 1（若变为 0 则丢弃并发 ICMP 超时）并重算首部校验和；随后按照出接口所连异构网络（如以太网、PPP 广域网链路等）的数据链路层协议重新封装新的源/目的二层帧头，从相应出接口发送出去。",
      partialSample: "路由器收到数据包后，首先剥去二层帧头并查看数据包中的目的 IP 地址，然后在自己的路由表中查找匹配的目的网络、下一跳地址和出接口，找到匹配项后将数据包重新封装并从对应端口转发出去。",
      keypoints: [
        {
          label: "① 解封装与提取目的 IP：剥离二层帧头，查看数据包中的网络层目的 IP 地址",
          weight: 0.25,
          patterns: [/目的\s*IP\s*地址/i]
        },
        {
          label: "② 路由表查找与选路：在路由表中按最长前缀匹配查找目的网络、下一跳地址与出接口",
          weight: 0.35,
          patterns: [/路由表[\s\S]*(下一跳|端口|出接口)/i]
        },
        {
          label: "③ 异构链路重封装转发（及未命中丢弃/TTL 递减）：按出接口协议转换二层封装格式并转发",
          weight: 0.25,
          patterns: [/重新封装|不同类型(的)?网络|数据格式.*转换|异构网络/i]
        },
        {
          label: "④ 异常边界处理：路由表无匹配时丢弃并返回 ICMP 不可达，或转发前 TTL 减 1",
          weight: 0.15,
          patterns: [/TTL|丢弃|不可达|最长前缀/i]
        }
      ],
      techTokens: ["目的 IP 地址", "路由表", "最长前缀匹配", "下一跳", "出接口", "TTL", "重新封装"],
      explanation: "拆帧看目的 IP → 查路由表定下一跳与出接口（无匹配则丢弃回 ICMP） → TTL 减 1 并按出接口异构链路协议重封二层帧头发出。"
    },
    {
      id: 118,
      origNo: "简答题 13",
      type: "short",
      score: 2.0,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "简述 RIP 协议的工作原理。",
      standardAnswer: "RIP（Routing Information Protocol，路由信息协议）是典型的内部网关**距离矢量（Distance-Vector）**动态路由协议，其工作原理如下：\n1. 度量标准与初始建表：每台路由器维护一张路由表，以**跳数（Hop Count，即途经路由器的数量）**作为唯一度量值（直连网段为 0 跳，每经过一台路由器加 1），并记录到达目的网络的跳数与下一跳地址。\n2. 周期性整表通告：路由器默认每隔 **30 秒**周期性地向所有相邻路由器发送（RIPv1 用广播，RIPv2 用组播 `224.0.0.9`）自己完整的路由表信息。\n3. 距离矢量学习与更新（Bellman-Ford 算法）：相邻路由器收到更新报文后，将跳数加 1 并与本地路由表对比——若发现新目的网络、或新路径跳数更少、或来自原下一跳的跳数变化，则更新本地路由表。\n4. 拓扑收敛与跳数限制：当链路故障或拓扑变化时，通过老化计时器（180s）、水平分割、触发更新等机制使全网重新收敛；RIP 规定**最大有效跳数为 15 跳**（`16 跳`表示目标网络不可达），收敛较慢，仅适用于中小型网络。",
      partialSample: "RIP 是基于距离矢量的路由协议，使用跳数作为度量值。每台路由器每隔 30 秒周期性地向相邻路由器发送自己的路由表，邻居收到后如果发现跳数更少的新路径就更新路由表。",
      keypoints: [
        {
          label: "① 协议属性与度量值：基于距离矢量算法，以跳数（经过路由器的数量）作为度量值",
          weight: 0.25,
          patterns: [/距离(矢量|向量)[\s\S]*跳数|跳数[\s\S]*距离(矢量|向量)/i]
        },
        {
          label: "② 周期性邻居通告：每隔 30 秒周期性地向相邻路由器广播/组播整张路由表",
          weight: 0.25,
          patterns: [/30\s*秒|周期性.*相邻路由器/i]
        },
        {
          label: "③ 选优更新机制：对比跳数，采用跳数更少（路径更优）的路由更新本地路由表",
          weight: 0.25,
          patterns: [/跳数更少|路径更优.*更新|对比.*更新.*路由表/i]
        },
        {
          label: "④ 局限与防环上限：收敛速度较慢，最大有效跳数限制为 15 跳（16 跳不可达）",
          weight: 0.25,
          patterns: [/15(\s*跳)?|16\s*跳|收敛(速度)?较?慢/i]
        }
      ],
      techTokens: ["距离矢量", "跳数", "30 秒", "相邻路由器", "路由表", "15 跳", "收敛"],
      explanation: "四个数字与关键词锁定满分：**距离矢量** + **跳数度量** + **30 秒周期向邻居发整表（跳数少则更新）** + **最大 15 跳限制（16 跳不可达，收敛慢）**。"
    },
    {
      id: 119,
      origNo: "简答题 14",
      type: "short",
      score: 2.0,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "简述 OSPF 协议的工作原理。",
      standardAnswer: "OSPF（Open Shortest Path First，开放式最短路径优先）是典型的**链路状态（Link-State）**内部网关路由协议，其工作原理分四步：\n1. 发现并建立邻居关系：每台开启 OSPF 的路由器通过接口周期性发送 `Hello` 报文（组播 `224.0.0.5`），发现直连邻居并协商参数建立邻居/邻接关系。\n2. 生成并泛洪 LSA（链路状态通告）：每台路由器生成描述自身接口状态、链路开销（Cost，与带宽成反比）及相连网段的 `LSA`（链路状态通告），并将 LSA 在所属区域（Area）内泛洪扩散。\n3. 同步 LSDB 并运行 SPF 算法生成路由表：同一区域内的所有路由器收集 LSA 构建出完全一致的**链路状态数据库（LSDB，全网拓扑图）**，随后每台路由器以自己为根独立运行 **Dijkstra（迪杰斯特拉 SPF）最短路径优先算法**，计算出无环最短路径树，并将最优路径装入路由表。\n4. 触发增量维护与多区域扩展：运行稳定后仅在网络拓扑变化时立即触发增量 LSA 更新并快速重算 SPF，具有收敛速度快、无自环、支持多区域分层划分、适用于大中型网络的特点。",
      partialSample: "OSPF 是链路状态路由协议。路由器首先发送 Hello 包发现并建立邻居关系，然后向区域内泛洪 LSA 链路状态通告，同步建立 LSDB 链路状态数据库，最后计算出路由表。",
      keypoints: [
        {
          label: "① 建立邻居：是链路状态路由协议，通过发送 Hello 报文发现并建立邻居关系",
          weight: 0.25,
          patterns: [/Hello.*邻居|发现邻居/i]
        },
        {
          label: "② 泛洪 LSA 与同步 LSDB：生成链路状态通告（LSA）在区域内泛洪，构建一致的链路状态数据库（LSDB）",
          weight: 0.3,
          patterns: [/(LSA|链路状态通告)[\s\S]*(LSDB|链路状态数据库)/i]
        },
        {
          label: "③ SPF 算法计算路由：运行 Dijkstra（迪杰斯特拉/SPF）算法计算最短路径树并生成路由表",
          weight: 0.25,
          patterns: [/迪杰斯特拉|Dijkstra|SPF|最短路径树/i]
        },
        {
          label: "④ 触发更新与技术优势：拓扑变化触发 LSA 快速收敛，支持划分区域（Area），适用于大型网络",
          weight: 0.2,
          patterns: [/多区域|划分区域|Area|大型网络|触发[\s\S]{0,15}更新/i]
        }
      ],
      techTokens: ["链路状态", "Hello", "邻居", "LSA", "LSDB", "Dijkstra", "最短路径树", "多区域"],
      explanation: "OSPF 工作四部曲口诀：`Hello` 建邻居 → 泛洪 `LSA` → 同步 `LSDB` → 跑 `Dijkstra (SPF)` 算最短路径树入路由表（外加“触发收敛快 + 多区域适大型网”）。"
    },
    {
      id: 120,
      origNo: "简答题 15",
      type: "short",
      score: 2.0,
      category: "访问控制列表 (ACL)",
      stem: "基本（标准）ACL 与高级（扩展）ACL 的区别是什么？",
      standardAnswer: "基本（标准）ACL 与高级（扩展）ACL 在匹配维度、编号范围及应用场景上的核心区别如下：\n1. 规则匹配的参数内容不同：\n   - 基本（标准）ACL：**仅根据数据包的源 IP 地址**进行匹配过滤（只判断“谁在发起访问”），颗粒度较粗。\n   - 高级（扩展）ACL：可同时基于**源 IP 地址、目的 IP 地址、协议类型（TCP/UDP/ICMP 等）以及源/目的端口号**（如 HTTP `eq 80`、Telnet `eq 23`）进行多维精确过滤（同时控制“谁、访问谁、通过什么协议和端口怎么访问”）。\n2. 编号范围不同：\n   - 华为设备：基本 ACL 编号范围为 `2000 ~ 2999`，高级 ACL 编号范围为 `3000 ~ 3999`；\n   - 思科设备：标准 ACL 编号范围为 `1 ~ 99`（及 `1300 ~ 1999`），扩展 ACL 编号范围为 `100 ~ 199`（及 `2000 ~ 2699`）。\n3. 应用场景与部署位置不同：\n   - 基本（标准）ACL 配置简单，适用于整网段粗粒度访问限制（如限制管理网段或路由过滤），为防误杀其他目标流量，部署时应**尽量靠近目的端**；\n   - 高级（扩展）ACL 适用于复杂精细的企业服务器与业务端口安全访问控制，部署时应**尽量靠近源端**以尽早拦截非法流量。",
      partialSample: "基本 ACL 只根据数据包的源 IP 地址来进行过滤匹配；而高级 ACL 可以同时根据源 IP 地址、目的 IP 地址、协议类型（如 TCP、UDP）以及端口号进行精细的访问控制。",
      keypoints: [
        {
          label: "① 基本/标准 ACL 匹配依据：仅检查数据包的源 IP 地址",
          weight: 0.25,
          patterns: [/(基本|标准)[\s\S]{0,15}ACL[\s\S]{0,25}(只|仅)[\s\S]{0,20}源\s*IP/i]
        },
        {
          label: "② 高级/扩展 ACL 匹配依据：同时检查源 IP、目的 IP、协议类型（TCP/UDP/ICMP）和端口号",
          weight: 0.3,
          patterns: [/目的\s*IP[\s\S]{0,40}(协议|TCP|UDP)[\s\S]{0,40}端口/i]
        },
        {
          label: "③ 编号范围对比：答出华为（2000-2999 vs 3000-3999）或思科（1-99 vs 100-199）编号区间",
          weight: 0.25,
          patterns: [/2000\s*[-~]\s*2999[\s\S]*3000\s*[-~]\s*3999|1\s*[-~]\s*99[\s\S]*100\s*[-~]\s*199/i]
        },
        {
          label: "④ 应用场景与放置位置：简单网段限制（靠近目的端）vs 精细服务器业务控制（靠近源端）",
          weight: 0.2,
          patterns: [/应用场景|服务器[\s\S]{0,15}访问控制|靠近目的端[\s\S]*靠近源端/i]
        }
      ],
      techTokens: ["源 IP 地址", "目的 IP 地址", "协议类型", "端口号", "2000 ~ 2999", "3000 ~ 3999", "1 ~ 99", "100 ~ 199"],
      explanation: "三维度对比拿满分：① 查什么（只查源 IP vs 查源/目的 IP + 协议 + 端口号五元组）；② 编号是多少（华为 `2000~2999` vs `3000~3999`，思科 `1~99` vs `100~199` 双写最稳！）；③ 用在哪（粗粒度网段控制靠目的端 vs 精细服务端口控制靠源端）。"
    },
    {
      id: 121,
      origNo: "简答题 16",
      type: "short",
      score: 2.0,
      category: "网络地址转换 (NAT)",
      stem: "简述静态 NAT 和动态 NAT 的工作原理及各自的应用环境。",
      standardAnswer: "1. 静态 NAT：\n   - 工作原理：由管理员手工将内部网络中的**私有 IP 地址**与外部网络中的**公有 IP 地址**建立**一对一的永久固定映射**（例如内网 `192.168.1.10` 始终固定映射为公网 `202.10.10.10`），不会随会话结束而释放，无法节省公网 IP 数量。\n   - 应用环境：适用于需要让外部公网用户能够通过固定公有 IP 地址**主动、持续、稳定地访问内部特定服务器**的场景（如企业对外的 Web 服务器、邮件服务器或 FTP 服务器）。\n2. 动态 NAT：\n   - 工作原理：预先在路由器上定义一个由多个公有 IP 组成的**公有 IP 地址池**；当内部主机发起访问外部网络的请求时，路由器从地址池中动态选取一个当前空闲的公有 IP 建立临时映射，会话超时结束后回收归还地址池（配合端口复用的 PAT/NAPT 更可让多台内网主机共享同一公有 IP）。\n   - 应用环境：适用于企业内网**有大量普通终端主机需要临时、按需主动访问外部互联网**，而公有 IP 地址资源有限、需要动态共享复用的办公上网场景。",
      partialSample: "静态 NAT 是将内网私有 IP 地址和外网公有 IP 地址进行一对一的固定映射，适合企业内部需要对外提供服务的 Web 服务器或邮件服务器。动态 NAT 则是从公网地址池里动态分配 IP。",
      keypoints: [
        {
          label: "① 静态 NAT 原理：内部私有 IP 与外部公有 IP 建立手工一对一固定映射",
          weight: 0.25,
          patterns: [/静态\s*NAT[\s\S]{0,80}一对一[\s\S]{0,20}固定映射|一对一的(永久)?固定映射/i]
        },
        {
          label: "② 静态 NAT 应用环境：外网持续稳定访问内网特定服务器（如 Web 服务器、邮件服务器）",
          weight: 0.25,
          patterns: [/服务器|Web|邮件[\s\S]{0,20}固定(的)?公有/i]
        },
        {
          label: "③ 动态 NAT 原理：定义公有 IP 地址池，内网主机访问外网时动态分配空闲公有 IP 映射",
          weight: 0.25,
          patterns: [/地址池[\s\S]{0,60}动态(地)?(分配|选取|选择)/i]
        },
        {
          label: "④ 动态 NAT 应用环境：大量内部主机临时访问外网，按需共享有限的公有 IP 地址资源",
          weight: 0.25,
          patterns: [/大量(内部|普通)?(终端)?主机|临时[\s\S]{0,20}访问外(部|网)|共享[\s\S]{0,20}公有\s*IP/i]
        }
      ],
      techTokens: ["静态 NAT", "一对一", "固定映射", "Web 服务器", "动态 NAT", "公有 IP 地址池", "共享"],
      explanation: "“原理 + 场景”两两成对作答：静态 NAT = 一对一永久固定绑定 → 用于内网 Web/邮件服务器对外发布；动态 NAT = 公网地址池按需动态抽取回收 → 用于大量内网办公主机临时共享公网 IP 上网。"
    },
    {
      id: 122,
      origNo: "计算专题 三",
      type: "short",
      score: 2.5,
      category: "IP 地址与子网划分",
      stem: "已知某主机的 IP 地址和子网掩码，请完整说明如何计算出所在子网的网络地址、广播地址、可用主机 IP 地址范围及可用主机数量的方法，并举一实例进行演示计算。",
      standardAnswer: "一、标准四步二进制与块大小计算法：\n1. 计算网络地址（按位逻辑“与 AND”）：\n   将 IP 地址与子网掩码均转换为 32 位二进制（掩码连续为 `1` 的部分对应网络位，连续为 `0` 的部分对应主机位，记主机位数为 `h`），对二者执行逐位**逻辑“与（AND）”运算**（全 1 得 1，有 0 得 0，等价于将 IP 地址的主机位全部清 `0`），转回十进制即得**网络地址**。\n2. 计算广播地址（主机位全置 `1`）：\n   保持上述网络地址的前 `32 - h` 位网络位不变，将最后 `h` 位**主机位全部置为 `1`**（或用“下一子网网络地址 - 1”），转回十进制即得该子网的直接**广播地址**。\n3. 计算可用主机 IP 地址范围：\n   扣除全 `0` 网络地址和全 `1` 广播地址，最小可用 IP = **网络地址 + 1**，最大可用 IP = **广播地址 - 1**，区间即为可用主机范围。\n4. 计算子网可用主机数：\n   公式为 **`2^h - 2`**（其中 `h` 为掩码二进制中 `0` 的个数即主机位数，减 `2` 是减去网络地址和广播地址）。\n\n二、速算实例（以 `192.168.100.138/26`，子网掩码 `255.255.255.192` 为例）：\n- 前 3 字节掩码均为 `255`（保持 `192.168.100` 不变），第 4 字节掩码 `192 = 11000000`，即网络位 26 位，主机位数 `h = 6`（子网块大小 `256 - 192 = 64`）；\n- 第 4 字节 `138 = 10001010` 与 `11000000` 按位“与”得 `10000000 = 128` → **网络地址**：`192.168.100.128`；\n- 将后 6 位主机位全置 `1` 得 `10111111 = 191`（或 `128 + 64 - 1 = 191`） → **广播地址**：`192.168.100.191`；\n- **可用主机 IP 范围**：`192.168.100.129 ~ 192.168.100.190`；\n- **可用主机数量**：`2^6 - 2 = 64 - 2 = 62` 台。",
      partialSample: "先把 IP 地址和子网掩码转换成二进制，两者做按位逻辑与（AND）运算，把主机位全置 0 得到网络地址；再保持网络位不变，把主机位全部置 1 得到广播地址。网络地址加 1 到广播地址减 1 就是可用 IP 范围。",
      keypoints: [
        {
          label: "① 网络地址算法：IP 与子网掩码转二进制按位逻辑“与（AND）”（主机位全置 0）",
          weight: 0.25,
          patterns: [/逻辑[“\"']?与|AND|按位[\s\S]{0,10}与|主机位全(部)?(清|置为?)\s*`?0`?/i]
        },
        {
          label: "② 广播地址算法：保持网络位不变，将主机位全部置为 1（或下一子网减 1）",
          weight: 0.25,
          patterns: [/主机位全(部)?(置为?|设为?)\s*`?1`?|全\s*`?1`?[\s\S]{0,20}广播地址/i]
        },
        {
          label: "③ 可用范围与主机数公式：网络地址+1 ~ 广播地址-1，可用主机数为 2^h - 2（或 2^n - 2）",
          weight: 0.25,
          patterns: [/2\s*\^\s*[hnHNm]\s*-\s*2|网络地址\s*\+\s*1[\s\S]{0,30}广播地址\s*-\s*1/i]
        },
        {
          label: "④ 实例验算完整准确（如 192.168.100.138/26 得网络 .128、广播 .191、62 台主机或其他自洽实例）",
          weight: 0.25,
          patterns: [/192\.168\.100\.128[\s\S]*192\.168\.100\.191|块大小|实例|例如[\s\S]*255\.255/i]
        }
      ],
      techTokens: ["二进制", "AND", "网络地址", "广播地址", "主机位", "2^h - 2", "192.168.100.128", "192.168.100.191"],
      explanation: "四步必背模板：① **按位与（主机位清 0）得网络地址**；② **主机位全置 1 得广播地址**；③ **首尾内缩 1 得可用 IP 范围**；④ **`2^h - 2` 得可用主机数**。考场顺手附上 `192.168.100.138/26`（块大小 `256-192=64` → `.128` ~ `.191`，62 台）验算过程直接锁死满分！"
    },
    {
      id: 123,
      origNo: "重点实验 四",
      type: "short",
      score: 2.5,
      category: "设备基础与 IOS 配置",
      stem: "重点实验综合：请梳理交换机和路由器的基础配置、VLAN 配置、VLAN 间路由配置、OSPF 配置、ACL 配置的核心命令，并写出查看路由表的命令以及路由表中包含的主要字段。",
      standardAnswer: "一、五大核心实验 IOS 命令速查：\n1. 交换机与路由器基础配置：\n   `enable`（进特权模式） → `configure terminal`（进全局配置） → `hostname R1`（改主机名） → `enable secret <密码>`（特权加密口令） → `interface g0/0` + `ip address 192.168.1.1 255.255.255.0` + `no shutdown`（配接口 IP 并开启） → 特权模式下 `write memory`（或 `copy running-config startup-config` 保存配置）。\n2. VLAN 与 Trunk 配置（交换机）：\n   - 创建命名：`vlan 10` → `name Sales`；\n   - 接入端口：`interface f0/1` → `switchport mode access` → `switchport access vlan 10`；\n   - 中继端口：`interface g0/1` → `switchport mode trunk`。\n3. VLAN 间路由配置：\n   - 单臂路由（路由器子接口）：`interface g0/0`（`no shutdown`），`interface g0/0.10` → `encapsulation dot1Q 10` → `ip address 192.168.10.254 255.255.255.0`；\n   - 三层交换机 SVI：全局 `ip routing` → `interface vlan 10` → `ip address 192.168.10.254 255.255.255.0` + `no shutdown`。\n4. OSPF 动态路由配置：\n   `router ospf 1` → `router-id 1.1.1.1` → `network 192.168.10.0 0.0.0.255 area 0`（宣告直连网段与反掩码进骨干区域 0）。\n5. ACL 访问控制列表配置与应用：\n   - 标准 ACL：`access-list 1 permit 192.168.10.0 0.0.0.255`；\n   - 扩展 ACL：`access-list 100 deny tcp host 192.168.10.2 host 192.168.20.10 eq 80` + `access-list 100 permit ip any any`；\n   - 接口绑定：`interface g0/0` → `ip access-group 100 in`。\n\n二、查看路由表的命令及路由表五大核心字段：\n1. 查看路由表命令：思科 IOS 为 **`show ip route`**（华为 VRP 为 `display ip routing-table`）。\n2. 路由表中包含的五大主要字段：\n   ① **路由来源代码（Protocol / Code）**：如 `C`（直连）、`S`（静态）、`R`（RIP）、`O`（OSPF）、`*`（候选默认路由）；\n   ② **目的网络地址与子网掩码（Destination Network / Prefix）**：如 `192.168.20.0/24`；\n   ③ **管理距离与度量值（`[AD/Metric]`）**：如 OSPF `[110/2]`、RIP `[120/1]`（管理距离代表协议优先级，Metric 代表路径开销/跳数）；\n   ④ **下一跳 IP 地址（Next-Hop）**：以 `via x.x.x.x` 标识的数据包转发下一站路由器接口 IP；\n   ⑤ **出接口（Exit Interface）及路由更新时间**：如 `FastEthernet0/0`、`GigabitEthernet0/1`。",
      partialSample: "基础配置用 enable、configure terminal 和 no shutdown；VLAN 配置用 vlan 10、switchport mode access 和 switchport mode trunk，单臂路由子接口封装 encapsulation dot1Q 10；OSPF 用 router ospf 1 和 network 宣告网段。查看路由表的命令是 show ip route，路由表包含目的网络地址、子网掩码、下一跳 IP 地址和出接口。",
      keypoints: [
        {
          label: "① 基础与 VLAN/VLAN 间路由命令：enable/configure terminal/no shutdown、vlan、switchport mode access/trunk、encapsulation dot1Q 或 SVI（ip routing + interface vlan）",
          weight: 0.25,
          patterns: [/switchport\s+mode\s+(access|trunk)[\s\S]*(dot1Q|interface\s+vlan|ip\s+routing)/i]
        },
        {
          label: "② OSPF 与 ACL 配置命令：router ospf + network ... area，access-list + ip access-group 接口应用",
          weight: 0.25,
          patterns: [/router\s+ospf[\s\S]*network[\s\S]*access-list[\s\S]*ip\s+access-group/i]
        },
        {
          label: "③ 查看路由表命令：show ip route（或补充华为 display ip routing-table）",
          weight: 0.2,
          patterns: [/show\s+ip\s+route|display\s+ip\s+routing-table/i]
        },
        {
          label: "④ 路由表五大核心字段：路由来源代码（C/S/R/O）、目的网络与掩码、管理距离与度量值 [AD/Metric]、下一跳 IP（via）、出接口",
          weight: 0.3,
          patterns: [/(来源|代码|协议)[\s\S]*目的网络[\s\S]*(管理距离|优先级|度量值|Metric)[\s\S]*下一跳[\s\S]*出接口/i]
        }
      ],
      techTokens: ["configure terminal", "switchport mode trunk", "encapsulation dot1Q", "router ospf", "ip access-group", "show ip route", "度量值", "下一跳"],
      explanation: "实验压轴综合题按“5 组命令块 + 1 条查看命令 (`show ip route`) + 路由表 5 字段（来源代码 `C/S/R/O`、目的网络/掩码、`[管理距离/度量值]`、`via` 下一跳 IP、出接口）”结构化默写，条理分明一分不丢！"
    }
  ]
};
