import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES } from "../components/Figure";
import { BillIcon, BubbleIcon, CheckMark, DumbbellIcon, HeartIcon, Hourglass, MegaphoneIcon, MuteIcon, PhoneIcon, Strike, XMark } from "../components/Icons";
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

/** Baris ikon + teks, bisa dicoret / dicentang / di-X */
const Row: React.FC<{ top: number; s: number; icon: React.ReactNode; title: string; sub?: string; strike?: number; x?: number; check?: number; h?: number }> = ({ top, s, icon, title, sub, strike = 0, x, check, h = 220 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 70,
      width: 940,
      height: h,
      borderRadius: 28,
      background: check !== undefined && check > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)",
      border: `4px solid ${check !== undefined && check > 0.5 ? C.gold : C.steel}`,
      display: "flex",
      alignItems: "center",
      gap: 30,
      padding: "0 36px",
      opacity: Math.min(1, s * 1.4) * (1 - strike * 0.35),
      transform: `translateX(${(1 - s) * 140}px)`,
    }}
  >
    <div style={{ position: "relative", width: 150, height: 150, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {icon}
      {x !== undefined && (
        <div style={{ position: "absolute", inset: 0 }}>
          <XMark size={150} p={x} />
        </div>
      )}
    </div>
    <div style={{ flex: 1, position: "relative" }}>
      {sub && <div style={{ fontFamily: body, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.gold }}>{sub}</div>}
      <div style={{ position: "relative", display: "inline-block", fontFamily: display, fontSize: 74, lineHeight: 1.05, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>
        {title}
        {strike > 0 && <Strike w={title.length * 31} p={strike} />}
      </div>
    </div>
    {check !== undefined && <CheckMark size={90} p={check} />}
  </div>
);

/* ---------- 1. STOP: sad story, quotes, waiting for pity ---------- */
export const StopScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const telling = wordFrame("stop", "telling", 5);
  const posting = wordFrame("stop", "posting", 50);
  const waiting = wordFrame("stop", "waiting", 85);
  const rows = [
    { at: telling, icon: <BubbleIcon size={150} t={frame} />, t: "Your sad story" },
    { at: posting, icon: <PhoneIcon size={160} rings={0.5} />, t: "Quotes about pain" },
    { at: waiting, icon: <Hourglass size={150} p={(frame % 60) / 60} />, t: "Waiting for pity" },
  ];
  return (
    <>
      <Title lines={[{ text: "Stop.", color: C.red }]} size={170} at={0} />
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <Row top={510 + i * 260} s={pop(frame, r.at - 6, fps, 13)} icon={r.icon} title={r.t} strike={prog(frame, r.at + 22, r.at + 32)} />
          <Sfx at={r.at + 22} name="whoosh" volume={0.25} />
        </React.Fragment>
      ))}
    </>
  );
};

/* ---------- 2. PITY: won't pay, won't build, won't change ---------- */
export const PityScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { w: "bills", f: 25, icon: <BillIcon size={140} />, sub: "PITY", t: "Won't pay bills" },
    { w: "body", f: 60, icon: <DumbbellIcon size={140} />, sub: "SYMPATHY", t: "Won't build you" },
    { w: "life", f: 95, icon: <HeartIcon size={140} />, sub: "LIKES", t: "Won't change life" },
  ].map((r) => ({ ...r, at: wordFrame("pity", r.w, r.f) }));
  return (
    <>
      <Title lines={[{ text: "Pity" }, { text: "doesn't pay.", color: C.red }]} size={124} at={0} />
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <Row top={510 + i * 260} s={pop(frame, r.at - 14, fps, 13)} icon={r.icon} sub={r.sub} title={r.t} x={prog(frame, r.at, r.at + 10)} />
          <Sfx at={r.at} name="impact" volume={0.3} />
        </React.Fragment>
      ))}
    </>
  );
};

/* ---------- 3. NOBODY: nobody is coming, save yourself ---------- */
export const NobodyScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const saving = wordFrame("nobody", "saving", 120);
  const rise = prog(frame, saving - 8, saving + 20);
  const pose = rise < 0.5 ? mix(POSES.slump, POSES.kneel, rise * 2) : mix(POSES.kneel, POSES.stand, (rise - 0.5) * 2);
  const gold = rise > 0.7;
  return (
    <>
      <Swap a={<Title lines={[{ text: "Nobody" }, { text: "is coming.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "Save" }, { text: "yourself.", color: C.gold }]} size={124} at={saving - 6} />} t={fadeIn(frame, saving - 6, 6)} />
      <Stage>
        <defs>
          <linearGradient id="doorlight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.bone} stopOpacity={0.5} />
            <stop offset="1" stopColor={C.bone} stopOpacity={0.12} />
          </linearGradient>
        </defs>
        <rect x={560} y={540} width={300} height={560} fill="url(#doorlight)" opacity={fadeIn(frame, 0, 14)} />
        <rect x={560} y={540} width={300} height={560} fill="none" stroke={C.steel} strokeWidth={14} />
        <path d="M560 540 L470 580 L470 1140 L560 1100 Z" fill={C.steel} />
        <path d="M560 1100 L860 1100 L1000 1330 L420 1330 Z" fill={C.bone} opacity={0.06} />
        <line x1={40} y1={1330} x2={1040} y2={1330} stroke={gold ? C.gold : C.steel} strokeWidth={6} />
        <Figure pose={pose} x={260} ground={1328} scale={0.9} color={gold ? C.gold : C.bone} back={gold ? C.goldDark : C.boneDark} glow={gold ? "rgba(232,176,75,0.55)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 1160, left: 560, width: 300, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: C.dim, opacity: fadeIn(frame, 10) * (1 - rise) }}>EMPTY</div>
      <Sfx at={saving} name="rise" volume={0.3} />
    </>
  );
};

/* ---------- 4. SILENCE: go quiet ---------- */
export const SilenceScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const quiet = wordFrame("silence", "quiet", 25);
  const rows = [
    { w: "work", f: 45, t: "Work" },
    { w: "train", f: 75, t: "Train" },
    { w: "rebuild", f: 105, t: "Rebuild" },
  ].map((r) => ({ ...r, at: wordFrame("silence", r.w, r.f) }));
  return (
    <>
      <Title lines={[{ text: "Go quiet.", color: C.gold }]} size={150} at={quiet - 6} />
      <div style={{ position: "absolute", top: 480, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${pop(frame, quiet - 4, fps)})` }}>
        <MuteIcon size={280} p={prog(frame, quiet + 2, quiet + 12)} />
      </div>
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 6, fps, 13);
        const c = prog(frame, r.at + 6, r.at + 14);
        return (
          <div key={r.t} style={{ position: "absolute", top: 800 + i * 175, left: 120, width: 840, height: 150, borderRadius: 26, border: `4px solid ${c > 0.5 ? C.gold : C.steel}`, background: c > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            <div style={{ fontFamily: display, fontSize: 80, color: C.ink, textTransform: "uppercase" }}>
              {r.t} <span style={{ color: C.dim, fontSize: 60 }}>IN SILENCE</span>
            </div>
            <CheckMark size={84} p={c} />
            <Sfx at={r.at + 6} name="check" volume={0.3} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 5. TALK: let them talk, you work ---------- */
export const TalkScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const done = wordFrame("talk", "done", 25);
  const talk = wordFrame("talk", "talk", 45);
  const work = wordFrame("talk", "work", 90);
  const bob = (1 - Math.cos(frame / 8)) / 2;
  const says = [
    { t: "HE'S DONE.", at: done, top: 520, left: 70, rot: -4 },
    { t: "IT'S OVER.", at: talk, top: 660, left: 110, rot: 3 },
    { t: "POOR GUY.", at: talk + 12, top: 800, left: 60, rot: -2 },
  ];
  return (
    <>
      <Swap a={<Title lines={[{ text: "Let them" }, { text: "talk.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "You" }, { text: "work.", color: C.gold }]} size={124} at={work - 4} />} t={fadeIn(frame, work - 4, 6)} />
      {says.map((b) => (
        <div key={b.t} style={{ position: "absolute", top: b.top, left: b.left, padding: "14px 30px", borderRadius: 28, background: C.ink, fontFamily: display, fontSize: 60, color: C.bg, transform: `scale(${pop(frame, b.at - 4, fps, 12)}) rotate(${b.rot}deg)`, opacity: frame > work ? 0.45 : 1 }}>
          {b.t}
        </div>
      ))}
      <Stage>
        <line x1={40} y1={1330} x2={1040} y2={1330} stroke={C.steel} strokeWidth={6} />
        {[110, 230].map((x, i) => (
          <Figure key={i} pose={i ? { ...POSES.stand, armF: [40, 60] } : POSES.stand} x={x} ground={1328} scale={0.55} color={C.ash} back={C.steel} opacity={0.8} />
        ))}
        <Figure pose={mix(POSES.pushup, POSES.pushdown, bob)} x={700} ground={1328} scale={1.0} color={frame > work ? C.gold : C.bone} back={frame > work ? C.goldDark : C.boneDark} glow={frame > work ? "rgba(232,176,75,0.5)" : undefined} />
      </Stage>
      <Sfx at={done - 4} name="tick" volume={0.3} />
      <Sfx at={work} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 6. RESULTS: no announcement ---------- */
export const ResultsScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const announce = wordFrame("results", "announce", 15);
  const posts = wordFrame("results", "posts", 45);
  const promises = wordFrame("results", "promises", 60);
  const results = wordFrame("results", "results", 90);
  const grow = interpolate(frame, [results - 6, duration - 10], [0, 1], clamp);
  const bars = [0.25, 0.4, 0.55, 0.75, 1];
  return (
    <>
      <Swap a={<Title lines={[{ text: "No" }, { text: "announcement.", color: C.dim }]} size={118} at={0} />} b={<Title lines={[{ text: "Let results" }, { text: "speak.", color: C.gold }]} size={124} at={results - 4} />} t={fadeIn(frame, results - 4, 6)} />
      <div style={{ position: "absolute", top: 500, left: 110, transform: `scale(${pop(frame, announce - 6, fps)})` }}>
        <div style={{ position: "relative" }}>
          <MegaphoneIcon size={260} />
          <div style={{ position: "absolute", top: 20, left: 20 }}>
            <XMark size={220} p={prog(frame, announce + 4, announce + 16)} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 540, left: 470, display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start" }}>
        <Chip s={pop(frame, posts - 4, fps, 12)} color={C.red} size={66}>
          No posts
        </Chip>
        <Chip s={pop(frame, promises - 4, fps, 12)} color={C.red} size={66}>
          No promises
        </Chip>
      </div>
      <Stage>
        <line x1={120} y1={1330} x2={960} y2={1330} stroke={C.gold} strokeWidth={6} opacity={0.7} />
        {bars.map((b, i) => {
          const g = interpolate(grow, [i * 0.12, i * 0.12 + 0.5], [0, 1], clamp);
          const h = 440 * b * g;
          return <rect key={i} x={160 + i * 160} y={1330 - h} width={110} height={h} rx={10} fill={i === bars.length - 1 ? C.gold : C.goldDark} />;
        })}
      </Stage>
      <Sfx at={announce + 4} name="impact" volume={0.3} />
      <Sfx at={results} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 7. SIX: six months from now ---------- */
export const SixScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const wonder = wordFrame("six", "wonder", 60);
  const chips = [
    { t: "Stronger", w: "stronger", f: 110 },
    { t: "Calmer", w: "calmer", f: 125 },
    { t: "Richer", w: "richer", f: 140 },
  ].map((c) => ({ ...c, at: wordFrame("six", c.w, c.f) }));
  const explain = wordFrame("six", "explain", 180);
  const glow = prog(frame, 10, 40);
  return (
    <>
      <Title lines={[{ text: "6 months" }, { text: "later.", color: C.gold }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 510, left: 80, padding: "14px 30px", borderRadius: 28, background: C.ink, fontFamily: display, fontSize: 60, color: C.bg, transform: `scale(${pop(frame, wonder - 4, fps, 12)}) rotate(-4deg)` }}>WHAT HAPPENED?</div>
      <Stage>
        <line x1={60} y1={1100} x2={1020} y2={1100} stroke={C.steel} strokeWidth={6} />
        <Figure pose={POSES.slump} x={260} ground={1098} scale={0.75} color={C.ash} back={C.steel} opacity={0.6} />
        <Figure pose={POSES.fist} x={740} ground={1098} scale={0.75 + 0.2 * glow} color={C.gold} back={C.goldDark} glow={`rgba(240,138,60,${0.6 * glow})`} />
      </Stage>
      <div style={{ position: "absolute", top: 1115, left: 160, width: 200, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: C.ash }}>THEN</div>
      <div style={{ position: "absolute", top: 1115, left: 640, width: 200, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: C.gold }}>NOW</div>
      <div style={{ position: "absolute", top: 1180, width: "100%", display: "flex", justifyContent: "center", gap: 18 }}>
        {chips.map((c) => (
          <Chip key={c.t} s={pop(frame, c.at - 4, fps, 12)} size={60}>
            {c.t}
          </Chip>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1300, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.dim, opacity: fadeIn(frame, explain - 4) }}>NO EXPLANATION NEEDED</div>
      {chips.map((c) => (
        <Sfx key={c.t} at={c.at - 4} name="check" volume={0.3} />
      ))}
    </>
  );
};

/* ---------- 8. OUTRO: close the app, go to work ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const silence = wordFrame("outro", "silence", 10);
  const loudest = wordFrame("outro", "loudest", 35);
  const phone = wordFrame("outro", "phone", 80);
  const close = wordFrame("outro", "close", 100);
  const work = wordFrame("outro", "work", 130);
  const down = prog(frame, phone - 4, phone + 16);
  const off = prog(frame, close - 2, close + 8);
  return (
    <>
      <Big top={260} size={110} color={C.dim} s={pop(frame, silence - 4, fps)}>
        Silence today
      </Big>
      <Big top={390} size={86} color={C.gold} s={pop(frame, loudest - 4, fps)}>
        Loudest answer tomorrow
      </Big>
      <Stage>
        <rect x={140} y={1180} width={800} height={30} rx={12} fill="#4A3A28" />
      </Stage>
      <div style={{ position: "absolute", top: 560 + down * 100, left: 540 - 140, width: 280, height: 520, transformOrigin: "center bottom", transform: `perspective(900px) rotateX(${down * 62}deg)` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 40, background: "#0E0E10", border: `10px solid ${C.ash}`, padding: 16 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 24, background: off > 0.5 ? "#050505" : `linear-gradient(180deg, ${C.steel}, #1E1E24)`, display: "flex", flexDirection: "column", gap: 14, padding: 18, opacity: 1 - off * 0.5 }}>
            {off < 0.5 &&
              [0, 1, 2, 3].map((k) => (
                <div key={k} style={{ height: 70, borderRadius: 12, background: C.ash, opacity: 0.6 - k * 0.1 }} />
              ))}
          </div>
        </div>
      </div>
      <Big top={640} size={170} color={C.gold} s={pop(frame, work - 10, fps, 16)} spacing={3}>
        Go to work.
      </Big>
      <Sfx at={close} name="check" volume={0.25} />
    </>
  );
};
