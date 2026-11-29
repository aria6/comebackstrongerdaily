import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES, runPose } from "../components/Figure";
import { CheckMark, DoorSunIcon, DumbbellIcon, MoonIcon, PhoneIcon, Strike, TagIcon, XMark } from "../components/Icons";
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

/** Ular mamba bergaya (garis S emas yang tergambar) */
const Snake: React.FC<{ p: number; x: number; y: number; s?: number }> = ({ p, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-260 120 C -180 -40, -60 220, 20 60 S 200 -80, 240 -20"
      fill="none"
      stroke={C.gold}
      strokeWidth={34}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - p}
    />
    <g opacity={p > 0.95 ? 1 : 0} transform="translate(240 -20) rotate(-30)">
      <ellipse cx={30} cy={0} rx={52} ry={30} fill={C.gold} />
      <circle cx={48} cy={-10} r={6} fill={C.bg} />
      <path d="M80 0 L112 -8 M80 0 L112 8" stroke={C.red} strokeWidth={5} strokeLinecap="round" />
    </g>
  </g>
);

const Ball: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 40, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#D9772B" />
    <line x1={-r} y1={0} x2={r} y2={0} stroke={C.bg} strokeWidth={4} />
    <line x1={0} y1={-r} x2={0} y2={r} stroke={C.bg} strokeWidth={4} />
    <path d={`M${-r * 0.7} ${-r * 0.7} Q0 0 ${-r * 0.7} ${r * 0.7}`} fill="none" stroke={C.bg} strokeWidth={4} />
    <path d={`M${r * 0.7} ${-r * 0.7} Q0 0 ${r * 0.7} ${r * 0.7}`} fill="none" stroke={C.bg} strokeWidth={4} />
  </g>
);

/** Baris checklist */
const Row: React.FC<{ top: number; s: number; c: number; icon: React.ReactNode; t: string; h?: number }> = ({ top, s, c, icon, t, h = 170 }) => (
  <div style={{ position: "absolute", top, left: 70, width: 940, height: h, borderRadius: 28, background: c > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)", border: `4px solid ${c > 0.5 ? C.gold : C.steel}`, display: "flex", alignItems: "center", gap: 28, padding: "0 34px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
    <div style={{ width: 130, display: "flex", justifyContent: "center" }}>{icon}</div>
    <div style={{ flex: 1, fontFamily: display, fontSize: 72, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{t}</div>
    <CheckMark size={88} p={c} />
  </div>
);

/* ---------- 1. HOOK: the Mamba Mentality ---------- */
export const HookScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const mamba = wordFrame("hook", "mamba", 50);
  const book = wordFrame("hook", "book", 100);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 46, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, 0) }}>
        KOBE BRYANT
      </div>
      <Big top={320} size={170} color={C.ink} s={pop(frame, mamba - 4, fps)}>
        Mamba
      </Big>
      <Big top={490} size={150} color={C.gold} s={pop(frame, mamba + 6, fps)}>
        Mentality.
      </Big>
      <Stage>
        <Snake p={prog(frame, 6, mamba + 10)} x={540} y={960} s={1.4} />
      </Stage>
      <div style={{ position: "absolute", top: 1220, width: "100%", display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: display, fontSize: 52, color: C.gold, border: `5px solid ${C.gold}`, borderRadius: 22, padding: "4px 24px", transform: `scale(${pop(frame, book - 4, fps, 12)})`, background: "rgba(11,11,13,0.7)" }}>
          HE WROTE THE BOOK ON IT
        </div>
      </div>
      <Sfx at={mamba} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 2. MEANING: 4 a.m., more than the next guy, trust the work ---------- */
export const MeaningScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const four = wordFrame("meaning", "four", 25);
  const more = wordFrame("meaning", "more", 55);
  const trusting = wordFrame("meaning", "trusting", 95);
  const run = fadeIn(frame, four, 10);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: display, fontSize: 200, lineHeight: 1, color: C.gold, letterSpacing: 4, transform: `scale(${pop(frame, four - 6, fps)})` }}>4:00 AM</div>
      <div style={{ position: "absolute", top: 470, right: 120, opacity: fadeIn(frame, four) }}>
        <MoonIcon size={120} />
      </div>
      <Stage>
        <line x1={40} y1={800} x2={1040} y2={800} stroke={C.steel} strokeWidth={6} />
        <Figure pose={mix(POSES.stand, runPose(frame / 3.2), run)} x={540} ground={798} scale={0.62} color={C.gold} back={C.goldDark} />
      </Stage>
      <Row top={840} s={pop(frame, four, fps, 13)} c={prog(frame, four + 14, four + 22)} icon={<MoonIcon size={110} />} t="4 a.m. workouts" />
      <Row top={1030} s={pop(frame, more - 8, fps, 13)} c={prog(frame, more + 10, more + 18)} icon={<DumbbellIcon size={120} />} t="More than the next" />
      <Row top={1220} s={pop(frame, trusting - 8, fps, 13)} c={prog(frame, trusting + 10, trusting + 18)} icon={<CheckMark size={100} p={1} />} t="Trust the work" />
      <Sfx at={four - 6} name="tick" volume={0.35} />
    </>
  );
};

/* ---------- 3. WORK: not talent, not luck ---------- */
export const WorkScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const talent = wordFrame("work", "talent", 5);
  const luck = wordFrame("work", "luck", 25);
  const work = wordFrame("work", "work", 45);
  const cards = [
    { t: "Talent", at: talent, bad: true },
    { t: "Luck", at: luck, bad: true },
    { t: "Work", at: work, bad: false },
  ];
  return (
    <>
      <Title lines={[{ text: "What it" }, { text: "really takes.", color: C.gold }]} size={118} at={0} />
      {cards.map((c, i) => {
        const s = pop(frame, c.at - 6, fps, 12);
        const x = c.bad ? prog(frame, c.at + 6, c.at + 16) : 0;
        return (
          <div key={c.t} style={{ position: "absolute", top: 520 + i * 270, left: 140, width: 800, height: 230, borderRadius: 30, background: c.bad ? "rgba(43,43,49,0.8)" : "rgba(232,176,75,0.15)", border: `5px solid ${c.bad ? C.steel : C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: Math.min(1, s * 1.5) * (1 - x * 0.4), transform: `scale(${0.85 + 0.15 * s})` }}>
            <div style={{ position: "relative", fontFamily: display, fontSize: c.bad ? 130 : 170, color: c.bad ? C.dim : C.gold, textTransform: "uppercase" }}>
              {c.t}
              {c.bad && <Strike w={c.t.length * 66} p={x} />}
            </div>
            <Sfx at={c.bad ? c.at + 6 : c.at} name={c.bad ? "whoosh" : "impact"} volume={c.bad ? 0.25 : 0.4} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 4. COMEBACK: same 24 hours ---------- */
export const ComebackScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const money = wordFrame("comeback", "money", 50);
  const connections = wordFrame("comeback", "connections", 85);
  const same = wordFrame("comeback", "same", 120);
  const items = [
    { t: "Money", at: money },
    { t: "Connections", at: connections },
  ];
  const hrs = interpolate(frame, [same, duration], [0, 1], clamp);
  return (
    <>
      <Title lines={[{ text: "Your" }, { text: "comeback.", color: C.gold }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center", gap: 30 }}>
        {items.map((it) => {
          const s = pop(frame, it.at - 6, fps, 12);
          return (
            <div key={it.t} style={{ position: "relative", width: 440, height: 220, borderRadius: 28, background: "rgba(43,43,49,0.8)", border: `4px solid ${C.steel}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${s})`, opacity: Math.min(1, s * 1.5) }}>
              <div style={{ fontFamily: body, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.dim }}>NO</div>
              <div style={{ fontFamily: display, fontSize: 80, color: C.ink, textTransform: "uppercase" }}>{it.t}</div>
              <div style={{ position: "absolute", top: 10, left: 120 }}>
                <XMark size={200} p={prog(frame, it.at + 6, it.at + 16)} />
              </div>
            </div>
          );
        })}
      </div>
      <Stage>
        <g opacity={fadeIn(frame, same - 6)} transform={`translate(540 1060) scale(${pop(frame, same - 6, fps)})`}>
          <circle r={230} fill="none" stroke={C.steel} strokeWidth={26} />
          <circle r={230} fill="none" stroke={C.gold} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - hrs} transform="rotate(-90)" />
          <text y={30} textAnchor="middle" fontFamily={display} fontSize={150} fill={C.gold}>
            24
          </text>
          <text y={100} textAnchor="middle" fontFamily={display} fontSize={56} fill={C.ink}>
            HOURS
          </text>
        </g>
      </Stage>
      <Sfx at={same} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 5. APPLY: one more ---------- */
export const ApplyScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { w: "doubt", f: 50, icon: <DoorSunIcon size={110} />, t: "Up before the doubt" },
    { w: "call", f: 85, icon: <PhoneIcon size={120} rings={0} />, t: "One more call" },
    { w: "offer", f: 115, icon: <TagIcon size={110} color={C.gold} />, t: "One more offer" },
    { w: "set", f: 150, icon: <DumbbellIcon size={120} />, t: "One more set" },
  ].map((r) => ({ ...r, at: wordFrame("apply", r.w, r.f) }));
  return (
    <>
      <Title lines={[{ text: "Bring it" }, { text: "to your life.", color: C.gold }]} size={118} at={0} />
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <Row top={505 + i * 205} s={pop(frame, r.at - 10, fps, 13)} c={prog(frame, r.at + 2, r.at + 10)} icon={r.icon} t={r.t} h={180} />
          <Sfx at={r.at + 2} name="check" volume={0.3} />
        </React.Fragment>
      ))}
    </>
  );
};

/* ---------- 6. NOBODY: they only see the results ---------- */
export const NobodyScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const results = wordFrame("nobody", "results", 80);
  const shot = prog(frame, results - 24, results);
  const bx = interpolate(shot, [0, 1], [420, 760]);
  const by = 1080 - Math.sin(shot * Math.PI) * 380 - shot * 280;
  const light = fadeIn(frame, 0, 14);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Nobody" }, { text: "watches.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "They see" }, { text: "results.", color: C.gold }]} size={124} at={results - 4} />} t={fadeIn(frame, results - 4, 6)} />
      <Stage>
        <defs>
          <linearGradient id="gymlight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.gold} stopOpacity={0.04} />
            <stop offset="1" stopColor={C.gold} stopOpacity={0.28} />
          </linearGradient>
        </defs>
        <path d="M440 500 L560 500 L760 1330 L180 1330 Z" fill="url(#gymlight)" opacity={light} />
        {/* ring basket */}
        <rect x={830} y={620} width={20} height={710} fill={C.steel} />
        <rect x={700} y={560} width={200} height={140} rx={8} fill="none" stroke={C.bone} strokeWidth={8} />
        <line x1={690} y1={740} x2={820} y2={740} stroke={C.dawn} strokeWidth={10} />
        <path d="M700 744 L720 820 L790 820 L810 744" fill="none" stroke={C.bone} strokeWidth={4} opacity={0.7} />
        <line x1={40} y1={1330} x2={1040} y2={1330} stroke={C.steel} strokeWidth={6} />
        <Figure pose={shot > 0 ? { ...POSES.stand, armF: [160 - shot * 20, 10], armB: [150, 20] } : { ...POSES.stand, armF: [100, 60], armB: [90, 60] }} x={330} ground={1328} scale={1.0} color={frame > results ? C.gold : C.bone} back={frame > results ? C.goldDark : C.boneDark} />
        <Ball x={shot > 0 ? bx : 430 + Math.sin(frame / 4) * 6} y={shot > 0 ? by : 1000} rot={frame * 8} />
      </Stage>
      <Sfx at={results} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 7. OUTRO: your 4 a.m. starts now ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const sleeps = wordFrame("outro", "sleeps", 50);
  const build = wordFrame("outro", "build", 70);
  const mamba = wordFrame("outro", "mamba", 110);
  const lit = prog(frame, build - 4, build + 10);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Your 4 a.m." }, { text: "starts now.", color: C.gold }]} size={118} at={0} />} b={<Title lines={[{ text: "Mamba" }, { text: "Mentality.", color: C.gold }]} size={124} at={mamba - 4} />} t={fadeIn(frame, mamba - 4, 10)} />
      <Stage>
        {/* kota yang tidur, satu jendela menyala */}
        {[
          { x: 60, w: 160, h: 520 },
          { x: 240, w: 200, h: 680 },
          { x: 460, w: 180, h: 760 },
          { x: 660, w: 170, h: 600 },
          { x: 850, w: 170, h: 460 },
        ].map((b, i) => (
          <g key={i} opacity={fadeIn(frame, 0, 12)}>
            <rect x={b.x} y={1330 - b.h} width={b.w} height={b.h} fill="#141418" />
            {Array.from({ length: Math.floor(b.h / 90) }).map((_, r) =>
              [0, 1].map((cIdx) => {
                const isYou = i === 2 && r === 3 && cIdx === 1;
                return (
                  <rect key={`${r}-${cIdx}`} x={b.x + 26 + cIdx * (b.w / 2)} y={1330 - b.h + 30 + r * 90} width={b.w / 2 - 50} height={46} fill={isYou ? C.gold : "#22222A"} opacity={isYou ? 0.3 + 0.7 * lit : frame > sleeps ? 0.5 : 0.9} style={isYou && lit > 0.5 ? { filter: `drop-shadow(0 0 20px ${C.gold})` } : undefined} />
                );
              }),
            )}
          </g>
        ))}
        <line x1={0} y1={1330} x2={1080} y2={1330} stroke={C.gold} strokeWidth={6} opacity={0.6} />
      </Stage>
      <div style={{ position: "absolute", top: 1360, left: 470, width: 340, fontFamily: body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: C.gold, opacity: lit }}>YOU, BUILDING</div>
      <Sfx at={build} name="check" volume={0.3} />
    </>
  );
};
