import { useEffect } from "react";

// Muestra con animación cada elemento con el atributo data-reveal al entrar en pantalla.
// Se vuelve a ejecutar cuando cambia `key` (por ejemplo, al aparecer nuevas pantallas).
export default function useReveal(key?: unknown) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);
}
