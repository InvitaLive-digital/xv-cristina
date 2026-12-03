import { Icon } from "./Icons";
import { Flourish } from "./Ornaments";

// Ícono, título en cursiva y filigrana, como encabezado de cada pantalla.
export default function ScreenTitle({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="text-center">
      <Icon name={icon} className="mx-auto h-12 w-12" />
      <h2 className="type-title mt-3">
        {title}
      </h2>
      <Flourish className="mt-2" />
    </div>
  );
}
