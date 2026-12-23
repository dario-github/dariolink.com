import type { ReactNode } from "react";
import { Rows } from "./Agents";
import { Under } from "./parts";
import { C, Go, Horse, Icon, Lock, Person, Robot } from "./pict";

/* Lead drawings for the articles about what an agent is, what it remembers and what it feels. */

const Ground = ({ y = 316, from = 8, to = 992 }: { y?: number; from?: number; to?: number }) => <path d={`M${from} ${y}H${to}`} stroke={C.ink} strokeWidth="3" />;
/** A thought: an ellipse with small circles leading back to the head. */
const Thought = ({ x, y, w, h, color = C.blue, dots, children }: { x: number; y: number; w: number; h: number; color?: string; dots: [number, number, number][]; children: ReactNode }) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#fff" stroke={color} strokeWidth="4" />
    {dots.map(([a, b, r]) => <circle key={`${a}-${b}`} cx={a} cy={b} r={r} fill="#fff" stroke={color} strokeWidth="3.5" />)}
    {children}
  </g>
);
const Word = ({ x, y, s = 44, fill = C.blue, children }: { x: number; y: number; s?: number; fill?: string; children: ReactNode }) => <text x={x} y={y} fontSize={s} fontWeight="700" textAnchor="middle" fill={fill}>{children}</text>;
const Dial = ({ x, y, r, turn, color = C.blue }: { x: number; y: number; r: number; turn: number; color?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" stroke={color} strokeWidth="6" />
    {[-120, -60, 0, 60, 120].map((a) => <path key={a} d={`M0 ${-r + 9}V${-r + 18}`} transform={`translate(${x} ${y}) rotate(${a})`} stroke={color} strokeWidth="4" />)}
    <path d={`M0 0V${-r * 0.56}`} transform={`translate(${x} ${y}) rotate(${turn})`} stroke={color} strokeWidth="7" strokeLinecap="round" /><circle cx={x} cy={y} r="7" fill={color} />
  </g>
);

/* The same few lines on the screen; it says contemplative, I guess impatient. */
export function BlindGuess() {
  return (
    <>
      <svg viewBox="0 0 1000 360" role="img" aria-label="机器人心里想的是沉思，对面的人看着屏幕上同样的几行字，猜它不耐烦">
        <Ground y={344} />
        <Robot x={112} y={343} h={186} right={[42, -44]} />
        <Thought x={150} y={66} w={236} h={104} dots={[[122, 132, 8]]}><Word x={150} y={82}>沉思</Word></Thought>
        <rect x="372" y="150" width="256" height="166" fill={C.wash} stroke={C.ink} strokeWidth="5" /><path d="M500 316V344M452 344H548" stroke={C.ink} strokeWidth="7" />
        {[92, 138, 56].map((w, i) => <path key={i} d={`M400 ${188 + i * 42}h${w}`} stroke={C.mid} strokeWidth="15" />)}
        <Person x={880} y={343} h={200} left={[-40, -52]} />
        <Thought x={840} y={66} w={280} h={104} color={C.red} dots={[[868, 129, 7]]}><Word x={840} y={82} fill={C.red}>不耐烦</Word></Thought>
      </svg>
      <Under items={[{ at: 11.2, t: "它的状态" }, { at: 50, t: "我看到的几行字" }, { at: 88, t: "我的猜测", bad: true }]} />
    </>
  );
}

/* Left: it turns its own dial. Right: another program turns the dial and it only feels the result. */
export function Hormone() {
  return (
    <>
      <svg viewBox="0 0 1000 344" role="img" aria-label="左边的机器人伸手拧自己的仪表，打了叉；右边一个单独的程序在算仪表，机器人只感觉到有点累">
        <Ground y={328} to={372} /><Ground y={328} from={436} />
        <Robot x={110} y={327} h={212} right={[56, -64]} /><Dial x={266} y={164} r={58} turn={52} color={C.red} />
        <Go d="M248 246L304 302M304 246L248 302" color={C.red} w={9} />
        <path d="M404 20V336" stroke={C.grey} strokeWidth="2.5" strokeDasharray="8 8" />
        <path d="M456 120H658V328H456Z" fill={C.blue} /><Dial x={557} y={204} r={56} turn={-46} /><path d="M484 292H630M484 308H590" stroke={C.mid} strokeWidth="6" />
        <Go d="M664 210H752M736 194L754 210L736 226" w={4.5} />
        <Robot x={866} y={327} h={196} left={[-24, -24]} right={[24, -24]} />
        <Thought x={846} y={58} w={250} h={96} dots={[[864, 114, 5]]}><Word x={846} y={73} s={42}>有点累</Word></Thought>
      </svg>
      <Under items={[{ at: 18.5, t: "自己拧自己的", bad: true }, { at: 55.7, t: "另一个程序来算" }, { at: 86.6, t: "它只感觉得到" }]} />
    </>
  );
}

/* Twenty-four rounds in one day; about seven changed the picture. */
const TURNS = [2, 5, 9, 11, 14, 19, 22];
export function Rounds() {
  return (
    <>
      <svg viewBox="0 0 1000 222" role="img" aria-label="二十四个放大镜排成两排，其中七个是深蓝色">
        {Array.from({ length: 24 }, (_, i) => <Icon key={i} n="magnifyingGlass" x={46 + (i % 12) * 82.5} y={58 + Math.floor(i / 12) * 106} s={82} fill={TURNS.includes(i) ? C.blue : C.pale} />)}
      </svg>
      <ul className="key"><li><i style={{ background: C.blue }} />真正改变判断的，大约六七轮</li><li><i style={{ background: C.pale }} />其余多半在重复</li></ul>
    </>
  );
}

/* The drawers hold facts. The guess is only in its head. */
export function Audit() {
  return (
    <>
      <svg viewBox="0 0 1000 360" role="img" aria-label="机器人拿放大镜看文件柜，柜子里整整齐齐；它脑子里却有一个打着问号的人影">
        <Ground y={344} />
        <path d="M70 112H330V344H70Z" fill={C.blue} />{[0, 1].map((i) => <g key={i}><rect x="88" y={196 + i * 72} width="224" height="60" fill="none" stroke="#fff" strokeWidth="4" /><path d={`M176 ${226 + i * 72}H224`} stroke="#fff" strokeWidth="7" strokeLinecap="round" /></g>)}
        <path d="M88 184V132H312V184Z" fill={C.wash} />{[0, 1, 2, 3].map((i) => <Icon key={i} n="fileText" x={122 + i * 52} y={106} s={82} fill={i % 2 ? C.mid : "#5b7bb0"} />)}<path d="M88 132H312V184H88Z" fill={C.blue} stroke="#fff" strokeWidth="4" /><path d="M176 158H224" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <Robot x={520} y={343} h={210} left={[-56, -62]} look={-3} /><Icon n="magnifyingGlass" x={388} y={196} s={78} fill={C.ink} />
        <Thought x={806} y={112} w={320} h={190} color={C.red} dots={[[632, 158, 12], [596, 172, 7]]}><Person x={758} y={186} h={142} fill={C.red} /><Word x={866} y={148} s={104} fill={C.red}>?</Word></Thought>
      </svg>
      <Under items={[{ at: 20, t: "记下来的，都是事实" }, { at: 80, t: "没记下来的，是猜测", bad: true }]} />
    </>
  );
}

/* A locked safe says nothing about trust; an open page does. */
export function OpenPage() {
  return (
    <>
      <svg viewBox="0 0 1000 340" role="img" aria-label="左边的文件锁在保险箱里；右边的文件摊开放在台子上，人站在旁边，手没有碰">
        <Ground y={324} to={430} /><Ground y={324} from={500} />
        <Person x={92} y={323} h={216} fill={C.mid} />
        <rect x="190" y="116" width="216" height="206" fill={C.grey} stroke="#8a919c" strokeWidth="5" /><rect x="212" y="138" width="172" height="162" fill="#fff" stroke="#8a919c" strokeWidth="4" /><Lock x={298} y={216} s={104} fill="#8a919c" />
        <path d="M464 30V330" stroke={C.grey} strokeWidth="2.5" strokeDasharray="8 8" />
        <Person x={572} y={323} h={228} />
        <path d="M700 226H924L904 246H720ZM794 246H830V312H794ZM762 312H862V324H762Z" fill={C.ink} />
        <path d="M706 88Q762 68 812 92V222Q762 200 706 218Z" fill="#fff" stroke={C.blue} strokeWidth="5" strokeLinejoin="round" /><path d="M918 88Q862 68 812 92V222Q862 200 918 218Z" fill="#fff" stroke={C.blue} strokeWidth="5" strokeLinejoin="round" />
        {[0, 1, 2, 3].map((i) => <Go key={i} d={`M726 ${112 + i * 24}Q764 ${100 + i * 24} 792 ${113 + i * 24}M832 ${113 + i * 24}Q862 ${100 + i * 24} 898 ${112 + i * 24}`} color={C.mid} w={5} />)}
      </svg>
      <Under items={[{ at: 25, t: "锁上，改不了" }, { at: 74, t: "能改，说好了不改" }]} />
    </>
  );
}

/* Rider and horse, or a band. */
export function Band() {
  return (
    <>
      <svg viewBox="0 0 1000 344" role="img" aria-label="左边一个人骑在马上；右边一个人弹吉他，两个机器人一个唱、一个弹琴，头上有音符">
        <Ground y={328} to={400} /><Ground y={328} from={468} />
        <Horse x={214} y={327} h={252} />
        <path d="M216 172L186 216L192 250" fill="none" stroke={C.blue} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" /><path d="M200 180V116Q200 102 214 102H226Q240 102 240 116V180Z" fill={C.blue} /><circle cx="219" cy="76" r="19" fill={C.blue} /><path d="M206 114L178 144L146 138" fill="none" stroke={C.blue} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M434 24V334" stroke={C.grey} strokeWidth="2.5" strokeDasharray="8 8" />
        <Robot x={560} y={327} h={190} right={[34, -56]} /><Icon n="microphoneStage" x={640} y={206} s={66} fill={C.ink} />
        <Person x={744} y={327} h={222} left={[-22, -50]} right={[20, -44]} /><Icon n="guitar" x={748} y={214} s={136} fill={C.ink} />
        <Robot x={926} y={327} h={190} left={[-34, -44]} right={[8, -40]} /><g transform="translate(850 268)"><rect x="-54" y="-24" width="108" height="26" fill="#fff" stroke={C.ink} strokeWidth="4" />{[-32, -11, 11, 32].map((v) => <path key={v} d={`M${v} -24V-8`} stroke={C.ink} strokeWidth="8" />)}<path d="M-40 4L-26 58M40 4L26 58" stroke={C.ink} strokeWidth="5" /></g>
        <Icon n="musicNotes" x={650} y={66} s={66} fill={C.mid} /><Icon n="musicNotes" x={846} y={52} s={52} fill={C.mid} />
      </svg>
      <Under items={[{ at: 21, t: "一个掌方向，一个出力" }, { at: 73.5, t: "先定调子，再各自发挥" }]} />
    </>
  );
}

/* What it did not choose, and what it did. */
export function NameTag() {
  return (
    <>
      <svg viewBox="0 0 1000 330" role="img" aria-label="灰色的芯片和灰色的规则文件，不是它选的；旁边的机器人举着一块写着晏字的名牌，是它自己选的">
        <Icon n="cpu" x={140} y={206} s={190} fill={C.grey} /><Icon n="fileText" x={410} y={206} s={190} fill={C.grey} />
        <Robot x={736} y={312} h={224} right={[48, -60]} />
        <path d="M812 176H962V304H812Z" fill="#fff" stroke={C.blue} strokeWidth="6" /><Word x={887} y={274} s={98}>晏</Word>
        <Ground y={314} from={620} />
      </svg>
      <Under items={[{ at: 14, t: <>模型<br />不是它选的</> }, { at: 41, t: <>规矩<br />我写的</> }, { at: 81, t: <><strong>名字</strong><br />它自己起的</> }]} />
    </>
  );
}

/* A question goes in in Chinese, passes through layers closer to English, and comes out in Chinese. */
const shade = (i: number) => { const t = Math.max(0, 1 - Math.abs(i - 17) / 13); const mix = (a: number, b: number) => Math.round(a + (b - a) * t); return `rgb(${mix(218, 31)} ${mix(227, 63)} ${mix(240, 122)})`; };
export function Tongues() {
  return (
    <>
      <svg viewBox="0 0 1000 268" role="img" aria-label="左边是花字，中间三十二根竖条，越靠中间颜色越深，上面写着 flower，右边又是花字">
        <Word x={62} y={194} s={84} fill={C.ink}>花</Word><Word x={938} y={194} s={84}>花</Word>
        {Array.from({ length: 32 }, (_, i) => <rect key={i} x={138 + i * 22.8} y={i > 12 && i < 24 ? 78 : 100} width="15" height={i > 12 && i < 24 ? 172 : 128} fill={shade(i)} />)}
        <Word x={545} y={56} s={52}>flower</Word>
      </svg>
      <Under items={[{ at: 6.2, t: "进来" }, { at: 54.5, t: "中间几层，离英文更近" }, { at: 93.8, t: "出去" }]} />
    </>
  );
}

/* Threads from the agent before compaction to the agent after it. */
const Strands = ({ keep, label }: { keep: number[]; label: string }) => (
  <svg viewBox="0 0 760 184" role="img" aria-label={label}>
    <Robot x={62} y={172} h={150} right={[24, -26]} /><Robot x={698} y={172} h={150} left={[-24, -26]} fill={keep.length > 4 ? C.blue : C.mid} />
    {Array.from({ length: 8 }, (_, i) => { const y = 34 + i * 17; return keep.includes(i) ? <path key={i} d={`M112 ${y}H648`} stroke={C.blue} strokeWidth="5" /> : <path key={i} d={`M112 ${y}H${190 + ((i * 53) % 90)}M648 ${y}H${590 - ((i * 37) % 80)}`} stroke={C.grey} strokeWidth="5" />; })}
  </svg>
);
export function Threads() {
  return <Rows items={[{ t: "笔记写得好", art: <Strands keep={[0, 1, 2, 4, 5, 6, 7]} label="压缩前后的两个机器人之间，八根线连着七根" /> }, { t: "笔记写得差", bad: true, art: <Strands keep={[3]} label="压缩前后的两个机器人之间，八根线只连着一根" /> }]} />;
}

/* Eight people, each with the short form of what they would say. */
const EIGHT = [["洛克", "记得，才是同一个"], ["帕菲特", "看还剩多少"], ["沃尔夫", "看用什么语言记"], ["温尼科特", "独处时才知道"], ["庄子", "界线是谁划的"], ["巴赫金", "在对话里产生"], ["梅洛庞蒂", "靠身体认识世界"], ["瓦雷拉", "和环境一来一回"]] as const;
export function Eight() {
  return (
    <>
      <svg viewBox="0 0 1000 176" role="img" aria-label="一个机器人，头上的一串对话框越往左越淡">
        <Ground y={162} from={180} to={820} />
        <Robot x={684} y={161} h={142} left={[-36, -46]} look={-3} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={222 + i * 66} y={58 + (i % 2) * 22} width="50" height="38" fill={i > 3 ? C.blue : i > 1 ? C.mid : "#fff"} stroke={i > 1 ? "none" : C.grey} strokeWidth="3" strokeDasharray="6 6" />)}
      </svg>
      <ol className="eight">{EIGHT.map(([who, says], i) => <li key={who}><svg viewBox="-30 -104 60 106" aria-hidden="true"><Person x={0} y={0} h={100} fill={i < 3 ? C.blue : i < 6 ? "#5b7bb0" : C.mid} /></svg><b>{who}</b><span>{says}</span></li>)}</ol>
    </>
  );
}

/* One supply line or two. */
const House = ({ x, on }: { x: number; on: boolean }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0 312V62H170V312Z" fill={on ? C.blue : C.grey} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={22 + (i % 3) * 46} y={86 + Math.floor(i / 3) * 46} width="34" height="30" fill={on ? "#fff" : "#a9b0ba"} />)}
    <rect x="68" y="272" width="34" height="40" fill={on ? "#fff" : "#a9b0ba"} />
  </g>
);
const Cord = ({ x, y, to, cut, color = C.blue }: { x: number; y: number; to: number; cut?: boolean; color?: string }) => (
  <g>
    <rect x={x} y={y - 26} width="42" height="52" fill="#fff" stroke={cut ? C.red : color} strokeWidth="5" /><path d={`M${x + 42} ${y - 10}h${cut ? 0 : 16}M${x + 42} ${y + 10}h${cut ? 0 : 16}`} stroke={color} strokeWidth="6" />
    <g transform={`translate(${cut ? 44 : 0} ${cut ? 20 : 0})`}><rect x={x + 58} y={y - 19} width="34" height="38" fill={cut ? C.red : color} />{cut && <path d={`M${x + 42} ${y - 10}h16M${x + 42} ${y + 10}h16`} stroke={C.red} strokeWidth="6" />}</g>
    <path d={cut ? `M${x + 136} ${y + 20}C${x + 160} ${y + 20} ${to - 24} ${y} ${to} ${y}` : `M${x + 92} ${y}H${to}`} fill="none" stroke={cut ? C.red : color} strokeWidth="6" />
  </g>
);
export function TwoCords() {
  return (
    <>
      <svg viewBox="0 0 1000 330" role="img" aria-label="左边的楼只有一根电源线，拔掉以后全黑；右边的楼有两根，拔掉一根还亮着">
        <Ground y={313} to={448} /><Ground y={313} from={520} />
        <Cord x={20} y={190} to={262} cut /><House x={262} on={false} />
        <path d="M484 30V320" stroke={C.grey} strokeWidth="2.5" strokeDasharray="8 8" />
        <Cord x={534} y={122} to={790} cut /><Cord x={534} y={240} to={790} /><House x={790} on />
      </svg>
      <Under items={[{ at: 23, t: "只接一家，断了就停", bad: true }, { at: 75.6, t: "接两家，断一根还亮着" }]} />
    </>
  );
}
