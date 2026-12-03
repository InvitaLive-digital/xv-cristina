import { initializeApp } from "firebase/app";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";

// Datos del proyecto de Firebase (Consola → Configuración del proyecto → Tus apps).
// No son secretos: la seguridad la dan las reglas de firestore.rules.
const firebaseConfig = {
  apiKey: "AIzaSyAsJTgOoLGiylguu0-cgoNv2sSOD_pnuLY",
  authDomain: "invitalive-fotos.firebaseapp.com",
  projectId: "invitalive-fotos",
  storageBucket: "invitalive-fotos.firebasestorage.app",
  messagingSenderId: "666995684341",
  appId: "1:666995684341:web:d04ef94fe1bc719c6e66bc",
};

// Álbum de esta invitación dentro de Firestore (plan gratuito Spark, sin tarjeta).
// Cada foto se guarda como imagen comprimida en el propio documento.
const EVENT = "xv-cristina";

export const albumEnabled = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const db = albumEnabled ? getFirestore(initializeApp(firebaseConfig)) : null;
const photosRef = db ? collection(db, "eventos", EVENT, "fotos") : null;

export type AlbumPhoto = { id: string; thumb: string };

// Reduce una imagen al ancho indicado y la devuelve como texto JPEG (data URL).
async function shrink(file: Blob, width: number, quality: number) {
  const bitmap = await createImageBitmap(file);
  const height = Math.round((bitmap.height / bitmap.width) * width);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", quality);
}

// Evento del navegador para avisar a la galería que hay fotos nuevas.
export const ALBUM_UPDATED = "album-updated";

// Sube una foto (ya con el marco): una versión grande para verla y una miniatura para la galería.
export async function uploadToAlbum(file: Blob) {
  if (!photosRef) throw new Error("Álbum no configurado");
  const [image, thumb] = await Promise.all([shrink(file, 900, 0.72), shrink(file, 300, 0.6)]);
  await addDoc(photosRef, { image, thumb, createdAt: serverTimestamp() });
  window.dispatchEvent(new Event(ALBUM_UPDATED));
}

// Miniaturas del álbum, de la más nueva a la más antigua.
export async function listAlbum(): Promise<AlbumPhoto[]> {
  if (!photosRef) return [];
  // Solo se piden las miniaturas para que la galería cargue rápido.
  const snap = await getDocs(query(photosRef, orderBy("createdAt", "desc"), limit(200)));
  return snap.docs.map((d) => ({ id: d.id, thumb: d.get("thumb") as string }));
}

// Foto en tamaño grande, al tocar una miniatura.
export async function getAlbumPhoto(id: string) {
  if (!db) return "";
  const snap = await getDoc(doc(db, "eventos", EVENT, "fotos", id));
  return (snap.get("image") as string) ?? "";
}

// Todas las fotos en tamaño grande, para descargarlas juntas.
export async function getAllAlbumImages(): Promise<string[]> {
  if (!photosRef) return [];
  const snap = await getDocs(query(photosRef, orderBy("createdAt", "asc")));
  return snap.docs.map((d) => d.get("image") as string);
}
