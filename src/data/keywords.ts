/* ═══════════════════════════════════════════════════
   Competency Keywords — 竞争力关键词 (HR 关键词匹配)
   ═══════════════════════════════════════════════════ */

export interface KeywordGroup {
  label: string;
  labelEn: string;
  highlight: boolean; // first group gets teal highlight chip
  keywords: string[];
}

export const KEYWORD_GROUPS: KeywordGroup[] = [
  {
    label: 'Agentic AI',
    labelEn: 'Agentic AI',
    highlight: true,
    keywords: ['Harness Engineering', 'Agent Safety', 'Agent Evaluation', 'Reasoning Architecture'],
  },
  {
    label: '推理与决策',
    labelEn: 'Reasoning & Decision',
    highlight: false,
    keywords: ['Causal Inference', 'Knowledge Graph', 'Datalog', 'Symbolic Reasoning'],
  },
  {
    label: 'Engineering',
    labelEn: 'Engineering',
    highlight: false,
    keywords: ['Python', 'TypeScript', 'AWS', 'Kubernetes', 'MLOps'],
  },
  {
    label: 'NLP',
    labelEn: 'NLP',
    highlight: false,
    keywords: ['Semantic Parsing', 'Information Extraction', 'Financial NLP'],
  },
  {
    label: 'Leadership',
    labelEn: 'Leadership',
    highlight: false,
    keywords: ['Team Building', '0→1 Products', 'Enterprise AI'],
  },
  {
    label: 'Academic',
    labelEn: 'Academic',
    highlight: false,
    keywords: ['Causal Discovery (CMU)', 'Knowledge Representation (Edinburgh)'],
  },
];

// Backward compatibility — flat list
export const COMPETENCY_KEYWORDS: string[] = KEYWORD_GROUPS.flatMap((g) => g.keywords);
