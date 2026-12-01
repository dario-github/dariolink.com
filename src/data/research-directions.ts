/* ═══════════════════════════════════════════════════
   Research Directions — 核心研究方向
   以「计算推理」为主线串联：符号推理→因果推理→LLM 推理→推理安全
   ═══════════════════════════════════════════════════ */

export interface ResearchDirection {
  title: string;
  titleEn: string;
  brief: string;
  briefEn: string;
  tags: string[];
  icon: string;
  color: "teal" | "blue" | "purple" | "amber";
}

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    title: "因果推理 × AI 决策",
    titleEn: "Causal Reasoning × AI Decision-Making",
    brief:
      "职业主线的起点。从同花顺金融知识图谱到奇绩创坛因果算法，用因果图替代相关性分析——让 AI 做对的决策而不只是快的决策",
    briefEn:
      "Where it all started. From financial knowledge graphs to causal algorithms at MiraclePlus — replacing correlation with causal graphs for correct, not just fast, AI decisions",
    tags: ["Causal Inference", "DoWhy", "Knowledge Graph", "Causal Discovery"],
    icon: "🔬",
    color: "teal",
  },
  {
    title: "Harness Engineering × 推理基础设施",
    titleEn: "Harness Engineering × Reasoning Infrastructure",
    brief:
      "模型趋同，推理架构才是差异化。研究 Datalog 本体论的符号推理、Markov Blanket 的因果选择性注入、多模型 Swarm 的多模型协同推理——推理能力如何系统化",
    briefEn:
      "Models converge; reasoning architecture differentiates. Researching Datalog ontology for symbolic reasoning, Markov Blanket for causal selective injection, multi-model Swarm for multi-model collaborative reasoning — how to systematize reasoning",
    tags: ["Harness", "Ontology Gate", "Datalog", "Swarm"],
    icon: "🧠",
    color: "purple",
  },
  {
    title: "Agent 推理架构 × Evaluation",
    titleEn: "Agent Reasoning Architecture × Evaluation",
    brief:
      "多模型协同推理（6 模型路由 + Swarm 收敛机制）、自主推理调度（54 个 cron 任务）、推理正确性验证（Shadow 22,792 次调用）——推理系统在生产环境中的行为研究，以及 Agent Evaluation 量化评估框架构建",
    briefEn:
      "Multi-model collaborative reasoning (6-model routing + Swarm convergence), autonomous reasoning scheduling (54 cron tasks), reasoning correctness validation (Shadow 22,792 calls) — studying reasoning system behavior in production, plus building Agent Evaluation quantitative assessment frameworks",
    tags: ["Multi-Model", "Cron Orchestration", "Shadow Validation", "Agent Evaluation"],
    icon: "🤖",
    color: "blue",
  },
  {
    title: "推理安全与对齐",
    titleEn: "Reasoning Safety & Alignment",
    brief:
      "Nous 知识本体（KG 482 实体 / 579 关系）+ Ontology Gate 声明式拦截——用推理来约束推理，安全从建议变成机制。RSAC 2026 验证该方向蓝海定位，Agent Safety + Agent Evaluation 双轮驱动",
    briefEn:
      "Nous ontology (KG 482 entities / 579 relations) + Ontology Gate declarative interception — using reasoning to constrain reasoning, safety from suggestion to mechanism. RSAC 2026 validates the blue-ocean positioning; Agent Safety + Agent Evaluation as dual drivers",
    tags: ["Nous", "AI Safety", "Knowledge Graph", "Behavioral Constraints", "Agent Evaluation"],
    icon: "🛡️",
    color: "amber",
  },
];
