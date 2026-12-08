// Adapted from 21st.dev "Animated Bento Features" by emiralbayrak038
// https://21st.dev/@emiralbayrak038/components/animated-bento-features
"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight, CalendarCheck, Camera, Globe, Image as ImageIcon, LayoutTemplate,
  Mail, MapPin, Pause, Pencil, Play, Smartphone, Star, Type, Workflow,
} from "lucide-react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export type BentoFeatureKey = "connect" | "performance" | "action" | "assets" | "flow";

export interface BentoFeatureCopy {
  title: string;
  description: string;
}

export interface BentoFeaturesProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Section headline */
  heading?: React.ReactNode;
  /** Override the copy of any card */
  features?: Partial<Record<BentoFeatureKey, BentoFeatureCopy>>;
  /** Accent color used by every illustration (any CSS color) */
  accent?: string;
  /** Label next to the pulsing dot on the gauge card */
  liveLabel?: string;
  /** Label of the button on the action card */
  actionLabel?: string;
  actionHref?: string;
  flowHref?: string;
  /** Five chip labels on the flow card */
  flowLabels?: [string, string, string, string, string];
  /** Font stack for the headline and card titles */
  fontFamily?: string;
  /** Optional DOM ids per card, for in-page anchors */
  ids?: Partial<Record<BentoFeatureKey, string>>;
}

const DEFAULT_COPY: Record<BentoFeatureKey, BentoFeatureCopy> = {
  connect: {
    title: "Ihre erste Website",
    description: "Ich bringe Ihr Angebot auf den Punkt. Auf dem Handy genauso wie am Schreibtisch.",
  },
  performance: {
    title: "Website modernisieren",
    description: "Ich überarbeite Gestaltung, Navigation und Ladezeit Ihrer bestehenden Website.",
  },
  action: {
    title: "Termine online buchen",
    description: "Ihre Kunden wählen selbst einen freien Termin. Probieren Sie es mit meinem Kalender aus.",
  },
  assets: {
    title: "Worte und Bilder",
    description: "Sie erzählen mir von Ihrer Arbeit. Ich schreibe die Texte und suche mit Ihnen die passenden Bilder aus.",
  },
  flow: {
    title: "Anfragen automatisieren",
    description: "Vom Formular in den Kalender oder ins Postfach. Ich verbinde die Werkzeuge, die Sie bereits nutzen.",
  },
};

const mix = (pct: number, other: string) =>
  `color-mix(in srgb, var(--bf-accent) ${pct}%, ${other})`;

const STYLES = `
@keyframes bf-ping { 0% { transform: scale(1); opacity: .6 } 75%, 100% { transform: scale(2.4); opacity: 0 } }
@keyframes bf-halo { 0%, 100% { transform: scale(1); opacity: 1 } 50% { transform: scale(1.09); opacity: .55 } }
@keyframes bf-float { 0%, 100% { transform: translateY(0) rotate(var(--bf-r, 0deg)) } 50% { transform: translateY(-7px) rotate(calc(var(--bf-r, 0deg) + 5deg)) } }
@keyframes bf-dash { from { stroke-dashoffset: 116 } to { stroke-dashoffset: 0 } }
@keyframes bf-breathe { 0%, 100% { transform: scale(1); opacity: 1 } 50% { transform: scale(1.06); opacity: .8 } }
@keyframes bf-cursor {
  0% { transform: translate(124px, 86px); opacity: 0 }
  10% { opacity: 1 }
  38%, 42% { transform: translate(50px, 9px) scale(1) }
  46% { transform: translate(50px, 9px) scale(.84) }
  52%, 68% { transform: translate(50px, 9px) scale(1); opacity: 1 }
  100% { transform: translate(130px, 78px); opacity: 0 }
}
@keyframes bf-press { 0%, 43% { transform: scale(1) } 47% { transform: scale(.95) } 57%, 100% { transform: scale(1) } }
@keyframes bf-ripple { 0%, 45% { transform: scale(1); opacity: 0 } 47% { opacity: .6 } 72%, 100% { transform: scale(1.32, 1.85); opacity: 0 } }
@keyframes bf-rise {
  from { transform: translate(var(--bf-from-x), var(--bf-from-y)) scale(.25); opacity: 0 }
  to { transform: none; opacity: 1 }
}
.bf-root [data-bf-anim] { animation-play-state: paused !important; }
.bf-root[data-playing=true] article[data-visible=true] [data-bf-anim] { animation-play-state: running !important; }
.bf-root[data-playing=true] article[data-seen=true] .bf-coin { animation: bf-rise .85s cubic-bezier(.3,1.35,.5,1) var(--bf-delay) backwards; }
.bf-origin { transform-box: fill-box; transform-origin: center; }
.bf-cursor { transform: translate(50px, 9px); }
.bf-ripple { opacity: 0; }
.bf-art { container-type: inline-size; }
@container (max-width: 332px) {
  .bf-coins { scale: .8; }
  .bf-box { width: 185px; }
}
@media (prefers-reduced-motion: reduce) {
  .bf-root [data-bf-anim] { animation: none !important; }
  .bf-root * { transition: none !important; }
}
`;

function AccentTile({
  size,
  radius,
  children,
}: {
  size: number;
  radius: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: `linear-gradient(150deg, ${mix(72, "#fff")}, var(--bf-accent) 55%, ${mix(88, "#000")})`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,.55), inset 0 -2px 6px ${mix(60, "#000")}, 0 10px 24px -8px ${mix(70, "transparent")}`,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------- 1 · connected accounts ------------------------------- */

const glyphCls = "h-6 w-6";
const APP_GLYPHS: React.ReactNode[] = [
  <LayoutTemplate key="a" className={glyphCls} style={{ color: "#C5F74F" }} strokeWidth={1.8} />,
  <Type key="b" className={glyphCls} style={{ color: "#F8F7F4" }} strokeWidth={1.8} />,
  <ImageIcon key="c" className={glyphCls} style={{ color: "#A8D93A" }} strokeWidth={1.8} />,
  <Mail key="d" className={glyphCls} style={{ color: "#F8F7F4" }} strokeWidth={1.8} />,
  <MapPin key="e" className={glyphCls} style={{ color: "#C5F74F" }} strokeWidth={1.8} />,
  <CalendarCheck key="f" className={glyphCls} style={{ color: "#F8F7F4" }} strokeWidth={1.8} />,
];

const TILE = 52;
const STEP = 92;

function ConnectArt() {
  const n = APP_GLYPHS.length;
  const keyframes = React.useMemo(() => {
    let kf = "";
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 100;
      const b = ((i + 0.6) / n) * 100;
      kf += `${a.toFixed(3)}%, ${b.toFixed(3)}% { transform: translateX(${-i * STEP}px); } `;
    }
    kf += `100% { transform: translateX(${-n * STEP}px); }`;
    return `@keyframes bf-track { ${kf} }`;
  }, [n]);
  const tiles = [...APP_GLYPHS, ...APP_GLYPHS, ...APP_GLYPHS, ...APP_GLYPHS];
  const mask =
    "linear-gradient(90deg, transparent 0%, #000 18%, #000 calc(50% - 68px), transparent calc(50% - 58px), transparent calc(50% + 58px), #000 calc(50% + 68px), #000 82%, transparent 100%)";

  return (
    <div className="absolute inset-0">
      <style>{keyframes}</style>
      <div className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }}>
        <div
          className="absolute left-1/2 top-1/2"
          style={{ marginLeft: -(n * STEP + TILE / 2), marginTop: -TILE / 2 }}
        >
          <div
            data-bf-anim
            className="flex"
            style={{
              gap: STEP - TILE,
              animation: `bf-track ${n * 1.9}s cubic-bezier(.7,0,.25,1) infinite`,
            }}
          >
            {tiles.map((glyph, i) => (
              <div
                key={i}
                className="flex shrink-0 items-center justify-center rounded-[15px] bg-[#1b1b1f] shadow-[0_6px_14px_-6px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.08)] ring-1 ring-white/10"
                style={{ width: TILE, height: TILE }}
              >
                {glyph}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span
          data-bf-anim
          className="absolute left-1/2 top-1/2 -ml-[66px] -mt-[66px] h-[132px] w-[132px] rounded-[36px]"
          style={{ background: mix(12, "transparent"), animation: "bf-halo 3.2s ease-in-out infinite" }}
        />
        <span
          data-bf-anim
          className="absolute left-1/2 top-1/2 -ml-[54px] -mt-[54px] h-[108px] w-[108px] rounded-[30px]"
          style={{
            background: mix(22, "transparent"),
            animation: "bf-halo 3.2s ease-in-out .35s infinite",
          }}
        />
        <AccentTile size={84} radius={24}>
          <Globe size={42} strokeWidth={1.8} className="text-dark-bg" />
        </AccentTile>
      </div>
    </div>
  );
}

/* ----------------------------------- 2 · live gauge ----------------------------------- */

const GAUGE = { cx: 130, cy: 132, r: 92, segments: 5 };

function gaugePoint(deg: number, r: number) {
  const a = (deg * Math.PI) / 180;
  return [(GAUGE.cx + r * Math.cos(a)).toFixed(3), (GAUGE.cy + r * Math.sin(a)).toFixed(3)] as const;
}

function GaugeArt({ value, liveLabel }: { value: number; liveLabel: string }) {
  const span = 180 / GAUGE.segments;
  const fade = "linear-gradient(to bottom, #000 62%, transparent 98%)";
  const shades = [mix(62, "#052e16"), mix(80, "#052e16"), "var(--bf-accent)", mix(82, "#fff"), mix(62, "#fff")];

  return (
    <div className="absolute inset-0">
      <div className="absolute left-5 top-4 flex items-center gap-2 text-[13px] font-medium text-white/80">
        <span className="relative flex h-2.5 w-2.5">
          <span
            data-bf-anim
            className="absolute inset-0 rounded-full"
            style={{ background: "var(--bf-accent)", animation: "bf-ping 1.8s cubic-bezier(0,0,.2,1) infinite" }}
          />
          <span className="relative h-2.5 w-2.5 rounded-full" style={{ background: "var(--bf-accent)" }} />
        </span>
        {liveLabel}
      </div>

      <div
        className="absolute inset-x-0 bottom-0 flex justify-center"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        <svg viewBox="0 0 260 150" className="w-[290px] max-w-[94%] text-off-white" aria-hidden>
          {shades.map((color, i) => {
            const a0 = 180 + i * span + 1.2;
            const a1 = 180 + (i + 1) * span - 1.2;
            const [x0, y0] = gaugePoint(a0, GAUGE.r);
            const [x1, y1] = gaugePoint(a1, GAUGE.r);
            const lit = value * GAUGE.segments > i + 0.15;
            return (
              <path
                key={i}
                d={`M${x0} ${y0} A${GAUGE.r} ${GAUGE.r} 0 0 1 ${x1} ${y1}`}
                fill="none"
                strokeWidth="30"
                style={{
                  stroke: color,
                  opacity: lit ? 1 : 0.26,
                  transition: "opacity .7s ease",
                }}
              />
            );
          })}

          <path
            d={`M${GAUGE.cx - 70} ${GAUGE.cy} A70 70 0 0 1 ${GAUGE.cx + 70} ${GAUGE.cy} Z`}
            className="fill-[#171717] stroke-dark-border"
            strokeWidth="1"
          />
          {Array.from({ length: 13 }, (_, i) => {
            const [x0, y0] = gaugePoint(180 + i * 15, 62);
            const [x1, y1] = gaugePoint(180 + i * 15, i % 3 === 0 ? 54 : 58);
            return (
              <line
                key={i}
                x1={x0}
                y1={y0}
                x2={x1}
                y2={y1}
                stroke="currentColor"
                strokeOpacity={i % 3 === 0 ? 0.35 : 0.18}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            );
          })}
          <path
            d={`M${GAUGE.cx - 36} ${GAUGE.cy} A36 36 0 0 1 ${GAUGE.cx + 36} ${GAUGE.cy} Z`}
            className="fill-dark-card stroke-dark-border"
            strokeWidth="1"
          />

          <g transform={`translate(${GAUGE.cx} ${GAUGE.cy})`}>
            <g
              style={{
                transform: `rotate(${-90 + value * 180}deg)`,
                transition: "transform 1.25s cubic-bezier(.3,1.5,.5,1)",
                filter: "drop-shadow(0 2px 3px rgba(0,0,0,.28))",
              }}
            >
              <path d="M-4.5 0 L-1 -84 Q0 -87 1 -84 L4.5 0 Z" fill="currentColor" fillOpacity=".88" />
            </g>
            <circle r="9" className="fill-dark-card" stroke="currentColor" strokeOpacity=".8" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/* ---------------------------------- 3 · one-click action ---------------------------------- */

function ActionArt({ label }: { label: string }) {
  const loop = "4.4s";
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span
        data-bf-anim
        className="absolute h-9 w-44 translate-y-7 rounded-[100%] blur-xl"
        style={{ background: mix(48, "transparent"), animation: "bf-breathe 4.4s ease-in-out infinite" }}
      />
      <div className="relative">
        <span
          data-bf-anim
          className="bf-ripple absolute inset-0 rounded-full"
          style={{ border: "2px solid var(--bf-accent)", animation: `bf-ripple ${loop} ease-out infinite` }}
        />
        <div
          data-bf-anim
          className="relative inline-flex select-none items-center gap-2 rounded-full px-5 py-3 text-[15px] font-bold text-dark-bg"
          style={{
            background: `linear-gradient(180deg, ${mix(86, "#fff")}, ${mix(90, "#000")})`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(0,0,0,.12), 0 10px 22px -8px ${mix(85, "transparent")}`,
            animation: `bf-press ${loop} ease-in-out infinite`,
          }}
        >
          <CalendarCheck size={18} aria-hidden />
          {label}
        </div>
        <svg
          data-bf-anim
          viewBox="0 0 24 24"
          className="bf-cursor pointer-events-none absolute left-1/2 top-1/2 h-6 w-6"
          style={{
            animation: `bf-cursor ${loop} cubic-bezier(.5,0,.2,1) infinite`,
            filter: "drop-shadow(0 3px 4px rgba(0,0,0,.3))",
            transformOrigin: "2px 2px",
          }}
          aria-hidden
        >
          <path
            d="M4 2.5 19.5 11l-6.800 1.900L10 19.800z"
            className="fill-off-white stroke-[#131313]"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------ 4 · asset box ------------------------------------ */

const coinIcon = "h-[46%] w-[46%]";
const COINS: Array<{ x: number; y: number; size: number; color: string; ink: string; glyph: React.ReactNode; r: number; d: number }> = [
  { x: -136, y: -86, size: 40, color: "#4A7A10", ink: "#F8F7F4", glyph: <Type className={coinIcon} strokeWidth={2.4} />, r: -12, d: 4.6 },
  { x: -84, y: -138, size: 34, color: "#2a2a2a", ink: "#C5F74F", glyph: <ImageIcon className={coinIcon} strokeWidth={2.4} />, r: 8, d: 5.4 },
  { x: -26, y: -124, size: 46, color: "accent", ink: "#111111", glyph: <Star className={coinIcon} strokeWidth={2.4} />, r: -4, d: 5 },
  { x: 36, y: -154, size: 38, color: "#1A2E04", ink: "#C5F74F", glyph: <Pencil className={coinIcon} strokeWidth={2.4} />, r: 10, d: 4.2 },
  { x: 88, y: -120, size: 42, color: "#A8D93A", ink: "#111111", glyph: <Smartphone className={coinIcon} strokeWidth={2.4} />, r: -8, d: 5.8 },
  { x: 140, y: -96, size: 34, color: "#3a3a3a", ink: "#F8F7F4", glyph: <Camera className={coinIcon} strokeWidth={2.4} />, r: 14, d: 4.9 },
];

function AssetsArt() {
  const shadeId = React.useId();
  const fade = "linear-gradient(to bottom, #000 70%, transparent 100%)";
  return (
    <div className="absolute inset-0" style={{ maskImage: fade, WebkitMaskImage: fade }}>
      <div data-bf-anim className="absolute inset-0" style={{ animation: "bf-breathe 6s ease-in-out infinite", transformOrigin: "50% 100%" }}>
        <span
          className="absolute bottom-0 left-1/2 h-[420px] w-[420px] -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{ background: mix(20, "transparent") }}
        />
        <span
          className="absolute bottom-0 left-1/2 h-[330px] w-[330px] -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{ background: mix(26, "transparent") }}
        />
        <span className="absolute bottom-0 left-1/2 h-[236px] w-[236px] -translate-x-1/2 translate-y-1/2 rounded-full bg-dark-card" />
      </div>

      <div className="bf-coins absolute bottom-0 left-1/2 z-10">
        {COINS.map((coin, i) => {
          const color = coin.color === "accent" ? "var(--bf-accent)" : coin.color;
          return (
            <div
              key={i}
              data-bf-anim
              className="bf-coin absolute"
              style={{
                left: coin.x - coin.size / 2,
                top: coin.y - coin.size / 2,
                width: coin.size,
                height: coin.size,
                ["--bf-from-x" as string]: `${-coin.x * 0.8}px`,
                ["--bf-from-y" as string]: `${-coin.y - 10}px`,
                ["--bf-delay" as string]: `${i * 0.09}s`,
              }}
            >
              <div
                data-bf-anim
                className="flex h-full w-full items-center justify-center rounded-full font-bold ring-[3px] ring-dark-card"
                style={{
                  ["--bf-r" as string]: `${coin.r}deg`,
                  color: coin.ink,
                  background: `radial-gradient(circle at 32% 26%, color-mix(in srgb, ${color} 70%, #fff), ${color} 58%, color-mix(in srgb, ${color} 78%, #000))`,
                  boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.28), 0 8px 16px -6px rgba(0,0,0,.35)",
                  animation: `bf-float ${coin.d}s ease-in-out ${-i * 0.7}s infinite`,
                }}
              >
                {coin.glyph}
              </div>
            </div>
          );
        })}
      </div>

      <svg
        viewBox="0 0 240 132"
        className="bf-box absolute bottom-[-22px] left-1/2 z-20 w-[236px] -translate-x-1/2 text-off-white"
        stroke="currentColor"
        strokeOpacity=".14"
        strokeLinejoin="round"
        aria-hidden
      >
        <defs>
          <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".015" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".1" />
          </linearGradient>
        </defs>
        {/* inside of the box */}
        <path d="M52 30h136l10 18H42z" className="fill-dark-card" />
        <path d="M52 30h136l10 18H42z" fill="#000" fillOpacity=".14" />
        {/* flaps */}
        <path d="M42 48 16 40l12-20 24 10z" className="fill-dark-card" />
        <path d="M42 48 16 40l12-20 24 10z" fill="currentColor" fillOpacity=".04" />
        <path d="M198 48l28-14-14-20-24 16z" className="fill-dark-card" />
        <path d="M198 48l28-14-14-20-24 16z" fill="currentColor" fillOpacity=".03" />
        {/* front */}
        <rect x="42" y="48" width="156" height="86" className="fill-dark-card" />
        <rect x="42" y="48" width="156" height="86" fill={`url(#${shadeId})`} />
      </svg>
    </div>
  );
}

/* ------------------------------------ 5 · data flow ------------------------------------ */

const FLOW: Array<{ chip?: { x: number; y: number; w: number; color: string }; d: string; dot: [number, number] }> = [
  { chip: { x: 26, y: 50, w: 100, color: "#C5F74F" }, d: "M126 62H150Q160 62 160 72V84Q160 94 170 94H196", dot: [126, 62] },
  { chip: { x: 316, y: 26, w: 108, color: "#E3EAD5" }, d: "M316 38H300Q290 38 290 48V78Q290 88 280 88H264", dot: [316, 38] },
  { chip: { x: 352, y: 96, w: 84, color: "#C5F74F" }, d: "M352 108H264", dot: [352, 108] },
  { chip: { x: 328, y: 160, w: 86, color: "#E3EAD5" }, d: "M328 172H300Q290 172 290 162V138Q290 128 280 128H264", dot: [328, 172] },
  { chip: { x: 58, y: 150, w: 66, color: "#C5F74F" }, d: "M124 162H150Q160 162 160 152V132Q160 122 170 122H196", dot: [124, 162] },
  { d: "M150 20H220Q230 20 230 30V74", dot: [150, 20] },
  { d: "M84 108H196", dot: [84, 108] },
];

function FlowArt({ labels }: { labels: string[] }) {
  const tileId = React.useId();
  return (
    <div className="absolute inset-0 flex items-center justify-center px-3">
      <svg viewBox="0 0 460 210" className="w-full max-w-[470px] text-off-white" aria-hidden>
        <defs>
          <linearGradient id={tileId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: mix(72, "#fff") }} />
            <stop offset=".55" style={{ stopColor: "var(--bf-accent)" }} />
            <stop offset="1" style={{ stopColor: mix(88, "#000") }} />
          </linearGradient>
        </defs>

        {FLOW.map((item, i) => (
          <g key={i}>
            <path d={item.d} fill="none" stroke="currentColor" strokeOpacity=".16" strokeWidth="1.5" strokeLinecap="round" />
            <path
              data-bf-anim
              d={item.d}
              fill="none"
              pathLength={100}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="11 100"
              style={{
                stroke: "var(--bf-accent)",
                animation: `bf-dash ${2.6 + (i % 3) * 0.5}s linear ${-i * 0.55}s infinite`,
              }}
            />
            <circle cx={item.dot[0]} cy={item.dot[1]} r="3" className="fill-dark-card" stroke="currentColor" strokeOpacity=".3" strokeWidth="1.5" />
          </g>
        ))}

        {FLOW.map((item, i) =>
          item.chip ? (
            <g key={`chip-${i}`}>
              <rect
                x={item.chip.x}
                y={item.chip.y}
                width={item.chip.w}
                height="24"
                rx="12"
                className="fill-dark-card"
              />
              <rect
                x={item.chip.x}
                y={item.chip.y}
                width={item.chip.w}
                height="24"
                rx="12"
                fill={item.chip.color}
                fillOpacity=".16"
              />
              <text
                x={item.chip.x + item.chip.w / 2}
                y={item.chip.y + 12.5}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="15"
                fontWeight="500"
                style={{ fill: `color-mix(in srgb, ${item.chip.color} 76%, currentColor)` }}
              >
                {labels[i]}
              </text>
            </g>
          ) : null
        )}

        <rect
          data-bf-anim
          x="184"
          y="62"
          width="92"
          height="92"
          rx="26"
          className="bf-origin"
          style={{ fill: mix(18, "transparent"), animation: "bf-halo 3.2s ease-in-out infinite" }}
        />
        <rect x="196" y="74" width="68" height="68" rx="19" fill={`url(#${tileId})`} />
        <rect x="196.5" y="74.5" width="67" height="67" rx="18.5" fill="none" stroke="#fff" strokeOpacity=".4" />
        <Workflow x={212} y={90} width={36} height={36} color="#131313" />
      </svg>
    </div>
  );
}

/* -------------------------------------- component -------------------------------------- */

const GAUGE_SEQUENCE = [0.74, 0.52, 0.88, 0.63];

export function BentoFeatures({
  heading = "Was ich für Sie umsetze",
  features,
  accent = "#C5F74F",
  liveLabel = "Ladezeit",
  actionLabel = "Telefonat buchen",
  actionHref = "/termin",
  flowHref = "/automationen",
  flowLabels = ["Anfrage", "Kalender", "E-Mail", "Erinnerung", "Termin"],
  fontFamily = 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
  ids = {},
  className,
  style,
  ...props
}: BentoFeaturesProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [motionAllowed, setMotionAllowed] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [gaugeVisible, setGaugeVisible] = React.useState(false);
  const [gaugeIndex, setGaugeIndex] = React.useState(0);
  const playing = motionAllowed && !paused;

  React.useEffect(() => {
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);

    // Keep the server-rendered cards readable. Only their illustrations need motion.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        card.dataset.visible = String(entry.isIntersecting);
        if (entry.isIntersecting) card.dataset.seen = "true";
        if (card.dataset.feature === "performance") setGaugeVisible(entry.isIntersecting);
      }
    });
    section.querySelectorAll("article[data-feature]").forEach((card) => observer.observe(card));
    return () => {
      preference.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);

  React.useEffect(() => {
    if (!playing || !gaugeVisible) return;
    const interval = window.setInterval(() => {
      setGaugeIndex((index) => (index + 1) % GAUGE_SEQUENCE.length);
    }, 2700);
    return () => window.clearInterval(interval);
  }, [playing, gaugeVisible]);

  const copy = { ...DEFAULT_COPY, ...features };
  const motionLabel = paused ? "Animationen fortsetzen" : "Animationen pausieren";
  const cards: Array<{ key: BentoFeatureKey; wide: boolean; art: React.ReactNode }> = [
    { key: "connect", wide: false, art: <ConnectArt /> },
    { key: "performance", wide: false, art: <GaugeArt value={GAUGE_SEQUENCE[gaugeIndex]} liveLabel={liveLabel} /> },
    { key: "action", wide: false, art: <ActionArt label={actionLabel} /> },
    { key: "assets", wide: true, art: <AssetsArt /> },
    { key: "flow", wide: true, art: <FlowArt labels={flowLabels} /> },
  ];

  return (
    <section
      ref={ref}
      data-playing={playing}
      className={cn("bf-root relative w-full bg-[#0a0a0a] px-4 py-16 text-off-white sm:px-6 md:py-24", className)}
      style={{ ["--bf-accent" as string]: accent, fontFamily, ...style }}
      {...props}
    >
      <style>{STYLES}</style>
      <div className="relative mx-auto max-w-[1160px] rounded-[2rem] border border-white/10 bg-dark-bg p-3 pt-10 shadow-[inset_0_1px_0_rgba(255,255,255,.05)] sm:p-8 sm:pt-14">
        <div className="relative grid min-h-11 grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-2 px-2 sm:gap-4 sm:px-0 lg:grid-cols-[2.75rem_minmax(0,1fr)_2.75rem]">
          <h2 className="min-w-0 text-balance text-[clamp(1.75rem,4.4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.045em] lg:col-start-2 lg:text-center">
            {heading}
          </h2>
          {motionAllowed && (
            <button type="button" onClick={() => setPaused((value) => !value)}
              aria-label={motionLabel} title={motionLabel}
              className="inline-flex h-11 w-11 items-center justify-center self-center rounded-full border border-white/15 bg-white/[.04] text-white/85 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white">
              {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            </button>
          )}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {cards.map(({ key, wide, art }) => {
            const illustration = (
              <div aria-hidden="true" className={cn("bf-art relative w-full overflow-hidden", wide ? "h-[214px]" : "h-[204px]")}>
                {art}
              </div>
            );
            return (
              <article
                key={key}
                id={ids[key]}
                data-feature={key}
                className={cn(
                  "relative flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#181818] text-off-white",
                  "shadow-[0_12px_28px_-18px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.04)] transition-colors duration-300",
                  wide ? "lg:col-span-3" : "lg:col-span-2",
                  key === "flow" && "sm:col-span-2 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-center",
                  key === "action" && "hover:border-neon/50 focus-within:border-neon focus-within:ring-2 focus-within:ring-neon"
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.045] to-transparent to-40%"
                />
                {key === "action" ? (
                  <Link
                    href={actionHref}
                    aria-label={actionLabel}
                    className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
                  >
                    {illustration}
                  </Link>
                ) : illustration}
                <div className="relative px-5 pb-6 pt-1 lg:px-7 lg:pb-7">
                  <h3 className="text-xl font-semibold leading-snug tracking-[-0.025em]">{copy[key].title}</h3>
                  <p className="mt-2 text-pretty text-[15px] leading-relaxed text-white/75 lg:text-base">
                    {copy[key].description}
                  </p>
                  {key === "flow" && (
                    <Link href={flowHref} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-neon underline-offset-4 hover:underline">
                      Mehr zu Automationen <ArrowUpRight size={17} aria-hidden />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BentoFeatures;
