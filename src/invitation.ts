// Datos de la invitación. Para crear una nueva, solo edita este archivo.
const firstName = "Cristina";

export const invitation = {
  firstName,
  lastName: "Quiñones",
  // Palabras de la quinceañera (pantalla "Desde mi corazón"). Mejor si las escribe ella.
  girlMessage:
    "Hoy cierro un capítulo lleno de sueños y abro uno nuevo con mucha ilusión. Nada me haría más feliz que compartir este momento contigo.",

  parents: "Laura Quiñones y Alejandro Ruiz",
  parentsMessage: [
    `Con inmensa alegría y gratitud, te invitamos a acompañarnos en la celebración de los XV años de nuestra hija ${firstName}.`,
    "Será un día muy especial en el que queremos compartir contigo esta importante etapa de su vida.",
  ],

  // Imagen de la portada (en public/). Puede ser la ilustración o una foto real.
  coverImage: "/img/quinceanera.webp",
  // Frase corta de la portada, junto a la quinceañera.
  coverPhrase: "Un sueño está por hacerse realidad",

  // Fecha y hora de inicio con zona horaria (-05:00 Perú, -06:00 México).
  date: new Date("2026-12-29T19:00:00-05:00"),
  durationHours: 6,
  weekday: "Martes",
  dateLong: "29 de diciembre de 2026",
  time: "7:00\u00a0p.\u00a0m.", // \u00a0 = espacio que no se parte de línea

  venue: {
    name: "Hacienda Los Sauces",
    address: "Av. del Lago 125, Valle Real",
    mapsQuery: "Hacienda Los Sauces Valle Real",
    // Foto opcional del lugar (en public/). Si queda vacía, se muestra el mapa.
    photo: "",
  },

  dressCode: {
    title: "Elegante de noche",
    // Colores del vestido de la quinceañera: los invitados deben evitarlos.
    reserved: [
      { name: "Celeste", color: "#b8cde8" },
      { name: "Plata", color: "linear-gradient(135deg, #f4f6f9, #c2c7d0 55%, #9ea7b3)" },
    ],
  },

  rsvp: {
    deadline: "10 de diciembre",
    whatsapp: "51927602272", // Código de país + número, sin "+" ni espacios.
  },

  // Música de fondo (en public/audio/). Suena al abrir el sobre.
  music: "/audio/lago_de_los_cisnes.mp3",

  // Enlace al álbum compartido (Google Fotos, Drive…). Genera el QR y el botón "Subir foto".
  photosAlbum: "",
};

const title = `XV años de ${invitation.firstName}`;
const toCalendarDate = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
const endDate = new Date(invitation.date.getTime() + invitation.durationHours * 3_600_000);

export const links = {
  calendar:
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${toCalendarDate(invitation.date)}/${toCalendarDate(endDate)}`,
      details: `Celebración de los ${title} ${invitation.lastName}`,
    }),
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invitation.venue.mapsQuery)}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(invitation.venue.mapsQuery)}&output=embed`,
  whatsapp: `https://wa.me/${invitation.rsvp.whatsapp}?text=${encodeURIComponent(
    `¡Hola! Confirmo mi asistencia a los ${title} ${invitation.lastName} el ${invitation.dateLong}. Mi nombre es: `,
  )}`,
};
