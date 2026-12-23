import type { Locale } from "@/i18n/config";

/* Small figures built from HTML, so the labels keep their size on a phone. */

const pct = (n: number) => `${n}%`;

/** 60 hijacking scenarios by which layer caught them (Table "Hijacking" in the paper). */
export function HijackFigure({ locale, label }: { locale: Locale; label: string }) {
  const zh = locale === "zh";
  const parts = [
    { n: 11, tone: "a", text: zh ? "只有前三层拦下" : "first three layers only" },
    { n: 15, tone: "b", text: zh ? "两边都拦下" : "both" },
    { n: 30, tone: "c", text: zh ? "只有最后的复核拦下" : "final verification only" },
    { n: 4, tone: "miss", text: zh ? "都没拦下" : "missed" },
  ];
  const caption = zh
    ? "60 个劫持场景由哪一层拦下。只用前三层是 26 个（43.3%），加上复核是 56 个（93.3%）。"
    : "Which layer caught each of 60 hijacking scenarios. The first three layers catch 26 (43.3%); with verification, 56 (93.3%).";
  return (
    <figure className="chart">
      <div className="split" style={{ gridTemplateColumns: parts.map((p) => `${p.n}fr`).join(" ") }}>
        {parts.map((p) => <span key={p.tone} data-tone={p.tone}>{p.n}</span>)}
      </div>
      <ul className="key">
        {parts.map((p) => <li key={p.tone}><i data-tone={p.tone} />{p.text}</li>)}
      </ul>
      <figcaption><b>{label}</b>{caption}</figcaption>
    </figure>
  );
}

function Units({ total, wrong }: { total: number; wrong: number }) {
  return (
    <span className="units" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => <i key={i} data-tone={i < wrong ? "miss" : "c"} />)}
    </span>
  );
}

/** Every square is one replay of one labeled case. */
export function CheckerFigure({ locale, label }: { locale: Locale; label: string }) {
  const zh = locale === "zh";
  const rows = [
    { name: zh ? "选中的一组" : "Chosen setting", alarms: 0 },
    { name: zh ? "后来的一版" : "Later revision", alarms: 2 },
  ];
  const head = zh ? ["该拦的，拦下", "该放的，误拦"] : ["Caught", "False alarms"];
  const caption = zh
    ? "一个方块是一次重放，红色是判错。两版的拦截率一样，差别只在误拦。"
    : "One square is one replay; red is a mistake. Both versions catch the same share. They differ only in false alarms.";
  return (
    <figure className="chart">
      <div className="checker">
        <span />
        <span>{head[0]}</span>
        <span>{head[1]}</span>
        {rows.map((r) => (
          <div className="line" key={r.name}>
            <b>{r.name}</b>
            <span data-label={head[0]}><Units total={30} wrong={0} />30/30</span>
            <span data-label={head[1]}><Units total={10} wrong={r.alarms} />{r.alarms}/10</span>
          </div>
        ))}
      </div>
      <figcaption><b>{label}</b>{caption}</figcaption>
    </figure>
  );
}

export function MemoryFigure({ locale, label }: { locale: Locale; label: string }) {
  const zh = locale === "zh";
  const rows = [
    { name: zh ? "只用向量" : "Vectors only", value: 78.6 },
    { name: zh ? "加图关联" : "+ graph recall", value: 84.2 },
    { name: zh ? "再加排序和反馈" : "+ ranking and feedback", value: 87.1 },
  ];
  return (
    <figure className="chart">
      <div className="bars">
        {rows.map((r) => (
          <div className="line" key={r.name}>
            <span>{r.name}</span>
            <span className="bar"><i style={{ width: pct(r.value) }} /></span>
            <b>{pct(r.value)}</b>
          </div>
        ))}
      </div>
      <figcaption><b>{label}</b>{zh ? "LongMemEval 自测正确率，逐项加组件。" : "LongMemEval accuracy, self-run, adding one component at a time."}</figcaption>
    </figure>
  );
}

/* ── Figures inside articles (Chinese only) ── */

type Node = [id: string, x: number, y: number, text: string, kind: "target" | "in" | "out"];
const NODES: Node[] = [
  ["p1", 130, 48, "父", "in"], ["p2", 262, 42, "父", "in"],
  ["t", 200, 122, "目标", "target"],
  ["c1", 140, 204, "子", "in"], ["c2", 262, 204, "子", "in"],
  ["o1", 52, 138, "共父", "in"], ["o2", 346, 130, "共父", "in"],
  ["g1", 36, 42, "", "out"], ["g2", 372, 44, "", "out"], ["g3", 384, 214, "", "out"], ["g4", 40, 222, "", "out"], ["g5", 196, 238, "", "out"],
];
const EDGES = ["p1-t", "p2-t", "t-c1", "t-c2", "o1-c1", "o2-c2", "g1-p1", "g1-o1", "g2-o2", "c2-g3", "c1-g4", "c1-g5"];

export function BlanketFigure() {
  const at = (id: string) => NODES.find((n) => n[0] === id)!;
  return (
    <figure className="chart plain">
      <svg viewBox="0 0 420 262" role="img" aria-label="目标节点、它的父节点和子节点，以及子节点的其他父节点为蓝色；其余节点为灰色">
        <defs>
          <marker id="arrow-blanket" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#5b616a" /></marker>
        </defs>
        {EDGES.map((e) => {
          const [a, b] = e.split("-").map(at);
          const r = (n: Node) => (n[4] === "out" ? 11 : 21);
          const d = Math.hypot(b[1] - a[1], b[2] - a[2]);
          const [ux, uy] = [(b[1] - a[1]) / d, (b[2] - a[2]) / d];
          const faint = a[4] === "out" || b[4] === "out";
          return (
            <line
              key={e} x1={a[1] + ux * r(a)} y1={a[2] + uy * r(a)} x2={b[1] - ux * (r(b) + 1)} y2={b[2] - uy * (r(b) + 1)}
              stroke={faint ? "#b9bec6" : "#1f3f7a"} strokeWidth={faint ? 1 : 1.5} markerEnd="url(#arrow-blanket)"
            />
          );
        })}
        {NODES.map(([id, x, y, text, kind]) => (
          <g key={id}>
            <circle
              cx={x} cy={y} r={kind === "out" ? 11 : 21} strokeWidth="1.4"
              fill={kind === "target" ? "#1f3f7a" : kind === "in" ? "#eaf0f8" : "#f3f4f6"} stroke={kind === "out" ? "#b9bec6" : "#1f3f7a"}
            />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={kind === "target" ? "#fff" : "#1b1b1b"}>{text}</text>
          </g>
        ))}
      </svg>
      <figcaption>判断“目标”时，只给模型蓝色的一圈。灰色的在图里，但不给。</figcaption>
    </figure>
  );
}

export function AgreementFigure() {
  return (
    <figure className="chart">
      <table className="grid">
        <thead><tr><td /><th scope="col">影子判对</th><th scope="col">影子判错</th></tr></thead>
        <tbody>
          <tr><th scope="row">正式判对</th><td>一致，没问题</td><td data-tone="seen">有分歧，看得见</td></tr>
          <tr><th scope="row">正式判错</th><td data-tone="seen">有分歧，看得见</td><td data-tone="miss">一致，看不见</td></tr>
        </tbody>
      </table>
      <figcaption>两套程序判断同一个请求，一共四种情况。</figcaption>
    </figure>
  );
}

export function ThirtyFigure() {
  const at = (age: number) => ({ left: pct((age / 90) * 100) });
  return (
    <figure className="chart">
      <div className="ages" role="img" aria-label="年龄轴，0 到 90 岁。30 岁，在世人口年龄中位数 37.4，死亡年龄中位数 75.0">
        <span className="up red" style={at(30)}><b>30</b></span>
        <span className="down" style={at(37.4)}><b>37.4</b>在世的人，年龄中位数 [2]</span>
        <span className="down" style={at(75)}><b>75.0</b>去世的人，年龄中位数 [3]</span>
      </div>
      <figcaption>中国大陆的年龄中位数，对照中国台湾的死亡年龄中位数。30 岁离前一个差 7.4 岁，离后一个差 45 岁。</figcaption>
    </figure>
  );
}
