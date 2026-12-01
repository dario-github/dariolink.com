/* ═══════════════════════════════════════════════════
   About Data — HR-ready 关键成就 + 职业摘要
   ═══════════════════════════════════════════════════ */

export interface KeyAchievement {
  metric: string;
  metricEn: string;
  context: string;
  contextEn: string;
  impact: string;
  impactEn: string;
}

export const KEY_ACHIEVEMENTS: KeyAchievement[] = [
  {
    metric: "2000+ Agent",
    metricEn: "2,000+ Agents",
    context: "集团 AI 中台与低代码 Agent 平台（蓝色光标）",
    contextEn: "Group AI middle platform and low-code agent platform (BlueFocus)",
    impact: "工具接入统一走 MCP 网关，多 Agent 上下文按四层记忆设计",
    impactEn: "Tools behind an MCP gateway; four-layer memory for multi-agent context",
  },
  {
    metric: "3 个月上线",
    metricEn: "Live in 3 Months",
    context: "多模型 AI 生产平台",
    contextEn: "Multi-model AI production platform",
    impact: "多模型图像与视频生成编排，建立模型路由与自动故障切换链路",
    impactEn: "Multi-model image and video orchestration with model routing and automatic failover",
  },
  {
    metric: "AI 原生研发",
    metricEn: "AI-Native Engineering",
    context: "多 Agent 工程协作与交叉复核",
    contextEn: "Multi-agent engineering workflow & cross-model review",
    impact: "AI Agent 团队承担实现，人类聚焦系统设计、任务拆解与质量验收",
    impactEn: "AI agent team handles implementation while human lead owns architecture, task splits, and acceptance",
  },
  {
    metric: "效率 +90%，成本 −50%",
    metricEn: "+90% Efficiency, −50% Cost",
    context: "自动审稿 Agent 与图文自动生产",
    contextEn: "Automated review agent and image-text production",
    impact: "驻场梳理人工流程后选审稿环节切入；视频审稿效率提升约 60%",
    impactEn: "Mapped the manual workflow on site first; video review efficiency up about 60%",
  },
  {
    metric: "2024 AI Native 团队奖",
    metricEn: "2024 AI Native Team Award",
    context: "10 人技术团队（蓝色光标）",
    contextEn: "10-person engineering team (BlueFocus)",
    impact: "长链工具调用强化微调，准确率翻倍到 68%",
    impactEn: "Reinforcement fine-tuning for long tool-call chains doubled accuracy to 68%",
  },
];

export interface CareerBrief {
  company: string;
  companyEn: string;
  title: string;
  titleEn: string;
  period: string;
  periodEn: string;
  oneLiner: string;
  oneLinerEn: string;
}

export const CAREER_BRIEF: CareerBrief[] = [
  {
    company: "AI 生产平台",
    companyEn: "AI Production Platform",
    title: "AI 平台负责人（技术专家）",
    titleEn: "AI Platform Lead (Technical Expert)",
    period: "2026.05 — 至今",
    periodEn: "May 2026 — Present",
    oneLiner: "多模型图像与视频生产平台负责人，3 个月内上线生产",
    oneLinerEn: "Lead of a multi-model AI production platform; live in production within 3 months",
  },
  {
    company: "蓝色光标",
    companyEn: "BlueFocus",
    title: "技术副总监",
    titleEn: "Deputy Technical Director",
    period: "2023.05 — 2026.05",
    periodEn: "May 2023 — May 2026",
    oneLiner: "A 股上市营销集团 · AI 中台与低代码 Agent 平台 + 10 人团队",
    oneLinerEn: "Listed marketing group (SZ:300058) · AI middle platform and agent platform + 10-person team",
  },
  {
    company: "奇绩创坛",
    companyEn: "MiraclePlus",
    title: "因果算法研究员",
    titleEn: "Causal Algorithm Researcher",
    period: "2021.07 — 2022.08",
    periodEn: "Jul 2021 — Aug 2022",
    oneLiner: "原 YC 中国 · 把因果推断引入早期投资评估",
    oneLinerEn: "Formerly YC China · Causal inference for early-stage investment evaluation",
  },
  {
    company: "同花顺",
    companyEn: "Hithink RoyalFlush",
    title: "NLP 算法工程师",
    titleEn: "NLP Algorithm Engineer",
    period: "2018.05 — 2021.05",
    periodEn: "May 2018 — May 2021",
    oneLiner: "A 股上市 · 金融知识图谱 + CMU / 爱丁堡学术合作",
    oneLinerEn: "Listed (SZ:300033) · Financial knowledge graph + CMU / Edinburgh collaborations",
  },
];

export interface AcademicCollaboration {
  institution: string;
  institutionEn: string;
  direction: string;
  directionEn: string;
  icon: string;
}

export const ACADEMIC_COLLABORATIONS: AcademicCollaboration[] = [
  {
    institution: "CMU（卡内基梅隆大学）",
    institutionEn: "Carnegie Mellon University",
    direction: "因果发现合作（张坤教授团队）",
    directionEn: "Causal discovery with Prof. Kun Zhang at CMU",
    icon: "🎓",
  },
  {
    institution: "University of Edinburgh",
    institutionEn: "University of Edinburgh",
    direction: "知识表示与推理合作（Jeff Pan 教授团队）",
    directionEn: "Knowledge representation and reasoning with Prof. Jeff Pan",
    icon: "🏛️",
  },
];
