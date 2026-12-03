# Mis XV · Cristina Quiñones

Invitación digital de XV años. React 19 + Vite + Tailwind CSS v4 + TypeScript, desarrollada en local con npm.

## Comandos

- `npm install` – instala dependencias
- `npm run dev` – servidor de desarrollo (http://localhost:5173)
- `npm run build` – genera la versión para publicar en `dist/`
- `npm run preview` – previsualiza el build

## Estructura

- `src/invitation.ts` – **todos los datos de la invitación** (nombre, papás y su mensaje, imagen de portada, fecha y hora, lugar, vestimenta, WhatsApp, álbum de fotos) y los enlaces derivados. Para una nueva invitación, editar este archivo, `index.html` (título y descripción) y las imágenes de `public/img/`.
- `src/App.tsx` – controla la apertura en 3 pasos (portada del lago → sobre cerrado → sobre abierto) y luego muestra las pantallas: portada con la quinceañera → faltan → fecha → mensaje → ubicación → vestimenta → confirmar → fotos.
- `src/sections/` – una pantalla por archivo (`Hero`, `Cover`, `Countdown`, `DateTime`, `Message`, `Location`, `DressCode`, `Rsvp`, `Photos`).
- `src/components/` – `Screen` (pantalla completa con fondo floral y flecha), `ScreenTitle`, `Menu` (índice a pantalla completa), `FeatherRain`, `Icons` y `Ornaments` (filigrana, vestido, traje).
- `src/hooks/` – `useCountdown`, `useMusic` (reproduce en bucle el MP3 de `invitation.music`, con entrada y salida suaves) y `useReveal` (animación al entrar en pantalla).
- `src/index.css` – paleta (`@theme`: celeste, plata, lago), fondos, sobre animado, pantallas y animaciones.
- `public/img/` – ilustraciones en WebP: fondos para celular (`fondo_castillo`, `fondo_luna`, `fondo_lirios`) y para computadora (`fondo_lago_ancho` + `esquina_*`), sobres, tarjeta, quinceañera, corona, cisnes, separador y pluma. Para cambiar una ilustración, reemplazar el archivo con el mismo nombre.
- `public/audio/` – música de fondo (`lago_de_los_cisnes.mp3`). Para cambiarla, reemplazar el archivo o cambiar `music` en `src/invitation.ts`.
- `public/iconos/` – íconos SVG del kit, en el azul de la paleta.

## Convenciones

- Textos de contenido en español; los datos variables van en `src/invitation.ts`, no escritos en las secciones.
- Tipografía: solo dos familias, Pinyon Script (nombre y firmas) y Cormorant Garamond (todo lo demás). Usar los estilos `type-name`, `type-script`, `type-xv`, `type-title`, `type-body`, `type-data` y `type-label` definidos en `src/index.css` en lugar de combinar tamaños sueltos. El "XV" va siempre en romana (`type-xv`), nunca en caligrafía.
- Estilos con utilidades de Tailwind en JSX; estilos globales dentro de `@layer base` en `src/index.css`.
- Usar comillas dobles en cadenas con apóstrofes.
- Componentes exportados por defecto.
