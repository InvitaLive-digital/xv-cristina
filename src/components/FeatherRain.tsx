import { asset } from "../asset";

// Posición, tamaño y ritmo de cada pluma que cae.
const feathers = [
  { left: "6%", size: "w-8", duration: "15s", delay: "0s" },
  { left: "22%", size: "w-6", duration: "19s", delay: "-7s" },
  { left: "44%", size: "w-7", duration: "22s", delay: "-13s" },
  { left: "63%", size: "w-9", duration: "17s", delay: "-3s" },
  { left: "80%", size: "w-6", duration: "21s", delay: "-10s" },
  { left: "93%", size: "w-7", duration: "18s", delay: "-15s" },
];

// Plumas de cisne que caen suavemente durante toda la invitación.
export default function FeatherRain() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden opacity-75" aria-hidden="true">
      {feathers.map(({ left, size, duration, delay }) => (
        <span
          key={left}
          className="feather"
          style={{ left, animationDuration: duration, animationDelay: delay }}
        >
          <img src={asset("/img/pluma.webp")} alt="" className={size} />
        </span>
      ))}
    </div>
  );
}
