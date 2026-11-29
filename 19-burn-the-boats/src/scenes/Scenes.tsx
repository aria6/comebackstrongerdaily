import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES, runPose } from "../components/Figure";
import { FlameIcon } from "../components/Icons";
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

/** Kapal layar sederhana; fire 0..1 = terbakar (kapal menggelap) */
export const Ship: React.FC<{ x: number; y: number; s?: number; fire?: number; frame: number; label?: string }> = ({ x, y, s = 1, fire = 0, frame, label }) => {
  const bob = Math.sin(frame / 12 + x) * 4;
  const hull = fire > 0.5 ? "#2A1E16" : "#6B4A2E";
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <path d={label ? "M-170 0 L170 0 L140 56 L-140 56 Z" : "M-130 0 L130 0 L100 50 L-100 50 Z"} fill={hull} />
      <rect x={-6} y={-200} width={12} height={200} fill={hull} />
      <path d="M6 -190 Q90 -120 6 -40 Z" fill={fire > 0.5 ? "#3A322B" : "#E9DFC8"} />
      <path d="M-6 -170 Q-70 -110 -6 -60 Z" fill={fire > 0.5 ? "#3A322B" : "#D8CDB4"} />
      {label && (
        <text x={0} y={40} textAnchor="middle" fontFamily={display} fontSize={40} fill={C.ink}>
          {label}
        </text>
      )}
      {fire > 0 && (
        <g opacity={fire}>
          {[-70, 10, 80].map((fx, i) => (
            <g key={i} transform={`translate(${fx - 60} ${-150 + (i % 2) * 40}) scale(${0.6 + 0.2 * Math.sin(frame / 4 + i)})`}>
              <path d="M60 0 C90 40 110 70 100 100 A42 42 0 0 1 20 100 C10 70 40 40 60 0 Z" fill={C.dawn} />
              <path d="M60 50 C72 70 78 82 76 96 A16 16 0 0 1 44 96 C42 82 50 70 60 50 Z" fill={C.gold} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** Laut bergelombang */
const Sea: React.FC<{ y: number; frame: number; glow?: number }> = ({ y, frame, glow = 0 }) => (
  <g>
    <rect x={0} y={y} width={1080} height={400} fill="#10202C" />
    {[0, 1, 2, 3].map((k) => {
      const pts = Array.from({ length: 30 }).map((_, i) => `${i * 38},${y + 20 + k * 44 + Math.sin(i / 2 + frame / 10 + k) * 8}`);
      return <polyline key={k} points={pts.join(" ")} fill="none" stroke={glow > 0 ? C.dawn : "#2A4A5E"} strokeWidth={4} opacity={0.5 + glow * 0.3} />;
    })}
  </g>
);

/* ---------- 1. LEGEND: destroys his own ships ---------- */
export const LegendScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const lands = wordFrame("legend", "lands", 30);
  const destroys = wordFrame("legend", "destroys", 80);
  const way = wordFrame("legend", "way", 110);
  const forward = wordFrame("legend", "forward", 135);
  const fire = prog(frame, destroys - 2, destroys + 20);
  return (
    <>
      <Title lines={[{ text: "An old" }, { text: "legend.", color: C.dawn }]} size={124} at={0} />
      <Stage>
        <Sea y={700} frame={frame} glow={fire} />
        <Ship x={250} y={760} s={0.9} fire={fire} frame={frame} />
        <Ship x={560} y={780} s={1.0} fire={prog(frame, destroys + 6, destroys + 26)} frame={frame} />
        <Ship x={860} y={760} s={0.85} fire={prog(frame, destroys + 12, destroys + 32)} frame={frame} />
        <path d="M0 1080 Q540 1020 1080 1080 L1080 1330 L0 1330 Z" fill="#8C7656" />
        <Figure pose={POSES.stand} x={540} ground={1240} scale={0.85} flip color={C.bone} opacity={fadeIn(frame, lands - 6)} />
      </Stage>
      <div style={{ position: "absolute", top: 1270, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        <Chip s={pop(frame, way - 4, fps, 12)} color={C.red} size={54}>
          No way back
        </Chip>
        <Chip s={pop(frame, forward - 4, fps, 12)} size={54}>
          Only forward
        </Chip>
      </div>
      <Sfx at={destroys} name="whoosh" volume={0.3} />
    </>
  );
};

/* ---------- 2. HISTORY: the lesson stuck ---------- */
export const HistoryScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const messier = wordFrame("history", "messier", 25);
  const burn = wordFrame("history", "burn", 120);
  return (
    <>
      <div style={{ position: "absolute", top: 270, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        <Chip s={pop(frame, messier - 6, fps, 12)} color={C.dim} size={52}>
          History is messier
        </Chip>
      </div>
      <div style={{ position: "absolute", top: 380, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 42, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, messier + 20) }}>BUT THE LESSON STUCK</div>
      <div style={{ position: "absolute", top: 480, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${0.6 + 0.4 * pop(frame, burn - 20, fps)})` }}>
        <FlameIcon size={480} p={prog(frame, burn - 20, burn + 10)} t={frame} />
      </div>
      <Big top={1030} size={190} color={C.dawn} s={pop(frame, burn - 4, fps, 10)} spacing={3}>
        Burn
      </Big>
      <Big top={1210} size={130} color={C.ink} s={pop(frame, burn + 4, fps, 10)}>
        the boats.
      </Big>
      <Sfx at={burn} name="impact" volume={0.4} />
    </>
  );
};

/* ---------- 3. WHY: looking at the exit ---------- */
export const WhyScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const retreat = wordFrame("why", "retreat", 20);
  const exit = wordFrame("why", "exit", 70);
  const never = wordFrame("why", "never", 90);
  const look = prog(frame, exit - 10, exit);
  return (
    <>
      <Title lines={[{ text: "One eye on" }, { text: "the exit.", color: "#4CAF7A" }]} size={118} at={retreat - 10} />
      <Stage>
        {/* pintu keluar */}
        <g opacity={fadeIn(frame, retreat - 6)}>
          <rect x={90} y={760} width={260} height={480} fill="#0F1A14" stroke="#4CAF7A" strokeWidth={10} />
          <rect x={110} y={640} width={220} height={90} rx={10} fill="#4CAF7A" style={{ filter: "drop-shadow(0 0 20px #4CAF7A)" }} />
          <text x={220} y={705} textAnchor="middle" fontFamily={display} fontSize={66} fill={C.bg}>
            EXIT
          </text>
        </g>
        <line x1={60} y1={1240} x2={1020} y2={1240} stroke={C.steel} strokeWidth={6} />
        <Figure pose={mix(POSES.stand, POSES.walk, 0.6)} x={720} ground={1238} scale={1.1} flip={look < 0.5} color={C.bone} />
      </Stage>
      <div style={{ position: "absolute", top: 1290, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, never - 4, fps, 12)} color={C.red} size={56}>
          Never give everything
        </Chip>
      </div>
    </>
  );
};

/* ---------- 4. YOURS: what are your boats? ---------- */
export const YoursScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const boats = [
    { t: "OLD HABITS", w: "habits", f: 40, x: 260, y: 800 },
    { t: "DRAG YOU DOWN", w: "drag", f: 70, x: 790, y: 900 },
    { t: "GIVE UP VOICE", w: "voice", f: 110, x: 420, y: 1160 },
  ].map((b) => ({ ...b, at: wordFrame("yours", b.w, b.f) }));
  return (
    <>
      <Title lines={[{ text: "Your" }, { text: "boats.", color: C.dawn }]} size={124} at={0} />
      <Stage>
        <Sea y={640} frame={frame} />
        <rect x={0} y={1040} width={1080} height={290} fill="#10202C" />
        {boats.map((b) => (
          <g key={b.t} opacity={prog(frame, b.at - 8, b.at + 4)}>
            <Ship x={b.x} y={b.y} s={1.15} frame={frame} label={b.t} />
          </g>
        ))}
      </Stage>
      {boats.map((b) => (
        <Sfx key={b.t} at={b.at - 4} name="whoosh" volume={0.2} />
      ))}
    </>
  );
};

/* ---------- 5. RECKLESS: no going back to the man you were ---------- */
export const RecklessScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const reckless = wordFrame("reckless", "reckless", 30);
  const quitting = wordFrame("reckless", "quitting", 60);
  const deciding = wordFrame("reckless", "deciding", 110);
  const were = wordFrame("reckless", "were", 160);
  const st1 = prog(frame, reckless + 6, reckless + 16);
  const st2 = prog(frame, quitting + 20, quitting + 30);
  const ghost = prog(frame, were - 10, were + 20);
  return (
    <>
      <div style={{ position: "absolute", top: 260, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 100, color: C.dim, opacity: fadeIn(frame, reckless - 6) * (1 - st1 * 0.4) }}>
          NOT RECKLESS
        </div>
        <div style={{ position: "relative", fontFamily: display, fontSize: 70, color: C.dim, opacity: fadeIn(frame, quitting - 6) * (1 - st2 * 0.4) }}>
          NOT QUITTING TONIGHT
        </div>
      </div>
      <Big top={520} size={100} color={C.gold} s={pop(frame, deciding - 4, fps)}>
        A decision.
      </Big>
      <Stage>
        <line x1={120} y1={1250} x2={960} y2={1250} stroke={C.steel} strokeWidth={6} />
        <Figure pose={POSES.slump} x={330} ground={1248} scale={1.0} color={C.ash} back={C.steel} opacity={0.8 - ghost * 0.7} />
        <Figure pose={POSES.stand} x={720} ground={1248} scale={1.1} color={C.gold} back={C.goldDark} opacity={fadeIn(frame, deciding)} glow={ghost > 0.5 ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 1270, left: 130, width: 400, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: C.ash, opacity: 1 - ghost * 0.7 }}>THE MAN YOU WERE</div>
      <div style={{ position: "absolute", top: 1270, left: 570, width: 300, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: C.gold, opacity: fadeIn(frame, deciding) }}>NO GOING BACK</div>
      <Sfx at={deciding} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 6. OUTRO: light it up, march forward ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const light = wordFrame("outro", "light", 40);
  const smoke = wordFrame("outro", "smoke", 80);
  const march = wordFrame("outro", "march", 110);
  const fire = prog(frame, light - 2, light + 16);
  const walk = prog(frame, march - 6, march + 60);
  return (
    <>
      <Swap
        a={<Title lines={[{ text: "Light" }, { text: "it up.", color: C.dawn }]} size={140} at={light - 6} />}
        b={<Title lines={[{ text: "March" }, { text: "forward.", color: C.gold }]} size={140} at={march - 4} />}
        t={fadeIn(frame, march - 4, 10)}
      />
      <Stage>
        <Sea y={620} frame={frame} glow={fire} />
        <g opacity={1 - walk * 0.4}>
          <Ship x={300} y={680} s={0.6} fire={fire} frame={frame} />
          <Ship x={560} y={690} s={0.7} fire={fire} frame={frame} />
          <Ship x={820} y={680} s={0.6} fire={fire} frame={frame} />
        </g>
        <path d="M0 960 Q540 900 1080 960 L1080 1330 L0 1330 Z" fill="#8C7656" />
        <Figure pose={mix(POSES.stand, runPose(frame / 5), Math.min(1, walk * 4) * 0.6)} x={540} ground={1180 + walk * 130} scale={0.8 + walk * 0.35} color={C.gold} back={C.goldDark} glow={walk > 0.2 ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 520, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, smoke - 6) * (1 - fadeIn(frame, march - 4)) }}>DON'T LOOK BACK AT THE SMOKE</div>
      <Sfx at={light} name="whoosh" volume={0.3} />
      <Sfx at={march} name="check" volume={0.25} />
    </>
  );
};
