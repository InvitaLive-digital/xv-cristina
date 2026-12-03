import type { ReactNode } from "react";
import { Icon } from "./Icons";

type ScreenProps = {
  id: string;
  next?: string;
  footer?: ReactNode;
  children: ReactNode;
};

// Pantalla completa con marco de flores y flecha hacia la siguiente sección.
export default function Screen({ id, next, footer, children }: ScreenProps) {
  return (
    <section id={id} className="screen screen-floral">

      <div data-reveal className="relative z-10 w-full max-w-sm">
        {children}
      </div>

      {footer}

      {next && (
        <a href={`#${next}`} className="next-arrow" aria-label="Ir a la siguiente sección">
          <Icon name="flecha" className="h-5 w-5" />
        </a>
      )}
    </section>
  );
}
