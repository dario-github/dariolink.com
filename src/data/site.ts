import type { Locale } from "@/i18n/config";

export const SITE = "https://www.dariolink.com";
export type Section = "home" | "research" | "writing" | "cv";
export const PATHS: Record<Section, string> = { home: "", research: "/research", writing: "/writing", cv: "/cv" };

/** Articles shown on the home page, in this order. */
export const FEATURED = [
  "coding-methods-for-video", "owner-harm", "platform-ontology", "verify-done",
  "local-causal-discovery", "agents-of-chaos-social-defense", "parallel-claudes-c-compiler", "ai-introspection-boundaries",
];

export const UI: Record<Locale, {
  nav: Record<Section, string>; menu: string; other: string;
  research: string; writing: string; allResearch: string; allWriting: (n: number) => string; fullCv: string;
  writingTitle: string; writingLead: string; writingDescription: string; researchDescription: string; feed: string;
  refs: string; rights: string; back: string; newer: string; older: string;
}> = {
  zh: {
    nav: { home: "首页", research: "研究", writing: "文章", cv: "简历" }, menu: "栏目", other: "English",
    research: "研究", writing: "文章", allResearch: "做法、数字和局限", allWriting: (n) => `全部 ${n} 篇`, fullCv: "完整简历",
    writingTitle: "文章",
    writingLead: "每篇先看图，想细读再点开文字版。写的是平台怎么设计、研究发现了什么、做 Agent 踩过的坑，还有几篇早年随笔。2026 年的文章是我和 AI 一起写的，每篇末尾写明了来历。",
    writingDescription: "章东丞的图解文章：平台设计、研究发现、做 Agent 的记录、读论文的想法和早年随笔。",
    researchDescription: "章东丞的研究：多模态生成的工程架构、AI 结论核查、Agent 规则评测、Agent 安全、长期记忆和因果发现。",
    feed: "RSS 订阅", refs: "参考", rights: "© 章东丞。未经同意请勿转载或搬运图文，引用请注明作者和原文地址：", back: "全部文章", newer: "上一篇", older: "下一篇",
  },
  en: {
    nav: { home: "Home", research: "Research", writing: "Writing", cv: "CV" }, menu: "Sections", other: "中文",
    research: "Research", writing: "Writing", allResearch: "methods, numbers, limits", allWriting: (n) => `all ${n} articles, in Chinese`, fullCv: "Full CV",
    writingTitle: "Writing",
    writingLead: "Platform design, research findings, lessons from building agents, thoughts on papers, and a few older notes. Each article is a page of figures with the full text folded below. The articles are in Chinese; each has a one-line summary here. The 2026 articles were written together with AI, and each one says where it came from.",
    writingDescription: "Illustrated articles by Dongcheng (Dario) Zhang on platform design, research, building AI agents and papers. In Chinese, with English summaries.",
    researchDescription: "Research by Dongcheng (Dario) Zhang: multimodal generation, checking AI claims, agent rules, agent safety, long-term memory and causal discovery.",
    feed: "RSS", refs: "References", rights: "© Dongcheng Zhang. Please do not repost without permission. When quoting, name the author and link to: ", back: "All articles", newer: "Previous", older: "Next",
  },
};
