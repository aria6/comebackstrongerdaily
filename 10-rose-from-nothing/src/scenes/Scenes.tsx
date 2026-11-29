import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { chain, Figure, mix, POSES } from "../components/Figure";
import { Clock, HeartIcon, RepeatIcon, Strike, XMark } from "../components/Icons";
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

/** Baris ikon + judul + sub, opsional tanda X */
const Row: React.FC<{ top: number; s: number; icon: React.ReactNode; title: string; sub?: string; x?: number; h?: number }> = ({ top, s, icon, title, sub, x, h = 230 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 70,
      width: 940,
      height: h,
      borderRadius: 28,
      background: "rgba(43,43,49,0.8)",
      border: `4px solid ${x !== undefined ? C.steel : C.gold}`,
      display: "flex",
      alignItems: "center",
      gap: 32,
      padding: "0 36px",
      opacity: Math.min(1, s * 1.4),
      transform: `translateX(${(1 - s) * 140}px)`,
    }}
  >
    <div style={{ position: "relative", width: 170, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {icon}
      {x !== undefined && (
        <div style={{ position: "absolute", inset: 0 }}>
          <XMark size={170} p={x} />
        </div>
      )}
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: display, fontSize: 84, lineHeight: 1, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{title}</div>
      {sub && <div style={{ fontFamily: body, fontWeight: 700, fontSize: 36, letterSpacing: 5, color: C.dim, marginTop: 8 }}>{sub}</div>}
    </div>
  </div>
);

/* ---------- 1. DANGEROUS: the man who got back up ---------- */
export const DangerousScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const never = wordFrame("dangerous", "never", 40);
  const lost = wordFrame("dangerous", "lost", 90);
  const got = wordFrame("dangerous", "got", 120);
  const rise = prog(frame, got - 4, got + 40);
  const pose = chain(
    [
      [0, POSES.lying],
      [0.3, POSES.pushup],
      [0.55, POSES.kneel],
      [0.8, POSES.stand],
      [1, POSES.fist],
    ],
    rise,
  );
  const gold = rise > 0.7;
  return (
    <>
      <Title lines={[{ text: "More" }, { text: "dangerous.", color: C.red }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 560, left: 90 }}>
        <Chip s={pop(frame, never - 4, fps, 12)} color={C.dim} size={60}>
          Never fell
        </Chip>
      </div>
      <div style={{ position: "absolute", top: 560, right: 90 }}>
        <Chip s={pop(frame, lost - 4, fps, 12)} size={60}>
          Fell. Rose.
        </Chip>
      </div>
      <Stage>
        <line x1={40} y1={1300} x2={1040} y2={1300} stroke={gold ? C.gold : C.steel} strokeWidth={6} />
        <Figure pose={POSES.stand} x={250} ground={1298} scale={0.85} color={C.ash} back={C.steel} opacity={fadeIn(frame, never - 6)} />
        <Figure pose={pose} x={760} ground={1298} scale={0.95} color={gold ? C.gold : C.bone} back={gold ? C.goldDark : C.boneDark} opacity={fadeIn(frame, lost - 10)} glow={gold ? "rgba(240,138,60,0.7)" : undefined} />
      </Stage>
      <Sfx at={got} name="rise" volume={0.35} />
    </>
  );
};

/* ---------- 2. KNOWS: rock bottom, who stays, money vs trust ---------- */
export const KnowsScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const bottom = wordFrame("knows", "bottom", 20);
  const stays = wordFrame("knows", "stays", 70);
  const leaves = wordFrame("knows", "leaves", 85);
  const money = wordFrame("knows", "money", 120);
  const trust = wordFrame("knows", "trust", 160);
  const drain = prog(frame, money, money + 15);
  const fill = interpolate(frame, [trust, trust + 120], [0, 0.6], clamp);
  return (
    <>
      <Title lines={[{ text: "He knows.", color: C.gold }]} size={150} at={0} />
      <Row
        top={490}
        s={pop(frame, bottom - 8, fps, 13)}
        icon={
          <svg width={170} height={170} viewBox="0 0 200 200">
            <path d="M20 60 L70 60 L70 180 L130 180 L130 60 L180 60" fill="none" stroke={C.bone} strokeWidth={12} strokeLinejoin="round" />
            <line x1={100} y1={20} x2={100} y2={130} stroke={C.red} strokeWidth={12} strokeLinecap="round" />
            <path d="M76 116 L100 150 L124 116 Z" fill={C.red} />
          </svg>
        }
        title="Rock bottom"
        sub="WHAT IT FEELS LIKE"
      />
      <Row
        top={750}
        s={pop(frame, stays - 8, fps, 13)}
        icon={
          <svg width={170} height={170} viewBox="0 0 170 170">
            <Figure pose={POSES.stand} x={50} ground={160} scale={0.32} color={C.gold} back={C.goldDark} />
            <Figure pose={POSES.walk} x={125 + prog(frame, leaves, leaves + 30) * 40} ground={160} scale={0.32} color={C.ash} back={C.steel} opacity={1 - prog(frame, leaves, leaves + 30) * 0.8} />
          </svg>
        }
        title="Who stays"
        sub="AND WHO LEAVES"
      />
      <Row
        top={1010}
        s={pop(frame, money - 8, fps, 13)}
        icon={
          <div style={{ width: 170, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ height: 30, borderRadius: 15, background: C.steel, overflow: "hidden" }}>
              <div style={{ width: `${100 * (1 - drain * 0.95)}%`, height: "100%", background: C.red }} />
            </div>
            <div style={{ height: 30, borderRadius: 15, background: C.steel, overflow: "hidden" }}>
              <div style={{ width: `${100 * (0.05 + fill)}%`, height: "100%", background: C.gold }} />
            </div>
          </div>
        }
        title="Money: fast"
        sub="TRUST: SLOW"
      />
      <Sfx at={bottom} name="impact" volume={0.3} />
      <Sfx at={leaves} name="whoosh" volume={0.25} />
    </>
  );
};

/* ---------- 3. DOESN'T: waste time, chase approval, repeat ---------- */
export const DoesntScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { w: "waste", f: 15, icon: <Clock size={150} t={frame * 0.4} />, t: "Waste time" },
    { w: "chase", f: 50, icon: <HeartIcon size={150} />, t: "Chase approval" },
    { w: "twice", f: 100, icon: <RepeatIcon size={150} />, t: "Same mistake twice" },
  ].map((r) => ({ ...r, at: wordFrame("doesnt", r.w, r.f) }));
  return (
    <>
      <Title lines={[{ text: "So he" }, { text: "doesn't...", color: C.dim }]} size={124} at={0} />
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <Row top={510 + i * 260} s={pop(frame, r.at - 10, fps, 13)} icon={r.icon} title={r.t} x={prog(frame, r.at + 4, r.at + 14)} />
          <Sfx at={r.at + 4} name="impact" volume={0.28} />
        </React.Fragment>
      ))}
    </>
  );
};

/* ---------- 4. SCAR: every loss sharpened him ---------- */
export const ScarScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const scar = wordFrame("scar", "scar", 10);
  const sharpened = wordFrame("scar", "sharpened", 50);
  const no = wordFrame("scar", "no", 75);
  const glint = prog(frame, sharpened - 2, sharpened + 24);
  const chips = [
    { t: "Scar", r: "Lesson", at: scar },
    { t: "Loss", r: "Edge", at: sharpened - 10 },
    { t: "No", r: "Hunger", at: no },
  ];
  return (
    <>
      <Title lines={[{ text: "Every loss" }, { text: "sharpened him.", color: C.gold }]} size={112} at={0} />
      <Stage>
        <g transform="translate(540 760) rotate(-30)">
          <rect x={-380} y={-26} width={150} height={52} rx={14} fill="#4A3A28" />
          <rect x={-240} y={-50} width={30} height={100} rx={8} fill={C.ash} />
          <path d="M-210 -40 L330 -40 L400 0 L330 40 L-210 40 Z" fill="#C9CCD3" />
          <path d="M-210 10 L330 10 L400 0 L330 40 L-210 40 Z" fill="#9EA3AD" />
          {[-120, 20, 160].map((x, i) => (
            <line key={i} x1={x} y1={-30} x2={x + 40} y2={30} stroke={glint > 0.5 ? C.gold : C.red} strokeWidth={6} opacity={0.8} />
          ))}
          <rect x={-210 + 610 * glint - 60} y={-40} width={60} height={80} fill="#FFFFFF" opacity={glint > 0 && glint < 1 ? 0.6 : 0} />
        </g>
        {glint > 0 &&
          glint < 1 &&
          Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI - Math.PI / 2;
            const r = 40 + glint * 160;
            const cx = 540 + Math.cos(-0.52) * (-210 + 610 * glint);
            const cy = 760 + Math.sin(-0.52) * (-210 + 610 * glint);
            return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={5} fill={C.gold} opacity={1 - glint} />;
          })}
      </Stage>
      <div style={{ position: "absolute", top: 1060, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        {chips.map((c) => {
          const s = pop(frame, c.at - 4, fps, 12);
          return (
            <div key={c.t} style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: display, fontSize: 64, textTransform: "uppercase", transform: `scale(${s})`, opacity: Math.min(1, s * 1.5) }}>
              <span style={{ color: C.dim, width: 200, textAlign: "right" }}>{c.t}</span>
              <svg width={70} height={40}>
                <line x1={4} y1={20} x2={50} y2={20} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
                <path d="M46 6 L66 20 L46 34 Z" fill={C.gold} />
              </svg>
              <span style={{ color: C.gold, width: 260 }}>{c.r}</span>
            </div>
          );
        })}
      </div>
      <Sfx at={sharpened} name="whoosh" volume={0.35} />
    </>
  );
};

/* ---------- 5. FORGED: not destroyed ---------- */
export const ForgedScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const bottom = wordFrame("forged", "bottom", 20);
  const destroyed = wordFrame("forged", "destroyed", 80);
  const forged = wordFrame("forged", "forged", 110);
  const st = prog(frame, destroyed + 6, destroyed + 16);
  const beat = 24;
  const ph = ((frame - 10) % beat) / beat;
  const angle = frame < 10 ? -60 : ph < 0.7 ? -60 + (ph / 0.7) * 60 : 0 - ((ph - 0.7) / 0.3) * 60;
  const hit = frame >= 10 && ph >= 0.68 && ph < 0.82;
  const hot = frame > forged ? 1 : 0.5;
  return (
    <>
      <Swap a={<Title lines={[{ text: "At the" }, { text: "bottom?", color: C.dim }]} size={124} at={bottom - 10} />} b={<Title lines={[{ text: "Forged.", color: C.gold }]} size={170} at={forged - 4} />} t={fadeIn(frame, forged - 4, 6)} />
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, destroyed - 6) * (1 - st * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 110, color: C.dim }}>
          NOT DESTROYED
          <Strike w={640} p={st} />
        </div>
      </div>
      <Stage>
        {/* landasan tempa */}
        <path d="M300 1060 L820 1060 Q860 1060 860 1090 L780 1110 L700 1110 L700 1240 L800 1300 L320 1300 L420 1240 L420 1110 L300 1100 Q260 1080 300 1060 Z" fill={C.steel} stroke={C.ash} strokeWidth={6} />
        {/* logam panas */}
        <rect x={430} y={1030} width={260} height={34} rx={10} fill={hot > 0.9 ? C.gold : C.dawn} style={{ filter: `drop-shadow(0 0 ${20 * hot}px ${C.dawn})` }} />
        {/* palu */}
        <g transform={`rotate(${angle} 840 1000)`}>
          <rect x={560} y={984} width={280} height={24} rx={10} fill="#6B5236" />
          <rect x={500} y={930} width={90} height={110} rx={12} fill={C.ash} />
        </g>
        {hit &&
          Array.from({ length: 14 }).map((_, i) => {
            const a = Math.PI + (i / 13) * Math.PI;
            const r = 60 + (i % 4) * 30;
            return <circle key={i} cx={545 + Math.cos(a) * r} cy={1030 + Math.sin(a) * r * 0.8} r={6} fill={C.gold} />;
          })}
      </Stage>
      <Sfx at={forged} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 6. PAIN: can't be broken the same way ---------- */
export const PainScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const building = wordFrame("pain", "building", 25);
  const chips = [
    { t: "Harder to fool", w: "fool", f: 140 },
    { t: "Harder to break", w: "break", f: 160 },
    { t: "Impossible to stop", w: "stop", f: 185 },
  ].map((c) => ({ ...c, at: wordFrame("pain", c.w, c.f) }));
  const build = prog(frame, building - 6, building + 50);
  return (
    <>
      <Title lines={[{ text: "Can't be broken" }, { text: "the same way.", color: C.gold }]} size={112} at={0} />
      <Stage>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const r = (1 - build) * 420;
          return <rect key={i} x={530 + Math.cos(a) * r} y={800 + Math.sin(a) * r} width={20} height={34} rx={4} fill={C.gold} opacity={(1 - build) * 0.9} transform={`rotate(${i * 40 + frame * 3} ${540 + Math.cos(a) * r} ${817 + Math.sin(a) * r})`} />;
        })}
        <line x1={300} y1={1000} x2={780} y2={1000} stroke={C.gold} strokeWidth={6} opacity={0.6} />
        <Figure pose={POSES.fist} x={540} ground={998} scale={0.9} color={C.gold} back={C.goldDark} opacity={build} glow={build > 0.9 ? "rgba(240,138,60,0.65)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 1040, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        {chips.map((c) => (
          <Chip key={c.t} s={pop(frame, c.at - 4, fps, 12)} size={60}>
            {c.t}
          </Chip>
        ))}
      </div>
      {chips.map((c) => (
        <Sfx key={c.t} at={c.at - 4} name="check" volume={0.28} />
      ))}
    </>
  );
};

/* ---------- 7. OUTRO: rise quietly ---------- */
export const OutroScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const chips = [
    { t: "Keep training", w: "training", f: 15 },
    { t: "Keep building", w: "building", f: 35 },
    { t: "Keep paying it off", w: "paying", f: 60 },
  ].map((c) => ({ ...c, at: wordFrame("outro", c.w, c.f) }));
  const feel = wordFrame("outro", "feel", 175);
  const climb = interpolate(frame, [chips[0].at, duration - 20], [0, 1], clamp);
  const steps = 5;
  const stepW = 160;
  const stepH = 70;
  const k = climb * (steps - 1);
  const x = 200 + k * stepW;
  const ground = 1330 - Math.floor(k + 0.5) * stepH;
  const walk = (Math.sin(frame / 5) + 1) / 2;
  return (
    <>
      <Swap a={<Title lines={[{ text: "Keep going." }, { text: "Rise quietly.", color: C.gold }]} size={118} at={0} />} b={<Title lines={[{ text: "Let them" }, { text: "feel it.", color: C.gold }]} size={124} at={feel - 4} />} t={fadeIn(frame, feel - 4, 10)} />
      <div style={{ position: "absolute", top: 535, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        {chips.map((c) => (
          <Chip key={c.t} s={pop(frame, c.at - 4, fps, 12)} size={60}>
            {c.t}
          </Chip>
        ))}
      </div>
      <Stage>
        {Array.from({ length: steps }).map((_, i) => (
          <rect key={i} x={120 + i * stepW} y={1330 - i * stepH} width={1040 - (120 + i * stepW)} height={i * stepH + 10} fill={i <= k ? C.goldDark : C.steel} opacity={0.5 + 0.1 * i} />
        ))}
        <line x1={40} y1={1330} x2={1040} y2={1330} stroke={C.gold} strokeWidth={6} opacity={0.6} />
        <Figure pose={climb < 1 ? mix(POSES.stand, POSES.walk, walk) : POSES.stand} x={x} ground={ground - 2} scale={0.62} color={C.gold} back={C.goldDark} glow="rgba(232,176,75,0.4)" />
      </Stage>
      {chips.map((c) => (
        <Sfx key={c.t} at={c.at - 4} name="check" volume={0.25} />
      ))}
    </>
  );
};
