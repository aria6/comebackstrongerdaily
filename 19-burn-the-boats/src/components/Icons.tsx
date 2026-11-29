import React from "react";
import { C } from "../theme";

/** Semua ikon digambar SVG (viewBox 200x200), tanpa karakter teks/emoji. */
const Box: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>
    {children}
  </svg>
);

type I = { size?: number; color?: string };

export const MoneyIcon: React.FC<I> = ({ size = 160, color = C.gold }) => (
  <Box size={size}>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${18 + i * 8} ${112 - i * 34})`}>
        <rect width={150} height={70} rx={10} fill={i === 2 ? color : C.goldDark} stroke={C.bg} strokeWidth={5} />
        <circle cx={75} cy={35} r={18} fill="none" stroke={C.bg} strokeWidth={6} />
        <rect x={14} y={12} width={14} height={46} rx={4} fill={C.bg} opacity={0.35} />
        <rect x={122} y={12} width={14} height={46} rx={4} fill={C.bg} opacity={0.35} />
      </g>
    ))}
  </Box>
);

export const HeartIcon: React.FC<I & { split?: number }> = ({ size = 160, color = C.red, split = 0 }) => {
  const half = (side: 1 | -1) => (
    <g transform={`translate(${side * split * 16} ${split * 10}) rotate(${side * split * 10} 100 170)`}>
      <path
        d={
          side === -1
            ? "M100 170 C40 130 10 95 20 60 C30 25 80 20 100 55 L88 85 L108 105 L92 130 Z"
            : "M100 170 C160 130 190 95 180 60 C170 25 120 20 100 55 L88 85 L108 105 L92 130 Z"
        }
        fill={color}
      />
    </g>
  );
  return (
    <Box size={size}>
      {half(-1)}
      {half(1)}
    </Box>
  );
};

export const SelfIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <circle cx={100} cy={70} r={40} fill={color} />
    <path d="M30 190 C30 130 60 118 100 118 C140 118 170 130 170 190 Z" fill={color} />
  </Box>
);

export const BedIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <rect x={20} y={60} width={16} height={110} rx={6} fill={color} />
    <rect x={164} y={100} width={16} height={70} rx={6} fill={color} />
    <rect x={30} y={110} width={145} height={36} rx={8} fill={color} />
    <rect x={44} y={86} width={46} height={26} rx={10} fill={C.gold} />
    <rect x={92} y={96} width={80} height={16} rx={6} fill={C.boneDark} />
  </Box>
);

export const GlassIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <path d="M50 30 L150 30 L136 180 L64 180 Z" fill="none" stroke={color} strokeWidth={12} strokeLinejoin="round" />
    <path d="M58 90 L142 90 L135 172 L65 172 Z" fill="#5FA8D3" />
    <path d="M100 52 C112 68 116 76 116 84 A16 16 0 0 1 84 84 C84 76 88 68 100 52 Z" fill="#5FA8D3" />
  </Box>
);

export const DoorSunIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <circle cx={140} cy={60} r={26} fill={C.dawn} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <line key={i} x1={140 + Math.cos(a) * 36} y1={60 + Math.sin(a) * 36} x2={140 + Math.cos(a) * 50} y2={60 + Math.sin(a) * 50} stroke={C.dawn} strokeWidth={8} strokeLinecap="round" />
      );
    })}
    <rect x={30} y={60} width={80} height={125} rx={6} fill="none" stroke={color} strokeWidth={12} />
    <path d="M42 72 L90 82 L90 185 L42 175 Z" fill={color} />
    <circle cx={80} cy={130} r={6} fill={C.bg} />
  </Box>
);

export const SparkIcon: React.FC<I> = ({ size = 130, color = C.gold }) => (
  <Box size={size}>
    <path d="M100 10 L120 80 L190 100 L120 120 L100 190 L80 120 L10 100 L80 80 Z" fill={color} />
  </Box>
);

export const RepeatIcon: React.FC<I> = ({ size = 130, color = C.gold }) => (
  <Box size={size}>
    <path d="M40 100 A60 60 0 0 1 150 66" fill="none" stroke={color} strokeWidth={16} strokeLinecap="round" />
    <path d="M160 100 A60 60 0 0 1 50 134" fill="none" stroke={color} strokeWidth={16} strokeLinecap="round" />
    <path d="M128 40 L166 62 L136 92 Z" fill={color} />
    <path d="M72 160 L34 138 L64 108 Z" fill={color} />
  </Box>
);

export const CheckMark: React.FC<{ size?: number; color?: string; p?: number }> = ({ size = 90, color = C.gold, p = 1 }) => (
  <Box size={size}>
    <circle cx={100} cy={100} r={92} fill={color} opacity={Math.min(1, p * 2)} />
    <path d="M55 102 L88 135 L150 68" fill="none" stroke={C.bg} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={160} strokeDashoffset={160 * (1 - p)} />
  </Box>
);

export const Clock: React.FC<{ size?: number; t: number }> = ({ size = 220, t }) => (
  <Box size={size}>
    <circle cx={100} cy={100} r={88} fill={C.bg2} stroke={C.bone} strokeWidth={10} />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <line key={i} x1={100 + Math.cos(a) * 66} y1={100 + Math.sin(a) * 66} x2={100 + Math.cos(a) * 78} y2={100 + Math.sin(a) * 78} stroke={C.dim} strokeWidth={i % 3 === 0 ? 8 : 4} strokeLinecap="round" />;
    })}
    <line x1={100} y1={100} x2={100 + Math.sin(t / 12) * 42} y2={100 - Math.cos(t / 12) * 42} stroke={C.bone} strokeWidth={10} strokeLinecap="round" />
    <line x1={100} y1={100} x2={100 + Math.sin(t) * 62} y2={100 - Math.cos(t) * 62} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
    <circle cx={100} cy={100} r={9} fill={C.gold} />
  </Box>
);

/** Garis coret merah yang tergambar dari kiri ke kanan */
export const Strike: React.FC<{ w: number; p: number; color?: string; tilt?: number }> = ({ w, p, color = C.red, tilt = -4 }) => (
  <svg width={w} height={60} style={{ position: "absolute", left: 0, top: "50%", marginTop: -30, overflow: "visible", transform: `rotate(${tilt}deg)` }}>
    <line x1={0} y1={30} x2={w * p} y2={30} stroke={color} strokeWidth={14} strokeLinecap="round" />
  </svg>
);

/** Tanda silang besar (SVG) */
export const XMark: React.FC<{ size?: number; p: number; color?: string }> = ({ size = 200, p, color = C.red }) => (
  <Box size={size}>
    <line x1={30} y1={30} x2={30 + 140 * Math.min(1, p * 2)} y2={30 + 140 * Math.min(1, p * 2)} stroke={color} strokeWidth={22} strokeLinecap="round" />
    {p > 0.5 && <line x1={170} y1={30} x2={170 - 140 * (p - 0.5) * 2} y2={30 + 140 * (p - 0.5) * 2} stroke={color} strokeWidth={22} strokeLinecap="round" />}
  </Box>
);

export const CarIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M20 130 L30 95 Q38 72 62 70 L138 70 Q160 72 170 95 L182 130 Z" fill={color} />
    <path d="M52 96 L62 80 L96 80 L96 96 Z M104 96 L104 80 L138 80 L150 96 Z" fill={C.bg} opacity={0.8} />
    <rect x={12} y={122} width={176} height={36} rx={14} fill={color} />
    <circle cx={55} cy={160} r={22} fill={C.bg} stroke={color} strokeWidth={8} />
    <circle cx={145} cy={160} r={22} fill={C.bg} stroke={color} strokeWidth={8} />
  </Box>
);

export const PhoneIcon: React.FC<I & { rings?: number }> = ({ size = 260, color = C.bone, rings = 1 }) => (
  <Box size={size}>
    <rect x={50} y={8} width={100} height={184} rx={18} fill={C.bg2} stroke={color} strokeWidth={8} />
    <rect x={88} y={18} width={24} height={6} rx={3} fill={color} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <circle cx={74 + i * 26} cy={52} r={11} fill="none" stroke={C.red} strokeWidth={4} opacity={rings} />
        <circle cx={74 + i * 26} cy={52} r={7} fill={color} />
      </g>
    ))}
    <rect x={62} y={76} width={76} height={92} rx={8} fill={C.steel} />
    <circle cx={100} cy={108} r={14} fill={C.ash} />
    <path d="M74 160 Q100 124 126 160 Z" fill={C.ash} />
  </Box>
);

export const BubbleIcon: React.FC<I & { t?: number }> = ({ size = 260, color = C.bone, t = 0 }) => (
  <Box size={size}>
    <path d="M20 40 Q20 18 42 18 L158 18 Q180 18 180 40 L180 120 Q180 142 158 142 L80 142 L46 176 L50 142 L42 142 Q20 142 20 120 Z" fill={C.bg2} stroke={color} strokeWidth={8} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={70 + i * 30} cy={80 - Math.max(0, Math.sin(t / 5 - i)) * 10} r={10} fill={color} />
    ))}
  </Box>
);

export const Hourglass: React.FC<{ size?: number; p: number }> = ({ size = 300, p }) => (
  <Box size={size}>
    <rect x={40} y={10} width={120} height={14} rx={6} fill={C.boneDark} />
    <rect x={40} y={176} width={120} height={14} rx={6} fill={C.boneDark} />
    <path d="M52 24 L148 24 Q148 70 104 100 Q148 130 148 176 L52 176 Q52 130 96 100 Q52 70 52 24 Z" fill="none" stroke={C.bone} strokeWidth={7} />
    {/* pasir atas berkurang, bawah bertambah */}
    <path d={`M${60 + p * 30} ${30 + p * 55} L${140 - p * 30} ${30 + p * 55} Q120 75 100 96 Q80 75 ${60 + p * 30} ${30 + p * 55} Z`} fill={C.gold} opacity={1 - p * 0.9} />
    <path d={`M58 172 L142 172 L${142 - 40 * (1 - p)} ${172 - 60 * p} L${58 + 40 * (1 - p)} ${172 - 60 * p} Z`} fill={C.gold} />
    <line x1={100} y1={100} x2={100} y2={170} stroke={C.gold} strokeWidth={3} opacity={p < 0.98 ? 1 : 0} />
  </Box>
);

export const DumbbellIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <rect x={56} y={92} width={88} height={16} rx={6} fill={color} />
    <rect x={30} y={56} width={26} height={88} rx={8} fill={color} />
    <rect x={10} y={72} width={20} height={56} rx={6} fill={C.boneDark} />
    <rect x={144} y={56} width={26} height={88} rx={8} fill={color} />
    <rect x={170} y={72} width={20} height={56} rx={6} fill={C.boneDark} />
  </Box>
);

export const BriefcaseIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <rect x={72} y={36} width={56} height={30} rx={8} fill="none" stroke={color} strokeWidth={10} />
    <rect x={20} y={62} width={160} height={112} rx={14} fill={color} />
    <rect x={20} y={104} width={160} height={10} fill={C.boneDark} />
    <rect x={88} y={98} width={24} height={22} rx={4} fill={C.gold} />
  </Box>
);

export const PeaceIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <circle cx={100} cy={92} r={30} fill={C.dawn} />
    <path d="M10 170 L70 90 L104 132 L134 100 L190 170 Z" fill={color} />
    <path d="M70 90 L84 108 L60 112 Z" fill={C.bg} opacity={0.3} />
    <rect x={10} y={168} width={180} height={10} rx={4} fill={C.boneDark} />
  </Box>
);

export const BatteryIcon: React.FC<I & { level: number }> = ({ size = 160, level }) => (
  <Box size={size}>
    <rect x={20} y={60} width={150} height={80} rx={14} fill="none" stroke={C.bone} strokeWidth={10} />
    <rect x={170} y={84} width={14} height={32} rx={4} fill={C.bone} />
    <rect x={32} y={72} width={Math.max(4, 126 * level)} height={56} rx={6} fill={level < 0.3 ? C.red : C.gold} />
  </Box>
);

export const MoonIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M120 30 A72 72 0 1 0 170 140 A60 60 0 1 1 120 30 Z" fill={color} />
    <circle cx={150} cy={50} r={6} fill={C.gold} />
    <circle cx={175} cy={85} r={4} fill={C.gold} />
  </Box>
);

export const StairsIcon: React.FC<I & { t?: number }> = ({ size = 160, color = C.bone, t = 0 }) => (
  <Box size={size}>
    <path d="M20 180 L20 150 L60 150 L60 115 L100 115 L100 80 L140 80 L140 45 L180 45 L180 180 Z" fill={C.steel} stroke={color} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${38 + i * 12} ${120 - i * 6 - ((t + i * 7) % 21)} q6 -8 12 0`} fill="none" stroke={C.dim} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    ))}
  </Box>
);

/** Kepala dengan otak; `on` 0..1 = otak menyala emas, `dead` = abu-abu */
export const MindIcon: React.FC<{ size?: number; on?: number; color?: string }> = ({ size = 220, on = 0, color = C.bone }) => (
  <Box size={size}>
    <path d="M60 190 L60 150 Q20 130 24 90 Q28 20 100 18 Q170 20 172 86 Q174 100 186 120 L170 126 L170 150 Q168 168 140 166 L130 166 L130 190 Z" fill={color} />
    <path
      d="M62 80 Q60 50 90 46 Q104 30 124 44 Q150 44 150 70 Q164 86 148 102 Q146 122 122 120 Q108 132 92 120 Q66 122 66 100 Q52 92 62 80 Z"
      fill={on > 0 ? C.gold : C.ash}
      opacity={0.45 + 0.55 * Math.max(on, 0.4)}
      style={on > 0.5 ? { filter: `drop-shadow(0 0 ${18 * on}px ${C.gold})` } : undefined}
    />
    <path d="M92 60 Q100 80 90 96 M118 56 Q112 76 128 96" fill="none" stroke={C.bg} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
  </Box>
);

export const ShoeIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <path d="M22 140 L22 70 Q50 64 64 84 Q90 110 132 112 Q178 118 180 140 L180 152 L22 152 Z" fill={color} />
    <rect x={22} y={148} width={158} height={16} rx={6} fill={C.gold} />
    <path d="M70 96 L84 88 M84 104 L98 96 M98 110 L112 102" stroke={C.bg} strokeWidth={6} strokeLinecap="round" />
  </Box>
);

export const JunkIcon: React.FC<I> = ({ size = 130, color = C.bone }) => (
  <Box size={size}>
    <path d="M62 40 L138 40 L130 180 L70 180 Z" fill={color} />
    <rect x={56} y={28} width={88} height={16} rx={6} fill={C.boneDark} />
    <rect x={98} y={6} width={10} height={30} rx={4} fill={C.red} transform="rotate(14 100 30)" />
    <rect x={70} y={90} width={60} height={34} fill={C.red} opacity={0.85} />
  </Box>
);

export const BillIcon: React.FC<I> = ({ size = 120, color = C.bone }) => (
  <Box size={size}>
    <path d="M40 14 L160 14 L160 186 L140 172 L120 186 L100 172 L80 186 L60 172 L40 186 Z" fill={color} />
    <rect x={60} y={40} width={80} height={12} rx={4} fill={C.red} />
    {[0, 1, 2, 3].map((k) => (
      <rect key={k} x={60} y={72 + k * 22} width={k % 2 ? 56 : 80} height={8} rx={4} fill={C.ash} />
    ))}
  </Box>
);

export const PenIcon: React.FC<I> = ({ size = 120, color = C.gold }) => (
  <Box size={size}>
    <g transform="rotate(40 100 100)">
      <rect x={84} y={10} width={32} height={140} rx={8} fill={color} />
      <rect x={84} y={10} width={32} height={26} rx={8} fill={C.goldDark} />
      <path d="M84 150 L116 150 L100 190 Z" fill={C.bone} />
      <path d="M96 178 L104 178 L100 190 Z" fill={C.bg} />
    </g>
  </Box>
);

/** Rantai: `p` 0..1 = mata rantai tengah terbuka (putus) */
export const ChainIcon: React.FC<{ size?: number; p: number }> = ({ size = 300, p }) => (
  <Box size={size}>
    <rect x={8} y={78} width={74} height={44} rx={22} fill="none" stroke={C.ash} strokeWidth={12} transform={`translate(${-p * 20} ${p * 8}) rotate(${-p * 12} 45 100)`} />
    <rect x={118} y={78} width={74} height={44} rx={22} fill="none" stroke={C.ash} strokeWidth={12} transform={`translate(${p * 20} ${p * 8}) rotate(${p * 12} 155 100)`} />
    <path d={`M${70 - p * 6} 100 Q100 ${70 - p * 30} ${130 + p * 6} 100`} fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${70 - p * 6} 100 Q100 ${130 + p * 30} ${130 + p * 6} 100`} fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" opacity={1 - p} />
  </Box>
);

export const DropIcon: React.FC<I> = ({ size = 160, color = "#5FA8D3" }) => (
  <Box size={size}>
    <path d="M100 14 C128 60 160 96 160 130 A60 60 0 0 1 40 130 C40 96 72 60 100 14 Z" fill={color} />
    <path d="M72 126 A30 30 0 0 0 96 160" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
  </Box>
);

/** Meteran mood: `v` 0..1 posisi jarum */
export const GaugeIcon: React.FC<{ size?: number; v: number }> = ({ size = 360, v }) => {
  const a = Math.PI * (1 - v);
  return (
    <Box size={size}>
      <path d="M20 140 A80 80 0 0 1 60 70" fill="none" stroke={C.red} strokeWidth={22} />
      <path d="M64 67 A80 80 0 0 1 136 67" fill="none" stroke={C.dim} strokeWidth={22} />
      <path d="M140 70 A80 80 0 0 1 180 140" fill="none" stroke={C.gold} strokeWidth={22} />
      <line x1={100} y1={140} x2={100 + Math.cos(a) * 70} y2={140 - Math.sin(a) * 70} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      <circle cx={100} cy={140} r={12} fill={C.ink} />
    </Box>
  );
};

export const CoffeeIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M40 70 L140 70 L130 170 Q128 184 114 184 L66 184 Q52 184 50 170 Z" fill={color} />
    <path d="M138 90 Q176 90 172 120 Q168 146 132 146" fill="none" stroke={color} strokeWidth={14} />
    <rect x={48} y={100} width={84} height={30} fill={C.goldDark} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${70 + i * 22} 52 q-10 -14 0 -28 q10 -14 0 -26`} fill="none" stroke={C.dim} strokeWidth={6} strokeLinecap="round" />
    ))}
  </Box>
);

export const WrenchIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <g transform="rotate(-45 100 100)">
      <rect x={88} y={70} width={24} height={120} rx={10} fill={color} />
      <path d="M60 40 A44 44 0 1 0 140 40 L124 40 L124 70 L76 70 L76 40 Z" fill={color} />
    </g>
  </Box>
);

export const CrownIcon: React.FC<I> = ({ size = 200, color = C.gold }) => (
  <Box size={size}>
    <path d="M20 150 L30 60 L72 104 L100 40 L128 104 L170 60 L180 150 Z" fill={color} />
    <rect x={20} y={150} width={160} height={26} rx={6} fill={C.goldDark} />
    {[30, 100, 170].map((x, i) => (
      <circle key={i} cx={x} cy={i === 1 ? 36 : 56} r={12} fill={C.red} />
    ))}
  </Box>
);

export const TagIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M100 20 L180 20 L180 100 L90 190 L10 110 Z" fill={color} />
    <circle cx={148} cy={52} r={14} fill={C.bg} />
  </Box>
);

export const HandsIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M20 120 Q20 100 40 100 L70 100 L100 130 L130 100 L160 100 Q180 100 180 120 L180 150 Q100 200 20 150 Z" fill={color} />
    <circle cx={100} cy={70} r={34} fill={C.gold} />
    <circle cx={100} cy={70} r={20} fill="none" stroke={C.goldDark} strokeWidth={6} />
  </Box>
);

export const CoinIcon: React.FC<I> = ({ size = 80 }) => (
  <Box size={size}>
    <ellipse cx={100} cy={100} rx={90} ry={36} fill={C.goldDark} />
    <ellipse cx={100} cy={86} rx={90} ry={36} fill={C.gold} />
    <ellipse cx={100} cy={86} rx={60} ry={22} fill="none" stroke={C.goldDark} strokeWidth={8} />
  </Box>
);

export const HouseIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M20 96 L100 26 L180 96 L164 96 L164 180 L36 180 L36 96 Z" fill={color} />
    <rect x={84} y={120} width={32} height={60} rx={4} fill={C.bg} />
    <rect x={52} y={110} width={24} height={24} fill={C.gold} />
    <rect x={124} y={110} width={24} height={24} fill={C.gold} />
    <rect x={134} y={40} width={18} height={40} fill={color} />
  </Box>
);

export const BookIcon: React.FC<I> = ({ size = 160, color = C.bone }) => (
  <Box size={size}>
    <path d="M100 40 Q60 20 14 30 L14 170 Q60 160 100 180 Z" fill={color} />
    <path d="M100 40 Q140 20 186 30 L186 170 Q140 160 100 180 Z" fill={C.boneDark} />
    {[0, 1, 2, 3].map((k) => (
      <rect key={k} x={30} y={60 + k * 24} width={52} height={6} rx={3} fill={C.ash} />
    ))}
  </Box>
);

/** Api; `p` 0..1 = besar nyala (0 = padam, tinggal asap) */
export const FlameIcon: React.FC<{ size?: number; p: number; t?: number }> = ({ size = 200, p, t = 0 }) => {
  const w = Math.sin(t / 3) * 6 * p;
  return (
    <Box size={size}>
      <g transform={`translate(100 180) scale(${0.15 + 0.85 * p}) translate(-100 -180)`} opacity={p > 0.02 ? 1 : 0}>
        <path d={`M100 ${20 + w} C140 70 170 100 160 140 A62 62 0 0 1 40 140 C30 100 70 80 100 ${20 + w} Z`} fill={C.dawn} />
        <path d={`M100 ${80 - w} C120 110 130 125 126 148 A28 28 0 0 1 74 148 C70 125 84 110 100 ${80 - w} Z`} fill={C.gold} />
      </g>
      {p < 0.3 &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M${90 + i * 10} ${150 - i * 4} q-14 -24 0 -48 q14 -24 0 -48`} fill="none" stroke={C.ash} strokeWidth={6} strokeLinecap="round" opacity={(1 - p / 0.3) * 0.7} />
        ))}
      <rect x={60} y={176} width={80} height={14} rx={6} fill={C.steel} />
    </Box>
  );
};

export const AnchorIcon: React.FC<I> = ({ size = 300, color = C.gold }) => (
  <Box size={size}>
    <circle cx={100} cy={30} r={16} fill="none" stroke={color} strokeWidth={10} />
    <rect x={93} y={44} width={14} height={130} rx={5} fill={color} />
    <rect x={66} y={66} width={68} height={12} rx={5} fill={color} />
    <path d="M24 120 Q30 182 100 184 Q170 182 176 120" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
    <path d="M10 130 L24 106 L40 132 Z M160 132 L176 106 L190 130 Z" fill={color} />
  </Box>
);

/** Speaker dengan tanda mute */
export const MuteIcon: React.FC<I & { p?: number }> = ({ size = 160, color = C.bone, p = 1 }) => (
  <Box size={size}>
    <path d="M20 76 L60 76 L110 30 L110 170 L60 124 L20 124 Z" fill={color} />
    <line x1={130} y1={70} x2={130 + 50 * p} y2={70 + 60 * p} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
    <line x1={180} y1={70} x2={180 - 50 * p} y2={70 + 60 * p} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
  </Box>
);

export const MegaphoneIcon: React.FC<I> = ({ size = 200, color = C.bone }) => (
  <Box size={size}>
    <path d="M30 80 L60 80 L150 30 L150 170 L60 120 L30 120 Z" fill={color} />
    <rect x={56} y={118} width={26} height={50} rx={8} fill={C.boneDark} />
    <path d="M166 70 Q186 100 166 130" fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" />
  </Box>
);
