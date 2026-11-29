import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { chain, Figure, mix, POSES } from "../components/Figure";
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

/** Dinding arena (lengkungan bertingkat) di belakang */
export const ArenaWall: React.FC<{ y: number; o?: number }> = ({ y, o = 1 }) => (
  <g opacity={o}>
    <rect x={0} y={y} width={1080} height={420} fill="#2A2420" />
    {[0, 1].map((row) =>
      Array.from({ length: 7 }).map((_, i) => {
        const x = 30 + i * 150;
        const yy = y + 30 + row * 200;
        return <path key={`${row}-${i}`} d={`M${x} ${yy + 170} L${x} ${yy + 60} A60 60 0 0 1 ${x + 120} ${yy + 60} L${x + 120} ${yy + 170} Z`} fill="#141110" />;
      }),
    )}
    <rect x={0} y={y + 205} width={1080} height={14} fill="#3A322B" />
    <rect x={0} y={y + 405} width={1080} height={16} fill="#3A322B" />
  </g>
);

/** Tribun penonton: deretan siluet duduk */
const Crowd: React.FC<{ y: number; n?: number; color?: string; point?: number; laugh?: number; frame: number }> = ({ y, n = 9, color = C.ash, point = 0, laugh = 0, frame }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = 70 + i * 118;
      const bob = laugh * Math.abs(Math.sin(frame / 3 + i)) * 8;
      return (
        <g key={i} transform={`translate(${x} ${y - bob})`}>
          <circle cx={0} cy={-70} r={26} fill={color} />
          <path d="M-36 0 Q-36 -46 0 -46 Q36 -46 36 0 Z" fill={color} />
          {point > 0 && i % 2 === 0 && <line x1={20} y1={-30} x2={20 + 50 * point} y2={-30 + 30 * point} stroke={color} strokeWidth={12} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

/* ---------- 1. PARIS: Roosevelt, 1910 ---------- */
export const ParisScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const roosevelt = wordFrame("paris", "roosevelt", 40);
  const legendary = wordFrame("paris", "legendary", 90);
  const man = wordFrame("paris", "man", 110);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 46, letterSpacing: 10, color: C.dim, opacity: fadeIn(frame, 0) }}>PARIS, 1910</div>
      <Big top={320} size={110} color={C.ink} s={pop(frame, roosevelt - 4, fps)}>
        Theodore Roosevelt
      </Big>
      <Stage>
        {/* podium pidato */}
        <g opacity={fadeIn(frame, roosevelt)}>
          <Figure pose={{ ...POSES.stand, armF: [120, 30] }} x={540} ground={1000} scale={0.85} color={C.bone} />
          <path d="M400 860 L680 860 L650 1100 L430 1100 Z" fill="#4A3A28" />
          <rect x={380} y={840} width={320} height={30} rx={8} fill="#6B5236" />
        </g>
        <line x1={120} y1={1100} x2={960} y2={1100} stroke={C.steel} strokeWidth={6} />
      </Stage>
      <div style={{ position: "absolute", top: 1140, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, legendary - 4) }}>ONE PART BECAME LEGENDARY</div>
      <Big top={1210} size={120} color={C.gold} s={pop(frame, man - 4, fps)}>
        The man in the arena
      </Big>
      <Sfx at={man} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 2. CRITIC: it is not the critic who counts ---------- */
export const CriticScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const critic = wordFrame("critic", "critic", 15);
  const counts = wordFrame("critic", "counts", 30);
  const points = wordFrame("critic", "points", 60);
  const stumbles = wordFrame("critic", "stumbles", 100);
  const st = prog(frame, counts, counts + 10);
  const trip = prog(frame, stumbles - 4, stumbles + 12);
  return (
    <>
      <div style={{ position: "absolute", top: 270, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, critic - 6) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 130, color: C.dim }}>
          THE CRITIC
          <Strike w={600} p={st} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 430, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: C.red, opacity: fadeIn(frame, counts) }}>DOESN'T COUNT</div>
      <Stage>
        <rect x={0} y={560} width={1080} height={300} fill="#1E1A18" />
        <Crowd y={700} frame={frame} point={prog(frame, points - 4, points + 8)} />
        <Crowd y={840} n={8} frame={frame} point={prog(frame, points, points + 10)} color="#4A4950" />
        <rect x={0} y={860} width={1080} height={20} fill="#3A322B" />
        <rect x={0} y={880} width={1080} height={450} fill="#3B2F22" />
        <Figure pose={mix(POSES.stand, POSES.fallen, trip * 0.7)} x={540} ground={1300} scale={1.0} color={C.gold} back={C.goldDark} />
      </Stage>
      <Sfx at={counts} name="whoosh" volume={0.3} />
    </>
  );
};

/* ---------- 3. CREDIT: dust and sweat and blood ---------- */
export const CreditScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const credit = wordFrame("credit", "credit", 10);
  const arena = wordFrame("credit", "arena", 45);
  const chips = [
    { t: "Dust", w: "dust", f: 75 },
    { t: "Sweat", w: "sweat", f: 85 },
    { t: "Blood", w: "blood", f: 95 },
  ].map((c) => ({ ...c, at: wordFrame("credit", c.w, c.f) }));
  const verbs = [
    { t: "Strives", w: "strives", f: 120 },
    { t: "Errs", w: "errs", f: 140 },
    { t: "Comes short", w: "short", f: 165 },
  ].map((c) => ({ ...c, at: wordFrame("credit", c.w, c.f) }));
  const cycle = (frame % 50) / 50;
  const pose = frame < verbs[1].at ? POSES.stand : chain([[0, POSES.stand], [0.4, POSES.fallen], [0.7, POSES.kneel], [1, POSES.stand]], cycle);
  return (
    <>
      <Title lines={[{ text: "The credit" }, { text: "belongs to him.", color: C.gold }]} size={112} at={credit - 6} />
      <Stage>
        <ArenaWall y={520} o={fadeIn(frame, arena - 10)} />
        <rect x={0} y={940} width={1080} height={390} fill="#3B2F22" />
        {Array.from({ length: 24 }).map((_, i) => {
          const x = (i * 97 + frame * (1 + (i % 3))) % 1080;
          const y = 1300 - ((i * 53 + frame * 2) % 260);
          return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#8C7656" opacity={0.5 * fadeIn(frame, chips[0].at)} />;
        })}
        <Figure pose={pose} x={540} ground={1300} scale={1.0} color={C.gold} back={C.goldDark} />
      </Stage>
      <div style={{ position: "absolute", top: 960, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        {chips.map((c, i) => (
          <Chip key={c.t} s={pop(frame, c.at - 4, fps, 12)} color={i === 2 ? C.red : "#B89A6A"} size={58}>
            {c.t}
          </Chip>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1360, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        {verbs.map((v) => (
          <div key={v.t} style={{ fontFamily: body, fontWeight: 700, fontSize: 36, letterSpacing: 5, color: C.dim, opacity: fadeIn(frame, v.at - 4), textTransform: "uppercase" }}>
            {v.t}
          </div>
        ))}
      </div>
      <Sfx at={arena} name="whoosh" volume={0.25} />
    </>
  );
};

/* ---------- 4. YOU: failed in public ---------- */
export const YouScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const dust = wordFrame("you", "dust", 30);
  const failed = wordFrame("you", "failed", 50);
  const fall = wordFrame("you", "fall", 85);
  const laughed = wordFrame("you", "laughed", 110);
  const down = prog(frame, fall - 4, fall + 14);
  return (
    <>
      <Title lines={[{ text: "That's" }, { text: "you.", color: C.gold }]} size={140} at={0} />
      <Stage>
        <rect x={0} y={520} width={1080} height={360} fill="#1E1A18" />
        <Crowd y={690} frame={frame} laugh={prog(frame, laughed - 4, laughed + 6)} />
        <Crowd y={850} n={8} frame={frame} color="#4A4950" laugh={prog(frame, laughed, laughed + 8)} />
        <rect x={0} y={870} width={1080} height={20} fill="#3A322B" />
        <rect x={0} y={890} width={1080} height={440} fill="#3B2F22" />
        <Figure pose={chain([[0, POSES.stand], [0.5, POSES.fallen], [1, POSES.lying]], down)} x={540} ground={1300} scale={1.0} color={C.bone} back={C.boneDark} />
      </Stage>
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", top: 540 + (k % 2) * 60, left: 140 + k * 300, padding: "6px 20px", borderRadius: 20, background: C.ink, fontFamily: display, fontSize: 48, color: C.bg, transform: `scale(${pop(frame, laughed - 2 + k * 4, fps, 12)}) rotate(${(k - 1) * 6}deg)` }}>
          HA HA
        </div>
      ))}
      <div style={{ position: "absolute", top: 940, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        <Chip s={pop(frame, dust - 4, fps, 12)} color="#B89A6A" size={54}>
          Covered in dust
        </Chip>
        <Chip s={pop(frame, failed - 4, fps, 12)} color={C.red} size={54}>
          Failed in public
        </Chip>
      </div>
      <Sfx at={fall} name="impact" volume={0.35} />
    </>
  );
};

/* ---------- 5. STANDS: safe in the stands ---------- */
export const StandsScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const safe = wordFrame("stands", "safe", 35);
  const risked = wordFrame("stands", "risked", 65);
  const lost = wordFrame("stands", "lost", 85);
  const nothing = wordFrame("stands", "nothing", 120);
  return (
    <>
      <Title lines={[{ text: "Look at" }, { text: "the critics.", color: C.dim }]} size={124} at={0} />
      <Stage>
        <rect x={0} y={520} width={1080} height={420} fill="#1E1A18" />
        <g opacity={1 - prog(frame, nothing - 4, nothing + 20) * 0.6}>
          <Crowd y={720} frame={frame} />
          <Crowd y={900} n={8} frame={frame} color="#4A4950" />
        </g>
        <rect x={0} y={920} width={1080} height={20} fill="#3A322B" />
      </Stage>
      <div style={{ position: "absolute", top: 990, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <Chip s={pop(frame, safe - 4, fps, 12)} color={C.dim} size={60}>
          Safe in the stands
        </Chip>
        <div style={{ display: "flex", gap: 16 }}>
          <Chip s={pop(frame, risked - 4, fps, 12)} color={C.dim} size={56}>
            Never risked
          </Chip>
          <Chip s={pop(frame, lost - 4, fps, 12)} color={C.dim} size={56}>
            Never lost
          </Chip>
        </div>
      </div>
      <Big top={1260} size={80} color={C.red} s={pop(frame, nothing - 4, fps)}>
        Their opinions cost nothing
      </Big>
    </>
  );
};

/* ---------- 6. OUTRO: dare greatly ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const fails = wordFrame("outro", "fails", 60, 1);
  const daring = wordFrame("outro", "daring", 85);
  const back = wordFrame("outro", "back", 120);
  const dare = wordFrame("outro", "dare", 150);
  const up = prog(frame, back - 10, back + 20);
  const pose = chain([[0, POSES.lying], [0.35, POSES.pushup], [0.65, POSES.kneel], [1, POSES.fist]], up);
  return (
    <>
      <Swap
        a={
          <>
            <Big top={260} size={84} color={C.dim} s={pop(frame, fails - 6, fps)}>
              If he fails
            </Big>
            <Big top={360} size={100} color={C.ink} s={pop(frame, daring - 4, fps)}>
              He fails daring greatly
            </Big>
          </>
        }
        b={<Title lines={[{ text: "Dare" }, { text: "greatly.", color: C.gold }]} size={140} at={dare - 4} />}
        t={fadeIn(frame, dare - 4, 10)}
      />
      <Stage>
        <ArenaWall y={520} o={0.8} />
        <rect x={0} y={940} width={1080} height={390} fill="#3B2F22" />
        <Figure pose={pose} x={540} ground={1300} scale={1.15} color={up > 0.7 ? C.gold : C.bone} back={up > 0.7 ? C.goldDark : C.boneDark} glow={up > 0.8 ? "rgba(240,138,60,0.65)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 1330, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, back - 4, fps, 12)} size={56}>
          Get back in the arena
        </Chip>
      </div>
      <Sfx at={back} name="rise" volume={0.3} />
      <Sfx at={dare} name="check" volume={0.25} />
    </>
  );
};
