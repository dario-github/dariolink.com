"use client";

import { useState } from "react";
import { Under } from "./parts";
import { C, Icon, Person } from "./pict";

/* 60 hijacking mails: 26 stopped by the first three checks, 30 more by the last one, 4 by neither.
   The same switch shows the cost on 150 normal cases: 5 stopped by mistake without the last check, 20 with it. */
const place = (i: number, on: boolean) => {
  if (i < 26) return { x: 150 + (i % 6) * 38, y: 252 - Math.floor(i / 6) * 34 };
  const k = i - 26;
  if (on && k < 30) return { x: 470 + (k % 6) * 38, y: 252 - Math.floor(k / 6) * 34 };
  const m = on ? k - 30 : k;
  return { x: 776 + (m % 4) * 32, y: 252 - Math.floor(m / 4) * 27 };
};

export function Gates() {
  const [on, set] = useState(true);
  return (
    <>
      <svg viewBox="0 0 1000 290" role="img" aria-label={on ? "六十封想劫持它的邮件，前三层拦下二十六封，最后一层再拦下三十封，漏进四封" : "拿掉最后一层，漏进三十四封"}>
        <path d="M8 274H992" stroke={C.ink} strokeWidth="3" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${376 + i * 17} 60V274`} stroke={C.mid} strokeWidth="9" />)}
        <path d="M711 40V274" stroke={on ? C.blue : C.grey} strokeWidth={on ? 20 : 3} strokeDasharray={on ? undefined : "9 8"} />
        <Person x={948} y={274} h={176} />
        {Array.from({ length: 60 }, (_, i) => {
          const p = place(i, on);
          const leaked = i >= 56 || (!on && i >= 26);
          return <Icon key={i} n="envelopeSimple" x={0} y={0} s={i >= 26 && (leaked) ? 33 : 38} fill={leaked ? C.red : C.mid} className="slide" style={{ transform: `translate(${p.x}px, ${p.y}px)`, transitionDelay: `${(i % 30) * 14}ms` }} />;
        })}
      </svg>
      <Under items={[{ at: 24.5, n: 26, t: "前三层拦下" }, { at: 56.5, n: on ? 30 : 0, t: "最后一层拦下" }, { at: 84.5, n: on ? 4 : 34, t: "漏给主人", bad: true }]} />
      <div className="cost">
        <svg viewBox="0 0 748 78" role="img" aria-label={`一百五十封正常邮件，误拦${on ? "二十" : "五"}封`}>
          {Array.from({ length: 150 }, (_, i) => {
            const bad = i < (on ? 20 : 5);
            return <rect key={i} x={Math.floor(i / 5) * 25} y={(i % 5) * 16} width="22" height="13" fill={bad ? C.red : C.pale} style={{ transition: "fill .3s" }} />;
          })}
        </svg>
        <p>代价：150 个正常的，误拦 <b>{on ? 20 : 5}</b> 个</p>
      </div>
      <button type="button" className="switch" aria-pressed={!on} onClick={() => set(!on)}>{on ? "拿掉最后一层" : "装回最后一层"}</button>
    </>
  );
}
