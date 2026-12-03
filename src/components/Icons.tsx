import { asset } from "../asset";

type IconProps = { className?: string };

// Íconos del kit de recursos (public/iconos), en el azul de la paleta.
export function Icon({ name, className = "" }: IconProps & { name: string }) {
  return <img src={asset(`/iconos/${name}.svg`)} alt="" aria-hidden="true" className={className} />;
}

export function Feather({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 48" aria-hidden="true" className={className}>
      <path
        d="M12 2C5 10 3 22 6 34c1.5 5 4 8 6 10 2-2 4.5-5 6-10 3-12 1-24-6-32Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path d="M12 6v40" stroke="white" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function Sparkle({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 1c.7 7.1 3.9 10.3 11 11-7.1.7-10.3 3.9-11 11C11.3 15.9 8.1 12.7 1 12 8.1 11.3 11.3 8.1 12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MusicIcon({ className = "", muted = false }: IconProps & { muted?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 18V6.8L19 4v11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="6.5" cy="18.5" rx="3.5" ry="2.5" fill="currentColor" />
      <ellipse cx="16.5" cy="15.5" rx="3.5" ry="2.5" fill="currentColor" />
      {muted && <path d="m3 3 18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

function LineIcon({ className = "", d }: IconProps & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

export const CloseIcon = ({ className }: IconProps) => (
  <LineIcon className={className} d="m6 6 12 12M18 6 6 18" />
);

export const TapIcon = ({ className }: IconProps) => (
  <LineIcon
    className={className}
    d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a5 5 0 0 1-3.9-1.9L5 16.4a1.6 1.6 0 0 1 2.5-2L9 16M5 4.5 3.5 3M15 4.5 16.5 3M10.5 1v1"
  />
);

export function InstagramIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
