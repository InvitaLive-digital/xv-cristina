// Ruta a un archivo de public/ que funciona tanto en local (/) como publicado en una subcarpeta (/xv-cristina/).
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "");
