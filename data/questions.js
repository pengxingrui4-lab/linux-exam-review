/**
 * Linux 核心考点通关台 - 全卷 63 题精校题库与简答题多维采分点数据
 * 分值结构：单选(20×1.0) + 多选(15×1.0) + 填空(10×2.0) + 判断(10×1.0) + 简答(2×4.3 + 6×4.4 = 35.0) = 100.0 分
 * 注意：因选项每次随机打乱位置并重标 A/B/C/D，解析统一按具体命令/概念陈述，不硬编码原卷字母，杜绝洗牌后字母穿帮。
 */
window.QUESTION_BANK = [
  // ==================== 一、单选题（1~20，每题 1.0 分） ====================
  {
    id: 1,
    type: "single",
    score: 1.0,
    category: "权限与文件系统",
    stem: "目录的 `x` 权限表示（ ）。",
    options: [
      { id: "A", text: "可以 `cd` 进入该目录" },
      { id: "B", text: "可以执行该目录下的文件" },
      { id: "C", text: "可以读取该目录" },
      { id: "D", text: "可以在该目录下删除或创建文件" }
    ],
    answer: ["A"],
    explanation: "对目录而言：`r`（读）表示可用 `ls` 列出目录内容列表；`w`（写）表示可在目录内创建、删除或重命名文件（须配合 `x`）；`x`（执行/搜索）表示允许使用 `cd` 进入该目录并访问其下文件的元数据。"
  },
  {
    id: 2,
    type: "single",
    score: 1.0,
    category: "权限与文件系统",
    stem: "某文件的权限为 `-rwxr--r--`，正确的选项是（ ）。",
    options: [
      { id: "A", text: "其他用户对文件有执行权限" },
      { id: "B", text: "文件的所有者对文件只有读权限" },
      { id: "C", text: "同组用户对文件只有写权限" },
      { id: "D", text: "文件的权限值是 `744`" }
    ],
    answer: ["D"],
    typoNote: "原卷因网页排版连字符截断印为“-rwxr-”，还原完整权限串为“-rwxr--r--”（对应八进制 744）。",
    explanation: "`-rwxr--r--` 首字符 `-` 表示普通文件；所有者权限 `rwx` = 4+2+1 = `7`；同组用户权限 `r--` = `4`（仅只读）；其他用户权限 `r--` = `4`（仅只读，无执行权限）。因此八进制权限值为 `744`。"
  },
  {
    id: 3,
    type: "single",
    score: 1.0,
    category: "重定向与权限",
    stem: "普通用户执行 `ls -l /root > /tmp/test.txt` 的结果是（ ）。",
    options: [
      { id: "A", text: "显示 `/root` 目录和 `/tmp/test.txt` 文件信息" },
      { id: "B", text: "显示 `/root` 目录的详细列表，并重定向输出到 `/tmp/test.txt` 文件" },
      { id: "C", text: "将 `/root` 目录的详细列表重定向到 `/tmp/test.txt`，并报告错误" },
      { id: "D", text: "报告错误信息" }
    ],
    answer: ["D"],
    typoNote: "原卷扫描误印为“Is-1/root>/tmp/test.txt”，真实命令为“ls -l /root > /tmp/test.txt”。",
    explanation: "普通用户对超级管理员家目录 `/root`（默认权限 `700` 或 `550`）无读取权限，`ls` 无法获取列表，而是向标准错误（`stderr`，文件描述符 2）输出 `Permission denied`；而 `>` 仅重定向标准输出（`stdout`，描述符 1），故 `/tmp/test.txt` 为空文件，终端直接报告错误信息。"
  },
  {
    id: 4,
    type: "single",
    score: 1.0,
    category: "Vim 编辑器",
    stem: "在 Vim 编辑器的命令模式下，键入（ ）可在光标当前所在行下添加一新行。",
    options: [
      { id: "A", text: "`a`" },
      { id: "B", text: "`o`" },
      { id: "C", text: "`I`" },
      { id: "D", text: "`A`" }
    ],
    answer: ["B"],
    typoNote: "原卷中该正确项被 OCR 误识为数字“0”，标准 Vim 命令为小写字母“o”（若考场原卷仍印为 0，请选该项）。",
    explanation: "Vim 命令模式常用插入键：小写 `o` 在当前行下方新建一行并进入插入模式；大写 `O` 在当前行上方新建一行；小写 `a` 在光标后插入；大写 `I` 在当前行首插入；大写 `A` 在当前行尾插入。"
  },
  {
    id: 5,
    type: "single",
    score: 1.0,
    category: "基础文件命令",
    stem: "删除文件的命令为（ ）。",
    options: [
      { id: "A", text: "`mkdir`" },
      { id: "B", text: "`rmdir`" },
      { id: "C", text: "`mv`" },
      { id: "D", text: "`rm`" }
    ],
    answer: ["D"],
    explanation: "`rm`（remove）用于删除文件或目录（加 `-r` 递归删除目录）；`mkdir` 用于创建目录；`rmdir` 仅用于删除空目录；`mv` 用于移动或重命名文件。"
  },
  {
    id: 6,
    type: "single",
    score: 1.0,
    category: "重定向与管道",
    stem: "若文件 `file01` 中存在内容，执行 `date >> file01` 命令后，正确的选项是（ ）。",
    options: [
      { id: "A", text: "文件内容被复制" },
      { id: "B", text: "文件内容被打印" },
      { id: "C", text: "文件内容被覆盖" },
      { id: "D", text: "在尾部追加内容" }
    ],
    answer: ["D"],
    explanation: "`>>` 是标准输出追加重定向符，会将 `date` 输出的日期时间追加写入 `file01` 末尾而不破坏原有内容；单个 `>` 才会清空并覆盖原文件。"
  },
  {
    id: 7,
    type: "single",
    score: 1.0,
    category: "基础文件命令",
    stem: "在下列命令中，不能显示文本文件内容的命令是（ ）。",
    options: [
      { id: "A", text: "`more`" },
      { id: "B", text: "`less`" },
      { id: "C", text: "`tail`" },
      { id: "D", text: "`join`" }
    ],
    answer: ["D"],
    explanation: "`more`、`less`（分页浏览）和 `tail`（查看文件末尾）都是常用的文本内容查看命令；而 `join` 用于将两个文件中具有相同指定字段的行连接合并，并非单纯的文本查看命令。"
  },
  {
    id: 8,
    type: "single",
    score: 1.0,
    category: "进程管理",
    stem: "使进程无条件终止使用的命令是（ ）。",
    options: [
      { id: "A", text: "`kill -3`" },
      { id: "B", text: "`kill -15`" },
      { id: "C", text: "`killall -1`" },
      { id: "D", text: "`kill -9`" }
    ],
    answer: ["D"],
    explanation: "信号 `9`（`SIGKILL`）表示强制无条件立即终止进程，进程无法捕获、阻塞或忽略该信号；`15`（`SIGTERM`）是默认的正常终止信号；`1`（`SIGHUP`）常用于挂起或平滑重载配置；`3`（`SIGQUIT`）为退出并生成核心转储。"
  },
  {
    id: 9,
    type: "single",
    score: 1.0,
    category: "重定向与管道",
    stem: "若 `file1` 文件中有 1 行内容，`file2` 文件中有 3 行内容，执行完命令 `cat < file1 > file2` 后，`file2` 文件的内容有（ ）行。",
    options: [
      { id: "A", text: "`1`" },
      { id: "B", text: "`2`" },
      { id: "C", text: "`3`" },
      { id: "D", text: "`4`" }
    ],
    answer: ["A"],
    typoNote: "【高危防坑】原卷网页因未转义尖括号，浏览器把“<file1>”当成未知 HTML 标签吞掉了，导致卷面只显示“cat file2”！题库后台真题为“cat < file1 > file2”，后台标准答案锁死为 1 行！",
    explanation: "`cat < file1 > file2` 中，`< file1` 将 `file1`（1 行）作为输入重定向给 `cat`，`> file2` 以覆盖模式将这 1 行写入 `file2`（原有的 3 行被清空覆盖），因此最终 `file2` 中只有 `1` 行内容。"
  },
  {
    id: 10,
    type: "single",
    score: 1.0,
    category: "归档与压缩",
    stem: "对文件进行打包的命令为（ ）。",
    options: [
      { id: "A", text: "`gzip`" },
      { id: "B", text: "`dump`" },
      { id: "C", text: "`tar`" },
      { id: "D", text: "`dd`" }
    ],
    answer: ["C"],
    explanation: "`tar`（Tape Archive）是 Linux 标准的文件归档打包命令；`gzip` 仅负责单文件压缩（不能将多个文件直接打包成一个归档，常与 `tar -z` 配合）；`dump` 用于文件系统备份；`dd` 用于底层块拷贝转换。"
  },
  {
    id: 11,
    type: "single",
    score: 1.0,
    category: "文件查找与环境变量",
    stem: "（ ）命令可在环境变量 `PATH` 设置的目录中查找符合条件的命令文件所在位置。",
    options: [
      { id: "A", text: "`which`" },
      { id: "B", text: "`who`" },
      { id: "C", text: "`ll`" },
      { id: "D", text: "`echo`" }
    ],
    answer: ["A"],
    explanation: "`which` 专门在环境变量 `$PATH` 所列的目录路径中搜索可执行命令的绝对路径；`who` 查看当前登录用户；`ll`（`ls -l` 别名）列出文件详情；`echo` 输出字符串或变量值。"
  },
  {
    id: 12,
    type: "single",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "假设用户所使用的系统上有两块 IDE 硬盘，查询第二块硬盘的分区情况的命令为（ ）。",
    options: [
      { id: "A", text: "`fdisk -l /dev/hda`" },
      { id: "B", text: "`fdisk -l /dev/had`" },
      { id: "C", text: "`fdisk -l /dev/hdb`" },
      { id: "D", text: "`fdisk -l /dev/hdb2`" }
    ],
    answer: ["C"],
    typoNote: "原卷扫描误印为“DE硬盘”与“fdisk-1/dev/hdh”，真实题面为“IDE硬盘”及“fdisk -l /dev/hdb”（若考场原卷仍印 fdisk-1/dev/hdh，对应选该项）。",
    explanation: "传统 IDE 接口硬盘设备命名为 `/dev/hd[a-d]`，第一块为 `/dev/hda`，第二块整盘为 `/dev/hdb`（`/dev/hdb2` 仅指第二块硬盘的第 2 个分区），配合 `-l`（list）参数列出整块硬盘分区表。"
  },
  {
    id: 13,
    type: "single",
    score: 1.0,
    category: "进程管理",
    stem: "运行状态的进程由于某种原因可能变为（ ）。",
    options: [
      { id: "A", text: "就绪状态" },
      { id: "B", text: "活跃状态" },
      { id: "C", text: "完成状态" },
      { id: "D", text: "后备状态" }
    ],
    answer: ["A"],
    explanation: "操作系统进程三态转换中，处于运行状态（Running）的进程当分配的 CPU 时间片用完，或被更高优先级进程抢占时，会转换回**就绪状态**（Ready）等待下一次调度（若等待 I/O 则进入阻塞/等待状态）。"
  },
  {
    id: 14,
    type: "single",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "（ ）不是硬盘分区的正确方法。",
    options: [
      { id: "A", text: "1个主分区+1个扩展分区" },
      { id: "B", text: "2个主分区+1个扩展分区" },
      { id: "C", text: "3个主分区+1个扩展分区" },
      { id: "D", text: "4个主分区+1个扩展分区" }
    ],
    answer: ["D"],
    explanation: "在传统 MBR 分区表中，主分区表最多只能记录 **4 个**分区项，扩展分区本身也要占用 1 个主分区名额，因此满足 `主分区数 + 扩展分区数 ≤ 4`（扩展分区至多 1 个）。`4个主分区+1个扩展分区` 总数达到 5 个，超出上限，故不正确。"
  },
  {
    id: 15,
    type: "single",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "当使用 `mount` 命令进行设备或文件系统挂载时，需要用到的设备名称位于（ ）位置。",
    options: [
      { id: "A", text: "`/dev`" },
      { id: "B", text: "`/home`" },
      { id: "C", text: "`/bin`" },
      { id: "D", text: "`/etc`" }
    ],
    answer: ["A"],
    explanation: "Linux 中一切设备皆文件，所有硬件设备文件（如磁盘分区 `/dev/sda1`、光驱 `/dev/cdrom`）均统一存放在 `/dev`（devices）目录下。"
  },
  {
    id: 16,
    type: "single",
    score: 1.0,
    category: "进程管理",
    stem: "一个进程在某一时刻具有（ ）种状态。",
    options: [
      { id: "A", text: "`1`" },
      { id: "B", text: "`2`" },
      { id: "C", text: "`3`" },
      { id: "D", text: "`4`" }
    ],
    answer: ["A"],
    explanation: "虽然进程在整个生命周期中可以在多种状态（运行、就绪、睡眠/阻塞、停止、僵尸等）之间转换，但在**任意一个确定的时刻**，一个进程只能处于唯 **1** 种状态。"
  },
  {
    id: 17,
    type: "single",
    score: 1.0,
    category: "权限与文件系统",
    stem: "对文件 `abc` 实现所有用户都有读取和执行权限的命令是（ ）。",
    options: [
      { id: "A", text: "`chmod a+rx abc`" },
      { id: "B", text: "`chmod a+x abc`" },
      { id: "C", text: "`chmod a+wr abc`" },
      { id: "D", text: "`chmod u+rx abc`" }
    ],
    answer: ["A"],
    explanation: "`chmod` 符号模式中，`a`（all）代表所有用户（包含 `u` 所有者、`g` 同组用户、`o` 其他用户），`+rx` 表示增加读取（`r`）和执行（`x`）权限。`u+rx` 仅给所有者加权限，`a+wr` 加的是读写而非读与执行。"
  },
  {
    id: 18,
    type: "single",
    score: 1.0,
    category: "进程管理",
    stem: "若要使用进程名来结束进程，应使用（ ）命令。",
    options: [
      { id: "A", text: "`ps`" },
      { id: "B", text: "`kill`" },
      { id: "C", text: "`killall`" },
      { id: "D", text: "`pstree`" }
    ],
    answer: ["C"],
    typoNote: "原卷中该正确项被误印为“pss”，标准题库原文为“killall”（按进程名终止进程；若正式考卷仍印为 pss，请认准排除 ps/kill/pstree 后的这一项）。",
    explanation: "`kill` 命令接收的是进程号（PID）；若要直接按**进程名称**批量结束进程，应使用 `killall`（或 `pkill`）。`ps` 和 `pstree` 仅用于查看进程状态与进程树，不能终止进程。"
  },
  {
    id: 19,
    type: "single",
    score: 1.0,
    category: "用户与组管理",
    stem: "使用 `useradd` 命令指定用户的主目录需要（ ）参数。",
    options: [
      { id: "A", text: "`-g`" },
      { id: "B", text: "`-d`" },
      { id: "C", text: "`-u`" },
      { id: "D", text: "`-s`" }
    ],
    answer: ["B"],
    explanation: "`useradd` 常用参数：`-d`（home directory）指定用户主目录路径；`-g` 指定初始主组；`-G` 指定附加组；`-u` 指定 UID；`-s` 指定默认登录 Shell。"
  },
  {
    id: 20,
    type: "single",
    score: 1.0,
    category: "文件查找与环境变量",
    stem: "（ ）命令可以让用户快速查找到所需要的文件或目录。",
    options: [
      { id: "A", text: "`ll`" },
      { id: "B", text: "`locate`" },
      { id: "C", text: "`grep`" },
      { id: "D", text: "`vgscan`" }
    ],
    answer: ["B"],
    typoNote: "原卷题干将“查找到”误印为“杳找到”。",
    explanation: "`locate` 通过查询系统预先建立的文件索引数据库（`mlocate.db`，可由 `updatedb` 更新）实现毫秒级快速查找文件或目录路径；`grep` 用于在文件内容中搜索匹配文本行；`vgscan` 用于扫描 LVM 卷组。"
  },

  // ==================== 二、多选题（21~35，每题 1.0 分） ====================
  {
    id: 21,
    type: "multiple",
    score: 1.0,
    category: "进程管理",
    stem: "在 Linux 系统中，以下哪些是常用的进程管理命令？",
    options: [
      { id: "A", text: "`ps`" },
      { id: "B", text: "`top`" },
      { id: "C", text: "`netstat`" },
      { id: "D", text: "`kill`" }
    ],
    answer: ["A", "B", "D"],
    explanation: "`ps`（查看静态进程快照）、`top`（实时动态监控进程资源占用）和 `kill`（向进程发送信号终止/控制进程）均为进程管理核心命令；`netstat` 属于网络状态与端口查看工具。"
  },
  {
    id: 22,
    type: "multiple",
    score: 1.0,
    category: "网络配置与管理",
    stem: "以下哪些是 Linux 系统中常用的网络配置工具？",
    options: [
      { id: "A", text: "`ifconfig`" },
      { id: "B", text: "`ip`" },
      { id: "C", text: "`netstat`" },
      { id: "D", text: "`route`" }
    ],
    answer: ["A", "B", "D"],
    explanation: "`ifconfig`（配置网卡 IP/状态）、`ip`（`iproute2` 现代综合网络配置工具，可配置地址与路由）和 `route`（配置内核路由表）均可直接**修改和配置**网络参数；而 `netstat` 仅用于查看网络连接与监听状态，不能修改网络配置。"
  },
  {
    id: 23,
    type: "multiple",
    score: 1.0,
    category: "网络配置与管理",
    stem: "在 Linux 网络配置中，以下哪些命令可以用于查看网络接口信息？",
    options: [
      { id: "A", text: "`ifconfig`" },
      { id: "B", text: "`ip addr`" },
      { id: "C", text: "`netstat -i`" },
      { id: "D", text: "`ping`" }
    ],
    answer: ["A", "B", "C"],
    explanation: "`ifconfig`、`ip addr`（或 `ip a`）以及 `netstat -i`（显示所有网络接口收发包与 MTU 统计表）都可以查看本地网络接口信息；`ping` 用于发送 ICMP 回显请求测试目标主机连通性，无法列出本机网卡接口配置。"
  },
  {
    id: 24,
    type: "multiple",
    score: 1.0,
    category: "用户与组管理",
    stem: "在 Linux 系统中，关于用户和用户组管理的说法正确的有哪些？",
    options: [
      { id: "A", text: "`useradd` 命令用于创建新用户" },
      { id: "B", text: "`groupdel` 命令用于删除用户组" },
      { id: "C", text: "`usermod` 命令可以修改用户的所属用户组" },
      { id: "D", text: "`passwd` 命令只能修改当前用户的密码" }
    ],
    answer: ["A", "B", "C"],
    explanation: "`useradd` 创建新用户、`groupdel` 删除用户组、`usermod -g/-G` 修改用户主组或附加组均正确；`passwd` 命令在 `root` 管理员权限下可以通过 `passwd 用户名` 修改系统中任意用户的密码，并非只能改当前用户。"
  },
  {
    id: 25,
    type: "multiple",
    score: 1.0,
    category: "用户与组管理",
    stem: "在 Linux 系统中，下列关于用户与用户组管理的命令，正确的有哪些？",
    options: [
      { id: "A", text: "`useradd` 用于创建新用户" },
      { id: "B", text: "`groupdel` 用于删除用户组" },
      { id: "C", text: "`passwd` 用于修改用户密码" },
      { id: "D", text: "`usermod` 不能修改用户所属用户组" }
    ],
    answer: ["A", "B", "C"],
    explanation: "`usermod` 完全可以修改用户的所属用户组（如 `usermod -g 新主组 用户名` 或 `usermod -aG 附加组 用户名`），故排除该错误项，其余三项均正确。"
  },
  {
    id: 26,
    type: "multiple",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "以下哪些是 Linux 系统中常用的文件系统类型？",
    options: [
      { id: "A", text: "`ext4`" },
      { id: "B", text: "`xfs`" },
      { id: "C", text: "`btrfs`" },
      { id: "D", text: "`ntfs`" }
    ],
    answer: ["A", "B", "C"],
    explanation: "`ext4`（Ubuntu/Debian 等常用默认文件系统）、`xfs`（RHEL/CentOS 7+ 默认高性能日志文件系统）和 `btrfs`（支持写时复制与快照的现代 Linux 文件系统）都是 Linux 原生常用文件系统；`ntfs` 是 Windows 系统的专用文件系统。"
  },
  {
    id: 27,
    type: "multiple",
    score: 1.0,
    category: "网络配置与管理",
    stem: "在 Linux 系统中，关于网络配置的描述，下列哪些说法是正确的？",
    options: [
      { id: "A", text: "`ifconfig` 命令可以用来查看和配置网络接口信息。" },
      { id: "B", text: "`ip` 命令是现代 Linux 发行版中推荐使用的网络配置工具。" },
      { id: "C", text: "网络配置文件通常位于 `/etc/network/interfaces` 目录中。" },
      { id: "D", text: "`netstat` 命令可以用来查看网络连接状态。" }
    ],
    answer: ["A", "B", "D"],
    explanation: "`/etc/network/interfaces` 在早期 Debian/Ubuntu 中是一个**文件**而不是“目录”（且 RHEL/CentOS 的网卡配置目录为 `/etc/sysconfig/network-scripts/`），故该项表述错误；其余关于 `ifconfig`、`ip` 与 `netstat` 的描述均准确。"
  },
  {
    id: 28,
    type: "multiple",
    score: 1.0,
    category: "权限与文件系统",
    stem: "关于 Linux 文件权限，下列说法正确的有哪些？",
    options: [
      { id: "A", text: "`r` 权限表示可读，可以查看文件内容" },
      { id: "B", text: "`w` 权限表示可写，允许修改文件内容" },
      { id: "C", text: "`x` 权限对目录表示可以进入该目录" },
      { id: "D", text: "`chmod` 命令可以修改文件权限" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "四个选项全部正确：对普通文件而言 `r` 可读内容、`w` 可修改内容；对目录而言 `x` 允许 `cd` 进入目录；`chmod` 用于更改文件或目录的访问权限。"
  },
  {
    id: 29,
    type: "multiple",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "以下哪些是 Linux 系统中常用的文件系统类型？",
    options: [
      { id: "A", text: "`ext4`" },
      { id: "B", text: "`NTFS`" },
      { id: "C", text: "`XFS`" },
      { id: "D", text: "`Btrfs`" }
    ],
    answer: ["A", "C", "D"],
    explanation: "`ext4`、`XFS`、`Btrfs` 均为 Linux 主流原生文件系统类型；`NTFS` 是 Windows NT 系列操作系统的默认文件系统。"
  },
  {
    id: 30,
    type: "multiple",
    score: 1.0,
    category: "Shell 脚本",
    stem: "在 Linux 系统中，关于 Shell 脚本的描述，下列哪些说法是正确的？",
    options: [
      { id: "A", text: "Shell 脚本是以 `#!/bin/bash` 开头的文本文件。" },
      { id: "B", text: "Shell 脚本可以直接运行，无需编译。" },
      { id: "C", text: "Shell 脚本中的变量不需要声明类型。" },
      { id: "D", text: "Shell 脚本只能在图形界面下运行。" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Bash Shell 脚本首行通常以 `#!/bin/bash`（Shebang）声明解释器，属于解释型脚本无需编译，变量默认按无类型/字符串弱类型处理无需预先声明类型；Shell 脚本主要在命令行终端（CLI）或后台无图形环境下运行，并非只能在图形界面运行。"
  },
  {
    id: 31,
    type: "multiple",
    score: 1.0,
    category: "systemd 服务管理",
    stem: "在 Linux 系统中，关于 `systemd` 服务管理的描述，以下正确的有哪些？",
    options: [
      { id: "A", text: "使用 `systemctl start` 命令可以启动服务" },
      { id: "B", text: "`systemd` 是目前大多数 Linux 发行版采用的初始化系统" },
      { id: "C", text: "服务配置文件通常存放在 `/lib/systemd/system/` 目录下" },
      { id: "D", text: "`systemctl enable` 命令用于临时启动服务" }
    ],
    answer: ["A", "B", "C"],
    explanation: "`systemctl enable` 的作用是创建软链接以设置服务**开机自启**（并不立即临时启动当前服务，临时启动使用 `systemctl start`），故排除该项；其余三项均正确。"
  },
  {
    id: 32,
    type: "multiple",
    score: 1.0,
    category: "systemd 服务管理",
    stem: "在 Linux 系统中，关于 `systemd` 服务管理的说法正确的有哪些？",
    options: [
      { id: "A", text: "使用 `systemctl start` 命令可以启动服务" },
      { id: "B", text: "服务配置文件通常存放在 `/lib/systemd/system/` 目录" },
      { id: "C", text: "`enable` 命令用于设置服务开机自启" },
      { id: "D", text: "`systemd` 是 Linux 系统中唯一的初始化系统" }
    ],
    answer: ["A", "B", "C"],
    explanation: "`systemd` 虽然是主流发行版默认的初始化系统，但并非唯一（Linux 还有传统的 `SysVinit`、`Upstart`、Alpine 使用的 `OpenRC` 等），故“唯一的初始化系统”错误，其余三项正确。"
  },
  {
    id: 33,
    type: "multiple",
    score: 1.0,
    category: "权限与文件系统",
    stem: "在 Linux 系统中，关于文件权限的描述，以下正确的有哪些？",
    options: [
      { id: "A", text: "文件权限包括读（`r`）、写（`w`）、执行（`x`）三种基本权限" },
      { id: "B", text: "`chmod` 命令可以修改文件或目录的权限" },
      { id: "C", text: "文件所有者对文件的权限一定高于其他用户" },
      { id: "D", text: "使用 `ls -l` 命令可以查看文件的权限信息" }
    ],
    answer: ["A", "B", "D"],
    explanation: "文件权限可由所有者或 root 任意设定（例如执行 `chmod 007 file` 或 `chmod 466 file`），此时文件所有者的权限反而低于同组或其他用户，因此“一定高于其他用户”说法错误；其余三项正确。"
  },
  {
    id: 34,
    type: "multiple",
    score: 1.0,
    category: "systemd 服务管理",
    stem: "在 Linux 系统中，关于 `systemd` 服务管理的说法正确的有哪些？",
    options: [
      { id: "A", text: "使用 `systemctl start` 命令可以启动服务" },
      { id: "B", text: "`systemd` 是目前大多数 Linux 发行版默认的初始化系统" },
      { id: "C", text: "`systemctl enable` 命令用于临时启动服务" },
      { id: "D", text: "服务配置文件通常存放在 `/lib/systemd/system/` 目录下" }
    ],
    answer: ["A", "B", "D"],
    explanation: "`systemctl enable` 用于设置服务开机自动启动，而非临时启动服务（临时启动用 `systemctl start`），排除该错误项后其余三项均正确。"
  },
  {
    id: 35,
    type: "multiple",
    score: 1.0,
    category: "网络配置与管理",
    stem: "以下哪些是 Linux 系统中常用的网络配置命令？",
    options: [
      { id: "A", text: "`ifconfig`" },
      { id: "B", text: "`ip`" },
      { id: "C", text: "`netstat`" },
      { id: "D", text: "`route`" }
    ],
    answer: ["A", "B", "D"],
    explanation: "`ifconfig`、`ip`、`route` 均可用于配置网络接口地址或路由规则；`netstat` 是网络状态统计与连接查看命令，不具备网络参数修改配置能力。"
  },

  // ==================== 三、填空题（36~45，每题 2.0 分） ====================
  {
    id: 36,
    type: "blank",
    score: 2.0,
    category: "用户与组管理",
    stem: "Linux 系统中，用户账号信息存储在 ____ 文件中，而用户组信息存储在 ____ 文件中。",
    blanks: [
      { label: "第 1 空", standard: "/etc/passwd", accepted: ["/etc/passwd"] },
      { label: "第 2 空", standard: "/etc/group", accepted: ["/etc/group"] }
    ],
    explanation: "`/etc/passwd` 存放系统所有用户的基本账号属性（用户名、UID、GID、主目录、登录 Shell 等）；`/etc/group` 存放用户组名称、GID 及组成员列表（加密密码分别存放在 `/etc/shadow` 与 `/etc/gshadow`）。"
  },
  {
    id: 37,
    type: "blank",
    score: 2.0,
    category: "系统信息与内核",
    stem: "Linux 系统中，使用 ______ 命令可以查看内核版本信息，该命令位于 `/proc` 文件系统中。",
    blanks: [
      {
        label: "第 1 空",
        standard: "cat /proc/version",
        accepted: ["cat /proc/version", "/proc/version", "uname -r", "uname -a"],
        caseInsensitive: false
      }
    ],
    typoNote: "题干后半句特别提示“位于 /proc 文件系统中”，对应读取虚拟文件命令 `cat /proc/version`（常规查看内核版本命令 `uname -r` / `uname -a` 本系统亦兼容判对，正式考试建议紧扣 `/proc` 线索填 `cat /proc/version`）。",
    explanation: "`/proc/version` 是 `/proc` 伪文件系统中记录当前运行内核版本号、GCC 编译器版本及编译时间的虚拟文件，使用 `cat /proc/version` 即可查看（此外 `uname -r` 或 `uname -a` 也可查看内核版本）。"
  },
  {
    id: 38,
    type: "blank",
    score: 2.0,
    category: "目录结构与文件系统",
    stem: "在 Linux 文件系统中，______ 目录是用于存放临时文件的，系统重启后该目录下内容会被清空。",
    blanks: [
      { label: "第 1 空", standard: "/tmp", accepted: ["/tmp", "/tmp/"] }
    ],
    explanation: "`/tmp`（temporary）目录供所有用户和程序存放临时文件（默认具有 `1777` 粘滞位权限），系统重启或定期清理机制会清空其中的临时内容（对比：`/var/tmp` 通常跨重启保留更久）。"
  },
  {
    id: 39,
    type: "blank",
    score: 2.0,
    category: "用户与系统监控",
    stem: "在 Linux 中，通过 ______ 命令可以查看当前登录用户的信息，包括用户名、登录终端和登录时间。",
    blanks: [
      { label: "第 1 空", standard: "who", accepted: ["who", "w"] }
    ],
    explanation: "`who` 命令标准输出恰好包含当前已登录用户的**用户名、登录终端（tty/pts）和登录时间（及来源 IP）**三项核心信息（`w` 命令也能查看并额外附带负载和进程信息，考试首选填 `who`）。"
  },
  {
    id: 40,
    type: "blank",
    score: 2.0,
    category: "网络配置与管理",
    stem: "Linux 系统中，______ 文件用于配置系统的主机名，修改后需重启 `network` 服务或使用 `hostname` 命令临时生效。",
    blanks: [
      {
        label: "第 1 空",
        standard: "/etc/hostname",
        accepted: ["/etc/hostname", "/etc/sysconfig/network"]
      }
    ],
    explanation: "现代主流 Linux（CentOS 7+/Ubuntu/Debian）的主机名配置文件统一为 `/etc/hostname`（也可通过 `hostnamectl set-hostname` 修改）；早期 CentOS 6 传统教材中曾写在 `/etc/sysconfig/network` 的 `HOSTNAME=` 字段中，本系统对两种写法均兼容判对，考试优先推荐 `/etc/hostname`。"
  },
  {
    id: 41,
    type: "blank",
    score: 2.0,
    category: "软件包管理",
    stem: "使用 ______ 命令可以查看系统中已安装的 RPM 软件包列表，配合 `grep` 可进行关键字过滤。",
    blanks: [
      { label: "第 1 空", standard: "rpm -qa", accepted: ["rpm -qa", "rpm -q -a"] }
    ],
    explanation: "`rpm -qa`（`-q` query 查询，`-a` all 所有已安装包）用于列出系统全部已安装的 RPM 软件包，常配合管道如 `rpm -qa | grep ssh` 过滤指定软件。"
  },
  {
    id: 42,
    type: "blank",
    score: 2.0,
    category: "网络服务管理",
    stem: "在 Linux 系统中，______ 服务用于提供域名解析功能，其主配置文件为 `/etc/named.conf`。",
    blanks: [
      {
        label: "第 1 空",
        standard: "DNS",
        accepted: ["DNS", "named", "BIND", "bind"],
        caseInsensitive: true
      }
    ],
    explanation: "提供域名与 IP 地址相互解析的是 **DNS** 服务，Linux 下最常用的 DNS 服务器软件为 **BIND**，其守护进程服务名为 **`named`**，主配置文件正是 `/etc/named.conf`（填 `DNS`、`named` 或 `BIND` 均正确）。"
  },
  {
    id: 43,
    type: "blank",
    score: 2.0,
    category: "系统运行级别",
    stem: "在 Linux 系统中，用于查看当前系统运行级别信息的命令是 ______。",
    blanks: [
      { label: "第 1 空", standard: "runlevel", accepted: ["runlevel", "who -r"] }
    ],
    explanation: "`runlevel` 命令用于显示系统前一个运行级别和当前运行级别（例如输出 `N 3` 或 `3 5`；此外 `who -r` 也可查看运行级别，`systemd` 下查看默认 target 用 `systemctl get-default`，本题标准命令为 `runlevel`）。"
  },
  {
    id: 44,
    type: "blank",
    score: 2.0,
    category: "权限与文件系统",
    stem: "使用 ______ 命令可以修改文件或目录的权限，其权限表示可由 3 位八进制数组成。",
    blanks: [
      { label: "第 1 空", standard: "chmod", accepted: ["chmod"] }
    ],
    explanation: "`chmod`（change mode）用于修改文件或目录的访问权限，最常用 3 位八进制数字表示（如 `chmod 755 dir`、`chmod 644 file`，分别对应所有者、所属组、其他用户的 `r=4, w=2, x=1` 之和）。"
  },
  {
    id: 45,
    type: "blank",
    score: 2.0,
    category: "网络配置与管理",
    stem: "在 Linux 网络配置中，______ 文件是传统的静态 IP 地址配置文件（以 CentOS 为例）。",
    blanks: [
      {
        label: "第 1 空",
        standard: "/etc/sysconfig/network-scripts/ifcfg-eth0",
        accepted: [
          "/etc/sysconfig/network-scripts/ifcfg-eth0",
          "/etc/sysconfig/network-scripts/ifcfg-ens33",
          "ifcfg-eth0"
        ]
      }
    ],
    explanation: "在传统 CentOS/RHEL 系统中，网卡静态 IP 配置文件位于 `/etc/sysconfig/network-scripts/` 目录下，第一块传统以太网卡标准完整路径为 `/etc/sysconfig/network-scripts/ifcfg-eth0`（CentOS 7 常见网卡名亦有 `ifcfg-ens33`，考试建议填写完整路径 `/etc/sysconfig/network-scripts/ifcfg-eth0`）。"
  },

  // ==================== 四、判断题（46~55，每题 1.0 分） ====================
  {
    id: 46,
    type: "judge",
    score: 1.0,
    category: "Shell 脚本",
    stem: "在 `bash` 脚本中，`$?` 变量用于获取上一条命令的标准输出结果。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["B"],
    explanation: "**错误**。`$?` 保存的是上一条命令执行结束后的**退出状态码（返回值）**（`0` 表示成功，非 `0` 表示失败/异常），而非标准输出文本；捕获命令的标准输出结果应使用 `$(命令)` 或反引号 `` `命令` ``。"
  },
  {
    id: 47,
    type: "judge",
    score: 1.0,
    category: "网络服务管理",
    stem: "NFS 服务配置文件 `/etc/exports` 中，`\"/share 192.168.1.0/24(rw,sync)\"` 表示允许 `192.168.1.0` 网段主机以读写方式同步访问 `/share` 目录。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["A"],
    explanation: "**正确**。在 `/etc/exports` 中，`/share` 为共享目录，`192.168.1.0/24` 指定授权客户端网段，`rw` 表示读写权限（read-write），`sync` 表示数据同步写入内存与磁盘。"
  },
  {
    id: 48,
    type: "judge",
    score: 1.0,
    category: "systemd 服务管理",
    stem: "`systemd` 服务的配置文件必须以 `.service` 为扩展名且只能存放在 `/lib/systemd/system` 目录中。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["B"],
    explanation: "**错误**。`systemd` 服务单元文件**并非只能**存放在 `/lib/systemd/system`（或 `/usr/lib/systemd/system`）中，管理员自定义或覆盖优先级的配置文件常存放在 **`/etc/systemd/system/`**，运行时动态单元存放在 `/run/systemd/system/`。"
  },
  {
    id: 49,
    type: "judge",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "使用 `mkfs.ext4 /dev/sdb1` 命令会直接格式化分区，无需确认操作。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["A"],
    explanation: "**正确**。在 Linux 中对新建分区执行 `mkfs.ext4 /dev/sdb1` 会直接写入超级块与 inode 表完成格式化，默认不弹窗二次确认，因此执行格式化前务必核准设备名以防数据丢失。"
  },
  {
    id: 50,
    type: "judge",
    score: 1.0,
    category: "网络服务管理",
    stem: "Samba 服务主要用于实现 Linux 与 Windows 系统间的文件共享。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["A"],
    explanation: "**正确**。Samba 基于 SMB/CIFS 协议，专门用于实现 Linux/Unix 与 Windows 系统之间的跨平台目录文件共享及打印机共享（Linux 之间原生共享常使用 NFS）。"
  },
  {
    id: 51,
    type: "judge",
    score: 1.0,
    category: "归档与压缩",
    stem: "使用 `tar -czvf backup.tar.gz /home` 命令会将 `/home` 目录及其子目录完整打包并压缩。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["A"],
    explanation: "**正确**。`tar` 默认递归处理目录及其所有子目录：`-c` 创建归档、`-z` 调用 `gzip` 压缩为 `.tar.gz`、`-v` 显示打包过程、`-f` 指定输出归档文件名 `backup.tar.gz`。"
  },
  {
    id: 52,
    type: "judge",
    score: 1.0,
    category: "网络安全与防火墙",
    stem: "使用 `iptables -A INPUT -p tcp --dport 22 -j ACCEPT` 命令可以永久开放 SSH 服务端口。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["B"],
    explanation: "**错误**。直接在终端执行 `iptables -A ...` 添加的规则只保存在内核内存中（**临时生效**），系统重启或防火墙服务重启后即丢失；必须额外执行 `service iptables save` 或 `iptables-save > /etc/sysconfig/iptables` 持久化保存才能永久生效。"
  },
  {
    id: 53,
    type: "judge",
    score: 1.0,
    category: "进程管理",
    stem: "在 Linux 系统中，普通用户可以使用 `kill -9` 命令终止 `root` 用户启动的进程。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["B"],
    explanation: "**错误**。Linux 严格执行进程权限隔离，普通用户只能向自己所属（UID 匹配）的进程发送信号，无权终止 `root` 或其他用户的进程（除非通过 `sudo` 获得超级管理员授权）。"
  },
  {
    id: 54,
    type: "judge",
    score: 1.0,
    category: "磁盘与分区管理",
    stem: "LVM 逻辑卷可以在不卸载的情况下动态调整存储空间大小。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["A"],
    explanation: "**正确**。LVM（逻辑卷管理）的核心优势即为支持在线动态扩容（使用 `lvextend` 扩展逻辑卷后配合 `resize2fs` 或 `xfs_growfs`，无需卸载文件系统或停机即可扩大容量；注：`ext4` 缩容时则需先卸载）。"
  },
  {
    id: 55,
    type: "judge",
    score: 1.0,
    category: "权限与文件系统",
    stem: "`ext4` 文件系统支持最大 `16TB` 的单个文件且默认启用日志功能。",
    options: [
      { id: "A", text: "对" },
      { id: "B", text: "错" }
    ],
    answer: ["A"],
    explanation: "**正确**。在默认 `4KB` 块大小（Block Size）下，`ext4` 支持最大 `16TB` 的单个文件和最大 `1EB` 的文件系统总容量，并且默认启用日志（Journaling）校验机制以保障异常断电后的数据一致性。"
  },

  // ==================== 五、简答题（56~63，共 35.0 分） ====================
  {
    id: 56,
    type: "short",
    score: 4.3,
    category: "用户权限与 sudo 提权",
    stem: "在 Linux 系统中，当普通用户执行 `sudo` 命令时提示 `\"username is not in the sudoers file\"`，应如何解决？需写出具体操作步骤。",
    standardAnswer:
      "1. 切换至 root 用户：在终端执行 `su -`（或 `su - root`），输入 root 管理员密码登录；\n" +
      "2. 安全打开 sudoers 配置文件：执行 `visudo` 命令（推荐，保存时自动检查语法；或先执行 `chmod u+w /etc/sudoers` 再用 `vim /etc/sudoers` 编辑）；\n" +
      "3. 添加用户授权规则：找到 `root ALL=(ALL) ALL` 这一行，在其下方添加 `username ALL=(ALL) ALL`（也可将用户加入管理员组：`usermod -aG wheel username` 或 `usermod -aG sudo username`）；\n" +
      "4. 保存并验证权限：保存退出（若修改过 `/etc/sudoers` 权限需执行 `chmod 440 /etc/sudoers` 恢复只读），切换回 `username` 普通用户执行 `sudo -l` 或 `sudo ls /root` 验证生效。",
    keypoints: [
      {
        label: "① 切换至 root 超级管理员（su - / root）",
        weight: 0.25,
        patterns: [/su\s+-|su\s+root|\broot\b|超级管理员|超级用户|管理员身份|管理员账户/i]
      },
      {
        label: "② 使用 visudo 或编辑 /etc/sudoers 配置文件",
        weight: 0.28,
        patterns: [/visudo|\/etc\/sudoers|sudoers\.d/i]
      },
      {
        label: "③ 配置 ALL=(ALL) ALL 规则或加入 wheel/sudo 组",
        weight: 0.30,
        patterns: [/ALL\s*=\s*\(\s*ALL|NOPASSWD|usermod\s+-aG\s+(wheel|sudo)|gpasswd\s+-a.*\b(wheel|sudo)\b|加入\s*(wheel|sudo)\s*组/i]
      },
      {
        label: "④ 保存退出（恢复 440 权限）并切回普通用户验证 sudo",
        weight: 0.17,
        patterns: [/保存|wq|440|chmod\s+u-w|验证|测试|sudo\s+-l|切回|exit/i]
      }
    ],
    techTokens: ["su -", "root", "visudo", "/etc/sudoers", "ALL=(ALL) ALL", "wheel", "chmod 440", "sudo -l"],
    explanation: "出现该报错是因为当前普通用户未被列入 `/etc/sudoers` 授权列表或 `wheel`/`sudo` 管理员组。标准四步法：`su -` 切 root -> `visudo` 编辑 `/etc/sudoers` -> 添加 `username ALL=(ALL) ALL`（或 `usermod -aG wheel username`）-> 保存退出并切回普通用户验证。"
  },
  {
    id: 57,
    type: "short",
    score: 4.3,
    category: "用户与系统监控",
    stem: "Linux 系统中，使用什么命令可以查看当前登录用户的信息？请写出至少两个相关命令。",
    standardAnswer:
      "常用的查看当前登录用户信息的命令如下（任写两个及以上即可）：\n" +
      "1. `who`：显示当前已登录系统的所有用户名、登录终端（tty/pts）、登录时间及远程来源 IP；\n" +
      "2. `w`：显示当前登录用户列表及其所在终端、登录时间、系统平均负载，以及每个用户当前正在执行的进程命令；\n" +
      "3. `users`：以空格分隔简洁列出当前已登录系统的所有用户名；\n" +
      "4. `whoami`（或 `who am i` / `id` / `last`）：`whoami` 查看当前终端有效用户名，`who am i` 查看当前终端登录会话信息，`last` 查看用户近期登录历史记录。",
    keypoints: [
      {
        label: "① 写出 who 命令及作用（显示登录用户/终端/时间）",
        weight: 0.35,
        patterns: [/\bwho\b(?!\s*am)/i]
      },
      {
        label: "② 写出第二个核心命令（如 w / users / whoami / last / finger）",
        weight: 0.35,
        patterns: [/(?:^|[\s,，、；;`1-9.])w(?:$|[\s,，、；;：:`])|\busers\b|\bwhoami\b|who\s+am\s+i|\blast\b|\bfinger\b|\bid\b|\blogname\b/im]
      },
      {
        label: "③ 说明可查看的信息维度（用户名、登录终端 tty/pts、登录时间或正在运行的进程）",
        weight: 0.30,
        patterns: [/用户名|终端|tty|pts|登录时间|进程|负载|IP|会话|在线用户/i]
      }
    ],
    techTokens: ["who", "w", "users", "whoami", "last", "终端", "登录时间", "进程"],
    explanation: "最核心必背的两个命令是 `who` 和 `w`（再顺手加上 `users` 或 `whoami` 更稳妥），答题时既写出命令名，又简述各自显示的信息（用户名、登录终端、登录时间、当前运行进程），即可稳拿满分。"
  },
  {
    id: 58,
    type: "short",
    score: 4.4,
    category: "用户与组管理",
    stem: "Linux 系统中，`/etc/passwd` 文件的主要作用是什么？",
    standardAnswer:
      "`/etc/passwd` 是 Linux 系统的用户账户核心配置文件，主要作用是存储系统中所有用户（包括 root、系统伪用户和普通用户）的基本账号属性信息，供系统在用户登录认证、权限检查和环境初始化时读取。\n" +
      "该文件中每一行代表一个用户，由冒号 `:` 分隔为 7 个字段：\n" +
      "1. 用户名（登录名）；2. 密码占位符（通常为 `x`，真正的加密密码保存在 `/etc/shadow` 中）；3. 用户标识号（`UID`）；4. 用户主组标识号（`GID`）；5. 用户注释/描述信息；6. 用户家目录（主目录，如 `/home/user`）；7. 用户默认登录 Shell（如 `/bin/bash` 或 `/sbin/nologin`）。",
    keypoints: [
      {
        label: "① 定位核心作用：存储系统所有用户的基本账户/账号配置信息",
        weight: 0.30,
        patterns: [/用户.*(账号|账户|帐户|基本信息|配置信息)|存储.*用户.*信息|所有用户/i]
      },
      {
        label: "② 说明文件结构：每行一个用户、以冒号 : 分隔 7 个字段（或提及密码存于 /etc/shadow）",
        weight: 0.25,
        patterns: [/冒号|`:`|7\s*个字段|七个字段|shadow|占位符/i]
      },
      {
        label: "③ 列举关键身份字段：用户名、UID（用户ID）、GID（组ID）",
        weight: 0.25,
        patterns: [/\bUID\b|\bGID\b|用户\s*ID|组\s*ID/i]
      },
      {
        label: "④ 列举环境字段与系统用途：主目录（家目录）、默认登录 Shell、用于登录验证与权限映射",
        weight: 0.20,
        patterns: [/主目录|家目录|\/home|shell|\/bin\/bash|nologin|登录/i]
      }
    ],
    techTokens: ["/etc/passwd", "/etc/shadow", "UID", "GID", "主目录", "Shell", "/bin/bash", "7个字段"],
    explanation: "回答 `/etc/passwd` 作用时，记住两句话拿满分：① 它是存储系统所有用户基本账户信息的核心配置文件，用于登录识别与环境初始化；② 每行用冒号 `:` 分为 7 段（用户名、`x` 密码占位符、`UID`、`GID`、描述、家目录、登录 `Shell`，真密码在 `/etc/shadow`）。"
  },
  {
    id: 59,
    type: "short",
    score: 4.4,
    category: "进程管理",
    stem: "简述 Linux 中进程的概念及其基本状态。",
    standardAnswer:
      "1. 进程的概念：进程（Process）是程序在计算机上的一次动态执行过程，是操作系统进行资源分配和调度的基本单位（程序是保存在磁盘上的静态指令集合，而进程具有独立的 PID、内存空间和动态生命周期）。\n" +
      "2. Linux 进程的基本状态：\n" +
      "① 运行态与就绪态（Running/Runnable，`R`）：进程正在 CPU 上运行，或已准备就绪在运行队列中等待 CPU 调度；\n" +
      "② 睡眠/阻塞/等待态（Sleeping/Waiting）：进程因等待某事件或 I/O 资源而暂停，分为可中断睡眠态（`S`，可响应信号唤醒）和不可中断睡眠态（`D`，通常等待底层磁盘/硬件 I/O）；\n" +
      "③ 停止/暂停态（Stopped，`T`）：进程收到 `SIGSTOP` 等信号或处于调试跟踪状态而暂停执行；\n" +
      "④ 僵尸态（Zombie，`Z`）：进程已终止执行，但父进程尚未调用 `wait()` 回收其进程控制块（PCB）资源（此外生命周期还包含创建态与终止/死亡态 `X`）。",
    keypoints: [
      {
        label: "① 进程概念：程序的动态执行过程，操作系统资源分配和调度的基本单位",
        weight: 0.30,
        patterns: [/动态执行|执行过程|运行实例|资源分配|调度.*基本单位/i]
      },
      {
        label: "② 基本状态：运行态（Running / R）与就绪态（Ready）",
        weight: 0.25,
        patterns: [/运行(态|状态)|Running|就绪(态|状态)|Ready/i]
      },
      {
        label: "③ 基本状态：阻塞/等待/睡眠态（可中断睡眠 S / 不可中断睡眠 D）",
        weight: 0.25,
        patterns: [/阻塞(态|状态)|等待(态|状态)|睡眠(态|状态)|休眠|Sleeping|可中断/i]
      },
      {
        label: "④ Linux 特有状态：停止/暂停态（T）与僵尸态（Zombie / Z）或终止态",
        weight: 0.20,
        patterns: [/停止(态|状态)|暂停(态|状态)|僵尸(态|状态)|僵死|Zombie|终止(态|状态)|死亡态/i]
      }
    ],
    techTokens: ["动态执行", "资源分配", "调度", "运行态", "就绪态", "阻塞态", "睡眠态", "停止态", "僵尸态"],
    explanation: "本题分两部分计分：第一部分答出“程序的动态执行实例 + 系统资源分配和调度的基本单位”；第二部分答出通用三态（运行、就绪、阻塞/睡眠）并补充 Linux `ps/top` 五态代码（`R` 运行/就绪、`S/D` 可中断/不可中断睡眠、`T` 停止、`Z` 僵尸）即为教科书级满分答案。"
  },
  {
    id: 60,
    type: "short",
    score: 4.4,
    category: "系统日志与运维",
    stem: "请简述 Linux 系统中日志文件的作用及常见日志文件的存放位置。",
    standardAnswer:
      "1. 日志文件的主要作用：\n" +
      "记录系统内核、后台服务、用户登录操作及应用程序的运行事件与报错信息，主要用于：① 系统与服务故障诊断排查；② 安全审计、异常登录追踪与入侵取证；③ 系统性能监控与历史运行状态分析。\n" +
      "2. 常见存放位置：\n" +
      "Linux 系统日志文件默认集中存放在 `/var/log/` 目录下。常见核心日志文件包括：\n" +
      "- `/var/log/messages`（Debian/Ubuntu 为 `/var/log/syslog`）：记录系统常规运行信息与综合服务日志；\n" +
      "- `/var/log/secure`（Ubuntu 为 `/var/log/auth.log`）：记录用户认证、SSH 登录、sudo 提权等安全日志；\n" +
      "- `/var/log/dmesg` 与 `/var/log/boot.log`：记录内核硬件检测信息与系统引导启动日志；\n" +
      "- `/var/log/cron`：记录定时计划任务执行日志（另有 `/var/log/wtmp`、`/var/log/lastlog` 记录登录历史）。",
    keypoints: [
      {
        label: "① 日志作用：故障排查诊断 + 安全审计/入侵追踪 + 运行监控记录",
        weight: 0.32,
        patterns: [/故障|排错|排查|诊断|安全|审计|入侵|监控|运行状态|记录.*事件/i]
      },
      {
        label: "② 核心存放目录：/var/log（或 /var/log/）",
        weight: 0.33,
        patterns: [/\/var\/log/i]
      },
      {
        label: "③ 列举具体常见日志文件（如 messages / syslog / secure / auth.log / dmesg / boot.log / cron）",
        weight: 0.35,
        patterns: [/messages|syslog|secure|auth\.log|dmesg|boot\.log|cron|wtmp|lastlog|maillog/i]
      }
    ],
    techTokens: ["故障排查", "安全审计", "/var/log", "/var/log/messages", "/var/log/secure", "/var/log/syslog", "/var/log/dmesg", "boot.log"],
    explanation: "三大采分点：① 作用（故障排查 + 安全审计 + 状态监控）；② 总目录（`/var/log/`）；③ 至少举出 2~3 个典型具体日志文件名（如 `/var/log/messages` 系统综合日志、`/var/log/secure` 安全登录日志、`/var/log/dmesg` 内核日志）。"
  },
  {
    id: 61,
    type: "short",
    score: 4.4,
    category: "基础文件命令",
    stem: "请写出至少 3 个常用的 Linux 文件查看命令。",
    standardAnswer:
      "常用的 Linux 文本文件查看命令如下（写出任意 3 个及以上即可）：\n" +
      "1. `cat`：由第一行开始一次性连接并显示整个文件的全部内容（适合内容较短的文件，`cat -n` 可显示行号）；\n" +
      "2. `less`：功能强大的分页浏览命令，支持上下自由翻页（PageUp/PageDown）、`/关键字` 搜索且无需一次性加载大文件；\n" +
      "3. `more`：传统的分页显示文件内容命令（空格键向下翻一页，回车向下翻一行）；\n" +
      "4. `head`：查看文件开头部分的内容（默认显示前 10 行，可用 `head -n 行数` 指定）；\n" +
      "5. `tail`：查看文件末尾部分的内容（默认显示最后 10 行，`tail -f` 常用于实时动态追踪日志文件更新）；\n" +
      "（补充：`tac` 倒序显示文件、`nl` 带行号显示文件内容。）",
    keypoints: [
      {
        label: "① 写出全量查看命令（cat / tac / nl）",
        weight: 0.28,
        patterns: [/\bcat\b|\btac\b|\bnl\b/i]
      },
      {
        label: "② 写出分页浏览命令（more 或 less）",
        weight: 0.28,
        patterns: [/\bmore\b|\bless\b/i]
      },
      {
        label: "③ 写出首尾查看命令（head 或 tail）",
        weight: 0.28,
        patterns: [/\bhead\b|\btail\b/i]
      },
      {
        label: "④ 简述各命令的查看特点（如全部内容、分页翻页、前N行/末尾实时追踪）",
        weight: 0.16,
        patterns: [/全部|整个|分页|翻页|开头|前.*行|末尾|最后.*行|实时|行号/i]
      }
    ],
    techTokens: ["cat", "less", "more", "head", "tail", "tail -f", "分页"],
    explanation: "最经典的五剑客是 `cat`（看全部）、`more`/`less`（分页看大文件）、`head`（看头部）、`tail`（看尾部/`tail -f` 追日志）。考试时写出 3~4 个并各附半句用途说明即可稳拿满分。"
  },
  {
    id: 62,
    type: "short",
    score: 4.4,
    category: "网络安全与远程管理",
    stem: "请解释 Linux 系统中 SSH 服务的作用及其安全性保障措施。",
    standardAnswer:
      "1. SSH 服务的作用：\n" +
      "SSH（Secure Shell，安全外壳协议，默认端口 `22`，服务端守护进程 `sshd`）用于在不安全的网络环境中提供加密的远程命令行登录与系统管理，同时支持安全的远程命令执行、加密文件传输（`scp` / `sftp`）以及端口转发/隧道功能，替代明文传输易被窃听的 Telnet。\n" +
      "2. 安全性保障措施（协议机制 + 运维加固）：\n" +
      "① 加密传输与认证机制：采用非对称加密进行密钥交换与主机指纹校验（防中间人攻击），采用对称加密保护会话数据防窃听，配合哈希/MAC 校验数据完整性防篡改；\n" +
      "② 启用公钥密钥对认证：使用 `ssh-keygen` 生成密钥对，配置免密公钥登录并关闭纯密码认证（`PasswordAuthentication no`），杜绝暴力猜解密码；\n" +
      "③ 禁用 root 直接远程登录：在 `/etc/ssh/sshd_config` 中设置 `PermitRootLogin no`，改由普通用户登录后 `sudo` 提权；\n" +
      "④ 端口与访问控制加固：修改默认 `22` 端口、通过防火墙/`AllowUsers` 限制允许连接的 IP 网段与用户，并配合 `fail2ban` 封禁暴力破解 IP。",
    keypoints: [
      {
        label: "① SSH 作用：加密的远程登录管理、远程命令执行及安全文件传输（SCP/SFTP）",
        weight: 0.30,
        patterns: [/远程登录|远程管理|远程连接|远程控制|加密.*传输|安全文件传输|scp|sftp/i]
      },
      {
        label: "② 协议加密机制：非对称/对称加密通信、防窃听篡改与防中间人攻击",
        weight: 0.22,
        patterns: [/加密|非对称|对称|密文|防窃听|中间人|完整性|替代\s*telnet/i]
      },
      {
        label: "③ 认证加固：使用 SSH 公钥/密钥对认证、禁用密码登录或强密码策略",
        weight: 0.24,
        patterns: [/密钥|公钥|私钥|ssh-keygen|PasswordAuthentication|密码登录/i]
      },
      {
        label: "④ 访问加固：禁止 root 直接登录（PermitRootLogin no）、修改默认 22 端口、防火墙/IP 限制",
        weight: 0.24,
        patterns: [/禁止\s*root|禁用\s*root|PermitRootLogin|端口|22|防火墙|iptables|firewalld|AllowUsers|fail2ban|白名单/i]
      }
    ],
    techTokens: ["远程登录", "加密", "scp", "sftp", "公钥", "/etc/ssh/sshd_config", "PermitRootLogin no", "PasswordAuthentication", "22端口", "防火墙"],
    explanation: "前半问围绕“加密远程命令行登录管理 + 安全文件传输（SCP/SFTP）”；后半问结合协议自身（非对称+对称加密防窃听/中间人）与 `/etc/ssh/sshd_config` 四大加固（禁 root 登录、用公钥禁密码、改 22 默认端口、防火墙限 IP）作答，层次清晰拿满分。"
  },
  {
    id: 63,
    type: "short",
    score: 4.4,
    category: "归档与压缩",
    stem: "请列出至少三种常用的 Linux 压缩与解压缩命令。",
    standardAnswer:
      "常用的 Linux 压缩与解压缩命令如下（列出任意三种及以上即可）：\n" +
      "1. `tar`（打包并调用压缩/解压）：\n" +
      "   - 打包压缩：`tar -czvf archive.tar.gz 目录或文件`（`-z` 调用 gzip，`-j` 调用 bzip2，`-J` 调用 xz）；\n" +
      "   - 解包解压：`tar -xzvf archive.tar.gz`；\n" +
      "2. `gzip` / `gunzip`（处理 `.gz` 格式单文件）：\n" +
      "   - 压缩：`gzip filename`；解压缩：`gunzip filename.gz`（或 `gzip -d filename.gz`）；\n" +
      "3. `zip` / `unzip`（处理跨平台 `.zip` 格式）：\n" +
      "   - 压缩：`zip -r archive.zip 目录或文件`；解压缩：`unzip archive.zip`；\n" +
      "4. `bzip2` / `bunzip2`（或 `xz` / `unxz`）：\n" +
      "   - `bzip2 filename` 生成高压缩比 `.bz2` 文件，`bunzip2 filename.bz2`（或 `bzip2 -d`）解压缩；`xz` / `unxz` 用于 `.xz` 格式压缩与解压。",
    keypoints: [
      {
        label: "① 写出 tar 打包压缩/解压命令（如 tar -czvf / tar -xzvf）",
        weight: 0.30,
        patterns: [/\btar\b/i]
      },
      {
        label: "② 写出 gzip / gunzip（或 gzip -d）压缩解压命令",
        weight: 0.27,
        patterns: [/\bgzip\b|\bgunzip\b/i]
      },
      {
        label: "③ 写出第三种压缩解压工具（zip/unzip 或 bzip2/bunzip2 或 xz/unxz 或 7z）",
        weight: 0.27,
        patterns: [/\bzip\b|\bunzip\b|\bbzip2\b|\bbunzip2\b|\bxz\b|\bunxz\b|\b7z\b/i]
      },
      {
        label: "④ 说明对应的压缩与解压缩用法/参数（如 -czvf/-xzvf、-d、-r 及对应后缀名）",
        weight: 0.16,
        patterns: [/-c|-x|-z|-d|-r|\.tar\.gz|\.gz|\.zip|\.bz2|\.xz|压缩.*解压/i]
      }
    ],
    techTokens: ["tar", "tar -czvf", "tar -xzvf", "gzip", "gunzip", "zip", "unzip", "bzip2", "bunzip2", "xz"],
    explanation: "注意题目问的是“压缩**与解压缩**命令”，每组最好成对写出压缩与解压用法：① `tar -czvf` 与 `tar -xzvf`；② `gzip` 与 `gunzip`（或 `gzip -d`）；③ `zip -r` 与 `unzip`（或 `bzip2` 与 `bunzip2`）。"
  }
];
