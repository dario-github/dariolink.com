"use client";

import { type CSSProperties, useState } from "react";
import { C } from "./pict";

/* The lamp from the article: energy sets how fast it breathes (0.1 to 0.9 times a second), mood sets its colour. */
const MOODS = [["平静", "#1f4f94"], ["好奇", "#2b8a80"], ["兴奋", "#cf7a2a"]] as const;

export function Lamp() {
  const [energy, setEnergy] = useState(25);
  const [mood, setMood] = useState(0);
  const [name, colour] = MOODS[mood];
  const seconds = 1 / (0.1 + 0.8 * (energy / 100));
  return (
    <div className="lamp" style={{ "--glow": colour, "--breath": `${seconds.toFixed(2)}s` } as CSSProperties}>
      <svg viewBox="0 0 1000 372" role="img" aria-label={`桌上一盏灯，颜色是${name}，大约 ${seconds.toFixed(1)} 秒亮暗一次`}>
        <g className="glow">{[128, 100, 74].map((r) => <circle key={r} cx="336" cy="132" r={r} fill={colour} opacity=".16" />)}</g>
        <path d="M8 332H992" stroke={C.ink} strokeWidth="4" />
        <path d="M284 332H388M336 332V188" stroke={C.ink} strokeWidth="12" strokeLinecap="round" />
        <circle cx="336" cy="132" r="54" fill="#fff" stroke={C.ink} strokeWidth="6" /><circle className="glow" cx="336" cy="132" r="46" fill={colour} />
        <path d="M388 328C460 328 470 296 540 296" fill="none" stroke={C.ink} strokeWidth="5" />
        <rect x="540" y="180" width="372" height="152" fill={C.wash} stroke={C.ink} strokeWidth="6" />
        <text x="566" y="236" fontSize="40" fontWeight="700" fill={C.ink}>{name}</text>
        <text x="886" y="236" fontSize="40" fontWeight="700" textAnchor="end" fill={C.ink} style={{ fontVariantNumeric: "lining-nums tabular-nums" }}>{energy}%</text>
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={566 + i * 32.4} y="262" width="28" height="40" fill={i < Math.round(energy / 10) ? C.blue : C.pale} />)}
      </svg>
      <div className="knobs">
        <label>能量 <input type="range" min="0" max="100" step="5" value={energy} onChange={(e) => setEnergy(Number(e.target.value))} aria-valuetext={`${energy}%`} /></label>
        <div role="group" aria-label="心情">{MOODS.map(([m, c], i) => <button key={m} type="button" aria-pressed={i === mood} onClick={() => setMood(i)}><i style={{ background: c }} />{m}</button>)}</div>
      </div>
    </div>
  );
}
