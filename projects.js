'use strict';
window.PORTFOLIO_PROJECTS = [
  {
    "id": "fps",
    "name": "FPS 帧律",
    "repo": "fps-tune",
    "role": "原创项目",
    "category": "windows",
    "tags": "C# / WPF / .NET 10",
    "description": "把系统调校变成有依据的选择。从检测、审阅到实测与还原，开局前一次准备好。",
    "image": "images/fps-080-home.webp",
    "imageAlt": "FPS 帧律 v0.8.0 工作台，显示系统状态、开局准备和一键优化入口。",
    "subtitle": "这项调校值不值得留，用同一台电脑做一次 A/B 对照。",
    "problem": "系统设置、驱动画质和游戏准备散落在不同入口。改了什么、是否有效、怎样恢复，都需要清楚的记录。",
    "approach": "GUI 与 CLI 共用调校引擎，逐项解释状态、权限和副作用。写入受支持的设置前保存原值，再用同机 A/B 与性能会话判断是否保留。",
    "result": "v0.8.0 的优化目录有 49 项。某项读不到当前值时会单独说明原因，其余项目继续检测。「我的方案」也能保存本工具生成的 ICC 配色和数字振动设置。",
    "boundary": "不承诺固定帧率收益。真实 FPS 需要官方 PresentMon；ICC 效果取决于应用支持。缓存清理不能还原。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/fps-tune#readme"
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
      ],
      [
        "截图与更新说明 · v0.8.0",
        "https://github.com/jidekaixin2dian/fps-tune/releases/tag/v0.8.0"
      ]
    ],
    "release": {
      "version": "0.8.0",
      "summary": "单项检测失败时会标明原因，其余项继续检查。诊断包也会记录这些错误，并隐去用户名和路径。",
      "date": "2026-11-29"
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
        "社区目录申请 · #20643",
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
    "name": "Toolgate · 工具闸门",
    "repo": "dsh-toolgate",
    "role": "原创插件",
    "category": "agent",
    "tags": "DSH / MCP / JavaScript",
    "description": "让下一轮只带需要的工具。按 MCP 服务器管理工具 schema，同时照看服务器配置与 Skill。",
    "subtitle": "工具可以很多，这一轮只带需要的。",
    "problem": "MCP 服务器越装越多，每个工具的完整 schema 都会进入请求。还没开始对话，上下文已被工具说明占去一部分。",
    "approach": "把配置与暴露分开：按服务器分组，在 prompt 组装前隐藏不需要的工具 schema；MCP 进程继续运行，组可以随时恢复。",
    "result": "v0.2.7 按单个工具估算节省量。整组和组内工具同时关闭时只计算一次。MCP 配置被启动设置覆盖后，可以回到实际生效的配置文件里修改。",
    "boundary": "token 数是 schema 与 Skill 描述的估算，不是模型分词器的精确值。部分在 Agent 作用域动态注册的 MCP 工具不能由该插件隐藏。独立社区插件，不代表 DeepSeek 官方产品。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-toolgate#readme"
      ],
      [
        "工具预算与配置来源 · v0.2.7",
        "https://github.com/jidekaixin2dian/dsh-toolgate/releases/tag/v0.2.7"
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
      "version": "0.2.7",
      "summary": "可以查看单个工具占用的上下文预算。整组和单项都关闭时，节省量只计算一次。",
      "date": "2026-12-02"
    }
  },
  {
    "id": "team",
    "name": "Team Flow · 团队插话助手",
    "repo": "dsh-team-flow",
    "role": "原创插件",
    "category": "agent",
    "tags": "DSH / TypeScript / Agent Teams",
    "description": "主代理等队友时，也能及时接到你的新想法。结束这一次等待，队友继续工作。",
    "subtitle": "你说下一步，团队继续做。",
    "problem": "Agent Teams 的主代理停在 wait_agent 中时，新消息可能要等队友变化或等待超时后才能被下一步领取。",
    "approach": "复用宿主当版的官方 Team 工具，识别同一 Lead 的 user Steer，仅结束本次等待，再由原生 AgentLoop 领取原消息；不取消队友，也不重发消息。",
    "result": "v0.2.3 适配 DSH 0.2.3-alpha.3。主代理在 PTC 里等待队友时也能收到插话。如果 Workflow 工具改过名，可以在配置里填入新名称。",
    "boundary": "只响应同一主代理会话里的 Steer。正常排队的消息保留原有顺序，已经运行的工作流和队友继续执行。使用前需启用 DSH 官方 Agent Teams。",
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
        "插话与工作流兼容说明 · v0.2.3",
        "https://github.com/jidekaixin2dian/dsh-team-flow/releases/tag/v0.2.3"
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
      "version": "0.2.3",
      "summary": "等队友时可以插话。下一次前台工作流会等这条消息先处理，正在执行的工作流继续运行。",
      "date": "2026-12-02"
    }
  },
  {
    "id": "files",
    "name": "File Actions · 文件与链接操作",
    "repo": "dsh-file-actions",
    "role": "原创插件",
    "category": "interface",
    "tags": "DSH / JavaScript / 文件操作",
    "description": "从聊天里的文件引用，直接打开、预览、定位或另存。文件和链接的常用操作，放进右键菜单。",
    "subtitle": "看到文件，就能接着处理。",
    "problem": "Agent 给出文件后，复制路径、找应用、定位文件夹往往还要切换窗口。不同位置的引用也缺少统一操作入口。",
    "approach": "为聊天引用、交付卡片、工具结果和提供路径的侧栏接入右键菜单，沿用宿主的文件接口与路径授权。",
    "result": "v0.1.25 可以在文档预览标题上点右键，直接操作这份预览所属会话的文件。切换工作目录后，相对路径按新目录查找。预览的原文件暂时找不到时，可以重试。",
    "boundary": "用于 DSH 图形与 Web 界面。应用列表取决于系统关联；文件访问遵守宿主授权，HTML / SVG 默认静态预览并阻止脚本和外部资源。",
    "links": [
      [
        "项目文档",
        "https://github.com/jidekaixin2dian/dsh-file-actions#readme"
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
      "version": "0.1.25",
      "summary": "右键文档预览标题即可操作所属会话的文件。换工作目录后，相对路径也会跟着更新。",
      "date": "2026-12-02"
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
    "result": "公开主分支已将包版本更新到 1.2.0。可按提供商拉取模型列表、比较差异、备份后合并到 models.json，也可检查并更新内核。托盘通知与 Ctrl+Alt+P 快捷入口仍可使用。",
    "boundary": "这是基于 agegr/pi-web 的第三方桌面外壳；AI 编码内核与 Web UI 来自上游项目。",
    "links": [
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
        "修复提案 PR #100",
        "https://github.com/elysia395/dsh-wallpaper-engine/pull/100"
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
  },
  {
    "id": "sidebar",
    "name": "DSH Better Sidebar",
    "repo": "DSH-better-sidebar",
    "owner": "omdsh-dev",
    "role": "上游提案 · 开放中",
    "category": "interface",
    "tags": "Plugins / Workbench",
    "compact": true,
    "description": "提议让任务触发的侧栏在任务结束后自动收起，同时保留用户手动打开的面板。",
    "subtitle": "任务结束，把对话区还给正在聊天的人。",
    "problem": "子代理或后台任务会自动展开侧栏，结束后仍占用对话区。",
    "approach": "提供默认关闭的选项。当前会话的相关任务全部结束并持续空闲三秒后，收回由任务自动打开的侧栏。",
    "result": "截至 2026-12-02，侧栏自动收起提案 #738 仍在上游讨论中。",
    "boundary": "此处记录公开提案的行为，合入与发行进展见上游。",
    "links": [
      [
        "查看开放中的 #738",
        "https://github.com/omdsh-dev/DSH-better-sidebar/pull/738"
      ],
      [
        "研究分支",
        "https://github.com/jidekaixin2dian/DSH-better-sidebar"
      ],
      [
        "社区上游",
        "https://github.com/omdsh-dev/DSH-better-sidebar"
      ],
      [
        "插件接入文档",
        "https://github.com/omdsh-dev/DSH-better-sidebar/blob/main/docs/external-plugin-guide.md"
      ]
    ]
  }
];
