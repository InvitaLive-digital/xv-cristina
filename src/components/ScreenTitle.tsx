import type { ReactNode } from "react";
import { Icon } from "./Icons";
import { Flourish } from "./Ornaments";

// Ícono (o ilustración), título en cursiva y filigrana, como encabezado de cada pantalla.
type ScreenTitleProps = { icon?: string; art?: ReactNode; title: string };

export default function ScreenTitle({ icon, art, title }: ScreenTitleProps) {
  return (
    <div className="text-center">
      {art ?? (icon && <Icon name={icon} className="mx-auto h-12 w-12" />)}
      <h2 className="type-title mt-3">
        {title}
      </h2>
      <Flourish className="mt-2" />
    </div>
  );
}
