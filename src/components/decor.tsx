// Decorative bits from the prototype: floating sprinkles, the hand-drawn
// squiggle underline, the round "badge" stamp, and the Photo wrapper.

import type { CSSProperties, ReactNode } from "react";
import { photoSrc } from "@/lib/photos";

const SPRINKLE_COLORS = ["#D6336C", "#D9A045", "#6CC3A0", "#7AA7E8", "#F2A6BF", "#3B2216"];

// [left %, top %] positions. EDGE keeps sprinkles near the left/right sides.
const SCATTER: [number, number][] = [
  [6, 14], [14, 72], [24, 30], [33, 88], [41, 8], [49, 56], [58, 22], [66, 80], [74, 44], [82, 12],
  [90, 66], [96, 34], [3, 50], [20, 94], [37, 40], [53, 92], [70, 4], [86, 90], [45, 74], [62, 60],
];
const EDGE: [number, number][] = [
  [0.6, 10], [98.4, 18], [1.2, 34], [97.8, 42], [0.4, 58], [98.8, 66], [1.4, 82], [98, 90], [0.8, 96],
  [98.6, 4], [1, 22], [97.6, 30], [0.5, 70], [98.2, 78],
];

export function Sprinkles({ count = 12, seed = 0, edges = false }: { count?: number; seed?: number; edges?: boolean }) {
  const spots = edges ? EDGE : SCATTER;
  return (
    <div className="sprinkles" aria-hidden="true">
      {spots.slice(0, count).map(([left, top], i) => {
        const n = i + seed;
        return (
          <span
            key={i}
            className={"spr" + (n % 5 === 4 ? " spr--dot" : "")}
            style={
              {
                left: `${left}%`,
                top: `${top}%`,
                background: SPRINKLE_COLORS[n % SPRINKLE_COLORS.length],
                "--r": `${(n * 47) % 180}deg`,
                animationDelay: `${-((n * 1.3) % 7)}s`,
                animationDuration: `${6 + (n % 4)}s`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

export function Squiggle({ children, color = "#D6336C" }: { children: ReactNode; color?: string }) {
  return (
    <span className="squiggle">
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 12 C 22 2, 38 20, 58 10 S 98 2, 118 11 S 158 20, 178 9 S 196 6, 198 10"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function RoundBadge({ text, size = 120 }: { text: string; size?: number }) {
  return (
    <svg className="round-badge" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="badge-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#FFF" stroke="#3B2216" strokeWidth="2" />
      <text fontFamily="DM Sans, sans-serif" fontSize="11.5" fontWeight="700" letterSpacing="2.4" fill="#3B2216">
        <textPath href="#badge-circle">{text}</textPath>
      </text>
      <circle cx="60" cy="60" r="20" fill="#D6336C" />
      <path d="M52 61l5 5 11-12" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Photo frame used everywhere. Pass app paths like "images/hero.jpg";
 * photoSrc() turns them into Unsplash CDN URLs (see src/lib/photos.ts).
 * Plain <img> (not next/image) because the .photo CSS handles sizing with
 * object-fit and Unsplash already resizes/compresses via URL params.
 */
export function Photo({
  src,
  alt = "",
  className = "",
  style,
  eager = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
}) {
  return (
    <div className={"photo " + className} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photoSrc(src)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
