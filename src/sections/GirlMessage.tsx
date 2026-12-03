import { asset } from "../asset";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation } from "../invitation";

// Palabras de la quinceañera, en primera persona y firmadas por ella.
export default function GirlMessage() {
  return (
    <Screen id="palabras" next="cuenta">
      <ScreenTitle
        title="Desde mi corazón"
        art={
          <div className="dancer">
            <img src={asset("/img/quinceanera_baila.webp")} alt="" aria-hidden="true" />
          </div>
        }
      />
      <p className="type-body mx-auto mt-6 max-w-[300px] text-center text-[1.4rem] italic">
        {invitation.girlMessage}
      </p>
      <p className="type-name mt-5 text-center text-[3.2rem]">{invitation.firstName}</p>
    </Screen>
  );
}
