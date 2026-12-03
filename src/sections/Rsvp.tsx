import { Icon } from "../components/Icons";
import { Flourish } from "../components/Ornaments";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation, links } from "../invitation";

export default function Rsvp() {
  return (
    <Screen id="confirmar" next="fotos">
      <ScreenTitle icon="confirmar" title="Confirma tu asistencia" />
      <p className="type-body mx-auto mt-6 max-w-[300px] text-center">
        Tu presencia hará esta noche aún más especial. Por favor confirma antes del{" "}
        {invitation.rsvp.deadline}.
      </p>
      <a href={links.whatsapp} target="_blank" rel="noreferrer" className="pill-button mt-7">
        <Icon name="confirmar" className="h-5 w-5 invert brightness-0" />
        Confirmar por WhatsApp
      </a>
      <Flourish className="mt-8" />
    </Screen>
  );
}
