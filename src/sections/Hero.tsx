import type { CSSProperties } from "react";
import { Feather, Icon, Sparkle } from "../components/Icons";
import TitleLockup from "../components/TitleLockup";
import { invitation } from "../invitation";
import { asset } from "../asset";

export type HeroStage = "closed" | "open";

type HeroProps = {
  stage: HeroStage;
  onOpen: () => void;
};

// Estrellas que titilan sobre el lago: [izquierda, arriba, tamaño, retraso].
const twinkles = [
  ["10%", "14%", "h-4 w-4", "0s"],
  ["24%", "34%", "h-2.5 w-2.5", "1.2s"],
  ["86%", "12%", "h-3 w-3", "0.6s"],
  ["78%", "38%", "h-4 w-4", "1.8s"],
  ["90%", "56%", "h-2.5 w-2.5", "0.9s"],
  ["6%", "60%", "h-3 w-3", "2.2s"],
] as const;

// Destellos y plumas que salen del sello al abrir el sobre.
const burst = Array.from({ length: 18 }, (_, index) => {
  const angle = (index / 18) * Math.PI * 2;
  const distance = 110 + (index % 3) * 45;
  return {
    feather: index % 3 === 0,
    style: {
      "--x": `${Math.cos(angle) * distance}px`,
      "--y": `${Math.sin(angle) * distance}px`,
      "--r": `${(index % 2 ? 1 : -1) * (90 + index * 12)}deg`,
      animationDelay: `${(index % 4) * 40}ms`,
    } as CSSProperties,
  };
});

export default function Hero({ stage, onOpen }: HeroProps) {
  const goToCover = () => {
    document.querySelector("#portada")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className={`hero hero-${stage}`}>
      <div className="hero-bg hero-bg-lake" />
      <div className="hero-bg hero-bg-floral screen-floral" />

      {twinkles.map(([left, top, size, delay]) => (
        <span key={left + top} className="twinkle" style={{ left, top, animationDelay: delay }}>
          <Sparkle className={size} />
        </span>
      ))}

      {/* Primera vista: la invitación y el sobre cerrado, listo para abrir */}
      <div className="hero-closed">
        <TitleLockup heading invite compact />
        <button
          type="button"
          className="envelope-closed"
          onClick={onOpen}
          aria-label="Abrir la invitación y reproducir música"
          tabIndex={stage === "closed" ? 0 : -1}
        >
          <img src={asset("/img/sobre_cerrado.webp")} alt="" aria-hidden="true" className="w-full" />
          <span className="seal-halo" aria-hidden="true" />
        </button>
        <p className="envelope-hint">Toca el sello para ver tu invitación</p>
      </div>

      {/* Al abrir: el sobre abierto; la tarjeta sube desde adentro, entre el fondo y el bolsillo */}
      <div className="envelope-open">
        <img src={asset("/img/sobre_abierto.webp")} alt="" aria-hidden="true" className="envelope-layer" />
        <div className="invitation-card">
          <img src={asset("/img/tarjeta.webp")} alt="" aria-hidden="true" className="w-full" />
          <div className="invitation-card-text">
            <p className="flex items-baseline justify-center gap-2">
              <span className="type-script text-[1.7rem]">Mis</span>
              <span className="type-xv text-[2.2rem]">XV</span>
              <span className="type-script text-[1.7rem]">Años</span>
            </p>
            <p className="type-name mt-1 text-[clamp(2.6rem,12vw,3.4rem)]">{invitation.firstName}</p>
            <p className="type-script -mt-1 text-[1.6rem]">{invitation.lastName}</p>
            <p className="type-label mt-2">
              {invitation.weekday} · {invitation.dateLong}
            </p>
          </div>
        </div>
        <img src={asset("/img/sobre_abierto.webp")} alt="" aria-hidden="true" className="envelope-layer envelope-front" />
        {stage === "open" && (
          <div className="burst" aria-hidden="true">
            {burst.map(({ feather, style }, index) => (
              <span key={index} className="burst-piece" style={style}>
                {feather ? <Feather className="h-5 w-2.5" /> : <Sparkle className="h-3 w-3" />}
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        className="pill-button continue-button"
        onClick={goToCover}
        tabIndex={stage === "open" ? 0 : -1}
      >
        Ver invitación
        <Icon name="flecha" className="h-4 w-4 invert brightness-0" />
      </button>
    </section>
  );
}
