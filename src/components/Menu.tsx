import { useState } from "react";
import { CloseIcon, Icon } from "./Icons";
import { Flourish } from "./Ornaments";

const items = [
  ["palabras", "corazon", "Desde mi corazón"],
  ["cuenta", "cuenta_regresiva", "Cuenta regresiva"],
  ["fecha", "calendario", "Fecha del evento"],
  ["mensaje", "corazon", "Mensaje de mis papás"],
  ["ubicacion", "ubicacion", "Ubicación"],
  ["vestimenta", "vestimenta", "Código de vestimenta"],
  ["confirmar", "confirmar", "Confirmar asistencia"],
  ["fotos", "fotos", "Comparte tus fotos"],
  ["album", "corazon", "Nuestros recuerdos"],
];

// Botón ☰ que abre el índice de la invitación a pantalla completa.
export default function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="glass-button right-[18px] z-[60]"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <Icon name="menu" className="h-6 w-6" />}
      </button>

      {open && (
        <nav className="menu-panel screen-floral" aria-label="Secciones de la invitación">
          <Flourish />
          <ul className="my-6 flex w-full max-w-xs flex-col gap-3">
            {items.map(([id, icon, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="menu-item" onClick={() => setOpen(false)}>
                  <Icon name={icon} className="h-7 w-7" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Flourish />
        </nav>
      )}
    </>
  );
}
