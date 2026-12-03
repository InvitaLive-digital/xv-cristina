import { DressIllustration, Flourish, SuitIllustration } from "../components/Ornaments";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation } from "../invitation";

export default function DressCode() {
  const { dressCode } = invitation;

  return (
    <Screen id="vestimenta" next="confirmar">
      <ScreenTitle icon="vestimenta" title="Código de vestimenta" />
      <div className="mt-6 flex items-end justify-center gap-5">
        <DressIllustration className="h-48 w-32 drop-shadow-lg" />
        <span className="mb-16 h-24 w-px bg-plata-300" />
        <SuitIllustration className="h-44 w-28 drop-shadow-lg" />
      </div>
      <p className="type-title mt-5 text-center text-[2rem]">{dressCode.title}</p>
      <Flourish className="mt-2" />
      <p className="type-label mx-auto mt-4 max-w-[280px] text-center">
        {dressCode.note}
      </p>
    </Screen>
  );
}
