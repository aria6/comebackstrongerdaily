import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { chain, Figure, POSES } from "../components/Figure";
import { CheckMark, DropIcon, MindIcon, PhoneIcon, ShoeIcon, XMark } from "../components/Icons";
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

/** Telapak tangan terbuka; callus 0..1 = kapalan makin tebal */
const Hand: React.FC<{ x: number; y: number; s?: number; callus: number }> = ({ x, y, s = 1, callus }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-90, -30, 30, 90].map((fx, i) => (
      <rect key={i} x={fx - 26} y={-260 + (i === 0 || i === 3 ? 40 : 0)} width={52} height={200} rx={26} fill="#B98A63" />
    ))}
    <rect x={-130} y={-90} width={260} height={250} rx={70} fill="#B98A63" />
    <rect x={110} y={-30} width={52} height={150} rx={26} fill="#B98A63" transform="rotate(-35 136 45)" />
    {[-90, -30, 30, 90].map((fx, i) => (
      <ellipse key={i} cx={fx} cy={-70} rx={22 + 6 * callus} ry={14 + 4 * callus} fill="#E2C38E" opacity={callus} />
    ))}
    <ellipse cx={0} cy={60} rx={70 * callus} ry={26 * callus} fill="#E2C38E" opacity={0.6 * callus} />
    <path d="M-80 20 Q0 60 80 10" fill="none" stroke="#8C6446" strokeWidth={5} opacity={0.6} />
  </g>
);

/* ---------- 1. HANDS: a worker's hands ---------- */
export const HandsScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const calloused = wordFrame("hands", "calloused", 30);
  const day = wordFrame("hands", "day", 60);
  const again = wordFrame("hands", "again", 120);
  const callus = interpolate(frame, [calloused - 10, duration - 10], [0.15, 1], clamp);
  const days = Math.floor(interpolate(frame, [day, duration], [1, 365], clamp));
  return (
    <>
      <Title lines={[{ text: "A worker's" }, { text: "hands.", color: "#E2C38E" }]} size={124} at={0} />
      <Stage>
        <Hand x={540} y={1000} s={1.25} callus={callus} />
      </Stage>
      <div style={{ position: "absolute", top: 1240, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        <Chip s={pop(frame, day - 4, fps, 12)} color={C.dim} size={54}>
          {`Day ${days}`}
        </Chip>
        <Chip s={pop(frame, again - 4, fps, 12)} size={54}>
          Again and again
        </Chip>
      </div>
    </>
  );
};

/* ---------- 2. GOGGINS: callus your mind ---------- */
export const GogginsScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const goggins = wordFrame("goggins", "goggins", 10);
  const mind = wordFrame("goggins", "mind", 100);
  const calls = wordFrame("goggins", "callusing", 140);
  const shell = prog(frame, calls - 6, calls + 20);
  return (
    <>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.dim, whiteSpace: "nowrap", opacity: fadeIn(frame, goggins) }}>RETIRED NAVY SEAL, ULTRAMARATHON RUNNER</div>
      <Big top={320} size={140} color={C.ink} s={pop(frame, goggins - 4, fps)}>
        David Goggins
      </Big>
      <div style={{ position: "absolute", top: 560, width: "100%", display: "flex", justifyContent: "center", opacity: 0.3 + 0.7 * fadeIn(frame, mind - 10) }}>
        <div style={{ position: "relative" }}>
          <MindIcon size={460} on={shell} />
          <svg width={460} height={460} viewBox="0 0 200 200" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M40 90 Q40 20 100 16 Q164 18 170 86" fill="none" stroke={C.gold} strokeWidth={10 * shell} strokeLinecap="round" opacity={shell} style={{ filter: `drop-shadow(0 0 ${12 * shell}px ${C.gold})` }} />
          </svg>
        </div>
      </div>
      <Big top={1110} size={130} color={C.gold} s={pop(frame, calls - 4, fps)}>
        Callus your mind
      </Big>
      <Sfx at={calls} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 3. HOW: uncomfortable, on purpose, every day ---------- */
export const HowScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { t: "Uncomfortable", w: "uncomfortable", f: 40 },
    { t: "On purpose", w: "purpose", f: 70 },
    { t: "Every single day", w: "single", f: 95 },
  ].map((r) => ({ ...r, at: wordFrame("how", r.w, r.f) }));
  return (
    <>
      <Title lines={[{ text: "How?" }]} size={170} at={0} />
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 8, fps, 13);
        const c = prog(frame, r.at + 4, r.at + 12);
        return (
          <div key={r.t} style={{ position: "absolute", top: 520 + i * 260, left: 90, width: 900, height: 220, borderRadius: 30, background: c > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)", border: `5px solid ${c > 0.5 ? C.gold : C.steel}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            <div style={{ fontFamily: display, fontSize: 96, color: C.ink, textTransform: "uppercase" }}>{r.t}</div>
            <CheckMark size={110} p={c} />
            <Sfx at={r.at + 4} name="check" volume={0.3} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 4. STORY: 300 lbs, three attempts ---------- */
export const StoryScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const pounds = wordFrame("story", "pounds", 50);
  const three = wordFrame("story", "three", 80, 1); // "three hundred", lalu "three attempts"
  const built = wordFrame("story", "built", 170);
  const lbs = Math.round(interpolate(frame, [pounds - 20, pounds], [180, 297], clamp));
  const tries = [0, 1, 2].map((i) => ({ at: three + i * 10, ok: i === 2 }));
  return (
    <>
      <Swap a={<Title lines={[{ text: "His" }, { text: "start.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "Pain" }, { text: "built him.", color: C.gold }]} size={124} at={built - 6} />} t={fadeIn(frame, built - 6, 8)} />
      <div style={{ position: "absolute", top: 510, left: 90, width: 420, height: 380, borderRadius: 30, background: "rgba(43,43,49,0.85)", border: `4px solid ${C.steel}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: fadeIn(frame, pounds - 24) }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 5, color: C.dim }}>WEIGHED</div>
        <div style={{ fontFamily: display, fontSize: 160, lineHeight: 1, color: C.red }}>{lbs}</div>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.ink }}>POUNDS</div>
      </div>
      <div style={{ position: "absolute", top: 510, left: 560, width: 430, height: 380, borderRadius: 30, background: "rgba(43,43,49,0.85)", border: `4px solid ${C.steel}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, opacity: fadeIn(frame, three - 10) }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 5, color: C.dim }}>SEAL TRAINING</div>
        <div style={{ display: "flex", gap: 14 }}>
          {tries.map((t, i) => (
            <div key={i} style={{ width: 110, height: 110, transform: `scale(${pop(frame, t.at, fps, 12)})` }}>
              {t.ok ? <CheckMark size={110} p={prog(frame, t.at, t.at + 10)} /> : <XMark size={110} p={prog(frame, t.at, t.at + 10)} />}
            </div>
          ))}
        </div>
        <div style={{ fontFamily: display, fontSize: 56, color: C.gold }}>3RD ATTEMPT</div>
      </div>
      <Stage>
        <line x1={300} y1={1300} x2={780} y2={1300} stroke={C.gold} strokeWidth={6} opacity={0.6} />
        <Figure pose={chain([[0, POSES.kneel], [1, POSES.fist]], prog(frame, built - 10, built + 14))} x={540} ground={1298} scale={0.8} color={C.gold} back={C.goldDark} glow={frame > built ? "rgba(240,138,60,0.6)" : undefined} />
      </Stage>
      {tries.map((t, i) => (
        <Sfx key={i} at={t.at} name={t.ok ? "check" : "impact"} volume={0.3} />
      ))}
    </>
  );
};

/* ---------- 5. YOU: small pain, every day ---------- */
export const YouScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { t: "Cold shower", w: "cold", f: 45, icon: <DropIcon size={130} /> },
    { t: "Extra mile", w: "extra", f: 70, icon: <ShoeIcon size={130} /> },
    { t: "The scary call", w: "call", f: 95, icon: <PhoneIcon size={140} rings={0} /> },
  ].map((r) => ({ ...r, at: wordFrame("you", r.w, r.f) }));
  const small = wordFrame("you", "small", 130);
  return (
    <>
      <Title lines={[{ text: "No war needed.", color: C.dim }]} size={120} at={0} />
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 8, fps, 13);
        const c = prog(frame, r.at + 6, r.at + 14);
        return (
          <div key={r.t} style={{ position: "absolute", top: 510 + i * 220, left: 70, width: 940, height: 190, borderRadius: 28, background: c > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)", border: `4px solid ${c > 0.5 ? C.gold : C.steel}`, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            <div style={{ width: 140, display: "flex", justifyContent: "center" }}>{r.icon}</div>
            <div style={{ flex: 1, fontFamily: display, fontSize: 84, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.t}</div>
            <CheckMark size={96} p={c} />
            <Sfx at={r.at + 6} name="check" volume={0.3} />
          </div>
        );
      })}
      <Big top={1200} size={110} color={C.gold} s={pop(frame, small - 4, fps)}>
        Small pain, daily
      </Big>
    </>
  );
};

/* ---------- 6. OUTRO: a callus, not an open wound ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const hit = wordFrame("outro", "hit", 25);
  const callus = wordFrame("outro", "callus", 70);
  const mind = wordFrame("outro", "mind", 110);
  const impact = prog(frame, hit + 20, hit + 30);
  const shake = frame >= hit + 28 && frame < hit + 36 ? Math.sin(frame * 3) * 6 : 0;
  return (
    <>
      <Swap a={<Title lines={[{ text: "Life will" }, { text: "hit again.", color: C.red }]} size={124} at={hit - 10} />} b={<Title lines={[{ text: "Callus" }, { text: "your mind.", color: C.gold }]} size={124} at={mind - 6} />} t={fadeIn(frame, mind - 6, 10)} />
      <div style={{ position: "absolute", top: 560, width: "100%", display: "flex", justifyContent: "center", transform: `translateX(${shake}px)` }}>
        <div style={{ position: "relative" }}>
          <MindIcon size={460} on={1} />
          <svg width={460} height={460} viewBox="0 0 200 200" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M40 90 Q40 20 100 16 Q164 18 170 86" fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${C.gold})` }} />
          </svg>
        </div>
      </div>
      <Stage>
        {/* pukulan dari kiri yang memantul */}
        <g transform={`translate(${interpolate(frame, [hit, hit + 28, hit + 40], [-260, 250, 120], clamp)} 0)`} opacity={fadeIn(frame, hit)}>
          <rect x={0} y={700} width={150} height={110} rx={40} fill={C.red} />
          <rect x={-120} y={730} width={130} height={50} rx={20} fill="#8C2A20" />
        </g>
        {impact > 0 &&
          impact < 1 &&
          Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <circle key={i} cx={400 + Math.cos(a) * 60 * impact * 2} cy={755 + Math.sin(a) * 60 * impact * 2} r={7} fill={C.gold} opacity={1 - impact} />;
          })}
      </Stage>
      <div style={{ position: "absolute", top: 1100, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        <Chip s={pop(frame, callus - 4, fps, 12)} size={60}>
          A callus
        </Chip>
        <Chip s={pop(frame, callus + 10, fps, 12)} color={C.red} size={60}>
          Not a wound
        </Chip>
      </div>
      <Sfx at={hit + 28} name="impact" volume={0.3} />
      <Sfx at={mind} name="check" volume={0.25} />
    </>
  );
};
