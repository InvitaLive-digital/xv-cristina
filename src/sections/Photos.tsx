import Screen from "../components/Screen";
import PhotoBooth from "../components/PhotoBooth";
import ScreenTitle from "../components/ScreenTitle";

export default function Photos() {
  return (
    <Screen id="fotos" next="album">
      <ScreenTitle icon="fotos" title="Comparte la magia" />
      <p className="type-body mx-auto mt-5 max-w-[280px] text-center">
        Ayúdanos a guardar los recuerdos más bonitos de este día.
      </p>

      <PhotoBooth />
    </Screen>
  );
}
