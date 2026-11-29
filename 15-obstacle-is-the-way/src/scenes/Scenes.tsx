import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES, runPose } from "../components/Figure";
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

/** Batu besar; split 0..1 = terbelah dua */
export const Rock: React.FC<{ x: number; y: number; s?: number; split?: number; label?: string; color?: string }> = ({ x, y, s = 1, split = 0, label, color = "#55545C" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(${-60 * split} ${10 * split}) rotate(${-8 * split})`}>
      <path d="M0 -140 L-70 -150 L-150 -90 L-170 20 L-120 90 L0 100 L20 20 L-10 -60 Z" fill={color} />
      <path d="M-70 -150 L-150 -90 L-110 -40 Z" fill="#6D6C75" opacity={0.6} />
    </g>
    <g transform={`translate(${60 * split} ${10 * split}) rotate(${8 * split})`}>
      <path d="M0 -140 L80 -150 L160 -80 L170 30 L110 95 L0 100 L20 20 L-10 -60 Z" fill={color} />
      <path d="M80 -150 L160 -80 L120 -60 Z" fill="#6D6C75" opacity={0.6} />
    </g>
    {split > 0.05 && <path d="M0 -140 L-10 -60 L20 20 L0 100" fill="none" stroke={C.gold} strokeWidth={10 * split} style={{ filter: `drop-shadow(0 0 14px ${C.gold})` }} />}
    {label && (
      <text x={0} y={16} textAnchor="middle" fontFamily={display} fontSize={52 / s} fill={C.ink} opacity={1 - split}>
        {label}
      </text>
    )}
  </g>
);

const Column: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 14} y={480} width={148} height={40} fill={C.boneDark} />
    <rect x={x} y={520} width={120} height={760} fill={C.bone} opacity={0.85} />
    {[0, 1, 2, 3].map((k) => (
      <line key={k} x1={x + 20 + k * 27} y1={530} x2={x + 20 + k * 27} y2={1270} stroke={C.boneDark} strokeWidth={6} />
    ))}
    <rect x={x - 14} y={1280} width={148} height={50} fill={C.boneDark} />
  </g>
);

/* ---------- 1. ROME: Marcus Aurelius ---------- */
export const RomeScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const marcus = wordFrame("rome", "marcus", 50);
  const wrote = wordFrame("rome", "wrote", 80);
  const stands = wordFrame("rome", "stands", 120);
  const becomes = wordFrame("rome", "becomes", 145);
  const unroll = prog(frame, wrote - 6, wrote + 20);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, 0) }}>NEARLY 2,000 YEARS AGO</div>
      <Big top={310} size={124} color={C.gold} s={pop(frame, marcus - 4, fps)}>
        Marcus Aurelius
      </Big>
      <div style={{ position: "absolute", top: 440, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 36, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, marcus + 6) }}>ROMAN EMPEROR</div>
      <Stage>
        <g opacity={fadeIn(frame, 0, 14) * 0.6}>
          <Column x={60} />
          <Column x={900} />
        </g>
        {/* gulungan tulisan */}
        <g opacity={fadeIn(frame, wrote - 8)}>
          <rect x={540 - 280 * unroll} y={560} width={560 * unroll} height={330} fill="#E9DFC8" />
          {Array.from({ length: 6 }).map((_, k) => (
            <rect key={k} x={540 - 240 * unroll} y={600 + k * 46} width={(480 - (k % 2) * 80) * unroll} height={10} rx={5} fill={C.ash} opacity={0.7} />
          ))}
          <rect x={540 - 280 * unroll - 30} y={540} width={34} height={370} rx={17} fill="#B89A6A" />
          <rect x={540 + 280 * unroll - 4} y={540} width={34} height={370} rx={17} fill="#B89A6A" />
        </g>
      </Stage>
      <Big top={970} size={100} color={C.ink} s={pop(frame, stands - 4, fps)}>
        What stands in your way
      </Big>
      <Big top={1090} size={130} color={C.gold} s={pop(frame, becomes - 4, fps)}>
        Becomes your way.
      </Big>
      <Sfx at={wrote - 6} name="whoosh" volume={0.3} />
      <Sfx at={becomes} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 2. WATER: carves right through ---------- */
export const WaterScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const around = wordFrame("water", "around", 60);
  const carves = wordFrame("water", "carves", 110);
  const refusing = wordFrame("water", "refusing", 160);
  const split = prog(frame, carves, carves + 30);
  const streams = Array.from({ length: 9 }).map((_, i) => {
    const x0 = 140 + i * 100;
    const pts: string[] = [];
    for (let k = 0; k <= 20; k++) {
      const y = 480 + k * 42;
      const d = y - 900;
      const push = Math.exp(-(d * d) / 30000) * (x0 < 540 ? -1 : 1) * Math.max(0, 260 - Math.abs(x0 - 540)) * (1 - split);
      const wob = Math.sin((y + frame * 8 + i * 40) / 40) * 8;
      pts.push(`${x0 + push + wob},${y}`);
    }
    return pts.join(" ");
  });
  return (
    <>
      <Title lines={[{ text: "Like" }, { text: "water.", color: "#5FA8D3" }]} size={124} at={0} />
      <Stage>
        {streams.map((p, i) => (
          <polyline key={i} points={p} fill="none" stroke="#5FA8D3" strokeWidth={8} strokeLinecap="round" opacity={0.55 * fadeIn(frame, 4, 14)} strokeDasharray="30 22" strokeDashoffset={-frame * 6} />
        ))}
        <Rock x={540} y={900} s={1.25} split={split} />
      </Stage>
      <div style={{ position: "absolute", top: 1130, width: "100%", display: "flex", justifyContent: "center", gap: 14 }}>
        {["Around", "Under", "Over"].map((t, i) => (
          <Chip key={t} s={pop(frame, around - 4 + i * 8, fps, 12)} color="#5FA8D3" size={54}>
            {t}
          </Chip>
        ))}
      </div>
      <Big top={1250} size={84} color={C.gold} s={pop(frame, refusing - 4, fps)}>
        By refusing to quit
      </Big>
      <Sfx at={carves} name="whoosh" volume={0.3} />
      <Sfx at={refusing} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 3. YOURS: your rocks ---------- */
export const YoursScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rocks = [
    { t: "NO MONEY", w: "money", f: 30, x: 540, y: 1080, s: 1.0 },
    { t: "NO JOB", w: "job", f: 50, x: 320, y: 860, s: 0.8 },
    { t: "NO BELIEF", w: "believing", f: 80, x: 740, y: 700, s: 0.68 },
  ].map((r) => ({ ...r, at: wordFrame("yours", r.w, r.f) }));
  const dead = wordFrame("yours", "dead", 120);
  return (
    <>
      <Title lines={[{ text: "Your" }, { text: "rocks.", color: C.dim }]} size={124} at={0} />
      <Stage>
        <path d="M460 560 L620 560 L960 1330 L120 1330 Z" fill="#1E1E24" />
        <path d="M540 560 L540 1330" stroke={C.ash} strokeWidth={8} strokeDasharray="40 40" opacity={0.6} />
        {[...rocks].reverse().map((r) => (
          <g key={r.t} opacity={prog(frame, r.at - 6, r.at + 4)} transform={`translate(0 ${(1 - prog(frame, r.at - 6, r.at + 4)) * -80})`}>
            <Rock x={r.x} y={r.y} s={r.s} label={r.t} />
          </g>
        ))}
        <Figure pose={POSES.stand} x={170} ground={1328} scale={0.7} />
      </Stage>
      <div style={{ position: "absolute", top: 1220, left: 600, transform: `rotate(-6deg) scale(${pop(frame, dead - 4, fps, 12)})` }}>
        <div style={{ fontFamily: display, fontSize: 70, color: C.red, border: `6px solid ${C.red}`, borderRadius: 14, padding: "0 20px", background: "rgba(11,11,13,0.8)" }}>DEAD END?</div>
      </div>
      {rocks.map((r) => (
        <Sfx key={r.t} at={r.at} name="impact" volume={0.3} />
      ))}
    </>
  );
};

/* ---------- 4. TURN: each rock teaches you ---------- */
export const TurnScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { a: "No money", b: "Resourceful", w: "resourceful", f: 40 },
    { a: "No job", b: "Build your own", w: "own", f: 90 },
    { a: "No believers", b: "Believe in you", w: "yourself", f: 160 },
  ].map((r) => ({ ...r, at: wordFrame("turn", r.w, r.f) }));
  return (
    <>
      <Title lines={[{ text: "Every rock" }, { text: "teaches.", color: C.gold }]} size={124} at={0} />
      {rows.map((r, i) => {
        const s1 = pop(frame, r.at - 30, fps, 12);
        const s2 = pop(frame, r.at - 4, fps, 12);
        return (
          <div key={r.a} style={{ position: "absolute", top: 520 + i * 260, left: 60, width: 960, height: 220, display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 380, height: 180, borderRadius: 26, background: "#3A3940", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 60, color: C.dim, textTransform: "uppercase", transform: `scale(${s1})`, opacity: Math.min(1, s1 * 1.5) }}>{r.a}</div>
            <svg width={100} height={60} style={{ opacity: s2 }}>
              <line x1={6} y1={30} x2={70} y2={30} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
              <path d="M62 10 L94 30 L62 50 Z" fill={C.gold} />
            </svg>
            <div style={{ flex: 1, height: 180, borderRadius: 26, background: "rgba(232,176,75,0.14)", border: `5px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 62, color: C.gold, textTransform: "uppercase", whiteSpace: "nowrap", transform: `scale(${s2})`, opacity: Math.min(1, s2 * 1.5) }}>{r.b}</div>
            <Sfx at={r.at - 4} name="check" volume={0.3} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 5. SCHOOL: the thing blocking you is training you ---------- */
export const SchoolScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const blocking = wordFrame("school", "blocking", 15);
  const training = wordFrame("school", "training", 40);
  const school = wordFrame("school", "school", 90);
  const lesson = wordFrame("school", "lesson", 130);
  const morph = prog(frame, school - 8, school + 12);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Blocking you." }, { text: "Training you.", color: C.gold }]} size={112} at={blocking - 6} />} b={<Title lines={[{ text: "Your best" }, { text: "school.", color: C.gold }]} size={124} at={school - 4} />} t={fadeIn(frame, school - 4, 6)} />
      <Stage>
        <line x1={120} y1={1250} x2={960} y2={1250} stroke={C.steel} strokeWidth={6} />
        <g opacity={1 - morph}>
          <Rock x={540} y={1060} s={1.4} />
        </g>
        {/* gedung sekolah klasik */}
        <g opacity={morph} transform={`translate(0 ${(1 - morph) * 40})`}>
          <path d="M260 760 L540 600 L820 760 Z" fill={C.gold} />
          <rect x={280} y={760} width={520} height={30} fill={C.goldDark} />
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={310 + k * 100} y={800} width={60} height={400} fill={C.bone} />
          ))}
          <rect x={260} y={1200} width={560} height={50} fill={C.goldDark} />
        </g>
        {/* topi wisuda */}
        <g opacity={prog(frame, lesson - 6, lesson + 6)} transform={`translate(540 ${520 - Math.sin(frame / 10) * 8})`}>
          <path d="M-110 0 L0 -50 L110 0 L0 50 Z" fill={C.ink} />
          <rect x={-60} y={10} width={120} height={50} rx={8} fill={C.ink} />
          <line x1={90} y1={8} x2={100} y2={80} stroke={C.gold} strokeWidth={6} />
          <circle cx={100} cy={86} r={10} fill={C.gold} />
        </g>
      </Stage>
      <div style={{ position: "absolute", top: 1280, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, lesson - 4, fps, 12)} size={58}>
          Learn the lesson
        </Chip>
      </div>
      <Sfx at={school} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 6. OUTRO: walk straight into it ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const wont = wordFrame("outro", "won", 40);
  const walk = wordFrame("outro", "walk", 60);
  const obstacle = wordFrame("outro", "obstacle", 100);
  const go = prog(frame, walk - 4, obstacle);
  const split = prog(frame, obstacle - 6, obstacle + 24);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Don't wait for" }, { text: "a clear road.", color: C.dim }]} size={112} at={0} />} b={<Title lines={[{ text: "The obstacle" }, { text: "is the way.", color: C.gold }]} size={118} at={obstacle - 4} />} t={fadeIn(frame, obstacle - 4, 10)} />
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, wont - 4, fps, 12)} color={C.red} size={60}>
          It won't clear
        </Chip>
      </div>
      <Stage>
        <path d="M460 640 L620 640 L960 1330 L120 1330 Z" fill="#1E1E24" />
        <path d="M540 640 L540 1330" stroke={split > 0.4 ? C.gold : C.ash} strokeWidth={10} strokeDasharray="40 40" opacity={0.7} />
        <Rock x={540} y={860} s={1.05} split={split} />
        <Figure pose={mix(POSES.stand, runPose(frame / 5), Math.min(1, go * 3) * 0.6)} x={540} ground={1328 - go * 260} scale={0.75 - go * 0.25} color={split > 0.4 ? C.gold : C.bone} back={split > 0.4 ? C.goldDark : C.boneDark} glow={split > 0.4 ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      <Sfx at={walk} name="whoosh" volume={0.25} />
      <Sfx at={obstacle} name="check" volume={0.25} />
    </>
  );
};
