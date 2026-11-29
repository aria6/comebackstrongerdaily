import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, POSES } from "../components/Figure";
import { AnchorIcon, BriefcaseIcon, CheckMark, Clock, DoorSunIcon, DumbbellIcon, FlameIcon, MoonIcon, Strike } from "../components/Icons";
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

/* ---------- 1. LIAR: motivation shows up, then disappears ---------- */
export const LiarScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const shows = wordFrame("liar", "shows", 30);
  const easy = wordFrame("liar", "easy", 60);
  const disappears = wordFrame("liar", "disappears", 80);
  const need = wordFrame("liar", "need", 110);
  const p = interpolate(frame, [shows - 6, shows + 10, disappears, disappears + 24], [0, 1, 1, 0], clamp);
  const swap = fadeIn(frame, need - 6, 6);
  return (
    <>
      <Title lines={[{ text: "Motivation" }, { text: "is a liar.", color: C.red }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 500, width: "100%", display: "flex", justifyContent: "center" }}>
        <FlameIcon size={460} p={p} t={frame} />
      </div>
      <div style={{ opacity: fadeIn(frame, easy - 6) * (1 - swap) }}>
        <Big top={1010} size={96} color={C.gold}>
          Shows up when it's easy
        </Big>
      </div>
      <div style={{ opacity: swap }}>
        <Big top={1010} size={96} color={C.red} s={pop(frame, need - 6, fps)}>
          Gone when you need it
        </Big>
      </div>
      <Sfx at={shows - 6} name="whoosh" volume={0.3} />
      <Sfx at={need - 6} name="impact" volume={0.35} />
    </>
  );
};

/* ---------- 2. WAIT: you'll wait forever ---------- */
export const WaitScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const forever = wordFrame("wait", "forever", 120);
  const days = Math.floor(interpolate(frame, [0, forever], [1, 999], { ...clamp, easing: (x) => x * x }));
  const end = fadeIn(frame, forever - 4, 6);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Waiting" }, { text: "to feel it?", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "You'll wait" }, { text: "forever.", color: C.red }]} size={124} at={forever - 4} />} t={end} />
      <div style={{ position: "absolute", top: 500, left: 90, opacity: fadeIn(frame, 4) }}>
        <Clock size={320} t={frame * 0.6} />
      </div>
      <div style={{ position: "absolute", top: 560, left: 470, width: 520, textAlign: "center" }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 42, letterSpacing: 6, color: C.dim }}>DAYS WAITING</div>
        <div style={{ fontFamily: display, fontSize: 170, lineHeight: 1.05, color: end > 0.5 ? C.red : C.ink }}>{end > 0.5 ? "FOREVER" : days}</div>
      </div>
      <Stage>
        <line x1={60} y1={1330} x2={1020} y2={1330} stroke={C.steel} strokeWidth={6} />
        <rect x={340} y={1180} width={260} height={24} rx={8} fill={C.steel} />
        <rect x={350} y={1200} width={20} height={130} fill={C.steel} />
        <rect x={570} y={1200} width={20} height={130} fill={C.steel} />
        <g transform={`translate(0 ${Math.sin(frame / 14) * 2})`}>
          <Figure pose={POSES.slump} x={450} ground={1182} scale={0.9} />
        </g>
        {/* sarang laba-laba di pojok: menunggu terlalu lama */}
        <g opacity={interpolate(frame, [20, duration], [0, 0.6], clamp)} stroke={C.ash} strokeWidth={3} fill="none">
          {[60, 110, 160].map((r) => (
            <path key={r} d={`M1040 ${900 + r} Q${1040 - r * 0.5} ${900 + r * 0.5} ${1040 - r} 900`} />
          ))}
          <line x1={1040} y1={900} x2={860} y2={1080} />
          <line x1={1040} y1={900} x2={900} y2={900} />
          <line x1={1040} y1={900} x2={1040} y2={1080} />
        </g>
      </Stage>
      <Sfx at={4} name="tick" volume={0.3} />
      <Sfx at={forever} name="impact" volume={0.35} />
    </>
  );
};

/* ---------- 3. NEED: discipline, a decision ---------- */
export const NeedScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const discipline = wordFrame("need", "discipline", 25);
  const feeling = wordFrame("need", "feeling", 55);
  const decision = wordFrame("need", "decision", 75);
  const st = prog(frame, feeling + 8, feeling + 18);
  return (
    <>
      <Title lines={[{ text: "What you need:" }]} size={120} at={0} />
      <Big top={500} size={190} color={C.gold} s={pop(frame, discipline - 4, fps, 10)} spacing={3}>
        Discipline.
      </Big>
      <div style={{ position: "absolute", top: 820, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, feeling - 6) * (1 - st * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 110, color: C.dim }}>
          NOT A FEELING
          <Strike w={640} p={st} />
        </div>
      </div>
      <Big top={1010} size={150} color={C.ink} s={pop(frame, decision - 4, fps)}>
        A decision.
      </Big>
      <Sfx at={discipline} name="impact" volume={0.4} />
      <Sfx at={decision} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 4. ROUTINE: even when ---------- */
export const RoutineScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { w: "five", c: "tired", f: [10, 30], icon: <DoorSunIcon size={120} />, t: "5:00 AM", sub: "EVEN WHEN TIRED" },
    { w: "train", c: "sore", f: [50, 70], icon: <DumbbellIcon size={120} />, t: "Train", sub: "EVEN WHEN SORE" },
    { w: "work", c: "watching", f: [90, 120], icon: <BriefcaseIcon size={120} />, t: "Work", sub: "EVEN WHEN UNSEEN" },
    { w: "bed", c: "stop", f: [140, 180], icon: <MoonIcon size={110} />, t: "Bed on time", sub: "EVEN WHEN RESTLESS" },
  ].map((r) => ({ ...r, at: wordFrame("routine", r.w, r.f[0]), done: wordFrame("routine", r.c, r.f[1]) }));
  return (
    <>
      <Title lines={[{ text: "Every day." }, { text: "No matter what.", color: C.gold }]} size={112} at={0} />
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 8, fps, 13);
        const c = prog(frame, r.done, r.done + 8);
        return (
          <div key={i} style={{ position: "absolute", top: 520 + i * 200, left: 70, width: 940, height: 180, borderRadius: 28, background: c > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)", border: `4px solid ${c > 0.5 ? C.gold : C.steel}`, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            <div style={{ width: 130, display: "flex", justifyContent: "center" }}>{r.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: display, fontSize: 80, lineHeight: 1, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.t}</div>
              <div style={{ fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.dim, marginTop: 6 }}>{r.sub}</div>
            </div>
            <CheckMark size={96} p={c} />
            <Sfx at={r.done} name="check" volume={0.3} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 5. CARE: doesn't care how you feel ---------- */
export const CareScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const raining = wordFrame("care", "raining", 60);
  const slept = wordFrame("care", "slept", 85);
  const works = wordFrame("care", "works", 130);
  const draw = interpolate(frame, [0, duration - 20], [0.15, 1], clamp);
  const N = 40;
  const feel = Array.from({ length: Math.round(N * draw) }).map((_, i) => `${90 + i * 23},${700 + Math.sin(i * 1.7) * 70 + Math.cos(i * 0.6) * 50}`);
  const disc = Array.from({ length: Math.round(N * draw) }).map((_, i) => `${90 + i * 23},${1230 - i * 5}`);
  return (
    <>
      <Swap a={<Title lines={[{ text: "It doesn't care" }, { text: "how you feel.", color: C.dim }]} size={112} at={0} />} b={<Title lines={[{ text: "That's why" }, { text: "it works.", color: C.gold }]} size={124} at={works - 4} />} t={fadeIn(frame, works - 4, 6)} />
      <div style={{ position: "absolute", top: 520, left: 90, fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.red }}>FEELINGS</div>
      <div style={{ position: "absolute", top: 940, left: 90, fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.gold }}>DISCIPLINE</div>
      <Stage>
        <line x1={90} y1={880} x2={990} y2={880} stroke={C.steel} strokeWidth={4} />
        <line x1={90} y1={1300} x2={990} y2={1300} stroke={C.steel} strokeWidth={4} />
        <polyline points={feel.join(" ")} fill="none" stroke={C.red} strokeWidth={8} strokeLinejoin="round" />
        <polyline points={disc.join(" ")} fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
      </Stage>
      <div style={{ position: "absolute", top: 560, right: 90, display: "flex", gap: 16 }}>
        <Chip s={pop(frame, raining - 4, fps, 12)} color={C.dim}>
          Raining
        </Chip>
        <Chip s={pop(frame, slept - 4, fps, 12)} color={C.dim}>
          Slept badly
        </Chip>
      </div>
      <Sfx at={works} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 6. ANCHOR: routine keeps you standing ---------- */
export const AnchorScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const broken = wordFrame("anchor", "broken", 30);
  const mess = wordFrame("anchor", "mess", 55);
  const anchor = wordFrame("anchor", "anchor", 90);
  const standing = wordFrame("anchor", "standing", 120);
  const shaking = wordFrame("anchor", "shaking", 145);
  const quake = frame > shaking - 10 ? 1 : 0.35;
  const sx = (k: number) => Math.sin(frame * 1.7 + k) * 10 * quake;
  return (
    <>
      <Title lines={[{ text: "Routine is" }, { text: "your anchor.", color: C.gold }]} size={124} at={anchor - 20} />
      <div style={{ position: "absolute", top: 520, left: 70, transform: `translate(${sx(1)}px, ${sx(2) / 2}px) rotate(${sx(3) / 3}deg)` }}>
        <Chip s={pop(frame, broken - 4, fps, 12)} color={C.red} size={60}>
          Broken mind
        </Chip>
      </div>
      <div style={{ position: "absolute", top: 640, right: 70, transform: `translate(${sx(4)}px, ${sx(5) / 2}px) rotate(${sx(6) / 3}deg)` }}>
        <Chip s={pop(frame, mess - 4, fps, 12)} color={C.red} size={60}>
          Messy life
        </Chip>
      </div>
      <div style={{ position: "absolute", top: 700, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${pop(frame, anchor - 4, fps)})` }}>
        <AnchorIcon size={300} />
      </div>
      <Stage>
        {[0, 1].map((k) => {
          const pts = Array.from({ length: 30 }).map((_, i) => `${i * 38},${1110 + k * 40 + Math.sin(i / 2 + frame / (6 - k)) * 18 * (1 + quake)}`);
          return <polyline key={k} points={pts.join(" ")} fill="none" stroke="#3E5C7A" strokeWidth={8} opacity={0.6 - k * 0.2} />;
        })}
        <line x1={300} y1={1330} x2={780} y2={1330} stroke={C.gold} strokeWidth={6} opacity={0.7} />
        <Figure pose={POSES.stand} x={540} ground={1328} scale={0.55} color={C.gold} back={C.goldDark} glow={frame > standing ? "rgba(232,176,75,0.6)" : undefined} />
      </Stage>
      <Sfx at={anchor} name="check" volume={0.4} />
      <Sfx at={shaking - 10} name="whoosh" volume={0.3} />
    </>
  );
};

/* ---------- 7. OUTRO: a promise you keep ---------- */
export const OutroScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const ready = wordFrame("outro", "ready", 30);
  const promise = wordFrame("outro", "promise", 70);
  const keep = wordFrame("outro", "keep", 110);
  const st = prog(frame, ready + 6, ready + 16);
  const filled = Math.floor(interpolate(frame, [keep - 6, duration - 20], [0, 30], clamp));
  return (
    <>
      <Title lines={[{ text: "You rise" }, { text: "on a promise.", color: C.gold }]} size={118} at={promise - 20} />
      <div style={{ position: "absolute", top: 530, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, ready - 8) * (1 - st * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 80, color: C.dim }}>
          NOT WHEN YOU FEEL READY
          <Strike w={760} p={st} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 660, left: 190, width: 700, height: 200, background: "#EFE8DA", borderRadius: 14, boxShadow: "0 20px 40px rgba(0,0,0,0.5)", padding: "20px 40px", transform: `rotate(-2deg) scale(${pop(frame, promise - 4, fps)})` }}>
        <div style={{ fontFamily: display, fontSize: 64, color: C.bg }}>I PROMISE MYSELF</div>
        <svg width={620} height={70}>
          <path d={`M10 50 C 80 ${10}, 120 70, 190 30 S 300 60, ${190 + 200 * prog(frame, promise, promise + 20)} 34`} fill="none" stroke={C.bg} strokeWidth={5} strokeLinecap="round" />
          <line x1={10} y1={62} x2={600} y2={62} stroke={C.ash} strokeWidth={3} />
        </svg>
      </div>
      <div style={{ position: "absolute", top: 910, left: 115, width: 850, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12 }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} style={{ height: 72, borderRadius: 14, border: `3px solid ${i < filled ? C.gold : C.steel}`, background: i < filled ? "rgba(232,176,75,0.18)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", opacity: fadeIn(frame, keep - 20) }}>
            {i < filled && <CheckMark size={52} p={1} />}
          </div>
        ))}
      </div>
      <Big top={1200} size={100} color={C.gold} s={pop(frame, keep + 10, fps, 16)}>
        Every single day
      </Big>
      <Sfx at={promise} name="check" volume={0.3} />
      <Sfx at={keep} name="check" volume={0.25} />
    </>
  );
};
