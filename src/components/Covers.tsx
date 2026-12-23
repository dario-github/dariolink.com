import type { ReactNode } from "react";
import { OneOfThree } from "@/scenes/Ontology";
import { KeyRack } from "@/scenes/OwnerHarm";
import { Go, Icon, Person, Robot } from "@/scenes/pict";
import { KnowledgeGraph, LocalGraph, Recall, Stage } from "@/scenes/figures";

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
  "platform-ontology": () => <OneOfThree />,
  "ask-first": () => (
    <>
      {[16, 38, 60].map((y) => <rect key={y} x="14" y={y} width="50" height="14" fill={y === 38 ? "#fbefec" : PALE} stroke={y === 38 ? RED : BLUE} strokeDasharray={y === 38 ? "4 3" : undefined} />)}
      <path d={`M68 45H92${head(92, 45)}`} fill="none" stroke={INK} strokeWidth="1.3" />
      <path d="M98 18H148V68H124L112 80V68H98Z" fill="none" stroke={BLUE} strokeWidth="1.8" /><text x="123" y="56" fontSize="37" fontWeight="700" textAnchor="middle" fill={BLUE}>?</text>
    </>
  ),
  "agent-operable": () => <Cells n={100} cols={20} x={11} y={22} w={5.2} gap={1.75} h={10} fill={(i) => (i < 90 ? BLUE : PALE)} />,
  "owner-harm": () => <KeyRack view="556 172 440 212" />,
  "rules-audit": () => <Cells n={304} cols={32} x={11} y={24} w={3.2} gap={1.1} h={4.4} fill={(i) => (i < 228 ? PALE : RED)} />,
  "verify-done": () => (
    <>
      <path d="M0 84H52V96H0ZM108 84H160V96H108Z" fill={BLUE} /><path d="M53 85H107V95H53Z" fill="none" stroke={RED} strokeWidth="1.4" strokeDasharray="4 3" />
      <Robot x={30} y={84} h={56} right={[30, -66]}><path d="M30 -52V-128H78V-94H30" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M42 -112L51 -102L67 -120" fill="none" stroke={BLUE} strokeWidth="6" /></Robot>
      <Person x={132} y={84} h={56} fill={MID} left={[-34, -44]} />
    </>
  ),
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
      <path d="M8 92H152" stroke={INK} strokeWidth="1.6" />
      <Robot x={56} y={91} h={66} right={[42, -58]} look={3} /><Icon n="envelopeSimple" x={94} y={40} s={22} fill={RED} />
      <Icon n="trash" x={122} y={73} s={42} fill={INK} /><Person x={20} y={91} h={62} fill={MID} />
    </>
  ),
  "parallel-claudes-c-compiler": () => (
    <>
      {Array.from({ length: 16 }, (_, i) => <Robot key={i} x={15 + (i % 6) * 17} y={34 + Math.floor(i / 6) * 28} h={24} fill={MID} />)}
      <Person x={128} y={92} h={74} left={[-30, -52]} /><Icon n="magnifyingGlass" x={102} y={56} s={20} fill={RED} />
    </>
  ),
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
  "iss-blind-test-surface-vs-structural": () => (
    <>
      <path d="M6 93H154" stroke={INK} strokeWidth="1.4" />
      <Robot x={34} y={92} h={50} right={[34, -44]} /><Person x={126} y={92} h={50} left={[-34, -46]} />
      <ellipse cx="36" cy="22" rx="29" ry="15" fill="#fff" stroke={BLUE} strokeWidth="1.8" /><Go d="M18 23Q24 15 30 23T42 23T54 23" color={BLUE} w={2.2} /><circle cx="35" cy="39.4" r="1.6" fill={BLUE} />
      <ellipse cx="122" cy="22" rx="29" ry="15" fill="#fff" stroke={RED} strokeWidth="1.8" /><Go d="M104 25L109 17L114 27L119 16L124 28L129 17L134 26L139 19" color={RED} w={2.2} /><circle cx="124" cy="39" r="1.6" fill={RED} />
    </>
  ),
  "iss-chemical-signals-architecture": () => (
    <>
      <path d="M6 90H154" stroke={INK} strokeWidth="1.4" /><rect x="16" y="22" width="62" height="68" fill={BLUE} />
      <circle cx="47" cy="50" r="19" fill="#fff" />{[-120, -60, 0, 60, 120].map((a) => <path key={a} d="M0 -16V-12" transform={`translate(47 50) rotate(${a})`} stroke={BLUE} strokeWidth="1.6" />)}<path d="M47 50L38 40" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" /><circle cx="47" cy="50" r="2.6" fill={BLUE} />
      <path d="M26 78H68" stroke={MID} strokeWidth="2.4" /><Go d="M84 52H104M98 46L104 52L98 58" color={INK} w={1.8} /><Robot x={128} y={89} h={62} left={[-24, -24]} right={[24, -24]} />
    </>
  ),
  "agent-embodiment-pi": () => (
    <>
      {[36, 28, 20].map((r) => <circle key={r} cx="56" cy="40" r={r} fill={BLUE} opacity=".14" />)}
      <path d="M6 91H154" stroke={INK} strokeWidth="1.4" /><path d="M42 90H70M56 90V55" stroke={INK} strokeWidth="3.4" strokeLinecap="round" /><circle cx="56" cy="40" r="14.5" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <path d="M70 90C84 90 86 80 100 80" fill="none" stroke={INK} strokeWidth="1.6" /><rect x="100" y="60" width="46" height="31" fill="#eaf0f8" stroke={INK} strokeWidth="1.8" /><Cells n={5} cols={5} x={106} y={71} w={5.4} h={10} gap={1.8} fill={(i) => (i < 2 ? BLUE : PALE)} />
    </>
  ),
  "24-round-patrol-methodology": () => <>{Array.from({ length: 24 }, (_, i) => <Icon key={i} n="magnifyingGlass" x={17 + (i % 8) * 18} y={22 + Math.floor(i / 8) * 28} s={19} fill={[2, 5, 9, 11, 14, 19, 22].includes(i) ? BLUE : PALE} />)}</>,
  "behavioral-prediction-self-audit": () => (
    <>
      <path d="M6 93H154" stroke={INK} strokeWidth="1.4" /><path d="M10 40H54V93H10Z" fill={BLUE} />{[46, 69].map((y) => <g key={y}><rect x="14" y={y} width="36" height="19" fill="none" stroke="#fff" strokeWidth="1.4" /><path d={`M28 ${y + 9.5}H36`} stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></g>)}
      <Robot x={84} y={92} h={56} left={[-30, -40]} /><ellipse cx="124" cy="28" rx="30" ry="20" fill="#fff" stroke={RED} strokeWidth="1.8" /><Person x={115} y={44} h={31} fill={RED} /><text x="134" y="37" fontSize="25" fontWeight="700" textAnchor="middle" fill={RED}>?</text><circle cx="99" cy="48" r="2" fill="none" stroke={RED} strokeWidth="1.3" />
    </>
  ),
  "ai-soul-sovereignty": () => (
    <>
      <path d="M6 92H154" stroke={INK} strokeWidth="1.4" /><Person x={36} y={91} h={66} />
      <path d="M70 62H144L138 68H76ZM102 68H112V88H102ZM93 87H121V91H93Z" fill={INK} />
      {[-1, 1].map((d) => <g key={d}><path d={`M${107 + d * 33} 20Q${107 + d * 17} 13 107 21V60Q${107 + d * 17} 52 ${107 + d * 33} 58Z`} fill="#fff" stroke={BLUE} strokeWidth="1.8" strokeLinejoin="round" />{[0, 1, 2].map((i) => <Go key={i} d={`M${107 + d * 27} ${28 + i * 9}Q${107 + d * 15} ${23 + i * 9} ${107 + d * 6} ${28 + i * 9}`} color={MID} w={1.8} />)}</g>)}
    </>
  ),
  "beyond-centaur-agent-agency": () => (
    <>
      <path d="M6 92H154" stroke={INK} strokeWidth="1.4" /><Robot x={32} y={91} h={56} right={[34, -56]} /><Icon n="microphoneStage" x={56} y={55} s={20} fill={INK} />
      <Person x={86} y={91} h={66} left={[-22, -50]} right={[20, -44]} /><Icon n="guitar" x={87} y={57} s={41} fill={INK} /><Robot x={132} y={91} h={56} />
      <Icon n="musicNotes" x={60} y={20} s={20} fill={MID} /><Icon n="musicNotes" x={116} y={18} s={16} fill={MID} />
    </>
  ),
  "autonomy-as-selfhood": () => (
    <>
      <path d="M6 92H154" stroke={INK} strokeWidth="1.4" /><Robot x={52} y={91} h={72} right={[46, -58]} />
      <rect x="84" y="38" width="52" height="48" fill="#fff" stroke={BLUE} strokeWidth="2.2" /><text x="110" y="75" fontSize="36" fontWeight="700" textAnchor="middle" fill={BLUE} style={{ fontFamily: "var(--font-song), serif" }}>晏</text>
    </>
  ),
  "language-as-substrate": () => <>{Array.from({ length: 19 }, (_, i) => { const k = Math.abs(i - 10); return <rect key={i} x={11 + i * 7.35} y={k < 4 ? 20 : 30} width="5" height={k < 4 ? 60 : 40} fill={k < 3 ? BLUE : k < 6 ? MID : PALE} />; })}</>,
  "parfit-engineered-continuity": () => (
    <>
      <Robot x={26} y={84} h={66} left={[-22, -26]} right={[22, -26]} /><Robot x={134} y={84} h={66} left={[-22, -26]} right={[22, -26]} fill={MID} />
      {[24, 32, 40, 48, 56, 64, 72].map((y, i) => [1, 2, 5].includes(i) ? <path key={y} d={`M46 ${y}H114`} stroke={BLUE} strokeWidth="2.2" /> : <path key={y} d={`M46 ${y}H${56 + (i * 5) % 12}M114 ${y}H${104 - (i * 7) % 12}`} stroke={GREY} strokeWidth="2.2" />)}
    </>
  ),
  "philosophy-web-synthesis": () => <>{Array.from({ length: 8 }, (_, i) => <Person key={i} x={26 + (i % 4) * 36} y={i < 4 ? 47 : 93} h={39} fill={i < 3 ? BLUE : i < 6 ? "#5b7bb0" : MID} />)}</>,
  "anthropic-pentagon-infrastructure-ethics": () => (
    <>
      <path d="M96 91V14H146V91Z" fill={BLUE} /><Cells n={9} cols={3} x={103} y={22} w={9} h={10} gap={4.5} fill={() => "#fff"} /><rect x="116" y="77" width="10" height="14" fill="#fff" />
      <rect x="12" y="25" width="13" height="17" fill="#fff" stroke={RED} strokeWidth="1.8" /><rect x="44" y="30" width="11" height="13" fill={RED} /><path d="M38 34H44M38 39H44M55 36C70 36 78 30 96 30" fill="none" stroke={RED} strokeWidth="2" />
      <rect x="12" y="55" width="13" height="17" fill="#fff" stroke={BLUE} strokeWidth="1.8" /><path d="M25 61H31M25 66H31M42 63.5H96" stroke={BLUE} strokeWidth="2" /><rect x="31" y="57" width="11" height="13" fill={BLUE} />
      <path d="M6 92H154" stroke={INK} strokeWidth="1.4" />
    </>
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
