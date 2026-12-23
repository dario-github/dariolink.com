/* Drawn figures used by single cards. Geometry is computed here so that counts in a figure match the text. */

const INK = "#1b1b1b";
const BLUE = "#1f3f7a";
const MID = "#8fa8cd";
const PALE = "#cfdaeb";
const RED = "#9c2f2a";
const GREY = "#c9ced6";

/** A repeatable pseudo-random number in [0, 1). */
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const r1 = (n: number) => Math.round(n * 10) / 10;

/* ── Knowledge graph: 125 entities, 143 relations ── */

const GRAPH = (() => {
  const nodes = Array.from({ length: 125 }, (_, i) => {
    const r = 10.6 * Math.sqrt(i + 0.6) + (rand(i) - 0.5) * 7;
    const a = i * 2.39996 + (rand(i + 500) - 0.5) * 0.5;
    return { x: r1(200 + r * 1.42 * Math.cos(a)), y: r1(124 + r * 0.93 * Math.sin(a)) };
  });
  const near = (i: number, among: number[]) =>
    [...among].sort((a, b) => Math.hypot(nodes[a].x - nodes[i].x, nodes[a].y - nodes[i].y) - Math.hypot(nodes[b].x - nodes[i].x, nodes[b].y - nodes[i].y));
  const edges: [number, number][] = [];
  const has = (a: number, b: number) => edges.some((e) => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));
  for (let i = 1; i < 125; i++) edges.push([near(i, Array.from({ length: i }, (_, k) => k))[0], i]);
  for (let i = 3; edges.length < 143; i += 6) {
    const j = near(i, Array.from({ length: 125 }, (_, k) => k).filter((k) => k !== i && !has(i, k)))[0];
    edges.push([i, j]);
  }
  const around = (t: number) => edges.filter((e) => e.includes(t));
  const target = Array.from({ length: 40 }, (_, k) => k).sort((a, b) => Math.abs(around(a).length - 6) - Math.abs(around(b).length - 6))[0];
  return { nodes, edges, target, lit: around(target) };
})();

export function KnowledgeGraph({ only }: { only?: boolean }) {
  const { nodes, edges, target, lit } = GRAPH;
  const near = new Set(lit.flat());
  return (
    <svg viewBox="0 0 400 248" role="img" aria-label={only ? "同一张图，只有目标和它相邻的几个点是蓝色，其余变灰" : "125 个点和 143 条线的知识图谱，全部是蓝色"}>
      {edges.map(([a, b]) => {
        const on = !only || lit.some((e) => e[0] === a && e[1] === b);
        return <line key={`${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={on ? BLUE : "#dfe3e8"} strokeWidth={only && on ? 2 : 1} />;
      })}
      {nodes.map((n, i) => {
        const on = !only || near.has(i);
        const goal = i === target;
        return <circle key={i} cx={n.x} cy={n.y} r={goal ? 6.5 : only && on ? 4.6 : 3} fill={goal ? RED : on ? BLUE : "#dfe3e8"} />;
      })}
    </svg>
  );
}
export const GRAPH_LIT = GRAPH.lit.length;

/* ── Room seen from above, four camera positions ── */

export function FloorPlan() {
  const cams: [x: number, y: number, angle: number][] = [[74, 60, 38], [326, 60, 142], [326, 196, 218], [74, 196, -38]];
  return (
    <svg viewBox="0 0 400 256" role="img" aria-label="房间俯视图，中间是桌子，四个角各有一台摄影机，视野都朝向桌子">
      {cams.map(([x, y, a]) => {
        const p = (d: number) => `${r1(x + 150 * Math.cos(((a + d) * Math.PI) / 180))} ${r1(y + 150 * Math.sin(((a + d) * Math.PI) / 180))}`;
        return <path key={`${x}${y}`} d={`M${x} ${y}L${p(-17)}L${p(17)}Z`} fill={PALE} fillOpacity=".5" stroke={MID} strokeWidth=".8" />;
      })}
      <rect x="40" y="26" width="320" height="204" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M170 26H232" stroke="#fff" strokeWidth="4" /><path d="M170 24H232M170 28H232" stroke={INK} strokeWidth="1" />
      <rect x="160" y="104" width="80" height="48" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <text x="200" y="133" textAnchor="middle" fontSize="15" fill={INK}>桌子</text>
      {[[188, 84], [188, 156]].map(([x, y]) => <rect key={y} x={x} y={y} width="24" height="16" fill="#fff" stroke={INK} strokeWidth="1.2" />)}
      {cams.map(([x, y, a], i) => (
        <g key={i}>
          <g transform={`rotate(${a} ${x} ${y})`}>
            <rect x={x - 17} y={y - 9} width="22" height="18" fill={BLUE} /><path d={`M${x + 5} ${y - 4}L${x + 13} ${y - 8}V${y + 8}L${x + 5} ${y + 4}Z`} fill={BLUE} />
          </g>
          <text x={x < 200 ? x - 24 : x + 24} y={y < 120 ? y - 12 : y + 24} textAnchor="middle" fontSize="15" fontWeight="700" fill={BLUE}>{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── One room in three stages: 3D blockout, low-resolution draft, final ── */

export function Stage({ kind }: { kind: "block" | "draft" | "final" }) {
  const label = { block: "3D 白模，只有线框", draft: "低清草稿，像素很粗", final: "高清画面" }[kind];
  if (kind === "draft") {
    const [cols, rows] = [15, 9];
    const tone = (c: number, r: number) => {
      if (r >= 6) return c >= 5 && c <= 10 && r === 6 ? BLUE : "#b7c5dc";
      if (c >= 10 && c <= 12 && r >= 1 && r <= 3) return "#fff";
      if (c >= 5 && c <= 10 && r === 5) return "#5c79ab";
      return c < 4 ? "#a9bad6" : PALE;
    };
    return (
      <svg viewBox="0 0 150 90" shapeRendering="crispEdges" role="img" aria-label={label}>
        {Array.from({ length: cols * rows }, (_, i) => <rect key={i} x={(i % cols) * 10} y={Math.floor(i / cols) * 10} width="10.3" height="10.3" fill={tone(i % cols, Math.floor(i / cols))} />)}
      </svg>
    );
  }
  const f = kind === "final";
  const s = { stroke: f ? "none" : INK, strokeWidth: 1.1 };
  return (
    <svg viewBox="0 0 150 90" role="img" aria-label={label}>
      <rect width="150" height="90" fill="#fff" />
      <path d="M0 0L38 14V60L0 90Z" fill={f ? "#a3b6d5" : "none"} {...s} />
      <path d="M38 14H150V60H38Z" fill={f ? PALE : "none"} {...s} />
      <path d="M38 60H150V90H0Z" fill={f ? "#b7c5dc" : "none"} {...s} />
      <rect x="100" y="20" width="32" height="22" fill="#fff" {...s} />
      {f && <><path d="M100 60L132 60L112 90H66Z" fill="#dbe5f3" /><path d="M116 20V42M100 31H132" stroke={MID} strokeWidth="1.2" /></>}
      <path d="M50 56L104 56L112 64H42Z" fill={f ? "#46679f" : "none"} {...s} />
      <path d="M42 64H112V68H42Z" fill={f ? BLUE : "none"} {...s} />
      {[46, 106].map((x) => <rect key={x} x={x - 1.5} y="68" width="3" height="14" fill={f ? "#16305f" : "none"} {...s} />)}
      {f && <><rect x="70" y="47" width="7" height="11" fill={RED} /><path d="M73.5 47C71 40 66 39 64 36M73.5 47C75 39 79 38 82 34" fill="none" stroke="#3f6b52" strokeWidth="1.6" /></>}
      {!f && <path d="M70 47H77V58H70Z" fill="none" {...s} />}
    </svg>
  );
}

/* ── Memory weight over time ── */

export function DecayChart() {
  const uses = [62, 128, 206];
  const curve = (boosts: number[]) => {
    let w = 0.62;
    const pts: string[] = [];
    for (let x = 0; x <= 300; x += 3) {
      if (boosts.some((b) => Math.abs(b - x) < 1.5)) w = Math.min(1, w + 0.36);
      pts.push(`${40 + x} ${r1(176 - w * 140)}`);
      w *= 0.984;
    }
    return `M${pts.join("L")}`;
  };
  return (
    <svg viewBox="0 0 400 214" role="img" aria-label="两条曲线：用过而且有帮助的记忆，权重一次次抬高；没人碰的记忆，权重一直往下掉">
      <path d="M40 22V176H350" fill="none" stroke={INK} strokeWidth="1.3" />
      <text x="34" y="18" fontSize="14.5" fill={INK}>权重</text><text x="350" y="196" fontSize="14.5" textAnchor="end" fill={INK}>时间</text>
      <path d={curve([])} fill="none" stroke={RED} strokeWidth="2.2" strokeDasharray="5 4" />
      <path d={curve(uses.map((u) => Math.round(u / 3) * 3))} fill="none" stroke={BLUE} strokeWidth="2.4" />
      {uses.map((u) => <path key={u} d={`M${40 + u} 176V170`} stroke={BLUE} strokeWidth="2" />)}
      <text x={40 + uses[0]} y="196" fontSize="14.5" textAnchor="middle" fill={BLUE}>用过，有帮助</text>
      <text x="306" y="64" fontSize="15" fontWeight="700" fill={BLUE}>用得上的</text>
      <text x="300" y="142" fontSize="15" fontWeight="700" fill={RED}>没人碰的</text>
    </svg>
  );
}

/* ── Who still remembers the old file ── */

export function StaleSequence() {
  const lanes: [number, string][] = [[70, "主 Agent"], [206, "子 Agent"], [334, "代码"]];
  const file = (x: number, y: number, v: string, tone: string) => (
    <g key={`${x}${y}`}><rect x={x - 26} y={y - 13} width="52" height="26" fill={tone === RED ? "#fbefec" : "#fff"} stroke={tone} strokeWidth="1.3" /><text x={x} y={y + 5} fontSize="14" textAnchor="middle" fill={tone}>{v}</text></g>
  );
  const arrow = (x1: number, x2: number, y: number, text: string, tone = INK) => {
    const d = x2 > x1 ? -1 : 1;
    return (
      <g key={y}>
        <path d={`M${x1} ${y}H${x2}M${x2 + 7 * d} ${y - 4.5}L${x2} ${y}L${x2 + 7 * d} ${y + 4.5}`} fill="none" stroke={tone} strokeWidth="1.4" />
        <text x={(x1 + x2) / 2} y={y - 7} fontSize="14" textAnchor="middle" fill={tone}>{text}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 400 262" role="img" aria-label="主 Agent 派活，子 Agent 把代码从旧版改成新版，主 Agent 记得的还是旧版，又改一遍，发生冲突">
      {lanes.map(([x, t]) => <g key={t}><path d={`M${x} 34V256`} stroke={GREY} strokeWidth="1.2" strokeDasharray="3 4" /><text x={x} y="22" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>{t}</text></g>)}
      {file(70, 56, "旧版", BLUE)}{file(334, 56, "旧版", BLUE)}
      {arrow(74, 202, 98, "派活")}
      {arrow(210, 330, 124, "改好")}
      {file(334, 146, "新版", BLUE)}
      {file(70, 178, "旧版", RED)}
      <text x="104" y="183" fontSize="14" fill={RED}>没人告诉它变了</text>
      {arrow(74, 330, 226, "照旧版又改一遍", RED)}
      <text x="334" y="250" fontSize="14.5" fontWeight="700" textAnchor="middle" fill={RED}>冲突</text>
    </svg>
  );
}

/* ── Two agents that never stop ── */

export function PingPong() {
  const n = 9;
  return (
    <svg viewBox="0 0 400 208" role="img" aria-label="两个 Agent 之间来回转发消息，九天没有停">
      {[[22, "Agent 甲"], [310, "Agent 乙"]].map(([x, t]) => <g key={t}><rect x={x} y="14" width="68" height="180" fill="#eaf0f8" stroke={BLUE} strokeWidth="1.3" /><text x={Number(x) + 34} y="100" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>Agent</text><text x={Number(x) + 34} y="121" fontSize="15" fontWeight="700" textAnchor="middle" fill={INK}>{String(t).slice(-1)}</text></g>)}
      {Array.from({ length: n }, (_, i) => {
        const y = 24 + i * 20;
        const right = i % 2 === 0;
        const [a, b] = right ? [96, 304] : [304, 96];
        const d = right ? -1 : 1;
        return (
          <g key={i} stroke={i === n - 1 ? RED : BLUE} fill="none" strokeWidth="1.5">
            <path d={`M${a} ${y}H${b}`} strokeDasharray={i === n - 1 ? "5 4" : undefined} /><path d={`M${b + 7 * d} ${y - 4.5}L${b} ${y}L${b + 7 * d} ${y + 4.5}`} />
            <rect x="172" y={y - 9} width="56" height="18" fill="#fff" stroke="none" />
            <text x="200" y={y + 5} fontSize="14" textAnchor="middle" fill={i === n - 1 ? RED : INK} stroke="none">第 {i + 1} 天</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Fast loop, slow loop ── */

export function LoopSpeed() {
  const row = (y: number, n: number, colour: string) => {
    const w = 640 / n;
    return Array.from({ length: n }, (_, i) => (
      <path key={`${y}-${i}`} d={`M${r1(i * w + 1)} ${y}a${r1(w / 2 - 1)} ${Math.min(26, r1(w / 2))} 0 0 1 ${r1(w - 2)} 0`} fill="none" stroke={colour} strokeWidth="2" />
    ));
  };
  return (
    <svg viewBox="0 0 642 88" role="img" aria-label="同样长的时间里，反馈快的语言转了二十四圈，慢的转了五圈">
      {row(34, 24, BLUE)}<path d="M0 34H640" stroke={INK} strokeWidth="1" />
      {row(82, 5, RED)}<path d="M0 82H640" stroke={INK} strokeWidth="1" />
    </svg>
  );
}

/** Ranking before and after one item is added on top. */
export function RankShift() {
  const old = ["反馈速度", "类型检查", "表达力"];
  const now = ["人能不能审", ...old];
  return (
    <svg viewBox="0 0 400 206" role="img" aria-label="原来的排序是反馈速度、类型检查、表达力，现在最前面加了一项：人能不能审">
      <text x="78" y="18" fontSize="14.5" textAnchor="middle" fill="#5b616a">原来</text><text x="318" y="18" fontSize="14.5" textAnchor="middle" fill="#5b616a">现在</text>
      {old.map((t, i) => <g key={t}><rect x="14" y={30 + i * 44} width="128" height="32" fill="#fff" stroke={BLUE} strokeWidth="1.2" /><text x="78" y={51 + i * 44} fontSize="15" textAnchor="middle" fill={INK}>{i + 1}　{t}</text><path d={`M142 ${46 + i * 44}C196 ${46 + i * 44} 196 ${90 + i * 44} 250 ${90 + i * 44}`} fill="none" stroke={MID} strokeWidth="1.6" /></g>)}
      {now.map((t, i) => <g key={t}><rect x="250" y={30 + i * 44} width="136" height="32" fill={i ? "#fff" : BLUE} stroke={BLUE} strokeWidth="1.2" /><text x="318" y={51 + i * 44} fontSize="15" fontWeight={i ? 400 : 700} textAnchor="middle" fill={i ? INK : "#fff"}>{i + 1}　{t}</text></g>)}
    </svg>
  );
}

/* ── A story told again: odd shapes drop out or turn into ordinary ones ── */

export function RetoldStory() {
  const odd = (cx: number, cy: number, k: number) => {
    const n = 5 + (k % 3);
    return Array.from({ length: n * 2 }, (_, i) => {
      const r = i % 2 ? 9 + rand(k * 31 + i) * 5 : 16 + rand(k * 17 + i) * 5;
      const a = (i / (n * 2)) * Math.PI * 2 + k;
      return `${r1(cx + r * Math.cos(a))},${r1(cy + r * Math.sin(a))}`;
    }).join(" ");
  };
  const xs = [52, 112, 172, 232, 292, 352];
  const row = [["odd", "odd", "round", "odd", "round", "odd"], ["odd", "gone", "round", "odd", "round", "round"], ["round", "gone", "round", "gone", "round", "round"]];
  const names = ["原来的故事", "第一次复述", "过一阵再复述"];
  return (
    <svg viewBox="0 0 400 236" role="img" aria-label="示意：故事里奇怪的形状，一次次复述以后，有的消失，有的变成普通的圆">
      {row.map((r, j) => {
        const y = 48 + j * 78;
        return (
          <g key={j}>
            <text x="14" y={y - 28} fontSize="14.5" fill="#5b616a">{names[j]}</text>
            {r.map((kind, i) =>
              kind === "odd" ? <polygon key={i} points={odd(xs[i], y, i + 1)} fill={MID} stroke={BLUE} strokeWidth="1.2" />
              : kind === "gone" ? <circle key={i} cx={xs[i]} cy={y} r="14" fill="none" stroke={RED} strokeWidth="1.3" strokeDasharray="3 4" />
              : <circle key={i} cx={xs[i]} cy={y} r="14" fill={row[0][i] === "odd" ? "#fbefec" : PALE} stroke={row[0][i] === "odd" ? RED : BLUE} strokeWidth="1.3" />)}
          </g>
        );
      })}
    </svg>
  );
}

/** Array shapes, one square per element. */
export function ArrayShapes() {
  const cell = (x: number, y: number, k: string, dashed?: boolean) => <rect key={k} x={x} y={y} width="24" height="24" fill={dashed ? "#fbefec" : PALE} stroke={dashed ? RED : BLUE} strokeWidth="1.3" strokeDasharray={dashed ? "4 3" : undefined} />;
  return (
    <svg viewBox="0 0 400 172" role="img" aria-label="numpy 的一维向量没有行列之分；MATLAB 里是一行或者一列的二维矩阵">
      {[0, 1, 2, 3].map((i) => cell(20 + i * 26, 60, `a${i}`, true))}
      {[0, 1, 2, 3].map((i) => cell(172 + i * 26, 60, `b${i}`))}
      {[0, 1, 2, 3].map((i) => cell(334, 20 + i * 26, `c${i}`))}
      {[[72, "(4,)", RED], [224, "(1, 4)", BLUE], [346, "(4, 1)", BLUE]].map(([x, t, c]) => <text key={t} x={x} y="150" fontSize="16" fontWeight="700" textAnchor="middle" fill={String(c)}>{t}</text>)}
      <text x="72" y="169" fontSize="14" textAnchor="middle" fill={INK}>numpy 默认</text><text x="286" y="169" fontSize="14" textAnchor="middle" fill={INK}>MATLAB 里总是二维</text>
    </svg>
  );
}

/* ── Three rings: the closer to the centre, the harder to change ── */

export function Rings() {
  const rings: [r: number, fill: string, name: string, rule: string, y: number][] = [
    [104, "#eaf0f8", "创作词汇", "随时能加", 54], [72, PALE, "业务对象", "可以增加", 118], [38, BLUE, "钱和权限", "固定不变", 182],
  ];
  return (
    <svg viewBox="0 0 400 236" role="img" aria-label="三个同心圆，最里面是钱和权限，固定不变；中间是业务对象，可以增加；最外面是创作词汇，随时能加">
      {rings.map(([r, fill]) => <circle key={r} cx="122" cy="118" r={r} fill={fill} stroke={BLUE} strokeWidth="1.3" />)}
      {rings.map(([r, , name, rule, y], i) => {
        const x = [122 + 74, 122 + 62, 122 + 22][i];
        const py = [118 - 52, 118, 118 + 18][i];
        return (
          <g key={name}>
            <path d={`M${x} ${py}L262 ${y}`} stroke={INK} strokeWidth="1" /><circle cx={x} cy={py} r="3" fill={r === 38 ? "#fff" : INK} stroke={INK} />
            <text x="270" y={y - 2} fontSize="16" fontWeight="700" fill={INK}>{name}</text><text x="270" y={y + 18} fontSize="15" fill={r === 38 ? RED : "#5b616a"}>{rule}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── A shot keeps pointing at the version it was made with ── */

export function Versions() {
  const box = (x: number, y: number, w: number, t: string, on?: boolean) => <g key={t}><rect x={x} y={y} width={w} height="36" fill={on ? BLUE : "#fff"} stroke={BLUE} strokeWidth="1.3" /><text x={x + w / 2} y={y + 23} fontSize="15" fontWeight="700" textAnchor="middle" fill={on ? "#fff" : INK}>{t}</text></g>;
  return (
    <svg viewBox="0 0 400 204" role="img" aria-label="镜头一用的是角色第一版，镜头二用的是角色第二版；角色改了以后，镜头一仍然指向第一版">
      {box(16, 26, 118, "镜头一")}{box(16, 140, 118, "镜头二")}{box(262, 26, 122, "角色，第一版")}{box(262, 140, 122, "角色，第二版", true)}
      {[44, 158].map((y) => <path key={y} d={`M136 ${y}H258M251 ${y - 4.5}L258 ${y}L251 ${y + 4.5}`} fill="none" stroke={BLUE} strokeWidth="1.5" />)}
      <path d="M323 64V136M318.5 129L323 136L327.5 129" fill="none" stroke={INK} strokeWidth="1.3" /><text x="314" y="105" fontSize="14.5" textAnchor="end" fill={INK}>换了外观</text>
      {["用的是", "用的是"].map((t, i) => <text key={i} x="197" y={i ? 150 : 36} fontSize="14" textAnchor="middle" fill="#5b616a">{t}</text>)}
    </svg>
  );
}

/* ── Recall by similarity against recall through links ── */

export function Recall({ graph, plain }: { graph?: boolean; plain?: boolean }) {
  if (!graph) {
    const w = [230, 214, 196, 150, 138, 120, 96, 82];
    return (
      <svg viewBox="0 0 400 220" role="img" aria-label="八条记忆按相似度排成一列，只取前三条">
        {w.map((n, i) => <rect key={i} x="24" y={16 + i * 24} width={n} height="15" fill={i < 3 ? BLUE : "#dfe3e8"} />)}
        <path d="M14 85H300" stroke={RED} strokeWidth="1.4" strokeDasharray="5 4" /><text x="306" y="90" fontSize="15" fill={RED}>只取前三条</text>
      </svg>
    );
  }
  const near: [number, number][] = [[118, 60], [262, 44], [298, 118], [252, 186], [120, 170]];
  const far: [number, number, number][] = [[44, 34, 0], [36, 100, 0], [186, 22, 1], [348, 60, 2], [366, 150, 2], [326, 200, 3], [170, 206, 4], [48, 190, 4]];
  return (
    <svg viewBox="0 0 400 220" role="img" aria-label="命中一条记忆以后，和它相连的五条也被带出来，更远的不动">
      {far.map(([x, y, k]) => <path key={`${x}`} d={`M${near[k][0]} ${near[k][1]}L${x} ${y}`} stroke="#dfe3e8" strokeWidth="1.4" />)}
      {near.map(([x, y]) => <path key={`${x}${y}`} d={`M196 114L${x} ${y}`} stroke={BLUE} strokeWidth="2" />)}
      {far.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill="#dfe3e8" />)}
      {near.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill={MID} stroke={BLUE} strokeWidth="1.3" />)}
      <circle cx="196" cy="114" r="20" fill={BLUE} />{!plain && <text x="196" y="119" fontSize="14.5" fontWeight="700" textAnchor="middle" fill="#fff">命中</text>}
    </svg>
  );
}

/* ── Which way does the arrow point? Simulated data: x causes y, both noises are uniform ── */

const SAMPLE = (() => {
  const pts = Array.from({ length: 260 }, (_, i) => { const x = rand(i + 1) * 2 - 1; const e = rand(i + 900) * 2 - 1; return [x, x + e]; });
  const mean = (v: number[]) => v.reduce((s, n) => s + n, 0) / v.length;
  const fit = (a: number[], b: number[]) => { const [ma, mb] = [mean(a), mean(b)]; const k = a.reduce((s, n, i) => s + (n - ma) * (b[i] - mb), 0) / a.reduce((s, n) => s + (n - ma) ** 2, 0); return b.map((n, i) => n - mb - k * (a[i] - ma)); };
  const [xs, ys] = [pts.map((p) => p[0]), pts.map((p) => p[1])];
  return { right: xs.map((x, i) => [x, fit(xs, ys)[i]]), wrong: ys.map((y, i) => [y / 2, fit(ys, xs)[i]]) };
})();
export function Residuals({ wrong }: { wrong?: boolean }) {
  const pts = wrong ? SAMPLE.wrong : SAMPLE.right;
  return (
    <svg viewBox="0 0 220 176" role="img" aria-label={wrong ? "反着猜，剩下的误差排成菱形，和自变量有关系" : "猜对方向，剩下的误差铺成方块，和自变量没关系"}>
      <path d="M20 8V158H212" fill="none" stroke={INK} strokeWidth="1.2" />
      {pts.map(([x, y], i) => <circle key={i} cx={r1(116 + x * 86)} cy={r1(83 - y * 66)} r="2" fill={wrong ? RED : BLUE} />)}
    </svg>
  );
}

/* ── One target inside a larger causal graph ── */

const DAG = (() => {
  const nodes = Array.from({ length: 45 }, (_, i) => ({ x: r1(24 + (i % 9) * 44 + (rand(i + 40) - 0.5) * 18), y: r1(24 + Math.floor(i / 9) * 48 + (rand(i + 80) - 0.5) * 24) }));
  const edges: [number, number][] = [];
  for (let i = 0; i < 45; i++) {
    const c = i % 9;
    if (c === 8) continue;
    const row = Math.floor(i / 9);
    const rows = [row, row + (rand(i + 7) > 0.5 ? 1 : -1)].filter((r, k) => r >= 0 && r < 5 && (k === 0 || rand(i + 3) > 0.35));
    for (const r of rows) edges.push([i, r * 9 + c + 1]);
  }
  const target = 21;
  const kids = edges.filter((e) => e[0] === target).map((e) => e[1]);
  const lit = edges.filter((e) => e[1] === target || e[0] === target || kids.includes(e[1]));
  return { nodes, edges, target, lit };
})();
export function LocalGraph({ only }: { only?: boolean }) {
  const { nodes, edges, target, lit } = DAG;
  const near = new Set(lit.flat());
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={only ? "只有目标和它周围几个变量是蓝色" : "四十五个变量的因果图，全部是蓝色"}>
      {edges.map(([a, b]) => {
        const on = !only || lit.some((e) => e[0] === a && e[1] === b);
        const [p, q] = [nodes[a], nodes[b]];
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        const [ux, uy] = [(q.x - p.x) / d, (q.y - p.y) / d];
        const [ex, ey] = [q.x - ux * 7, q.y - uy * 7];
        return <path key={`${a}-${b}`} d={`M${r1(p.x + ux * 6)} ${r1(p.y + uy * 6)}L${r1(ex)} ${r1(ey)}M${r1(ex - ux * 6 - uy * 3.5)} ${r1(ey - uy * 6 + ux * 3.5)}L${r1(ex)} ${r1(ey)}L${r1(ex - ux * 6 + uy * 3.5)} ${r1(ey - uy * 6 - ux * 3.5)}`} fill="none" stroke={on ? BLUE : "#dfe3e8"} strokeWidth={only && on ? 1.8 : 1.1} />;
      })}
      {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={i === target ? 7.5 : 5} fill={i === target ? RED : !only || near.has(i) ? BLUE : "#dfe3e8"} />)}
    </svg>
  );
}
