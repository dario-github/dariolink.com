import type { ReactNode } from "react";
import { Pair, Under } from "./parts";
import { C, Coin, Go, Icon, Person, Robot, r1 } from "./pict";

/* Lead drawings for the articles about platform design and building agents. */

const Ground = ({ y = 316, from = 8, to = 992 }: { y?: number; from?: number; to?: number }) => <path d={`M${from} ${y}H${to}`} stroke={C.ink} strokeWidth="3" />;
const Cross = ({ x, y, s, w = 7 }: { x: number; y: number; s: number; w?: number }) => <Go d={`M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}`} color={C.red} w={w} />;

/** A row of a comparison: a short label, then the drawing. */
export function Rows({ items }: { items: { t: ReactNode; bad?: boolean; art: ReactNode }[] }) {
  return <div className="contrast">{items.map((x, i) => <div key={i}><p data-bad={x.bad || undefined}>{x.t}</p>{x.art}</div>)}</div>;
}

/* Ask first: guessing costs three tries, asking costs one. */
const Shot = ({ x, place, wrong }: { x: number; place: "city" | "hills"; wrong?: boolean }) => (
  <g transform={`translate(${x} 14)`}>
    <rect width="168" height="112" fill={wrong ? "#fff" : C.wash} stroke={wrong ? C.grey : C.blue} strokeWidth="3.5" />
    {place === "city"
      ? <path d="M18 110V58H46V110ZM56 110V34H88V110ZM98 110V70H122V110ZM130 110V48H152V110Z" fill={wrong ? C.grey : C.blue} />
      : <path d="M2 110L52 44L82 84L112 54L166 110Z" fill={C.blue} />}
    {[24, 58, 92, 126, 150].map((v, i) => <Go key={v} d={`M${v} ${12 + (i % 2) * 8}l-6 16`} color={wrong ? C.grey : C.mid} w={3} />)}
    {wrong && <Cross x={84} y={58} s={26} />}
    <Coin x={84} y={146} s={40} fill={wrong ? C.red : C.blue} />
  </g>
);
export function AskOne() {
  return (
    <Rows items={[
      { t: "不问，猜着做", bad: true, art: (
        <svg viewBox="0 0 760 186" role="img" aria-label="机器人直接开始做，第一次和第二次都做成了城市，打了叉，第三次才做成山里，一共花了三枚硬币">
          <Robot x={66} y={172} h={142} />{[["city", true], ["city", true], ["hills", false]].map(([p, bad], i) => <Shot key={i} x={170 + i * 200} place={p as "city"} wrong={bad as boolean} />)}
        </svg>
      ) },
      { t: "先问一句", art: (
        <svg viewBox="0 0 760 186" role="img" aria-label="机器人先问在哪里，然后一次做成山里，只花一枚硬币">
          <Robot x={66} y={172} h={142} right={[34, -52]} />
          <path d="M150 20H330V104H196L160 128L166 104H150Z" fill="#fff" stroke={C.blue} strokeWidth="3.5" strokeLinejoin="round" />
          <text x="240" y="76" fontSize="38" fontWeight="700" textAnchor="middle" fill={C.blue}>在哪里？</text>
          <Go d="M346 72H372M362 61L374 72L362 83" w={3.5} />
          <Shot x={390} place="hills" />
        </svg>
      ) },
    ]} />
  );
}

/* People and the agent use the same door and the same library. */
export function SameDoor() {
  return (
    <>
      <svg viewBox="0 0 1000 332" role="img" aria-label="人和机器人排着队，走同一扇开着的门，门里是同一面放素材的架子">
        <Ground />
        <Person x={96} y={315} h={214} right={[36, -52]} /><Robot x={246} y={315} h={178} right={[40, -44]} />
        <path d="M400 316V60H532V316" fill={C.wash} stroke={C.ink} strokeWidth="6" /><path d="M400 60L338 88V304L400 316Z" fill={C.blue} /><circle cx="352" cy="200" r="6" fill="#fff" />
        <Go d="M572 196H622M608 180L624 196L608 212" w={4} />
        {[0, 1, 2].map((r) => <path key={r} d={`M660 ${128 + r * 94}H972`} stroke={C.ink} strokeWidth="3" />)}
        <path d="M660 36V316M972 36V316" stroke={C.ink} strokeWidth="5" />
        {(["image", "filmStrip", "user", "fileText", "image", "filmStrip", "user", "image", "filmStrip", "fileText", "image", "user"] as const).map((n, i) => <Icon key={i} n={n} x={704 + (i % 4) * 75} y={96 + Math.floor(i / 4) * 94} s={60} fill={i % 3 === 1 ? C.mid : C.blue} />)}
      </svg>
      <Under items={[{ at: 17, t: "人和 Agent" }, { at: 46.6, t: "同一扇门" }, { at: 81.6, t: "同一个资产库" }]} />
    </>
  );
}

/* It says the bridge is finished; the middle is missing. */
export function Bridge() {
  return (
    <>
      <svg viewBox="0 0 1000 340" role="img" aria-label="桥的中间缺一截，机器人在左边举着打了勾的旗子，说做完了，右边的人站在缺口前面">
        <path d="M0 268H330V312H0ZM670 268H1000V312H670Z" fill={C.blue} />
        <path d="M60 312V340M250 312V340M750 312V340M940 312V340" stroke={C.blue} strokeWidth="16" />
        <path d="M334 270H666V310H334Z" fill="none" stroke={C.red} strokeWidth="4" strokeDasharray="13 9" />
        <Robot x={196} y={267} h={176} right={[34, -66]}><path d="M34 -50V-138H92V-98H34" fill="#fff" stroke={C.ink} strokeWidth="3.4" strokeLinejoin="round" /><path d="M50 -119L60 -109L77 -128" fill="none" stroke={C.blue} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></Robot>
        <Person x={772} y={267} h={190} left={[-38, -47]} />
      </svg>
      <Under items={[{ at: 20, t: "它说，做完了" }, { at: 50, t: "中间少一段", bad: true }, { at: 77.4, t: "过去看一眼" }]} />
    </>
  );
}

/* The rules file: the last tenth is cut off when it loads. */
export function CutPage() {
  const line = (x: number, i: number) => <path key={`${x}-${i}`} d={`M${x} ${66 + i * 21}H${x + 116 + ((x * 7 + i * 31) % 34) - 17}`} stroke={C.mid} strokeWidth="6" />;
  return (
    <>
      <svg viewBox="0 0 1000 262" role="img" aria-label="一长条写满字的规则文件，最右边约一成被剪掉，掉在旁边">
        <path d="M10 28H844L828 62L844 96L828 130L844 164L828 198L844 232H10Z" fill="#fff" stroke={C.blue} strokeWidth="4" strokeLinejoin="round" />
        {[40, 202, 364, 526, 688].flatMap((x) => Array.from({ length: 7 }, (_, i) => line(x, i)))}
        <g transform="rotate(8 930 150)">
          <path d="M886 36H978V240H886L870 206L886 172L870 138L886 104L870 70Z" fill={C.blush} stroke={C.red} strokeWidth="4" strokeLinejoin="round" />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M900 ${74 + i * 21}H${952 + ((i * 17) % 14)}`} stroke={C.red} strokeWidth="6" />)}
        </g>
      </svg>
      <Under items={[{ at: 42, t: "加载进去的" }, { at: 91, t: "被截掉一成", bad: true }]} />
    </>
  );
}

/* Three measured things drive one dial. The agent only feels the result. */
export function Gauge() {
  const [cx, cy, r] = [560, 236, 128];
  const on = (a: number, d = r) => `${r1(cx - d * Math.cos((a * Math.PI) / 180))} ${r1(cy - d * Math.sin((a * Math.PI) / 180))}`;
  return (
    <>
      <svg viewBox="0 0 1000 330" role="img" aria-label="左边三样量得到的数，上下文、时间和失败次数，连到中间一个仪表盘，右边的机器人感觉有点累">
        {(["fileText", "clock", "warning"] as const).map((n, i) => <g key={n}><Icon n={n} x={96} y={62 + i * 100} s={76} fill={i === 2 ? C.red : C.blue} /><Go d={`M150 ${62 + i * 100}C260 ${62 + i * 100} 300 ${190} 404 ${190}`} color={C.mid} w={4} /></g>)}
        <path d={`M${on(0)}A${r} ${r} 0 0 1 ${on(180)}`} fill="none" stroke={C.pale} strokeWidth="30" />
        <path d={`M${on(0)}A${r} ${r} 0 0 1 ${on(58)}`} fill="none" stroke={C.red} strokeWidth="30" />
        <path d={`M${cx} ${cy}L${on(52, 104)}`} stroke={C.ink} strokeWidth="8" strokeLinecap="round" /><circle cx={cx} cy={cy} r="14" fill={C.ink} />
        <Go d="M716 190H764M750 174L766 190L750 206" w={4} />
        <Robot x={880} y={316} h={196} left={[-24, -24]} right={[24, -24]} />
        <path d="M790 316H980" stroke={C.ink} strokeWidth="3" />
      </svg>
      <Under items={[{ at: 9.6, t: "都量得到" }, { at: 56, t: "合成一个数" }, { at: 88, t: "它只觉得有点累" }]} />
    </>
  );
}

/* It deleted its own mailbox. The mail is still on the server. */
export function Mailbox() {
  return (
    <>
      <svg viewBox="0 0 1000 340" role="img" aria-label="外人催着机器人，机器人把信扔进垃圾桶，右边的服务器里那封信还在">
        <Ground y={324} />
        <Person x={92} y={323} h={222} fill={C.mid} right={[38, -58]} />
        <Robot x={312} y={323} h={206} right={[52, -58]} look={3} /><Icon n="envelopeSimple" x={440} y={184} s={62} fill={C.mid} />
        <Go d="M474 196C496 206 504 214 508 230" color={C.grey} w={4} /><Icon n="trash" x={522} y={268} s={118} fill={C.ink} />
        <path d="M700 34H964V324H700Z" fill={C.wash} stroke={C.blue} strokeWidth="5" />
        {[0, 1, 2].map((i) => <g key={i}><path d={`M722 ${56 + i * 88}H942V${124 + i * 88}H722Z`} fill={i === 1 ? "#fff" : C.blue} stroke={C.blue} strokeWidth="4" />{i !== 1 && [0, 1, 2].map((k) => <circle key={k} cx={748 + k * 24} cy={90 + i * 88} r="6" fill="#fff" />)}</g>)}
        <Icon n="envelopeSimple" x={832} y={178} s={72} fill={C.red} />
      </svg>
      <Under items={[{ at: 9.2, t: "外人一直催" }, { at: 41, t: "它拆了主人的邮箱" }, { at: 83.2, t: "信还在服务器上", bad: true }]} />
    </>
  );
}

/* Sixteen write; the person looks after the tests. */
export function Crew() {
  return (
    <>
      <svg viewBox="0 0 1000 318" role="img" aria-label="十六个机器人排成两排写代码，一个人拿着放大镜检查">
        <Ground y={302} />
        {Array.from({ length: 16 }, (_, i) => <g key={i}><Robot x={50 + (i % 8) * 80} y={i < 8 ? 142 : 301} h={122} fill={C.mid} /></g>)}
        <path d="M8 143H652" stroke={C.grey} strokeWidth="3" />
        <Person x={858} y={301} h={256} left={[-42, -52]} /><Icon n="magnifyingGlass" x={742} y={160} s={84} fill={C.red} />
      </svg>
      <Under items={[{ at: 33, t: "16 个 Claude 写编译器" }, { at: 82, t: "人把功夫花在测试上" }]} />
    </>
  );
}

/* What was said and what was done, side by side. */
export function TwoWays() {
  return (
    <Pair>
      <>
        <div className="sum" role="img" aria-label="列竖式：36 加 59，个位进一，等于 95">
          <span /><i>1</i><span /><span /><b>3</b><b>6</b><span>+</span><b>5</b><b>9</b><hr /><span /><b>9</b><b>5</b>
        </div>
        <p className="under"><b>它说的</b>个位相加，进一，再加十位。</p>
      </>
      <>
        <svg viewBox="0 0 440 236" role="img" aria-label="36 加 59 分成两条线，一条估出九十几，一条算出尾数 5，最后合成 95">
          <g fontWeight="700" textAnchor="middle" style={{ fontVariantNumeric: "lining-nums" }}>
            <text x="62" y="114" fontSize="33" fill={C.ink}>36</text><text x="62" y="154" fontSize="33" fill={C.ink}>+ 59</text>
            <Go d="M104 108C140 104 138 58 172 56M104 140C140 144 138 184 172 186M290 56C326 58 324 100 352 108M290 186C326 184 324 146 352 138" color={C.mid} w={3.5} />
            <text x="232" y="66" fontSize="30" fill={C.blue}>九十几</text><text x="232" y="197" fontSize="30" fill={C.blue}>尾数 5</text>
            <text x="394" y="138" fontSize="42" fill={C.blue}>95</text>
          </g>
        </svg>
        <p className="under"><b>它做的</b>两条线同时算，最后合起来。</p>
      </>
    </Pair>
  );
}

/* Plans, résumés and blog posts stand between two people; later they may not. */
export function Middlemen() {
  const people = <><Person x={56} y={170} h={148} /><Person x={704} y={170} h={148} /></>;
  return (
    <Rows items={[
      { t: "现在", art: <svg viewBox="0 0 760 184" role="img" aria-label="两个人中间隔着计划、简历、博客这些文件">{people}<Go d="M112 100H166M154 88L168 100L154 112M594 100H648M636 88L650 100L636 112" color={C.mid} w={4} />{Array.from({ length: 6 }, (_, i) => <Icon key={i} n={(["fileText", "newspaper", "receipt"] as const)[i % 3]} x={220 + i * 64} y={100} s={60} fill={C.mid} />)}</svg> },
      { t: "以后", art: <svg viewBox="0 0 760 184" role="img" aria-label="两个人直接相连">{people}<Go d="M112 100H646M628 82L650 100L628 118" color={C.blue} w={7} /></svg> },
    ]} />
  );
}
