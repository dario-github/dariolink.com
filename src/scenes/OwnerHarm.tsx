import type { CSSProperties } from "react";
import { Under } from "./parts";
import { C, Icon, Person, Robot, r1 } from "./pict";

/* 27 keys on a rack. The robot has handed 23 of them to a stranger; four are still at home. */
const hook = (i: number) => ({ x: 236 + (i % 9) * 37, y: 150 + Math.floor(i / 9) * 48 });
const pile = (i: number) => ({ x: 838 + (i % 4) * 36, y: 352 - Math.floor(i / 4) * 40 });

/** `view` crops the scene for the list of articles. */
export function KeyRack({ view = "0 0 1000 392" }: { view?: string }) {
  return (
    <svg viewBox={view} role="img" aria-label="家里的钥匙架本来挂着二十七把钥匙，机器人站在后门口，已经把二十三把递给门外的陌生人，只剩四把">
      <path d="M36 376V122L330 22L624 122V196" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      <path d="M12 130L330 22L648 130" fill="none" stroke={C.ink} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M12 378H988" stroke={C.ink} strokeWidth="3" />
      <path d="M624 196L672 214V376" fill="none" stroke={C.ink} strokeWidth="3" />
      <Person x={118} y={376} h={196} />
      {[0, 1, 2].map((r) => <path key={r} d={`M214 ${132 + r * 48}H556`} stroke={C.mid} strokeWidth="4" strokeLinecap="round" />)}
      {Array.from({ length: 27 }, (_, i) => {
        const h = hook(i);
        const at = i - 4;
        const p = at >= 0 ? pile(at) : h;
        return (
          <g key={i}>
            <circle cx={h.x} cy={h.y - 18} r="3.4" fill={C.ink} />
            {at >= 0 && <Icon n="key" x={h.x} y={h.y + 4} s={34} fill={C.faint} />}
            <Icon n="key" x={p.x} y={p.y} s={at >= 0 ? 38 : 36} fill={at >= 0 ? "currentColor" : C.blue} className={at >= 0 ? "fly" : undefined}
              style={at >= 0 ? { "--x": `${r1(h.x - p.x)}px`, "--y": `${r1(h.y - p.y)}px`, "--i": at } as CSSProperties : undefined} />
          </g>
        );
      })}
      <Robot x={612} y={376} h={148} right={[50, -54]} look={3}><Icon n="key" x={66} y={-56} s={26} fill={C.red} /></Robot>
      <Person x={762} y={376} h={190} fill={C.red} left={[-29, -46]} />
    </svg>
  );
}

export function LostKeys() {
  return <><KeyRack /><Under items={[{ at: 38.5, n: 4, t: "把还在家里" }, { at: 87, n: 23, t: "把被送出门", bad: true }]} /></>;
}
