import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { CV } from "@/data/cv";
import { C, Coin, Go, Icon, Lock, Person, Robot } from "./pict";

/* Figure 1 of the homepage: the same six stages in three projects, one drawing for each. */

const tools = ["fileText", "image", "plug", "filmStrip", "receipt", "slidersHorizontal"] as const;
const Sliders = ({ x, w }: { x: number; w: number }) => <>{[0.7, 0.3, 0.55].map((t, i) => <g key={i}><Go d={`M${x} ${26 + i * 17}H${x + w}`} color={C.mid} w={3} /><circle cx={x + w * t} cy={26 + i * 17} r="5.5" fill={C.blue} /></g>)}</>;
const Cross = ({ x, y, s }: { x: number; y: number; s: number }) => <Go d={`M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}`} color={C.red} w={2.6} />;

const DRAW: Record<string, ReactNode> = {
  two: <><Sliders x={4} w={40} /><Go d="M52 43H62M58 38L63 43L58 48" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={71 + (i % 3) * 16} y={20 + Math.floor(i / 3) * 16} width="13" height="13" fill={C.blue} />)}</>,
  seven: <>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={6 + (i % 3) * 16} y={18 + Math.floor(i / 3) * 17 + (i === 6 ? 0 : 0)} width="13" height="13" fill={C.mid} />)}<Go d="M60 42H72M68 37L73 42L68 47" /><rect x="80" y="24" width="35" height="35" fill={C.blue} /></>,
  model: <><Go d="M24 26L60 20L96 34L64 62L24 26M60 20L64 62" color={C.mid} w={2.4} /><circle cx="24" cy="26" r="9" fill={C.blue} /><rect x="51" y="11" width="18" height="18" fill={C.blue} /><path d="M96 23L107 42H85Z" fill={C.blue} /><Lock x={64} y={63} s={26} fill={C.red} /></>,
  layers: <>{[4, 3, 2, 1, 0].map((i) => <path key={i} d={`M60 ${10 + i * 12}L104 ${22 + i * 12}L60 ${34 + i * 12}L16 ${22 + i * 12}Z`} fill={[C.blue, "#4c69a0", C.mid, "#b2c4de", C.pale][i]} stroke="#fff" strokeWidth="2" />)}</>,
  tree: <><Go d="M60 27V33M30 50V43H90V50M60 33V43" color={C.mid} w={2.2} /><Person x={60} y={29} h={27} fill={C.ink} /><Person x={60} y={82} h={36} /><Person x={26} y={82} h={29} fill={C.mid} /><Person x={94} y={82} h={29} fill={C.mid} /></>,
  fewer: <>{Array.from({ length: 10 }, (_, i) => { const [x, y, cut] = [6 + (i % 5) * 22, 16 + Math.floor(i / 5) * 27, i > 6]; return <g key={i}><rect x={x} y={y} width="19" height="22" fill={cut ? "#fff" : C.blue} stroke={cut ? C.red : C.blue} strokeWidth="1.4" strokeDasharray={cut ? "3 2.4" : undefined} />{!cut && <path d={`M${x + 7} ${y + 6}L${x + 14} ${y + 11}L${x + 7} ${y + 16}Z`} fill="#fff" />}{cut && <Cross x={x + 9.5} y={y + 11} s={4} />}</g>; })}</>,
  scattered: <>{tools.map((n, i) => { const p = [[14, 24], [52, 14], [96, 24], [28, 60], [66, 50], [104, 66]][i]; return <g key={n} transform={`rotate(${[-18, 14, 26, 12, -24, -10][i]} ${p[0]} ${p[1]})`}><Icon n={n} x={p[0]} y={p[1]} s={26} fill="#8a919c" /></g>; })}</>,
  gathered: <><rect x="17" y="10" width="86" height="62" fill={C.wash} stroke={C.blue} strokeWidth="2.4" />{tools.map((n, i) => <Icon key={n} n={n} x={36 + (i % 3) * 24} y={29 + Math.floor(i / 3) * 24} s={21} />)}</>,
  tune: <><Person x={26} y={76} h={64} right={[34, -56]} /><Sliders x={58} w={50} /></>,
  hub: <><Go d="M22 16H34L58 42M22 33H36L58 42M22 51H36L58 42M22 68H34L58 42M64 42H78" color={C.mid} w={2.2} />{(["fileText", "image", "filmStrip", "receipt"] as const).map((n, i) => <Icon key={n} n={n} x={13} y={16 + i * 17.4} s={18} />)}<rect x="55" y="12" width="9" height="60" fill={C.blue} /><Robot x={95} y={70} h={50} /></>,
  team: <>{Array.from({ length: 10 }, (_, i) => <Person key={i} x={42 + (i % 5) * 17} y={38 + Math.floor(i / 5) * 40} h={33} fill={C.mid} />)}<Person x={16} y={78} h={58} /></>,
  build: <><Person x={26} y={77} h={64} right={[33, -52]} /><Robot x={68} y={77} h={52} left={[-31, -44]} /><Robot x={104} y={77} h={42} fill={C.mid} /></>,
  watch: <><Person x={88} y={77} h={60} fill={C.mid} left={[-31, -47]} /><Go d="M46 52H74M50 52V77M70 52V77" color={C.ink} w={2.6} /><rect x="51" y="37" width="17" height="12" fill={C.ink} /><Person x={18} y={77} h={64} right={[25, -58]} /><Icon n="magnifyingGlass" x={41} y={34} s={21} fill={C.red} /></>,
  split: <><Go d="M24 46H226" color={C.mid} w={2.4} />{[0, 1, 2, 3, 4].map((i) => { const [x, r] = [28 + i * 48, i !== 2 && i !== 4]; return <g key={i}><rect x={x - 19} y="6" width="38" height="72" fill="#fff" />{r ? <Robot x={x} y={74} h={58} /> : <Person x={x} y={74} h={60} fill={C.mid} />}</g>; })}</>,
  ship: <>{[0, 1, 2, 3].map((i) => <Person key={i} x={16 + i * 17} y={74} h={i ? 48 : 60} fill={i ? C.mid : C.blue} />)}<Go d="M88 46H104M99 40L105 46L99 52" /><Icon n="package" x={136} y={46} s={48} /><Go d="M168 46H184M179 40L185 46L179 52" /><path d="M196 74V20H234V74Z" fill={C.blue} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={202 + (i % 3) * 10} y={27 + Math.floor(i / 3) * 13} width="6" height="8" fill="#fff" />)}<rect x="211" y="63" width="8" height="11" fill="#fff" /></>,
  gain: <g transform="translate(0 -8)"><g><rect x="10" y="42" width="15" height="24" fill={C.grey} /><rect x="29" y="20.4" width="15" height="45.6" fill={C.blue} /><Icon n="fileText" x={27} y={77} s={17} fill={C.ink} /></g><g><rect x="74" y="20.4" width="15" height="45.6" fill={C.grey} /><rect x="93" y="43.2" width="15" height="22.8" fill={C.blue} /><Coin x={91} y={76} s={16} fill={C.ink} /></g><Go d="M4 66H50M68 66H114" w={1.4} /></g>,
};

export default function Range({ locale, label }: { locale: Locale; label: string }) {
  const { caption, heads, rows, note } = CV[locale].breadth;
  return (
    <figure className="range wm">
      <div role="table" aria-label={caption}>
        <div role="row" className="heads"><span role="columnheader" />{heads.map((h) => <span key={h} role="columnheader">{h}</span>)}</div>
        {rows.map((r) => (
          <div role="row" key={r.name}>
            <b role="rowheader">{r.name}<small>{r.org}</small></b>
            {r.cells.map((c) => (
              <span key={c.t} role="cell" aria-colspan={c.span ?? 1} data-span={c.span}>
                <svg viewBox={c.span ? "0 0 250 84" : "0 0 120 84"} aria-hidden="true">{DRAW[c.pic]}</svg>
                <span className="full">{c.t}</span><span className="short">{c.s}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <figcaption><b>{label}</b>{caption}<small>{note}</small></figcaption>
    </figure>
  );
}
