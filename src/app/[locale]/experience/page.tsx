import Link from "next/link";
import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { TechTags } from "@/components/SectionHeading";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

/* ── Types ── */

interface PageProps {
  params: Promise<{ locale: string }>;
}

/* ── Metadata ── */

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return {
    title: dict.experience.metaTitle,
    description: dict.experience.metaDesc,
    openGraph: {
      title: dict.experience.metaTitle,
      description: dict.experience.metaDesc,
      url: `https://www.dariolink.com/${locale}/experience`,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.experience.metaTitle,
      description: dict.experience.metaDesc,
    },
  };
}

/* ── Data ── */

interface Experience {
  period: string;
  title: string;
  company: string;
  companyTagline?: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

const EXPERIENCES_ZH: Experience[] = [
  {
    period: "2026.05 — 至今",
    title: "AI 平台负责人（技术专家）",
    company: "AI 生产平台",
    description:
      "负责多模型 AI 生产平台的产品方向、技术路线与研发交付，专注多模型图像与视频编排、模型路由与故障切换。",
    highlights: [
      "多模型 AI 生产平台 — 画布引擎为底座，构建分层生成链路并接入多家图像与视频生成模型，启动后 3 个月内上线生产",
      "模型路由与故障切换 — 建立多厂商模型路由、降级切换与稳定性验收机制，持续提升端到端生成成功率",
      "AI 原生研发 — 编码由一支 AI Agent 团队完成，自己负责系统设计、任务拆解与验收；沉淀固定发版节奏、数据库迁移规范和多模型交叉复核",
    ],
    techStack: ["Multi-Agent Orchestration", "Model Routing & Failover", "Claude Code / Codex", "Harness Engineering"],
  },
  {
    period: "2023.05 — 2026.05",
    title: "技术副总监（2025.05 由技术高级经理晋升）",
    company: "蓝色光标 BlueFocus",
    companyTagline: "A 股上市营销集团（SZ:300058）",
    description:
      "事业部技术负责人，带 10 人技术团队负责集团 AI 中台与低代码 Agent 平台，推动技术路线由 Workflow + RAG 转向 Agent + MCP。",
    highlights: [
      "AI 中台与低代码 Agent 平台 — 平台上运行 2000 多个 Agent / Chatbot，工具接入统一走 MCP 网关，多 Agent 上下文按四层记忆设计",
      "多 Agent 视频生成系统 KOX — 导演、拍摄、后期三类 Agent 分工，基于 Strands Agents 部署在 AWS Bedrock AgentCore",
      "长链工具调用强化微调 — 准确率提升一倍至 68%",
      "自动审稿 Agent 与图文自动生产 — 图文生产效率提升约 90%、成本降约 50%，视频审稿效率提升约 60%",
      "团队获 2024 年度集团 AI Native 团队奖，个人入选集团总监级人才计划",
    ],
    techStack: ["Multi-Agent Orchestration", "MCP", "AWS Bedrock AgentCore", "Context Engineering", "Agent Safety"],
  },
  {
    period: "2021.07 — 2022.08",
    title: "因果算法研究员",
    company: "奇绩创坛 MiraclePlus",
    companyTagline: "原 YC 中国",
    description:
      "把因果推断引入早期投资评估。",
    highlights: [
      "因果推断 — 用贝叶斯网络建模创始人背景与项目结果的因果关系，降低选择偏差",
      "标签本体 — 用 NLP 语义聚类重构项目审核标签本体，由扁平改为层次化，覆盖率 95% 以上",
    ],
    techStack: ["因果推断", "NLP", "Python"],
  },
  {
    period: "2018.05 — 2021.05",
    title: "NLP 算法工程师",
    company: "同花顺 Flush (10jqka)",
    companyTagline: "A 股上市公司（SZ:300033）",
    description:
      "搭建金融知识图谱，参与 CMU 和爱丁堡大学的学术合作。",
    highlights: [
      "金融知识图谱 — 基于预训练模型做实体识别，构建概念、因果、事理三层图谱，支撑资讯选股工具，日均准确率 80% 以上",
      "因果发现 — 参与 CMU 张坤教授团队的合作，实现局部非高斯因果发现算法的 GPU 加速版，速度提升约 50 倍",
      "知识表示 — 参与爱丁堡大学 Jeff Pan 教授团队的合作；BERT 上下文相似平台的歧义词识别效率提升 40%",
    ],
    techStack: ["知识图谱", "因果推断", "NLP"],
  },
];

const EXPERIENCES_EN: Experience[] = [
  {
    period: "May 2026 — Present",
    title: "AI Platform Lead (Technical Expert)",
    company: "AI Production Platform",
    description:
      "Product and technical lead for an AI production platform, owning system architecture, multi-model image and video orchestration, routing, failover, and engineering delivery.",
    highlights: [
      "Multi-model AI production platform — canvas engine foundation with a layered generation pipeline across multiple image and video models; live in production within 3 months",
      "Model routing and failover — multi-provider routing, automatic fallback chains, and end-to-end reliability verification",
      "AI-native engineering — code is written by a team of AI agents; I own architecture, task decomposition, acceptance, release cadence, migration discipline, and cross-model review",
    ],
    techStack: ["Multi-Agent Orchestration", "Model Routing & Failover", "Claude Code / Codex", "Harness Engineering"],
  },
  {
    period: "May 2023 — May 2026",
    title: "Deputy Technical Director (promoted from Senior Technical Manager in May 2025)",
    company: "蓝色光标 BlueFocus",
    companyTagline: "A-share listed marketing group (SZ:300058)",
    description:
      "Business-unit technical lead. Led a 10-person team owning the group AI middle platform and low-code agent platform; moved the roadmap from Workflow + RAG to Agent + MCP.",
    highlights: [
      "AI middle platform and low-code agent platform — 2,000+ agents/chatbots in production, tools behind an MCP gateway, four-layer memory for multi-agent context",
      "KOX multi-agent video generation — director, shooting and post-production agents on Strands Agents and AWS Bedrock AgentCore",
      "Reinforcement fine-tuning for long tool-call chains — accuracy doubled to 68%",
      "Automated review agent and image-text production — efficiency up about 90%, cost down about 50%; video review efficiency up about 60%",
      "Team won the group's 2024 AI Native Team Award; selected for the group's director-level talent program",
    ],
    techStack: ["Multi-Agent Orchestration", "MCP", "AWS Bedrock AgentCore", "Context Engineering", "Agent Safety"],
  },
  {
    period: "Jul 2021 — Aug 2022",
    title: "Causal Algorithm Researcher",
    company: "奇绩创坛 MiraclePlus",
    companyTagline: "Formerly YC China",
    description:
      "Brought causal inference into early-stage investment evaluation.",
    highlights: [
      "Causal inference — modeled the causal link between founder background and project outcomes with Bayesian networks to reduce selection bias",
      "Tag ontology — rebuilt the project review tag ontology with NLP semantic clustering, from flat to hierarchical, 95%+ coverage",
    ],
    techStack: ["Causal Inference", "NLP", "Python"],
  },
  {
    period: "May 2018 — May 2021",
    title: "NLP Algorithm Engineer",
    company: "同花顺 Flush (10jqka)",
    companyTagline: "A-share listed (SZ:300033)",
    description:
      "Built financial knowledge graphs and took part in academic collaborations with CMU and the University of Edinburgh.",
    highlights: [
      "Financial knowledge graph — entity recognition with pretrained models; a three-layer graph (concepts, causality, event logic) powering a news-driven stock tool with 80%+ daily accuracy",
      "Causal discovery — with Prof. Kun Zhang's group at CMU, built a GPU-accelerated local non-Gaussian causal discovery algorithm, about 50x faster",
      "Knowledge representation — with Prof. Jeff Pan's group at Edinburgh; ambiguous-term recognition on a BERT similarity platform improved by 40%",
    ],
    techStack: ["Knowledge Graph", "Causal Inference", "NLP"],
  },
];

/* ── Page ── */

export default async function ExperiencePage({ params }: PageProps) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  const experiences = locale === "en" ? EXPERIENCES_EN : EXPERIENCES_ZH;

  return (
    <>
      <section aria-label={locale === "en" ? "Work Experience" : "工作经历"}>
        <SectionHeading index="02">{dict.experience.heading}</SectionHeading>
        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="group bg-[#112240]/50 rounded-lg p-6 hover:bg-[#112240] transition-colors duration-200"
            >
              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold text-[#ccd6f6]">
                    {exp.title && <>{exp.title}<span className="mx-2 text-[#8892b0]/60">·</span></>}
                    <span className="text-[#4fd1c5]">{exp.company}</span>
                  </h3>
                  {exp.companyTagline && (
                    <p className="mt-0.5 text-xs text-[#8892b0]/50">{exp.companyTagline}</p>
                  )}
                </div>
                <span className="text-[#4fd1c5] font-mono text-sm whitespace-nowrap ml-4">
                  {exp.period}
                </span>
              </div>
              <p className="mt-2 text-sm leading-[1.85]">{exp.description}</p>
              <ul className="mt-3 space-y-1">
                {exp.highlights.map((h, j) => (
                  <li key={j} className="flex items-start text-sm">
                    <span className="mr-2 mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#4fd1c5]" />
                    {h}
                  </li>
                ))}
              </ul>
              <TechTags tags={exp.techStack} />
            </div>
          ))}
        </div>
      </section>

      {/* Back to home */}
      <div className="mt-16 mb-8">
        <Link
          href={`/${locale}`}
          className="text-sm font-medium text-[#4fd1c5] hover:text-[#4fd1c5]/80 transition-colors"
        >
          {dict.common.back}
        </Link>
      </div>
    </>
  );
}
