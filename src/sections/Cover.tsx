import { Icon } from "../components/Icons";
import TitleLockup from "../components/TitleLockup";
import { invitation } from "../invitation";
import { asset } from "../asset";

// Portada: la quinceañera frente al lago del castillo, con el título a la derecha.
export default function Cover() {
  return (
    <section id="portada" className="screen cover">
      <img
        src={asset(invitation.coverImage)}
        alt={`${invitation.firstName} con su vestido de XV años`}
        className="cover-girl"
      />
      <div data-reveal className="cover-title">
        <TitleLockup compact />
      </div>
      <a href="#cuenta" className="next-arrow" aria-label="Ir a la siguiente sección">
        <Icon name="flecha" className="h-5 w-5" />
      </a>
    </section>
  );
}
