import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES } from "../components/Figure";
import { BillIcon, BriefcaseIcon, DumbbellIcon, HeartIcon, HouseIcon, MoneyIcon, Strike } from "../components/Icons";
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

/** Panah penunjuk (jari) mengarah ke sudut `a` (derajat, 0 = kanan) */
const Point: React.FC<{ x: number; y: number; a: number; len: number; color?: string; o?: number }> = ({ x, y, a, len, color = C.red, o = 1 }) => {
  const r = (a * Math.PI) / 180;
  const ex = x + Math.cos(r) * len;
  const ey = y + Math.sin(r) * len;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={ex} y2={ey} stroke={color} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${ex + Math.cos(r) * 26} ${ey + Math.sin(r) * 26} L${ex + Math.cos(r + 2.4) * 22} ${ey + Math.sin(r + 2.4) * 22} L${ex + Math.cos(r - 2.4) * 22} ${ey + Math.sin(r - 2.4) * 22} Z`} fill={color} />
    </g>
  );
};

/* ---------- 1. SEALS: the book ---------- */
export const SealsScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const jocko = wordFrame("seals", "jocko", 30);
  const extreme = wordFrame("seals", "extreme", 70);
  const war = wordFrame("seals", "war", 110);
  const life = wordFrame("seals", "life", 140);
  const b = pop(frame, extreme - 6, fps);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 42, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, 0) }}>FORMER NAVY SEAL OFFICERS</div>
      <Big top={320} size={96} color={C.ink} s={pop(frame, jocko - 4, fps)}>
        Willink and Babin
      </Big>
      <div style={{ position: "absolute", top: 500, left: 290, width: 500, height: 640, borderRadius: "10px 26px 26px 10px", background: "linear-gradient(135deg, #2B2B31, #141416)", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", border: `4px solid ${C.steel}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: Math.min(1, b * 1.5), transform: `rotate(-3deg) scale(${0.7 + 0.3 * b})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 34, background: "#0E0E10", borderRadius: "10px 0 0 10px" }} />
        <div style={{ fontFamily: display, fontSize: 104, lineHeight: 1, color: C.ink }}>EXTREME</div>
        <div style={{ fontFamily: display, fontSize: 92, lineHeight: 1, color: C.gold }}>OWNERSHIP</div>
        <div style={{ width: 300, height: 6, background: C.gold, marginTop: 14 }} />
      </div>
      <div style={{ position: "absolute", top: 1200, width: "100%", display: "flex", justifyContent: "center", gap: 18 }}>
        <Chip s={pop(frame, war - 4, fps, 12)} color={C.dim} size={54}>
          Leadership in war
        </Chip>
        <Chip s={pop(frame, life - 4, fps, 12)} size={54}>
          Works for life
        </Chip>
      </div>
      <Sfx at={extreme - 6} name="whoosh" volume={0.3} />
    </>
  );
};

/* ---------- 2. IDEA: own everything in your world ---------- */
export const IdeaScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const own = wordFrame("idea", "own", 45);
  const excuses = wordFrame("idea", "excuses", 75);
  const blame = wordFrame("idea", "blame", 100);
  const ring = prog(frame, own - 6, own + 20);
  const items = [<MoneyIcon key="m" size={110} />, <DumbbellIcon key="d" size={110} />, <HeartIcon key="h" size={110} />, <BriefcaseIcon key="b" size={110} />, <HouseIcon key="o" size={110} color={C.gold} />];
  return (
    <>
      <Title lines={[{ text: "You own" }, { text: "everything.", color: C.gold }]} size={124} at={own - 10} />
      <Stage>
        <circle cx={540} cy={890} r={330} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="10 16" opacity={ring} />
        <line x1={420} y1={1010} x2={660} y2={1010} stroke={C.gold} strokeWidth={5} opacity={0.6} />
        <Figure pose={POSES.stand} x={540} ground={1008} scale={0.6} color={C.gold} back={C.goldDark} />
      </Stage>
      {items.map((it, i) => {
        const a = (i / items.length) * Math.PI * 2 - Math.PI / 2 + frame / 120;
        return (
          <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 330 - 55, top: 890 + Math.sin(a) * 330 - 55, opacity: ring, transform: `scale(${ring})` }}>
            {it}
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 1270, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        <Chip s={pop(frame, excuses - 4, fps, 12)} color={C.red} size={52}>
          No excuses
        </Chip>
        <Chip s={pop(frame, blame - 4, fps, 12)} color={C.red} size={52}>
          No one to blame
        </Chip>
      </div>
      <Sfx at={own} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 3. BLAME: easy to blame ---------- */
export const BlameScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const targets = [
    { t: "Your ex", w: "ex", f: 30, x: 170, y: 560, a: -140 },
    { t: "Old partner", w: "partner", f: 50, x: 680, y: 560, a: -40 },
    { t: "The economy", w: "economy", f: 70, x: 120, y: 1150, a: 150 },
    { t: "Bad luck", w: "luck", f: 90, x: 740, y: 1150, a: 30 },
  ].map((t) => ({ ...t, at: wordFrame("blame", t.w, t.f) }));
  const true_ = wordFrame("blame", "true", 120);
  return (
    <>
      <Title lines={[{ text: "Easy" }, { text: "to blame.", color: C.red }]} size={124} at={0} />
      <Stage>
        <line x1={380} y1={1100} x2={700} y2={1100} stroke={C.steel} strokeWidth={6} />
        <Figure pose={{ ...POSES.stand, armF: [100, -10], armB: [-100, 10] }} x={540} ground={1098} scale={0.9} />
        {targets.map((t) => (
          <Point key={t.t} x={540} y={850} a={t.a} len={150 * prog(frame, t.at - 4, t.at + 6)} o={fadeIn(frame, t.at - 4)} />
        ))}
      </Stage>
      {targets.map((t) => (
        <div key={t.t} style={{ position: "absolute", left: t.x, top: t.y }}>
          <Chip s={pop(frame, t.at - 2, fps, 12)} color={C.red} size={54}>
            {t.t}
          </Chip>
        </div>
      ))}
      <div style={{ position: "absolute", top: 1290, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.dim, opacity: fadeIn(frame, true_ - 4) }}>MAYBE SOME OF IT IS TRUE</div>
      {targets.map((t) => (
        <Sfx key={t.t} at={t.at} name="tick" volume={0.2} />
      ))}
    </>
  );
};

/* ---------- 4. POWER: blame hands your power away ---------- */
export const PowerScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const bills = wordFrame("power", "bills", 20);
  const power = wordFrame("power", "power", 45);
  const waiting = wordFrame("power", "waiting", 110);
  const drain = prog(frame, power - 4, waiting);
  return (
    <>
      <Title lines={[{ text: "Blame gives" }, { text: "your power away.", color: C.red }]} size={108} at={0} />
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 20, transform: `scale(${pop(frame, bills - 6, fps)})` }}>
        <BillIcon size={130} />
        <div style={{ position: "relative", fontFamily: display, fontSize: 72, color: C.ink }}>
          DOESN'T PAY BILLS
        </div>
      </div>
      <Stage>
        <line x1={120} y1={1250} x2={460} y2={1250} stroke={C.steel} strokeWidth={6} />
        <Figure pose={mix(POSES.stand, POSES.slump, drain)} x={290} ground={1248} scale={0.9} color={C.bone} back={C.boneDark} />
        {/* orang lain yang "memegang" kendali */}
        <line x1={640} y1={1250} x2={980} y2={1250} stroke={C.steel} strokeWidth={6} />
        <Figure pose={POSES.stand} x={810} ground={1248} scale={0.9} color={C.ash} back={C.steel} />
        {Array.from({ length: 10 }).map((_, i) => {
          const t = ((frame - power) / 40 + i / 10) % 1;
          if (frame < power) return null;
          const x = 330 + t * 440;
          const y = 900 - Math.sin(t * Math.PI) * 140;
          return <circle key={i} cx={x} cy={y} r={12} fill={C.gold} opacity={(1 - drain * 0.3) * 0.9} />;
        })}
      </Stage>
      <div style={{ position: "absolute", top: 760, left: 120, width: 340, opacity: fadeIn(frame, power) }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: C.dim }}>YOUR POWER</div>
        <div style={{ height: 26, borderRadius: 13, background: C.steel, marginTop: 8, overflow: "hidden" }}>
          <div style={{ width: `${(1 - drain * 0.9) * 100}%`, height: "100%", background: C.gold }} />
        </div>
      </div>
      <Big top={1300} size={76} color={C.dim} s={pop(frame, waiting - 4, fps)}>
        Waiting on them to fix it
      </Big>
    </>
  );
};

/* ---------- 5. OWN: my life, my mess, my comeback ---------- */
export const OwnScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const back = wordFrame("own", "back", 15);
  const rows = [
    { t: "My life", w: "life", f: 50 },
    { t: "My mess", w: "mess", f: 70 },
    { t: "My responsibility", w: "responsibility", f: 95 },
    { t: "My comeback", w: "comeback", f: 150 },
  ].map((r) => ({ ...r, at: wordFrame("own", r.w, r.f) }));
  const charge = prog(frame, back - 4, back + 30);
  return (
    <>
      <Title lines={[{ text: "Take it back.", color: C.gold }]} size={140} at={back - 6} />
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 6, fps, 13);
        const last = i === rows.length - 1;
        return (
          <div key={r.t} style={{ position: "absolute", top: 510 + i * 175, left: 380, width: 640, height: 150, borderRadius: 26, background: last ? "rgba(232,176,75,0.2)" : "rgba(43,43,49,0.85)", border: `5px solid ${last ? C.gold : C.steel}`, display: "flex", alignItems: "center", padding: "0 34px", fontFamily: display, fontSize: last ? 82 : 70, color: last ? C.gold : C.ink, textTransform: "uppercase", whiteSpace: "nowrap", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            {r.t}
            <Sfx at={r.at - 6} name="check" volume={0.3} />
          </div>
        );
      })}
      <Stage>
        <line x1={60} y1={1250} x2={340} y2={1250} stroke={C.gold} strokeWidth={6} opacity={0.6} />
        <Figure pose={mix(POSES.slump, POSES.stand, charge)} x={200} ground={1248} scale={0.95} color={charge > 0.6 ? C.gold : C.bone} back={charge > 0.6 ? C.goldDark : C.boneDark} glow={charge > 0.6 ? "rgba(240,138,60,0.55)" : undefined} />
      </Stage>
    </>
  );
};

/* ---------- 6. OUTRO: point at the mirror ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const fingers = wordFrame("outro", "fingers", 20);
  const mirror = wordFrame("outro", "mirror", 45);
  const fix = wordFrame("outro", "fix", 100);
  const work = wordFrame("outro", "work", 130);
  const st = prog(frame, mirror - 10, mirror);
  const ref = fadeIn(frame, mirror - 2, 12);
  return (
    <>
      <Swap
        a={
          <div style={{ position: "absolute", top: 260, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, fingers - 6) * (1 - st * 0.4) }}>
            <div style={{ position: "relative", fontFamily: display, fontSize: 104, color: C.dim }}>
              POINTING FINGERS
              <Strike w={760} p={st} />
            </div>
          </div>
        }
        b={<Title lines={[{ text: "Go to" }, { text: "work.", color: C.gold }]} size={140} at={work - 4} />}
        t={fadeIn(frame, work - 4, 10)}
      />
      <Big top={400} size={90} color={C.gold} s={pop(frame, mirror - 4, fps) * (1 - fadeIn(frame, work - 4, 10))}>
        Point at the mirror
      </Big>
      <Stage>
        {/* cermin */}
        <ellipse cx={540} cy={920} rx={250} ry={340} fill="#1A2026" stroke={C.gold} strokeWidth={16} />
        <ellipse cx={540} cy={920} rx={230} ry={320} fill="none" stroke={C.goldDark} strokeWidth={4} />
        <path d="M400 700 L470 640" stroke="#FFFFFF" strokeWidth={8} opacity={0.25} strokeLinecap="round" />
        <Figure pose={POSES.stand} x={540} ground={1200} scale={1.05} color={C.gold} back={C.goldDark} opacity={ref} glow={frame > fix ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 1290, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.ink, opacity: fadeIn(frame, fix - 6) }}>THE ONLY ONE WHO CAN FIX THIS</div>
      <Sfx at={mirror} name="check" volume={0.3} />
    </>
  );
};
