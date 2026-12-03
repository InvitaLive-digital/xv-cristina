import { Flourish } from "../components/Ornaments";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation } from "../invitation";

export default function Message() {
  return (
    <Screen id="mensaje" next="ubicacion">
      <ScreenTitle icon="corazon" title="Unas palabras de mis papás" />
      <div className="type-body mx-auto mt-6 max-w-[300px] space-y-4 text-center">
        {invitation.parentsMessage.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Flourish className="mt-6" />
      <p className="type-script mt-2 text-center text-[2rem]">{invitation.parents}</p>
    </Screen>
  );
}
