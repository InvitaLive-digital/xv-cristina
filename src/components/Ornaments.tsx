import { useId } from "react";
import { asset } from "../asset";

type OrnamentProps = { className?: string };

// Filigrana plateada con gema, del kit de recursos.
export function Flourish({ className = "" }: OrnamentProps) {
  return (
    <img
      src={asset("/img/separador.webp")}
      alt=""
      aria-hidden="true"
      className={`mx-auto block w-44 ${className}`}
    />
  );
}

export function DressIllustration({ className = "" }: OrnamentProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 80 120" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-celeste-300)" />
          <stop offset="1" stopColor="var(--color-celeste-500)" />
        </linearGradient>
      </defs>
      <ellipse cx="27" cy="29" rx="5" ry="2.6" fill="var(--color-celeste-300)" />
      <ellipse cx="53" cy="29" rx="5" ry="2.6" fill="var(--color-celeste-300)" />
      <path d="M30 27Q35 31 40 26 45 31 50 27L48 46H32Z" fill={`url(#${id})`} />
      <path
        d="M32 46C26 70 13 94 5 110Q12 116 20 112 27 117 34 113 40 118 46 113 53 117 60 112 68 116 75 110 67 94 54 70 48 46Z"
        fill={`url(#${id})`}
      />
      <path
        d="M37 48C33 75 26 96 22 113M43 48C47 75 54 96 58 113M40 48V116"
        stroke="#fff"
        strokeOpacity=".35"
        fill="none"
      />
      <g fill="#fff" opacity=".8">
        <circle cx="30" cy="80" r=".9" />
        <circle cx="47" cy="70" r=".8" />
        <circle cx="52" cy="92" r=".9" />
        <circle cx="25" cy="100" r=".8" />
        <circle cx="40" cy="88" r=".7" />
      </g>
      <rect x="31.5" y="44" width="17" height="3" rx="1.5" fill="var(--color-plata-200)" />
    </svg>
  );
}

export function SuitIllustration({ className = "" }: OrnamentProps) {
  return (
    <svg viewBox="0 0 80 120" aria-hidden="true" className={className}>
      <path d="M30 10 14 18 8 66 13 104H67L72 66 66 18 50 10Z" fill="var(--color-lago-700)" />
      <path d="M30 10 40 52 50 10Z" fill="#fff" />
      <path d="M30 10 37 44 29 34 24 20ZM50 10 43 44 51 34 56 20Z" fill="var(--color-lago-800)" />
      <path d="M34 15 40 18 46 15V21L40 18 34 21Z" fill="var(--color-lago-900)" />
      <path d="M40 52V104M18 30 14 100M62 30 66 100" stroke="var(--color-lago-800)" fill="none" />
      <circle cx="42.5" cy="62" r="1.6" fill="var(--color-plata-300)" />
      <circle cx="42.5" cy="74" r="1.6" fill="var(--color-plata-300)" />
      <path d="M53 44H61L59 41Z" fill="var(--color-celeste-300)" />
    </svg>
  );
}
