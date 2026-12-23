import type { Locale } from "@/i18n/config";

/* Red boxes are done by people, blue boxes by agents or the system. */
type Who = "human" | "agent";
interface Step { who: Who; title: string; lines: string[] }

const LAYERS: Record<Locale, { caption: string; human: string; agent: string; retry: string; base: string; steps: Step[] }> = {
  zh: {
    caption: "多模态生成的五层架构。红框由人负责，蓝框由 Agent 或系统执行。",
    human: "人：在画布上逐步控制",
    agent: "Agent：一键跑完整条流程",
    retry: "不合格，带着原因重来",
    base: "平台本体：对象、关系、动作、约束　|　同一套资产库、权限、计费和审计",
    steps: [
      { who: "agent", title: "提示词 Prompt", lines: ["结构化意图编译生成", "每句可追溯来源"] },
      { who: "agent", title: "上下文 Context", lines: ["替人选好参考素材", "说明理由，可以改"] },
      { who: "agent", title: "校验 Harness", lines: ["能算的机器挡掉", "审美留给人"] },
      { who: "agent", title: "循环 Loop", lines: ["低清、3D 预演先试", "定了再出高清"] },
      { who: "agent", title: "编排 Graph", lines: ["多步骤、多任务编排", "前后结果保持一致"] },
    ],
  },
  en: {
    caption: "Five-layer architecture for multimodal generation. Red boxes are done by people, blue boxes by agents or the system.",
    human: "People: step by step on a canvas",
    agent: "Agent: runs the whole flow",
    retry: "failed: retry with the reason",
    base: "Platform ontology: objects, relations, actions, constraints  |  shared assets, permissions, billing, audit",
    steps: [
      { who: "agent", title: "Prompt", lines: ["compiled from structured", "intent, line by line"] },
      { who: "agent", title: "Context", lines: ["picks the references,", "says why, can be changed"] },
      { who: "agent", title: "Harness", lines: ["machines block what can", "be measured, not taste"] },
      { who: "agent", title: "Loop", lines: ["cheap drafts and 3D", "first, final render last"] },
      { who: "agent", title: "Graph", lines: ["many steps and tasks,", "consistent results"] },
    ],
  },
};

const LOOP: Record<Locale, { caption: string; again: string; steps: Step[] }> = {
  zh: {
    caption: "研发机制和模型的实验流程，走完一轮再进入下一轮。",
    again: "进入下一轮",
    steps: [
      { who: "human", title: "提出假设", lines: ["一次只改一处"] },
      { who: "human", title: "先定判据", lines: ["取数以后不再改"] },
      { who: "agent", title: "对照实验", lines: ["固定测试集，影子运行"] },
      { who: "agent", title: "独立评测", lines: ["两家模型互不可见"] },
      { who: "human", title: "裁定分歧", lines: ["回到原始记录"] },
      { who: "human", title: "上线或删除", lines: ["写明依据，到期复查"] },
    ],
  },
  en: {
    caption: "How R&D rules and models are tested, round after round.",
    again: "next round",
    steps: [
      { who: "human", title: "Hypothesis", lines: ["one change at a time"] },
      { who: "human", title: "Criteria first", lines: ["fixed before the data"] },
      { who: "agent", title: "Experiment", lines: ["fixed set, shadow run"] },
      { who: "agent", title: "Evaluation", lines: ["two blind models"] },
      { who: "human", title: "Adjudication", lines: ["back to raw records"] },
      { who: "human", title: "Ship or drop", lines: ["reasons, review date"] },
    ],
  },
};

const INK = "#1b1b1b";
const style = (who: Who) => (who === "human" ? { fill: "#fbefec", stroke: "#9c2f2a" } : { fill: "#fff", stroke: "#1f3f7a" });

function Arrowhead({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M0 1L10 5L0 9z" fill={INK} />
      </marker>
    </defs>
  );
}

function Box({ x, y, w, h, step }: { x: number; y: number; w: number; h: number; step: Step }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} {...style(step.who)} strokeWidth="1.1" />
      <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={INK}>{step.title}</text>
      {step.lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={y + 36 + i * 15} textAnchor="middle" fontSize="12.4" fill={INK}>{line}</text>
      ))}
    </g>
  );
}

const line = (d: string, id: string, extra: Record<string, string> = {}) => (
  <path key={d} d={d} fill="none" stroke={INK} strokeWidth="1.1" markerEnd={`url(#${id})`} {...extra} />
);

/** Narrow screens get the same steps as a vertical list; the SVG text would be too small there. */
function Stack({ steps, before, after, again }: { steps: Step[]; before?: { who: Who; text: string }[]; after?: string; again: string }) {
  return (
    <div className="stack" aria-hidden="true">
      {before && <div className="stack-pair">{before.map((b) => <span key={b.text} data-who={b.who}>{b.text}</span>)}</div>}
      <ol>
        {steps.map((step) => (
          <li key={step.title} data-who={step.who}>
            <b>{step.title}</b>
            <span>{step.lines.join(/[一-鿿]/.test(step.lines[0]) ? "，" : " ")}</span>
          </li>
        ))}
      </ol>
      <p>{again}</p>
      {after && <div className="stack-base">{after}</div>}
    </div>
  );
}

export function LayersFigure({ locale, label }: { locale: Locale; label: string }) {
  const f = LAYERS[locale];
  const w = 172, gap = 18.5, id = "arrow-layers";
  const x = (i: number) => 1 + i * (w + gap);
  return (
    <figure>
      <svg viewBox="0 0 936 152" role="img" aria-label={`${label} ${f.caption} ${f.steps.map((s) => `${s.title}: ${s.lines.join(" ")}`).join("; ")}`}>
        <Arrowhead id={id} />
        <rect x="1" y="1" width="460" height="24" fill="#fbefec" stroke="#9c2f2a" strokeWidth="1.1" />
        <text x="231" y="18" textAnchor="middle" fontSize="14" fill={INK}>{f.human}</text>
        <rect x="475" y="1" width="460" height="24" fill="#eaf0f8" stroke="#1f3f7a" strokeWidth="1.1" />
        <text x="705" y="18" textAnchor="middle" fontSize="14" fill={INK}>{f.agent}</text>
        {line("M461 13 L475 13", id, { markerStart: `url(#${id})` })}
        {line("M231 25 L231 38", id)}
        {line("M705 25 L705 38", id)}
        {f.steps.map((step, i) => <Box key={step.title} x={x(i)} y={39} w={w} h={58} step={step} />)}
        {f.steps.slice(1).map((_, i) => line(`M${x(i) + w} 68 L${x(i + 1)} 68`, id))}
        {line("M658 97 L658 111 L278 111 L278 99", id, { strokeDasharray: "4 3" })}
        <rect x="380" y="103" width="176" height="16" fill="#fff" />
        <text x="468" y="115.5" textAnchor="middle" fontSize="12.6" fill="#5b616a">{f.retry}</text>
        <rect x="1" y="125" width="934" height="25" fill="#eaeef4" stroke={INK} strokeWidth="1.1" />
        <text x="468" y="142.5" textAnchor="middle" fontSize="14" fill={INK}>{f.base}</text>
      </svg>
      <Stack
        steps={f.steps}
        before={[{ who: "human", text: f.human }, { who: "agent", text: f.agent }]}
        after={f.base}
        again={f.retry}
      />
      <figcaption><b>{label}</b>{f.caption}</figcaption>
    </figure>
  );
}

export function LoopFigure({ locale, label }: { locale: Locale; label: string }) {
  const f = LOOP[locale];
  const w = 147, step = 157.4, id = "arrow-loop";
  return (
    <figure>
      <svg viewBox="0 0 936 60" role="img" aria-label={`${label} ${f.caption} ${f.steps.map((s) => `${s.title}: ${s.lines.join(" ")}`).join("; ")}`}>
        <Arrowhead id={id} />
        {f.steps.map((s, i) => <Box key={s.title} x={1 + i * step} y={1} w={w} h={43} step={s} />)}
        {f.steps.slice(1).map((_, i) => line(`M${1 + i * step + w} 22 L${1 + (i + 1) * step} 22`, id))}
        {line("M861 44 L861 57 L74 57 L74 46", id, { strokeDasharray: "4 3" })}
      </svg>
      <Stack steps={f.steps} again={f.again} />
      <figcaption><b>{label}</b>{f.caption}</figcaption>
    </figure>
  );
}
