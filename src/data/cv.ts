import type { Locale } from "@/i18n/config";

/** One line of a record: what it is, the problem, the design, the result or its status. */
export interface Row {
  name: string;
  problem: string;
  design: string;
  result: string;
}

export interface Block {
  title: string;
  rows: Row[];
  figure?: "layers" | "loop";
}

export interface Employer {
  id: string;
  org: string;
  role: string;
  note: string;
  period: string;
  summary?: string;
  blocks: Block[];
}

export interface Project {
  name: string;
  url: string;
  what: string;
  result: string;
}

export interface Cv {
  name: string;
  altName: string;
  title: string;
  city: string;
  description: string;
  abstract: string;
  keywords: string;
  /** Three projects, each followed from the business problem to the result. A cell can cover several stages. */
  breadth: { caption: string; note: string; heads: string[]; rows: { name: string; org: string; cells: { pic: string; s: string; t: string; span?: number }[] }[] };
  timeline: { period: string; org: string; note: string; role: string; focus: string; result: string }[];
  employers: Employer[];
  projects: Project[];
  education: string;
  labels: Record<
    | "abstract" | "keywords" | "contents" | "work" | "oss" | "contact" | "education" | "email"
    | "table1" | "period" | "org" | "role" | "focus" | "outcome"
    | "problem" | "design" | "result" | "project" | "what" | "selfTest"
    | "pdf" | "text" | "textNote" | "updated",
    string
  >;
}

export const EMAIL = "zdclink@gmail.com";
export const GITHUB = "https://github.com/dario-github";
export const LINKEDIN = "https://www.linkedin.com/in/dongcheng-dario-z-033637a0/";
export const PDF = "/cv.pdf";
export const TEXT = "/resume.md";

const repo = (name: string) => `${GITHUB}/${name}`;

export const CV: Record<Locale, Cv> = {
  zh: {
    name: "章东丞",
    altName: "Dongcheng (Dario) Zhang",
    title: "AI 平台产研负责人",
    city: "北京",
    description:
      "AI 平台产研负责人。先后在两家上市公司从零搭建 AI 平台并投产。数学本科，算法出身。负责 AI Native 研发组织、Agent 原生平台架构和业务落地。",
    abstract:
      "先后在蓝色光标、中文在线两家上市公司从零搭建 AI 平台并投产，负责产品方向、技术路线、研发团队和业务落地。带过 10 人技术团队；在中文在线向 CTO 汇报，下属一名产品总监。数学本科，算法出身，做过预训练语言模型、知识图谱和因果发现。在中文在线负责三方面工作：控制研发 Agent 的规模、成本和质量，设计 Agent 原生的平台架构，推进平台产品和业务落地。",
    keywords:
      "多 Agent 协同；Agent 成本控制；Harness；上下文工程；MCP；知识本体；意图编译；Agent 评测；多模态生成；RAG；知识图谱；因果推断",
    breadth: {
      caption: "三个项目，从业务问题一路做到投入使用",
      note: "图形为示意",
      heads: ["业务", "产品", "需求", "开发", "管理", "结果"],
      rows: [
        { name: "多模态 AI 平台", org: "中文在线", cells: [
          { pic: "two", s: "要细调，也要量产", t: "有人要精细控制，有人要批量出结果" }, { pic: "seven", s: "看 7 家，定一套", t: "调研 7 家同类产品，确定一套引擎、一套资产库" }, { pic: "model", s: "写清对象和约束", t: "写清平台的对象、关系、动作和约束" },
          { pic: "layers", s: "五层架构", t: "提出五层生成架构、平台本体和意图编译" }, { pic: "tree", s: "产品研发一起管", t: "产品和研发一起负责，向 CTO 汇报" }, { pic: "fewer", s: "少生成约三成", t: "从零搭建并投产，单段视频生成次数下降约三成" },
        ] },
        { name: "内部 AI 平台", org: "蓝色光标", cells: [
          { pic: "scattered", s: "工具零散", t: "各团队的 AI 工具零散，没有统一平台" }, { pic: "gathered", s: "收进一个平台", t: "从零做成低代码 SaaS，把工具收进来" }, { pic: "tune", s: "业务自己能调", t: "业务人员要能自己编排、调试、调参数" },
          { pic: "hub", s: "一个网关接入", t: "工具经 MCP 网关接入，路线转向 Agent + MCP" }, { pic: "team", s: "带 10 人", t: "带 10 人技术团队，给集团试点组做 3 轮培训" }, { pic: "build", s: "业务自己搭 Agent", t: "业务人员自己就能搭 Agent" },
        ] },
        { name: "图文生产和审稿", org: "蓝色光标", cells: [
          { pic: "watch", s: "驻场看流程", t: "去业务团队驻场，看人怎么做" }, { pic: "split", s: "哪几步交给 Agent", t: "按看到的流程，定哪些环节交给 Agent", span: 2 },
          { pic: "ship", s: "带队做进客户项目", t: "带技术团队开发，用在重点客户项目", span: 2 }, { pic: "gain", s: "效率 +90%\n成本 −50%", t: "图文效率提升约 90%，成本降约 50%" },
        ] },
      ],
    },
    timeline: [
      { period: "2026.05 至今", org: "中文在线", note: "上市公司", role: "AI 平台产研负责人", focus: "多 Agent 研发，多模态 AI 平台", result: "平台从零搭建并投产，单段视频生成次数下降约三成" },
      { period: "2023.05 至 2026.05", org: "蓝色光标", note: "上市公司", role: "技术副总监", focus: "内部 AI 平台，Agent，数据平台", result: "带 10 人技术团队，图文生产效率提升约 90%" },
      { period: "2021.07 至 2022.08", org: "奇绩创坛", note: "原 YC 中国", role: "因果算法研究员", focus: "因果推断，知识本体", result: "项目标签覆盖率 95% 以上" },
      { period: "2018.05 至 2021.05", org: "同花顺", note: "上市公司", role: "NLP 算法工程师", focus: "预训练语言模型，知识图谱", result: "CMU 合作的主算法负责人" },
      { period: "2013.09 至 2018.07", org: "同济大学", note: "", role: "本科（统招）", focus: "数学与应用数学", result: "含一年德语强化班" },
    ],
    employers: [
      {
        id: "col",
        org: "中文在线",
        role: "AI 平台产研负责人",
        note: "上市公司",
        period: "2026.05 至今",
        summary:
          "向 CTO 汇报，负责公司多模态 AI 平台的产品定义、技术路线、研发交付和业务落地，同时负责业财一体平台，产品总监向本人汇报。AI 平台从零搭建并投产，支持图像、视频、文本、语音生成和多语言视频本地化。",
        blocks: [
          {
            title: "AI Native 研发组织",
            figure: "loop",
            rows: [
              { name: "规模控制", problem: "常驻 Agent 增加后，约六成 token 消耗在统筹和沟通上", design: "按职能和上下文重新划分岗位，规则固定的工作改由脚本执行；开发和排查交给一次性子 Agent，任务相互独立时才并行，交回结论后关闭（图 1）", result: "平台研发的常驻 Agent 由 15 个减至 5 个，每天需人工决策的事项减少六成以上" },
              { name: "Token 成本", problem: "上下文缓存命中率已达 95% 以上，剩余成本主要取决于唤醒次数和上下文长度", design: "进度写入共享看板，Agent 之间只在交接和受阻时通信；通知先经脚本过滤再合并投递；按单个任务的总成本选用模型", result: "常驻 Agent 的日均唤醒次数和 token 用量均下降约三分之二" },
              { name: "质量控制", problem: "Agent 自报完成的结果需要核实", design: "开发和评审由不同 Agent 承担，合入前经过自动测试、代码评审和真实流程走查，并用变异测试检验测试用例；任务完成情况由另一模型对照证据核查", result: "首轮复核通过率由 51% 提高到 83%" },
              { name: "规则和模型", problem: "规则和提示词不断增加，部分没有效果", design: "逐条做对照实验：先写明判断标准再取数据，由两家厂商的模型独立评测；新机制先影子运行，写明样本数和截止日", result: "评测 304 条规则和检查，查出约四分之一应删除或合并" },
            ],
          },
          {
            title: "Agent 原生平台架构",
            figure: "layers",
            rows: [
              { name: "五层生成架构", problem: "图像和视频无法像代码那样编译验证，单次生成成本高", design: "分提示词、上下文、约束与校验、循环、编排五层（图 2）。主体一致性、色彩和音画对齐由程序校验，其余由人工判断；低清或 3D 预演确认后再生成高清", result: "已定为平台架构标准，部分已落地" },
              { name: "平台本体", problem: "功能增加后，对象、权限和计费的定义不统一", design: "统一定义平台的对象、关系、动作和约束，供用户界面和 Agent 共用。关系带版本和有效期，领域词汇可扩展，模型限制写入配置", result: "核心对象已落地；目标是新增模型和词汇时不改表结构" },
              { name: "意图编译", problem: "长提示词难以修改和复用，素材变动后引用错位", design: "创作意图先存成结构化的中间表示（IR），再由编译器生成提示词。相同输入得到相同输出，逐句可追溯来源；局部修改时，未声明修改的维度自动锁定", result: "编译器已实现，用标准样本做逐字回归测试" },
              { name: "参考控制", problem: "参考素材分散，同一主体每次生成不一致；视频模型不理解空间关系", design: "生成前固定主体、场景、光影、视角等参考条件并保存版本，主体的身份和外观分开管理。空间关系先用 3D 预演确定，再按视角分别生成参考图", result: "参考条件已用于平台；3D 预演经三轮单变量对照，模块已开发" },
              { name: "Agent 接口", problem: "功能较多，用户难以全部掌握；信息不全时 Agent 按默认值执行", design: "用户和 Agent 使用同一套接口、权限和审计，通过 MCP 对外开放。信息不全时 Agent 先追问；付费操作先报价，超出额度由人工确认", result: "主流程已接入 MCP，追问待全面开放；目标是九成以上功能可由 Agent 操作" },
            ],
          },
          {
            title: "平台产品与业务落地",
            rows: [
              { name: "产品定位", problem: "部分用户需要逐步控制，部分用户需要批量产出", design: "调研 7 家同类产品后，确定画布操作和 Agent 执行共用一套引擎和资产库。业务扩展到多个场景后，将定制流程拆分为可组合的通用能力", result: "几周内完成调整，新场景复用已有能力" },
              { name: "业务落地", problem: "工时和成本缺少统一口径，无法判断损耗在哪一步", design: "与内容团队统一工时和成本的统计口径，按条、按人核算，重建基线后从损耗最大的环节开始改", result: "按同一口径，一个团队的单条内容工时两个月内由 21.4 小时降至 5.1 小时，连续四周达到 12 小时以内的目标；单段视频生成次数一个月内下降约三成" },
              { name: "开发重点", problem: "重复生成占用成本，原因不明", design: "分析生产数据：重复生成中约 96% 修改过提示词，时长过长的片段约占生成费用的一半。据此将开发资源集中到首次生成质量和局部重新生成", result: "增加局部重新生成功能，缩短默认时长" },
            ],
          },
          {
            title: "业财一体平台",
            rows: [
              { name: "流程重构", problem: "一笔业务涉及 6 类单据，重复录入、重复审批", design: "新方案将合同、授权、结算、付款和核算合并为一条主线，信息一次录入，大额和特殊条款增加审批。产品总监负责产品设计，本人负责架构和研发", result: "按测算，流转环节可由 28 个减至 7 个" },
              { name: "规则计算和切换", problem: "授权靠人工核对，付款后还需再次录入凭证", design: "授权核对、分成计算和会计分录由系统按规则完成，每笔金额可追溯到合同条款。新旧账并行，逐月核对，按部门分批切换", result: "授权总目录、结算分析已交付，计划 2027 年一季度全面上线" },
            ],
          },
        ],
      },
      {
        id: "bluefocus",
        org: "蓝色光标",
        role: "技术副总监",
        note: "上市公司",
        period: "2023.05 至 2026.05",
        summary:
          "向事业部总经理汇报，带 10 人技术团队，负责内部 AI 平台、数据平台和多模态产品，确定技术路线由 Workflow + RAG 转为 Agent + MCP。本人入选集团总监级人才计划。",
        blocks: [
          {
            title: "",
            rows: [
              { name: "团队建设", problem: "业务团队对 AI 的掌握程度不一，开发资源有限", design: "按项目设小组，成员在项目初期到业务团队驻场，开发资源优先投入回报高的业务。为集团 AI 试点组培训 3 轮，在中欧商学院协同授课", result: "团队扩至 10 人，获 2024 年度集团 AI Native 奖；成员入选集团人才项目并晋升" },
              { name: "通用 Agent", problem: "复杂的分析和创作任务，固定流程无法覆盖", design: "规划与执行分两层，不同步骤使用不同模型，关键步骤支持人工介入。上下文分核心记忆、长期记忆、工作记忆和检索四层", result: "内部上线，用于数据策略等业务" },
              { name: "多 Agent 视频", problem: "片段前后不连贯，质量不稳定", design: "创意、生成、合成分别由不同 Agent 完成。用上一段的尾帧约束下一段的首帧；低清草稿由模型评分，达标后再生成高清成品", result: "开发为 SaaS 产品，为某国际酒店集团等客户定制交付" },
              { name: "内部 AI 平台", problem: "各团队的 AI 工具分散，没有统一平台", design: "从零搭建低代码平台，各团队的 AI 工具通过 MCP 网关统一接入，业务人员可自行编排 Agent", result: "整合各团队分散的 AI 工具，并投入使用" },
              { name: "图文生产和审稿", problem: "客户的图文生产和审稿依靠人工，耗时长", design: "驻场业务团队梳理图文生产和审稿流程，确定可由 Agent 承担的环节，在重点客户项目中落地", result: "图文生产效率提升约 90%，成本降低约 50%；审稿效率提升约 60%" },
              { name: "其他项目", problem: "策略资料多为非结构化，客户埋点标准不一", design: "策略数据平台、受众研究平台、AI 出题判卷；为某大型保险集团制定埋点规范", result: "均已投入使用或交付" },
            ],
          },
        ],
      },
      {
        id: "miracleplus",
        org: "奇绩创坛",
        role: "因果算法研究员",
        note: "原 YC 中国",
        period: "2021.07 至 2022.08",
        blocks: [
          {
            title: "",
            rows: [
              { name: "因果模型", problem: "投资样本存在选择偏差", design: "用贝叶斯网络建立创始人特征与项目结果的因果结构模型", result: "用于早期投资评估" },
              { name: "知识本体", problem: "审核标签扁平，难以归类和检索", design: "用语义聚类重构为层次化知识本体", result: "标签覆盖率 95% 以上" },
            ],
          },
        ],
      },
      {
        id: "hithink",
        org: "同花顺",
        role: "NLP 算法工程师",
        note: "上市公司",
        period: "2018.05 至 2021.05",
        blocks: [
          {
            title: "",
            rows: [
              { name: "因果发现", problem: "原算法只有 MATLAB 版本", design: "公司与卡内基梅隆大学（CMU）张坤教授团队的合作项目，任主算法负责人。复现 PC、FGES、ICA-LiNGAM 等算法；将局部非高斯因果发现算法改写为 Python，并加速矩阵计算", result: "在行业指数择时回测中用于筛选因子；Python 工具包已开源 [1]" },
              { name: "金融知识图谱", problem: "金融资讯量大，表述有歧义", design: "基于预训练语言模型做实体识别、关系抽取和歧义消解，构建概念、因果、事理三层图谱", result: "用于资讯选股和行业景气判断，资讯匹配个股的日均准确率 80% 以上" },
              { name: "知识表示", problem: "同一个词在不同语境中含义不同", design: "参与公司与爱丁堡大学 Jeff Pan 教授团队的合作；用上下文语义相似度改进歧义词识别平台", result: "歧义词识别效率提升 40%" },
            ],
          },
        ],
      },
    ],
    projects: [
      { name: "causal-discovery", url: repo("causal-discovery"), what: "局部非高斯因果发现算法（Local-NG-CD）的 Python 工具包，由 MATLAB 版改写", result: "命令行和 Python 两种调用方式" },
      { name: "nous", url: repo("nous"), what: "Agent 执行动作前的四层安全检查：规则推理、快速过滤、大模型语义判断、确定性复核", result: "60 个劫持场景：加上复核，拦截率 43.3% → 93.3%" },
      { name: "biomorphic-memory", url: repo("biomorphic-memory"), what: "Agent 长期记忆，图关联检索加动态衰减", result: "LongMemEval 逐项加组件：78.6% → 84.2% → 87.1%" },
      { name: "agent-self-evolution", url: repo("agent-self-evolution"), what: "AI 系统的回归测试，支持消融对照，得分变差自动回滚", result: "用固定测试集每日评测，5 个维度" },
      { name: "agent-harness-kit", url: repo("agent-harness-kit"), what: "编程 Agent 的规则模板和防错钩子，用于 Claude Code 和 Codex", result: "拦下被吞掉的报错、直推主分支、未经检查就覆盖在用脚本" },
    ],
    education: "同济大学，数学与应用数学，统招本科，2013.09 至 2018.07（含一年德语强化班）",
    labels: {
      abstract: "摘要", keywords: "关键词", contents: "目录", work: "工作经历", oss: "开源项目", contact: "教育与联系", education: "教育", email: "邮箱",
      table1: "工作经历和教育", period: "时间", org: "单位", role: "职务", focus: "方向", outcome: "结果",
      problem: "问题", design: "做法", result: "结果和进度", project: "项目", what: "内容", selfTest: "自测结果与特点",
      pdf: "PDF 简历", text: "纯文字版", textNote: "更详细的纯文字版，供招聘方的 AI 助手阅读：", updated: "更新于 2026 年 12 月",
    },
  },
  en: {
    name: "Dongcheng (Dario) Zhang",
    altName: "章东丞",
    title: "Head of Product & Engineering, AI Platform",
    city: "Beijing",
    description:
      "Head of product and engineering for an AI platform. Has built AI platforms from scratch and put them into production at two listed companies. Trained in mathematics and algorithms.",
    abstract:
      "I have built AI platforms from scratch and put them into production at two listed companies, BlueFocus and COL, with responsibility for product direction, technical direction, the R&D team and business adoption. I have led a technical team of 10; at COL I report to the CTO and a product director reports to me. I trained in mathematics and started out in algorithms: pretrained language models, knowledge graphs and causal discovery. At COL I work on three things: controlling the number, cost and quality of R&D agents, designing an agent-native platform, and bringing the platform into business use.",
    keywords:
      "multi-agent systems; agent cost control; harness; context engineering; MCP; ontology; intent compilation; agent evaluation; multimodal generation; RAG; knowledge graphs; causal inference",
    breadth: {
      caption: "Three projects, followed from the business problem to real use",
      note: "Drawings are schematic",
      heads: ["Business", "Product", "Requirements", "Engineering", "Management", "Result"],
      rows: [
        { name: "Multimodal AI platform", org: "COL", cells: [
          { pic: "two", s: "Fine control and bulk", t: "Some users want fine control, others want results in bulk" }, { pic: "seven", s: "7 compared, 1 chosen", t: "Compared 7 products, then chose one engine and one asset library" }, { pic: "model", s: "Objects and limits", t: "Defined objects, relations, actions and constraints" },
          { pic: "layers", s: "Five layers", t: "Proposed the five-layer architecture, ontology and intent compiler" }, { pic: "tree", s: "Product + engineering", t: "Own product and engineering; report to the CTO" }, { pic: "fewer", s: "30% fewer generations", t: "From zero to production; about 30% fewer generations per clip" },
        ] },
        { name: "Internal AI platform", org: "BlueFocus", cells: [
          { pic: "scattered", s: "Scattered tools", t: "Each team had its own AI tools and no shared platform" }, { pic: "gathered", s: "One platform", t: "A low-code SaaS platform that brings the tools together" }, { pic: "tune", s: "Staff tune it", t: "Business staff orchestrate, debug and tune by themselves" },
          { pic: "hub", s: "One gateway", t: "One MCP gateway; moved the team to Agent + MCP" }, { pic: "team", s: "Team of 10", t: "Led a technical team of 10; trained the group's pilot teams" }, { pic: "build", s: "Staff build agents", t: "Business teams build their own agents" },
        ] },
        { name: "Content production and review", org: "BlueFocus", cells: [
          { pic: "watch", s: "Watch the work", t: "Sat with the business team to see how people work" }, { pic: "split", s: "Which steps go to agents", t: "Decided which steps to hand to agents, based on what we saw", span: 2 },
          { pic: "ship", s: "Shipped to a client", t: "Led the technical team that built it; used on a key client project", span: 2 }, { pic: "gain", s: "+90% output\n−50% cost", t: "Production about 90% more efficient, at about 50% lower cost" },
        ] },
      ],
    },
    timeline: [
      { period: "May 2026 – now", org: "COL (中文在线)", note: "listed", role: "Head of Product & Engineering, AI Platform", focus: "Multi-agent R&D, multimodal AI platform", result: "Platform in production; about 30% fewer generations per clip" },
      { period: "May 2023 – May 2026", org: "BlueFocus", note: "listed", role: "Deputy Technical Director", focus: "Internal AI platform, agents, data platform", result: "Led a team of 10; content production about 90% more efficient" },
      { period: "Jul 2021 – Aug 2022", org: "MiraclePlus", note: "formerly YC China", role: "Causal Algorithm Researcher", focus: "Causal inference, ontology", result: "Over 95% tag coverage" },
      { period: "May 2018 – May 2021", org: "HiThink RoyalFlush", note: "listed", role: "NLP Algorithm Engineer", focus: "Pretrained language models, knowledge graphs", result: "Algorithm lead in the CMU project" },
      { period: "Sep 2013 – Jul 2018", org: "Tongji University", note: "", role: "B.S.", focus: "Mathematics and Applied Mathematics", result: "Includes a one-year intensive German program" },
    ],
    employers: [
      {
        id: "col",
        org: "COL (中文在线)",
        role: "Head of Product & Engineering, AI Platform",
        note: "listed company",
        period: "May 2026 – now",
        summary:
          "Report to the CTO. Own product definition, technical direction, delivery and business adoption of the company's multimodal AI platform, and lead the development of the business and finance platform, whose product director reports to me. The AI platform was built from scratch and is in production: image, video, text and speech generation, and multilingual video localization.",
        blocks: [
          {
            title: "AI-native R&D",
            figure: "loop",
            rows: [
              { name: "Number of agents", problem: "As standing agents were added, about 60% of tokens went into coordination", design: "Redrew roles by function and context and moved fixed-rule work to scripts. One-off sub-agents build and investigate, run in parallel only when tasks are independent, and close once they report back (Fig. 1)", result: "Standing agents in platform R&D went from 15 to 5; daily decisions requiring human input fell by over 60%" },
              { name: "Token cost", problem: "With over 95% of context already cached, the remaining cost depends on wake-ups and context length", design: "Progress goes to a shared board, and agents message each other only at handovers or when blocked. Scripts filter notifications and deliver them in batches. Models are chosen by total cost per task", result: "Daily wake-ups and token use of standing agents both fell by about two thirds" },
              { name: "Quality control", problem: "An agent reporting its own work as done has to be checked", design: "Different agents write and review. Automated tests, code review and walkthroughs of real flows come before merging, and mutation testing checks the tests. Another model checks each completed task against the evidence", result: "First-review pass rate rose from 51% to 83%" },
              { name: "Rules and models", problem: "Rules and prompts pile up, and some have no effect", design: "Tested one by one in controlled experiments: criteria before data, two vendors' models evaluate independently, and new mechanisms run in shadow mode first with a sample size and an end date", result: "Evaluated 304 rules and checks; about a quarter were identified for removal or merging" },
            ],
          },
          {
            title: "Agent-native platform",
            figure: "layers",
            rows: [
              { name: "Five-layer architecture", problem: "Images and video cannot be compiled and checked like code, and each generation is expensive", design: "Five layers: prompt, context, harness, loop and graph (Fig. 2). Programs check subject consistency, color and audio-video sync; people judge the rest. A low-resolution or 3D preview is confirmed before the final render", result: "Adopted as the platform's architecture standard; partly in place" },
              { name: "Platform ontology", problem: "As features grew, objects, permissions and billing were defined in different ways", design: "One definition of objects, relations, actions and constraints for both the user interface and agents. Relations carry versions and validity dates, domain vocabulary can be extended, and model limits live in configuration", result: "Core objects in place. Goal: new models and terms need no schema change" },
              { name: "Intent compiler", problem: "Long prompts are hard to edit and reuse, and references break when assets change", design: "Creative intent is stored as an intermediate representation (IR) and compiled into prompts. The same input gives the same output, and each sentence can be traced. In local edits, anything not declared as changed stays locked", result: "Compiler built, with exact-match regression tests on standard samples" },
              { name: "Reference control", problem: "Scattered references make the same subject look different each time, and video models do not understand space", design: "Subject, scene, lighting and viewpoint are fixed and versioned before generation; a subject's identity and look are managed separately. Space is set in a 3D preview first, then one reference image is generated per viewpoint", result: "References in use on the platform; 3D preview chosen through three rounds of single-variable tests, module built" },
              { name: "Agent interface", problem: "There are more features than users can learn, and agents fill missing information with defaults", design: "Users and agents share the same interfaces, permissions and audit trail, open to other tools over MCP. Agents ask when information is missing. Paid actions show a quote first, and a person confirms anything over the limit", result: "The main workflow is available through MCP; clarifying questions await full release. Goal: agents can operate over 90% of features" },
            ],
          },
          {
            title: "Product and adoption",
            rows: [
              { name: "Positioning", problem: "Some users need step-by-step control, others need volume", design: "After comparing 7 similar products, put canvas work and agent runs on one engine and one asset library. As more use cases came in, split custom flows into general building blocks", result: "Adjusted within weeks; new use cases reuse existing building blocks" },
              { name: "Adoption", problem: "Hours and costs were counted in different ways, so nobody could see where the waste was", design: "Agreed with the content team on how to count hours and cost per piece and per person, rebuilt the baseline, and started with the most wasteful step", result: "Counted the same way, one team's hours per piece fell from 21.4 to 5.1 in two months and met the target of 12 hours or less for four weeks in a row; generations per clip fell by about 30% in one month" },
              { name: "Priorities", problem: "Repeated generations cost money, and the cause was unclear", design: "Production data showed that about 96% of repeats came with an edited prompt, and that overlong clips took about half of the generation cost. Moved development to first-pass quality and partial regeneration", result: "Added partial regeneration and shortened the default length" },
            ],
          },
          {
            title: "Business & finance",
            rows: [
              { name: "Process redesign", problem: "One deal goes through 6 kinds of documents, with repeated entry and repeated approval", design: "Joined contracts, rights, settlement, payment and accounting into one flow. Details are entered once; large amounts and special terms get extra approval. The product director leads product design; I lead architecture and engineering", result: "Estimated: 28 process steps down to 7" },
              { name: "Rules and cutover", problem: "Rights were checked by hand, and vouchers were typed in again after payment", design: "The system checks rights, calculates revenue shares and creates accounting entries by rule, and every amount traces back to a contract clause. Old and new books run in parallel, are reconciled monthly, and departments switch in batches", result: "Rights catalogue and settlement analysis delivered; full launch planned for Q1 2027" },
            ],
          },
        ],
      },
      {
        id: "bluefocus",
        org: "BlueFocus",
        role: "Deputy Technical Director",
        note: "listed company",
        period: "May 2023 – May 2026",
        summary:
          "Reported to the general manager of the business unit and led a technical team of 10, responsible for the internal AI platform, data platform and multimodal products. Moved the technical direction from Workflow + RAG to Agent + MCP. Selected for the group's director-level talent program.",
        blocks: [
          {
            title: "",
            rows: [
              { name: "Team building", problem: "Business teams differed in how well they used AI, and development capacity was limited", design: "Organized by project, with members sitting with the business team at the start. Capacity went first to the work with the highest return. Ran 3 rounds of training for the group's AI pilot teams and co-taught at CEIBS", result: "Team grew to 10 and won the group's AI Native Team Award for 2024; members joined the group's talent program and were promoted" },
              { name: "General-purpose agent", problem: "Fixed workflows cannot cover complex analysis and creative work", design: "Planning and execution in two layers, different models for different steps, and people can step in at key points. Context has four layers: core, long-term, working memory and retrieval", result: "Used internally by data strategy and other teams" },
              { name: "Multi-agent video", problem: "Clips did not connect, and quality varied", design: "Separate agents for concept, generation and assembly. Each clip starts from the last frame of the previous one. Low-resolution drafts are scored by a model before the final render", result: "Turned into a SaaS product, with custom versions for clients including an international hotel group" },
              { name: "Internal AI platform", problem: "Each team had its own AI tools and no shared platform", design: "Built a low-code platform from scratch. Each team's AI tools connect through one MCP gateway, and business teams orchestrate their own agents", result: "Brought the separate AI tools together; in use" },
              { name: "Content and review", problem: "Clients' content production and review were manual and slow", design: "Mapped both processes on site with the business team, chose the steps agents could take, and put them to work on a key client project", result: "Production about 90% more efficient at about 50% lower cost; review about 60% more efficient" },
              { name: "Other projects", problem: "Strategy material was mostly unstructured, and clients tracked events differently", design: "Strategy data platform, audience research platform, AI-written and AI-graded tests; event tracking standards for a large insurance group", result: "All in use or delivered" },
            ],
          },
        ],
      },
      {
        id: "miracleplus",
        org: "MiraclePlus",
        role: "Causal Algorithm Researcher",
        note: "formerly YC China",
        period: "Jul 2021 – Aug 2022",
        blocks: [
          {
            title: "",
            rows: [
              { name: "Causal model", problem: "Investment samples carry selection bias", design: "Modeled the causal structure between founder traits and project outcomes with Bayesian networks", result: "Used in early-stage investment evaluation" },
              { name: "Ontology", problem: "Flat review tags are hard to group and search", design: "Rebuilt them as a hierarchical ontology with semantic clustering", result: "Over 95% tag coverage" },
            ],
          },
        ],
      },
      {
        id: "hithink",
        org: "HiThink RoyalFlush",
        role: "NLP Algorithm Engineer",
        note: "listed company",
        period: "May 2018 – May 2021",
        blocks: [
          {
            title: "",
            rows: [
              { name: "Causal discovery", problem: "The original algorithm existed only in MATLAB", design: "Algorithm lead in the company's project with Prof. Kun Zhang's team at Carnegie Mellon University (CMU). Reproduced PC, FGES and ICA-LiNGAM; rewrote the local non-Gaussian causal discovery algorithm in Python and sped up its matrix computation", result: "Used to select factors in industry index timing backtests; Python toolkit is open source [1]" },
              { name: "Financial knowledge graph", problem: "Financial news is high in volume and ambiguous", design: "Used pretrained language models for entity recognition, relation extraction and disambiguation, and built a three-layer graph of concepts, causal relations and event logic", result: "Used for news-based stock screening and for judging industry conditions; average daily accuracy in matching news to stocks above 80%" },
              { name: "Knowledge representation", problem: "The same word changes meaning with context", design: "Took part in the company's project with Prof. Jeff Pan's team at the University of Edinburgh. Improved an ambiguous-term platform with contextual similarity", result: "Ambiguous-term recognition 40% more efficient" },
            ],
          },
        ],
      },
    ],
    projects: [
      { name: "causal-discovery", url: repo("causal-discovery"), what: "Python toolkit for local non-Gaussian causal discovery (Local-NG-CD), rewritten from MATLAB", result: "Command line and Python API" },
      { name: "nous", url: repo("nous"), what: "Four-layer safety check before an agent acts: rule reasoning, fast filter, LLM semantic judgment, deterministic verification", result: "60 hijacking scenarios: verification raised detection from 43.3% to 93.3%" },
      { name: "biomorphic-memory", url: repo("biomorphic-memory"), what: "Long-term memory for agents, with graph retrieval and dynamic decay", result: "LongMemEval, one component at a time: 78.6% → 84.2% → 87.1%" },
      { name: "agent-self-evolution", url: repo("agent-self-evolution"), what: "Regression tests for AI systems, with ablations and automatic rollback when scores drop", result: "Daily runs on a fixed set, 5 dimensions" },
      { name: "agent-harness-kit", url: repo("agent-harness-kit"), what: "Rule templates and guard hooks for coding agents, for Claude Code and Codex", result: "Blocks swallowed errors, direct pushes to main, and unchecked overwrites of live scripts" },
    ],
    education: "Tongji University, B.S. in Mathematics and Applied Mathematics, Sep 2013 – Jul 2018 (includes a one-year intensive German program)",
    labels: {
      abstract: "Abstract", keywords: "Keywords", contents: "Contents", work: "Experience", oss: "Open source", contact: "Education and contact", education: "Education", email: "Email",
      table1: "Experience and education", period: "Period", org: "Organization", role: "Role", focus: "Focus", outcome: "Outcome",
      problem: "Problem", design: "Design", result: "Result or status", project: "Project", what: "What it does", selfTest: "Self-tested results and features",
      pdf: "PDF (Chinese)", text: "Plain text (Chinese)", textNote: "Longer plain-text version for recruiters' AI assistants (Chinese):", updated: "Updated December 2026",
    },
  },
};
