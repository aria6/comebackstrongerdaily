import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { chain, Figure, POSES } from "../components/Figure";
import { FlameIcon, HeartIcon, MoonIcon, Strike } from "../components/Icons";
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

/** Karangan daun salam (laurel) yang tumbuh dari bawah, p 0..1 */
export const Laurel: React.FC<{ cx: number; cy: number; r: number; p: number }> = ({ cx, cy, r, p }) => {
  const leaves = 11;
  const side = (dir: 1 | -1) =>
    Array.from({ length: leaves }).map((_, i) => {
      const t = i / (leaves - 1);
      if (t > p) return null;
      const a = Math.PI / 2 + dir * (0.25 + t * 2.3);
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const rot = (a * 180) / Math.PI + (dir === 1 ? 70 : 110);
      return <ellipse key={`${dir}-${i}`} cx={x} cy={y} rx={30} ry={13} fill={i % 2 ? C.gold : C.goldDark} transform={`rotate(${rot} ${x} ${y})`} />;
    });
  return (
    <g>
      <path d={`M${cx - 20} ${cy + r} A${r} ${r} 0 0 1 ${cx - r * 0.9} ${cy - r * 0.4}`} fill="none" stroke={C.goldDark} strokeWidth={6} opacity={p} />
      <path d={`M${cx + 20} ${cy + r} A${r} ${r} 0 0 0 ${cx + r * 0.9} ${cy - r * 0.4}`} fill="none" stroke={C.goldDark} strokeWidth={6} opacity={p} />
      {side(1)}
      {side(-1)}
    </g>
  );
};

/* ---------- 1. LATIN: amor fati, love of fate ---------- */
export const LatinScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const love = wordFrame("latin", "love", 30);
  const nietzsche = wordFrame("latin", "nietzsche", 70);
  const greatness = wordFrame("latin", "greatness", 100);
  return (
    <>
      <Stage>
        <Laurel cx={540} cy={720} r={330} p={prog(frame, 0, love + 20)} />
      </Stage>
      <Big top={560} size={190} color={C.gold} s={pop(frame, 0, fps, 12)} spacing={6}>
        Amor fati
      </Big>
      <div style={{ position: "absolute", top: 790, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 52, letterSpacing: 10, color: C.ink, opacity: fadeIn(frame, love - 4) }}>LOVE OF FATE</div>
      <div style={{ position: "absolute", top: 1120, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ fontFamily: body, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.dim, opacity: fadeIn(frame, nietzsche - 4) }}>FRIEDRICH NIETZSCHE</div>
        <Chip s={pop(frame, greatness - 4, fps, 12)} size={60}>
          Formula for greatness
        </Chip>
      </div>
      <Sfx at={greatness} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 2. MEANING: accept, survive, love ---------- */
export const MeaningScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const steps = [
    { t: "Accept it", w: "accept", f: 25, c: C.ash, h: 220 },
    { t: "Survive it", w: "survive", f: 60, c: C.boneDark, h: 380 },
    { t: "Love it", w: "love", f: 90, c: C.gold, h: 560 },
  ].map((s) => ({ ...s, at: wordFrame("meaning", s.w, s.f) }));
  const made = wordFrame("meaning", "made", 115);
  return (
    <>
      <Title lines={[{ text: "Not just" }, { text: "accept it.", color: C.dim }]} size={124} at={0} />
      <div style={{ position: "absolute", top: 600, left: 110, width: 860, height: 700, display: "flex", alignItems: "flex-end", gap: 30 }}>
        {steps.map((s, i) => {
          const g = prog(frame, s.at - 6, s.at + 10);
          return (
            <div key={s.t} style={{ flex: 1, height: s.h * g, borderRadius: "24px 24px 0 0", background: i === 2 ? `linear-gradient(180deg, ${C.gold}, ${C.goldDark})` : s.c, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", paddingTop: 24, opacity: g > 0 ? 1 : 0 }}>
              {i === 2 && g > 0.6 && <HeartIcon size={110} color={C.red} />}
              <div style={{ fontFamily: display, fontSize: 56, color: i === 2 ? C.bg : C.ink, textTransform: "uppercase", textAlign: "center", lineHeight: 1, marginTop: 8 }}>{s.t}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 1320, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 42, letterSpacing: 8, color: C.gold, opacity: fadeIn(frame, made - 4) }}>BECAUSE IT MADE YOU</div>
      {steps.map((s) => (
        <Sfx key={s.t} at={s.at} name="check" volume={0.3} />
      ))}
    </>
  );
};

/* ---------- 3. HARD: how do you love this? ---------- */
export const HardScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const crazy = wordFrame("hard", "crazy", 15);
  const items = [
    { t: "The divorce", w: "divorce", f: 70 },
    { t: "The bankruptcy", w: "bankruptcy", f: 95 },
    { t: "Sleepless nights", w: "nights", f: 120 },
  ].map((i) => ({ ...i, at: wordFrame("hard", i.w, i.f) }));
  return (
    <>
      <Title lines={[{ text: "Love this?", color: C.red }]} size={150} at={crazy - 6} />
      {items.map((it, i) => {
        const s = pop(frame, it.at - 6, fps, 13);
        return (
          <div key={it.t} style={{ position: "absolute", top: 520 + i * 260, left: 90, width: 900, height: 220, borderRadius: 28, background: "rgba(216,64,46,0.12)", border: `4px solid ${C.red}`, display: "flex", alignItems: "center", gap: 36, padding: "0 40px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * (i % 2 ? 140 : -140)}px)` }}>
            {i === 2 ? <MoonIcon size={140} /> : <HeartIcon size={140} color={i === 0 ? C.red : C.ash} />}
            <div style={{ fontFamily: display, fontSize: 92, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{it.t}</div>
            <Sfx at={it.at - 6} name="impact" volume={0.25} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 4. BECAUSE: the fall woke you up ---------- */
export const BecauseScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const chips = [
    { t: "Comfortable", w: "comfortable", f: 60 },
    { t: "Careless", w: "careless", f: 80 },
    { t: "Asleep", w: "asleep", f: 100 },
  ].map((c) => ({ ...c, at: wordFrame("because", c.w, c.f) }));
  const woke = wordFrame("because", "woke", 130);
  const hunger = wordFrame("because", "hunger", 170);
  const up = prog(frame, woke - 4, woke + 30);
  const pose = chain([[0, POSES.lying], [0.4, POSES.slump], [0.7, POSES.kneel], [1, POSES.stand]], up);
  const gold = up > 0.8;
  return (
    <>
      <Swap a={<Title lines={[{ text: "The old" }, { text: "you.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "The fall" }, { text: "woke you up.", color: C.gold }]} size={118} at={woke - 4} />} t={fadeIn(frame, woke - 4, 6)} />
      <div style={{ position: "absolute", top: 545, width: "100%", display: "flex", justifyContent: "center", gap: 14, opacity: 1 - up * 0.6 }}>
        {chips.map((c) => (
          <Chip key={c.t} s={pop(frame, c.at - 4, fps, 12)} color={C.dim} size={54}>
            {c.t}
          </Chip>
        ))}
      </div>
      <Stage>
        <line x1={120} y1={1250} x2={960} y2={1250} stroke={gold ? C.gold : C.steel} strokeWidth={6} />
        <Figure pose={pose} x={520} ground={1248} scale={1.1} color={gold ? C.gold : C.bone} back={gold ? C.goldDark : C.boneDark} glow={gold ? "rgba(240,138,60,0.6)" : undefined} />
        {up < 0.2 &&
          [0, 1, 2].map((k) => {
            const t = ((frame / 30 + k * 0.33) % 1);
            return (
              <text key={k} x={700 + t * 80 + k * 10} y={1150 - t * 160} fontFamily={display} fontSize={50 + k * 12} fill={C.dim} opacity={1 - t}>
                Z
              </text>
            );
          })}
      </Stage>
      <div style={{ position: "absolute", top: 1290, width: "100%", display: "flex", justifyContent: "center" }}>
        <Chip s={pop(frame, hunger - 4, fps, 12)} color={C.dawn} size={64}>
          The pain gave you hunger
        </Chip>
      </div>
      <Sfx at={woke} name="rise" volume={0.3} />
      <Sfx at={hunger} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 5. FUEL: every bad thing is fuel ---------- */
export const FuelScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const fuel = wordFrame("fuel", "fuel", 30);
  const items = [
    { t: "BETRAYAL", w: "betrayal", f: 50 },
    { t: "SHAME", w: "shame", f: 70 },
    { t: "EMPTY ACCOUNT", w: "empty", f: 90 },
  ].map((i) => ({ ...i, at: wordFrame("fuel", i.w, i.f) }));
  const change = wordFrame("fuel", "change", 130);
  const use = wordFrame("fuel", "use", 160);
  const fed = items.filter((i) => frame > i.at + 20).length;
  const flame = 0.45 + fed * 0.18 + prog(frame, use, use + 10) * 0.1;
  const st = prog(frame, use - 6, use + 4);
  return (
    <>
      <Title lines={[{ text: "Now it's" }, { text: "fuel.", color: C.dawn }]} size={124} at={fuel - 10} />
      <div style={{ position: "absolute", top: 720, width: "100%", display: "flex", justifyContent: "center" }}>
        <FlameIcon size={420} p={Math.min(1, flame)} t={frame} />
      </div>
      {items.map((it, i) => {
        const t = prog(frame, it.at, it.at + 22);
        const x0 = [120, 400, 680][i];
        return (
          <div key={it.t} style={{ position: "absolute", top: 540 + t * 380, left: x0 + (540 - 140 - x0) * t, width: 280, textAlign: "center", fontFamily: display, fontSize: 52, color: C.ink, background: C.steel, borderRadius: 16, padding: "8px 0", opacity: fadeIn(frame, it.at - 6) * (1 - t * 0.9), transform: `scale(${1 - t * 0.6}) rotate(${t * 30 * (i - 1)}deg)` }}>
            {it.t}
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 1200, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, change - 6) * (1 - st) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 84, color: C.dim }}>
          CAN'T CHANGE IT
          <Strike w={560} p={st} />
        </div>
      </div>
      <Big top={1200} size={110} color={C.gold} s={pop(frame, use, fps)}>
        Use every bit
      </Big>
      {items.map((it) => (
        <Sfx key={it.t} at={it.at + 20} name="whoosh" volume={0.25} />
      ))}
    </>
  );
};

/* ---------- 6. OUTRO: this was meant for me ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const why = wordFrame("outro", "why", 45);
  const meant = wordFrame("outro", "meant", 100);
  const amor = wordFrame("outro", "amor", 130);
  const st = prog(frame, meant - 10, meant);
  return (
    <>
      <div style={{ position: "absolute", top: 260, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, why - 6) * (1 - st * 0.5) }}>
        <div style={{ position: "relative", fontFamily: display, fontSize: 110, color: C.dim }}>
          WHY ME?
          <Strike w={400} p={st} />
        </div>
      </div>
      <Big top={420} size={110} color={C.ink} s={pop(frame, meant - 4, fps)}>
        This was meant for me.
      </Big>
      <Stage>
        <Laurel cx={540} cy={930} r={280} p={prog(frame, meant, amor + 20)} />
        <line x1={380} y1={1330} x2={700} y2={1330} stroke={C.gold} strokeWidth={6} opacity={0.6} />
      </Stage>
      <Big top={860} size={150} color={C.gold} s={pop(frame, amor - 2, fps, 14)} spacing={6}>
        Amor fati
      </Big>
      <Stage>
        <Figure pose={POSES.fist} x={540} ground={1328} scale={0.5} color={C.gold} back={C.goldDark} glow="rgba(240,138,60,0.6)" opacity={fadeIn(frame, meant)} />
      </Stage>
      <Sfx at={meant} name="check" volume={0.3} />
    </>
  );
};
