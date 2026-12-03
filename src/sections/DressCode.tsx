import { DressIllustration, SuitIllustration } from "../components/Ornaments";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation } from "../invitation";

export default function DressCode() {
  const { dressCode } = invitation;

  return (
    <Screen id="vestimenta" next="confirmar">
      <ScreenTitle icon="vestimenta" title="¿Qué me pongo?" />
      <div className="mt-4 flex items-end justify-center gap-5">
        <DressIllustration className="h-[min(12rem,22svh)] w-auto drop-shadow-lg" />
        <span className="mb-[6svh] h-[10svh] w-px bg-plata-300" />
        <SuitIllustration className="h-[min(11rem,20svh)] w-auto drop-shadow-lg" />
      </div>
      <p className="type-title mt-3 text-center text-[2rem]">{dressCode.title}</p>
      <div className="reserved-card mx-auto mt-4">
        <p className="type-body text-center font-medium text-lago-800">
          Estos colores son solo para la quinceañera
        </p>
        <ul className="mt-3 flex justify-center gap-8">
          {dressCode.reserved.map(({ name, color }) => (
            <li key={name} className="flex flex-col items-center gap-1.5">
              <span className="reserved-swatch" style={{ background: color }} />
              <span className="type-data text-xl">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
