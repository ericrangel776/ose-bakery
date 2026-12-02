"use client";

// A small, non-interactive drawing of a box preset: its shape with each slot
// showing the treat we fill it with. Used on catering cards (when a preset has
// no photo), in the admin presets list and in the preset editor.
// Drawn as an SVG (one unit per grid cell) so it scales to fit any box.

import { useId } from "react";
import { getBoxFlavor } from "@/lib/data";
import { photoSrc } from "@/lib/photos";
import { accentTint } from "@/lib/presets";

interface PresetPreviewProps {
  rows: string[];
  fill: string[];
  accent: string;
  className?: string;
  /** Draw slots as plain dots instead of treat photos (shape picker). */
  shapeOnly?: boolean;
}

const STAR = "0.5,0.05 0.61,0.38 0.95,0.38 0.67,0.58 0.78,0.92 0.5,0.71 0.22,0.92 0.33,0.58 0.05,0.38 0.39,0.38";

export default function PresetPreview({ rows, fill, accent, className = "", shapeOnly = false }: PresetPreviewProps) {
  const clipId = useId();
  const columns = rows[0]?.length ?? 1;
  let slot = 0;

  return (
    <div className={"preset-preview " + className} style={{ background: accentTint(accent) }} aria-hidden="true">
      <svg viewBox={`-0.1 -0.1 ${columns + 0.2} ${rows.length + 0.2}`} className="preset-preview__svg">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <circle cx="0.5" cy="0.5" r="0.5" />
          </clipPath>
        </defs>
        {rows.flatMap((row, r) =>
          row.split("").map((cell, c) => {
            const key = `${r}-${c}`;
            if (cell === "S")
              return <polygon key={key} points={STAR} transform={`translate(${c} ${r})`} fill="#D9A045" />;
            if (cell === "T")
              return <rect key={key} x={c + 0.3} y={r} width="0.4" height="1" rx="0.2" fill="#6B3A26" />;
            if (cell !== "X") return null;
            const flavor = shapeOnly || !fill.length ? null : getBoxFlavor(fill[slot++ % fill.length]);
            return (
              <g key={key}>
                {flavor ? (
                  <image
                    href={photoSrc(flavor.img, 80)}
                    x={c + 0.08}
                    y={r + 0.08}
                    width="0.84"
                    height="0.84"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath={`url(#${clipId})`}
                  />
                ) : (
                  <circle cx={c + 0.5} cy={r + 0.5} r="0.42" fill={accent} opacity="0.85" />
                )}
                <circle cx={c + 0.5} cy={r + 0.5} r="0.42" fill="none" stroke={accent} strokeWidth="0.09" />
              </g>
            );
          }),
        )}
      </svg>
    </div>
  );
}
