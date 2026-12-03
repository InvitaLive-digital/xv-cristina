import { Icon } from "../components/Icons";
import TitleLockup from "../components/TitleLockup";
import { invitation } from "../invitation";
import { asset } from "../asset";

// Portada: la quinceañera frente al lago del castillo, con el título a la derecha.
export default function Cover() {
  // Separa "29 de diciembre de 2026" para componer la fecha en una línea.
  const [, day, month] = invitation.dateLong.match(/^(\d+) de (\S+) de (\d+)$/) ?? [];

  return (
    <section id="portada" className="screen cover">
      <img
        src={asset(invitation.coverImage)}
        alt={`${invitation.firstName} con su vestido de XV años`}
        className="cover-girl"
      />
      <div data-reveal className="cover-title">
        <TitleLockup />
      </div>
      <div data-reveal className="cover-note">
        <p className="type-invite">{invitation.coverPhrase}</p>
        <p className="type-data mt-1">
          {day} de {month}
        </p>
      </div>
      <a href="#palabras" className="next-arrow" aria-label="Ir a la siguiente sección">
        <Icon name="flecha" className="h-5 w-5" />
      </a>
    </section>
  );
}
