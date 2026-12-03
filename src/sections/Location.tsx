import { Icon } from "../components/Icons";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation, links } from "../invitation";

export default function Location() {
  const { venue } = invitation;

  return (
    <Screen id="ubicacion" next="vestimenta">
      <ScreenTitle icon="ubicacion" title="¿Dónde nos vemos?" />
      <div className="mt-4 text-center">
        <p className="type-data">{venue.name}</p>
        <p className="type-body">{venue.address}</p>
      </div>

      <div className="venue-frame mx-auto mt-5">
        {venue.photo ? (
          <img src={venue.photo} alt={venue.name} className="h-full w-full object-cover" />
        ) : (
          <iframe
            src={links.mapEmbed}
            title={`Mapa de ${venue.name}`}
            loading="lazy"
            className="h-full w-full border-0"
          />
        )}
      </div>

      <a href={links.maps} target="_blank" rel="noreferrer" className="pill-button mt-5">
        <Icon name="ubicacion" className="h-5 w-5 invert brightness-0" />
        Ver ubicación en el mapa
      </a>
    </Screen>
  );
}
