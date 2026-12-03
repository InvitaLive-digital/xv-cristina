import { WhatsAppIcon } from "../components/Icons";
import { Flourish } from "../components/Ornaments";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { asset } from "../asset";
import { invitation, links } from "../invitation";

export default function Rsvp() {
  return (
    <Screen id="confirmar" next="fotos">
      <ScreenTitle
        title="¿Vienes a celebrar conmigo?"
        art={
          <div className="dancer">
            <img src={asset("/img/quinceanera_baila.webp")} alt="" aria-hidden="true" />
          </div>
        }
      />
      <p className="type-body mx-auto mt-6 max-w-[300px] text-center">
        Tu presencia hará esta noche aún más especial. Por favor confirma antes del{" "}
        {invitation.rsvp.deadline}.
      </p>
      <a href={links.whatsapp} target="_blank" rel="noreferrer" className="whatsapp-button mt-7">
        <WhatsAppIcon className="h-7 w-7" />
        Confirmar por WhatsApp
      </a>
      <Flourish className="mt-8" />
    </Screen>
  );
}
