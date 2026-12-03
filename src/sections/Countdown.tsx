import { Flourish } from "../components/Ornaments";
import Screen from "../components/Screen";
import useCountdown from "../hooks/useCountdown";
import { invitation } from "../invitation";
import { asset } from "../asset";

export default function Countdown() {
  const countdown = useCountdown(invitation.date);

  return (
    <Screen id="cuenta" next="fecha">
      <div className="text-center">
        <img src={asset("/img/corona.webp")} alt="" aria-hidden="true" className="mx-auto w-28" />
        <h2 className="type-title mt-2 text-5xl">¡Ya falta poquito!</h2>
        <div className="countdown" aria-label="Cuenta regresiva para el evento">
          {countdown.map(({ label, value }) => (
            <div className="countdown-card" key={label}>
              <span key={value} className="countdown-number">
                {String(value).padStart(2, "0")}
              </span>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <Flourish className="mt-6" />
        <img src={asset("/img/cisnes_corona.webp")} alt="" aria-hidden="true" className="mx-auto mt-6 w-80" />
      </div>
    </Screen>
  );
}
