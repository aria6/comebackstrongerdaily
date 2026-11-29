import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES, runPose } from "../components/Figure";
import { BillIcon, DumbbellIcon, HeartIcon, Strike } from "../components/Icons";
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

/** Garis lapangan tenis (perspektif) */
const Court: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o} stroke={C.bone} strokeWidth={5} fill="none">
    <path d="M300 960 L780 960 L1000 1330 L80 1330 Z" fill="#1B2A22" />
    <line x1={360} y1={960} x2={190} y2={1330} />
    <line x1={720} y1={960} x2={890} y2={1330} />
    <line x1={330} y1={1060} x2={750} y2={1060} />
    <line x1={540} y1={1060} x2={540} y2={1330} />
    <line x1={230} y1={1180} x2={850} y2={1180} strokeWidth={8} />
  </g>
);

const Ball: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 22 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#D7E84A" />
    <path d={`M${x - r * 0.8} ${y - r * 0.5} Q${x} ${y} ${x - r * 0.8} ${y + r * 0.5}`} fill="none" stroke="#FFFFFF" strokeWidth={3} />
    <path d={`M${x + r * 0.8} ${y - r * 0.5} Q${x} ${y} ${x + r * 0.8} ${y + r * 0.5}`} fill="none" stroke="#FFFFFF" strokeWidth={3} />
  </g>
);

/* ---------- 1. CRUSH: bills, debt, people counting on you ---------- */
export const CrushScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const blocks = [
    { t: "BILLS", w: "bills", f: 60 },
    { t: "DEBT", w: "debt", f: 80 },
    { t: "FAMILY", w: "counting", f: 110 },
  ].map((b) => ({ ...b, at: wordFrame("crush", b.w, b.f) }));
  const n = blocks.filter((b) => frame >= b.at - 4).length;
  const sink = n * 6 + Math.sin(frame / 3) * (n > 2 ? 3 : 0);
  return (
    <>
      <Title lines={[{ text: "The" }, { text: "pressure.", color: C.red }]} size={124} at={0} />
      <Stage>
        <line x1={60} y1={1330} x2={1020} y2={1330} stroke={C.steel} strokeWidth={6} />
        <g transform={`translate(0 ${sink})`}>
          {blocks.map((b, i) => {
            const s = prog(frame, b.at - 6, b.at + 4);
            const y = 788 - i * 140 - (1 - s) * 300;
            return (
              <g key={b.t} opacity={s}>
                <rect x={330} y={y} width={420} height={128} rx={16} fill={i === 2 ? C.goldDark : C.steel} stroke={C.ash} strokeWidth={6} />
                <text x={540} y={y + 92} textAnchor="middle" fontFamily={display} fontSize={80} fill={C.ink}>
                  {b.t}
                </text>
              </g>
            );
          })}
        </g>
        <Figure pose={POSES.holdLow} x={540} ground={1328} scale={1.0} />
      </Stage>
      {blocks.map((b) => (
        <Sfx key={b.t} at={b.at + 2} name="impact" volume={0.3} />
      ))}
    </>
  );
};

/* ---------- 2. KING: pressure is a privilege ---------- */
export const KingScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const saying = wordFrame("king", "saying", 40);
  const pressure = wordFrame("king", "pressure", 60);
  const book = wordFrame("king", "book", 120);
  const t = (frame % 40) / 40;
  const bx = 300 + ((frame * 9) % 480);
  const by = 1100 - Math.abs(Math.sin(t * Math.PI)) * 160;
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 46, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, 0) }}>
        BILLIE JEAN KING
      </div>
      <div style={{ position: "absolute", top: 310, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 500, fontSize: 36, letterSpacing: 6, color: C.ash, opacity: fadeIn(frame, saying - 10) }}>
        TENNIS LEGEND
      </div>
      <Big top={440} size={170} color={C.ink} s={pop(frame, pressure - 4, fps)}>
        Pressure
      </Big>
      <Big top={620} size={100} color={C.dim} s={pop(frame, pressure + 4, fps)}>
        is a
      </Big>
      <Big top={730} size={170} color={C.gold} s={pop(frame, pressure + 12, fps, 10)}>
        Privilege.
      </Big>
      <Stage>
        <Court o={fadeIn(frame, 4, 14)} />
        <Ball x={bx} y={by} />
      </Stage>
      <div style={{ position: "absolute", top: 1220, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, book - 4, fps, 12)} size={52}>
          She wrote the book on it
        </Chip>
      </div>
      <Sfx at={pressure + 12} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 3. WHY: something matters ---------- */
export const WhyScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const matters = wordFrame("why", "matters", 60);
  const fight = wordFrame("why", "fight", 100);
  const beat = 1 + Math.max(0, Math.sin(frame / 4)) * 0.08;
  const pts = Array.from({ length: 50 }).map((_, i) => {
    const x = 60 + i * 20;
    const ph = (i + Math.floor(frame / 2)) % 16;
    const y = ph === 8 ? 880 - 90 : ph === 9 ? 880 + 50 : 880;
    return `${x},${y}`;
  });
  return (
    <>
      <Title lines={[{ text: "Pressure" }, { text: "means...", color: C.dim }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 500, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${beat})` }}>
        <HeartIcon size={300} color={C.red} />
      </div>
      <Stage>
        <polyline points={pts.join(" ")} fill="none" stroke={C.red} strokeWidth={6} strokeLinejoin="round" opacity={0.8} />
      </Stage>
      <div style={{ position: "absolute", top: 1000, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <Chip s={pop(frame, matters - 4, fps, 12)} size={76}>
          Something matters
        </Chip>
        <Chip s={pop(frame, fight - 4, fps, 12)} size={64}>
          Still worth fighting for
        </Chip>
      </div>
      <Sfx at={matters} name="check" volume={0.35} />
      <Sfx at={fight} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 4. QUIT: no stress, no hope ---------- */
export const QuitScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const quit = wordFrame("quit", "quit", 40);
  const stress = wordFrame("quit", "stress", 110);
  const hope = wordFrame("quit", "hope", 125);
  const walk = prog(frame, quit - 4, quit + 80);
  return (
    <>
      <Title lines={[{ text: "Already" }, { text: "quit?", color: C.dim }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 510, left: 240, width: 600, height: 200, borderRadius: 20, background: "#0E0E10", border: `6px solid ${C.steel}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 110, color: C.ash, letterSpacing: 6, opacity: fadeIn(frame, quit - 4) }}>
        GAME OVER
      </div>
      <div style={{ position: "absolute", top: 750, width: "100%", display: "flex", justifyContent: "center", gap: 20 }}>
        <Chip s={pop(frame, stress - 4, fps, 12)} color={C.dim}>
          No stress
        </Chip>
        <Chip s={pop(frame, hope - 4, fps, 12)} color={C.red}>
          No hope
        </Chip>
      </div>
      <Stage>
        <Court o={0.5} />
        {/* raket ditinggal di lapangan */}
        <g transform="translate(460 1240) rotate(-20)">
          <ellipse cx={0} cy={0} rx={60} ry={80} fill="none" stroke={C.bone} strokeWidth={10} />
          <rect x={-8} y={78} width={16} height={110} rx={6} fill={C.boneDark} />
        </g>
        <Figure pose={mix(POSES.stand, runPose(frame / 6), Math.min(1, walk * 4) * 0.5)} x={760 + walk * 300} ground={1180} scale={0.6} color={C.ash} back={C.steel} opacity={1 - walk * 0.8} />
      </Stage>
      <Sfx at={quit} name="whoosh" volume={0.3} />
    </>
  );
};

/* ---------- 5. YOU: you're still in the game ---------- */
export const YouScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const game = wordFrame("you", "game", 60);
  const light = fadeIn(frame, 0, 14);
  return (
    <>
      <Title lines={[{ text: "But you" }, { text: "feel it.", color: C.gold }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 510, left: 240, width: 600, height: 200, borderRadius: 20, background: "#0E0E10", border: `6px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 96, color: C.gold, letterSpacing: 4, transform: `scale(${pop(frame, game - 6, fps)})` }}>
        STILL PLAYING
      </div>
      <Stage>
        <defs>
          <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.gold} stopOpacity={0.04} />
            <stop offset="1" stopColor={C.gold} stopOpacity={0.3} />
          </linearGradient>
        </defs>
        <Court o={0.7} />
        <path d="M490 740 L590 740 L800 1330 L280 1330 Z" fill="url(#spot)" opacity={light} />
        <Figure pose={{ ...POSES.stand, armF: [70, -30], armB: [-30, 20], legB: [-14, 6], legF: [16, -4] }} x={540} ground={1290} scale={0.95} color={C.gold} back={C.goldDark} glow="rgba(232,176,75,0.5)" />
        <Ball x={700 + Math.sin(frame / 6) * 10} y={900 + Math.cos(frame / 6) * 10} />
      </Stage>
      <Sfx at={game} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 6. REFRAME: what is this weight making me into ---------- */
export const ReframeScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const why = wordFrame("reframe", "why", 15);
  const what = wordFrame("reframe", "what", 55);
  const bill = wordFrame("reframe", "bill", 110);
  const hard = wordFrame("reframe", "hard", 150);
  const st = prog(frame, what - 10, what);
  const rows = [
    { at: bill, icon: <BillIcon size={130} />, a: "Every bill paid", b: "A rep" },
    { at: hard, icon: <DumbbellIcon size={130} />, a: "Every hard day", b: "Training" },
  ];
  return (
    <>
      <Title lines={[{ text: "Ask a better" }, { text: "question.", color: C.gold }]} size={118} at={0} />
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, why - 6) * (1 - st * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 80, color: C.dim }}>
          WHY IS THIS SO HEAVY?
          <Strike w={720} p={st} />
        </div>
      </div>
      <Big top={640} size={84} color={C.gold} s={pop(frame, what - 4, fps)}>
        What is it making me into?
      </Big>
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 8, fps, 13);
        return (
          <div key={i} style={{ position: "absolute", top: 800 + i * 250, left: 70, width: 940, height: 220, borderRadius: 28, background: "rgba(232,176,75,0.1)", border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            {r.icon}
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 5, color: C.dim }}>{r.a.toUpperCase()}</div>
              <div style={{ fontFamily: display, fontSize: 100, lineHeight: 1, color: C.ink, textTransform: "uppercase" }}>{r.b}</div>
            </div>
            <Sfx at={r.at} name="check" volume={0.3} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 7. OUTRO: carry it ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const playing = wordFrame("outro", "playing", 60);
  const pick = wordFrame("outro", "pick", 90);
  const privilege = wordFrame("outro", "privilege", 140);
  const lift = prog(frame, pick - 4, pick + 24);
  const pose = mix(POSES.holdLow, POSES.holdHigh, lift);
  const blockBottom = interpolate(lift, [0, 1], [874, 745]);
  const gold = frame > privilege - 4;
  return (
    <>
      <Swap
        a={<Title lines={[{ text: "Not losing." }, { text: "Still playing.", color: C.gold }]} size={112} at={playing - 30} />}
        b={<Title lines={[{ text: "It's a" }, { text: "privilege.", color: C.gold }]} size={124} at={privilege - 4} />}
        t={fadeIn(frame, privilege - 4, 10)}
      />
      <Stage>
        <line x1={40} y1={1330} x2={1040} y2={1330} stroke={gold ? C.gold : C.steel} strokeWidth={6} />
        <rect x={330} y={blockBottom - 200} width={420} height={200} rx={22} fill={gold ? C.goldDark : C.steel} stroke={gold ? C.gold : C.ash} strokeWidth={8} />
        <text x={540} y={blockBottom - 75} textAnchor="middle" fontFamily={display} fontSize={86} fill={C.ink}>
          PRESSURE
        </text>
        <Figure pose={pose} x={540} ground={1328} scale={1.1} color={lift > 0.8 ? C.gold : C.bone} back={lift > 0.8 ? C.goldDark : C.boneDark} glow={gold ? "rgba(240,138,60,0.55)" : undefined} />
      </Stage>
      <Sfx at={pick} name="rise" volume={0.3} />
      <Sfx at={privilege} name="check" volume={0.25} />
    </>
  );
};
