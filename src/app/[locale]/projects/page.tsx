"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { useDict } from "@/i18n/DictionaryContext";

/* ── Data ── */

interface NarrativeProject {
  name: string;
  role: string;
  highlight: string;
  techStack: string[];
}

interface Narrative {
  title: string;
  subtitle: string;
  description: string;
  projects: NarrativeProject[];
  keyMetrics: string[];
  icon: string;
}

const NARRATIVES: Narrative[] = [
  {
    title: "企业 AI 基建",
    subtitle: "历史工作项目（2026-05 前）· 集团 AI 中台与低代码 Agent 平台",
    description:
      "各业务团队都想自建 AI 应用，但缺统一的模型接入、编排和运行环境，重复建设。定下平台的产品与技术路线，提供 Agent / Chatbot 的低代码搭建与运行，平台上运行 2000 多个 Agent；技术路线由 Workflow + RAG 转向 Agent + MCP。带 10 人团队，获 2024 年度集团 AI Native 团队奖。",
    projects: [
      {
        name: "AI 中台 Smart Canvas",
        role: "架构设计 & 技术负责人",
        highlight:
          "多租户 + MCP 网关 + Serverless 按需付费；多 Agent 文档系统的上下文按核心、长期、工作、检索增强四层记忆设计",
        techStack: ["AWS Serverless", "MCP", "RAG", "Context Engineering"],
      },
      {
        name: "长链工具调用强化微调",
        role: "带队",
        highlight:
          "针对长链工具调用做强化微调，准确率提升一倍至 68%",
        techStack: ["Reinforcement Fine-tuning", "Tool Use"],
      },
      {
        name: "团队 AI 工程化转型",
        role: "团队负责人",
        highlight:
          "10 人团队从传统开发转向 Agent 工程；附带搭建 ChatBI 数据分析模块和 Claude Code 企业共享管控",
        techStack: ["Claude Code", "Agent Engineering"],
      },
    ],
    keyMetrics: ["2000+ Agent", "Workflow → Agent + MCP", "10 人团队", "2024 AI Native 团队奖"],
    icon: "🏗️",
  },
  {
    title: "Multi-Agent 架构",
    subtitle: "历史工作项目（2026-05 前）· 导演、拍摄、后期三类 Agent，从创意到成片",
    description:
      "视频生产链条长、环节多，单次大模型调用保证不了多镜头连贯和成片质量。按人工分工拆成导演、拍摄、后期三类 Agent，由单体演进而来，基于 Strands Agents 部署在 AWS Bedrock AgentCore；自研 StreamingOrchestrator 做流式编排，资产引用替代 URL 传递来控制上下文。",
    projects: [
      {
        name: "KOX AgentCore / 视频 Agent 系统",
        role: "系统架构 & Agent 编排",
        highlight:
          "导演 Agent 出创意和分镜，拍摄 Agent 调用即梦、可灵等模型出图出视频并配音选乐，后期 Agent 调剪映接口剪辑合成；帧级约束（上一镜头尾帧作下一镜头首帧）解决多镜头连贯，Gemini 打分标出问题时间点，480p 草稿质检通过才升 1080p",
        techStack: ["AWS Bedrock", "AgentCore Runtime", "Strands Agents", "剪映 API"],
      },
      {
        name: "自动审稿与种草图文生产",
        role: "技术负责人",
        highlight:
          "驻场梳理人工审稿流程后，选审稿环节做 Agent 化；用因果分析爆款因素指导选题。自动生产图文 1000 多篇，图文生产效率提升约 90%、成本降约 50%，视频审稿效率提升约 60%",
        techStack: ["Multi-Agent", "因果归因", "内容审核"],
      },
      {
        name: "AIdience 慧像",
        role: "Agent 编排设计",
        highlight:
          "消费者洞察 Agent 系统，从数据采集到报告生成全自动化",
        techStack: ["Multi-Agent", "NLP", "消费者洞察"],
      },
    ],
    keyMetrics: ["三类 Agent 分工", "帧级连贯约束", "480p → 1080p 质检升级", "Bedrock AgentCore"],
    icon: "🤖",
  },
  {
    title: "因果推断跨领域",
    subtitle: "从金融到创投再到内容，同一套方法换场景",
    description:
      "在同花顺搭金融知识图谱并参与 CMU 的因果发现合作，在奇绩创坛用因果推断做早期投资评估，在蓝色光标用因果分析做内容归因。同一个方法论在金融、创投、内容营销三个场景里用过。",
    projects: [
      {
        name: "因果发现算法加速",
        role: "算法实现",
        highlight:
          "参与 CMU 张坤教授团队的合作，实现局部非高斯因果发现算法（Local-NG-CD）的 GPU 加速版，速度提升约 50 倍",
        techStack: ["因果发现", "GPU", "Python"],
      },
      {
        name: "金融知识图谱 & 智能选股",
        role: "领域建模 & 推理引擎",
        highlight:
          "参与爱丁堡大学 Jeff Pan 教授团队的合作，构建概念、因果、事理三层金融知识图谱，支撑资讯选股工具，日均准确率 80% 以上",
        techStack: ["知识图谱", "NLP", "因果推理"],
      },
      {
        name: "创业者画像归因模型",
        role: "因果建模",
        highlight:
          "用贝叶斯网络建模创始人背景与项目结果的因果关系，降低选择偏差；NLP 语义聚类重构审核标签本体，覆盖率 95% 以上",
        techStack: ["因果推断", "NLP", "标签体系"],
      },
      {
        name: "内容效果归因",
        role: "方法论迁移",
        highlight:
          "把因果推断方法迁到内容营销，从 A/B 测试升级为因果归因",
        techStack: ["因果推断", "内容营销", "数据分析"],
      },
    ],
    keyMetrics: ["金融 / 创投 / 营销", "GPU 加速约 50 倍", "CMU + 爱丁堡合作", "标签覆盖率 95%+"],
    icon: "🔬",
  },
  {
    title: "AI 原生工作方式",
    subtitle: "用 AI 的方式重新定义日常工作",
    description:
      "搭建个人 AI 操作系统 OpenClaw（30+ 技能 / MemBrain 记忆系统 / 上下文隔离），用 AI 做投资研究（预判→验证→偏差分析闭环），用 AI 一天做出可玩的 Steam 游戏。不是「用了 AI」，是建立了系统化的 AI 工作方法论。",
    projects: [
      {
        name: "OpenClaw AI Workflow",
        role: "系统设计 & 日常使用",
        highlight:
          "30+ 技能插件、Sub-agent 架构、MemBrain 记忆管理——设计 AI 如何工作，而非用 AI 写代码",
        techStack: ["OpenClaw", "Claude", "Sub-agent", "Context Engineering"],
      },
      {
        name: "投资研究系统",
        role: "方法论设计 & 运维",
        highlight:
          "盘前预判→盘中验证→偏差分析闭环，18 个分析脚本 + Cron 自动驱动",
        techStack: ["Python", "Tushare Pro", "LLM Agent", "Cron"],
      },
      {
        name: "互动影游 / 百年孤独 RPG",
        role: "产品判断 & AI 团队管理",
        highlight:
          "AI 全生成 Steam 游戏——重点不是 AI 写代码，是如何管理 Claude + Codex + Gemini 的 AI 开发团队",
        techStack: ["Ren'Py", "Godot", "Seedance", "Claude", "Codex"],
      },
    ],
    keyMetrics: ["30+ 技能插件", "18 分析脚本", "1天→可玩MVP", "Sub-agent 架构"],
    icon: "⚡",
  },
];

/* ── Page ── */

export default function ProjectsPage() {
  const [narrativesExpanded, setNarrativesExpanded] = useState(false);
  const { dict, locale } = useDict();

  return (
    <>
      <section aria-label={dict.projects.heading}>
        <SectionHeading index="03">{dict.projects.heading}</SectionHeading>
        <p className="mb-6 text-sm text-[#8892b0]">{dict.projects.contextNote}</p>

        <div className="relative">
          <div id="project-narratives" className="space-y-8">
            {(narrativesExpanded ? NARRATIVES : NARRATIVES.slice(0, 2)).map(
              (narrative, i) => (
                <div
                  key={i}
                  className={`rounded-xl bg-[#112240]/30 p-6 lg:p-8 border border-[#1e3a5f]/30 ${i >= 2 ? "ui-enter" : ""}`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-2xl flex-shrink-0 mt-0.5">
                      {narrative.icon}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#ccd6f6]">
                        {narrative.title}
                      </h3>
                      <p className="text-sm text-[#4fd1c5]/80">
                        {narrative.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-[1.85] mb-5">
                    {narrative.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {narrative.keyMetrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md bg-[#4fd1c5]/5 px-3 py-1.5 font-mono text-xs text-[#4fd1c5] border border-[#4fd1c5]/20"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {/* Project List */}
                  <div className="space-y-3">
                    {narrative.projects.map((project, j) => (
                      <div
                        key={j}
                        className="rounded-lg bg-[#0a192f]/50 px-4 py-3 border border-[#233554]/50"
                      >
                        <div className="flex flex-col gap-1 mb-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                          <h4 className="font-medium text-sm text-[#ccd6f6]">
                            {project.name}
                          </h4>
                          <span className="text-xs text-[#4fd1c5] font-mono sm:flex-shrink-0">
                            {project.role}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#8892b0]/80">
                          {project.highlight}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-[#4fd1c5]/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#4fd1c5]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
          {!narrativesExpanded && NARRATIVES.length > 2 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a192f] to-transparent" />
          )}
        </div>
        {NARRATIVES.length > 2 && (
          <div className="flex justify-center pt-4 pb-2">
            <button
              onClick={() => setNarrativesExpanded((expanded) => !expanded)}
              aria-expanded={narrativesExpanded}
              aria-controls="project-narratives"
              className="quiet-link min-h-11 rounded-md px-4 py-2 text-sm text-[#4fd1c5] font-mono"
            >
              {narrativesExpanded ? dict.projects.collapse : dict.projects.expandMore}
            </button>
          </div>
        )}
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
