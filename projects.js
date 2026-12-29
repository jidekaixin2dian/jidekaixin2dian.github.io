'use strict';
window.PORTFOLIO_PROJECTS = [
  {
    "id": "fps",
    "name": "FPS 帧律",
    "repo": "fps-tune",
    "role": "原创项目",
    "category": "windows",
    "tags": "C# / WPF / .NET 10",
    "description": "给 Windows 游戏做调校。改动前留好原值，改动后在同一台电脑上测一遍，再决定要不要保留。",
    "image": "images/fps-200-home.webp",
    "imageAlt": "FPS 帧律 v2.0.0 的运行控制台，使用隔离的示例配置。",
    "subtitle": "这项设置改了，游戏跑得更稳了吗？",
    "problem": "系统设置、驱动画质和游戏准备散落在不同入口。改了什么、是否有效、怎样恢复，都需要清楚的记录。",
    "approach": "桌面端和命令行共用调校引擎。应用前逐项说明影响并保存可恢复的原值，应用后用同机 A/B 测试比较表现。",
    "result": "v2.0.0 支持 20 个需重启项目的单项复测。先采集 60 秒数据，手动重启后可以接着测，也可以只还原这一次改动。",
    "boundary": "前后差异不能单独证明改动有效。采集真实帧率需要 PresentMon，ICC 效果取决于应用支持，清理缓存后无法还原。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/fps-tune#readme"
      ],
      [
        "开局护航与跨重启复测 · v2.0.0",
        "https://github.com/jidekaixin2dian/fps-tune/releases/tag/v2.0.0"
      ],
      [
        "前后对照与收益档案 · v0.5.0",
        "https://github.com/jidekaixin2dian/fps-tune/releases/tag/v0.5.0"
      ],
      [
        "下载当前稳定版",
        "https://github.com/jidekaixin2dian/fps-tune/releases/latest"
      ],
      [
        "调校目录",
        "https://github.com/jidekaixin2dian/fps-tune/blob/main/catalog/catalog.json"
      ]
    ],
    "release": {
      "version": "2.0.0",
      "summary": "新增开局护航和显卡采样。20 个需重启的调校项可以在重启后接着测。",
      "date": "2026-12-27"
    }
  },
  {
    "id": "recall",
    "name": "Recall Search · 会话搜索",
    "repo": "dsh-recall-search",
    "role": "原创插件",
    "category": "agent",
    "tags": "DSH / JavaScript / SQLite",
    "description": "跨工作区搜旧对话，读一读前后文，把需要的那句话引用到当前草稿。",
    "subtitle": "记得那句话，忘了在哪次对话里？",
    "problem": "隔了几周再写发版文档，记得讨论过验收清单，却想不起是在哪个工作区。",
    "approach": "在运行 DSH 的电脑上建立索引，按会话归拢结果。点开一条消息就能读前后文，选中一句即可引用，发送时机由你决定。",
    "result": "v0.2.0 可以只搜会话标题、消息正文或附件名，也能限定起止日期。换到新会话后，引用的内容会插进已有草稿。",
    "boundary": "只搜索当前配置下有权访问且已建立索引的会话。附件只查文件名，引用只取消息正文。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-recall-search#readme"
      ],
      [
        "按位置和日期筛选 · v0.2.0",
        "https://github.com/jidekaixin2dian/dsh-recall-search/releases/tag/v0.2.0"
      ],
      [
        "社区目录已收录 · #20846",
        "https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/20846"
      ]
    ],
    "release": {
      "version": "0.2.0",
      "summary": "可按标题、正文或附件名搜索，再用日期缩小范围。找到原话后，选中就能引用。",
      "date": "2026-12-27"
    }
  },
  {
    "id": "factmesh",
    "name": "FactMesh · 汇报数字核对",
    "repo": "dsh-factmesh",
    "role": "原创插件",
    "category": "agent",
    "tags": "DeepSeek Harness / PPTX / XLSX",
    "description": "把 PPT 汇报里的数字与 Excel 底表逐项核对。点开一条差异，就能找到对应的幻灯片和单元格。",
    "subtitle": "汇报上的这个数字，来自底表的哪一格？",
    "problem": "每月更新汇报时，同一个指标可能换了页码或单元格。只看两个数是否相等，很难确认期间和单位也对得上。",
    "approach": "逐项展示页码、单元格和计算依据，保留人工确认的对应关系。下期换表后，按指标、期间和单位重新定位。",
    "result": "正式版 v0.1.0 支持逐项核对。v0.1.1-alpha.2 预览版可选文件和月份直接开始，默认取第一张可见的普通工作表，底表未变时跳过重复读取。",
    "boundary": "遇到无法求值的公式或尚未确认的对应关系，结果会单独标记，留给做报表的人核实。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-factmesh#readme"
      ],
      [
        "正式版 · v0.1.0",
        "https://github.com/jidekaixin2dian/dsh-factmesh/releases/tag/v0.1.0"
      ],
      [
        "预览版 · v0.1.1-alpha.2",
        "https://github.com/jidekaixin2dian/dsh-factmesh/releases/tag/v0.1.1-alpha.2"
      ],
      [
        "社区目录已收录 · #16933",
        "https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/16933"
      ]
    ],
    "release": {
      "version": "0.1.1-alpha.2",
      "summary": "预览版可按月份核对，底表未变时跳过重复读取。正式版为 v0.1.0。",
      "date": "2026-12-02"
    }
  },
  {
    "id": "receipt",
    "name": "Run Receipt · 定时任务验收箱",
    "repo": "dsh-run-receipt",
    "role": "原创插件 · Beta",
    "category": "agent",
    "tags": "DeepSeek Harness / Markdown",
    "description": "在 DSH 侧栏查一趟定时任务：消息送到了吗，这轮跑完了吗，约定的报告写出来了吗？",
    "subtitle": "计划跑完了，报告也交了吗？",
    "problem": "定时计划显示结束时，仍要翻会话和文件，才能知道报告是不是这一轮写的、有没有漏掉某一节。",
    "approach": "把计划的投递回执、对应会话和验收时的文件版本放在一起。可以为 Markdown 报告列出必需的标题。",
    "result": "v0.1.0-beta.2 支持按计划名查记录，也能核对本轮通过 apply_patch 写入的报告、文件版本和必需标题。",
    "boundary": "验收针对每次新建会话的原生计划。文件后来被其他运行改写时，当前文件版本与当时的验收记录分别显示。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-run-receipt#readme"
      ],
      [
        "Beta 发行说明",
        "https://github.com/jidekaixin2dian/dsh-run-receipt/releases/tag/v0.1.0-beta.2"
      ],
      [
        "社区目录已收录 · #20643",
        "https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/20643"
      ]
    ],
    "release": {
      "version": "0.1.0-beta.2",
      "summary": "Beta 版可按计划名查运行记录，核对本轮写出的报告版本和必需的 Markdown 标题。",
      "date": "2026-12-02"
    }
  },
  {
    "id": "context",
    "name": "ToolGate · 工具闸门",
    "repo": "dsh-toolgate",
    "role": "原创插件",
    "category": "agent",
    "tags": "DSH / MCP / JavaScript",
    "description": "给当前会话收起暂时用不到的工具。MCP 连接保持在线，需要时随时打开。",
    "subtitle": "工具可以很多，这一轮只带需要的。",
    "problem": "MCP 服务器越装越多，每个工具的完整 schema 都会进入请求。还没开始对话，上下文已被工具说明占去一部分。",
    "approach": "在组装下一轮请求前，按服务器分组隐藏工具定义。打开预算页，能看到每组工具大约占用多少上下文。",
    "result": "v0.3.0 可以为单个会话隐藏工具组，也可以恢复全局默认。会话关闭后，这些临时设置自动清除。",
    "boundary": "单个工具的开关仍是全局设置。预算为估算值，部分动态注册的工具无法隐藏。这是独立社区插件。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-toolgate#readme"
      ],
      [
        "按会话管理工具组 · v0.3.0",
        "https://github.com/jidekaixin2dian/dsh-toolgate/releases/tag/v0.3.0"
      ],
      [
        "Desktop 市场与 Web CLI 安装说明 · #19",
        "https://github.com/jidekaixin2dian/dsh-toolgate/pull/19"
      ],
      [
        "设置保存与共享操作 · #18",
        "https://github.com/jidekaixin2dian/dsh-toolgate/pull/18"
      ],
      [
        "当前发行版",
        "https://github.com/jidekaixin2dian/dsh-toolgate/releases/latest"
      ],
      [
        "开发与验证",
        "https://github.com/jidekaixin2dian/dsh-toolgate/blob/main/docs/development.md"
      ]
    ],
    "visual": "context",
    "release": {
      "version": "0.3.0",
      "summary": "给单个会话调整工具组，关闭会话后自动恢复。其他会话沿用各自的设置。",
      "date": "2026-12-11"
    }
  },
  {
    "id": "team",
    "name": "Team Flow · 团队插话助手",
    "repo": "dsh-team-flow",
    "role": "原创插件",
    "category": "agent",
    "tags": "DSH / TypeScript / Agent Teams",
    "description": "主代理在等队友时，你可以插一句话。主代理先接收新消息，队友继续工作。",
    "subtitle": "你说下一步，团队继续做。",
    "problem": "团队任务跑到一半想补充要求，主代理却在等队友返回，消息往往要等到下一步才能被读到。",
    "approach": "识别主代理会话里的插话，结束这一次等待。原消息仍由宿主读取，既不重复发送，也不会取消队友的任务。",
    "result": "v0.2.4 在主代理同时等待多个后台任务时，如果它读了插话还没回答就再次等待，插件会提醒它先回复。每次插话最多提醒一次。",
    "boundary": "需先启用 DSH 官方 Agent Teams。普通排队消息顺序不变。前台 PowerShell 插话另需适配模块，停止命令不会撤销已发生的写入。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-team-flow#readme"
      ],
      [
        "发布后的 Steer 文档与 CI 更新 · #17",
        "https://github.com/jidekaixin2dian/dsh-team-flow/pull/17"
      ],
      [
        "多任务等待与插话 · v0.2.4",
        "https://github.com/jidekaixin2dian/dsh-team-flow/releases/tag/v0.2.4"
      ],
      [
        "验证矩阵",
        "https://github.com/jidekaixin2dian/dsh-team-flow/blob/main/docs/verification.md"
      ],
      [
        "官方 Agent Teams",
        "https://github.com/deepseek-ai/deepseek-harness"
      ]
    ],
    "visual": "team",
    "release": {
      "version": "0.2.4",
      "summary": "等多个后台任务时，主代理如果读完插话又继续等待，插件会提醒它先回复一次。",
      "date": "2026-12-28"
    }
  },
  {
    "id": "files",
    "name": "File Actions · 文件与链接操作",
    "repo": "dsh-file-actions",
    "role": "原创插件",
    "category": "interface",
    "tags": "DSH / JavaScript / 文件操作",
    "description": "在聊天里右键点文件，就能预览、另存或打开。遇到代码引用，还能连同路径和行号一起复制。",
    "subtitle": "带走这段代码，也带上它的出处。",
    "problem": "Agent 给出文件后，复制路径、找应用、定位文件夹往往还要切换窗口。不同位置的引用也缺少统一操作入口。",
    "approach": "给聊天引用、交付卡片和工具结果加上右键菜单。代码引用能直接预览上下文，文件操作沿用宿主的路径授权。",
    "result": "v0.4.0 支持远程工作区。预览、下载和引用都指向远程文件，菜单会收起只适用于本机的操作。",
    "boundary": "可选应用取决于系统关联，文件访问遵守 DSH 授权。HTML 和 SVG 默认静态预览，阻止脚本和外部资源。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-file-actions#readme"
      ],
      [
        "远程工作区与文件预览 · v0.4.0",
        "https://github.com/jidekaixin2dian/dsh-file-actions/releases/tag/v0.4.0"
      ],
      [
        "文档预览与相对路径 · #28",
        "https://github.com/jidekaixin2dian/dsh-file-actions/pull/28"
      ],
      [
        "当前发行版",
        "https://github.com/jidekaixin2dian/dsh-file-actions/releases/latest"
      ],
      [
        "开发与验证",
        "https://github.com/jidekaixin2dian/dsh-file-actions/blob/main/docs/development.md"
      ]
    ],
    "release": {
      "version": "0.4.0",
      "summary": "远程文件也能直接预览、下载或引用。菜单会自动隐藏只适用于本机的选项。",
      "date": "2026-12-28"
    }
  },
  {
    "id": "todo",
    "name": "小明智能体 · 中文待办清单",
    "repo": "tokenow-todo-agent",
    "role": "实战题作品",
    "category": "agent",
    "tags": "Node.js / DeepSeek / REST",
    "description": "用日常中文记待办、改日期、勾掉已完成的事。对话旁边的看板跟着更新，任务保存在本地。",
    "subtitle": "把「明天交报告，优先级设为高」记到待办清单里。",
    "problem": "口头说的任务常带着日期、优先级或子任务。改同名待办时，也要先弄清指的是哪一条。",
    "approach": "基于词元启明的实战题模板实现。接入 DeepSeek 时，模型调用待办工具；没有密钥时，可以用本地中文规则处理常用指令。",
    "result": "支持分拆子任务、修改截止日期和按到期情况筛选。对话和看板共用本地存储，刷新页面后仍可继续。",
    "boundary": "完整自然语言理解需要配置自己的 DeepSeek 密钥。离线模式按内置中文规则解析。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/tokenow-todo-agent#readme"
      ],
      [
        "原始实战题模板",
        "https://github.com/TokeNow/todo-agent"
      ]
    ]
  },
  {
    "id": "desktop",
    "name": "DSH Windows MCP",
    "repo": "dsh-windows-mcp",
    "owner": "helloHub1212",
    "role": "上游贡献 · 已合入",
    "category": "agent",
    "tags": "DSH / Windows / MCP",
    "description": "给桌面控制开关划清会话边界，关闭时也从工具列表移除对应能力。",
    "subtitle": "给这一场对话开的桌面控制，只在这一场生效。",
    "problem": "一个宿主里可以同时跑多个会话。旧开关会影响其他窗口，关掉后请求里仍带着不可用工具。",
    "approach": "先把开关接到实际工具列表，再将授权改为按会话管理，并提供新会话默认值。",
    "result": "上游已合入 #5 和 #13，分别修复工具可见性与跨会话干扰。",
    "boundary": "这里记录我提交给社区项目的两项修改。",
    "links": [
      [
        "会话范围 · #13",
        "https://github.com/helloHub1212/dsh-windows-mcp/pull/13"
      ],
      [
        "工具列表 · #5",
        "https://github.com/helloHub1212/dsh-windows-mcp/pull/5"
      ]
    ]
  },
  {
    "id": "walk",
    "name": "出去一下 · 上海",
    "repo": "jidekaixin2dian.github.io",
    "category": "interface",
    "role": "个人项目",
    "tags": "Web / PWA / 上海",
    "description": "从上海二工大附近出发，按时间和预算挑一条短途路线。",
    "subtitle": "有半天时间，在上海可以去哪里走走？",
    "problem": "想临时出门时，查路线、算往返时间和预算往往比做决定更费劲。",
    "approach": "把出发点、可用时间和预算放进一次选择，用地点实景帮助辨认路线。",
    "result": "可以从浏览器打开，也提供单文件离线版，出门前就能把路线留在手边。",
    "boundary": "行前请核对当日交通、营业时间和天气。",
    "links": [
      [
        "打开《出去一下》",
        "https://jidekaixin2dian.github.io/go/"
      ],
      [
        "打开离线版",
        "https://jidekaixin2dian.github.io/go/出去一下-离线版.html"
      ]
    ]
  },
  {
    "id": "desk",
    "name": "PiWeb Desk",
    "repo": "piweb-desk",
    "role": "原创桌面外壳",
    "category": "windows",
    "tags": "Electron / Node.js",
    "description": "给 AI 编码工具一个桌面入口。任务通知、费用雷达和全局热键，让长任务更容易照看。",
    "image": "piweb-desk.png",
    "imageAlt": "PiWeb Desk 的真实桌面界面，显示 AI 会话与项目导航。",
    "subtitle": "任务在跑，人不用一直盯着窗口。",
    "problem": "浏览器里的 AI 编码会话容易被窗口淹没。任务完成了没有、今天花了多少、怎样快速回到项目，都需要更直接的入口。",
    "approach": "围绕 pi-web 构建 Windows 桌面外壳。监听会话结束状态、汇总 token 成本，提供系统托盘、全局热键和文件夹右键入口。",
    "result": "主分支的包版本为 1.3.0。可从托盘拉取模型列表、比较差异，先备份再合并到 models.json。用 Ctrl+Alt+P 就能呼出或隐藏窗口。",
    "boundary": "这是基于 agegr/pi-web 的第三方桌面外壳；AI 编码内核与 Web UI 来自上游项目。",
    "links": [
      [
        "主分支包版本",
        "https://github.com/jidekaixin2dian/piweb-desk/blob/main/package.json"
      ],
      [
        "主分支 · 模型列表差异与备份",
        "https://github.com/jidekaixin2dian/piweb-desk/commit/a9d5b5a3e7b6de0f068a9e4fffcdb689a7faba4c"
      ],
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/piweb-desk#readme"
      ],
      [
        "上游 pi-web",
        "https://github.com/agegr/pi-web"
      ]
    ]
  },
  {
    "id": "handoff",
    "name": "handoff",
    "repo": "handoff",
    "role": "原创 Skill",
    "category": "agent",
    "tags": "Agent Skills / Markdown",
    "description": "换个对话，项目接着做。先核实工作区，再把当前状态、下一步和证据入口交清楚。",
    "visual": "handoff",
    "subtitle": "上下文会换，项目的线索要留下。",
    "problem": "长任务换到新对话，往往要重讲背景。旧文档中的版本、已完成事项与计划又可能已经过期。",
    "approach": "先核实真实工作区，再把当前状态、下一步、关键约束和证据入口整理到轻量交接入口。原始证据保留，细节按需读取。",
    "result": "v0.2.0 可以识别换会话、换 Agent 等交接意图。先核对工作区，清理交接文档中的失效信息，再按长度、待办数量等条件决定是否拆出任务索引。",
    "boundary": "纯指令 Skill。交接时区分已验证结果、历史计划与待决定事项；不因整理交接而扩大清理或发布范围。",
    "links": [
      [
        "v0.2.0 发行记录",
        "https://github.com/jidekaixin2dian/handoff/releases/tag/v0.2.0"
      ],
      [
        "技能源码",
        "https://github.com/jidekaixin2dian/handoff/blob/main/skills/handoff/SKILL.md"
      ],
      [
        "交接示例",
        "https://github.com/jidekaixin2dian/handoff/blob/main/docs/example.md"
      ],
      [
        "使用说明",
        "https://github.com/jidekaixin2dian/handoff#readme"
      ]
    ],
    "release": {
      "version": "0.2.0",
      "summary": "换会话或换人接手时可触发交接，长交接按任务拆出索引。",
      "date": "2026-11-03"
    }
  },
  {
    "id": "storage",
    "name": "storage-analyzer",
    "repo": "storage-analyzer",
    "role": "Windows 维护分支",
    "category": "windows",
    "tags": "Python / PowerShell / HTML",
    "description": "先把空间看明白，再决定怎么清理。固定盘扫描、三级分诊与系统占用分析连成一份报告。",
    "visual": "storage",
    "subtitle": "空间从哪里来，清理之前先弄清楚。",
    "problem": "Windows 的编码、junction 和系统目录容易让磁盘报告失真。占得多，也不等于可以直接删除。",
    "approach": "基于 Khazix 的原始 skill 完成 Windows 特化：UTF-8、固定盘整机扫描、兼容链接覆盖诊断、服务状态提示与受边界约束的回收站删除。",
    "result": "从 v1.6.0 起，报告会交代哪些目录没能扫全。v1.7.0 修复了 Windows 打开文件夹后窗口藏在后台的问题。如果系统阻止切到前台，报告会提示去任务栏找已打开的窗口。",
    "boundary": "原始设计、分诊体系与安全模型来自数字生命卡兹克（Khazix）。我的工作是 Windows 特化与维护。系统占用段没有删除按钮；目录尺寸与驱动未匹配数不能直接当成可回收量。",
    "links": [
      [
        "打开报告中的文件夹 · v1.7.0",
        "https://github.com/jidekaixin2dian/storage-analyzer/releases/tag/v1.7.0"
      ],
      [
        "维护说明",
        "https://github.com/jidekaixin2dian/storage-analyzer#readme"
      ],
      [
        "扫描覆盖与诊断 · v1.6.0",
        "https://github.com/jidekaixin2dian/storage-analyzer/releases/tag/v1.6.0"
      ],
      [
        "原始项目",
        "https://github.com/KKKKhazix/khazix-skills"
      ]
    ],
    "release": {
      "version": "1.7.0",
      "summary": "在 Windows 报告中打开文件夹时，资源管理器会尝试切到前台。窗口留在后台时，报告会提示从任务栏打开。",
      "date": "2026-11-28"
    }
  },
  {
    "id": "codex",
    "name": "DSH Codex UI",
    "repo": "dsh-codex-ui",
    "owner": "MichengAI",
    "role": "开源贡献",
    "category": "interface",
    "tags": "UI / Theme tokens",
    "compact": true,
    "description": "在社区界面插件中修复发送按钮的语义色。主题切换后，关键操作仍然清楚可见。",
    "subtitle": "一个按钮，也值得把它修对。",
    "problem": "皮肤改写颜色别名后，发送按钮可能出现黑色背景、图标看不清的问题。",
    "approach": "把发送按钮颜色改为按钮语义色，减少对容易被皮肤覆盖的通用别名令牌的依赖。",
    "result": "修复提交已通过上游 PR #33 合入。项目的侧栏、搜索与会话导航由 MichengAI 社区维护。",
    "boundary": "我的参与是具体修复贡献。DSH Codex UI 的整体开发与维护属于上游社区。",
    "links": [
      [
        "已合入的 PR #33",
        "https://github.com/MichengAI/dsh-codex-ui/pull/33"
      ],
      [
        "社区上游",
        "https://github.com/MichengAI/dsh-codex-ui"
      ]
    ]
  },
  {
    "id": "pi",
    "name": "pi-web",
    "repo": "pi-web",
    "owner": "agegr",
    "role": "开源贡献",
    "category": "agent",
    "tags": "Provider catalog / API",
    "compact": true,
    "description": "改进模型发现端点和协议选择，修复拖选路径文字时目录窗口误关的问题。",
    "subtitle": "从读取模型列表，到选对工作目录。",
    "problem": "提供商的端点和协议各异；在目录选择器里拖选文字时，指针松在窗口外还会误关面板。",
    "approach": "从 provider 目录读取端点和协议，并让路径选择器检查拖选从哪里开始。",
    "result": "上游已合入 #1006、#1050 和 #1462，分别覆盖端点解析、协议保留和目录选择交互。",
    "boundary": "pi-web 由 agegr 维护。我参与了模型发现、协议配置和目录选择器交互的改进。",
    "links": [
      [
        "目录选择器 · #1462",
        "https://github.com/agegr/pi-web/pull/1462"
      ],
      [
        "保留 API 协议 · #1050",
        "https://github.com/agegr/pi-web/pull/1050"
      ],
      [
        "已合入的 PR #1006",
        "https://github.com/agegr/pi-web/pull/1006"
      ],
      [
        "社区上游",
        "https://github.com/agegr/pi-web"
      ]
    ]
  },
  {
    "id": "restart",
    "name": "DSH Desktop Restart",
    "repo": "dsh-desktop-restart",
    "owner": "luoshuizhiwei",
    "role": "上游贡献 · 已合入",
    "category": "interface",
    "tags": "DSH Desktop / 插件兼容",
    "description": "参与修复 DSH 桌面端升级后重启按钮变灰的问题，让插件能识别新版连接接口。",
    "subtitle": "让重启插件识别新版桌面端的连接接口。",
    "problem": "DSH 0.2.3 更换了连接接口。旧插件误以为宿主缺少服务，重启和保存设置都会失败。",
    "approach": "优先使用新版 admit 接口，并保留旧宿主的处理方式，让插件继续按宿主的判断执行操作。",
    "result": "上游合入了我的接口兼容补丁 #4，随后补齐真机所需的依赖注入，随 v0.4.14 发布。维护者在三个隔离宿主版本上做了真机复验。",
    "boundary": "插件由 luoshuizhiwei 维护。我负责此次接口适配，依赖注入和发行验证由上游完成。",
    "links": [
      [
        "兼容修复 · #4",
        "https://github.com/luoshuizhiwei/dsh-desktop-restart/pull/4"
      ],
      [
        "上游发行与真机验证 · v0.4.14",
        "https://github.com/luoshuizhiwei/dsh-desktop-restart/releases/tag/v0.4.14"
      ],
      [
        "上游项目",
        "https://github.com/luoshuizhiwei/dsh-desktop-restart"
      ]
    ]
  },
  {
    "id": "wallpaper",
    "name": "DSH Wallpaper Engine",
    "repo": "dsh-wallpaper-engine",
    "owner": "elysia395",
    "role": "上游贡献 · 已合入",
    "category": "interface",
    "tags": "Wallpaper / 场景渲染",
    "compact": true,
    "description": "让会话表格的玻璃底色可以单独关闭，也修复了场景壁纸等待首帧时的空白画面。",
    "subtitle": "保留喜欢的壁纸，也能单独调整表格的底色。",
    "problem": "开启壁纸的玻璃效果后，有时只想还原表格样式。另一个问题出现在场景加载时，首帧迟迟不来，壁纸可能一直空白。",
    "approach": "给会话表格单独加了底色开关，其他玻璃效果保留。场景加载时先显示作者原图，首帧超时则显示备用画面。",
    "result": "两项修改都已合入上游。#407 增加表格底色开关，#347 修复壁纸加载与回退。",
    "boundary": "壁纸引擎由 elysia395 与社区维护。我的贡献集中在表格显示和场景加载。",
    "links": [
      [
        "会话表格底色开关 · #407",
        "https://github.com/elysia395/dsh-wallpaper-engine/pull/407"
      ],
      [
        "场景壁纸首帧回退 · #347",
        "https://github.com/elysia395/dsh-wallpaper-engine/pull/347"
      ],
      [
        "研究分支",
        "https://github.com/jidekaixin2dian/dsh-wallpaper-engine"
      ],
      [
        "社区上游",
        "https://github.com/elysia395/dsh-wallpaper-engine"
      ]
    ]
  }
];
