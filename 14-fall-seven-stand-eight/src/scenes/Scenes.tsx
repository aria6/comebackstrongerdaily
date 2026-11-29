import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { chain, Figure, POSES } from "../components/Figure";
import { Strike } from "../components/Icons";
import { Sfx, Stage, Title } from "../components/Layout";
import { body, C, display } from "../theme";

type SP = { duration: number };

const useF = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, fps };
};

const fadeIn = (frame: number, at: number, len = 8) => interpolate(frame, [at, at + len], [0, 1], clamp);

const Big: React.FC<{ top: number; size: number; color?: string; s?: number; children: React.ReactNode; spacing?: number }> = ({
  top,
  size,
  color = C.ink,
  s = 1,
  children,
  spacing = 1,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      width: "100%",
      textAlign: "center",
      fontFamily: display,
      fontSize: size,
      lineHeight: 1,
      color,
      letterSpacing: spacing,
      textTransform: "uppercase",
      opacity: Math.min(1, s * 1.5),
      transform: `scale(${0.7 + 0.3 * s})`,
      textShadow: "0 8px 30px rgba(0,0,0,0.7)",
    }}
  >
    {children}
  </div>
);

const Swap: React.FC<{ a: React.ReactNode; b: React.ReactNode; t: number }> = ({ a, b, t }) => (
  <>
    <div style={{ opacity: 1 - t }}>{a}</div>
    <div style={{ opacity: t }}>{b}</div>
  </>
);

const Chip: React.FC<{ s: number; color?: string; children: React.ReactNode; size?: number }> = ({ s, color = C.gold, children, size = 56 }) => (
  <div style={{ fontFamily: display, fontSize: size, color, border: `5px solid ${color}`, borderRadius: 22, padding: "4px 24px", background: "rgba(11,11,13,0.7)", textTransform: "uppercase", transform: `scale(${s})`, opacity: Math.min(1, s * 1.5), whiteSpace: "nowrap" }}>
    {children}
  </div>
);

/** Ayunan teredam: miring ke `amp` derajat lalu kembali tegak */
const rock = (t: number, amp = 55) => (t <= 0 ? 0 : amp * Math.exp(-t * 3.2) * Math.cos(t * 9));

/** Boneka Daruma (siluet sederhana). Titik (x, y) = titik tumpu di bawah. */
export const Daruma: React.FC<{ x: number; y: number; s?: number; tilt?: number; cut?: number; layers?: { t: string; p: number }[]; glow?: number }> = ({ x, y, s = 1, tilt = 0, cut = 0, layers = [], glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} style={glow > 0 ? { filter: `drop-shadow(0 0 ${24 * glow}px rgba(232,176,75,${0.7 * glow}))` } : undefined}>
    <ellipse cx={0} cy={-160} rx={140} ry={165} fill="#C8372D" opacity={1 - cut * 0.75} />
    {cut > 0 && <ellipse cx={0} cy={-160} rx={140} ry={165} fill="none" stroke="#C8372D" strokeWidth={10} />}
    <g opacity={1 - cut}>
      <ellipse cx={0} cy={-200} rx={86} ry={76} fill="#F1E6D2" />
      <circle cx={-30} cy={-205} r={14} fill={C.bg} />
      <circle cx={30} cy={-205} r={14} fill={C.bg} />
      <path d="M-60 -250 Q-30 -268 -10 -246 M60 -250 Q30 -268 10 -246" fill="none" stroke={C.bg} strokeWidth={9} strokeLinecap="round" />
      <path d="M-40 -165 Q-15 -150 0 -168 Q15 -150 40 -165" fill="none" stroke={C.bg} strokeWidth={7} strokeLinecap="round" />
      <path d="M-120 -90 Q0 -40 120 -90" fill="none" stroke={C.gold} strokeWidth={10} />
    </g>
    {/* beban di dasar */}
    <path d="M-118 -60 Q0 30 118 -60 Z" fill={C.gold} opacity={0.25 + 0.75 * glow} />
    {layers.map((l, i) => (
      <g key={l.t} opacity={l.p}>
        <rect x={-110 + i * 10} y={-40 - i * 56 - (1 - l.p) * 40} width={220 - i * 20} height={48} rx={10} fill={i === 0 ? C.gold : i === 1 ? C.goldDark : "#8C6A2A"} />
        <text x={0} y={-6 - i * 56 - (1 - l.p) * 40} textAnchor="middle" fontFamily={display} fontSize={34} fill={C.bg}>
          {l.t}
        </text>
      </g>
    ))}
  </g>
);

/** Tanda turus (tally) dalam kelompok lima */
const Tally: React.FC<{ x: number; y: number; n: number; color: string; shown: number }> = ({ x, y, n, color, shown }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const g = Math.floor(i / 5);
      const k = i % 5;
      const o = Math.min(1, Math.max(0, shown - i));
      if (k === 4) {
        return <line key={i} x1={x + g * 220 - 14} y1={y + 100} x2={x + g * 220 + 160} y2={y + 10} stroke={color} strokeWidth={12} strokeLinecap="round" opacity={o} />;
      }
      return <line key={i} x1={x + g * 220 + k * 40} y1={y} x2={x + g * 220 + k * 40} y2={y + 110} stroke={color} strokeWidth={12} strokeLinecap="round" opacity={o} />;
    })}
  </g>
);

/* ---------- 1. PROVERB: fall seven, stand eight ---------- */
export const ProverbScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const fall = wordFrame("proverb", "fall", 40);
  const stand = wordFrame("proverb", "stand", 80);
  const down = prog(frame, fall, fall + 14);
  const up = prog(frame, stand - 4, stand + 30);
  const pose = up > 0 ? chain([[0, POSES.lying], [0.35, POSES.pushup], [0.65, POSES.kneel], [1, POSES.fist]], up) : chain([[0, POSES.stand], [0.5, POSES.fallen], [1, POSES.lying]], down);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, 0) }}>A JAPANESE PROVERB</div>
      <Big top={330} size={140} color={C.red} s={pop(frame, fall - 4, fps)}>
        Fall seven times.
      </Big>
      <Big top={500} size={140} color={C.gold} s={pop(frame, stand - 4, fps)}>
        Stand up eight.
      </Big>
      <Stage>
        <line x1={100} y1={1300} x2={980} y2={1300} stroke={up > 0.8 ? C.gold : C.steel} strokeWidth={6} />
        <Figure pose={pose} x={540} ground={1298} scale={1.15} color={up > 0.7 ? C.gold : C.bone} back={up > 0.7 ? C.goldDark : C.boneDark} glow={up > 0.8 ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      <Sfx at={fall} name="impact" volume={0.35} />
      <Sfx at={stand} name="rise" volume={0.3} />
    </>
  );
};

/* ---------- 2. MATH: the falling is part of the count ---------- */
export const MathScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const eight = wordFrame("math", "eight", 40);
  const seven = wordFrame("math", "seven", 70);
  const count = wordFrame("math", "count", 120);
  const fallsShown = interpolate(frame, [seven - 20, seven + 10], [0, 7], clamp);
  const standsShown = interpolate(frame, [seven + 10, count - 10], [0, 8], clamp);
  return (
    <>
      <Title lines={[{ text: "Read it" }, { text: "again.", color: C.gold }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 530, left: 100, fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.red, opacity: fadeIn(frame, eight) }}>FALLS</div>
      <div style={{ position: "absolute", top: 790, left: 100, fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.gold, opacity: fadeIn(frame, seven) }}>STANDS</div>
      <Stage>
        <Tally x={130} y={600} n={7} color={C.red} shown={fallsShown} />
        <Tally x={130} y={860} n={8} color={C.gold} shown={standsShown} />
      </Stage>
      <Big top={1060} size={90} color={C.ink} s={pop(frame, count - 30, fps)}>
        The falling is
      </Big>
      <Big top={1160} size={120} color={C.gold} s={pop(frame, count - 4, fps)}>
        Part of the count
      </Big>
      <Sfx at={count} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 3. DARUMA: push it over, it rolls back up ---------- */
export const DarumaScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const daruma = wordFrame("daruma", "daruma", 40);
  const push = wordFrame("daruma", "push", 70);
  const heavy = wordFrame("daruma", "heavy", 140);
  const tilt = frame < push ? 0 : frame < push + 10 ? interpolate(frame, [push, push + 10], [0, 55]) : rock((frame - push - 10) / fps, 55);
  return (
    <>
      <Title lines={[{ text: "The" }, { text: "Daruma doll.", color: C.red }]} size={124} at={daruma - 20} />
      <Stage>
        <line x1={160} y1={1250} x2={920} y2={1250} stroke={C.steel} strokeWidth={6} />
        <Daruma x={540} y={1250} s={1.65} tilt={tilt} glow={prog(frame, heavy - 4, heavy + 12)} />
        {/* tangan yang mendorong */}
        <g opacity={frame > push - 14 && frame < push + 14 ? 1 : 0} transform={`translate(${interpolate(frame, [push - 14, push], [-80, 60], clamp)} 0)`}>
          <rect x={60} y={760} width={170} height={60} rx={30} fill={C.bone} />
        </g>
      </Stage>
      <div style={{ position: "absolute", top: 1280, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, heavy - 4, fps, 12)} size={60}>
          Heavy at the bottom
        </Chip>
      </div>
      <Sfx at={push} name="whoosh" volume={0.3} />
      <Sfx at={push + 30} name="check" volume={0.3} />
    </>
  );
};

/* ---------- 4. COUNT: count your falls ---------- */
export const CountScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const items = [
    { t: "The job", w: "job", f: 30 },
    { t: "The money", w: "money", f: 50 },
    { t: "The marriage", w: "marriage", f: 70 },
  ].map((i) => ({ ...i, at: wordFrame("count", i.w, i.f) }));
  const more = wordFrame("count", "more", 100);
  const shame = wordFrame("count", "shame", 140);
  const yourCount = wordFrame("count", "count", 170, 1);
  const n = Math.round(interpolate(frame, [items[0].at, more + 10], [1, 9], clamp));
  const st = prog(frame, shame + 6, shame + 16);
  return (
    <>
      <Title lines={[{ text: "Count" }, { text: "your falls.", color: C.red }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 520, left: 80, display: "flex", flexDirection: "column", gap: 18 }}>
        {items.map((it) => (
          <Chip key={it.t} s={pop(frame, it.at - 4, fps, 12)} color={C.red} size={60}>
            {it.t}
          </Chip>
        ))}
      </div>
      <div style={{ position: "absolute", top: 500, left: 620, width: 380, textAlign: "center", opacity: fadeIn(frame, items[0].at - 4) }}>
        <div style={{ fontFamily: display, fontSize: 260, lineHeight: 1, color: C.red }}>
          {n}
          {n >= 8 ? "+" : ""}
        </div>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.dim }}>FALLS</div>
      </div>
      <div style={{ position: "absolute", top: 940, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, shame - 6) * (1 - st * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 100, color: C.dim }}>
          YOUR SHAME
          <Strike w={520} p={st} />
        </div>
      </div>
      <Big top={1100} size={160} color={C.gold} s={pop(frame, yourCount - 4, fps)}>
        Your count.
      </Big>
      <Sfx at={yourCount} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 5. WEIGHT: habits, faith, discipline ---------- */
export const WeightScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const layers = [
    { t: "HABITS", w: "habits", f: 50 },
    { t: "FAITH", w: "faith", f: 70 },
    { t: "DISCIPLINE", w: "discipline", f: 90 },
  ].map((l) => ({ ...l, at: wordFrame("weight", l.w, l.f) }));
  const knocks = wordFrame("weight", "knocks", 160);
  const tilt = frame < knocks ? 0 : frame < knocks + 8 ? interpolate(frame, [knocks, knocks + 8], [0, 50]) : rock((frame - knocks - 8) / fps, 50);
  return (
    <>
      <Title lines={[{ text: "Build your" }, { text: "weight.", color: C.gold }]} size={124} at={0} />
      <Stage>
        <line x1={160} y1={1300} x2={920} y2={1300} stroke={C.steel} strokeWidth={6} />
        <Daruma x={540} y={1300} s={2.2} tilt={tilt} cut={fadeIn(frame, layers[0].at - 20, 14)} layers={layers.map((l) => ({ t: l.t, p: prog(frame, l.at - 4, l.at + 8) }))} glow={prog(frame, layers[2].at, layers[2].at + 12)} />
      </Stage>
      {layers.map((l) => (
        <Sfx key={l.t} at={l.at} name="check" volume={0.3} />
      ))}
      <Sfx at={knocks} name="whoosh" volume={0.3} />
    </>
  );
};

/* ---------- 6. STAYED: stood up, and stayed up ---------- */
export const StayedScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const stood = wordFrame("stayed", "stood", 70);
  const stayed = wordFrame("stayed", "stayed", 95);
  const man = wordFrame("stayed", "man", 130);
  const up = prog(frame, stood - 10, stood + 16);
  return (
    <>
      <Swap a={<Title lines={[{ text: "They don't" }, { text: "count falls.", color: C.dim }]} size={118} at={0} />} b={<Title lines={[{ text: "Be that" }, { text: "man.", color: C.gold }]} size={124} at={man - 4} />} t={fadeIn(frame, man - 4, 6)} />
      <Stage>
        <g opacity={0.25}>
          <Tally x={140} y={560} n={7} color={C.ash} shown={7} />
        </g>
        <line x1={240} y1={1300} x2={840} y2={1300} stroke={up > 0.8 ? C.gold : C.steel} strokeWidth={6} />
        <Figure pose={chain([[0, POSES.kneel], [1, POSES.stand]], up)} x={540} ground={1298} scale={1.15} color={up > 0.6 ? C.gold : C.bone} back={up > 0.6 ? C.goldDark : C.boneDark} glow={frame > stayed ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 760, width: "100%", display: "flex", justifyContent: "center", gap: 18 }}>
        <Chip s={pop(frame, stood - 4, fps, 12)}>Stood up</Chip>
        <Chip s={pop(frame, stayed - 4, fps, 12)}>Stayed up</Chip>
      </div>
      <Sfx at={stayed} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 7. OUTRO: stand up nine ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const seven = wordFrame("outro", "seven", 10);
  const eight = wordFrame("outro", "eight", 35);
  const again = wordFrame("outro", "again", 70);
  const nine = wordFrame("outro", "nine", 130);
  const tilt = rock(((frame - again) % 60) / fps + 0.3, 18) * (frame > again ? 1 : 0);
  return (
    <>
      <Big top={260} size={120} color={C.red} s={pop(frame, seven - 6, fps)}>
        Fall 7
      </Big>
      <Big top={400} size={130} color={C.gold} s={pop(frame, eight - 4, fps)}>
        Stand up 8
      </Big>
      <Big top={550} size={170} color={C.gold} s={pop(frame, nine - 4, fps, 14)} spacing={3}>
        Stand up 9
      </Big>
      <Stage>
        <line x1={260} y1={1300} x2={820} y2={1300} stroke={C.gold} strokeWidth={6} opacity={0.6} />
        <Daruma x={540} y={1300} s={1.3} tilt={tilt} glow={prog(frame, nine - 4, nine + 14)} />
      </Stage>
      <Sfx at={nine} name="check" volume={0.25} />
    </>
  );
};
