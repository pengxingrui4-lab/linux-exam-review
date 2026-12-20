/**
 * 《路由与交换技术》全库 300 题精校题库与主观题多维智能评分数据（融合原精校卷 123 题 + 学习通新题库净增 177 题）
 * 分值结构：单选(206×0.5 = 103.0) + 多选(23×1.0 = 23.0) + 判断(44×0.5 = 22.0) + 简答(18×1.5 = 27.0) + 网络配置(5×3.0 = 15.0) + 计算(1×4.0 = 4.0) + 综合论述(3×2.0 = 6.0) = 200.0 分
 * 注意：前端对选择题选项启用真随机洗牌并动态重标字母，所有客观题解析均直指技术概念，0 硬编码原卷选项字母。
 */
window.SUBJECT_NETWORK = {
  id: "network",
  name: "路由与交换技术",
  shortName: "路由与交换",
  icon: "🌐",
  badgeText: "⇄",
  accent: "sky",
  subtitle: "300 题全集 · 满分 200",
  symbols: ["show ip route", "vlan ", "switchport ", "trunk", "encapsulation dot1Q ", "ip routing", "access-list ", "0.0.0.255", "192.168.", "/"],
  types: [
    { key: "single", label: "单选", title: "一、单选题" },
    { key: "multiple", label: "多选", title: "二、多选题" },
    { key: "judge", label: "判断", title: "三、判断题" },
    { key: "short", label: "简答", title: "四、简答题" },
    { key: "config", label: "网络配置", title: "五、网络配置题" },
    { key: "calc", label: "计算题", title: "六、子网计算题" },
    { key: "essay", label: "综合论述", title: "七、综合论述题" }
  ],
  questions: [

    {
      id: 1,
      origNo: "选择题 1",
      type: "single",
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
      category: "路由基础与路由表",
      stem: "如下图所示是一个简单的路由表，从这个路由表中，可以得出：（ ） ",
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.0,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 0.5,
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
      score: 1.5,
      category: "生成树协议 (STP)",
      stem: "请简要说明交换网络中为什么会形成环路，以及产生广播风暴的原理？",
      standardAnswer: "1. 形成环路的原因：\n单链路的交换网络容易出现单点故障（一条链路断开即导致网络中断）。为了消除单点故障、提高网络可靠性，工程上通常在交换机之间部署冗余备份链路（从一点到达另一点存在多条物理路径），由此在物理拓扑上形成了二层环路。\n2. 产生广播风暴的原理：\n交换机对广播帧（及未知单播帧）的处理机制是：除接收该帧的源接口外，向同一广播域内的其他所有活动接口进行复制和泛洪扩散，且二层以太网帧头没有 TTL 生存时间字段。当交换网络存在未阻塞的环路时，只要网络中出现一个广播帧，各台交换机就会在环路中无休止地相互复制、循环扩散，短时间内使全网充斥海量广播帧，耗尽链路带宽与交换机 CPU 资源，最终导致网络性能严重下降甚至瘫痪中断。",
      partialSample: "【速记口诀：冗余备份成环路，无TTL泛洪耗带宽】\n1. 环路成因：为防单点故障、提高可靠性，交换机间部署冗余备份链路形成二层环路。\n2. 泛洪机制：交换机收到广播帧，向除接收接口外的其他所有接口复制并泛洪扩散。\n3. 风暴原理：二层帧无 TTL，广播帧在环路无休止循环复制，耗尽带宽与 CPU 致网络中断。",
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
      score: 1.5,
      category: "路由基础与路由表",
      stem: "二层交换机与路由器有什么区别？为什么二层交换机一般用于局域网内主机的互联，不能实现不同 IP 网络的主机互相访问？",
      standardAnswer: "1. 二层交换机与路由器的五大核心区别：\n① OSI 工作层次与寻址依据：二层交换机属于数据链路层设备，识别数据帧的 MAC 地址并查 MAC 地址表转发；路由器属于网络层设备，识别 IP 数据包的网络层 IP 地址并查路由表转发。\n② 数据处理与广播隔离：交换机转发二层数据帧，不隔离广播域，对未知单播帧泛洪扩散；路由器转发三层 IP 包，天然隔离广播域（默认不转发广播包），对路由表未知且无默认路由的数据包直接丢弃。\n③ 转发性能：交换机基于硬件 ASIC 芯片进行二层线速转发，转发性能强；传统路由器主要基于软件/网络处理器进行三层路由查表与重新封装，转发开销相对较大。\n④ 接口类型：交换机通常提供高密度的以太网接口，类型单一；路由器提供以太网口、串行口、光纤口等多种局域网与广域网异构接口，接口数量相对较少。\n⑤ 应用环境与跨网段原因：二层交换机不识别三层 IP 网络号、不维护路由表，也无法跨广播域进行三层路由寻址与帧头重封装，因此仅用于同一局域网（同网段）内大量终端接入互联；不同 IP 网络的主机处于不同广播域，必须依靠路由器查路由表完成网络间互联访问。",
      partialSample: "【速记口诀：二层MAC不隔广播，三层IP查表跨网】\n1. 层次寻址：交换机在数据链路层查 MAC 地址表；路由器在网络层查 IP 地址与路由表。\n2. 广播处理：交换机不隔离广播域，未知帧泛洪扩散；路由器隔离广播域，未知包丢弃。\n3. 性能接口：交换机 ASIC 硬件转发强、网口密度大；路由器支持广域网等异构接口。\n4. 跨网原因：交换机不识别 IP 且无路由表，仅限局域网内互联；不同 IP 网络须靠路由器互访。",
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
      score: 1.5,
      category: "网络地址转换 (NAT)",
      stem: "请简要说明 NAT 可以解决的问题以及 NAT 受到的限制。",
      standardAnswer: "1. NAT（网络地址转换）可以解决的问题：\n① 有效缓解并解决 IPv4 公网地址空间不足（枯竭）的问题；\n② 实现内部私有 IP 地址网络与外部互联网（公网）的互联通信；\n③ 实现非注册 IP 地址网络与公网的互联；\n④ 在网络拓扑改造或运营商迁移中，隐藏内部拓扑结构，避免更改内网主机 IP 地址带来的配置风险。\n2. NAT 受到的限制（缺点）：\n① 转发时需实时修改 IP/传输层报头并重算校验和，会增加设备延迟、影响网络转发性能；\n② 不能处理 IP 报头被加密的报文（如部分 IPsec AH/ESP 模式流量）；\n③ 破坏了 IP 端到端透明性，无法直接实现端到端的路径跟踪（如 `traceroute`）；\n④ 某些在应用层载荷中内嵌了 IP 地址及端口信息的应用协议（如传统 FTP 主动模式、早期多媒体协议）可能无法直接正常工作（需 ALG 辅助）。",
      partialSample: "【速记口诀：省地址藏拓扑，损性能断跟踪忌加密】\n1. 地址与互联：缓解 IPv4 地址空间不足，实现私有 IP 及非注册 IP 与公网互联。\n2. 改造与安全：隐藏内部拓扑，网络改造时避免更改内网主机地址的风险。\n3. 性能与跟踪限制：改报头影响转发性能；破坏端到端透明性，无法 traceroute 路径跟踪。\n4. 加密与应用限制：不能处理 IP 报头被加密的报文，载荷内嵌 IP 的某些应用受限。",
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
      score: 1.5,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "请问距离矢量路由协议（如 RIP）和链路状态路由协议（如 OSPF）有什么区别？",
      standardAnswer: "1. 距离矢量路由协议（以 RIP 为代表）：\n① 发送对象：仅向直接相连的**相邻路由器（邻居）**发送路由信息；\n② 更新时机：**定时周期性**（如每 30 秒）广播或组播发送路由更新信息，收敛较慢；\n③ 更新内容：每次将**本机完整的全部路由表信息**作为更新报文发送，占用带宽较大，且仅了解“方向（下一跳）与距离（跳数）”，不知全网拓扑。\n2. 链路状态路由协议（以 OSPF 为代表）：\n① 发送对象：向本区域内**全网所有路由器**泛洪扩散链路状态信息（LSA）；\n② 更新时机：采用事件驱动的**触发更新**，当网络拓扑结构发生变化时**立即**发送更新信息（平时仅极低频刷新），收敛速度快；\n③ 更新内容：**只发送发生变化的增量链路状态信息**（需更新的信息），各路由器据此同步 LSDB 并独立运行 SPF 算法计算无环最短路径树。",
      partialSample: "【速记口诀：邻居周期发全表，全网触发传增量】\n1. 发送对象：RIP 仅向直连相邻路由器（邻居）发送；OSPF 向区域全网泛洪扩散 LSA。\n2. 更新时机：RIP 定时周期性（30秒）更新，收敛慢；OSPF 在拓扑变化时立即触发更新。\n3. 更新内容：RIP 每次发本机全部路由表；OSPF 只发送需更新的增量链路状态信息。",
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
      score: 1.5,
      category: "传输层与应用层协议",
      stem: "请问端口号的作用是什么？当一台客户端主机访问互联网某服务器的 WEB 服务时，传输层封装的源端口、目的端口分别是什么？",
      standardAnswer: "1. 传输层端口号的作用：\n用于区分和标识同一台主机上层（应用层）运行的不同应用服务进程，确保传输层收到数据段后能准确交付给对应的应用程序。\n2. 客户端向 WEB 服务器发送请求数据时：\n传输层（TCP）封装的**源端口**为客户端操作系统动态分配的大于 `1024` 的随机临时端口（如 `1150` 或 `49152` 等），**目的端口**为服务器端 WEB（HTTP）服务的知名端口号 `80`（若为 HTTPS 则为 `443`）。\n3. 服务器端向客户端返回响应数据时：\n源端口与目的端口对调，**源端口**为服务器 WEB 服务端口 `80`，**目的端口**为刚才客户端使用的随机端口（如 `1150`）。",
      partialSample: "【速记口诀：端口区分应用进程，去随机回80互对调】\n1. 端口号作用：区分和标识主机上层不同的应用服务进程，将数据段准确交付对应程序。\n2. 客户端发请求：源端口为大于 1024 的随机端口（如 1150），目的端口为 WEB 服务端口 80。\n3. 服务器回响应：源目对调，源端口为 80，目的端口为客户端原随机端口（如 1150）。",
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
      score: 1.5,
      category: "以太网交换与 VLAN",
      stem: "简述二层以太网交换机的基本功能。",
      standardAnswer: "二层以太网交换机主要具备三大核心基本功能（及防环功能）：\n1. 地址学习功能（Learning）：交换机通过读取每个端口收到数据帧的**源 MAC 地址**，自动学习并记录“源 MAC 地址与入端口号”的映射关系，动态构建和刷新本地 MAC 地址表。\n2. 数据帧转发功能（Forwarding）：交换机提取收到数据帧的**目的 MAC 地址**查询 MAC 地址表；若命中表项，则将帧精准单播转发到对应目标端口；若目的 MAC 地址未知（或为广播帧），则向同 VLAN 内除接收端口外的所有其他端口泛洪（广播）转发。\n3. 帧过滤功能（Filtering）：当交换机查表发现目的 MAC 地址与源 MAC 地址归属于同一个端口时，会直接丢弃过滤该数据帧，不再向其他端口无谓转发，从而有效隔离冲突域、提高局域网传输效率（此外还支持运行 STP 消除二层环路）。",
      partialSample: "【速记口诀：学源建表，查目转发，同口过滤】\n1. 地址学习：读取入站帧的源 MAC 地址与端口号，动态构建并刷新 MAC 地址表。\n2. 转发与泛洪：转发时按目的 MAC 地址查表精准转发；未知目的 MAC 或广播帧则泛洪广播。\n3. 过滤功能：源目 MAC 在同一个端口时直接过滤不转发，有效隔离冲突域、提高效率。",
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
      score: 1.5,
      category: "路由基础与路由表",
      stem: "简述路由器的基本功能。",
      standardAnswer: "路由器的基本功能主要包括以下五个方面：\n1. 路由选择（路径决策）：通过运行动态路由协议（如 OSPF、RIP）或静态路由配置构建并维护路由表，依据数据包的目的 IP 地址查表计算出到达目标网络的最佳转发路径。\n2. 数据包转发：接收并解封装二层帧，按照路由表匹配结果将数据包重新封装后从对应出接口准确转发至下一跳或目的网络。\n3. 异构网络互联：提供以太网、光纤、串行广域网等多种接口，连接局域网（LAN）与广域网（WAN）等不同类型的异构网络，实现跨网段互联互通。\n4. 子网划分与隔离广播域：天然阻断二层广播扩散，支持将大型网络划分为多个独立子网（广播域），合理规划 IP 地址空间并提升网络性能。\n5. 安全过滤与防火墙/NAT 功能：支持配置访问控制列表（ACL）、NAT 地址转换等安全策略，过滤非法数据包、阻止未授权访问以保护内网安全。",
      partialSample: "【速记口诀：选路转发连异构，划分子网配ACL安防】\n1. 路由选择：运行动态或静态路由构建路由表，按目的 IP 计算最佳转发路径。\n2. 数据包转发：剥旧帧头，依路由表重新封装后从对应出接口转发至目的网络。\n3. 异构互联与子网划分：连接局域网与广域网等异构网络，划分子网并隔离广播域。\n4. 安全控制：提供访问控制列表（ACL）、NAT 与防火墙包过滤，阻止非法访问。",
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
      score: 1.5,
      category: "以太网交换与 VLAN",
      stem: "简述划分 VLAN（虚拟局域网）的优点。",
      standardAnswer: "划分 VLAN（虚拟局域网）主要有以下三大核心优点：\n1. 提高网络性能（控制广播风暴）：VLAN 将一个大型物理局域网逻辑分割成多个更小的独立**广播域**。广播帧被严格限制在所属的单个 VLAN 内部传播，大幅减少了全网广播流量，有效遏制广播风暴、节省带宽并提升整体网络性能。\n2. 增强网络安全性：不同 VLAN 之间的主机在二层相互隔离，不能直接通信，必须经过路由器或三层交换机并受 ACL 权限策略控制才能互访（例如将财务部 VLAN 与其他部门隔离），有效防止未授权访问并降低内网嗅探与攻击风险。\n3. 简化与便于网络管理：突破物理地理位置的限制，管理员可按部门、职能或项目组灵活逻辑划分 VLAN；终端物理位置移动时无需重新布线即可保持原网络策略，极大方便了用户分组与安全策略统一配置。",
      partialSample: "【速记口诀：隔广播提性能，禁直连增安全，灵活管理】\n1. 提高网络性能：逻辑分割小广播域，限制广播流量、抑制广播风暴。\n2. 增强安全性：不同 VLAN 二层隔离不能直接通信，须经路由器或三层交换机授权互访。\n3. 便于网络管理：突破物理地理位置限制，按部门逻辑分组并统一下发策略。",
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
      score: 1.5,
      category: "以太网交换与 VLAN",
      stem: "如何实现 VLAN 间通信？主要有哪几种方法？",
      standardAnswer: "不同 VLAN 属于不同的广播域（通常对应不同 IP 子网），必须借助三层路由设备实现 VLAN 间通信，主要有以下两类（共三种具体实现）方法：\n1. 通过路由器实现：\n   - ① 传统多物理接口路由：将每个 VLAN 分别连接到路由器的一个独立物理接口（交换机侧均为 Access 口），由路由器转发跨 VLAN 数据包；缺点是消耗大量路由器物理接口、成本高且扩展性差。\n   - ② 单臂路由（Router-on-a-Stick）：路由器仅用一个物理接口连接交换机的 `Trunk` 端口，在该物理接口下创建多个逻辑**子接口**（如 `g0/0.10`），封装 `dot1Q` 协议并配置各 VLAN 网关 IP，节省了物理接口但单条链路易成带宽瓶颈。\n2. 通过三层交换机实现（企业主流方案）：\n   - 三层交换机兼具二层线速交换与三层硬件路由功能。全局启用 `ip routing` 后，为每个 VLAN 创建对应的 **SVI（交换虚拟接口，如 `interface vlan 10`）** 并配置网关 IP 地址，由内部 ASIC 硬件完成高速 VLAN 间路由，转发效率最高、延迟最低。",
      partialSample: "【速记口诀：多口耗端口，单臂子口，三层SVI】\n1. 多物理接口：每 VLAN 独占路由器独立物理接口（Access），消耗物理接口多。\n2. 单臂路由：路由器单物理口连交换机 Trunk 口，划子接口封装 dot1Q 配网关。\n3. 三层交换机：启用 ip routing，为各 VLAN 配 SVI 交换虚拟接口硬件高速路由。",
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
      score: 1.5,
      category: "生成树协议 (STP)",
      stem: "简述 STP（生成树协议）的主要作用及缺点。",
      standardAnswer: "1. STP（生成树协议，IEEE 802.1D）的主要作用：\n① 防止二层网络环路与广播风暴：在含冗余链路的交换网络拓扑中，STP 通过交互计算并在逻辑上阻塞（Blocking）冗余端口，将物理环网修剪为无环树形拓扑，避免数据帧无限循环转发。\n② 实现冗余链路自动备份：当主用活动链路发生物理故障时，STP 能自动检测拓扑变化并激活原先被阻塞的备份端口进入转发状态，恢复网络连通性、保障高可靠性。\n2. 经典 STP 的主要缺点：\n① 收敛速度慢：网络拓扑发生变化后，经典 802.1D STP 需经历最大老化时间（20s）及侦听（15s）、学习（15s）转发延迟，通常需要 **30 ~ 50 秒** 才能完成重新收敛，期间业务通信中断（后续由 RSTP 快速生成树改进）。\n② 占用一定网络与设备资源（且单生成树无法跨链路负载分担）：运行中需周期性（每 2 秒）发送和计算 `BPDU`（桥协议数据单元）报文，占用少量链路带宽与交换机 CPU 资源。",
      partialSample: "【速记口诀：阻塞破环做备份，收敛慢耗BPDU资源】\n1. 破环防风暴：逻辑阻塞冗余端口，防止二层网络环路与数据帧无限循环。\n2. 冗余备份：主活动链路故障时自动激活备份链路恢复通信，保障高可靠性。\n3. 收敛速度慢：经典 802.1D 拓扑变化后重新计算收敛耗时约 30 ~ 50 秒。\n4. 资源开销：周期性交互 BPDU 报文，占用一定链路带宽与交换机 CPU 设备资源。",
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
      score: 1.5,
      category: "生成树协议 (STP)",
      stem: "STP（生成树协议）有哪几种端口角色及端口状态？",
      standardAnswer: "1. STP 的核心端口角色（3 种基本角色）：\n① 根端口（Root Port，RP）：在每台非根交换机上选举出的、到达根交换机根路径开销最小的唯一端口，负责接收根桥方向最优 BPDU 并向根桥转发流量（每台非根交换机有且仅有一个根端口）。\n② 指定端口（Designated Port，DP）：在每一个物理网段上选出的、转发最优 BPDU 的端口，负责向所连网段转发数据帧（根交换机的所有活动端口均为指定端口）。\n③ 预备/阻塞端口（Alternate / Non-Designated Port）：既非根端口也非指定端口的冗余端口，正常时处于阻塞状态破环；当根端口或主链路故障时可切换为根端口提供备份。\n2. IEEE 802.1D STP 的 5 种端口状态：\n① 阻塞（Blocking）：只接收 BPDU，不学习 MAC 地址，不转发用户数据帧，防止二层环路；\n② 侦听（Listening）：接收并发送 BPDU 以参与生成树角色选举，但不学习 MAC 地址，不转发数据帧；\n③ 学习（Learning）：接收并发送 BPDU，开始学习源 MAC 地址构建地址表，但仍不转发用户数据帧；\n④ 转发（Forwarding）：正常工作状态，正常收发 BPDU、学习 MAC 地址并转发用户数据帧；\n⑤ 禁用（Disabled）：端口物理关闭或故障，不参与任何 STP 运算与数据收发。",
      partialSample: "【速记口诀：三角色根指预，五状态阻侦学转禁】\n1. 端口角色：根端口 RP（距根桥最近口）、指定端口 DP（网段最优转发口）、预备阻塞端口。\n2. 五种端口状态（802.1D）：\n① 阻塞（Blocking）：只收 BPDU，不学 MAC、不转发数据帧；\n② 侦听（Listening）：收发 BPDU 参选，不学 MAC、不转发帧；\n③ 学习（Learning）：收发 BPDU 并学习 MAC 建表，不转发帧；\n④ 转发（Forwarding）：收发 BPDU、学 MAC 并正常转发数据帧；\n⑤ 禁用（Disabled）：端口关闭或故障，不参与 STP 运算。",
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
      score: 1.5,
      category: "路由基础与路由表",
      stem: "简述路由器的工作原理。",
      standardAnswer: "路由器实现跨网段数据包寻址与转发的核心工作原理如下：\n1. 接收与解封装提取目的 IP：路由器从入接口收到数据帧后，先校验并剥离数据链路层帧头与帧尾，读取网络层 IP 报文头部中的**目的 IP 地址**。\n2. 查路由表进行最长前缀匹配（路由选择）：路由器将目的 IP 地址与本地路由表中的各条目的网络地址及子网掩码进行匹配（遵循最长前缀匹配原则）：\n   - 若命中直连路由，则通过 ARP 解析目标主机 MAC 直接交付；\n   - 若命中静态或动态非直连路由（或 `0.0.0.0/0` 缺省路由），则确定对应的**下一跳 IP 地址**与**本地出接口**；\n   - 若无任何路由匹配（且无缺省路由），则丢弃该数据包并向源端返回 ICMP 目的不可达报文。\n3. TTL 递减与二层重新封装转发：转发前将 IP 报头 `TTL` 减 1（若变为 0 则丢弃并发 ICMP 超时）并重算首部校验和；随后按照出接口所连异构网络（如以太网、PPP 广域网链路等）的数据链路层协议重新封装新的源/目的二层帧头，从相应出接口发送出去。",
      partialSample: "【速记口诀：提目IP最长查表，减TTL重封装】\n1. 解封装提目的 IP：剥离二层帧头帧尾，读取网络层报文的目的 IP 地址。\n2. 查路由表选路：按最长前缀匹配查路由表，确定下一跳 IP 地址与本地出接口。\n3. 异常边界处理：若路由表无匹配且无缺省路由，丢弃该包并回 ICMP 目的不可达。\n4. 减 TTL 重封装：将 TTL 减 1，按出接口异构网络协议重新封装二层帧头转发。",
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
      score: 1.5,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "简述 RIP 协议的工作原理。",
      standardAnswer: "RIP（Routing Information Protocol，路由信息协议）是典型的内部网关**距离矢量（Distance-Vector）**动态路由协议，其工作原理如下：\n1. 度量标准与初始建表：每台路由器维护一张路由表，以**跳数（Hop Count，即途经路由器的数量）**作为唯一度量值（直连网段为 0 跳，每经过一台路由器加 1），并记录到达目的网络的跳数与下一跳地址。\n2. 周期性整表通告：路由器默认每隔 **30 秒**周期性地向所有相邻路由器发送（RIPv1 用广播，RIPv2 用组播 `224.0.0.9`）自己完整的路由表信息。\n3. 距离矢量学习与更新（Bellman-Ford 算法）：相邻路由器收到更新报文后，将跳数加 1 并与本地路由表对比——若发现新目的网络、或新路径跳数更少、或来自原下一跳的跳数变化，则更新本地路由表。\n4. 拓扑收敛与跳数限制：当链路故障或拓扑变化时，通过老化计时器（180s）、水平分割、触发更新等机制使全网重新收敛；RIP 规定**最大有效跳数为 15 跳**（`16 跳`表示目标网络不可达），收敛较慢，仅适用于中小型网络。",
      partialSample: "【速记口诀：按跳数选路，30秒整表，15跳封顶】\n1. 度量标准：RIP 是距离矢量路由协议，以跳数（途经路由器数）为唯一度量值。\n2. 周期通告：默认每隔 30 秒周期性向相邻路由器发送本地完整的路由表。\n3. 选优更新：邻居收到后跳数加 1 并对比，采用跳数更少的最优路径更新路由表。\n4. 跳数限制：最大有效跳数 15 跳（16 跳不可达），收敛速度较慢，适用中小型网络。",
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
      score: 1.5,
      category: "动态路由 (RIP/OSPF/EIGRP)",
      stem: "简述 OSPF 协议的工作原理。",
      standardAnswer: "OSPF（Open Shortest Path First，开放式最短路径优先）是典型的**链路状态（Link-State）**内部网关路由协议，其工作原理分四步：\n1. 发现并建立邻居关系：每台开启 OSPF 的路由器通过接口周期性发送 `Hello` 报文（组播 `224.0.0.5`），发现直连邻居并协商参数建立邻居/邻接关系。\n2. 生成并泛洪 LSA（链路状态通告）：每台路由器生成描述自身接口状态、链路开销（Cost，与带宽成反比）及相连网段的 `LSA`（链路状态通告），并将 LSA 在所属区域（Area）内泛洪扩散。\n3. 同步 LSDB 并运行 SPF 算法生成路由表：同一区域内的所有路由器收集 LSA 构建出完全一致的**链路状态数据库（LSDB，全网拓扑图）**，随后每台路由器以自己为根独立运行 **Dijkstra（迪杰斯特拉 SPF）最短路径优先算法**，计算出无环最短路径树，并将最优路径装入路由表。\n4. 触发增量维护与多区域扩展：运行稳定后仅在网络拓扑变化时立即触发增量 LSA 更新并快速重算 SPF，具有收敛速度快、无自环、支持多区域分层划分、适用于大中型网络的特点。",
      partialSample: "【速记口诀：建邻泛洪同库，SPF算树分区域】\n1. 建立邻居：OSPF 是链路状态协议，发 Hello 报文（224.0.0.5）发现并建立邻居关系。\n2. 泛洪同步：生成链路状态通告 LSA 在区域泛洪，构建一致的链路状态数据库 LSDB。\n3. SPF 算路由：以自身为根运行 Dijkstra（SPF）算法，计算无环最短路径树生成路由表。\n4. 触发与多区域：拓扑变化立即触发更新，收敛快，支持多区域（Area）适用大型网络。",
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
      score: 1.5,
      category: "访问控制列表 (ACL)",
      stem: "基本（标准）ACL 与高级（扩展）ACL 的区别是什么？",
      standardAnswer: "基本（标准）ACL 与高级（扩展）ACL 在匹配维度、编号范围及应用场景上的核心区别如下：\n1. 规则匹配的参数内容不同：\n   - 基本（标准）ACL：**仅根据数据包的源 IP 地址**进行匹配过滤（只判断“谁在发起访问”），颗粒度较粗。\n   - 高级（扩展）ACL：可同时基于**源 IP 地址、目的 IP 地址、协议类型（TCP/UDP/ICMP 等）以及源/目的端口号**（如 HTTP `eq 80`、Telnet `eq 23`）进行多维精确过滤（同时控制“谁、访问谁、通过什么协议和端口怎么访问”）。\n2. 编号范围不同：\n   - 华为设备：基本 ACL 编号范围为 `2000 ~ 2999`，高级 ACL 编号范围为 `3000 ~ 3999`；\n   - 思科设备：标准 ACL 编号范围为 `1 ~ 99`（及 `1300 ~ 1999`），扩展 ACL 编号范围为 `100 ~ 199`（及 `2000 ~ 2699`）。\n3. 应用场景与部署位置不同：\n   - 基本（标准）ACL 配置简单，适用于整网段粗粒度访问限制（如限制管理网段或路由过滤），为防误杀其他目标流量，部署时应**尽量靠近目的端**；\n   - 高级（扩展）ACL 适用于复杂精细的企业服务器与业务端口安全访问控制，部署时应**尽量靠近源端**以尽早拦截非法流量。",
      partialSample: "【速记口诀：标准只看源近目的，扩展多维查近源端】\n1. 标准 ACL：基本（标准）ACL 仅根据数据包的源 IP 地址进行匹配过滤。\n2. 扩展 ACL：同时检查源 IP 地址、目的 IP 地址、协议类型（TCP/UDP）和端口号。\n3. 编号范围：思科 1 ~ 99 与 100 ~ 199；华为 2000 ~ 2999 与 3000 ~ 3999。\n4. 应用场景：标准限网段靠近目的端；扩展做服务器精细访问控制靠近源端。",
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
      score: 1.5,
      category: "网络地址转换 (NAT)",
      stem: "简述静态 NAT 和动态 NAT 的工作原理及各自的应用环境。",
      standardAnswer: "1. 静态 NAT：\n   - 工作原理：由管理员手工将内部网络中的**私有 IP 地址**与外部网络中的**公有 IP 地址**建立**一对一的永久固定映射**（例如内网 `192.168.1.10` 始终固定映射为公网 `202.10.10.10`），不会随会话结束而释放，无法节省公网 IP 数量。\n   - 应用环境：适用于需要让外部公网用户能够通过固定公有 IP 地址**主动、持续、稳定地访问内部特定服务器**的场景（如企业对外的 Web 服务器、邮件服务器或 FTP 服务器）。\n2. 动态 NAT：\n   - 工作原理：预先在路由器上定义一个由多个公有 IP 组成的**公有 IP 地址池**；当内部主机发起访问外部网络的请求时，路由器从地址池中动态选取一个当前空闲的公有 IP 建立临时映射，会话超时结束后回收归还地址池（配合端口复用的 PAT/NAPT 更可让多台内网主机共享同一公有 IP）。\n   - 应用环境：适用于企业内网**有大量普通终端主机需要临时、按需主动访问外部互联网**，而公有 IP 地址资源有限、需要动态共享复用的办公上网场景。",
      partialSample: "【速记口诀：静态一对一映服务器，动态地址池供内网】\n1. 静态 NAT 原理：手工将内网私有 IP 与外网公有 IP 建立一对一永久固定映射。\n2. 静态 NAT 应用：外网通过固定公有 IP 持续访问内网 Web 服务器或邮件服务器。\n3. 动态 NAT 原理：定义公有 IP 地址池，内网访外网时动态分配空闲公有 IP 临时映射。\n4. 动态 NAT 应用：适合大量内部主机临时访问外网，按需动态共享有限公有 IP。",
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
      score: 1.5,
      category: "IP 地址与子网划分",
      stem: "已知某主机的 IP 地址和子网掩码，请完整说明如何计算出所在子网的网络地址、广播地址、可用主机 IP 地址范围及可用主机数量的方法，并举一实例进行演示计算。",
      standardAnswer: "一、标准四步二进制与块大小计算法：\n1. 计算网络地址（按位逻辑“与 AND”）：\n   将 IP 地址与子网掩码均转换为 32 位二进制（掩码连续为 `1` 的部分对应网络位，连续为 `0` 的部分对应主机位，记主机位数为 `h`），对二者执行逐位**逻辑“与（AND）”运算**（全 1 得 1，有 0 得 0，等价于将 IP 地址的主机位全部清 `0`），转回十进制即得**网络地址**。\n2. 计算广播地址（主机位全置 `1`）：\n   保持上述网络地址的前 `32 - h` 位网络位不变，将最后 `h` 位**主机位全部置为 `1`**（或用“下一子网网络地址 - 1”），转回十进制即得该子网的直接**广播地址**。\n3. 计算可用主机 IP 地址范围：\n   扣除全 `0` 网络地址和全 `1` 广播地址，最小可用 IP = **网络地址 + 1**，最大可用 IP = **广播地址 - 1**，区间即为可用主机范围。\n4. 计算子网可用主机数：\n   公式为 **`2^h - 2`**（其中 `h` 为掩码二进制中 `0` 的个数即主机位数，减 `2` 是减去网络地址和广播地址）。\n\n二、速算实例（以 `192.168.100.138/26`，子网掩码 `255.255.255.192` 为例）：\n- 前 3 字节掩码均为 `255`（保持 `192.168.100` 不变），第 4 字节掩码 `192 = 11000000`，即网络位 26 位，主机位数 `h = 6`（子网块大小 `256 - 192 = 64`）；\n- 第 4 字节 `138 = 10001010` 与 `11000000` 按位“与”得 `10000000 = 128` → **网络地址**：`192.168.100.128`；\n- 将后 6 位主机位全置 `1` 得 `10111111 = 191`（或 `128 + 64 - 1 = 191`） → **广播地址**：`192.168.100.191`；\n- **可用主机 IP 范围**：`192.168.100.129 ~ 192.168.100.190`；\n- **可用主机数量**：`2^6 - 2 = 64 - 2 = 62` 台。",
      partialSample: "【速记步骤：逻辑与得网络，主机置1得广播，去头尾】\n1. 网络地址：IP 与掩码转二进制做按位逻辑与（AND）运算（主机位全置 0）。\n2. 广播地址：保持网络位不变，将 h 位主机位全部置 1（或下一子网减 1）。\n3. 可用范围与数量：网络地址 + 1 ~ 广播地址 - 1；可用主机数 = 2^h - 2。\n4. 实例：192.168.100.138/26（255.255.255.192），主机位 h=6，块大小 64；\n5. 结果：网络 192.168.100.128，广播 192.168.100.191，可用 .129~.190，62 台。",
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
      score: 1.5,
      category: "设备基础与 IOS 配置",
      stem: "重点实验综合：请梳理交换机和路由器的基础配置、VLAN 配置、VLAN 间路由配置、OSPF 配置、ACL 配置的核心命令，并写出查看路由表的命令以及路由表中包含的主要字段。",
      standardAnswer: "一、五大核心实验 IOS 命令速查：\n1. 交换机与路由器基础配置：\n   `enable`（进特权模式） → `configure terminal`（进全局配置） → `hostname R1`（改主机名） → `enable secret <密码>`（特权加密口令） → `interface g0/0` + `ip address 192.168.1.1 255.255.255.0` + `no shutdown`（配接口 IP 并开启） → 特权模式下 `write memory`（或 `copy running-config startup-config` 保存配置）。\n2. VLAN 与 Trunk 配置（交换机）：\n   - 创建命名：`vlan 10` → `name Sales`；\n   - 接入端口：`interface f0/1` → `switchport mode access` → `switchport access vlan 10`；\n   - 中继端口：`interface g0/1` → `switchport mode trunk`。\n3. VLAN 间路由配置：\n   - 单臂路由（路由器子接口）：`interface g0/0`（`no shutdown`），`interface g0/0.10` → `encapsulation dot1Q 10` → `ip address 192.168.10.254 255.255.255.0`；\n   - 三层交换机 SVI：全局 `ip routing` → `interface vlan 10` → `ip address 192.168.10.254 255.255.255.0` + `no shutdown`。\n4. OSPF 动态路由配置：\n   `router ospf 1` → `router-id 1.1.1.1` → `network 192.168.10.0 0.0.0.255 area 0`（宣告直连网段与反掩码进骨干区域 0）。\n5. ACL 访问控制列表配置与应用：\n   - 标准 ACL：`access-list 1 permit 192.168.10.0 0.0.0.255`；\n   - 扩展 ACL：`access-list 100 deny tcp host 192.168.10.2 host 192.168.20.10 eq 80` + `access-list 100 permit ip any any`；\n   - 接口绑定：`interface g0/0` → `ip access-group 100 in`。\n\n二、查看路由表的命令及路由表五大核心字段：\n1. 查看路由表命令：思科 IOS 为 **`show ip route`**（华为 VRP 为 `display ip routing-table`）。\n2. 路由表中包含的五大主要字段：\n   ① **路由来源代码（Protocol / Code）**：如 `C`（直连）、`S`（静态）、`R`（RIP）、`O`（OSPF）、`*`（候选默认路由）；\n   ② **目的网络地址与子网掩码（Destination Network / Prefix）**：如 `192.168.20.0/24`；\n   ③ **管理距离与度量值（`[AD/Metric]`）**：如 OSPF `[110/2]`、RIP `[120/1]`（管理距离代表协议优先级，Metric 代表路径开销/跳数）；\n   ④ **下一跳 IP 地址（Next-Hop）**：以 `via x.x.x.x` 标识的数据包转发下一站路由器接口 IP；\n   ⑤ **出接口（Exit Interface）及路由更新时间**：如 `FastEthernet0/0`、`GigabitEthernet0/1`。",
      partialSample: "【速记步骤：基配VLAN跨网，动态ACL与查表】\n1. 基础：enable -> configure terminal -> hostname R1；\n进接口配 ip address 与 no shutdown，write memory 保存。\n2. VLAN：vlan 10；接入 switchport mode access；\n中继口配 switchport mode trunk。\n3. 跨VLAN：单臂子口 encapsulation dot1Q 10；\n三层交换开 ip routing 并配 interface vlan 10。\n4. OSPF：router ospf 1 -> network 192.168.10.0 0.0.0.255 area 0。\n5. ACL：access-list 100 规则加 permit ip any any，\n进接口绑 ip access-group 100 in。\n6. 查路由表命令：思科 show ip route（华为 display ip routing-table）。\n7. 五字段：路由来源代码(C/S/R/O)、目的网络与掩码、\n管理距离与度量值[AD/Metric]、下一跳 IP、出接口。",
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
    },
    {
      "id": 124,
      "origNo": "学习通单选 1",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "在路由器配置中，用于定义静态路由的命令是？",
      "options": [
        {
          "id": "A",
          "text": "ip route"
        },
        {
          "id": "B",
          "text": "route add"
        },
        {
          "id": "C",
          "text": "static route"
        },
        {
          "id": "D",
          "text": "router static"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "在 Cisco IOS 全局配置模式下，定义 IPv4 静态路由的标准命令是 `ip route <目的网络> <子网掩码> <下一跳IP或出接口>`；`route add` 是主机操作系统命令，`static route` 与 `router static` 均非 IOS 静态路由命令。"
    },
    {
      "id": 125,
      "origNo": "学习通单选 2",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "OSPF协议中，用于标识路由器所属区域的参数是？",
      "options": [
        {
          "id": "A",
          "text": "area-id"
        },
        {
          "id": "B",
          "text": "router-id"
        },
        {
          "id": "C",
          "text": "process-id"
        },
        {
          "id": "D",
          "text": "network-id"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "在 OSPF 进程下通告直连网段时使用 `network <地址> <反掩码> area <area-id>`，其中 `area-id` 用于标识该接口及路由器所属的 OSPF 区域（如骨干区域 `area 0`）。"
    },
    {
      "id": 126,
      "origNo": "学习通单选 3",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在路由器接口配置模式下，用于启用接口的命令是？",
      "options": [
        {
          "id": "A",
          "text": "no shutdown"
        },
        {
          "id": "B",
          "text": "enable"
        },
        {
          "id": "C",
          "text": "up"
        },
        {
          "id": "D",
          "text": "start"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "路由器物理接口默认处于管理性关闭（administratively down）状态，进入接口配置模式后必须执行 `no shutdown` 命令方可激活启用接口。"
    },
    {
      "id": 127,
      "origNo": "学习通单选 4",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "路由器的CLI中，用于进入特权模式的命令是？",
      "options": [
        {
          "id": "A",
          "text": "enable"
        },
        {
          "id": "B",
          "text": "login"
        },
        {
          "id": "C",
          "text": "privilege"
        },
        {
          "id": "D",
          "text": "admin"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "在 Cisco IOS 用户执行模式（`Router>`）下输入 `enable` 命令，即可切换进入特权执行模式（`Router#`）。"
    },
    {
      "id": 128,
      "origNo": "学习通单选 5",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "在RIP协议中，最大有效跳数是多少？超过该跳数的路由将被视为不可达。",
      "options": [
        {
          "id": "A",
          "text": "14"
        },
        {
          "id": "B",
          "text": "15"
        },
        {
          "id": "C",
          "text": "16"
        },
        {
          "id": "D",
          "text": "17"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "RIP 以跳数作为度量值，最大有效跳数为 15 跳；当跳数达到 16 跳即被标记为目标网络不可达，用于缓解路由环路导致的无穷计数问题。"
    },
    {
      "id": 129,
      "origNo": "学习通单选 6",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "下列关于路由器的说法中，哪一项是正确的？",
      "options": [
        {
          "id": "A",
          "text": "路由器工作在OSI模型的数据链路层。"
        },
        {
          "id": "B",
          "text": "路由器的主要功能是实现局域网内的数据转发。"
        },
        {
          "id": "C",
          "text": "路由器通过IP地址来决定数据包的转发路径。"
        },
        {
          "id": "D",
          "text": "路由器无法实现VLAN之间的通信。"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "路由器工作在 OSI 参考模型的网络层（第 3 层），依据数据包头部的目的 IP 地址查询路由表来决定转发路径，能够隔离广播域并实现不同网络或不同 VLAN 之间的三层通信。"
    },
    {
      "id": 130,
      "origNo": "学习通单选 7",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "以下哪种方式不属于路由器的远程登录方式？",
      "options": [
        {
          "id": "A",
          "text": "Telnet"
        },
        {
          "id": "B",
          "text": "SSH"
        },
        {
          "id": "C",
          "text": "HTTP"
        },
        {
          "id": "D",
          "text": "控制台端口"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "Telnet、SSH 和 HTTP/HTTPS Web 网管均通过网络协议对路由器实施远程管理；控制台端口（Console 口）需使用控制线在设备现场物理直连，属于本地带外管理方式而非远程登录。"
    },
    {
      "id": 131,
      "origNo": "学习通单选 8",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "以下关于动态路由协议RIP的说法中，哪一项是正确的？",
      "options": [
        {
          "id": "A",
          "text": "RIP是一种链路状态路由协议。"
        },
        {
          "id": "B",
          "text": "RIP的最大跳数限制为15。"
        },
        {
          "id": "C",
          "text": "RIP使用Dijkstra算法计算最短路径。"
        },
        {
          "id": "D",
          "text": "RIP的更新周期为90秒。"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "RIP 是典型的距离矢量路由协议，采用 Bellman-Ford 算法，默认每 30 秒周期性广播/组播更新路由表，最大有效跳数限制为 15 跳（16 跳不可达）；使用 Dijkstra 算法的是链路状态协议 OSPF。"
    },
    {
      "id": 132,
      "origNo": "学习通单选 9",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "下列关于静态路由和动态路由的描述中，哪一项是正确的？",
      "options": [
        {
          "id": "A",
          "text": "静态路由由路由器自动学习网络拓扑并更新。"
        },
        {
          "id": "B",
          "text": "动态路由需要手动配置路由表项。"
        },
        {
          "id": "C",
          "text": "静态路由适用于网络拓扑频繁变化的场景。"
        },
        {
          "id": "D",
          "text": "动态路由协议通过邻居路由器之间的信息交换来维护路由表。"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "静态路由需由网络管理员手工逐条配置，不能自动随拓扑变化更新，适合小型稳定网络；动态路由协议通过相邻路由器之间交互路由更新或链路状态报文来自动学习并维护路由表。"
    },
    {
      "id": 133,
      "origNo": "学习通单选 10",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "OSPF协议属于哪种类型的路由协议？",
      "options": [
        {
          "id": "A",
          "text": "距离矢量路由协议"
        },
        {
          "id": "B",
          "text": "链路状态路由协议"
        },
        {
          "id": "C",
          "text": "混合型路由协议"
        },
        {
          "id": "D",
          "text": "基于策略的路由协议"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "OSPF（开放式最短路径优先）通过泛洪 LSA 同步全区域链路状态数据库（LSDB）并运行 SPF 算法计算最优路径，属于典型的链路状态路由协议。"
    },
    {
      "id": 134,
      "origNo": "学习通单选 11",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "RIP协议的最大有效跳数是多少？",
      "options": [
        {
          "id": "A",
          "text": "15"
        },
        {
          "id": "B",
          "text": "16"
        },
        {
          "id": "C",
          "text": "30"
        },
        {
          "id": "D",
          "text": "60"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "RIP 协议规定的最大有效可达跳数为 15，距离达到 16 跳即表示无穷大（目标网络不可达）。"
    },
    {
      "id": 135,
      "origNo": "学习通单选 12",
      "type": "single",
      "score": 0.5,
      "category": "EIGRP 动态路由",
      "stem": "EIGRP协议的主要特点是什么？",
      "options": [
        {
          "id": "A",
          "text": "基于距离矢量的算法，不支持VLSM"
        },
        {
          "id": "B",
          "text": "基于链路状态的算法，支持快速收敛"
        },
        {
          "id": "C",
          "text": "混合型协议，结合了距离矢量和链路状态的优点"
        },
        {
          "id": "D",
          "text": "仅用于局域网内的路由协议"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "EIGRP（增强型内部网关路由协议）被称为高级距离矢量或混合型路由协议，融合了距离矢量协议配置简便和链路状态协议触发增量更新、DUAL 无环快速收敛及支持 VLSM 的优点。"
    },
    {
      "id": 136,
      "origNo": "学习通单选 13",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "下列哪种路由协议最适合大规模网络环境？",
      "options": [
        {
          "id": "A",
          "text": "RIP"
        },
        {
          "id": "B",
          "text": "OSPF"
        },
        {
          "id": "C",
          "text": "EIGRP"
        },
        {
          "id": "D",
          "text": "静态路由"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "OSPF 支持无类域间路由（CIDR/VLSM）、分层多区域划分（Area）、触发增量更新且无跳数限制，收敛快、开放标准兼容性好，最适合大规模企业与园区网络环境。"
    },
    {
      "id": 137,
      "origNo": "学习通单选 14",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "RIP协议使用的度量值是什么？",
      "options": [
        {
          "id": "A",
          "text": "跳数"
        },
        {
          "id": "B",
          "text": "带宽"
        },
        {
          "id": "C",
          "text": "延迟"
        },
        {
          "id": "D",
          "text": "负载"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "RIP 协议仅以报文经过的路由器数量即“跳数（Hop Count）”作为唯一的路径度量值（Metric），不考虑链路实际带宽与延迟。"
    },
    {
      "id": 138,
      "origNo": "学习通单选 15",
      "type": "single",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "在访问控制列表中地址和通配符掩码为168.18.0.0  0.0.0.255所表示的IP地址范围是",
      "options": [
        {
          "id": "A",
          "text": "168.18.0.1~168.18.1.255"
        },
        {
          "id": "B",
          "text": "168.18.0.1~168.18.0.255"
        },
        {
          "id": "C",
          "text": "168.18.63.1~168.18.64.255"
        },
        {
          "id": "D",
          "text": "168.18.64.255~168.18.67.255"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "通配符掩码 `0.0.0.255` 中 `0` 表示精确匹配前 24 位（`168.18.0`），`255` 表示最后 8 位任意变化，因此匹配的网段为 `168.18.0.0/24`，对应的主机地址区间为 `168.18.0.1~168.18.0.255`。"
    },
    {
      "id": 139,
      "origNo": "学习通单选 16",
      "type": "single",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "要想拒绝主机192.168.100.3/24访问服务器201.10.182.10/24的WWW服务，下面的访问控制列表配置及其模式均正确的是：(    )",
      "options": [
        {
          "id": "A",
          "text": "Router(config)#ip access-list 10 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255"
        },
        {
          "id": "B",
          "text": "Router(config)#ip access-list 10 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255 eq 80"
        },
        {
          "id": "C",
          "text": "Router(config-serial1/0)#ip access-list 10 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255 eq 80"
        },
        {
          "id": "D",
          "text": "Router(config)#ip access-list 101 deny tcp 192.168.100.3 0.0.0.255 201.10.182.10 0.0.0.255 eq 80"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "过滤特定传输层协议与服务端口（WWW 对应 TCP 80 端口：`tcp ... eq 80`）必须使用扩展 ACL（标准编号范围 `100~199`），且 ACL 定义命令必须在全局配置模式 `Router(config)#` 下输入。"
    },
    {
      "id": 140,
      "origNo": "学习通单选 19",
      "type": "single",
      "score": 0.5,
      "category": "IP 编址与子网划分",
      "stem": "IP地址中的公共地址是全球唯一的，（  ）可以在局域网内重复使用",
      "options": [
        {
          "id": "A",
          "text": "主机地址"
        },
        {
          "id": "B",
          "text": "私有地址"
        },
        {
          "id": "C",
          "text": "网络地址"
        },
        {
          "id": "D",
          "text": "子网地址"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "IPv4 公有地址在全球互联网中唯一分配；RFC 1918 定义的私有地址（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）仅在内部网络使用，可在不同局域网内重复复用并通过 NAT 访问公网。"
    },
    {
      "id": 141,
      "origNo": "学习通单选 20",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "远程登录（Telnet）对应的端口号是？",
      "options": [
        {
          "id": "A",
          "text": "25"
        },
        {
          "id": "B",
          "text": "23"
        },
        {
          "id": "C",
          "text": "21"
        },
        {
          "id": "D",
          "text": "80"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "Telnet 远程登录服务工作在应用层，传输层默认使用 TCP 23 号端口（FTP 控制端口为 21，SMTP 为 25，HTTP 为 80）。"
    },
    {
      "id": 142,
      "origNo": "学习通单选 21",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "交换机依据以下哪一个信息构建 MAC地址表(    )",
      "options": [
        {
          "id": "A",
          "text": "入站帧的源 MAC 地址"
        },
        {
          "id": "B",
          "text": "入站帧的目的 MAC 地址"
        },
        {
          "id": "C",
          "text": "入站帧的源 IP地址"
        },
        {
          "id": "D",
          "text": "入站帧的目的 IP地址"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "二层交换机通过自学习机制构建 MAC 地址表：每当端口收到一个入站数据帧时，交换机读取帧头中的“源 MAC 地址”并将其与入站端口号、所属 VLAN 记录到 MAC 地址表中。"
    },
    {
      "id": 143,
      "origNo": "学习通单选 22",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "当交换机收到一个目的地址未知单播帧时,将会把该帧(    )",
      "options": [
        {
          "id": "A",
          "text": "丢弃"
        },
        {
          "id": "B",
          "text": "缓存"
        },
        {
          "id": "C",
          "text": "泛洪"
        },
        {
          "id": "D",
          "text": "返回"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "当交换机在 MAC 地址表中查不到数据帧的目的 MAC 地址（未知单播帧）时，会将该帧向同一 VLAN 内除接收端口以外的所有其他活动端口泛洪（Flooding）广播出去。"
    },
    {
      "id": 144,
      "origNo": "学习通单选 23",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "MAC地址由48个二进制位组成,通常用十六进制数字来表示。其中前(    )位十六进制数字由IEEE统一分配给设备制造商",
      "options": [
        {
          "id": "A",
          "text": "4"
        },
        {
          "id": "B",
          "text": "5"
        },
        {
          "id": "C",
          "text": "6"
        },
        {
          "id": "D",
          "text": "7"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "48 位 MAC 地址表示为 12 位十六进制数，其中前 24 位二进制即前 6 位十六进制数为组织唯一标识符（OUI），由 IEEE 统一分配给网卡或设备制造商。"
    },
    {
      "id": 145,
      "origNo": "学习通单选 24",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "下面(    )不是数据链路层的功能",
      "options": [
        {
          "id": "A",
          "text": "物理地址定义"
        },
        {
          "id": "B",
          "text": "网络拓扑结构"
        },
        {
          "id": "C",
          "text": "路由"
        },
        {
          "id": "D",
          "text": "物理介质访问"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "数据链路层负责物理（MAC）地址寻址、成帧、差错检测与物理介质访问控制；跨网段“路由（Routing）”寻址与路径选择属于网络层（第 3 层）的核心功能。"
    },
    {
      "id": 146,
      "origNo": "学习通单选 25",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "大多数企业 LAN 中的双绞线网络电缆使用哪种连接器",
      "options": [
        {
          "id": "A",
          "text": "BNC"
        },
        {
          "id": "B",
          "text": "RJ-11"
        },
        {
          "id": "C",
          "text": "RJ-45"
        },
        {
          "id": "D",
          "text": "F型"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "企业以太网局域网（LAN）中常用的非屏蔽/屏蔽双绞线（UTP/STP）标准采用 8 芯 RJ-45 水晶头连接器（RJ-11 常用于电话线，BNC 用于同轴电缆）。"
    },
    {
      "id": 147,
      "origNo": "学习通单选 26",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "ARP 的主要作用是什么",
      "options": [
        {
          "id": "A",
          "text": "将 URL 转换成 IP 地址"
        },
        {
          "id": "B",
          "text": "将 IPv4 地址解析为 MAC 地址"
        },
        {
          "id": "C",
          "text": "向网络设备提供动态 IP 配置"
        },
        {
          "id": "D",
          "text": "将内部私有地址转换为外部公有地址"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "地址解析协议（ARP）通过局域网广播请求，将已知的目标 IPv4 逻辑地址动态解析为对应的链路层硬件 MAC 地址（域名转 IP 由 DNS 完成，动态分配 IP 由 DHCP 完成，私网转公网由 NAT 完成）。"
    },
    {
      "id": 148,
      "origNo": "学习通单选 27",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "通过二层交换机连接的一组计算机",
      "options": [
        {
          "id": "A",
          "text": "组成一个冲突域，但不是一个广播域"
        },
        {
          "id": "B",
          "text": "组成一个广播域，但不是一个冲突域"
        },
        {
          "id": "C",
          "text": "既是一个冲突域，又是一个广播域"
        },
        {
          "id": "D",
          "text": "既不是冲突域，也不是广播域"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "二层交换机的每个物理端口都是一个独立的冲突域（隔离冲突域），但在未划分不同 VLAN 时所有端口默认同属一个广播域，因此连接的一组计算机组成一个广播域而非一个冲突域。"
    },
    {
      "id": 149,
      "origNo": "学习通单选 28",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "建立虚拟局域网的主要原因之一是",
      "options": [
        {
          "id": "A",
          "text": "将服务器和工作站分离"
        },
        {
          "id": "B",
          "text": "减小广播域，减小广播流量"
        },
        {
          "id": "C",
          "text": "增加广播流量的广播能力"
        },
        {
          "id": "D",
          "text": "提供网段交换能力"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "划分虚拟局域网（VLAN）能够将一个物理交换网络逻辑分割为多个独立的广播域，将广播帧严格限制在各自 VLAN 内部，从而有效缩小广播域范围、抑制广播流量并提升安全性。"
    },
    {
      "id": 150,
      "origNo": "学习通单选 30",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "请问能够在交换机的下列哪个模式使用debug命令 (      )",
      "options": [
        {
          "id": "A",
          "text": "用户模式"
        },
        {
          "id": "B",
          "text": "特权模式"
        },
        {
          "id": "C",
          "text": "全局配置模式"
        },
        {
          "id": "D",
          "text": "接口配置模式"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "在思科交换机或路由器中，`debug` 实时调试诊断命令与 `show` 查看命令一样，默认在特权执行模式（`Switch#`）下直接运行。"
    },
    {
      "id": 151,
      "origNo": "学习通单选 31",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "VLAN有多种划分方法，其中，最常用的是基于（　　）的划分方法。",
      "options": [
        {
          "id": "A",
          "text": "端口"
        },
        {
          "id": "B",
          "text": "IP地址"
        },
        {
          "id": "C",
          "text": "协议类型"
        },
        {
          "id": "D",
          "text": "物理位置"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "VLAN 支持基于端口、MAC 地址、网络层协议或 IP 子网等多种划分方式，其中工程上最常用、配置最直观稳定的是基于交换机物理端口（静态 VLAN）的划分方法。"
    },
    {
      "id": 152,
      "origNo": "学习通单选 34",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "在网络层上实现网络互联的设备是( )。",
      "options": [
        {
          "id": "A",
          "text": "路由器"
        },
        {
          "id": "B",
          "text": "交换机"
        },
        {
          "id": "C",
          "text": "集线器"
        },
        {
          "id": "D",
          "text": "中继器"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "中继器与集线器工作在物理层，二层交换机工作在数据链路层，路由器工作在 OSI 网络层并根据 IP 路由表实现异构或不同网段间的网络互联。"
    },
    {
      "id": 153,
      "origNo": "学习通单选 35",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "Ping向用户提供以下哪些信息",
      "options": [
        {
          "id": "A",
          "text": "从Ping设备发送出去的分组数"
        },
        {
          "id": "B",
          "text": "成功ping请求/应答的平均往返时间"
        },
        {
          "id": "C",
          "text": "a和b"
        },
        {
          "id": "D",
          "text": "以上都不是"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "`ping` 命令基于 ICMP 回显请求与应答报文，执行结果不仅统计已发送、已接收和丢失的分组数量（丢包率），还会给出成功应答分组的最小、最大和平均往返时间（RTT）。",
      "noShuffle": true
    },
    {
      "id": 154,
      "origNo": "学习通单选 36",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在路由器上,使用()命令查看设备当前运行版本。",
      "options": [
        {
          "id": "A",
          "text": "show running-config"
        },
        {
          "id": "B",
          "text": "show software"
        },
        {
          "id": "C",
          "text": "show version"
        },
        {
          "id": "D",
          "text": "show startup-config"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "在路由器特权模式下执行 `show version` 可查看 IOS 系统软件版本、启动映像文件名、硬件型号、内存容量及配置寄存器值（`show running-config` 用于查看当前运行配置）。"
    },
    {
      "id": 155,
      "origNo": "学习通单选 37",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "请描述下面的语句代表开启多少个远程管理连接\nrouter(config)#line vty 0 14",
      "options": [
        {
          "id": "A",
          "text": "1"
        },
        {
          "id": "B",
          "text": "15"
        },
        {
          "id": "C",
          "text": "14"
        },
        {
          "id": "D",
          "text": "16"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "`line vty 0 14` 配置的虚拟终端线路编号从 `0` 连续编号至 `14`（含首尾两端），共计 `14 - 0 + 1 = 15` 个并发远程虚拟终端管理连接。"
    },
    {
      "id": 156,
      "origNo": "学习通单选 38",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "SSH默认使用TCP端口号是()。",
      "options": [
        {
          "id": "A",
          "text": "21"
        },
        {
          "id": "B",
          "text": "22"
        },
        {
          "id": "C",
          "text": "23"
        },
        {
          "id": "D",
          "text": "80"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "SSH（安全外壳协议）提供加密的远程命令行登录传输，默认使用 TCP 22 号端口（21 为 FTP，23 为明文 Telnet，80 为 HTTP）。"
    },
    {
      "id": 157,
      "origNo": "学习通单选 39",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "Telnet协议使用的端口号是()。",
      "options": [
        {
          "id": "A",
          "text": "23"
        },
        {
          "id": "B",
          "text": "25"
        },
        {
          "id": "C",
          "text": "27"
        },
        {
          "id": "D",
          "text": "29"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "Telnet 远程终端协议默认监听并使用 TCP 23 号端口进行明文交互（TCP 25 号端口用于简单邮件传输协议 SMTP）。"
    },
    {
      "id": 158,
      "origNo": "学习通单选 40",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "OSI 哪一层使用面向连接的协议来确保数据的可靠传输",
      "options": [
        {
          "id": "A",
          "text": "应用层"
        },
        {
          "id": "B",
          "text": "表示层"
        },
        {
          "id": "C",
          "text": "会话层"
        },
        {
          "id": "D",
          "text": "传输层"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "OSI 第 4 层即传输层通过面向连接的 TCP 协议（三次握手、序列号确认、滑动窗口与重传机制）提供端到端的可靠数据传输。"
    },
    {
      "id": 159,
      "origNo": "学习通单选 41",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "OSI第 3 层头部包含的哪一项信息可帮助数据传输",
      "options": [
        {
          "id": "A",
          "text": "端口号"
        },
        {
          "id": "B",
          "text": "设备物理地址"
        },
        {
          "id": "C",
          "text": "目的主机逻辑地址"
        },
        {
          "id": "D",
          "text": "虚拟连接标识符"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "OSI 第 3 层（网络层）报文头部封装源和目的主机的逻辑地址（IP 地址）用于跨网段路由寻址；端口号位于第 4 层传输层头部，物理 MAC 地址和虚电路标识位于第 2 层数据链路层头部。"
    },
    {
      "id": 160,
      "origNo": "学习通单选 42",
      "type": "single",
      "score": 0.5,
      "category": "IP 编址与子网划分",
      "stem": "路由器接口分配的 IP 地址为 172.16.192.166,掩码为 255.255.255.248。该 IP 地址属于哪个子网",
      "options": [
        {
          "id": "A",
          "text": "172.16.0.0"
        },
        {
          "id": "B",
          "text": "172.16.192.0"
        },
        {
          "id": "C",
          "text": "172.16.192.128"
        },
        {
          "id": "D",
          "text": "172.16.192.160"
        },
        {
          "id": "E",
          "text": "172.16.192.168"
        },
        {
          "id": "F",
          "text": "172.16.192.176"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "掩码 `255.255.255.248`（`/29`）在第 4 字节借 5 位划分子网，子网块步长为 `256 - 248 = 8`。由 `166 ÷ 8 = 20` 余 `6`、`20 × 8 = 160` 可得，该地址所属子网的网络地址为 `172.16.192.160`（子网范围 `172.16.192.160~167`）。"
    },
    {
      "id": 161,
      "origNo": "学习通单选 43",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "在 TCP/IP 模型的封装过程中,哪一层负责将 IP 报头附加到数据",
      "options": [
        {
          "id": "A",
          "text": "应用层"
        },
        {
          "id": "B",
          "text": "传输层"
        },
        {
          "id": "C",
          "text": "网络层"
        },
        {
          "id": "D",
          "text": "网络接入层"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "在 TCP/IP 四层模型自上而下的封装流程中：传输层添加 TCP/UDP 段头，网络层（网际层）负责将源/目的 IP 地址等组成的 IP 报头封装附加到数据段前形成 IP 数据包。"
    },
    {
      "id": 162,
      "origNo": "学习通单选 44",
      "type": "single",
      "score": 0.5,
      "category": "IP 编址与子网划分",
      "stem": "IPV4地址由多少位组成",
      "options": [
        {
          "id": "A",
          "text": "128"
        },
        {
          "id": "B",
          "text": "64"
        },
        {
          "id": "C",
          "text": "48"
        },
        {
          "id": "D",
          "text": "32"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "IPv4 地址由 32 位二进制数组成，通常采用 4 组点分十进制数表示（MAC 地址为 48 位，IPv6 地址为 128 位）。"
    },
    {
      "id": 163,
      "origNo": "学习通单选 45",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "下面哪一项正确描述了路由协议",
      "options": [
        {
          "id": "A",
          "text": "允许数据包在主机间传送的一种协议"
        },
        {
          "id": "B",
          "text": "定义数据包中域的格式和用法的一种方法"
        },
        {
          "id": "C",
          "text": "通过执行一个算法来完成路由选择的一种协议"
        },
        {
          "id": "D",
          "text": "指定MAC地址和IP地址捆绑的方式和时间的一种协议"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "路由协议（如 RIP、OSPF、EIGRP）是路由器之间交互拓扑/可达性信息并通过特定路由算法计算最优路径以维护路由表的协议；定义数据包字段格式并在主机间被转发的（如 IP）称为被路由协议（可路由协议）。"
    },
    {
      "id": 164,
      "origNo": "学习通单选 46",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "关于距离矢量算法以下哪些是错误的",
      "options": [
        {
          "id": "A",
          "text": "距离矢量算法可以支持无限多个路由器转发"
        },
        {
          "id": "B",
          "text": "距离矢量算法是靠传递路由信息来实现的"
        },
        {
          "id": "C",
          "text": "距离矢量算法依靠跳数作为度量值"
        },
        {
          "id": "D",
          "text": "距离矢量算法的协议只从自己的邻居获得信息"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "距离矢量路由算法存在收敛较慢和无穷计数环路隐患，因此不能支持无限多跳路由器转发（例如 RIP 严格限制最大有效跳数为 15 跳，16 跳即不可达）；其余依靠邻居周期传表、以跳数作度量的描述均符合典型距离矢量特征。"
    },
    {
      "id": 165,
      "origNo": "学习通单选 47",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "在RIP协议中,计算metric值的参数是",
      "options": [
        {
          "id": "A",
          "text": "MTU"
        },
        {
          "id": "B",
          "text": "时延"
        },
        {
          "id": "C",
          "text": "带宽"
        },
        {
          "id": "D",
          "text": "跳数"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "RIP 协议仅采用数据包到达目的网络所经过的路由器跳数（Hop Count）来计算路由度量值（Metric）。"
    },
    {
      "id": 166,
      "origNo": "学习通单选 48",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "以下哪些路由表项需要有网络管理员手动配置",
      "options": [
        {
          "id": "A",
          "text": "静态路由"
        },
        {
          "id": "B",
          "text": "直接路由"
        },
        {
          "id": "C",
          "text": "动态路由"
        },
        {
          "id": "D",
          "text": "以上都不对"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "直连路由在接口配置 IP 并启用后自动生成，动态路由由路由协议自动学习生成，唯有静态路由必须由网络管理员手工输入命令逐条配置。"
    },
    {
      "id": 167,
      "origNo": "学习通单选 49",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "以下不属于动态路由协议的是",
      "options": [
        {
          "id": "A",
          "text": "RIP"
        },
        {
          "id": "B",
          "text": "ICMP"
        },
        {
          "id": "C",
          "text": "EIGRP"
        },
        {
          "id": "D",
          "text": "OSPF"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "RIP、EIGRP 和 OSPF 均为动态路由协议；ICMP（互联网控制报文协议）用于传递差错报告与连通性探测（如 Ping），不属于路由选择协议。"
    },
    {
      "id": 168,
      "origNo": "学习通单选 50",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "在Windows系统中配置网关,类似于在路由器中配置",
      "options": [
        {
          "id": "A",
          "text": "直接路由"
        },
        {
          "id": "B",
          "text": "默认路由"
        },
        {
          "id": "C",
          "text": "动态路由"
        },
        {
          "id": "D",
          "text": "间接路由"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "Windows 主机配置的“默认网关”用于将所有发往非本地子网的流量统一交由网关路由器转发，其寻址作用等同于路由器上的默认路由（缺省路由 `0.0.0.0/0`）。"
    },
    {
      "id": 169,
      "origNo": "学习通单选 51",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "当路由器在路由表中找不到对应路由条目,又没有配置缺省路由时,路由器如何处理数据包",
      "options": [
        {
          "id": "A",
          "text": "向所有接口广播"
        },
        {
          "id": "B",
          "text": "将数据退回给源主机"
        },
        {
          "id": "C",
          "text": "丢弃数据包"
        },
        {
          "id": "D",
          "text": "通知管理员"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "当路由器接收的数据包目的 IP 地址既不匹配路由表中任何明细路由条目、又未配置 `0.0.0.0/0` 缺省路由时，路由器不会广播该三层包，而是直接丢弃数据包（并通常向源端回送 ICMP 目的网络不可达报文）。"
    },
    {
      "id": 170,
      "origNo": "学习通单选 52",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "下列选项中哪个不是动态路由协议类型",
      "options": [
        {
          "id": "A",
          "text": "链路状态"
        },
        {
          "id": "B",
          "text": "默认路由"
        },
        {
          "id": "C",
          "text": "混合"
        },
        {
          "id": "D",
          "text": "距离矢量"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "动态路由协议按算法原理可分为距离矢量（如 RIP）、链路状态（如 OSPF）和混合型/高级距离矢量（如 EIGRP）；“默认路由”是一种具体的全零前缀兜底路由条目而非动态路由协议分类。"
    },
    {
      "id": 171,
      "origNo": "学习通单选 53",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "在路由器中,度量值是指",
      "options": [
        {
          "id": "A",
          "text": "路由算法使用的度量标准"
        },
        {
          "id": "B",
          "text": "一组用于管理网络资源的技术"
        },
        {
          "id": "C",
          "text": "TCP/IP网络中的域间路由选择"
        },
        {
          "id": "D",
          "text": "限制输入/输出速度的服务"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "度量值（Metric）是路由协议算法用来衡量到达目的网络路径优劣的开销计算标准（如跳数、带宽开销 Cost、复合带宽延迟等），同一协议内度量值越小路径越优。"
    },
    {
      "id": 172,
      "origNo": "学习通单选 54",
      "type": "single",
      "score": 0.5,
      "category": "EIGRP 动态路由",
      "stem": "下列哪个协议综合了链路状态和距离矢量路由协议的优点",
      "options": [
        {
          "id": "A",
          "text": "RIP"
        },
        {
          "id": "B",
          "text": "OSPF"
        },
        {
          "id": "C",
          "text": "IGRP"
        },
        {
          "id": "D",
          "text": "EIGRP"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "EIGRP 综合了距离矢量路由协议和链路状态路由协议的优点，通过邻居发现、增量触发更新和 DUAL 弥散更新算法实现毫秒级无环快速收敛。"
    },
    {
      "id": 173,
      "origNo": "学习通单选 55",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "下列哪种情况不适合使用静态路由",
      "options": [
        {
          "id": "A",
          "text": "管理员需要完全控制路由器使用的路由"
        },
        {
          "id": "B",
          "text": "需要为动态熟悉的路由提供一条备份路由"
        },
        {
          "id": "C",
          "text": "需要快速收敛"
        },
        {
          "id": "D",
          "text": "让路由在路由器看来是一个直连路由"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "静态路由无法自动感知链路故障并重算路径，因此不适合拓扑频繁变化、要求自动快速收敛的网络场景；完全掌控路径和配置浮动静态备份路由均是静态路由的典型适用场景。"
    },
    {
      "id": 174,
      "origNo": "学习通单选 56",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "数据转发处理的四个步骤过程是",
      "options": [
        {
          "id": "A",
          "text": "查表-转发-重装-拆包"
        },
        {
          "id": "B",
          "text": "拆包-查表-重装-转发"
        },
        {
          "id": "C",
          "text": "转发-拆包-查表-重装"
        },
        {
          "id": "D",
          "text": "查表-重装-拆包-转发"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "路由器转发三层数据包的标准四步流程为：① 拆包（剥离入站数据链路层帧头并校验）→ ② 查表（提取目的 IP 查询路由表确定出接口与下一跳）→ ③ 重装（重新封装出接口对应的新二层帧头/帧尾并递减 TTL）→ ④ 转发（从出接口发送到物理链路）。"
    },
    {
      "id": 175,
      "origNo": "学习通单选 57",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "管理距离越（ ），可信度越高",
      "options": [
        {
          "id": "A",
          "text": "小"
        },
        {
          "id": "B",
          "text": "大"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "管理距离（Administrative Distance，AD，范围 0~255）用于比较不同路由来源的可信度，AD 数值越小代表该路由来源可信度越高、越优先被装入路由表（如直连 0 > 静态 1 > EIGRP 90 > OSPF 110 > RIP 120）。"
    },
    {
      "id": 176,
      "origNo": "学习通单选 58",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "度量值越（  ），说明该条路径的可信度越高。",
      "options": [
        {
          "id": "A",
          "text": "大"
        },
        {
          "id": "B",
          "text": "小"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "在同一路由协议内部比较去往同一目的网络的多条路径时，度量值（Metric，即路径开销）越小，代表路径代价越低、路径越优。"
    },
    {
      "id": 177,
      "origNo": "学习通单选 59",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "请问能够在路由器的下列哪个模式使用show命令",
      "options": [
        {
          "id": "A",
          "text": "用户模式"
        },
        {
          "id": "B",
          "text": "特权模式"
        },
        {
          "id": "C",
          "text": "全局配置模式"
        },
        {
          "id": "D",
          "text": "接口配置模式"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "在 Cisco IOS 中，各类 `show` 状态与配置查询命令（如 `show running-config`、`show ip route`）标准工作在特权执行模式（`Router#`）下。"
    },
    {
      "id": 178,
      "origNo": "学习通单选 62",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "请问在路由器的下列哪个模式下可以直接使用show命令 (      )",
      "options": [
        {
          "id": "A",
          "text": "用户模式"
        },
        {
          "id": "B",
          "text": "特权模式"
        },
        {
          "id": "C",
          "text": "全局配置模式"
        },
        {
          "id": "D",
          "text": "接口配置模式"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "路由器特权执行模式（`Router#`）可直接输入并运行完整的 `show` 系列查看命令（在全局或接口配置模式下若不加 `do` 前缀无法直接执行大多数特权级 `show` 命令）。"
    },
    {
      "id": 179,
      "origNo": "学习通单选 63",
      "type": "single",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "测试网络连通性的命令是(    )",
      "options": [
        {
          "id": "A",
          "text": "ipconfig"
        },
        {
          "id": "B",
          "text": "route"
        },
        {
          "id": "C",
          "text": "telnet"
        },
        {
          "id": "D",
          "text": "ping"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "`ping` 命令通过发送 ICMP Echo Request 并等待 Echo Reply 来测试两台网络设备之间的 IP 层可达性与连通性。"
    },
    {
      "id": 180,
      "origNo": "学习通单选 64",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "下面哪个不是OSPF协议具有的特点  (       )",
      "options": [
        {
          "id": "A",
          "text": "最多可支持16跳路由器"
        },
        {
          "id": "B",
          "text": "如果网络的拓扑结构发生变化，OSPF 立即发送更新报文"
        },
        {
          "id": "C",
          "text": "算法本身保证了不会生成自环路由"
        },
        {
          "id": "D",
          "text": "区域划分减少了路由更新时占用的网络带宽"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "“最多支持 15/16 跳路由器”是距离矢量协议 RIP 的跳数限制；OSPF 基于链路状态与 Dijkstra（SPF）算法，支持触发更新、无自环、支持多区域划分减少带宽消耗，且没有 16 跳限制。"
    },
    {
      "id": 181,
      "origNo": "学习通单选 69",
      "type": "single",
      "score": 0.5,
      "category": "IP 编址与子网划分",
      "stem": "设某主机的IP地址为200.103.91.133/25，则该PC机所属的网络地址是(    )。",
      "options": [
        {
          "id": "A",
          "text": "200.103.91.0"
        },
        {
          "id": "B",
          "text": "200.103.128.0"
        },
        {
          "id": "C",
          "text": "200.103.91.128"
        },
        {
          "id": "D",
          "text": "200.103.0.0"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "`/25` 对应子网掩码 `255.255.255.128`，第 4 字节前 1 位为子网位（步长 128）。将主机第 4 字节 `133`（`10000101₂`）与 `128`（`10000000₂`）按位与得 `128`，故所属网络地址为 `200.103.91.128`。"
    },
    {
      "id": 182,
      "origNo": "学习通单选 70",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "在因特网中，路由器通常利用以下哪个字段进行路由选择(    )",
      "options": [
        {
          "id": "A",
          "text": "源IP地址"
        },
        {
          "id": "B",
          "text": "目的IP地址"
        },
        {
          "id": "C",
          "text": "源MAC地址"
        },
        {
          "id": "D",
          "text": "目的MAC地址"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "在传统因特网无状态 IP 转发中，路由器提取 IP 数据报头部的“目的 IP 地址”，按最长前缀匹配原则查找路由表以决定下一跳转发方向。"
    },
    {
      "id": 183,
      "origNo": "学习通单选 71",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "使用下列哪一种协议进行远程配置交换机(      )",
      "options": [
        {
          "id": "A",
          "text": "Telnet"
        },
        {
          "id": "B",
          "text": "FTP"
        },
        {
          "id": "C",
          "text": "HTTP"
        },
        {
          "id": "D",
          "text": "ICMP"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "交换机配置管理 VLAN 接口 IP 与 VTY 认证后，管理员可通过网络使用 Telnet（或更安全的 SSH）协议登录命令行界面进行远程交互式配置；FTP 用于文件传输，ICMP 用于连通探测。"
    },
    {
      "id": 184,
      "origNo": "学习通单选 73",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "以下不会在RIP路由表里出现的是: (     )",
      "options": [
        {
          "id": "A",
          "text": "下一跳地址"
        },
        {
          "id": "B",
          "text": "网络地址"
        },
        {
          "id": "C",
          "text": "度量值"
        },
        {
          "id": "D",
          "text": "MAC地址"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "无论静态路由表还是 RIP 动态路由表，均属于三层网络层寻址表，只记录目的网络地址与掩码、度量值（跳数）、管理距离、下一跳 IP 地址及出接口，绝不会包含二层硬件 MAC 地址。"
    },
    {
      "id": 185,
      "origNo": "学习通单选 74",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "当二层交换网络中出现冗余路径时，用什么方法可以阻止环路的产生，提高网络的可靠性(   )。",
      "options": [
        {
          "id": "A",
          "text": "生成树协议"
        },
        {
          "id": "B",
          "text": "水平分割"
        },
        {
          "id": "C",
          "text": "毒性逆转"
        },
        {
          "id": "D",
          "text": "最短路径树"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "二层交换网络部署冗余链路后会产生广播风暴与 MAC 表震荡，运行生成树协议（STP/RSTP/MSTP）可在逻辑上阻塞冗余端口形成无环树形拓扑，并在主链路故障时自动激活备份链路。水平分割与毒性逆转是三层距离矢量路由防环机制。"
    },
    {
      "id": 186,
      "origNo": "学习通单选 75",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "当路由表中有多条目的地址相同的路由信息时，路由器选择(  )的一项作为匹配项。",
      "options": [
        {
          "id": "A",
          "text": "组播聚合"
        },
        {
          "id": "B",
          "text": "路径最短"
        },
        {
          "id": "C",
          "text": "掩码最长"
        },
        {
          "id": "D",
          "text": "跳数最少"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "当路由表中存在多条表项都能匹配同一个目的 IP 地址时，路由器严格遵循“最长前缀匹配（子网掩码最长、前缀位数最多）”原则挑选最精确的那条路由转发。"
    },
    {
      "id": 187,
      "origNo": "学习通单选 76",
      "type": "single",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "NAT可以解决的问题是(     )",
      "options": [
        {
          "id": "A",
          "text": "节省Internet公有地址"
        },
        {
          "id": "B",
          "text": "提高路由器转发性能"
        },
        {
          "id": "C",
          "text": "增强数据传输的安全性"
        },
        {
          "id": "D",
          "text": "防止计算机遭受病毒侵害"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "网络地址转换（NAT/NAPT）允许内部局域网大量主机使用私有 IP 地址并共享少量甚至单个合法公网 IP 访问互联网，核心解决了公有 IPv4 地址枯竭问题。"
    },
    {
      "id": 188,
      "origNo": "学习通单选 77",
      "type": "single",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "下面有关NAT叙述不正确的是(   )",
      "options": [
        {
          "id": "A",
          "text": "NAT是英文”地址转换”的缩写,又称地址翻译"
        },
        {
          "id": "B",
          "text": "NAT用来实现私有地址与公用网络地址之间的转换"
        },
        {
          "id": "C",
          "text": "当内部网络的主机访问外部网络的时候,一定不需要NAT"
        },
        {
          "id": "D",
          "text": "地址转换的提出为解决IP地址紧张的问题提供了一个有效途径"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "内部局域网主机通常配置 RFC 1918 私有 IP 地址，公网路由器不会转发私有地址数据包，因此内网主机访问外部互联网时必须通过边界设备执行 NAT 将私网地址转换为合法公网地址，“一定不需要 NAT”的表述明显错误。"
    },
    {
      "id": 189,
      "origNo": "学习通单选 78",
      "type": "single",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "以下陈述中属于 NAT 的缺点的是()。",
      "options": [
        {
          "id": "A",
          "text": "NAT 节约合法的公网地址"
        },
        {
          "id": "B",
          "text": "NAT 增加了转发延迟"
        },
        {
          "id": "C",
          "text": "NAT 减少了网络重新编址的代价"
        },
        {
          "id": "D",
          "text": "NAT 增加了连接到公共网络的灵活性"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "NAT 设备在转发每个数据包时都需要修改 IP 头部（NAPT 还需修改 TCP/UDP 端口号）并重新计算校验和，因此会增加包转发处理延迟并破坏端到端 IP 透明性；其余三项均为 NAT 的优点。"
    },
    {
      "id": 190,
      "origNo": "学习通单选 79",
      "type": "single",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "某台路由器上配置了如下一条访问列表 (       )\naccess-list 4 permit 172.38.161.1 0.0.0.255\naccess-list 4 deny 172.38.0.0 0.0.255.255\n表示:",
      "options": [
        {
          "id": "A",
          "text": "只禁止源地址为172.38.0.0网段的所有访问"
        },
        {
          "id": "B",
          "text": "只允许目的地址为172.38.0.0网段的所有访问"
        },
        {
          "id": "C",
          "text": "检查源IP地址，禁止172.38.0.0大网段的主机，但允许其中的172.38.161.0小网段上的主机"
        },
        {
          "id": "D",
          "text": "检查目的IP地址，禁止172.38.0.0大网段的主机，但允许其中的172.38.161.0小网段的主机"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "ACL 编号 `4` 属于标准 ACL（`1~99`），只检查数据包的**源 IP 地址**。ACL 按自上而下顺序匹配：第一条先放行 `172.38.161.0/24` 小网段源主机，第二条再拒绝整个 `172.38.0.0/16` 大网段的其余源主机。"
    },
    {
      "id": 191,
      "origNo": "学习通单选 81",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "在RIP协议中，计算度量值的参数是(   )",
      "options": [
        {
          "id": "A",
          "text": "路由跳数"
        },
        {
          "id": "B",
          "text": "带宽"
        },
        {
          "id": "C",
          "text": "时延"
        },
        {
          "id": "D",
          "text": "MTU"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "RIP（路由信息协议）以数据包经过的路由器跳数（Hop Count）作为计算路由度量值的唯一参数。"
    },
    {
      "id": 192,
      "origNo": "学习通单选 82",
      "type": "single",
      "score": 0.5,
      "category": "IP 编址与子网划分",
      "stem": "设某主机的IP地址为172.23.1.133/25，则该PC机所属的网络地址是(    )。",
      "options": [
        {
          "id": "A",
          "text": "172.23.1.192"
        },
        {
          "id": "B",
          "text": "172.23.1.0"
        },
        {
          "id": "C",
          "text": "172.23.1.128"
        },
        {
          "id": "D",
          "text": "172.23.0.0"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "前缀 `/25` 对应掩码 `255.255.255.128`（块大小 128）。第 4 字节 `133` 落在 `128~255` 区间内，与 `128` 按位与运算后得到该子网的网络地址为 `172.23.1.128`。"
    },
    {
      "id": 193,
      "origNo": "学习通单选 83",
      "type": "single",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "某台路由器上配置了如下一条访问列表 (       )\naccess-list 4 permit 212.38.160.1 0.0.0.255\naccess-list 4 deny 212.38.0.0 0.0.255.255\n表示:",
      "options": [
        {
          "id": "A",
          "text": "只禁止源地址为212.38.0.0网段的所有访问"
        },
        {
          "id": "B",
          "text": "只允许目的地址为212.38.0.0网段的所有访问"
        },
        {
          "id": "C",
          "text": "检查源IP地址，禁止212.38.0.0大网段的主机，但允许其中的212.38.160.0小网段上的主机"
        },
        {
          "id": "D",
          "text": "检查目的IP地址，禁止212.38.0.0大网段的主机，但允许其中的212.38.160.0小网段的主机"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "`access-list 4` 为标准访问控制列表（`1~99`），仅依据**源 IP 地址**过滤：按顺序匹配先允许 `212.38.160.0/24` 子网的源主机通过，随后拒绝 `212.38.0.0/16` 大网段内的其他所有源主机。"
    },
    {
      "id": 194,
      "origNo": "学习通单选 85",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在路由器上，应该使用命令(   )来查看路由表",
      "options": [
        {
          "id": "A",
          "text": "show ip path"
        },
        {
          "id": "B",
          "text": "show  ip route"
        },
        {
          "id": "C",
          "text": "show interface"
        },
        {
          "id": "D",
          "text": "show current-configuration"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "在 Cisco IOS 路由器或三层交换机上，查看当前 IP 路由表条目的标准命令是 `show ip route`。"
    },
    {
      "id": 195,
      "origNo": "学习通单选 86",
      "type": "single",
      "score": 0.5,
      "category": "VLAN 间路由与三层交换",
      "stem": "在三层交换机上开启路由功能的命令是?",
      "options": [
        {
          "id": "A",
          "text": "router"
        },
        {
          "id": "B",
          "text": "ip router"
        },
        {
          "id": "C",
          "text": "ip routing"
        },
        {
          "id": "D",
          "text": "no switch"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "思科三层交换机默认仅开启二层交换功能，必须在全局配置模式下执行 `ip routing` 命令，才能开启三层 IP 路由转发功能以支持 SVI 跨 VLAN 路由。"
    },
    {
      "id": 196,
      "origNo": "学习通单选 88",
      "type": "single",
      "score": 0.5,
      "category": "IP 编址与子网划分",
      "stem": "目前网络设备的MAC地址由(   )位二进制数字构成，IPv4地址由（ ）位二进制数字构成.",
      "options": [
        {
          "id": "A",
          "text": "48，16"
        },
        {
          "id": "B",
          "text": "64，32"
        },
        {
          "id": "C",
          "text": "48，32"
        },
        {
          "id": "D",
          "text": "48，48"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "标准以太网硬件 MAC 地址固定由 48 位二进制数构成（6 字节），IPv4 逻辑地址固定由 32 位二进制数构成（4 字节）。"
    },
    {
      "id": 197,
      "origNo": "学习通配置单选 433-1",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "新交换机首次上电、尚未配置任何IP地址时，最适合采用的配置方式是（ ）。",
      "options": [
        {
          "id": "A",
          "text": "通过Telnet远程配置"
        },
        {
          "id": "B",
          "text": "通过Console口本地配置"
        },
        {
          "id": "C",
          "text": "通过SSH远程配置"
        },
        {
          "id": "D",
          "text": "通过Web网管配置"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "全新出厂、尚未配置任何管理 IP 地址与 VTY 认证的交换机无法通过网络进行 Telnet、SSH 或 Web 远程连接，首次初始化配置必须使用控制线通过本地 Console 控制台端口完成。"
    },
    {
      "id": 198,
      "origNo": "学习通单选 109",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "路由器启动时访问不同类型存储器的先后顺序是:( )",
      "options": [
        {
          "id": "A",
          "text": "ROM->FLASH->NVRAM"
        },
        {
          "id": "B",
          "text": "FLASH->ROM->NVRAM"
        },
        {
          "id": "C",
          "text": "ROM->NVRAM->FLASH"
        },
        {
          "id": "D",
          "text": "FLASH->NVRAM->ROM"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "思科路由器加电启动顺序为：① 首先执行只读存储器 `ROM` 中的 Bootstrap 自检与引导程序 → ② 从闪存 `FLASH` 中查找并解压加载 IOS 操作系统镜像 → ③ 从非易失性存储器 `NVRAM` 中读取 `startup-config` 启动配置文件（即 `ROM->FLASH->NVRAM`）。"
    },
    {
      "id": 199,
      "origNo": "学习通单选 116",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "以下关于以太网交换机的说法哪些是正确的?  (    )",
      "options": [
        {
          "id": "A",
          "text": "以太网交换机是一种工作在网络层的设备"
        },
        {
          "id": "B",
          "text": "以太网交换机最基本的工作原理就是802.1D"
        },
        {
          "id": "C",
          "text": "生成树协议解决了以太网交换机组建虚拟私有网的需求"
        },
        {
          "id": "D",
          "text": "使用以太网交换机可以隔离冲突域"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "传统二层以太网交换机工作在数据链路层，其每个端口独立构成一个冲突域，因此使用交换机可有效隔离冲突域（但不划分 VLAN 时不能隔离广播域；802.1D 是生成树防环标准而非虚拟私有网 VPN 技术）。"
    },
    {
      "id": 200,
      "origNo": "学习通单选 182",
      "type": "single",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "在路由与交换技术中，若要实现企业网络内部终端通过单一公网IP访问外部互联网，且需对外隐藏内部网络拓扑，应配置以下哪项功能？",
      "options": [
        {
          "id": "A",
          "text": "静态路由"
        },
        {
          "id": "B",
          "text": "网络地址转换（NAT）"
        },
        {
          "id": "C",
          "text": "VLAN划分"
        },
        {
          "id": "D",
          "text": "OSPF路由协议"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "网络地址转换（NAT/PAT）在企业出口路由器上将内网终端的私有源 IP 和端口映射为单一公网 IP 的不同端口访问外网，既节约公网 IP，又对外隐藏了企业内部真实网络拓扑与主机地址。"
    },
    {
      "id": 201,
      "origNo": "学习通单选 183",
      "type": "single",
      "score": 0.5,
      "category": "VLAN 间路由与三层交换",
      "stem": "在三层交换机配置中，若要实现不同VLAN之间的终端互通，需开启三层交换机的哪项核心功能？",
      "options": [
        {
          "id": "A",
          "text": "VLAN Trunk"
        },
        {
          "id": "B",
          "text": "静态ARP绑定"
        },
        {
          "id": "C",
          "text": "IP路由转发"
        },
        {
          "id": "D",
          "text": "端口聚合"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "三层交换机实现跨 VLAN 终端互通，除了为各 VLAN 创建 SVI 网关接口外，核心前提是必须开启三层“IP 路由转发”（`ip routing`）功能。"
    },
    {
      "id": 202,
      "origNo": "学习通单选 184",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "在路由器动态路由协议配置中，若要求路由收敛速度快且适合小型到中型企业网络，应选择以下哪种路由协议？",
      "options": [
        {
          "id": "A",
          "text": "RIP v2"
        },
        {
          "id": "B",
          "text": "BGP"
        },
        {
          "id": "C",
          "text": "IS-IS"
        },
        {
          "id": "D",
          "text": "OSPF v3"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "“要求路由收敛速度快”直接排除了慢收敛的距离矢量协议 RIP v2；BGP 用于自治系统间（ISP/大型城域互联），IS-IS 主要用于大型运营商骨干网；OSPF（包括支持 IPv6/现代园区网的 OSPF v3）基于链路状态与触发更新，收敛速度快且非常适合中小型至大型企业网。"
    },
    {
      "id": 203,
      "origNo": "学习通单选 185",
      "type": "single",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "在网络安全出口配置中，若需限制内部终端访问特定外部恶意网站，最适合采用以下哪种技术实现？",
      "options": [
        {
          "id": "A",
          "text": "端口映射"
        },
        {
          "id": "B",
          "text": "访问控制列表（ACL）"
        },
        {
          "id": "C",
          "text": "DHCP地址池"
        },
        {
          "id": "D",
          "text": "VLAN间路由"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "在企业网络安全出口上配置访问控制列表（ACL），可根据源/目的 IP 地址、协议及端口号精确匹配并拒绝（`deny`）内部终端发往特定外部恶意 IP 网段的访问流量。"
    },
    {
      "id": 204,
      "origNo": "学习通单选 186",
      "type": "single",
      "score": 0.5,
      "category": "生成树与链路聚合",
      "stem": "在交换网络中，若需将多个交换机的端口捆绑为一条逻辑链路以提升带宽并实现冗余备份，应配置以下哪项技术？",
      "options": [
        {
          "id": "A",
          "text": "生成树协议（STP）"
        },
        {
          "id": "B",
          "text": "虚拟局域网（VLAN）"
        },
        {
          "id": "C",
          "text": "链路聚合（LACP）"
        },
        {
          "id": "D",
          "text": "静态路由"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "链路聚合（如 IEEE 802.3ad LACP / EtherChannel）可将两台交换机之间的多条同速物理链路捆绑为一条高带宽逻辑链路，实现流量负载均衡与成员链路故障自动冗余切换。"
    },
    {
      "id": 205,
      "origNo": "学习通单选 187",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "在STP（生成树协议）中，根桥（Root Bridge）的选举依据是什么？",
      "options": [
        {
          "id": "A",
          "text": "桥优先级最小的交换机"
        },
        {
          "id": "B",
          "text": "桥优先级最大的交换机"
        },
        {
          "id": "C",
          "text": "MAC地址最大的交换机"
        },
        {
          "id": "D",
          "text": "端口数量最多的交换机"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "STP 通过比较桥 ID（Bridge ID = 16 位桥优先级 + 48 位背板 MAC 地址）选举根桥，规则为**数值越小越优先**：首先选桥优先级最小的交换机；若优先级相同，再选 MAC 地址最小的交换机。"
    },
    {
      "id": 206,
      "origNo": "学习通单选 188",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "在STP中，非根桥上选举根端口（Root Port）时，以下哪一项是首先比较的参数？",
      "options": [
        {
          "id": "A",
          "text": "到达根桥的路径开销"
        },
        {
          "id": "B",
          "text": "发送者的桥ID"
        },
        {
          "id": "C",
          "text": "发送者的端口ID"
        },
        {
          "id": "D",
          "text": "接收者的端口ID"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "非根交换机选举唯一根端口（Root Port）的四步比较顺序依次为：① **到达根桥的累计根路径开销（Root Path Cost）最小** → ② 对端发送者桥 ID 最小 → ③ 对端发送者端口 ID 最小 → ④ 本端接收端口 ID 最小。"
    },
    {
      "id": 207,
      "origNo": "学习通单选 189",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "STP中端口从阻塞状态到转发状态，通常需要经过的中间状态顺序是？",
      "options": [
        {
          "id": "A",
          "text": "阻塞→侦听→学习→转发"
        },
        {
          "id": "B",
          "text": "阻塞→学习→侦听→转发"
        },
        {
          "id": "C",
          "text": "阻塞→转发→学习→侦听"
        },
        {
          "id": "D",
          "text": "阻塞→侦听→转发→学习"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "传统 IEEE 802.1D STP 端口从阻塞到进入正常数据转发，必须依次经历：`阻塞（Blocking）→ 侦听（Listening，15s 选角色）→ 学习（Learning，15s 学 MAC 不转帧）→ 转发（Forwarding）`，防止临时环路。"
    },
    {
      "id": 208,
      "origNo": "学习通单选 190",
      "type": "single",
      "score": 0.5,
      "category": "生成树与链路聚合",
      "stem": "链路聚合（Link Aggregation）的主要作用是？",
      "options": [
        {
          "id": "A",
          "text": "增加带宽并提供链路冗余"
        },
        {
          "id": "B",
          "text": "替代STP消除环路"
        },
        {
          "id": "C",
          "text": "实现不同VLAN间路由"
        },
        {
          "id": "D",
          "text": "防止MAC地址表溢出"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "链路聚合（Link Aggregation）将多条物理以太网端口聚合成单一逻辑通道，核心作用是在成倍增加链路带宽的同时提供成员链路级冗余容错备份。"
    },
    {
      "id": 209,
      "origNo": "学习通单选 191",
      "type": "single",
      "score": 0.5,
      "category": "生成树与链路聚合",
      "stem": "在华为交换机上配置链路聚合时，以下哪个命令用于创建Eth-Trunk接口？",
      "options": [
        {
          "id": "A",
          "text": "interface Eth-Trunk 1"
        },
        {
          "id": "B",
          "text": "interface GigabitEthernet 0/0/1"
        },
        {
          "id": "C",
          "text": "link-aggregation 1"
        },
        {
          "id": "D",
          "text": "port link-type trunk"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "在华为 VRP 交换机上配置链路聚合时，使用 `interface Eth-Trunk <编号>`（如 `interface Eth-Trunk 1`）命令创建并进入 Eth-Trunk 逻辑聚合接口视图。"
    },
    {
      "id": 210,
      "origNo": "学习通单选 192",
      "type": "single",
      "score": 0.5,
      "category": "交换机端口安全",
      "stem": "交换机端口安全功能中，限制端口学习MAC地址数量的主要目的是？",
      "options": [
        {
          "id": "A",
          "text": "防止MAC地址表溢出攻击"
        },
        {
          "id": "B",
          "text": "提高端口转发速率"
        },
        {
          "id": "C",
          "text": "实现VLAN间通信"
        },
        {
          "id": "D",
          "text": "自动协商双工模式"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "黑客常通过伪造海量随机源 MAC 地址发送数据帧来填满交换机 CAM 表（MAC 地址表溢出/泛洪攻击），使交换机退化为集线器广播流量；开启端口安全限制单端口最大允许学习的 MAC 数量即可有效防御该攻击。"
    },
    {
      "id": 211,
      "origNo": "学习通单选 193",
      "type": "single",
      "score": 0.5,
      "category": "交换机端口安全",
      "stem": "当端口安全配置为sticky MAC地址时，其特点是？",
      "options": [
        {
          "id": "A",
          "text": "动态学习的MAC地址会转换为安全MAC地址并保存"
        },
        {
          "id": "B",
          "text": "仅允许手工配置的MAC地址通过"
        },
        {
          "id": "C",
          "text": "禁止所有MAC地址通过"
        },
        {
          "id": "D",
          "text": "每次重启后必须重新学习"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "配置粘滞安全 MAC 地址（`switchport port-security mac-address sticky`）后，端口会将动态学习到的合法主机 MAC 地址自动转换为粘滞安全 MAC 条目写入 `running-config`，保存配置后重启依然保留无需重配。"
    },
    {
      "id": 212,
      "origNo": "学习通单选 194",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "STP中BPDU报文默认每多长时间发送一次？",
      "options": [
        {
          "id": "A",
          "text": "2秒"
        },
        {
          "id": "B",
          "text": "5秒"
        },
        {
          "id": "C",
          "text": "10秒"
        },
        {
          "id": "D",
          "text": "30秒"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "在 IEEE 802.1D 生成树协议默认计时器中，根桥周期性发送配置 BPDU 报文的间隔（Hello Time）默认为 2 秒（转发延迟 Forward Delay 默认 15 秒，最大老化时间 Max Age 默认 20 秒）。"
    },
    {
      "id": 213,
      "origNo": "学习通单选 195",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "在一个运行STP的二层网络中，有三台交换机SW1、SW2、SW3。SW1的桥优先级为32768，MAC地址为00:00:00:00:00:01；SW2的桥优先级为32768，MAC地址为00:00:00:00:00:02；SW3的桥优先级为4096，MAC地址为00:00:00:00:00:03。根桥是哪台交换机？",
      "options": [
        {
          "id": "A",
          "text": "SW1"
        },
        {
          "id": "B",
          "text": "SW2"
        },
        {
          "id": "C",
          "text": "SW3"
        },
        {
          "id": "D",
          "text": "无法确定，需要更多信息"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "STP 根桥选举优先比较桥优先级（数值越小越优先）：`SW3` 的桥优先级为 `4096`，远小于 `SW1` 和 `SW2` 的默认优先级 `32768`，因此无需比较 MAC 地址即可直接确定 `SW3` 当选根桥。"
    },
    {
      "id": 214,
      "origNo": "学习通单选 196",
      "type": "single",
      "score": 0.5,
      "category": "生成树与链路聚合",
      "stem": "两台交换机之间通过4条物理链路进行链路聚合。若采用LACP动态聚合模式，且其中一条成员链路发生故障，下列描述正确的是？",
      "options": [
        {
          "id": "A",
          "text": "整个聚合组会立即断开，所有流量中断"
        },
        {
          "id": "B",
          "text": "剩余3条链路继续转发流量，聚合组带宽相应降低"
        },
        {
          "id": "C",
          "text": "LACP会重新协商，但必须所有链路正常才能转发"
        },
        {
          "id": "D",
          "text": "故障链路会自动被替换为新的物理链路"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "LACP 链路聚合具备成员级高可用冗余能力：4 条成员物理链路中若有 1 条发生故障，聚合逻辑接口不会中断，流量会毫秒级自动重分布到剩余 3 条正常链路上继续转发，聚合总带宽相应降为 3 条之和。"
    },
    {
      "id": 215,
      "origNo": "学习通单选 197",
      "type": "single",
      "score": 0.5,
      "category": "交换机端口安全",
      "stem": "管理员在交换机端口上配置了端口安全，将某个MAC地址静态绑定到该端口。当该端口收到源MAC地址为绑定MAC的数据帧时，交换机的处理方式是？",
      "options": [
        {
          "id": "A",
          "text": "丢弃该帧并告警"
        },
        {
          "id": "B",
          "text": "正常转发该帧"
        },
        {
          "id": "C",
          "text": "关闭该端口"
        },
        {
          "id": "D",
          "text": "将MAC地址重新学习到其他端口"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "端口静态绑定了合法主机的安全 MAC 地址后，当收到源 MAC **正是该已绑定安全 MAC** 的合法数据帧时，完全符合安全策略，交换机会**正常查表转发该帧**；只有收到未绑定的非法源 MAC 或超额源 MAC 时才会触发违规动作。"
    },
    {
      "id": 216,
      "origNo": "学习通单选 198",
      "type": "single",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "STP中，BPDU（桥协议数据单元）默认每隔多长时间发送一次？",
      "options": [
        {
          "id": "A",
          "text": "1秒"
        },
        {
          "id": "B",
          "text": "2秒"
        },
        {
          "id": "C",
          "text": "5秒"
        },
        {
          "id": "D",
          "text": "10秒"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "STP 协议默认 Hello Time 为 2 秒，即根桥每隔 2 秒向网络发送一次配置 BPDU（桥协议数据单元）以维护生成树拓扑状态。"
    },
    {
      "id": 217,
      "origNo": "学习通单选 199",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在路由器CLI中，从用户模式进入特权模式应输入的命令是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "enable"
        },
        {
          "id": "B",
          "text": "configure terminal"
        },
        {
          "id": "C",
          "text": "login"
        },
        {
          "id": "D",
          "text": "terminal monitor"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "在路由器 CLI 用户模式（`Router>`）下输入 `enable` 即可进入特权执行模式（`Router#`）；`configure terminal` 是在特权模式下进入全局配置模式的命令。"
    },
    {
      "id": 218,
      "origNo": "学习通单选 200",
      "type": "single",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "路由器配置完成后，为防止断电或重启后配置丢失，应执行的保存命令是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "copy running-config startup-config"
        },
        {
          "id": "B",
          "text": "copy startup-config running-config"
        },
        {
          "id": "C",
          "text": "erase startup-config"
        },
        {
          "id": "D",
          "text": "reload"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "当前生效的 `running-config` 保存在易失性内存 RAM 中，执行 `copy running-config startup-config`（或 `write memory`）可将其保存到非易失性存储器 NVRAM 中，防止断电重启后丢失。"
    },
    {
      "id": 219,
      "origNo": "学习通单选 201",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "路由器接口配置IP地址并执行no shutdown后自动生成、管理距离为0的路由是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "静态路由"
        },
        {
          "id": "B",
          "text": "默认路由"
        },
        {
          "id": "C",
          "text": "直连路由"
        },
        {
          "id": "D",
          "text": "RIP路由"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "路由器物理接口配置合法 IP 地址并执行 `no shutdown` 处于双 UP 状态后，路由表会自动生成对应网段的**直连路由（代码 `C`）**，其默认管理距离（AD）为 `0`，可信度最高。"
    },
    {
      "id": 220,
      "origNo": "学习通单选 202",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "某路由器配置命令ip route 192.168.2.0 255.255.255.0 10.0.12.2中，10.0.12.2表示（        ）。",
      "options": [
        {
          "id": "A",
          "text": "出接口"
        },
        {
          "id": "B",
          "text": "下一跳IP地址"
        },
        {
          "id": "C",
          "text": "源IP地址"
        },
        {
          "id": "D",
          "text": "度量值"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "静态路由命令语法为 `ip route <目的网络> <子网掩码> <下一跳IP地址|出接口>`，因此 `192.168.2.0 255.255.255.0` 之后的 `10.0.12.2` 表示到达目的网络的**下一跳路由器接口 IP 地址**。"
    },
    {
      "id": 221,
      "origNo": "学习通单选 203",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "RIP 协议以跳数作为度量值，其最大有效跳数及表示网络不可达的跳数分别是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "15 和 16"
        },
        {
          "id": "B",
          "text": "16 和 15"
        },
        {
          "id": "C",
          "text": "15 和 255"
        },
        {
          "id": "D",
          "text": "255 和 16"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "RIP 协议规定的最大有效可达跳数为 `15` 跳，并将 `16` 跳定义为无穷大（即目标网络不可达）。"
    },
    {
      "id": 222,
      "origNo": "学习通单选 204",
      "type": "single",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "某企业内网只有一个出口连接运营商，为简化路由表配置，通常在出口路由器上配置（        ）。",
      "options": [
        {
          "id": "A",
          "text": "静态 NAT"
        },
        {
          "id": "B",
          "text": "Trunk 中继"
        },
        {
          "id": "C",
          "text": "端口安全"
        },
        {
          "id": "D",
          "text": "默认路由"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "对于仅有一个上联出口连接运营商（末节网络 Stub Network）的企业出口路由器，无需维护庞大的互联网全量路由表，只需配置一条指向运营商下一跳的**默认路由（`0.0.0.0 0.0.0.0`）**即可简洁高效地转发所有外网流量。"
    },
    {
      "id": 223,
      "origNo": "学习通单选 205",
      "type": "single",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "RIP 为防止路由环路采用了多种机制，其中“从某个接口学到的路由不再从该接口发送回去”指的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "触发更新"
        },
        {
          "id": "B",
          "text": "水平分割"
        },
        {
          "id": "C",
          "text": "路由毒化"
        },
        {
          "id": "D",
          "text": "抑制计时器"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "“从某个接口学习到的路由信息，绝不再从该同一接口发送回邻居”正是距离矢量协议经典的**水平分割（Split Horizon）**防环原则。"
    },
    {
      "id": 224,
      "origNo": "学习通单选 206",
      "type": "single",
      "score": 0.5,
      "category": "EIGRP 动态路由",
      "stem": "EIGRP 通过 DUAL 算法计算无环的最优路径，其拓扑表中保存的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "到达各目标网络的所有可行路径"
        },
        {
          "id": "B",
          "text": "仅最优路径"
        },
        {
          "id": "C",
          "text": "仅直连路由"
        },
        {
          "id": "D",
          "text": "邻居设备的 MAC 地址表"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "EIGRP 维护三张表：邻居表存直连邻居，**拓扑表（Topology Table）保存从邻居学到的到达各目标网络的所有可行路径（含最优后继 Successor 与备份可行后继 Feasible Successor）**，而路由表仅安装当前最优路径。"
    },
    {
      "id": 225,
      "origNo": "学习通单选 207",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "下列关于OSPF区域的说法，正确的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "骨干区域编号为Area 0，非骨干区域应与骨干区域相连"
        },
        {
          "id": "B",
          "text": "所有区域都可以独立存在，无需连接骨干区域"
        },
        {
          "id": "C",
          "text": "一个OSPF进程只能包含一个区域"
        },
        {
          "id": "D",
          "text": "划分区域会增大链路状态数据库的规模和SPF计算量"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "OSPF 采用两层分级区域架构：区域 `0`（`Area 0`）为骨干区域，其他所有常规非骨干区域必须直接（或特殊情况下通过虚链路）与骨干区域 `Area 0` 相连以汇总交互区域间路由，从而缩小单区域 LSDB 规模与 SPF 计算开销。"
    },
    {
      "id": 226,
      "origNo": "学习通单选 208",
      "type": "single",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "在运行不同路由协议的边界路由器上配置路由重分布时，下列做法正确的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "重分布后两种协议的度量值会自动保持一致"
        },
        {
          "id": "B",
          "text": "一台路由器只能运行一种路由协议，不能进行重分布"
        },
        {
          "id": "C",
          "text": "重分布只能将静态路由引入动态路由协议"
        },
        {
          "id": "D",
          "text": "重分布时需要指定种子度量，否则外部路由可能因度量不可达而无法发布"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "不同路由协议的度量值体系完全不同（如跳数 vs 带宽开销），在边界路由器（ASBR）执行路由重分布时度量值不会自动转换：重分布进 RIP 或 EIGRP 时默认种子度量为无穷大，必须显式指定种子度量（`metric`），重分布进 OSPF 时需关注 `subnets` 参数。"
    },
    {
      "id": 227,
      "origNo": "学习通单选 209",
      "type": "single",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "下列关于VLAN和Trunk的说法，正确的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "每个VLAN是一个广播域，不同VLAN默认可以直接二层互通"
        },
        {
          "id": "B",
          "text": "Trunk链路上传输多个VLAN的流量，本征VLAN的帧通常不打802.1Q标记"
        },
        {
          "id": "C",
          "text": "Access端口可以同时传输多个VLAN的带标记帧"
        },
        {
          "id": "D",
          "text": "VLAN只能按物理端口划分，不能按MAC地址或IP子网划分"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "每个 VLAN 对应一个独立广播域，不同 VLAN 默认二层隔离；Trunk 中继链路通过 IEEE 802.1Q 标签承载多个 VLAN 流量，其中属于**本征 VLAN（Native VLAN，默认 VLAN 1）**的数据帧在 Trunk 上默认不打 802.1Q 标记传输。"
    },
    {
      "id": 228,
      "origNo": "学习通单选 210",
      "type": "single",
      "score": 0.5,
      "category": "VLAN 间路由与三层交换",
      "stem": "实现不同VLAN之间通信时，下列关于单臂路由和三层交换的说法，错误的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "单臂路由在路由器子接口上使用encapsulation dot1Q封装VLAN标签"
        },
        {
          "id": "B",
          "text": "三层交换机通过SVI（交换虚拟接口）作为各VLAN的网关"
        },
        {
          "id": "C",
          "text": "三层交换机需先执行ip routing开启路由功能"
        },
        {
          "id": "D",
          "text": "单臂路由的物理接口必须配置多个IP地址，且不能使用子接口"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "单臂路由的核心原理正是只使用路由器的**一个物理接口**（不配 IP、仅 `no shutdown`），通过在其下划分多个逻辑**子接口**（如 `f0/0.10`、`f0/0.20`）分别封装 `dot1Q` 并配置各 VLAN 网关 IP；因此“物理接口必须配多个 IP 且不能使用子接口”的说法完全错误。"
    },
    {
      "id": 229,
      "origNo": "学习通单选 211",
      "type": "single",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "下列关于 ACL 的说法，错误的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "标准 ACL 编号为 1~99，只检查源 IP 地址"
        },
        {
          "id": "B",
          "text": "扩展 ACL 可检查源/目的 IP、协议及 TCP/UDP 端口号"
        },
        {
          "id": "C",
          "text": "标准 ACL 应尽量靠近源放置，扩展 ACL 应尽量靠近目的放置"
        },
        {
          "id": "D",
          "text": "ACL 按条目顺序自上而下匹配，末尾隐含 deny any"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "ACL 放置黄金法则：**标准 ACL** 仅检查源 IP，若放在靠近源端会误阻断该源访问其他合法网络，故应**尽量靠近目的端**放置；**扩展 ACL** 能精准匹配源/目的 IP、协议与端口，应**尽量靠近源端**放置以尽早拦截非法流量、节省骨干带宽。原命题将两者位置完全颠倒，故该项错误。"
    },
    {
      "id": 230,
      "origNo": "学习通单选 212",
      "type": "single",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "内网仅有一个公网 IP 地址，希望多台内网主机同时访问 Internet，应采用的 NAT 方式是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "静态 NAT"
        },
        {
          "id": "B",
          "text": "动态 NAT"
        },
        {
          "id": "C",
          "text": "基于端口的 NAT（PAT/NAT 过载）"
        },
        {
          "id": "D",
          "text": "端口转发"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "当内网仅拥有一个合法公网 IP 而需支持多台私网主机并发访问互联网时，必须采用**基于端口的 NAT（PAT / NAPT / NAT 过载 `overload`）**，通过不同传输层源端口号区分不同内网会话。"
    },
    {
      "id": 231,
      "origNo": "学习通单选 213",
      "type": "single",
      "score": 0.5,
      "category": "生成树与链路聚合",
      "stem": "下列关于交换网络可靠性与安全技术的说法，正确的是（        ）。",
      "options": [
        {
          "id": "A",
          "text": "STP 通过阻塞冗余端口防止二层环路，被阻塞端口不转发用户数据，但仍可处理 BPDU"
        },
        {
          "id": "B",
          "text": "EtherChannel 最多可将 4 个物理端口聚合为一个逻辑链路"
        },
        {
          "id": "C",
          "text": "端口安全违规模式 Restrict 会立即将端口置为 error-disabled 状态"
        },
        {
          "id": "D",
          "text": "链路聚合要求各成员端口的速率、双工模式和 VLAN 配置可以不一致"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "STP 阻塞冗余端口后，该端口不转发也不学习普通用户数据帧以消除环路，但仍持续接收和处理 BPDU 报文以便感知拓扑故障；EtherChannel 最多可聚合 8 个活动端口且要求成员口速率、双工与 VLAN 一致，使端口进入 `err-disabled` 的违规模式是 `Shutdown` 而非 `Restrict`。"
    },
    {
      "id": 232,
      "origNo": "学习通单选 214",
      "type": "single",
      "score": 0.5,
      "category": "VLAN 间路由与三层交换",
      "stem": "三层交换机，我们想实现跨vlan的互通需要使用什么技术？",
      "options": [
        {
          "id": "A",
          "text": "生成树"
        },
        {
          "id": "B",
          "text": "FTP"
        },
        {
          "id": "C",
          "text": "SVI"
        },
        {
          "id": "D",
          "text": "链路聚合"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "三层交换机开启 `ip routing` 后，通过在内部为每个 VLAN 创建对应的 **SVI（Switch Virtual Interface，交换虚拟接口 `interface vlan <id>`）**并配置网关 IP，即可通过硬件线速转发实现跨 VLAN 互通。"
    },
    {
      "id": 233,
      "origNo": "学习通多选 333",
      "type": "multiple",
      "score": 1.0,
      "category": "OSPF 动态路由",
      "stem": "关于OSPF协议的特性，下列说法正确的有哪些？",
      "options": [
        {
          "id": "A",
          "text": "OSPF是一种链路状态路由协议"
        },
        {
          "id": "B",
          "text": "OSPF使用Dijkstra算法计算最短路径"
        },
        {
          "id": "C",
          "text": "OSPF只能在一个自治系统内运行"
        },
        {
          "id": "D",
          "text": "OSPF不支持VLSM"
        },
        {
          "id": "E",
          "text": "OSPF使用组播地址发送更新信息"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "E"
      ],
      "explanation": "OSPF 是在单个自治系统（AS）内部运行的链路状态内部网关协议（IGP），采用 Dijkstra（SPF）算法计算无环最短路径树，携带掩码支持 VLSM/CIDR，并使用组播地址（`224.0.0.5` / `224.0.0.6`）发送协议更新报文；“不支持 VLSM”显然错误。"
    },
    {
      "id": 234,
      "origNo": "学习通多选 334",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与静态路由",
      "stem": "在路由器配置中，关于静态路由的说法，哪些是正确的？",
      "options": [
        {
          "id": "A",
          "text": "静态路由由管理员手动配置"
        },
        {
          "id": "B",
          "text": "静态路由适用于大型网络"
        },
        {
          "id": "C",
          "text": "静态路由不会自动更新"
        },
        {
          "id": "D",
          "text": "静态路由优先级高于动态路由"
        },
        {
          "id": "E",
          "text": "静态路由适合拓扑频繁变化的网络"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "静态路由由网络管理员手动配置，拓扑变化时不会自动更新（适合小型稳定网络，不适合大型或拓扑频繁变化的网络），其默认管理距离为 `1`，可信度优先级高于常见动态路由协议（EIGRP 90 / OSPF 110 / RIP 120）。"
    },
    {
      "id": 235,
      "origNo": "学习通多选 335",
      "type": "multiple",
      "score": 1.0,
      "category": "RIP 动态路由",
      "stem": "在路由器上配置RIP协议时，下列哪些命令是正确的？",
      "options": [
        {
          "id": "A",
          "text": "router rip"
        },
        {
          "id": "B",
          "text": "network 192.168.1.0"
        },
        {
          "id": "C",
          "text": "version 2"
        },
        {
          "id": "D",
          "text": "default-information originate"
        },
        {
          "id": "E",
          "text": "neighbor 192.168.1.1"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "在思科路由器上配置 RIPv2 的标准有效命令包括：`router rip`（进入 RIP 进程）、`version 2`（启用无类版本 2）、`network <主类网络号>`（宣告直连网段）以及 `default-information originate`（向 RIP 域内下发默认路由）；标准 RIP 通过广播/组播 `224.0.0.9` 自动交互更新而非通过常规 `neighbor` 建立邻接。"
    },
    {
      "id": 236,
      "origNo": "学习通多选 336",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与静态路由",
      "stem": "以下哪些是静态路由的特点？",
      "options": [
        {
          "id": "A",
          "text": "需要手动配置。"
        },
        {
          "id": "B",
          "text": "适用于小型网络。"
        },
        {
          "id": "C",
          "text": "能够自动适应网络拓扑变化。"
        },
        {
          "id": "D",
          "text": "管理距离为1。"
        },
        {
          "id": "E",
          "text": "优先级低于动态路由。"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "静态路由需要管理员手动配置、开销极低、适用于小型或末节稳定网络，在 Cisco IOS 中默认管理距离（AD）为 `1`（优先级高于动态路由），但无法自动适应网络拓扑变化。"
    },
    {
      "id": 237,
      "origNo": "学习通多选 337",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与路由表",
      "stem": "下列哪些是动态路由协议的典型特征？",
      "options": [
        {
          "id": "A",
          "text": "需要手动配置路由表"
        },
        {
          "id": "B",
          "text": "能够自动发现和更新路由信息"
        },
        {
          "id": "C",
          "text": "适用于网络拓扑频繁变化的场景"
        },
        {
          "id": "D",
          "text": "通常用于小型网络"
        },
        {
          "id": "E",
          "text": "依赖邻居路由器的信息交换"
        }
      ],
      "answer": [
        "B",
        "C",
        "E"
      ],
      "explanation": "动态路由协议依赖相邻路由器之间周期或触发交换路由/拓扑信息，能够自动发现网络可达性并在拓扑变化时自动收敛更新路由表，特别适用于中大型及拓扑频繁变化的网络环境。"
    },
    {
      "id": 238,
      "origNo": "学习通多选 338",
      "type": "multiple",
      "score": 1.0,
      "category": "网络地址转换 (NAT)",
      "stem": "NAT可以解决的问题",
      "options": [
        {
          "id": "A",
          "text": "解决地址空间不足的问题"
        },
        {
          "id": "B",
          "text": "私有IP地址网络与公网互联"
        },
        {
          "id": "C",
          "text": "非注册IP地址网络与公网互联"
        },
        {
          "id": "D",
          "text": "网络改造中，避免更改地址带来的风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "NAT 技术不仅有效缓解了 IPv4 公网地址空间不足的问题，实现了私有 IP 地址网络及非注册内部地址网络与公共互联网的互通，还能在企业网络合并或运营商更换（重编址）改造时隐藏内部地址结构，避免大规模更改内网主机 IP 带来的风险。"
    },
    {
      "id": 239,
      "origNo": "学习通多选 339",
      "type": "multiple",
      "score": 1.0,
      "category": "网络地址转换 (NAT)",
      "stem": "NAT有哪几种类型",
      "options": [
        {
          "id": "A",
          "text": "静态NAT"
        },
        {
          "id": "B",
          "text": "动态NAT"
        },
        {
          "id": "C",
          "text": "随机NAT"
        },
        {
          "id": "D",
          "text": "端口复用NAPT"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "NAT 按映射方式标准分为三类：一对一固定映射的**静态 NAT**、从公网地址池动态分配的**动态 NAT**，以及多对一复用传输层端口号的**端口复用 NAPT（PAT / NAT 过载）**；不存在所谓“随机 NAT”标准分类。"
    },
    {
      "id": 240,
      "origNo": "学习通多选 340",
      "type": "multiple",
      "score": 1.0,
      "category": "访问控制列表 (ACL)",
      "stem": "ACL的作用是（  ）",
      "options": [
        {
          "id": "A",
          "text": "限制网络流量、提高网络性能。"
        },
        {
          "id": "B",
          "text": "提供对通信流量的控制手段。"
        },
        {
          "id": "C",
          "text": "提供网络访问的基本安全手段。"
        },
        {
          "id": "D",
          "text": "在路由器接口处，决定哪种类型的通信流量被转发、哪种类型的通信流量被阻塞。"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "ACL 的四大核心作用包括：① 限制不必要的网络流量（如拦截垃圾广播或路由更新）以提高网络性能；② 提供对通信流量的精细控制手段；③ 提供网络访问的包过滤基本安全屏障；④ 应用在路由器接口入站或出站方向，裁决哪些通信流量允许转发、哪些予以阻塞丢弃。"
    },
    {
      "id": 241,
      "origNo": "学习通多选 341",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与路由表",
      "stem": "下列关于路由器特点的描述,正确的是()。",
      "options": [
        {
          "id": "A",
          "text": "是网络层设备"
        },
        {
          "id": "B",
          "text": "根据链路层信息进行路由转发"
        },
        {
          "id": "C",
          "text": "提供丰富的接口类型"
        },
        {
          "id": "D",
          "text": "可以支持多种路由协议"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "路由器是典型的 OSI 第三层（网络层）互联设备，依据网络层 IP 地址而非链路层 MAC 信息进行路由选路转发；同时具备以太网口、串行广域网口、光纤口等丰富接口类型，并可同时运行 RIP、OSPF、EIGRP、BGP 等多种路由协议。"
    },
    {
      "id": 242,
      "origNo": "学习通多选 342",
      "type": "multiple",
      "score": 1.0,
      "category": "网络协议与分层模型",
      "stem": "OSI 模型哪两层的功能与 TCP/IP 模型的网络接入层相同",
      "options": [
        {
          "id": "A",
          "text": "网络层"
        },
        {
          "id": "B",
          "text": "传输层"
        },
        {
          "id": "C",
          "text": "物理层"
        },
        {
          "id": "D",
          "text": "数据链路层"
        },
        {
          "id": "E",
          "text": "会话层"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": "TCP/IP 四层参考模型最底层的“网络接入层（网络接口层）”向下合并对应了 OSI 七层参考模型最底部的两层——**物理层**（第 1 层）与**数据链路层**（第 2 层）。"
    },
    {
      "id": 243,
      "origNo": "学习通多选 343",
      "type": "multiple",
      "score": 1.0,
      "category": "网络协议与分层模型",
      "stem": "以下哪三种协议在 OSI 模型的应用层中工作",
      "options": [
        {
          "id": "A",
          "text": "ARP"
        },
        {
          "id": "B",
          "text": "DNS"
        },
        {
          "id": "C",
          "text": "PPP"
        },
        {
          "id": "D",
          "text": "SMTP"
        },
        {
          "id": "E",
          "text": "POP"
        },
        {
          "id": "F",
          "text": "ICMP"
        }
      ],
      "answer": [
        "B",
        "D",
        "E"
      ],
      "explanation": "DNS（域名解析）、SMTP（简单邮件传输）和 POP/POP3（邮局协议收信）均工作在 OSI 应用层；PPP 工作在数据链路层，ARP 工作在链路/网络层接口，ICMP 工作在网络层。"
    },
    {
      "id": 244,
      "origNo": "学习通多选 344",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与路由表",
      "stem": "在路由器中,如果去往同一目的地有多条路由,则决定最佳路由的因素有",
      "options": [
        {
          "id": "A",
          "text": "路由优先级(管理距离)"
        },
        {
          "id": "B",
          "text": "路由发布者"
        },
        {
          "id": "C",
          "text": "路由metric值"
        },
        {
          "id": "D",
          "text": "路由生存时间"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": "当路由器通过多种途径学到去往同一目的前缀（相同掩码长度）的多条候选路由时：首先比较不同路由协议的**管理距离（路由优先级 AD，越小越优）**；若来自同一种路由协议（AD 相同），再比较路径的**度量值（Metric，越小越优）**来选出最佳路由。"
    },
    {
      "id": 245,
      "origNo": "学习通多选 345",
      "type": "multiple",
      "score": 1.0,
      "category": "RIP 动态路由",
      "stem": "关于RIP协议正确的是",
      "options": [
        {
          "id": "A",
          "text": "RIP协议是一种IGP"
        },
        {
          "id": "B",
          "text": "RIP协议是一种EGP"
        },
        {
          "id": "C",
          "text": "是一种距离矢量协议"
        },
        {
          "id": "D",
          "text": "是一种链路状态协议"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": "RIP（路由信息协议）是在单个自治系统内部运行的**内部网关协议（IGP）**，且算法原理上属于典型的**距离矢量路由协议**（以跳数为度量）。"
    },
    {
      "id": 246,
      "origNo": "学习通多选 346",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与静态路由",
      "stem": "与动态路由相比,静态路由有哪些优点",
      "options": [
        {
          "id": "A",
          "text": "带宽占用少"
        },
        {
          "id": "B",
          "text": "简单"
        },
        {
          "id": "C",
          "text": "路由器能自动发现网络拓扑变化"
        },
        {
          "id": "D",
          "text": "路由器能自动计算新路由"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "与动态路由协议相比，静态路由不需要在链路上周期发送路由更新报文、也不需要运行复杂选路算法，因此**配置简单直观、几乎不占用链路带宽与路由器 CPU/内存资源**；而自动发现拓扑变化并重算路由则是动态路由的优点。"
    },
    {
      "id": 247,
      "origNo": "学习通多选 347",
      "type": "multiple",
      "score": 1.0,
      "category": "路由基础与静态路由",
      "stem": "以下关于缺省路由描述正确的是",
      "options": [
        {
          "id": "A",
          "text": "缺省路由是优先被使用的路由"
        },
        {
          "id": "B",
          "text": "缺省路由是最后一条被使用的路由"
        },
        {
          "id": "C",
          "text": "缺省路由是一种特殊的静态路由"
        },
        {
          "id": "D",
          "text": "缺省路由是一种特殊的动态路由"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "缺省路由（默认路由 `0.0.0.0/0`）的前缀掩码长度为 0，在最长前缀匹配规则下优先级排在所有明细路由之后，是**最后一条兜底被使用的路由**；手工配置的 `ip route 0.0.0.0 0.0.0.0 ...` 本质上是一种**特殊的静态路由**。"
    },
    {
      "id": 248,
      "origNo": "学习通判断 348",
      "type": "judge",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "标准访问控制列表编号是100-199",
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
      "explanation": "思科标准 IPv4 访问控制列表的编号范围是 `1~99`（及扩展区间 `1300~1999`）；`100~199`（及 `2000~2699`）是扩展访问控制列表的编号范围。"
    },
    {
      "id": 249,
      "origNo": "学习通判断 349",
      "type": "judge",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "设置了交换机的管理地址后,就可以使用Telnet方式来登录并连接交换机,然后实现对交换机的管理与配置。",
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
      "explanation": "仅配置交换机管理 VLAN 的 IP 地址还不能直接 Telnet 登录：还必须在虚拟终端线路（`line vty 0 4` 或 `0 15`）下配置登录密码与 `login` 认证（若需进入特权模式还必须配置 `enable secret/password`），且保证管理主机与交换机路由可达。"
    },
    {
      "id": 250,
      "origNo": "学习通判断 350",
      "type": "judge",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "只能在三层交换机上创建VLAN。",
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
      "explanation": "VLAN 属于二层数据链路层逻辑隔离技术，所有可网管的二层交换机和三层交换机均支持创建和划分 VLAN；三层交换机只是额外具备了跨 VLAN 的 SVI 三层路由转发功能。"
    },
    {
      "id": 251,
      "origNo": "学习通判断 351",
      "type": "judge",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在思科交换机中，保存配置的命令是copy running-config startup-config。",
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
      "explanation": "在思科交换机特权执行模式下，使用 `copy running-config startup-config`（或简写 `write`）可将当前运行配置从 RAM 保存至非易失性存储 NVRAM 中。"
    },
    {
      "id": 252,
      "origNo": "学习通判断 352",
      "type": "judge",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "以太网交换机的转发表是通过自学习建立的，即所有连接在交换机上的站点均发送了数据之后，交换机的转发表才建立完整。",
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
      "explanation": "以太网交换机的 MAC 地址转发表依靠逆向源 MAC 自学习机制动态建立：每当某站点发送数据帧时交换机记录其源 MAC 与入端口，只有连接在交换机上的各站点都发送过数据帧后，转发表记录才趋于完整。"
    },
    {
      "id": 253,
      "origNo": "学习通判断 353",
      "type": "judge",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "ARP是解决同一个局域网上的主机或路由器的IP地址和硬件地址的映射问题。",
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
      "explanation": "地址解析协议（ARP）专门用于解决同一个局域网（广播域）内主机或路由器接口的已知 IP 地址到硬件 MAC 地址的动态映射解析问题。"
    },
    {
      "id": 254,
      "origNo": "学习通判断 354",
      "type": "judge",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "交换机可以分割广播域。",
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
      "explanation": "普通二层交换机默认只能分割冲突域（每个端口为一个冲突域），所有端口默认同属 VLAN 1 即同一个广播域，无法直接分割广播域；分割广播域需使用三层路由器或在交换机上显式划分不同 VLAN。"
    },
    {
      "id": 255,
      "origNo": "学习通判断 355",
      "type": "judge",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在思科交换机中，更改设备名字的命令是hostname。",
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
      "explanation": "在思科交换机或路由器的全局配置模式下，使用 `hostname <名称>` 命令即可立即修改设备的主机名提示符。"
    },
    {
      "id": 256,
      "origNo": "学习通判断 356",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "BGP是外部网关协议",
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
      "explanation": "BGP（边界网关协议）专门用于不同自治系统（AS）之间交换路由可达性信息并实施路由策略，是互联网核心的外部网关协议（EGP）。"
    },
    {
      "id": 257,
      "origNo": "学习通判断 357",
      "type": "judge",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "RIP协议是外部网关协议",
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
      "explanation": "RIP（路由信息协议）用于同一个自治系统（AS）内部的路由器之间交换路由信息，属于内部网关协议（IGP），而非外部网关协议（EGP）。"
    },
    {
      "id": 258,
      "origNo": "学习通判断 358",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "内部网关协议是用于同一个AS中的所有路由器之间共享的路由选择协议。",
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
      "explanation": "内部网关协议（IGP，如 RIP、OSPF、EIGRP、IS-IS）的定义就是在同一个自治系统（AS）内部的所有路由器之间共享和计算路由的协议。"
    },
    {
      "id": 259,
      "origNo": "学习通判断 359",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "如果出于安全的考虑想隐藏网络的某些部分或者管理员想控制数据转发路径，也会使用静态路由。",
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
      "explanation": "静态路由不会向外发送路由通告报文，且转发路径完全由管理员手工指定，因此在需要对外隐藏特定内部子网拓扑或严格指定转发路径的安全/策略场景中非常适用。"
    },
    {
      "id": 260,
      "origNo": "学习通判断 360",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "动态路由协议的优先级高于静态路由",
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
      "explanation": "在 Cisco IOS 中，静态路由的默认管理距离（AD）为 `1`，而动态路由协议的管理距离均更大（如内部 EIGRP 90、OSPF 110、RIP 120）；管理距离越小优先级越高，因此静态路由的优先级高于动态路由。"
    },
    {
      "id": 261,
      "origNo": "学习通判断 361",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "静态路由能实时地适应网络结构的变化",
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
      "explanation": "静态路由由管理员手工固定配置，缺乏路由协议报文探测与自动重算机制，当网络拓扑或链路状态发生变化时无法实时自动适应，需人工修改或配合浮动路由/IP SLA。"
    },
    {
      "id": 262,
      "origNo": "学习通判断 362",
      "type": "judge",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "TCP/IP协议只包括TCP协议和IP协议两种协议",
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
      "explanation": "TCP/IP 协议是指以 TCP 和 IP 为核心的庞大互联网协议簇（Protocol Suite），还包含 UDP、ICMP、ARP、HTTP、DNS、FTP、SMTP、OSPF 等数十种各层协议。"
    },
    {
      "id": 263,
      "origNo": "学习通判断 363",
      "type": "judge",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "OSPF动态路由协议管理距离是110",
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
      "explanation": "在 Cisco IOS 设备上，OSPF 动态路由协议的默认管理距离（Administrative Distance）为 `110`。"
    },
    {
      "id": 264,
      "origNo": "学习通判断 366",
      "type": "judge",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在思科路由器中，保存配置的命令是copy running-config startup-config",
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
      "explanation": "在思科路由器特权执行模式（`Router#`）下，将当前运行配置持久化保存到 NVRAM 启动配置的标准命令正是 `copy running-config startup-config`。"
    },
    {
      "id": 265,
      "origNo": "学习通判断 368",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "外部网关协议是用于同一个AS中的所有路由器之间共享的路由选择协议",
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
      "explanation": "用于同一个自治系统（AS）内部共享路由的是**内部网关协议（IGP）**；外部网关协议（EGP，如 BGP）用于**不同自治系统（AS）之间**的路由交互。"
    },
    {
      "id": 266,
      "origNo": "学习通判断 369",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "动态路由能实时地适应网络结构的变化",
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
      "explanation": "动态路由协议通过邻居保活探测与更新报文机制，能够在链路故障或新增网段时自动触发重算收敛，实时动态地适应网络拓扑结构的变化。"
    },
    {
      "id": 267,
      "origNo": "学习通判断 370",
      "type": "judge",
      "score": 0.5,
      "category": "CLI 基础与设备管理",
      "stem": "在特权模式下可以配置路由协议",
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
      "explanation": "特权执行模式（`Router#`）主要用于查看状态、调试与保存配置；配置路由协议必须先输入 `configure terminal` 进入全局配置模式（`Router(config)#`），再执行 `router ospf/rip/...` 进入路由配置模式。"
    },
    {
      "id": 268,
      "origNo": "学习通判断 371",
      "type": "judge",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "默认情况下,交换机的所有端口均属于VLAN 1,VLAN 1是不可删除的。",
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
      "explanation": "出厂默认状态下，交换机所有以太网物理端口均归属于默认 VLAN 1，且系统预置的 VLAN 1（及 1002~1005）受保护不可被手工删除。"
    },
    {
      "id": 269,
      "origNo": "学习通判断 372",
      "type": "judge",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "ACL分为标准ACL、扩展ACL两种类型",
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
      "explanation": "IPv4 访问控制列表按匹配粒度核心分为两类：仅检查源 IP 地址的**标准 ACL** 与可综合检查源/目的 IP、三层协议及四层 TCP/UDP 端口号的**扩展 ACL**。"
    },
    {
      "id": 270,
      "origNo": "学习通判断 373",
      "type": "judge",
      "score": 0.5,
      "category": "网络协议与分层模型",
      "stem": "运行PING 202.26.38.69，表达的意思是测试当前主机到主机202.26.38.69的链路连通性。",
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
      "explanation": "执行 `ping 202.26.38.69` 会向目标 IP `202.26.38.69` 发送 ICMP 回显请求报文并等待应答，用于测试本机到该目标主机之间的 IP 网络连通性与往返时延。"
    },
    {
      "id": 271,
      "origNo": "学习通判断 374",
      "type": "judge",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "为了节省公共网络的IP 地址,你作为网络管理员想利用NAT服务实现网络地址转换服务。你希望公司局域网内的50台计算机在连接Internet 时都使用一个相同的 IP 地址,你应该使用NAPT类型",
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
      "explanation": "当内部 50 台私网主机需同时共享**同一个**公网 IP 地址访问 Internet 时，必须采用基于端口复用的 **NAPT（又称 PAT / NAT 过载）** 技术，利用不同的源端口号区分各主机会话。"
    },
    {
      "id": 272,
      "origNo": "学习通判断 376",
      "type": "judge",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "网络地址转换NAT的作用是把私有地址转换成一个公网地址",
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
      "explanation": "网络地址转换（NAT）的核心作用就是在内网访问公网时将内部私有 IP 地址转换为合法的公网 IP 地址（既可通过静态/动态 NAT 映射公网地址，也可通过 NAPT 将整个私网多台主机转换为同一个公网 IP 地址）。"
    },
    {
      "id": 273,
      "origNo": "学习通判断 377",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "静态路由的管理距离是90",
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
      "explanation": "在思科路由器中，静态路由的默认管理距离（AD）是 `1`；管理距离 `90` 对应的是内部 EIGRP 路由。"
    },
    {
      "id": 274,
      "origNo": "学习通判断 378",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "BGP协议是外部网关协议",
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
      "explanation": "BGP（边界网关协议）工作在不同自治系统（AS）之间，是当前互联网唯一广泛部署的外部网关协议（EGP）。"
    },
    {
      "id": 275,
      "origNo": "学习通判断 379",
      "type": "judge",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "思科路由器ACL语句后一般都会隐含一条deny any语句",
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
      "explanation": "思科 IOS 的所有 ACL 在规则列表末尾都隐含一条不可见的 `deny any`（拒绝所有其余流量）语句，因此编写 ACL 时若无至少一条 `permit` 语句将阻断全部流量。"
    },
    {
      "id": 276,
      "origNo": "学习通判断 380",
      "type": "judge",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "在路由与交换技术的应用场景中，安全出口的主要作用是隔离内部网络与外部网络，防止内部网络的非法访问，因此无需与路由器的访问控制列表（ACL）功能结合使用。",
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
      "explanation": "企业网络安全出口不仅承担内外网路由与 NAT 转发，更是实施包过滤访问控制的关键边界，通常**必须结合路由器的 ACL（及防火墙策略）**才能精准拦截非法访问、保护内网安全。"
    },
    {
      "id": 277,
      "origNo": "学习通判断 381",
      "type": "judge",
      "score": 0.5,
      "category": "以太网交换与 VLAN",
      "stem": "在交换网络中，VLAN（虚拟局域网）技术可以将一个物理局域网划分为多个逻辑广播域，不同VLAN之间的主机默认无法直接通信，必须通过三层设备（如路由器）进行转发。",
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
      "explanation": "VLAN 将单一物理交换网逻辑切分为多个互不相通的广播域，不同 VLAN 间二层完全隔离，跨 VLAN 主机通信必须借助路由器（如单臂路由）或三层交换机（SVI）等三层设备进行路由转发。"
    },
    {
      "id": 278,
      "origNo": "学习通判断 382",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "路由器的静态路由配置中，下一跳地址可以是与本路由器直连的任意接口的IP地址，即使该接口不属于同一网段也能正常生效。",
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
      "explanation": "静态路由指定的“下一跳 IP 地址”通常必须是与本路由器出接口处于同一子网的对端相邻路由器接口 IP（或可递归解析为直连可达的对端地址），若填本机自身接口 IP 或不可达异网段地址无法正常转发。"
    },
    {
      "id": 279,
      "origNo": "学习通判断 383",
      "type": "judge",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "在路由与交换的综合应用中，为了提升网络的可用性，通常会采用生成树协议（STP）来解决交换网络中的冗余链路环路问题，确保网络无环路且链路冗余备份。",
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
      "explanation": "在部署了冗余备份链路的二层交换网中，启用生成树协议（STP/RSTP/MSTP）可自动阻塞冗余端口消除二层广播环路，并在主链路断开时自动唤醒备份端口恢复转发，兼顾无环路与高可用性。"
    },
    {
      "id": 280,
      "origNo": "学习通判断 384",
      "type": "judge",
      "score": 0.5,
      "category": "访问控制列表 (ACL)",
      "stem": "安全出口的配置仅需在核心交换机上完成，无需在路由器或接入层设备上进行任何关联配置即可实现对整个网络的安全防护。",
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
      "explanation": "纵深网络安全防护需要出口路由器/防火墙（NAT、边界 ACL、抗攻击）、核心交换机（VLAN 间 ACL、路由控制）与接入层交换机（端口安全、DHCP Snooping、802.1X）协同配合，仅配核心交换机无法实现全网安全防护。"
    },
    {
      "id": 281,
      "origNo": "学习通判断 385",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与路由表",
      "stem": "路由器工作在 OSI 参考模型的数据链路层，主要根据 MAC 地址进行帧转发。",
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
      "explanation": "路由器工作在 OSI 参考模型的第 3 层（**网络层**），主要根据数据包头部的**目的 IP 地址**查路由表转发；工作在数据链路层并根据 MAC 地址转帧的是二层交换机。"
    },
    {
      "id": 282,
      "origNo": "学习通判断 386",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "静态路由的管理距离为 90，因此其优先级高于 OSPF 和 RIP。",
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
      "explanation": "静态路由的优先级确实高于 OSPF（110）和 RIP（120），但思科静态路由的默认管理距离是 **`1`** 而非 `90`（`90` 是内部 EIGRP 的默认管理距离），故题干数值错误。"
    },
    {
      "id": 283,
      "origNo": "学习通判断 387",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "静态路由配置完成后，只有当出接口处于 up 状态且下一跳可达时，该路由才会进入路由表。",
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
      "explanation": "思科路由器对静态路由具有有效性校验：只有当该静态路由关联的本地出接口处于 `up/up` 活动状态（且下一跳 IP 可递归到有效直连出接口）时，该静态路由才会被激活装入 `show ip route` 路由表中。"
    },
    {
      "id": 284,
      "origNo": "学习通判断 388",
      "type": "judge",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "在 RIP 中配置被动接口后，该接口将不再发送和接收任何 RIP 更新，其所在网段也不再被通告。",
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
      "explanation": "在 RIP 中将某接口配置为被动接口（`passive-interface`）后，该接口**仅停止向外发送** RIP 更新报文，但**仍可正常接收**邻居发来的 RIP 更新，且只要该接口网段被 `network` 宣告，**其所在网段依然会从其他非被动接口正常通告出去**。"
    },
    {
      "id": 285,
      "origNo": "学习通判断 389",
      "type": "judge",
      "score": 0.5,
      "category": "OSPF 动态路由",
      "stem": "OSPF邻居状态达到 Full 时，表示邻居之间的链路状态数据库已经同步，邻接关系建立完成。",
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
      "explanation": "OSPF 邻接关系建立过程中，经历 `Down -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> Full`，当状态达到 `Full` 时代表双方链路状态数据库（LSDB）已完全同步，完全邻接关系建立成功。"
    },
    {
      "id": 286,
      "origNo": "学习通判断 390",
      "type": "judge",
      "score": 0.5,
      "category": "路由基础与静态路由",
      "stem": "浮动静态路由的管理距离应设置得比主路由更小，才能在主链路正常时优先转发。",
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
      "explanation": "浮动静态路由作为备份路由，其管理距离必须设置得比主路由（如 OSPF 110）**更大**（例如设为 `150` 或 `200`），这样主链路正常时备份路由潜伏不进表，主路由失效消失后备份路由才自动“浮现”接管转发。"
    },
    {
      "id": 287,
      "origNo": "学习通判断 391",
      "type": "judge",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "静态 NAT 将内网私有地址与公网地址一对一映射，适合需要从外网主动访问的内部服务器。",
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
      "explanation": "静态 NAT 在内部私有 IP 与外部合法公网 IP 之间建立固定的一对一永久映射，使外网用户能够主动通过该公网 IP 稳定访问内网对外发布的服务（如 Web、邮件服务器）。"
    },
    {
      "id": 288,
      "origNo": "学习通判断 392",
      "type": "judge",
      "score": 0.5,
      "category": "生成树协议 (STP)",
      "stem": "生成树协议会永久关闭冗余链路，即使活动链路发生故障，也不会重新启用备份链路。",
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
      "explanation": "STP 阻塞冗余端口只是逻辑上的临时阻塞而非永久关闭；一旦当前活动的根端口或指定链路发生故障（BPDU 超时或收到拓扑变更），STP 会自动重新计算并将原阻塞备份端口切换为转发状态。"
    },
    {
      "id": 289,
      "origNo": "学习通判断 393",
      "type": "judge",
      "score": 0.5,
      "category": "VLAN 间路由与三层交换",
      "stem": "三层交换机通过 ip routing 开启路由功能，并使用 SVI 作为各 VLAN 的网关接口。",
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
      "explanation": "三层交换机实现跨 VLAN 通信的标准步骤就是在全局开启 `ip routing` 路由功能，并为每个需要互通的 VLAN 创建配置了网关 IP 的 SVI（`interface vlan <id>`）虚拟接口。"
    },
    {
      "id": 290,
      "origNo": "学习通判断 394",
      "type": "judge",
      "score": 0.5,
      "category": "网络地址转换 (NAT)",
      "stem": "基于端口的 NAT（PAT）通过端口号复用，可使多台内网主机共用同一个公网 IP 地址访问外网。",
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
      "explanation": "基于端口的 NAT（PAT / NAPT）在转换源 IP 的同时映射不同的 TCP/UDP 源端口号以标识不同内部连接，从而让数十上百台内网主机共用同一个公网 IP 地址并发访问外网。"
    },
    {
      "id": 291,
      "origNo": "学习通判断 400",
      "type": "judge",
      "score": 0.5,
      "category": "RIP 动态路由",
      "stem": "RIP协议是外部网关协议（ ）",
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
      "explanation": "RIP 工作在单一自治系统内部，是典型的内部网关协议（IGP）；外部网关协议（EGP）的代表是 BGP。"
    },
    {
      "id": 292,
      "origNo": "学习通配置 429",
      "type": "config",
      "score": 3.0,
      "category": "三层交换与 VLAN 综合配置",
      "figureImage": "./icons/q429-topology.png",
      "figureDirect": true,
      "figureCaption": "题 429 拓扑图：实验室三层交换机 SW1 与 4 个部门（PC1~PC4）互通",
      "table": [
        [
          "终端 / 部门",
          "所属 VLAN",
          "网段规划",
          "主机 IP / 掩码",
          "SVI 默认网关"
        ],
        [
          "PC1（部门1）",
          "VLAN 10",
          "192.168.10.0/24",
          "192.168.10.5 / 24",
          "192.168.10.1"
        ],
        [
          "PC2（部门2）",
          "VLAN 20",
          "192.168.20.0/24",
          "192.168.20.5 / 24",
          "192.168.20.1"
        ],
        [
          "PC3（部门3）",
          "VLAN 30",
          "192.168.30.0/24",
          "192.168.30.5 / 24",
          "192.168.30.1"
        ],
        [
          "PC4（部门4）",
          "VLAN 40",
          "192.168.40.0/24",
          "192.168.40.5 / 24",
          "192.168.40.1"
        ]
      ],
      "stem": "某实验室网络拓扑及地址规划如上图与上表所示，内部网有 4 个部门，要求通过三层交换机 SW1 实现 IP 互访。请回答并补全以下配置：\n（1）交换机或路由器的首次设置必须通过该设备的什么端口进行连接设置？\n（2）补全 SW1 的 VLAN 划分命令或注释：\n  Switch>enable  // 进入 ①____ 模式\n  Switch#configure terminal  // 进入 ②____ 模式\n  Switch(config)# ③____  // 设置交换机名称为 SW1\n  SW1(config)#vlan 10  // ④____\n  SW1(config-vlan)#vlan 20 / vlan 30 / vlan 40 -> exit\n  SW1(config)#int range f0/1-5  // ⑤____\n  SW1(config-if-range)# ⑥____  // 把 1-5 接口划入 VLAN 10\n（3）补全 SW1 三层路由与 SVI 网关配置命令：\n  SW1(config)#ip routing\n  SW1(config)#int vlan 10\n  SW1(config-if)#ip add ⑦____  // 配置 VLAN 10 网关地址\n  SW1(config-if)#exit\n  SW1(config)#int ⑧____  // 进入 VLAN 20 虚拟接口并配网关 192.168.20.1/24",
      "standardAnswer": "（1）首次本地初始化连接端口：Console（控制台）端口。\n（2）SW1 基础与 VLAN 划分补全：\n① 特权（或特权执行）模式\n② 全局配置模式\n③ hostname SW1\n④ 创建 VLAN 10 并进入 VLAN 配置模式\n⑤ 批量进入 FastEthernet 0/1 至 0/5 接口范围配置模式\n⑥ switchport mode access ； switchport access vlan 10\n（3）SW1 三层 SVI 网关配置补全：\n⑦ 192.168.10.1 255.255.255.0\n⑧ vlan 20",
      "partialSample": "【速记步骤：连控制台进全局，划VLAN配SVI】\n1. 首次连接：Console（控制台）端口。\n2. 基础与VLAN：①特权模式 ②全局配置模式 ③hostname SW1\n④创建 VLAN 10 ⑤批量进 f0/1-5 接口\n⑥switchport mode access；switchport access vlan 10\n3. SVI网关：⑦192.168.10.1 255.255.255.0 ⑧vlan 20",
      "keypoints": [
        {
          "label": "① 首次连接端口：Console（控制台）端口",
          "weight": 0.16,
          "patterns": [
            /console|控制台/i
          ]
        },
        {
          "label": "② CLI 模式识别：enable 进入特权模式，configure terminal 进入全局配置模式",
          "weight": 0.18,
          "patterns": [
            /特权[\s\S]*全局|全局[\s\S]*特权/i
          ]
        },
        {
          "label": "③ 设备改名与 VLAN/端口范围注释：hostname SW1、创建 VLAN 10、批量进入 1~5 接口",
          "weight": 0.22,
          "patterns": [
            /hostname\s+sw1/i
          ]
        },
        {
          "label": "④ 端口划入 VLAN 10：switchport (mode access +) access vlan 10",
          "weight": 0.22,
          "patterns": [
            /switchport\s+access\s+vlan\s+10/i
          ]
        },
        {
          "label": "⑤ SVI 网关配置：192.168.10.1 255.255.255.0 与 int vlan 20",
          "weight": 0.22,
          "patterns": [
            /192\.168\.10\.1\s+255\.255\.255\.0[\s\S]*vlan\s*20|vlan\s*20[\s\S]*192\.168\.10\.1/i
          ]
        }
      ],
      "techTokens": [
        "Console",
        "特权",
        "全局配置",
        "hostname SW1",
        "switchport mode access",
        "switchport access vlan 10",
        "192.168.10.1 255.255.255.0",
        "vlan 20"
      ],
      "explanation": "紧扣三层交换机四步配置链：① 新设备首次配置必走本地 `Console` 口；② `enable` 进特权模式、`conf t` 进全局配置模式、`hostname SW1` 改名；③ `int range f0/1-5` 批量改 `access` 并执行 `switchport access vlan 10`；④ `ip routing` 后进入各 `int vlan <id>` 配置表 2 指定的网关 IP（如 `192.168.10.1 255.255.255.0`）。"
    },
    {
      "id": 293,
      "origNo": "学习通配置 430",
      "type": "config",
      "score": 3.0,
      "category": "VLAN 间路由与单臂路由配置",
      "figureImage": "./icons/q430-topology.png",
      "figureDirect": true,
      "figureCaption": "题 430 拓扑图：交换机 S1（fa0/1 接 PC1 VLAN10，fa0/11 接 PC2 VLAN20，fa0/24 Trunk）连路由器 R1（fa0/0）",
      "stem": "根据上方拓扑结构完成单臂路由（Router-on-a-Stick）完整配置步骤与 IOS 命令：\n（1）修改交换机 S1 名称，创建 VLAN 10 与 VLAN 20，并将 `fa0/1`（PC1：`172.16.10.1/24`）划入 VLAN 10、将 `fa0/11`（PC2：`172.16.20.2/24`）划入 VLAN 20；\n（2）将 S1 与 R1 直连的 `fa0/24` 端口配置封装为 Trunk；\n（3）在路由器 R1（`fa0/0`）上启用物理接口，创建子接口封装 `dot1Q` 并配置各 VLAN 网关 IP（如 `.254`）；\n（4）说明测试 PC1 与 PC2 跨 VLAN 连通性的方法。",
      "standardAnswer": "1. 交换机 S1 改名、创建 VLAN 与划分接入端口：\nSwitch> enable\nSwitch# configure terminal\nSwitch(config)# hostname S1\nS1(config)# vlan 10\nS1(config-vlan)# vlan 20\nS1(config-vlan)# exit\nS1(config)# interface fa0/1\nS1(config-if)# switchport mode access\nS1(config-if)# switchport access vlan 10\nS1(config-if)# interface fa0/11\nS1(config-if)# switchport mode access\nS1(config-if)# switchport access vlan 20\nS1(config-if)# exit\n\n2. S1 上联端口 fa0/24 配置为 Trunk：\nS1(config)# interface fa0/24\nS1(config-if)# switchport mode trunk\nS1(config-if)# switchport trunk allowed vlan 10,20\n\n3. 路由器 R1 激活物理母接口并配置 dot1Q 子接口网关：\nR1(config)# interface fa0/0\nR1(config-if)# no shutdown\nR1(config-if)# interface fa0/0.10\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 172.16.10.254 255.255.255.0\nR1(config-subif)# interface fa0/0.20\nR1(config-subif)# encapsulation dot1Q 20\nR1(config-subif)# ip address 172.16.20.254 255.255.255.0\n\n4. 连通性验证：\n将 PC1 网关设为 172.16.10.254、PC2 网关设为 172.16.20.254，在 PC1 终端执行 `ping 172.16.20.2`，收到应答即跨 VLAN 互通成功。",
      "partialSample": "【速记步骤：划VLAN开中继，启母口配子口网关】\n1. S1 划 VLAN：enable -> configure terminal -> hostname S1；\n创建 vlan 10、vlan 20；\nfa0/1 配 switchport mode access 与 switchport access vlan 10；\nfa0/11 配 switchport access vlan 20。\n2. S1 配中继：interface fa0/24 -> switchport mode trunk。\n3. R1 单臂子口：interface fa0/0 -> no shutdown；\ninterface fa0/0.10 -> encapsulation dot1Q 10\nip address 172.16.10.254 255.255.255.0；\ninterface fa0/0.20 -> encapsulation dot1Q 20\nip address 172.16.20.254 255.255.255.0。\n4. 验证：PC 设对应 .254 网关，PC1 执行 ping 172.16.20.2 验证连通。",
      "keypoints": [
        {
          "label": "① S1 基础与 VLAN 接入：hostname 改名、创建 vlan 10/20，fa0/1 划入 vlan 10、fa0/11 划入 vlan 20",
          "weight": 0.25,
          "patterns": [
            /vlan\s*10[\s\S]*vlan\s*20[\s\S]*access\s+vlan\s*10/i
          ]
        },
        {
          "label": "② S1 上联中继配置：interface fa0/24 配置 switchport mode trunk",
          "weight": 0.2,
          "patterns": [
            /(fa?0\/24|f0\/24)[\s\S]*switchport\s+mode\s+trunk/i
          ]
        },
        {
          "label": "③ R1 母接口启用：interface fa0/0 执行 no shutdown（物理口不配 IP）",
          "weight": 0.15,
          "patterns": [
            /(fa?0\/0|f0\/0)[\s\S]*no\s+shut/i
          ]
        },
        {
          "label": "④ R1 子接口封装与网关：fa0/0.10 与 fa0/0.20 配置 encapsulation dot1Q 10/20 及 172.16.10.x/20.x 网关 IP",
          "weight": 0.28,
          "patterns": [
            /encapsulation\s+dot1q\s+10[\s\S]*172\.16\.10\.\d+[\s\S]*encapsulation\s+dot1q\s+20[\s\S]*172\.16\.20\.\d+/i
          ]
        },
        {
          "label": "⑤ 连通性测试：配置 PC 默认网关并在 PC1 执行 ping 172.16.20.2 验证",
          "weight": 0.12,
          "patterns": [
            /ping\s+172\.16\.20\.2|ping[\s\S]*连通/i
          ]
        }
      ],
      "techTokens": [
        "hostname",
        "vlan 10",
        "vlan 20",
        "switchport access vlan 10",
        "switchport access vlan 20",
        "switchport mode trunk",
        "no shutdown",
        "encapsulation dot1Q 10",
        "encapsulation dot1Q 20",
        "172.16.10.254",
        "172.16.20.254",
        "ping"
      ],
      "explanation": "单臂路由必背三要素：① 交换机连接终端口设 `access` 划入对应 VLAN，连接路由器口 `fa0/24` 设 `switchport mode trunk`；② 路由器物理口 `fa0/0` 必须 `no shutdown` 激活；③ 子接口 `fa0/0.10` / `fa0/0.20` 必须先 `encapsulation dot1Q <VLAN号>` 再配 `ip address` 才能成功赋址。"
    },
    {
      "id": 294,
      "origNo": "学习通配置 431",
      "type": "config",
      "score": 3.0,
      "category": "动态路由与标准/扩展 ACL 综合实验",
      "figureImage": "./icons/q431-topology.png",
      "figureDirect": true,
      "figureCaption": "题 431 拓扑图：R1—R2（含 loop 2: 2.2.2.2/24）—R3 多网段互联与 ACL 访问控制",
      "stem": "按照上方网络拓扑（PC1：`10.1.1.0/24`，PC2：`172.16.1.0/24`，R1-R2：`192.168.12.0/24`，R2 Loopback2：`2.2.2.2/24`，R2-R3：`192.168.23.0/24`，PC3：`172.16.3.0/24`），写出满足以下要求的核心配置命令：\n（1）为各路由器接口规划 IP 并任选一种动态路由协议（如 OSPF）实现全网可达；\n（2）利用**标准 ACL** 拒绝 PC2 所在网段（`172.16.1.0/24`）访问路由器 R2，同时只允许主机 PC3（设 IP 为 `172.16.3.1`）访问路由器 R2 的 Telnet 服务；\n（3）利用**扩展 ACL** 拒绝 PC3 所在网段（`172.16.3.0/24`）ping 路由器 R2（保留其他协议通信）。",
      "standardAnswer": "1. 接口 IP 规划与 OSPF 全网互通配置：\n- R1：fa0/0 配 10.1.1.254/24，fa0/1 配 172.16.1.254/24，S0/0/0 配 192.168.12.1/24（均 no shutdown）；\n  R1(config)# router ospf 1\n  R1(config-router)# network 10.1.1.0 0.0.0.255 area 0\n  R1(config-router)# network 172.16.1.0 0.0.0.255 area 0\n  R1(config-router)# network 192.168.12.0 0.0.0.255 area 0\n- R2：S0/0/0 配 192.168.12.2/24，S0/0/1 配 192.168.23.1/24，interface loopback 2 配 2.2.2.2/24；\n  R2(config)# router ospf 1\n  R2(config-router)# network 192.168.12.0 0.0.0.255 area 0\n  R2(config-router)# network 192.168.23.0 0.0.0.255 area 0\n  R2(config-router)# network 2.2.2.0 0.0.0.255 area 0\n- R3：S0/0/1 配 192.168.23.2/24，fa0/1 配 172.16.3.254/24；\n  R3(config)# router ospf 1\n  R3(config-router)# network 192.168.23.0 0.0.0.255 area 0\n  R3(config-router)# network 172.16.3.0 0.0.0.255 area 0\n\n2. 标准 ACL 控制访问与 VTY Telnet 白名单（在 R2 上配置）：\n- 拒绝 PC2 网段访问 R2：\n  R2(config)# access-list 10 deny 172.16.1.0 0.0.0.255\n  R2(config)# access-list 10 permit any\n  R2(config)# interface s0/0/0\n  R2(config-if)# ip access-group 10 in\n- 仅允许主机 PC3（172.16.3.1）Telnet 登录 R2：\n  R2(config)# enable secret cisco\n  R2(config)# access-list 20 permit host 172.16.3.1\n  R2(config)# line vty 0 4\n  R2(config-line)# password cisco\n  R2(config-line)# login\n  R2(config-line)# access-class 20 in\n\n3. 扩展 ACL 拒绝 PC3 网段（172.16.3.0/24）ping R2（不影响 Telnet 等其他流量）：\n  R3(config)# access-list 100 deny icmp 172.16.3.0 0.0.0.255 192.168.23.0 0.0.0.255 echo\n  R3(config)# access-list 100 deny icmp 172.16.3.0 0.0.0.255 2.2.2.0 0.0.0.255 echo\n  R3(config)# access-list 100 deny icmp 172.16.3.0 0.0.0.255 192.168.12.0 0.0.0.255 echo\n  R3(config)# access-list 100 permit ip any any\n  R3(config)# interface fa0/1\n  R3(config-if)# ip access-group 100 in",
      "partialSample": "【速记步骤：宣告路由互通，标准锁远程，扩展禁回显】\n1. OSPF 互通：各接口配 IP 并 no shutdown，R1/R2/R3 启 router ospf 1，\n用 network 网段 0.0.0.255 area 0 宣告全部直连网段。\n2. 标准 ACL 拒 PC2 网段访 R2（R2 s0/0/0 入向）：\naccess-list 10 deny 172.16.1.0 0.0.0.255\naccess-list 10 permit any -> ip access-group 10 in\n3. 标准 ACL 限 PC3 Telnet R2：\naccess-list 20 permit host 172.16.3.1\nline vty 0 4 -> password cisco -> login -> access-class 20 in\n4. 扩展 ACL 禁 PC3 网段 ping R2（R3 fa0/1 入向）：\naccess-list 100 deny icmp 172.16.3.0 0.0.0.255 2.2.2.0 0.0.0.255 echo\naccess-list 100 permit ip any any -> ip access-group 100 in",
      "keypoints": [
        {
          "label": "① 全网动态路由配置：配置各接口 IP，使用 OSPF（router ospf + network ... area 0）或 RIPv2/EIGRP 实现全网可达",
          "weight": 0.24,
          "patterns": [
            /router\s+(ospf|rip|eigrp)[\s\S]*network\s+/i
          ]
        },
        {
          "label": "② 标准 ACL 阻断 PC2 网段：access-list (1~99) deny 172.16.1.0 0.0.0.255 + permit any 并应用到接口",
          "weight": 0.24,
          "patterns": [
            /access-list\s+[1-9]\d?\s+deny\s+172\.16\.1\.0\s+0\.0\.0\.255[\s\S]*permit\s+any/i
          ]
        },
        {
          "label": "③ 标准 ACL 限制 Telnet：permit host 172.16.3.x 并在 line vty 下使用 access-class <号> in 调用",
          "weight": 0.26,
          "patterns": [
            /(line\s+vty[\s\S]*access-class|access-class[\s\S]*vty|172\.16\.3\.\d+[\s\S]*vty)/i
          ]
        },
        {
          "label": "④ 扩展 ACL 禁 Ping 放行其余：access-list (100~199) deny icmp 172.16.3.0 0.0.0.255 ... (echo) + permit ip any any",
          "weight": 0.26,
          "patterns": [
            /access-list\s+1\d\d\s+deny\s+icmp\s+172\.16\.3\.0\s+0\.0\.0\.255[\s\S]*permit\s+ip\s+any\s+any/i
          ]
        }
      ],
      "techTokens": [
        "router ospf",
        "172.16.1.0 0.0.0.255",
        "permit any",
        "ip access-group",
        "line vty 0 4",
        "access-class",
        "access-list 100",
        "deny icmp",
        "172.16.3.0 0.0.0.255",
        "permit ip any any"
      ],
      "explanation": "本题有两个高分细节：① 用**标准 ACL** 限制路由器自身 Telnet 访问时，标准做法不是绑在物理接口上误杀其他流量，而是在 `line vty 0 4` 虚拟终端下使用 `access-class <ACL号> in` 精准过滤登录源主机；② 扩展 ACL 禁 Ping 使用 `deny icmp ... echo`，末尾务必加 `permit ip any any` 以保证 PC3 的 Telnet（TCP 23）流量不被隐含 `deny any` 误杀。"
    },
    {
      "id": 295,
      "origNo": "学习通配置 432",
      "type": "config",
      "score": 3.0,
      "category": "单臂路由 CLI 提示符与排障综合",
      "figureImage": "./icons/q432-topology.png",
      "figureDirect": true,
      "figureCaption": "题 432（图 31-1）单臂路由拓扑：R1（f0/0.10、f0/0.20）— S1（f0/24 Trunk，VLAN 10/20）",
      "stem": "交换机 S1 与路由器 R1 通过 `f0/24` 相连，采用单臂路由实现 VLAN 间通信（拓扑如上图：VLAN 10 为 `f0/1~f0/2`、`192.168.0.0/24`、网关 `.254`；VLAN 20 为 `f0/3~f0/4`、`192.168.1.0/24`、网关 `.254`）。请回答问题（1）~（4）：\n（1）写出 S1 创建 VLAN 10/20 并批量划入端口时各行的 CLI 模式提示符（`S1____#`）：\n  `vlan 10` -> `name vlan10` -> `vlan 20` -> `name vlan20` -> `exit` -> `interface range f0/1-2` -> `switchport mode access` -> `switchport access vlan 10`\n（2）写出 S1 将 `f0/24` 配置为 Trunk 并放行 VLAN 10,20 时的提示符与命令（`interface f0/24` -> `switchport mode trunk` -> `switchport trunk allowed vlan 10,20`）；\n（3）写出在 R1 上配置物理接口 `f0/0` 及两个子接口（**写出子接口名**）时的 CLI 模式提示符（`R1____#`）：`interface f0/0` / `no shutdown` / `interface f0/0.10` / `encapsulation dot1Q 10` / `ip address ...`；\n（4）配置完成后若 PC1 无法 ping 通 PC2，请至少列出两项关键排查内容。",
      "standardAnswer": "（1）S1 创建 VLAN 与批量划分端口的 CLI 提示符：\n- `S1(config)#` vlan 10\n- `S1(config-vlan)#` name vlan10 / vlan 20 / name vlan20 / exit\n- `S1(config)#` interface range f0/1-2\n- `S1(config-if-range)#` switchport mode access / switchport access vlan 10（随后 `interface range f0/3-4` 同样进入 `S1(config-if-range)#` 划入 vlan 20）\n\n（2）S1 配置 f0/24 Trunk 的 CLI 提示符与命令：\n- `S1(config)#` interface f0/24\n- `S1(config-if)#` switchport mode trunk\n- `S1(config-if)#` switchport trunk allowed vlan 10,20\n\n（3）R1 两个子接口名称及 CLI 提示符：\n- 两个子接口名称为：`f0/0.10`、`f0/0.20`\n- `R1(config)#` interface f0/0\n- `R1(config-if)#` no shutdown\n- `R1(config)#`（或 `R1(config-if)#`）interface f0/0.10\n- `R1(config-subif)#` encapsulation dot1Q 10\n- `R1(config-subif)#` ip address 192.168.0.254 255.255.255.0（`f0/0.20` 同为 `R1(config-subif)#`）\n\n（4）PC1 无法 ping 通 PC2 的排查内容（任列两项及以上）：\n① 检查终端侧：PC1、PC2 的 IP 地址、子网掩码及**默认网关**（`192.168.0.254` / `192.168.1.254`）是否配置正确，主机防火墙是否禁用了 ICMP 回显；\n② 检查交换机侧：S1 的 `f0/1~f0/2`、`f0/3~f0/4` 是否正确划入对应 VLAN，`f0/24` 是否已开启 `trunk` 模式且 `allowed vlan` 放行了 VLAN 10 和 20；\n③ 检查路由器侧：R1 物理母接口 `f0/0` 是否已执行 `no shutdown` 处于 UP 状态，子接口 `f0/0.10` / `f0/0.20` 的 `encapsulation dot1Q` VLAN ID 与网关 IP 是否对应无误。",
      "partialSample": "【速记步骤：认准五级模式提示符，端交路三段查不通】\n1. S1 建 VLAN 与批量口：S1(config)# 进 vlan 10 为 S1(config-vlan)#；\n进 interface range f0/1-2 为 S1(config-if-range)# 配 access vlan 10。\n2. S1 Trunk 提示符：S1(config)# interface f0/24 ->\nS1(config-if)# switchport mode trunk 及 allowed vlan 10,20。\n3. R1 子口（f0/0.10、f0/0.20）提示符：R1(config-if)# no shutdown；\n子接口为 R1(config-subif)# 配 encapsulation dot1Q 10 与网关 IP。\n4. 排障：①查 PC 掩码、默认网关与防火墙；②查 S1 VLAN 与 trunk 放行；\n③查 R1 母口 f0/0 是否 no shutdown 及子口 dot1Q 封装。",
      "keypoints": [
        {
          "label": "① S1 VLAN 与批量端口提示符：(config)、(config-vlan) 与 (config-if-range)",
          "weight": 0.24,
          "patterns": [
            /config-vlan[\s\S]*config-if-range|config-if-range[\s\S]*config-vlan/i
          ]
        },
        {
          "label": "② S1 Trunk 端口提示符：(config) 进入 f0/24，(config-if) 配置 trunk",
          "weight": 0.2,
          "patterns": [
            /config-if\)#?\s*(switchport|interface)?|config-if/i
          ]
        },
        {
          "label": "③ R1 子接口名称与子接口提示符：f0/0.10、f0/0.20 及 (config-subif)",
          "weight": 0.28,
          "patterns": [
            /f0\/0\.10[\s\S]*f0\/0\.20[\s\S]*config-subif|config-subif[\s\S]*f0\/0\.10/i
          ]
        },
        {
          "label": "④ 跨 VLAN 不通排障要点：PC 网关/掩码、S1 Trunk 放行与 VLAN 划分、R1 母接口 no shutdown 与子接口 dot1Q 封装",
          "weight": 0.28,
          "patterns": [
            /(网关|no\s*shutdown|trunk|dot1q|防火墙)[\s\S]*(网关|no\s*shutdown|trunk|dot1q|vlan)/i
          ]
        }
      ],
      "techTokens": [
        "(config)",
        "(config-vlan)",
        "(config-if-range)",
        "(config-if)",
        "(config-subif)",
        "f0/0.10",
        "f0/0.20",
        "no shutdown",
        "trunk",
        "网关"
      ],
      "explanation": "熟记 Cisco IOS 五大配置子模式提示符：全局 `(config)#`、VLAN 模式 `(config-vlan)#`、单接口 `(config-if)#`、端口组范围 `(config-if-range)#`、路由器逻辑子接口 `(config-subif)#`；单臂路由排障按“终端网关 → 交换机 Access/Trunk → 路由器物理口 `no shutdown` 与子接口 `dot1Q`”三段式逐层定位。"
    },
    {
      "id": 296,
      "origNo": "学习通配置 433",
      "type": "config",
      "score": 3.0,
      "category": "三层交换机 SVI 跨 VLAN 路由配置",
      "figureImage": "./icons/q433-topology.png",
      "figureDirect": true,
      "figureCaption": "题 433（图 30-1）三层交换机 S1 SVI 路由拓扑（VLAN 10: 192.168.0.0/24，VLAN 20: 192.168.1.0/24）",
      "table": [
        [
          "VLAN / 主机",
          "网段 / IP 地址",
          "网关 (SVI)",
          "接入端口 / 掩码"
        ],
        [
          "VLAN 10",
          "192.168.0.0/24",
          "192.168.0.254",
          "f0/1 ~ f0/4"
        ],
        [
          "VLAN 20",
          "192.168.1.0/24",
          "192.168.1.254",
          "f0/5 ~ f0/8"
        ],
        [
          "PC1 (VLAN 10)",
          "192.168.0.1",
          "192.168.0.254",
          "255.255.255.0"
        ],
        [
          "PC2 (VLAN 20)",
          "192.168.1.1",
          "192.168.1.254",
          "255.255.255.0"
        ]
      ],
      "stem": "某公司使用三层交换机 S1 实现两个 VLAN 间路由（拓扑与规划如上图与上表）。请补全以下问题（1）~（3）：\n（1）新交换机首次上电、尚未配置任何 IP 地址时，最适合采用什么配置方式？\n（2）补全 S1 配置中 ①~⑥ 处的内容：\n  Switch> enable  // 进入 ①____ 模式\n  Switch# configure terminal  // 进入 ②____ 模式\n  Switch(config)# hostname S1\n  S1(config)# ③____  // 创建 VLAN 10（随后 name office -> exit）\n  S1(config)# interface range f0/1-4 -> switchport mode access\n  S1(config-if-range)# ④____  // 将 f0/1~f0/4 划入 VLAN 10\n  S1(config)# ⑤____  // 开启三层交换机的路由功能\n  S1(config)# ⑥____  // 创建并进入 VLAN 10 的虚拟接口（SVI），配置 192.168.0.254/24 并 no shutdown\n（3）补全 VLAN 20 网关配置及查看路由表命令：\n  S1(config)# interface vlan 20\n  S1(config-if)# ⑦____  // 配置 VLAN 20 的网关地址\n  S1(config-if)# no shutdown\n  S1# ⑧____  // 查看路由表，确认直连路由",
      "standardAnswer": "（1）首次上电配置方式：通过 Console 口（控制台端口）本地连接配置。\n（2）S1 基础、VLAN 与 SVI 配置补全：\n① 特权（或特权执行）模式\n② 全局配置模式\n③ vlan 10\n④ switchport access vlan 10\n⑤ ip routing\n⑥ interface vlan 10\n（3）VLAN 20 网关与路由表核验命令补全：\n⑦ ip address 192.168.1.254 255.255.255.0\n⑧ show ip route",
      "partialSample": "【速记步骤：连控制台建VLAN，开路由配SVI】\n1. 首次上电：通过 Console 口（控制台）本地连接配置。\n2. 基础与SVI：①特权模式 ②全局配置模式 ③vlan 10\n④switchport access vlan 10 ⑤ip routing ⑥interface vlan 10\n3. 网关查表：⑦ip address 192.168.1.254 255.255.255.0\n⑧show ip route",
      "keypoints": [
        {
          "label": "① 首次上电方式与模式识别：通过 Console 口本地配置；特权模式与全局配置模式",
          "weight": 0.2,
          "patterns": [
            /console[\s\S]*特权[\s\S]*全局/i
          ]
        },
        {
          "label": "② 创建并划入 VLAN 10：vlan 10 与 switchport access vlan 10",
          "weight": 0.22,
          "patterns": [
            /vlan\s+10[\s\S]*switchport\s+access\s+vlan\s+10/i
          ]
        },
        {
          "label": "③ 开启三层路由与进入 SVI：ip routing 与 interface vlan 10",
          "weight": 0.28,
          "patterns": [
            /ip\s+routing[\s\S]*(interface|int)\s+vlan\s+10/i
          ]
        },
        {
          "label": "④ VLAN 20 网关与查路由表：ip address 192.168.1.254 255.255.255.0 与 show ip route",
          "weight": 0.3,
          "patterns": [
            /192\.168\.1\.254\s+255\.255\.255\.0[\s\S]*show\s+ip\s+route/i
          ]
        }
      ],
      "techTokens": [
        "Console",
        "特权",
        "全局配置",
        "vlan 10",
        "switchport access vlan 10",
        "ip routing",
        "interface vlan 10",
        "ip address 192.168.1.254 255.255.255.0",
        "show ip route"
      ],
      "explanation": "三层交换机 SVI 跨 VLAN 互通标准闭环：`vlan <id>` 创建二层 VLAN 并划入 Access 端口 → `ip routing` 开启全局三层路由引擎 → `interface vlan <id>` 创建 SVI 虚拟接口并配网关 `ip address` + `no shutdown` → 特权模式下用 `show ip route` 验证直连 `C` 路由生成。"
    },
    {
      "id": 297,
      "origNo": "学习通论述 434",
      "type": "essay",
      "score": 2.0,
      "category": "路由原理与管理距离综合论述",
      "stem": "简述静态路由与动态路由的主要区别，并说明管理距离（AD）的作用；写出直连路由、静态路由、RIP、EIGRP（内部）和 OSPF 的默认管理距离。",
      "standardAnswer": "1. 静态路由与动态路由的主要区别：\n- 静态路由由网络管理员手工逐条配置，优点是配置简单直观、不发送路由更新报文、占用链路带宽与设备 CPU/内存开销极小、路径可控且安全性高；缺点是不能自动感知和适应网络拓扑变化，适合小型、稳定或末节网络。\n- 动态路由通过路由器运行路由协议自动交互拓扑/路由信息并计算维护路由表，优点是在链路故障或拓扑变化时能够自动重算收敛、可扩展性强，适合中大型及拓扑变化频繁的网络；缺点是配置较复杂且需消耗一定的网络带宽、内存与 CPU 资源。\n\n2. 管理距离（Administrative Distance，AD）的作用：\n管理距离（取值 0~255）用于衡量**不同路由信息来源（不同路由协议）的可信度/优先级**，数值越小表示可信度越高、越优先。当路由器从多种不同路由来源学到去往同一目标前缀（相同掩码长度）的多条路由时，优先选择管理距离最小的路由装入路由表。\n\n3. 常见路由来源的默认管理距离（Cisco IOS）：\n- 直连路由（Connected）：`0`\n- 静态路由（Static）：`1`\n- EIGRP（内部路由）：`90`\n- OSPF：`110`\n- RIP：`120`",
      "partialSample": "【速记口诀：静手配动收敛，AD越小越优记五数】\n1. 静态路由：管理员手工配置，省资源安全可控，不能自动适应拓扑，适小型稳定网。\n2. 动态路由：运行协议自动学习与自动收敛，扩展性强适中大型网，但耗带宽与 CPU。\n3. 管理距离 AD：衡量不同路由来源的可信度与优先级，数值越小越优先装入路由表。\n4. 默认 AD：直连路由为 0，静态路由为 1，EIGRP 为 90，OSPF 为 110，RIP 为 120。",
      "keypoints": [
        {
          "label": "① 静态与动态路由对比：手工配置/省资源/不自动收敛(小型稳定网) vs 协议自动学习收敛/耗资源(中大型网)",
          "weight": 0.3,
          "patterns": [
            /(手工|手动)[\s\S]*(自动|协议)[\s\S]*(拓扑|收敛|小型|大型)/i
          ]
        },
        {
          "label": "② 管理距离（AD）作用：衡量不同路由来源的可信度/优先级，数值越小越优先选入路由表",
          "weight": 0.25,
          "patterns": [
            /(可信度|优先级)[\s\S]*(越小|更小|最小)/i
          ]
        },
        {
          "label": "③ 直连与静态默认 AD：直连路由为 0，静态路由为 1",
          "weight": 0.2,
          "patterns": [
            /直连[\s\S]{0,25}\b0\b[\s\S]*静态[\s\S]{0,25}\b1\b/i
          ]
        },
        {
          "label": "④ 动态协议默认 AD：EIGRP(内部) 为 90，OSPF 为 110，RIP 为 120",
          "weight": 0.25,
          "patterns": [
            /(90[\s\S]*110[\s\S]*120|120[\s\S]*90[\s\S]*110)/i
          ]
        }
      ],
      "techTokens": [
        "手工配置",
        "自动收敛",
        "可信度",
        "越小越优先",
        "0",
        "1",
        "90",
        "110",
        "120"
      ],
      "explanation": "必背思科五大默认管理距离递增序列：`直连(0) < 静态(1) < EIGRP内部(90) < OSPF(110) < RIP(120)`（数值越小可信度越高）。切记区分：不同协议间先比 **管理距离 AD**，同一协议内再比 **度量值 Metric**。"
    },
    {
      "id": 298,
      "origNo": "学习通论述 435",
      "type": "essay",
      "score": 2.0,
      "category": "OSPF 链路状态机制深度论述",
      "stem": "简述 OSPF 协议的基本工作原理（请从邻居建立、链路状态数据库同步、路由计算和区域划分四个方面展开说明）。",
      "standardAnswer": "OSPF（开放式最短路径优先）是基于链路状态的内部网关协议，其核心工作原理可分为以下四个方面：\n\n1. 邻居发现与建立：\n运行 OSPF 的路由器在激活接口上周期性发送 `Hello` 报文（组播 `224.0.0.5`）以发现和维护直连邻居，协商区域 ID、认证及 Hello/Dead 计时器等参数（达到 `2-Way` 状态）；在广播多路访问网络中还会根据接口优先级与 Router ID 选举指定路由器（`DR`）和备份指定路由器（`BDR`），减少邻接关系数量。\n\n2. 链路状态数据库（LSDB）同步：\n建立邻接关系的路由器之间依次交换数据库描述报文（`DBD/DD`）、链路状态请求（`LSR`）、链路状态更新（`LSU`，携带各类 `LSA` 链路状态通告）和确认报文（`LSAck`），将链路状态信息在区域内泛洪，直至同一区域内所有路由器的 `LSDB` 完全一致，邻接状态达到 `Full`。\n\n3. 最短路径树与路由计算：\n每台路由器以自己为根节点，基于本地同步完成的 `LSDB` 独立运行 **Dijkstra（SPF，最短路径优先）算法**，以接口带宽累计开销（Cost）为度量值计算出一棵到达各目标网络的无环最短路径树，并将最优路径装入 IP 路由表；当拓扑变化时立即触发增量 LSA 更新与重算。\n\n4. 分层多区域划分（Area）：\n为适应中大型网络，OSPF 将自治系统划分为骨干区域（`Area 0`）和多个非骨干区域，非骨干区域通过区域边界路由器（`ABR`）与 `Area 0` 相连。详细拓扑 LSA 泛洪被严格限制在单个区域内部，从而显著减小了单台路由器的 `LSDB` 规模、降低了内存与 SPF 计算开销并加快了全网收敛速度。",
      "partialSample": "【速记口诀：握手选DR，泛洪同库，算SPF树分区】\n1. 邻居建立：发 Hello 报文达 2-Way 建邻居；广播网选举 DR 和 BDR 减少邻接。\n2. 数据库同步：交换 DBD/LSR/LSU/LSAck 泛洪 LSA，同步链路状态数据库 LSDB 达 Full。\n3. 路由计算：对 LSDB 运行 Dijkstra（SPF）算法，按 Cost 开销算无环最短路径树入路由表。\n4. 区域划分：骨干区域 Area 0 与非骨干区域经 ABR 互联，限制 LSA 泛洪、缩小 LSDB 规模。",
      "keypoints": [
        {
          "label": "① 邻居建立：发送 Hello 报文发现/维护邻居（广播多路访问网选举 DR/BDR）",
          "weight": 0.25,
          "patterns": [
            /hello[\s\S]*(邻居|dr|2-way)/i
          ]
        },
        {
          "label": "② 数据库同步：泛洪 LSA（DBD/LSR/LSU/LSAck）同步链路状态数据库 LSDB 达到 Full 状态",
          "weight": 0.25,
          "patterns": [
            /(lsa|lsdb|链路状态数据库)[\s\S]*(同步|泛洪|full)/i
          ]
        },
        {
          "label": "③ 路由计算：以自身为根运行 Dijkstra（SPF 最短路径优先）算法计算无环最优路由表",
          "weight": 0.25,
          "patterns": [
            /(dijkstra|spf|最短路径)[\s\S]*(无环|路由表|树|开销|cost)/i
          ]
        },
        {
          "label": "④ 区域划分：骨干区域 Area 0 与非骨干区域（ABR 互联），缩小 LSDB 规模与 LSA 泛洪范围",
          "weight": 0.25,
          "patterns": [
            /(area\s*0|骨干区域|区域划分)[\s\S]*(规模|泛洪|收敛|abr)/i
          ]
        }
      ],
      "techTokens": [
        "Hello",
        "DR",
        "BDR",
        "LSA",
        "LSDB",
        "Full",
        "Dijkstra",
        "SPF",
        "Area 0",
        "ABR"
      ],
      "explanation": "按题目指定的四个采分维度分段作答：① `Hello` 建邻居与选 `DR/BDR` → ② `LSA` 泛洪同步 `LSDB` 至 `Full` → ③ `Dijkstra (SPF)` 算法算无环最短路径树 → ④ `Area 0` 分层区域缩小 `LSDB` 与抑制泛洪。"
    },
    {
      "id": 299,
      "origNo": "学习通论述 436",
      "type": "essay",
      "score": 2.0,
      "category": "VLAN 间路由三种方案综合对比",
      "stem": "实现不同 VLAN 之间的通信有哪些常用方案？请比较传统多物理接口方式、单臂路由和三层交换机 SVI 方式的原理与特点。",
      "standardAnswer": "实现不同 VLAN 之间三层互通的常用方案主要有三种：**传统路由器多物理接口方式**、**单臂路由（Router-on-a-Stick）方式**和**三层交换机 SVI（交换虚拟接口）方式**。三者原理与特点对比如下：\n\n1. 传统多物理接口路由方式：\n- **原理**：路由器为每个 VLAN 分配一个独立的物理接口作为该 VLAN 的默认网关，分别连接交换机上归属对应 VLAN 的 Access 端口。\n- **特点**：配置简单直观、无需 802.1Q 标签封装；但每增加一个 VLAN 就必须消耗路由器和交换机各一个物理端口及一条网线，**物理接口消耗极大、扩展性极差**，仅适用于 VLAN 极少的早期极小型网络。\n\n2. 单臂路由（Router-on-a-Stick）方式：\n- **原理**：交换机与路由器之间仅用**一条物理链路**相连并配置为 `Trunk` 中继模式；在路由器单个物理接口下划分多个逻辑**子接口**（如 `f0/0.10`），分别封装对应 VLAN 的 `IEEE 802.1Q` 标签并配置网关 IP，跨 VLAN 流量经 Trunk 进入路由器完成软件路由后再从原链路返回。\n- **特点**：**显著节省了路由器与交换机的物理端口**；但所有跨 VLAN 流量均往返共享同一条物理链路并依赖路由器 CPU 软件转发，容易成为**带宽瓶颈**且存在单链路单点故障风险，适合中小型网络。\n\n3. 三层交换机 SVI（交换虚拟接口）方式：\n- **原理**：在三层交换机上启用 `ip routing`，为每个 VLAN 在设备内部创建逻辑虚拟接口 **SVI（`interface vlan <id>`）** 作为各 VLAN 网关，利用三层交换机专用 ASIC 硬件交换芯片（CEF“一次路由、多次交换”）直接在背板内部完成跨 VLAN 路由转发。\n- **特点**：无需外部路由器中转、不额外占用外部物理端口，具备**高背板带宽、微秒级低延迟的硬件线速转发能力**，扩展性与可靠性极高，是现代中大型企业与园区网的标准主流方案。",
      "partialSample": "【速记口诀：多口耗端口，单臂有瓶颈，三层线速】\n1. 三种常用方案：传统路由器多物理接口方式、单臂路由方式、三层交换机 SVI（交换虚拟接口）方式。\n2. 传统多物理接口：每 VLAN 分配独立物理接口接交换机 Access 端口；\n简单直观无需 802.1Q 封装，但消耗物理端口极大、扩展性差。\n3. 单臂路由：单条物理链路配 Trunk 中继，路由器划逻辑子接口封装 dot1Q 配网关；\n显著节省物理端口，但单链路易成带宽瓶颈且有单点故障。\n4. 三层交换机 SVI：启用 ip routing 创建虚拟接口 interface vlan（SVI）作网关，\n靠专用 ASIC 硬件芯片背板线速转发，高带宽低延迟适合中大型企业网。",
      "keypoints": [
        {
          "label": "① 列出三种常用方案：传统多物理接口路由、单臂路由、三层交换机 SVI 方式",
          "weight": 0.16,
          "patterns": [
            /(传统|多物理)[\s\S]*单臂路由[\s\S]*(三层交换|svi)/i
          ]
        },
        {
          "label": "② 传统多物理接口：每 VLAN 独占路由器物理口接交换机 Access 口；直观但浪费物理端口、扩展性差",
          "weight": 0.26,
          "patterns": [
            /(物理接口|物理端口)[\s\S]*(浪费|消耗|扩展性差|access)/i
          ]
        },
        {
          "label": "③ 单臂路由：单条 Trunk 链路 + 路由器逻辑子接口封装 dot1Q；节省端口但单链路易成带宽瓶颈/单点故障",
          "weight": 0.29,
          "patterns": [
            /子接口[\s\S]*(dot1q|802\.1q|trunk)[\s\S]*(瓶颈|节省|单点)/i
          ]
        },
        {
          "label": "④ 三层交换机 SVI：ip routing + interface vlan 虚拟网关 + ASIC 硬件线速转发；高带宽低延迟适合中大型网",
          "weight": 0.29,
          "patterns": [
            /(svi|虚拟接口|interface\s+vlan)[\s\S]*(硬件|asic|线速|高速|背板|大型)/i
          ]
        }
      ],
      "techTokens": [
        "多物理接口",
        "Access",
        "单臂路由",
        "Trunk",
        "子接口",
        "dot1Q",
        "带宽瓶颈",
        "三层交换机",
        "SVI",
        "ASIC",
        "线速转发"
      ],
      "explanation": "按“物理连接形态 + 转发原理 + 优缺点适用规模”横向对比三代演进：传统多物理口（费端口）→ 单臂路由（Trunk + `dot1Q` 子接口，省端口但单线瓶颈）→ 三层交换机 `SVI`（内部虚拟网关 + `ASIC` 硬件背板线速转发，企业网主流）。"
    },
    {
      "id": 300,
      "origNo": "学习通计算 440",
      "type": "calc",
      "score": 4.0,
      "category": "VLSM 子网五项参数计算",
      "table": [
        [
          "计算项目",
          "已知条件 / 待填结果"
        ],
        [
          "主机 IP 地址",
          "172.16.96.100"
        ],
        [
          "子网掩码",
          "255.255.248.0"
        ],
        [
          "① 网络地址",
          "____"
        ],
        [
          "② 主机位数",
          "____"
        ],
        [
          "③ 广播地址",
          "____"
        ],
        [
          "④ 第一个可用 IP 地址",
          "____"
        ],
        [
          "⑤ 最后一个可用 IP 地址",
          "____"
        ]
      ],
      "stem": "已知某主机的 IP 地址为 `172.16.96.100`，子网掩码为 `255.255.248.0`（如上表所示）。请完整计算并写出该主机所在子网的：① 网络地址、② 主机位数、③ 广播地址、④ 第一个可用 IP 地址、⑤ 最后一个可用 IP 地址。",
      "standardAnswer": "1. 掩码二进制与位数分析：\n子网掩码 `255.255.248.0` 中，第 3 字节 `248 = 11111000₂`（含 5 个连续的 1），第 4 字节为 `00000000₂`，因此网络前缀长度为 `8 + 8 + 5 = 21` 位（`/21`），第 3 字节的子网块步长为 `256 - 248 = 8`。\n\n2. 五项计算结果：\n① 网络地址：`172.16.96.0`（第 3 字节 `96 ÷ 8 = 12` 整除，`96 & 248 = 96`，主机位全置 0）\n② 主机位数：`11`（`32 - 21 = 11` 位，可用主机数为 `2^11 - 2 = 2046` 台）\n③ 广播地址：`172.16.103.255`（下一子网为 `172.16.104.0`，主机位全置 1 得第 3 字节 `96 + 8 - 1 = 103`，第 4 字节 `255`）\n④ 第一个可用 IP 地址：`172.16.96.1`（网络地址加 1）\n⑤ 最后一个可用 IP 地址：`172.16.103.254`（广播地址减 1）",
      "partialSample": "【速记步骤：减掩码算步长，整除定网络，头尾定可用】\n1. 步长分析：255.255.248.0 前缀 /21，第3字节步长 256 - 248 = 8。\n2. 五项计算结果：\n① 网络地址：172.16.96.0（96 ÷ 8 = 12 整除，主机位全置 0）\n② 主机位数：11（32 - 21 = 11 位，可用 2^11 - 2 = 2046 台）\n③ 广播地址：172.16.103.255（96 + 8 - 1 = 103，主机位全置 1）\n④ 第一个可用 IP 地址：172.16.96.1（网络地址加 1）\n⑤ 最后一个可用 IP 地址：172.16.103.254（广播地址减 1）",
      "keypoints": [
        {
          "label": "① 网络地址：172.16.96.0",
          "weight": 0.2,
          "patterns": [
            /172\.16\.96\.0(?!\d)/
          ]
        },
        {
          "label": "② 主机位数：11（32 - 21 = 11 位）",
          "weight": 0.2,
          "patterns": [
            /(?:主机位[^\d]{0,8}|=\s*|\b)11(?:\s*位|\b)/
          ]
        },
        {
          "label": "③ 广播地址：172.16.103.255",
          "weight": 0.2,
          "patterns": [
            /172\.16\.103\.255(?!\d)/
          ]
        },
        {
          "label": "④ 第一个可用 IP 地址：172.16.96.1",
          "weight": 0.2,
          "patterns": [
            /172\.16\.96\.1(?!\d)/
          ]
        },
        {
          "label": "⑤ 最后一个可用 IP 地址：172.16.103.254",
          "weight": 0.2,
          "patterns": [
            /172\.16\.103\.254(?!\d)/
          ]
        }
      ],
      "techTokens": [
        "172.16.96.0",
        "11",
        "172.16.103.255",
        "172.16.96.1",
        "172.16.103.254"
      ],
      "explanation": "快速口算口诀：掩码第 3 字节 `248` → 步长 `256 - 248 = 8`（`2^3`），主机位 `3 + 8 = 11` 位；IP 第 3 字节 `96` 恰好是 `8` 的整数倍，因此该子网横跨第 3 字节 `96 ~ 103`，首尾即 `172.16.96.0`（网络地址）与 `172.16.103.255`（广播地址），首末可用主机分别为 `172.16.96.1` 与 `172.16.103.254`。"
    }
  ]
};
