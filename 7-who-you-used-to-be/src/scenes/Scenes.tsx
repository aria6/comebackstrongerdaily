import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, pop, prog, wordFrame } from "../anim";
import { Figure, mix, POSES } from "../components/Figure";
import { BookIcon, CarIcon, CheckMark, CrownIcon, DumbbellIcon, HouseIcon, MoneyIcon, PenIcon, Strike, XMark } from "../components/Icons";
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

const Chip: React.FC<{ s: number; color?: string; children: React.ReactNode; size?: number }> = ({ s, color = C.gold, children, size = 64 }) => (
  <div style={{ fontFamily: display, fontSize: size, color, border: `5px solid ${color}`, borderRadius: 22, padding: "6px 28px", background: "rgba(11,11,13,0.6)", textTransform: "uppercase", transform: `scale(${s})`, opacity: Math.min(1, s * 1.5), whiteSpace: "nowrap" }}>
    {children}
  </div>
);

/** Foto polaroid berisi ikon */
const Polaroid: React.FC<{ top: number; left: number; w: number; h: number; rot: number; s: number; caption: string; children: React.ReactNode }> = ({ top, left, w, h, rot, s, caption, children }) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      width: w,
      height: h,
      background: "#EFE8DA",
      padding: "18px 18px 0",
      boxShadow: "0 24px 50px rgba(0,0,0,0.6)",
      transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * s})`,
      opacity: Math.min(1, s * 1.5),
    }}
  >
    <div style={{ width: "100%", height: h - 100, background: "#2A2520", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{children}</div>
    <div style={{ height: 82, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 50, color: C.bg }}>{caption}</div>
  </div>
);

/* ---------- 1. BACK: the old car, house, you ---------- */
export const BackScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const car = wordFrame("back", "car", 30);
  const house = wordFrame("back", "house", 55);
  const version = wordFrame("back", "version", 80);
  return (
    <>
      <Title lines={[{ text: "Looking" }, { text: "back.", color: C.gold }]} size={124} at={0} />
      <Polaroid top={530} left={80} w={420} h={360} rot={-6} s={pop(frame, car - 6, fps)} caption="THE OLD CAR">
        <CarIcon size={220} color={C.gold} />
      </Polaroid>
      <Polaroid top={545} left={580} w={420} h={360} rot={5} s={pop(frame, house - 6, fps)} caption="THE OLD HOUSE">
        <HouseIcon size={220} color={C.gold} />
      </Polaroid>
      <Polaroid top={935} left={290} w={500} h={440} rot={-2} s={pop(frame, version - 6, fps)} caption="THE OLD YOU">
        <svg width={460} height={340}>
          <Figure pose={POSES.fist} x={230} ground={330} scale={0.62} color={C.gold} back={C.goldDark} />
        </svg>
      </Polaroid>
      <Sfx at={car - 6} name="whoosh" volume={0.25} />
      <Sfx at={version - 6} name="whoosh" volume={0.25} />
    </>
  );
};

/* ---------- 2. COMPARE: then vs now ---------- */
export const CompareScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const compare = wordFrame("compare", "compare", 15);
  const failure = wordFrame("compare", "failure", 45);
  const stop = wordFrame("compare", "stop", 70);
  const tilt = interpolate(frame, [compare, compare + 20], [0, -14], clamp);
  const shake = frame >= stop && frame < stop + 10 ? Math.sin(frame * 3) * 12 : 0;
  const stamp = pop(frame, failure - 2, fps, 10);
  const rad = (tilt * Math.PI) / 180;
  const lx = 540 - Math.cos(rad) * 330;
  const ly = 700 - Math.sin(rad) * 330;
  const rx = 540 + Math.cos(rad) * 330;
  const ry = 700 + Math.sin(rad) * 330;
  const pan = (x: number, y: number, label: string, color: string) => (
    <g>
      <line x1={x} y1={y} x2={x - 110} y2={y + 260} stroke={C.dim} strokeWidth={5} />
      <line x1={x} y1={y} x2={x + 110} y2={y + 260} stroke={C.dim} strokeWidth={5} />
      <path d={`M${x - 150} ${y + 260} L${x + 150} ${y + 260} Q${x} ${y + 330} ${x - 150} ${y + 260} Z`} fill={color} />
      <text x={x} y={y + 230} textAnchor="middle" fontFamily={display} fontSize={78} fill={color}>
        {label}
      </text>
    </g>
  );
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
      <Swap a={<Title lines={[{ text: "Then vs. now" }]} size={130} at={0} />} b={<Title lines={[{ text: "Stop.", color: C.red }]} size={190} at={stop - 4} />} t={fadeIn(frame, stop - 4, 5)} />
      <Stage>
        <rect x={530} y={700} width={20} height={600} fill={C.steel} />
        <rect x={420} y={1290} width={240} height={30} rx={10} fill={C.steel} />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.bone} strokeWidth={16} strokeLinecap="round" />
        <circle cx={540} cy={700} r={20} fill={C.gold} />
        {pan(lx, ly, "THEN", C.gold)}
        {pan(rx, ry, "NOW", C.ash)}
      </Stage>
      <div style={{ position: "absolute", top: ry + 120, left: rx - 190, width: 380, display: "flex", justifyContent: "center", opacity: Math.min(1, stamp * 1.5), transform: `rotate(-12deg) scale(${0.6 + 0.4 * stamp})` }}>
        <div style={{ fontFamily: display, fontSize: 78, color: C.red, border: `7px solid ${C.red}`, borderRadius: 16, padding: "0 22px", background: "rgba(11,11,13,0.8)" }}>FAILURE</div>
      </div>
      <Sfx at={failure} name="impact" volume={0.35} />
      <Sfx at={stop} name="impact" volume={0.5} />
    </div>
  );
};

/* ---------- 3. GONE: let him go ---------- */
export const GoneScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const gone = wordFrame("gone", "gone", 15);
  const letW = wordFrame("gone", "let", 35);
  const mistakes = wordFrame("gone", "mistakes", 80);
  const here = wordFrame("gone", "here", 110);
  const ghost = prog(frame, gone - 4, gone + 20);
  const path = prog(frame, mistakes - 10, here);
  const chips = ["Spent it all", "Trusted wrong", "Got careless"];
  return (
    <>
      <Swap a={<Title lines={[{ text: "That man" }, { text: "is gone.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "Let him go.", color: C.gold }]} size={140} at={letW - 4} />} t={fadeIn(frame, letW - 4, 6)} />
      <Stage>
        <Figure pose={POSES.fist} x={250} ground={900} scale={0.78} color={C.gold} back={C.goldDark} opacity={1 - ghost * 0.8} />
        <path d="M250 930 C 300 1100, 620 1000, 820 1220" fill="none" stroke={C.ash} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" opacity={path} />
        <line x1={600} y1={1330} x2={1040} y2={1330} stroke={C.steel} strokeWidth={6} />
        <Figure pose={POSES.stand} x={820} ground={1328} scale={0.5} opacity={fadeIn(frame, here - 6)} />
        <g opacity={fadeIn(frame, here - 2)} transform={`translate(820 ${1060 - Math.abs(Math.sin(frame / 8)) * 14})`}>
          <path d="M0 60 C -40 10, -40 -40, 0 -40 C 40 -40, 40 10, 0 60 Z" fill={C.red} />
          <circle cx={0} cy={-8} r={14} fill={C.bg} />
        </g>
      </Stage>
      {chips.map((c, i) => {
        const pos = [
          { top: 930, left: 330 },
          { top: 1050, left: 90 },
          { top: 1170, left: 200 },
        ][i];
        return (
          <div key={c} style={{ position: "absolute", ...pos }}>
            <Chip s={pop(frame, mistakes - 6 + i * 6, fps, 12)} color={C.red} size={50}>
              {c}
            </Chip>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 1345, left: 650, width: 340, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.dim, opacity: fadeIn(frame, here) }}>YOU ARE HERE</div>
      <Sfx at={mistakes - 6} name="tick" volume={0.3} />
    </>
  );
};

/* ---------- 4. BETTER: not him, someone better ---------- */
export const BetterScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const him = wordFrame("better", "him", 30);
  const better = wordFrame("better", "better", 60);
  const wiser = wordFrame("better", "wiser", 80);
  const careless = wordFrame("better", "careless", 150);
  const grow = prog(frame, better - 6, better + 14);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Not him" }, { text: "again.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "Someone" }, { text: "better.", color: C.gold }]} size={124} at={better - 4} />} t={fadeIn(frame, better - 4, 6)} />
      <Stage>
        <line x1={60} y1={1100} x2={1020} y2={1100} stroke={C.steel} strokeWidth={6} />
        <Figure pose={POSES.fist} x={260} ground={1098} scale={0.72} color={C.ash} back={C.steel} opacity={0.6} />
        <line x1={430} y1={850} x2={430 + 160 * grow} y2={850} stroke={C.gold} strokeWidth={12} strokeDasharray="4 22" strokeLinecap="round" />
        <path d={`M${590 * grow + 430 * (1 - grow)} 820 L${630 * grow + 430 * (1 - grow)} 850 L${590 * grow + 430 * (1 - grow)} 880 Z`} fill={C.gold} opacity={grow} />
        <Figure pose={POSES.stand} x={800} ground={1098} scale={0.7 + 0.3 * grow} color={C.gold} back={C.goldDark} opacity={grow} glow={grow > 0.5 ? "rgba(232,176,75,0.5)" : undefined} />
      </Stage>
      <div style={{ position: "absolute", top: 640, left: 120 }}>
        <XMark size={280} p={prog(frame, him, him + 12)} />
      </div>
      <div style={{ position: "absolute", top: 1140, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <Chip s={pop(frame, better, fps, 12)}>Better</Chip>
          <Chip s={pop(frame, wiser - 4, fps, 12)}>Wiser</Chip>
        </div>
        <Chip s={pop(frame, careless - 6, fps, 12)} size={58}>
          Never careless again
        </Chip>
      </div>
      <Sfx at={him} name="impact" volume={0.35} />
      <Sfx at={better} name="check" volume={0.4} />
      <Sfx at={careless - 6} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 5. YESTERDAY: only competition ---------- */
export const YesterdayScene: React.FC<SP> = ({ duration }) => {
  const { frame, fps } = useF();
  const yesterday = wordFrame("yesterday", "yesterday", 40);
  const old = wordFrame("yesterday", "old", 70);
  const other = wordFrame("yesterday", "other", 95);
  const score = frame > duration - 40 ? 1 : 0;
  const nots = [
    { t: "Not your old self", at: old },
    { t: "Not other people", at: other },
  ];
  return (
    <>
      <Title lines={[{ text: "Your only" }, { text: "competition.", color: C.gold }]} size={118} at={0} />
      <div style={{ position: "absolute", top: 510, left: 100, width: 880, height: 360, borderRadius: 30, background: "#121214", border: `5px solid ${C.steel}`, display: "flex", alignItems: "center", justifyContent: "space-around", opacity: fadeIn(frame, 4), transform: `scale(${pop(frame, yesterday - 10, fps)})` }}>
        {[
          { t: "Yesterday", n: 0, c: C.dim },
          { t: "Today", n: score, c: C.gold },
        ].map((s) => (
          <div key={s.t} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: body, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: s.c, textTransform: "uppercase" }}>{s.t}</div>
            <div style={{ fontFamily: display, fontSize: 200, lineHeight: 1, color: s.c }}>{s.n}</div>
          </div>
        ))}
        <div style={{ position: "absolute", left: 430, top: 100, width: 20, height: 160, background: C.steel, borderRadius: 10 }} />
      </div>
      {nots.map((n, i) => {
        const st = prog(frame, n.at + 8, n.at + 18);
        return (
          <div key={n.t} style={{ position: "absolute", top: 940 + i * 160, width: "100%", display: "flex", justifyContent: "center", opacity: fadeIn(frame, n.at - 6) * (1 - st * 0.4) }}>
            <div style={{ position: "relative", fontFamily: display, fontSize: 96, color: C.ink, textTransform: "uppercase" }}>
              {n.t}
              <Strike w={n.t.length * 40} p={st} />
            </div>
          </div>
        );
      })}
      <Sfx at={yesterday} name="check" volume={0.35} />
      <Sfx at={duration - 40} name="check" volume={0.4} />
    </>
  );
};

/* ---------- 6. QUESTIONS: did you...? ---------- */
export const QuestionsScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const rows = [
    { w: "train", f: 15, icon: <DumbbellIcon size={130} />, t: "Train harder?" },
    { w: "earn", f: 40, icon: <MoneyIcon size={130} />, t: "Earn a bit more?" },
    { w: "read", f: 65, icon: <BookIcon size={130} />, t: "Read something?" },
    { w: "disciplined", f: 100, icon: <CheckMark size={110} p={1} />, t: "Stay disciplined?" },
  ].map((r) => ({ ...r, at: wordFrame("questions", r.w, r.f) }));
  const winning = wordFrame("questions", "winning", 140);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Ask yourself." }]} size={130} at={0} />} b={<Title lines={[{ text: "You're" }, { text: "winning.", color: C.gold }]} size={124} at={winning - 4} />} t={fadeIn(frame, winning - 4, 6)} />
      {rows.map((r, i) => {
        const s = pop(frame, r.at - 8, fps, 13);
        const c = prog(frame, r.at + 10, r.at + 18);
        return (
          <div key={i} style={{ position: "absolute", top: 515 + i * 200, left: 70, width: 940, height: 178, borderRadius: 28, background: c > 0.5 ? "rgba(232,176,75,0.12)" : "rgba(43,43,49,0.8)", border: `4px solid ${c > 0.5 ? C.gold : C.steel}`, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 140}px)` }}>
            <div style={{ width: 140, display: "flex", justifyContent: "center" }}>{r.icon}</div>
            <div style={{ flex: 1, fontFamily: display, fontSize: 80, color: C.ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.t}</div>
            <CheckMark size={96} p={c} />
            <Sfx at={r.at + 10} name="check" volume={0.3} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- 7. NOBODY: especially when nobody sees it ---------- */
export const NobodyScene: React.FC<SP> = () => {
  const { frame } = useF();
  const especially = wordFrame("nobody", "especially", 40);
  const bob = (1 - Math.cos(frame / 8)) / 2;
  const light = fadeIn(frame, 0, 16);
  return (
    <>
      <Swap a={<Title lines={[{ text: "Nobody" }, { text: "sees it.", color: C.dim }]} size={124} at={0} />} b={<Title lines={[{ text: "Especially" }, { text: "then.", color: C.gold }]} size={124} at={especially - 4} />} t={fadeIn(frame, especially - 4, 6)} />
      <Stage>
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.gold} stopOpacity={0.05} />
            <stop offset="1" stopColor={C.gold} stopOpacity={0.35} />
          </linearGradient>
        </defs>
        <path d="M480 480 L600 480 L860 1330 L220 1330 Z" fill="url(#beam)" opacity={light} />
        <ellipse cx={540} cy={1330} rx={330} ry={40} fill={C.gold} opacity={0.25 * light} />
        <Figure pose={mix(POSES.pushup, POSES.pushdown, bob)} x={560} ground={1328} scale={1.1} color={frame > especially ? C.gold : C.bone} back={frame > especially ? C.goldDark : C.boneDark} />
      </Stage>
      <Sfx at={especially} name="check" volume={0.35} />
    </>
  );
};

/* ---------- 8. OUTRO: your best chapter ---------- */
export const OutroScene: React.FC<SP> = () => {
  const { frame, fps } = useF();
  const past = wordFrame("outro", "past", 40);
  const chapter = wordFrame("outro", "chapter", 70);
  const writing = wordFrame("outro", "writing", 130);
  const fade = prog(frame, past - 4, past + 20);
  const book = pop(frame, chapter - 6, fps, 14);
  const write = prog(frame, writing - 10, writing + 40);
  const frames = [<CarIcon key="c" size={150} color={C.gold} />, <HouseIcon key="h" size={150} color={C.gold} />, <CrownIcon key="k" size={150} />, <MoneyIcon key="m" size={150} />];
  return (
    <>
      <Swap a={<Title lines={[{ text: "Stop replaying" }, { text: "the past.", color: C.dim }]} size={112} at={0} />} b={<Title lines={[{ text: "Your best chapter" }, { text: "is now.", color: C.gold }]} size={112} at={chapter - 4} />} t={fadeIn(frame, chapter - 4, 6)} />
      <div style={{ position: "absolute", top: 500, left: -((frame * 6) % 240), width: 1600, height: 240, background: "#141416", borderTop: `14px dashed ${C.steel}`, borderBottom: `14px dashed ${C.steel}`, display: "flex", alignItems: "center", gap: 40, paddingLeft: 30, opacity: 1 - fade * 0.75, filter: `grayscale(${fade})` }}>
        {[...frames, ...frames].map((f, i) => (
          <div key={i} style={{ width: 200, height: 180, background: "#2A2520", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {f}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 800, left: 190, width: 700, height: 500, opacity: Math.min(1, book * 1.5), transform: `scale(${0.7 + 0.3 * book})` }}>
        <svg width={700} height={500} viewBox="0 0 700 500" style={{ position: "absolute" }}>
          <path d="M350 60 Q200 10 20 40 L20 470 Q200 440 350 490 Z" fill={C.ink} />
          <path d="M350 60 Q500 10 680 40 L680 470 Q500 440 350 490 Z" fill={C.bone} />
          <line x1={350} y1={60} x2={350} y2={490} stroke={C.boneDark} strokeWidth={6} />
          {Array.from({ length: 6 }).map((_, k) => {
            const p = Math.min(1, Math.max(0, write * 6 - k));
            return <rect key={k} x={400} y={210 + k * 40} width={230 * p} height={10} rx={5} fill={C.ash} />;
          })}
        </svg>
        <div style={{ position: "absolute", top: 90, left: 40, width: 290, textAlign: "center", fontFamily: display, fontSize: 64, lineHeight: 1.05, color: C.bg }}>
          CHAPTER
          <br />
          <span style={{ color: C.goldDark, fontSize: 120 }}>NOW</span>
        </div>
        <div style={{ position: "absolute", top: 120, left: 380, width: 280, textAlign: "center", fontFamily: display, fontSize: 52, color: C.bg }}>YOU WRITE IT</div>
        <div style={{ position: "absolute", top: 160 + Math.min(5, Math.floor(write * 6)) * 40, left: 380 + (((write * 6) % 1) * 230), opacity: write > 0 && write < 1 ? 1 : 0 }}>
          <PenIcon size={120} />
        </div>
      </div>
      <Sfx at={chapter - 6} name="whoosh" volume={0.3} />
      <Sfx at={writing} name="check" volume={0.25} />
    </>
  );
};
