import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, POSES } from "../components/Figure";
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

/* ---------- Mangkuk kintsugi ---------- */
const BOWL = "M-260 -80 L260 -80 Q250 170 0 175 Q-250 170 -260 -80 Z";
const CRACKS = ["M-20 -80 L10 -20 L-30 40 L0 100 L-10 175", "M10 -20 L90 20 L150 10 L252 0"];
const PIECES = [
  { poly: "-320,-140 -20,-140 -20,-80 10,-20 -30,40 0,100 -10,220 -320,220", dx: -70, dy: 30, r: -10 },
  { poly: "-20,-140 320,-140 320,0 252,0 150,10 90,20 10,-20 -20,-80", dx: 50, dy: -50, r: 8 },
  { poly: "10,-20 90,20 150,10 252,0 320,0 320,220 -10,220 0,100 -30,40", dx: 70, dy: 50, r: 10 },
];

/** split 0..1 = pecahan terpisah; gold 0..1 = garis emas tergambar; glow 0..1 */
export const Bowl: React.FC<{ x: number; y: number; s?: number; split?: number; gold?: number; glow?: number; id: string; plain?: boolean }> = ({ x, y, s = 1, split = 0, gold = 0, glow = 0, id, plain = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={glow > 0 ? { filter: `drop-shadow(0 0 ${30 * glow}px rgba(232,176,75,${0.8 * glow}))` } : undefined}>
    <defs>
      {PIECES.map((p, i) => (
        <clipPath key={i} id={`${id}-p${i}`}>
          <polygon points={p.poly} />
        </clipPath>
      ))}
      <linearGradient id={`${id}-glaze`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2F4858" />
        <stop offset="1" stopColor="#1B2B36" />
      </linearGradient>
    </defs>
    {PIECES.map((p, i) => (
      <g key={i} transform={`translate(${p.dx * split} ${p.dy * split}) rotate(${p.r * split})`} clipPath={`url(#${id}-p${i})`}>
        <path d={BOWL} fill={`url(#${id}-glaze)`} />
        <ellipse cx={0} cy={-80} rx={260} ry={34} fill="#3C5A6C" />
        <ellipse cx={0} cy={-80} rx={236} ry={24} fill="#101A21" />
        <path d="M-200 0 Q0 30 200 0" fill="none" stroke="#5E7F92" strokeWidth={8} opacity={0.5} />
      </g>
    ))}
    {!plain &&
      CRACKS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={C.gold} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - gold} />
      ))}
  </g>
);

/* ---------- 1. BROKEN: when a bowl breaks ---------- */
export const BrokenScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const kintsugi = wordFrame("broken", "kintsugi", 40);
  const breaks = wordFrame("broken", "breaks", 75);
  const away = wordFrame("broken", "away", 110);
  const drop = interpolate(frame, [breaks - 16, breaks], [-200, 0], clamp);
  const split = prog(frame, breaks, breaks + 8);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, 0) }}>AN OLD JAPANESE ART</div>
      <Big top={320} size={190} color={C.gold} s={pop(frame, kintsugi - 4, fps)} spacing={6}>
        Kintsugi
      </Big>
      <Stage>
        <line x1={100} y1={1180} x2={980} y2={1180} stroke={C.steel} strokeWidth={6} />
        <Bowl id="b1" x={540} y={990 + drop} s={1.1} split={split} />
      </Stage>
      <div style={{ position: "absolute", top: 1230, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, away - 6, fps, 12)} size={60}>
          They don't throw it away
        </Chip>
      </div>
      <Sfx at={breaks} name="impact" volume={0.4} />
    </>
  );
};

/* ---------- 2. GOLD: lacquer and gold, cracks shine ---------- */
export const GoldScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const together = wordFrame("gold", "together", 30);
  const gold = wordFrame("gold", "gold", 50);
  const hidden = wordFrame("gold", "hidden", 85);
  const shine = wordFrame("gold", "shine", 115);
  const split = 1 - prog(frame, 4, together + 10);
  const g = prog(frame, gold - 4, gold + 30);
  const glow = prog(frame, shine - 4, shine + 12);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Lacquer" }, { text: "and gold.", color: C.gold }]} size={124} at={0} />} b={<Title lines={[{ text: "Made to" }, { text: "shine.", color: C.gold }]} size={124} at={shine - 4} />} t={fadeIn(frame, shine - 4, 6)} />
      <Stage>
        <Bowl id="b2" x={540} y={880} s={1.3} split={split} gold={g} glow={glow} />
      </Stage>
      <div style={{ position: "absolute", top: 1190, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, hidden - 4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 84, color: C.dim }}>
          NOT HIDDEN
        </div>
      </div>
      <Sfx at={gold} name="rise" volume={0.3} />
      <Sfx at={shine} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 3. VALUE: more beautiful because of it ---------- */
export const ValueScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const beautiful = wordFrame("value", "beautiful", 40);
  const spite = wordFrame("value", "spite", 90);
  const because = wordFrame("value", "because", 120);
  return (
    <>
      <Title lines={[{ text: "More" }, { text: "beautiful.", color: C.gold }]} size={124} at={beautiful - 20} />
      <Stage>
        <g opacity={0.65}>
          <Bowl id="b3a" x={280} y={760} s={0.7} plain />
        </g>
        <Bowl id="b3b" x={800} y={760} s={0.85} gold={1} glow={prog(frame, beautiful - 4, beautiful + 14)} />
      </Stage>
      <div style={{ position: "absolute", top: 920, left: 130, width: 300, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.dim }}>BEFORE</div>
      <div style={{ position: "absolute", top: 940, left: 650, width: 300, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.gold }}>AFTER</div>
      <div style={{ position: "absolute", top: 1060, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, spite - 4) * (1 - prog(frame, because - 4, because + 6) * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 84, color: C.dim }}>
          IN SPITE OF THE DAMAGE
          <Strike w={830} p={prog(frame, because - 4, because + 6)} />
        </div>
      </div>
      <Big top={1180} size={120} color={C.gold} s={pop(frame, because - 2, fps)}>
        Because of it.
      </Big>
      <Sfx at={because} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 4. YOU: broken marriage, business, body ---------- */
export const YouScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const items = [
    { t: "Marriage", w: "marriage", f: 40 },
    { t: "Business", w: "business", f: 65 },
    { t: "Body", w: "body", f: 90 },
  ].map((i) => ({ ...i, at: wordFrame("you", i.w, i.f) }));
  const damaged = wordFrame("you", "damaged", 140);
  return (
    <>
      <Title lines={[{ text: "Now look at" }, { text: "your life.", color: C.dim }]} size={118} at={0} />
      {items.map((it, i) => {
        const s = pop(frame, it.at - 8, fps, 12);
        const crack = prog(frame, it.at, it.at + 10);
        return (
          <div key={it.t} style={{ position: "absolute", top: 510 + i * 240, left: 120, width: 840, height: 210, borderRadius: 26, background: "rgba(43,43,49,0.85)", border: `4px solid ${C.steel}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", opacity: Math.min(1, s * 1.4), transform: `scale(${0.9 + 0.1 * s})` }}>
            <svg width={840} height={210} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d="M300 0 L340 70 L300 120 L360 210" fill="none" stroke={C.red} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />
              <path d="M340 70 L440 90 L520 60" fill="none" stroke={C.red} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />
            </svg>
            <div style={{ fontFamily: display, fontSize: 96, color: C.ink, textTransform: "uppercase", zIndex: 1 }}>
              <span style={{ color: C.red }}>Broken </span>
              {it.t}
            </div>
            <Sfx at={it.at} name="impact" volume={0.25} />
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 1260, width: "100%", display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: display, fontSize: 80, color: C.red, border: `7px solid ${C.red}`, borderRadius: 16, padding: "0 26px", background: "rgba(11,11,13,0.8)", transform: `rotate(-5deg) scale(${pop(frame, damaged - 4, fps, 10)})` }}>DAMAGED GOODS?</div>
      </div>
    </>
  );
};

/* ---------- 5. REPAIR: in the middle of the repair ---------- */
export const RepairScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const ruined = wordFrame("repair", "ruined", 15);
  const middle = wordFrame("repair", "middle", 45);
  const piece = wordFrame("repair", "piece", 170);
  const st = prog(frame, ruined + 8, ruined + 18);
  const fill = interpolate(frame, [middle, duration - 10], [0.05, 0.55], clamp);
  return (
    <>
      <div style={{ position: "absolute", top: 260, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, ruined - 6) * (1 - st * 0.4) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 130, color: C.dim }}>
          RUINED
          <Strike w={420} p={st} />
        </div>
      </div>
      <Big top={420} size={130} color={C.gold} s={pop(frame, middle - 4, fps)}>
        In repair.
      </Big>
      <Stage>
        <Bowl id="b5" x={540} y={850} s={1.0} split={0.25 * (1 - fill)} gold={fill * 1.6} />
      </Stage>
      <div style={{ position: "absolute", top: 1120, left: 120, width: 840 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: body, fontWeight: 700, fontSize: 38, letterSpacing: 5, color: C.dim }}>
          <span>REPAIR IN PROGRESS</span>
          <span style={{ color: C.gold }}>{Math.round(fill * 100)}%</span>
        </div>
        <div style={{ marginTop: 12, height: 44, borderRadius: 22, background: C.steel, overflow: "hidden" }}>
          <div style={{ width: `${fill * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.goldDark}, ${C.gold})` }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1280, width: "100%", textAlign: "center", fontFamily: display, fontSize: 64, color: C.ink, opacity: fadeIn(frame, piece - 10) }}>PIECE BY PIECE</div>
    </>
  );
};

/* ---------- 6. LINES: every scar is a line of gold ---------- */
export const LinesScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const chips = [
    { t: "Hard lessons", w: "lesson", f: 25 },
    { t: "Scars", w: "scar", f: 60 },
    { t: "Comebacks", w: "back", f: 120 },
  ].map((c) => ({ ...c, at: wordFrame("lines", c.w, c.f) }));
  const lines = [
    "M520 900 L540 960 L515 1020",
    "M560 1040 L600 1090 L590 1150",
    "M500 1080 L470 1150 L490 1210",
    "M530 820 L560 860",
  ];
  const drawn = (i: number) => prog(frame, chips[Math.min(2, i)].at, chips[Math.min(2, i)].at + 16);
  return (
    <>
      <Title lines={[{ text: "Lines" }, { text: "of gold.", color: C.gold }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 540, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        {chips.map((c) => (
          <Chip key={c.t} s={pop(frame, c.at - 4, fps, 12)} size={52}>
            {c.t}
          </Chip>
        ))}
      </div>
      <Stage>
        <line x1={300} y1={1330} x2={780} y2={1330} stroke={C.gold} strokeWidth={6} opacity={0.6} />
        <Figure pose={POSES.stand} x={540} ground={1328} scale={1.3} color="#2F4858" back="#1B2B36" />
        {lines.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drawn(i)} style={{ filter: `drop-shadow(0 0 10px ${C.gold})` }} />
        ))}
      </Stage>
      {chips.map((c) => (
        <Sfx key={c.t} at={c.at} name="check" volume={0.3} />
      ))}
    </>
  );
};

/* ---------- 7. OUTRO: let the world see what you survived ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const hide = wordFrame("outro", "hide", 15);
  const fill = wordFrame("outro", "fill", 90);
  const survived = wordFrame("outro", "survived", 150);
  const glow = prog(frame, fill - 4, fill + 20);
  return (
    <>
      <Swap
        a={<Title lines={[{ text: "Don't hide" }, { text: "your cracks.", color: C.gold }]} size={118} at={hide - 10} />}
        b={<Title lines={[{ text: "Let them see" }, { text: "what you survived.", color: C.gold }]} size={100} at={survived - 10} />}
        t={fadeIn(frame, survived - 10, 10)}
      />
      <Stage>
        <Bowl id="b7" x={540} y={880} s={1.35} gold={1} glow={glow} />
        {glow > 0 &&
          Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2 + frame / 60;
            const r = 330 + Math.sin(frame / 10 + i) * 20;
            return <circle key={i} cx={540 + Math.cos(a) * r} cy={880 + Math.sin(a) * r * 0.55} r={4} fill={C.gold} opacity={0.6 * glow} />;
          })}
      </Stage>
      <div style={{ position: "absolute", top: 1230, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, fill - 4, fps, 12)} size={64}>
          Fill them with gold
        </Chip>
      </div>
      <Sfx at={fill} name="check" volume={0.3} />
    </>
  );
};
