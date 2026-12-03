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

export function WhatsAppIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}
