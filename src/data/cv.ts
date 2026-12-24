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
      "AI 平台产研负责人。数学本科，算法出身，2018 年起一直做 AI，在两家上市公司两次把 AI 平台从零做到投产。近一年的重点是多模态生成的工程架构和多 Agent 研发体系。",
    abstract:
      "数学本科，算法出身，2018 年起一直做 AI：先做预训练语言模型、金融知识图谱和因果发现，再做 AI 平台和大模型 Agent。在两家上市公司，两次把 AI 平台从零做到投产，产品和研发一起负责。带过 10 人技术团队，向 CTO 汇报，另有产品总监向我汇报。近一年的重点是多模态生成的工程架构和多 Agent 研发体系。",
    keywords:
      "AI 平台；大模型 Agent；多 Agent 协同；上下文工程；Harness；MCP；RAG；长期记忆；多模态生成；AI 编程；对照与消融实验；知识本体；知识图谱；因果推断",
    breadth: {
      caption: "三个项目，从业务问题一路做到投入使用",
      note: "图形为示意",
      heads: ["业务", "产品", "需求", "开发", "管理", "结果"],
      rows: [
        { name: "多模态 AI 平台", org: "中文在线", cells: [
          { pic: "two", s: "要细调，也要量产", t: "有人要精细控制，有人要批量出结果" }, { pic: "seven", s: "看 7 家，定一套", t: "对标 7 家同类产品，定为一套引擎、一套资产库" }, { pic: "model", s: "写清对象和约束", t: "写清平台的对象、关系、动作和约束" },
          { pic: "layers", s: "五层架构", t: "提出五层生成架构，用多 Agent 体系开发" }, { pic: "tree", s: "产品研发一起管", t: "产品和研发一起负责，向 CTO 汇报" }, { pic: "fewer", s: "少生成约三成", t: "从零到投产，单段视频生成次数降约三成" },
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
      { period: "2026.05 至今", org: "中文在线", note: "上市公司", role: "AI 平台产研负责人", focus: "多模态 AI 平台，多 Agent 研发体系", result: "平台从零到投产，单段生成次数降约三成" },
      { period: "2023.05 至 2026.05", org: "蓝色光标", note: "上市公司", role: "技术副总监", focus: "内部 AI 平台，Agent，数据平台", result: "带 10 人技术团队，获集团 AI Native 团队奖" },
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
          "向 CTO 汇报，负责公司 AI 平台的产品定义、技术架构和研发交付。另负责业财一体平台，打通合同、结算、付款和核算，产品总监向我汇报。",
        blocks: [
          {
            title: "多模态 AI 平台",
            figure: "layers",
            rows: [
              { name: "平台与产品", problem: "有人要精细控制，有人要批量出结果；各做一套，资产和结果互不相通", design: "对标 7 家同类产品后，定为一套引擎、一套资产库：人在画布上逐步控制，或由 Agent 一键跑完，两边结果可以互相接着改", result: "从零搭建并投产，提供图像、视频、文本生成和多语言翻译" },
              { name: "五层生成架构", problem: "多模态生成靠反复重试，质量和成本不可控", design: "提出把大模型编程的工程方法搬到图像和视频生成，分提示词、上下文、校验、循环、编排五层（图 1）。能算的由机器挡掉，审美留给人；先用低成本方式试，再用高价模型出成品", result: "定为平台架构标准，逐层落地" },
              { name: "平台本体", problem: "功能越加越多，对象、权限和计费各有一套说法", design: "用本体论给平台建模，写清对象、关系、动作和约束。钱和权限的规则固定不变，业务对象可以增加，创作词汇随时能加，对象之间的关系都保留版本", result: "核心对象已落地；目标是接新模型只加配置，不改表结构" },
              { name: "参考控制包", problem: "参考素材散乱，同一个主体每次生成都不一样", design: "每次生成前先固定一份参考控制包，主体、场景、物体、光影、色彩和视角各管一件事，并保存版本快照；主体分身份和外观两级，外观可换，身份不变", result: "已用于平台，是生成时参考素材的唯一来源" },
              { name: "3D 空间预演", problem: "视频模型不理解空间和视角", design: "先用简单的 3D 模型定好空间和视角，按每个视角生成参考图，再一起交给视频模型。三轮单因素对照实验选出这套做法", result: "最后一轮 4 个视角全部保持空间一致；预演模块已开发" },
              { name: "结构化意图", problem: "长提示词难改、难复用，素材一变，引用就错位", design: "创作意图存成结构化的中间表示（IR），提示词由编译器生成：同样的输入必得同样的输出，每一句都能追溯来源，素材增删后引用自动对齐", result: "编译器已实现，用标准样本做逐字回归测试" },
              { name: "主动追问", problem: "信息不全时，Agent 拿默认值硬做", design: "先用规则检查关键信息，再由大模型判断够不够。不够就只问一个问题，问到上限改给 2 到 4 个候选；记住用户偏好，下次少问", result: "追问模块已开发并通过测试，待全面开放" },
              { name: "Agent 原生", problem: "功能一多，人记不住", design: "目标是九成以上功能可由 Agent 直接操作。人和 Agent 走同一套接口、权限和审计；花钱的动作先报价，超过额度由人确认；并通过 MCP 向外开放", result: "从项目、资产到生成、交付的主流程已接 MCP" },
              { name: "模型选型", problem: "模型很多，效果和成本差别大", design: "先建一次通过率和成本基线，再让多家模型跑同一组任务，盲测后定用哪家", result: "一段视频平均需要生成的次数，一个月降约三成" },
            ],
          },
          {
            title: "多 Agent 研发体系",
            figure: "loop",
            rows: [
              { name: "体系架构", problem: "Agent 一多，上下文互相干扰，任务互相打架", design: "长期角色按职能划分，模型只是可以替换的配置。开发和核对交给 Claude Code、Codex 等编程 Agent，一事一开，各用干净的上下文和隔离环境，只交回结论。我定架构、拆任务、做验收", result: "公司 AI 平台就用这套体系开发，Claude、GPT、Gemini 三家模型混编" },
              { name: "质量控制", problem: "AI 说做完了，不等于真做完了", design: "写代码的和检查的分开，自报的结果不算数。自动测试、独立审查、故意改错来验证测试、真实环境走查；看产量，也看返工率", result: "自建结论核查器，对照 6 组参数，12 个标注案例多轮重放：错误结论拦下 30/30，误拦 0/10" },
              { name: "实验方法", problem: "规则和提示词越积越多，不知道哪条真有用", design: "按科学实验来做（图 2）：先定判据再取数，两家模型独立评测，分歧回到原始记录裁定；新机制先影子运行，写明样本数和截止日", result: "逐条评测 304 条研发规则和检查，约四分之一判定删除或合并" },
              { name: "模型更新", problem: "新模型几周出一批，跑分高不等于好用", design: "新模型先重做真实任务，和在用的模型比质量、用时和额度，达标才替换；看做完一件事的总成本，不看单次价格", result: "各家新模型持续试用，按实测结果更新分工" },
            ],
          },
          {
            title: "业财一体平台",
            rows: [
              { name: "流程重构", problem: "一笔业务要过 6 类单据，同一份内容各填一遍，同样的岗位反复审", design: "带产品总监把合同、授权、结算、付款和核算理成一条主线：信息只录一次，后面自动接着用；岗位都保留，合到同一条审批上各看重点，金额大、条款特殊才加审", result: "按测算，流转环节由 28 个合到 7 个" },
              { name: "规则自动化", problem: "授权靠翻合同核对，付完款还要再录一遍凭证", design: "系统按合同条款核对授权、计算分成、匹配审批路线；签完自动出授权和出入库单据，付款后自动生成会计分录。合同、证件和发票由系统先核，人看结果", result: "授权总目录、结算分析已交付，电子签约联调中，其余分批上线" },
              { name: "切换与对账", problem: "数据分散在三套系统，出一次报表就要重新核对一次", design: "每笔结算都能追到合同和条款。付款先小额试付；核算两套账并行，逐月对平再切换；按部门分批启用", result: "计划 2027 年一季度全面上线" },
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
          "向事业部总经理汇报，带 10 人技术团队，负责内部 AI 平台、数据平台和多模态产品，推动技术路线从 Workflow + RAG 转向 Agent + MCP。团队获 2024 年度集团 AI Native 团队奖，本人入选集团总监级人才计划。",
        blocks: [
          {
            title: "",
            rows: [
              { name: "内部 AI 平台", problem: "各团队的 AI 工具零散，没有统一平台", design: "从零搭建低代码 SaaS 平台，把零散工具整合进来，支持在线编排、调试和参数调整；工具经 MCP 网关统一接入", result: "业务人员自己就能搭 Agent" },
              { name: "内部通用 Agent", problem: "复杂的分析和创作任务，固定流程覆盖不了", design: "规划与执行分两层，关键步骤人可以介入，不同步骤用不同模型；上下文分核心、长期、工作记忆和检索增强四层", result: "内部上线，支撑数据策略等业务" },
              { name: "图文与审稿", problem: "客户的图文生产和视频审稿靠人工，量大费时", design: "先到业务团队驻场看人怎么做，再定哪些环节交给 Agent", result: "重点客户项目：图文生产效率提升约 90%，成本降约 50%，审稿效率提升约 60%" },
              { name: "视频生成", problem: "片段之间不连贯，质量不稳定", design: "按创意、生成、合成分给多个 Agent。对照实验后不再只靠提示词，改用尾帧接首帧约束；低清草稿质检合格再出高清。基于 AWS Bedrock 和 Strands", result: "做成 SaaS 产品，为某国际酒店集团等客户定制交付" },
              { name: "数据平台", problem: "策略资料多为非结构化，客户埋点标准不一", design: "用大模型把非结构化资料转成结构化数据，重做入库和权限；为某大型保险集团制定埋点规范", result: "策略数据平台投入使用；交付覆盖 7 款产品的漏斗、人群和分析看板" },
              { name: "培训与带人", problem: "让更多团队用上 AI", design: "为集团 AI 试点组做 3 轮系统培训，在中欧商学院协同授课", result: "带出的成员入选集团人才项目，并获得晋升" },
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
              { name: "早期项目评估", problem: "投资样本有选择偏差，结论容易失真", design: "用贝叶斯网络建创始人特征与项目结果的因果结构模型", result: "用于早期投资评估" },
              { name: "项目标签体系", problem: "审核标签扁平，难归类和检索", design: "用语义聚类重构成层次化知识本体", result: "标签覆盖率 95% 以上" },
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
              { name: "金融知识图谱", problem: "金融资讯量大，表述有歧义", design: "用预训练语言模型做实体识别、关系抽取和歧义消解，建成概念、因果、事理三层图谱", result: "日均准确率 80% 以上，用于线上资讯选股和行业景气判断" },
              { name: "因果发现", problem: "原算法只有 MATLAB 版，难以工程化", design: "公司与卡内基梅隆大学（CMU）张坤教授团队合作，我任主算法负责人，把局部非高斯因果发现算法迁移到 Python，并加速矩阵计算", result: "Python 工具包已开源 [1]" },
              { name: "知识表示与推理", problem: "同一个词换个语境，意思就变", design: "参与公司与爱丁堡大学 Jeff Pan 教授团队的合作；用上下文语义相似度改进歧义词识别平台", result: "歧义词识别效率提升 40%" },
            ],
          },
        ],
      },
    ],
    projects: [
      { name: "causal-discovery", url: repo("causal-discovery"), what: "局部非高斯因果发现算法（Local-NG-CD）的 Python 工具包，由 MATLAB 版改写", result: "命令行和 Python 两种调用方式" },
      { name: "nous", url: repo("nous"), what: "Agent 执行动作前的四层安全检查：规则推理、快速过滤、大模型语义判断、确定性复核", result: "60 个劫持场景：加上复核，拦截率 43.3% → 93.3%" },
      { name: "biomorphic-memory", url: repo("biomorphic-memory"), what: "Agent 长期记忆，图关联检索加动态衰减", result: "LongMemEval 逐项加组件：78.6% → 84.2% → 87.1%" },
      { name: "agent-self-evolution", url: repo("agent-self-evolution"), what: "AI 系统的回归测试，支持消融对照，得分变差自动回滚", result: "30 题固定测试集，5 个维度" },
      { name: "agent-harness-kit", url: repo("agent-harness-kit"), what: "编程 Agent 的规则模板和防错钩子，用于 Claude Code 和 Codex", result: "拦下被吞掉的报错、直推主分支、未经检查就覆盖在用脚本" },
    ],
    education: "同济大学，数学与应用数学，统招本科，2013.09 至 2018.07（含一年德语强化班）",
    labels: {
      abstract: "摘要", keywords: "关键词", contents: "目录", work: "工作经历", oss: "开源项目", contact: "教育与联系", education: "教育", email: "邮箱",
      table1: "工作经历和教育", period: "时间", org: "单位", role: "职务", focus: "方向", outcome: "结果",
      problem: "要解决的问题", design: "设计与做法", result: "结果与进度", project: "项目", what: "内容", selfTest: "自测结果与特点",
      pdf: "PDF 简历", text: "纯文字版", textNote: "更详细的纯文字版，供招聘方的 AI 助手阅读：", updated: "更新于 2026 年 12 月",
    },
  },
  en: {
    name: "Dongcheng (Dario) Zhang",
    altName: "章东丞",
    title: "Head of Product & Engineering, AI Platform",
    city: "Beijing",
    description:
      "Head of product and engineering for an AI platform. Trained in mathematics and algorithms, in AI since 2018, and has twice taken an AI platform from zero to production at listed companies.",
    abstract:
      "I trained in mathematics and started out in algorithms. Since 2018 I have worked on pretrained language models, financial knowledge graphs and causal discovery, then on AI platforms and LLM agents. At two listed companies I took an AI platform from zero to production, owning both product and engineering. I have led a technical team of 10, I report to the CTO, and a product director reports to me. For the past year I have focused on engineering architecture for multimodal generation and on a multi-agent R&D system.",
    keywords:
      "AI platforms; LLM agents; multi-agent systems; context engineering; harness; MCP; RAG; long-term memory; multimodal generation; AI coding; controlled and ablation experiments; ontology; knowledge graphs; causal inference",
    breadth: {
      caption: "Three projects, followed from the business problem to real use",
      note: "Drawings are schematic",
      heads: ["Business", "Product", "Requirements", "Engineering", "Management", "Result"],
      rows: [
        { name: "Multimodal AI platform", org: "COL", cells: [
          { pic: "two", s: "Fine control and bulk", t: "Some users want fine control, others want results in bulk" }, { pic: "seven", s: "7 compared, 1 chosen", t: "Compared 7 products, then chose one engine and one asset library" }, { pic: "model", s: "Objects and limits", t: "Defined objects, relations, actions and constraints" },
          { pic: "layers", s: "Five layers", t: "Proposed the five-layer architecture; built with a multi-agent system" }, { pic: "tree", s: "Product + engineering", t: "Own product and engineering; report to the CTO" }, { pic: "fewer", s: "30% fewer generations", t: "From zero to production; about 30% fewer generations per clip" },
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
      { period: "May 2026 – now", org: "COL (中文在线)", note: "listed", role: "Head of Product & Engineering, AI Platform", focus: "Multimodal AI platform, multi-agent R&D", result: "Platform in production; about 30% fewer generations per clip" },
      { period: "May 2023 – May 2026", org: "BlueFocus", note: "listed", role: "Deputy Technical Director", focus: "Internal AI platform, agents, data platform", result: "Led a team of 10; group AI Native Team Award" },
      { period: "Jul 2021 – Aug 2022", org: "MiraclePlus", note: "formerly YC China", role: "Causal Algorithm Researcher", focus: "Causal inference, ontology", result: "Over 95% tag coverage" },
      { period: "May 2018 – May 2021", org: "HiThink RoyalFlush", note: "listed", role: "NLP Algorithm Engineer", focus: "Pretrained language models, knowledge graphs", result: "Lead algorithm owner in the CMU project" },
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
          "Report to the CTO. Own product definition, architecture and delivery of the company's AI platform. Also run the business and finance platform, which joins contracts, settlement, payment and accounting; its product director reports to me.",
        blocks: [
          {
            title: "Multimodal AI platform",
            figure: "layers",
            rows: [
              { name: "Platform and product", problem: "Some teams need fine control, others need volume. Two separate tools would split assets and results", design: "After comparing 7 similar products, settled on one engine and one asset library. People work step by step on a canvas, or an agent runs the whole flow, and each side can pick up the other's results", result: "Built from scratch and in production: image, video and text generation, and multilingual translation" },
              { name: "Five-layer architecture", problem: "Multimodal generation relies on retries, so quality and cost are hard to control", design: "Brought the engineering methods of LLM coding to image and video generation, in five layers: prompt, context, harness, loop and graph (Fig. 1). Machines block what can be measured; people judge taste. Cheap drafts come before expensive models", result: "Adopted as the platform's architecture standard; being rolled out layer by layer" },
              { name: "Platform ontology", problem: "As features grow, objects, permissions and billing each get their own definitions", design: "Modeled the platform as an ontology of objects, relations, actions and constraints. Rules for money and permissions are fixed, business objects can be added, creative vocabulary is open, and every relation keeps its versions", result: "Core objects in place. Goal: a new model needs configuration only, no schema change" },
              { name: "Reference pack", problem: "Scattered references make the same subject look different every time", design: "Freeze one reference pack before each generation. Subject, scene, objects, lighting, color and viewpoint each control one thing, with a version snapshot. A subject's look can change; its identity cannot", result: "In use, and the only source of references at generation time" },
              { name: "3D previsualization", problem: "Video models do not understand space or viewpoint", design: "Set space and viewpoint with a simple 3D model, generate one reference image per viewpoint, then pass both to the video model. Chosen through three rounds of single-factor experiments", result: "All 4 viewpoints stayed spatially consistent in the last round; previs module built" },
              { name: "Structured intent", problem: "Long prompts are hard to edit and reuse, and references break when assets change", design: "Store creative intent as an intermediate representation (IR) and compile it into prompts. The same input always gives the same output, each sentence can be traced to its source, and references realign when assets change", result: "Compiler built, with exact-match regression tests on standard samples" },
              { name: "Clarifying questions", problem: "When information is missing, agents fill the gap with defaults", design: "Rules check the key facts first, then an LLM decides whether they are enough. If not, it asks one question at a time, and offers 2 to 4 options once it reaches the limit. It remembers preferences and asks less next time", result: "Built and tested; full release pending" },
              { name: "Agent-native", problem: "There are more features than people can remember", design: "Goal: agents can operate over 90% of features. People and agents share the same interfaces, permissions and audit trail. Paid actions show a quote first, and a person confirms anything over the limit. Open to other tools over MCP", result: "The main flow, from project and assets to generation and delivery, runs over MCP" },
              { name: "Model selection", problem: "Many models, with large gaps in quality and cost", design: "Set a baseline for first-pass rate and cost, run several models on the same tasks, and choose by blind comparison", result: "Average generations needed per clip fell by about 30% in one month" },
            ],
          },
          {
            title: "Multi-agent R&D system",
            figure: "loop",
            rows: [
              { name: "Architecture", problem: "With many agents, contexts interfere and tasks collide", design: "Long-lived roles are defined by function, and the model behind each is a setting that can be swapped. Coding agents such as Claude Code and Codex build and check, one per task, each with a clean context and an isolated environment, and return only their conclusions. I set the architecture, break down the work and accept the results", result: "The company's AI platform is built with it, using Claude, GPT and Gemini models together" },
              { name: "Quality control", problem: "An agent saying it is done does not mean it is done", design: "The agent that writes is never the one that checks, and self-reported results do not count. Automated tests, independent review, mutation testing and walkthroughs in the real environment. Output is tracked together with rework", result: "Built a claim checker. Across 6 settings and repeated replays of 12 labeled cases, the chosen setting caught 30/30 false claims with 0/10 false alarms" },
              { name: "Experiments", problem: "Rules and prompts pile up, and nobody knows which ones help", design: "Run it like science (Fig. 2): criteria before data, two vendors' models evaluate independently, and disagreements go back to the raw records. New mechanisms run in shadow mode first, with a sample size and an end date", result: "Reviewed 304 rules and checks one by one; about a quarter were marked for removal or merging" },
              { name: "Model updates", problem: "New models arrive every few weeks, and benchmark scores do not show how useful they are", design: "A new model first redoes real tasks and is compared with the current one on quality, time and quota. What counts is the total cost of finishing a task, not the price per call", result: "New models are tried continuously, and roles are reassigned on measured results" },
            ],
          },
          {
            title: "Business & finance",
            rows: [
              { name: "Process redesign", problem: "One deal goes through 6 kinds of documents. The same details are typed into each, and the same roles approve them again and again", design: "With the product director, joined contracts, rights, settlement, payment and accounting into one flow. Details are entered once and reused downstream. Every role stays, on one shared approval where each checks its own points; only large amounts and unusual terms get extra review", result: "Estimated: 28 process steps down to 7" },
              { name: "Rule automation", problem: "Rights were checked by reading through contracts, and vouchers were typed in again after payment", design: "The system checks rights against the contract terms, calculates revenue shares and picks the approval route. Signing generates the rights and delivery documents; payment generates the accounting entries. The system checks contracts, IDs and invoices first, and people review the result", result: "Rights catalogue and settlement analysis delivered; e-signing in integration testing; the rest ships in stages" },
              { name: "Cutover and reconciliation", problem: "Data sat in three systems, so every report had to be reconciled from scratch", design: "Every settlement traces back to its contract and clause. Payments start with small trial amounts; two sets of books run in parallel and are reconciled month by month before the switch; departments move over in batches", result: "Full launch planned for Q1 2027" },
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
          "Reported to the general manager of the business unit and led a technical team of 10, responsible for the internal AI platform, data platform and multimodal products. Moved the team from Workflow + RAG to Agent + MCP. The team won the group's 2024 AI Native Team Award, and I was selected for the group's director-level talent program.",
        blocks: [
          {
            title: "",
            rows: [
              { name: "Internal AI platform", problem: "Each team had its own AI tools and no shared platform", design: "Built a low-code SaaS platform from scratch that brought the tools together, with online orchestration, debugging and parameter tuning. Tools connect through one MCP gateway", result: "Business teams build their own agents" },
              { name: "General-purpose agent", problem: "Fixed workflows cannot cover complex analysis and creative work", design: "Planning and execution in two layers, with people able to step in at key points and different models for different steps. Context has four layers: core, long-term, working memory and retrieval", result: "In internal use, supporting data strategy and other teams" },
              { name: "Content and review", problem: "Clients' image-and-text production and video review were manual and slow", design: "Sat with the business team to see how people did the work, then decided which steps to give to agents", result: "On a key client project: production about 90% more efficient at about 50% lower cost; review about 60% more efficient" },
              { name: "Video generation", problem: "Clips did not connect, and quality varied", design: "Split concept, generation and editing across several agents. After controlled tests, stopped relying on prompts alone and tied each clip's first frame to the previous last frame. Low-resolution drafts pass a check before the final render. Built on AWS Bedrock and Strands", result: "Became a SaaS product, with custom versions for clients including an international hotel group" },
              { name: "Data platform", problem: "Strategy material was mostly unstructured, and clients tracked events differently", design: "Used LLMs to turn unstructured material into structured data and rebuilt ingestion and permissions. Set event tracking standards for a large insurance group", result: "Strategy data platform in use; delivered funnels, segments and dashboards covering 7 products" },
              { name: "Training", problem: "More teams needed to work with AI", design: "Ran 3 rounds of training for the group's AI pilot teams and co-taught at CEIBS", result: "Team members joined the group's talent program and were promoted" },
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
              { name: "Early-stage evaluation", problem: "Selection bias in investment samples distorts conclusions", design: "Modeled the causal structure between founder traits and project outcomes with Bayesian networks", result: "Used in early-stage investment evaluation" },
              { name: "Project taxonomy", problem: "Flat review tags are hard to group and search", design: "Rebuilt them as a hierarchical ontology with semantic clustering", result: "Over 95% tag coverage" },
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
              { name: "Financial knowledge graph", problem: "Financial news is high in volume and ambiguous", design: "Used pretrained language models for entity recognition, relation extraction and disambiguation, and built a three-layer graph of concepts, causes and events", result: "Daily accuracy above 80%; used for news-based stock screening and for judging industry conditions" },
              { name: "Causal discovery", problem: "The original algorithm existed only in MATLAB", design: "Lead algorithm owner in the company's project with Prof. Kun Zhang's team at Carnegie Mellon University (CMU). Moved the local non-Gaussian causal discovery algorithm to Python and sped up its matrix computation", result: "Python toolkit is open source [1]" },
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
      { name: "agent-self-evolution", url: repo("agent-self-evolution"), what: "Regression tests for AI systems, with ablations and automatic rollback when scores drop", result: "Fixed set of 30 tasks, 5 dimensions" },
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
