"use client";

import { useState } from "react";
import { Under } from "./parts";
import { C, Film, Girl, Go } from "./pict";

const COATS = [["#9c2f2a", "红色"], ["#c58a22", "黄色"], ["#3d7a5c", "绿色"]] as const;

/** Changing the coat makes a second version of her. The first shot keeps the first version. */
export function Coat() {
  const [i, set] = useState(0);
  const coat = COATS[i][0];
  return (
    <>
      <svg viewBox="0 0 1000 300" role="img" aria-label={`左边拍好的镜头里她还穿蓝衣服，右边新拍的镜头里她穿${COATS[i][1]}衣服`}>
        <Go d="M312 150H378M622 150H688" color={C.blue} w={5} />
        <Film x={12} y={36} w={300} h={228}><Girl x={150} y={208} h={164} /></Film>
        <rect x="380" y="42" width="112" height="216" fill={C.wash} stroke={C.blue} strokeWidth="4" /><Girl x={436} y={244} h={174} />
        <rect x="508" y="42" width="112" height="216" fill={C.wash} stroke={C.blue} strokeWidth="4" /><Girl x={564} y={244} h={174} coat={coat} />
        <Film x={688} y={36} w={300} h={228}><Girl x={150} y={208} h={164} coat={coat} /></Film>
      </svg>
      <Under items={[{ at: 16.2, t: "拍好的镜头" }, { at: 43.6, t: "第一版" }, { at: 56.4, t: "第二版" }, { at: 83.8, t: "新拍的镜头" }]} />
      <div className="coats" role="group" aria-label="给第二版换衣服">
        <span>给她换：</span>
        {COATS.map(([c, name], k) => <button key={c} type="button" aria-label={name} aria-pressed={k === i} style={{ background: c }} onClick={() => set(k)} />)}
      </div>
    </>
  );
}
