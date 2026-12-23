import type { ComponentType } from "react";
import { AutoRecall, CodingForVideo, Cron, FrontierGaps, Harness, InnerState, MarkovBlanket, Shadow, Skills, VerifyDone } from "./building";
import { Credentials, LanguageLogic, MatlabPython, Thirty } from "./notes";
import { AgentOperable, AskFirst, LocalCausal, MemoryGraph, Ontology, OwnerHarm, RulesAudit } from "./studies";
import { AgentsOfChaos, CCompiler, Introspection, Languages, Memory } from "./reading";

/** The visual version of each article. The text version is in data/articles.ts. */
export const CARDS: Record<string, ComponentType> = {
  "platform-ontology": Ontology,
  "ask-first": AskFirst,
  "agent-operable": AgentOperable,
  "owner-harm": OwnerHarm,
  "rules-audit": RulesAudit,
  "memory-graph": MemoryGraph,
  "local-causal-discovery": LocalCausal,
  "verify-done": VerifyDone,
  "coding-methods-for-video": CodingForVideo,
  "markov-blanket-agent-safety": MarkovBlanket,
  "shadow-validation-production-testing": Shadow,
  "harness-engineering-architecture": Harness,
  "cron-orchestration-autonomous-agent": Cron,
  "auto-recall-tool-search-isomorphism": AutoRecall,
  "agent-skill-architecture-convergence": Skills,
  "agent-inner-state-engineering": InnerState,
  "agent-engineering-frontier-gaps": FrontierGaps,
  "agents-of-chaos-social-defense": AgentsOfChaos,
  "parallel-claudes-c-compiler": CCompiler,
  "llm-era-programming-languages": Languages,
  "memory-as-generation": Memory,
  "ai-introspection-boundaries": Introspection,
  "language-underlying-logic": LanguageLogic,
  "online-credentials": Credentials,
  "is-thirty-young": Thirty,
  "matlab-to-python": MatlabPython,
};
