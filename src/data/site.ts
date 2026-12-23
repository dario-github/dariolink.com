import type { Locale } from "@/i18n/config";

export const SITE = "https://www.dariolink.com";
export type Section = "home" | "research" | "writing" | "cv";
export const PATHS: Record<Section, string> = { home: "", research: "/research", writing: "/writing", cv: "/cv" };

/** Articles shown on the home page, in this order. */
export const FEATURED = [
  "verify-done", "coding-methods-for-video", "harness-engineering-architecture", "agents-of-chaos-social-defense",
  "agent-inner-state-engineering", "parallel-claudes-c-compiler", "ai-introspection-boundaries", "is-thirty-young",
];

export const UI: Record<Locale, {
  nav: Record<Section, string>; menu: string; other: string;
  research: string; writing: string; allResearch: string; allWriting: (n: number) => string; fullCv: string;
  writingTitle: string; writingLead: string; writingDescription: string; researchDescription: string; feed: string;
  refs: string; back: string; newer: string; older: string; inChinese: string;
}> = {
  zh: {
    nav: { home: "首页", research: "研究", writing: "文章", cv: "简历" }, menu: "栏目", other: "English",
    research: "研究", writing: "文章", allResearch: "做法、数字和局限", allWriting: (n) => `全部 ${n} 篇`, fullCv: "完整简历",
    writingTitle: "文章",
    writingLead: "做 Agent 踩过的坑，读论文时的想法，还有几篇早年随手写的东西。2026 年的文章是我和 AI 一起写的，每篇末尾写明了来历和改动。",
    writingDescription: "章东丞的文章：做 Agent 的记录、读论文的想法和早年随笔。",
    researchDescription: "章东丞的研究：多模态生成的工程架构、AI 结论核查、Agent 规则评测、Agent 安全、长期记忆和因果发现。",
    feed: "RSS 订阅", refs: "参考", back: "全部文章", newer: "上一篇", older: "下一篇", inChinese: "",
  },
  en: {
    nav: { home: "Home", research: "Research", writing: "Writing", cv: "CV" }, menu: "Sections", other: "中文",
    research: "Research", writing: "Writing", allResearch: "methods, numbers, limits", allWriting: (n) => `all ${n} articles`, fullCv: "Full CV",
    writingTitle: "Writing",
    writingLead: "Lessons from building agents, thoughts on papers, and a few older notes. The articles are in Chinese; each has a one-line summary here. The 2026 articles were written together with AI, and each one says where it came from.",
    writingDescription: "Articles by Dongcheng (Dario) Zhang on building AI agents, papers and older notes. In Chinese, with English summaries.",
    researchDescription: "Research by Dongcheng (Dario) Zhang: multimodal generation, checking AI claims, agent rules, agent safety, long-term memory and causal discovery.",
    feed: "RSS", refs: "References", back: "All articles", newer: "Previous", older: "Next", inChinese: "in Chinese",
  },
};
