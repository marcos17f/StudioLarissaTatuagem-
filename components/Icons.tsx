import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 64, children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <Base strokeWidth={2.2} {...props}>
      <path d="M32 4 L36 28 L60 32 L36 36 L32 60 L28 36 L4 32 L28 28 Z" />
    </Base>
  );
}

export function Lily(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M32 34 C22 28 18 16 24 6 C30 12 32 22 32 34" />
      <path d="M32 34 C42 28 46 16 40 6 C34 12 32 22 32 34" />
      <path d="M32 34 C18 36 8 30 6 22 C16 20 26 24 32 34" />
      <path d="M32 34 C46 36 56 30 58 22 C48 20 38 24 32 34" />
      <path d="M32 34 L32 60" />
    </Base>
  );
}

export function Fern(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M32 60 L32 8" />
      <path d="M32 14 Q22 12 16 18" />
      <path d="M32 22 Q20 20 12 28" />
      <path d="M32 30 Q20 29 11 38" />
      <path d="M32 38 Q22 38 14 47" />
      <path d="M32 46 Q25 46 19 54" />
      <path d="M32 14 Q42 12 48 18" />
      <path d="M32 22 Q44 20 52 28" />
      <path d="M32 30 Q44 29 53 38" />
      <path d="M32 38 Q42 38 50 47" />
      <path d="M32 46 Q39 46 45 54" />
    </Base>
  );
}

export function Ginkgo(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M32 58 L32 40" />
      <path d="M32 40 C14 38 6 22 10 10 C18 14 46 14 54 10 C58 22 50 38 32 40 Z" />
      <path d="M32 40 L18 14" />
      <path d="M32 40 L26 12" />
      <path d="M32 40 L32 11" />
      <path d="M32 40 L38 12" />
      <path d="M32 40 L46 14" />
    </Base>
  );
}

export function Chat(props: IconProps) {
  return (
    <Base strokeWidth={2} {...props}>
      <path d="M10 14 H54 V42 H30 L18 54 V42 H10 Z" />
      <path d="M20 24 H44" />
      <path d="M20 32 H36" />
    </Base>
  );
}

export function Calendar(props: IconProps) {
  return (
    <Base strokeWidth={2} {...props}>
      <rect x="10" y="14" width="44" height="40" rx="4" />
      <path d="M10 26 H54" />
      <path d="M22 8 V18" />
      <path d="M42 8 V18" />
      <path d="M20 36 H28" />
      <path d="M36 36 H44" />
      <path d="M20 44 H28" />
    </Base>
  );
}

export function CheckCircle(props: IconProps) {
  return (
    <Base strokeWidth={2} {...props}>
      <circle cx="32" cy="32" r="22" />
      <path d="M22 33 L29 40 L43 25" />
    </Base>
  );
}
