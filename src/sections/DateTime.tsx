import { Icon } from "../components/Icons";
import { Flourish } from "../components/Ornaments";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation, links } from "../invitation";

export default function DateTime() {
  // Separa "29 de diciembre de 2026" en día, mes y año para componer la fecha.
  const [, day, month, year] = invitation.dateLong.match(/^(\d+) de (\S+) de (\d+)$/) ?? [];

  return (
    <Screen id="fecha" next="mensaje">
      <ScreenTitle icon="calendario" title="Fecha del evento" />
      <div className="ornate-frame mx-auto mt-6 max-w-[290px] text-center">
        <p className="type-label">{invitation.weekday}</p>
        {day ? (
          <>
            <p className="font-display text-[5rem] leading-none font-medium text-lago-800">{day}</p>
            <p className="type-label">
              {month} · {year}
            </p>
          </>
        ) : (
          <p className="type-data">{invitation.dateLong}</p>
        )}
        <Flourish className="my-4 scale-75" />
        <Icon name="reloj" className="mx-auto h-8 w-8" />
        <p className="type-data mt-1">{invitation.time}</p>
      </div>
      <a href={links.calendar} target="_blank" rel="noreferrer" className="pill-button mt-6">
        <Icon name="calendario" className="h-5 w-5 invert brightness-0" />
        Agregar al calendario
      </a>
    </Screen>
  );
}
