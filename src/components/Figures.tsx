import type { Locale } from "@/i18n/config";

/* Red boxes are done by people, blue boxes by agents or the system. */
type Who = "human" | "agent";
interface Step { who: Who; title: string; lines: string[] }

const LAYERS: Record<Locale, { caption: string; human: string; agent: string; retry: string; base: string; steps: Step[] }> = {
  zh: {
    caption: "多模态生成的五层架构。红框为人工环节，蓝框为 Agent 或系统环节。",
    human: "用户：在画布上逐步操作",
    agent: "Agent：自动执行完整流程",
    retry: "未通过，附原因重新生成",
    base: "平台本体：对象、关系、动作、约束　|　同一套资产库、权限、计费和审计",
    steps: [
      { who: "agent", title: "提示词 Prompt", lines: ["由结构化意图编译生成", "逐句可追溯来源"] },
      { who: "agent", title: "上下文 Context", lines: ["自动选取参考素材", "附选取理由，可修改"] },
      { who: "agent", title: "约束与校验 Harness", lines: ["可计算指标自动校验", "其余由人工判断"] },
      { who: "agent", title: "循环 Loop", lines: ["低清和 3D 预演确认", "再生成高清成品"] },
      { who: "agent", title: "编排 Graph", lines: ["多步骤、多任务编排", "保持前后内容一致"] },
    ],
  },
  en: {
    caption: "Five-layer architecture for multimodal generation. Red boxes are done by people, blue boxes by agents or the system.",
    human: "Users: step by step on a canvas",
    agent: "Agent: runs the whole flow",
    retry: "failed: retry with the reason",
    base: "Platform ontology: objects, relations, actions, constraints  |  shared assets, permissions, billing, audit",
    steps: [
      { who: "agent", title: "Prompt", lines: ["compiled from structured", "intent, line by line"] },
      { who: "agent", title: "Context", lines: ["picks the references,", "says why, can be changed"] },
      { who: "agent", title: "Harness", lines: ["programs check what can", "be measured, people the rest"] },
      { who: "agent", title: "Loop", lines: ["cheap drafts and 3D", "first, final render last"] },
      { who: "agent", title: "Graph", lines: ["many steps and tasks,", "consistent results"] },
    ],
  },
};

const LOOP: Record<Locale, { caption: string; again: string; base: string; steps: Step[] }> = {
  zh: {
    caption: "Agent 研发流程和用量控制。红框为人工环节，蓝框为 Agent 环节。",
    again: "未通过，附证据退回",
    base: "减少无效唤醒：脚本过滤、合并通知　|　共享看板：记录进度和结论　|　对照实验：增删规则、更换模型",
    steps: [
      { who: "human", title: "负责人", lines: ["确定方向和预算", "最终验收"] },
      { who: "agent", title: "常驻 Agent", lines: ["按职能划分，共 5 个", "只加载职责内的上下文"] },
      { who: "agent", title: "一次性子 Agent", lines: ["隔离环境，独立任务并行", "交回结论后关闭"] },
      { who: "agent", title: "独立验证", lines: ["自动测试、代码评审", "变异测试、流程走查"] },
      { who: "human", title: "合入上线", lines: ["费用、上线和权限变更", "由人审批"] },
    ],
  },
  en: {
    caption: "How agents do R&D and how their usage is controlled. Red boxes are done by people, blue boxes by agents.",
    again: "failed: returned with evidence",
    base: "Fewer wake-ups: filter and batch notifications  |  Shared board: progress and results  |  Experiments: rules and models",
    steps: [
      { who: "human", title: "Lead", lines: ["direction and budget,", "final acceptance"] },
      { who: "agent", title: "Standing agents", lines: ["5, split by function, each", "loads only its own context"] },
      { who: "agent", title: "One-off sub-agents", lines: ["isolated, parallel if", "independent, then closed"] },
      { who: "agent", title: "Verification", lines: ["tests, code review,", "mutation, walkthrough"] },
      { who: "human", title: "Merge and release", lines: ["people approve cost,", "release and access"] },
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
  const w = 172, gap = 18.5, id = "arrow-loop";
  const x = (i: number) => 1 + i * (w + gap);
  return (
    <figure>
      <svg viewBox="0 0 936 114" role="img" aria-label={`${label} ${f.caption} ${f.steps.map((s) => `${s.title}: ${s.lines.join(" ")}`).join("; ")}`}>
        <Arrowhead id={id} />
        {f.steps.map((step, i) => <Box key={step.title} x={x(i)} y={1} w={w} h={58} step={step} />)}
        {f.steps.slice(1).map((_, i) => line(`M${x(i) + w} 30 L${x(i + 1)} 30`, id))}
        {line("M658 59 L658 73 L468 73 L468 61", id, { strokeDasharray: "4 3" })}
        <text x="670" y="77.5" fontSize="12.6" fill="#5b616a">{f.again}</text>
        <rect x="1" y="87" width="934" height="25" fill="#eaeef4" stroke={INK} strokeWidth="1.1" />
        <text x="468" y="104.5" textAnchor="middle" fontSize="13.6" fill={INK}>{f.base}</text>
      </svg>
      <Stack steps={f.steps} after={f.base} again={f.again} />
      <figcaption><b>{label}</b>{f.caption}</figcaption>
    </figure>
  );
}
