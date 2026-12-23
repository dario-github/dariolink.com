import { Under } from "./parts";
import { C, Coin, Girl, Go, Icon, Lock, Person } from "./pict";

const SAYS = [["image", "素材库", "一张图片"], ["fileText", "权限", "一个文件"], ["receipt", "计费", "一次调用"]] as const;

export function OneOfThree() {
  return (
    <svg viewBox="0 0 160 100">
      <Girl x={42} y={96} h={88} />
      {SAYS.map(([n], i) => <g key={n}><Go d={`M64 50L104 ${19 + i * 31}`} color={C.grey} w={1.8} /><Icon n={n} x={124} y={19 + i * 31} s={30} fill={C.red} /></g>)}
    </svg>
  );
}

function ThreeNames() {
  return (
    <svg viewBox="0 0 1000 352" role="img" aria-label="同一个女孩站在左边，右边三个人看着她，一个想到图片，一个想到文件，一个想到收据">
      <path d="M8 336H992" stroke={C.ink} strokeWidth="3" />
      <Girl x={128} y={335} h={262} />
      {SAYS.map(([n], i) => {
        const x = 412 + i * 232;
        return (
          <g key={n}>
            <path d={`M${x - 74} 24H${x + 74}V142H${x + 4}L${x - 16} 164L${x - 22} 142H${x - 74}Z`} fill="#fff" stroke={C.red} strokeWidth="3.5" strokeLinejoin="round" />
            <Icon n={n} x={x} y={83} s={92} fill={C.red} />
            <Person x={x} y={335} h={150} fill={C.mid} left={[-34, -58]} />
          </g>
        );
      })}
    </svg>
  );
}

function Core() {
  return (
    <svg viewBox="0 0 1000 400" role="img" aria-label="三层同心圆：最里面是钱和权限，锁死不变；中间是角色、镜头这些对象，可以增加；最外面是创作说法，随便加">
      <circle cx="340" cy="200" r="194" fill={C.wash} stroke={C.mid} strokeWidth="2.5" strokeDasharray="7 7" />
      <circle cx="340" cy="200" r="132" fill={C.pale} stroke={C.blue} strokeWidth="2.5" />
      <circle cx="340" cy="200" r="68" fill={C.blue} stroke={C.ink} strokeWidth="7" />
      <Lock x={317} y={196} s={46} fill="#fff" on={C.blue} /><Coin x={364} y={200} s={44} fill="#fff" on={C.blue} />
      <Girl x={340} y={128} h={52} /><Icon n="filmStrip" x={441} y={200} s={46} /><Icon n="image" x={340} y={300} s={46} /><Icon n="user" x={239} y={200} s={46} />
      {([[212, 88], [474, 96], [206, 310], [340, 366]] as const).map(([x, y], i) => <Icon key={i} n={(["megaphone", "slidersHorizontal", "fileText", "question"] as const)[i]} x={x} y={y} s={34} fill={C.mid} />)}
      <Go d="M494 82H610M472 200H610M392 244L436 318H610" w={2} />
    </svg>
  );
}

export function Names() {
  return <><ThreeNames /><Under items={[{ at: 12.8, t: <b className="word">她</b> }, ...SAYS.map(([, who, what], i) => ({ at: 41.2 + i * 23.2, t: <>{who}说<br />{what}</>, bad: true }))]} /></>;
}

export function Layers() {
  return <div className="rings"><Core /><ul><li>创作说法<small>随便加</small></li><li>角色、镜头<small>可以增加</small></li><li>钱和权限<small>锁死</small></li></ul></div>;
}
