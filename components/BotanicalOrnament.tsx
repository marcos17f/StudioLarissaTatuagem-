import type { CSSProperties } from "react";

interface BotanicalOrnamentProps {
  variant?: "branch" | "spray";
  position: "left" | "right";
  parallaxAxis?: "x" | "y";
  parallaxSpeed?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Ilustração botânica em traço fino (fine-line) usada como ornamento
 * de fundo com parallax suave ao rolar a página.
 */
export function BotanicalOrnament({
  variant = "branch",
  position,
  parallaxAxis = "y",
  parallaxSpeed = 0.28,
  className = "",
  style,
}: BotanicalOrnamentProps) {
  return (
    <svg
      viewBox="0 0 200 320"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-parallax={parallaxAxis}
      data-parallax-speed={parallaxSpeed}
      className={`botanical botanical--${position} ${className}`.trim()}
      style={style}
    >
      {variant === "branch" ? (
        <>
          <path d="M100 310 C100 250 70 225 100 172 C130 120 98 85 102 18" />
          <path d="M100 262 C68 256 50 235 46 212 C72 212 94 234 100 262" />
          <path d="M98 208 C132 202 152 180 158 156 C130 156 104 178 98 208" />
          <path d="M102 148 C74 142 58 122 54 102 C78 102 96 122 102 148" />
          <path d="M100 102 C126 96 142 78 146 58 C122 58 104 78 100 102" />
          <path d="M101 58 C86 52 78 38 78 24 C92 28 99 42 101 58" />
          <circle cx="102" cy="14" r="3" />
        </>
      ) : (
        <>
          <path d="M100 308 C88 248 118 196 96 138 C76 86 112 46 100 14" />
          <path d="M96 254 C126 244 146 226 154 202" />
          <path d="M154 202 C132 204 110 222 96 254" />
          <path d="M102 192 C70 182 48 164 40 140" />
          <path d="M40 140 C64 142 88 160 102 192" />
          <path d="M96 132 C124 124 140 108 146 88" />
          <path d="M146 88 C126 90 108 106 96 132" />
          <path d="M98 76 C78 70 66 56 62 40" />
          <path d="M62 40 C78 44 92 56 98 76" />
        </>
      )}
    </svg>
  );
}
