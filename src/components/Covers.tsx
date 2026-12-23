import type { ReactNode } from "react";
import { KnowledgeGraph, LocalGraph, Recall, Stage } from "@/cards/figures";

/* A small wordless figure for every article, taken from its main figure. */

const INK = "#1b1b1b";
const BLUE = "#1f3f7a";
const MID = "#8fa8cd";
const PALE = "#cfdaeb";
const RED = "#9c2f2a";
const GREY = "#d5dae1";

/** Squares laid out in columns, coloured by index. */
function Cells({ n, cols, x = 12, y, w, gap = 2, h = w, fill }: { n: number; cols: number; x?: number; y: number; w: number; h?: number; gap?: number; fill: (i: number) => string }) {
  return <>{Array.from({ length: n }, (_, i) => <rect key={i} x={x + (i % cols) * (w + gap)} y={y + Math.floor(i / cols) * (h + gap)} width={w} height={h} fill={fill(i)} />)}</>;
}
const head = (x: number, y: number, d: 1 | -1 = 1) => `M${x - 5 * d} ${y - 3.5}L${x} ${y}L${x - 5 * d} ${y + 3.5}`;

const DRAW: Record<string, () => ReactNode> = {
  "platform-ontology": () => <>{[[41, "#eaf0f8"], [28, PALE], [14, BLUE]].map(([r, f]) => <circle key={r} cx="80" cy="50" r={r} fill={String(f)} stroke={BLUE} strokeWidth="1.2" />)}</>,
  "ask-first": () => (
    <>
      {[16, 38, 60].map((y) => <rect key={y} x="14" y={y} width="50" height="14" fill={y === 38 ? "#fbefec" : PALE} stroke={y === 38 ? RED : BLUE} strokeDasharray={y === 38 ? "4 3" : undefined} />)}
      <path d={`M68 45H92${head(92, 45)}`} fill="none" stroke={INK} strokeWidth="1.3" />
      <path d="M98 18H148V68H124L112 80V68H98Z" fill="none" stroke={BLUE} strokeWidth="1.8" /><text x="123" y="56" fontSize="37" fontWeight="700" textAnchor="middle" fill={BLUE}>?</text>
    </>
  ),
  "agent-operable": () => <Cells n={100} cols={20} x={11} y={22} w={5.2} gap={1.75} h={10} fill={(i) => (i < 90 ? BLUE : PALE)} />,
  "owner-harm": () => <><rect x="12" y="20" width="136" height="24" fill={PALE} /><rect x="12" y="56" width="20" height="24" fill={RED} /><rect x="32" y="56" width="116" height="24" fill="none" stroke={RED} strokeDasharray="4 3" /></>,
  "rules-audit": () => <Cells n={304} cols={32} x={11} y={24} w={3.2} gap={1.1} h={4.4} fill={(i) => (i < 228 ? PALE : RED)} />,
  "verify-done": () => <><Cells n={30} cols={10} y={14} w={11} gap={2.6} fill={() => BLUE} /><Cells n={10} cols={10} y={66} w={11} gap={2.6} fill={(i) => (i < 2 ? RED : PALE)} /></>,
  "shadow-validation-production-testing": () => <Cells n={200} cols={20} y={14} w={5} gap={1.85} h={5.4} fill={(i) => (i === 113 ? RED : PALE)} />,
  "harness-engineering-architecture": () => (
    <>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="12" y={14 + i * 9.5} width="136" height="8" fill={i % 2 ? MID : PALE} />)}
      <rect x="12" y="70" width="120" height="16" fill={BLUE} /><path d="M134 70H148L144 74L148 78L144 82L148 86H134Z" fill={RED} />
    </>
  ),
  "cron-orchestration-autonomous-agent": () => <Cells n={54} cols={9} y={12} w={13.2} gap={2} h={11} fill={(i) => ([13, 32, 43].includes(i) ? RED : PALE)} />,
  "auto-recall-tool-search-isomorphism": () => <>{Array.from({ length: 11 }, (_, i) => <rect key={i} x="12" y={12 + i * 7.2} width={86 + ((i * 41) % 50)} height="4.4" fill={[2, 6, 9].includes(i) ? BLUE : GREY} />)}</>,
  "agent-skill-architecture-convergence": () => <><Cells n={10} cols={5} x={12} y={74} w={6} gap={1.6} fill={() => PALE} /><Cells n={60} cols={6} x={58} y={13.6} w={6} gap={1.6} fill={() => MID} /><Cells n={26} cols={5} x={112} y={43.6} w={6} gap={1.6} fill={() => BLUE} /></>,
  "agent-inner-state-engineering": () => <>{[74, 74, 74, 42, 21].map((h, i) => <rect key={i} x={14 + i * 27} y={88 - h} width="22" height={h} fill={i < 3 ? BLUE : i === 3 ? MID : PALE} />)}<path d="M10 88H150" stroke={INK} strokeWidth="1.2" /></>,
  "agent-engineering-frontier-gaps": () => (
    <g fill="none">
      <path d="M14 12V88H148" stroke={INK} strokeWidth="1.2" />
      <path d="M15 46C24 54 32 58 42 61C70 70 110 76 146 79" stroke={RED} strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M15 46C24 54 32 58 42 61L43 34C52 42 62 48 73 51L74 25C84 34 96 40 106 43L107 20C120 32 134 38 146 41" stroke={BLUE} strokeWidth="2" />
    </g>
  ),
  "agents-of-chaos-social-defense": () => (
    <>
      <rect x="12" y="12" width="26" height="76" fill={PALE} stroke={BLUE} /><rect x="122" y="12" width="26" height="76" fill={PALE} stroke={BLUE} />
      {Array.from({ length: 8 }, (_, i) => {
        const right = i % 2 === 0;
        return <path key={i} d={`M42 ${19 + i * 8.9}H118${head(right ? 118 : 42, 19 + i * 8.9, right ? 1 : -1)}`} fill="none" stroke={i === 7 ? RED : BLUE} strokeWidth="1.3" />;
      })}
    </>
  ),
  "parallel-claudes-c-compiler": () => <Cells n={96} cols={16} y={14} w={7} gap={1.65} h={10.4} fill={(i) => ([18, 37, 58, 75].includes(i) ? RED : [5, 22, 29, 44, 51, 66, 83, 90].includes(i) ? BLUE : PALE)} />,
  "llm-era-programming-languages": () => (
    <g fill="none" strokeWidth="1.8">
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${12.5 + i * 11.33} 42a5.2 11 0 0 1 10.4 0`} stroke={BLUE} />)}
      {[0, 1].map((i) => <path key={i} d={`M${12.5 + i * 68} 84a33.4 22 0 0 1 66.8 0`} stroke={RED} />)}
      <path d="M10 42H150M10 84H150" stroke={INK} strokeWidth="1.1" />
    </g>
  ),
  "memory-as-generation": () => (
    <>
      {[34, 80, 126].map((x, i) => <polygon key={x} points={Array.from({ length: 14 }, (_, k) => { const r = k % 2 ? 8 + ((k * 5 + i) % 4) : 14 + ((k * 3 + i * 2) % 4); const a = (k / 14) * Math.PI * 2 + i; return `${(x + r * Math.cos(a)).toFixed(1)},${(29 + r * Math.sin(a)).toFixed(1)}`; }).join(" ")} fill={MID} stroke={BLUE} />)}
      <circle cx="34" cy="72" r="13" fill="#fbefec" stroke={RED} strokeWidth="1.2" /><circle cx="80" cy="72" r="13" fill="none" stroke={RED} strokeWidth="1.2" strokeDasharray="3 3" /><circle cx="126" cy="72" r="13" fill="#fbefec" stroke={RED} strokeWidth="1.2" />
    </>
  ),
  "ai-introspection-boundaries": () => (
    <g fontSize="25" fontWeight="700" textAnchor="end" fill={INK} style={{ fontVariantNumeric: "lining-nums tabular-nums" }}>
      <text x="100" y="33">36</text><text x="100" y="58">59</text><text x="62" y="58" fontWeight="400">+</text><path d="M52 65H104" stroke={INK} strokeWidth="1.4" /><text x="100" y="88" fill={BLUE}>95</text>
    </g>
  ),
  "language-underlying-logic": () => (
    <>
      <circle cx="22" cy="28" r="9" fill={BLUE} /><circle cx="138" cy="28" r="9" fill={BLUE} />
      <Cells n={6} cols={2} x={56} y={12} w={22} h={8.6} gap={3.4} fill={() => PALE} />
      <path d={`M35 28H50${head(50, 28)}M109 28H124${head(124, 28)}`} fill="none" stroke={INK} strokeWidth="1.2" />
      <circle cx="22" cy="75" r="9" fill={BLUE} /><circle cx="138" cy="75" r="9" fill={BLUE} /><path d={`M35 75H124${head(124, 75)}`} fill="none" stroke={BLUE} strokeWidth="1.8" />
    </>
  ),
  "online-credentials": () => (
    <>
      <rect x="12" y="13" width="26" height="8" fill={BLUE} /><rect x="42" y="13" width="18" height="8" fill="none" stroke={BLUE} /><rect x="12" y="25" width="84" height="15" fill={PALE} />
      <rect x="122" y="45" width="26" height="8" fill="#8a919c" /><rect x="58" y="57" width="90" height="15" fill={GREY} />
      <rect x="12" y="77" width="26" height="8" fill={BLUE} /><rect x="42" y="77" width="18" height="8" fill="none" stroke={BLUE} />
    </>
  ),
  "is-thirty-young": () => (
    <g fontSize="15" fontWeight="700" textAnchor="middle" style={{ fontVariantNumeric: "lining-nums" }}>
      <path d="M10 54H150M69.6 54V63M123 54V63" stroke={INK} strokeWidth="1.3" /><path d="M56 54V41" stroke={RED} strokeWidth="1.8" />
      <text x="56" y="35" fill={RED} fontSize="19">30</text><text x="70" y="79" fill={INK}>37</text><text x="123" y="79" fill={INK}>75</text>
    </g>
  ),
  "matlab-to-python": () => (
    <>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={14 + i * 17} y="42" width="16" height="16" fill="#fbefec" stroke={RED} strokeDasharray="3 2" />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x="122" y={15 + i * 17.5} width="16" height="16" fill={PALE} stroke={BLUE} />)}
      <path d={`M90 50H112${head(112, 50)}`} fill="none" stroke={INK} strokeWidth="1.3" />
    </>
  ),
};

export default function Cover({ slug }: { slug: string }) {
  if (slug === "coding-methods-for-video") return <span className="cover" aria-hidden="true"><Stage kind="final" /></span>;
  if (slug === "markov-blanket-agent-safety") return <span className="cover" aria-hidden="true"><KnowledgeGraph only /></span>;
  if (slug === "memory-graph") return <span className="cover" aria-hidden="true"><Recall graph plain /></span>;
  if (slug === "local-causal-discovery") return <span className="cover" aria-hidden="true"><LocalGraph only /></span>;
  const draw = DRAW[slug];
  return <span className="cover" aria-hidden="true">{draw && <svg viewBox="0 0 160 100">{draw()}</svg>}</span>;
}
