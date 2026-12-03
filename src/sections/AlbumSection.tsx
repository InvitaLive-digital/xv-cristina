import JSZip from "jszip";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ALBUM_UPDATED, albumEnabled, getAlbumPhoto, getAllAlbumImages, listAlbum, type AlbumPhoto } from "../album";
import { CloseIcon, Icon, InstagramIcon } from "../components/Icons";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";
import { invitation } from "../invitation";

const fileName = (n: number | string) => `xv-${invitation.firstName.toLowerCase()}-${n}.jpg`;

// Descarga un archivo (Blob) en el dispositivo con el nombre indicado.
function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Elige `n` fotos al azar (mezcla de Fisher-Yates).
function pickRandom<T>(items: T[], n: number) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

const dataUrlToBlob = (dataUrl: string) => fetch(dataUrl).then((r) => r.blob());

// Álbum compartido: 6 fotos al azar en la sección y el álbum completo (con descargas) en pantalla completa.
export default function AlbumSection() {
  const [photos, setPhotos] = useState<AlbumPhoto[]>([]);
  const [viewer, setViewer] = useState<{ id: string; src: string } | null>(null);
  const [zipping, setZipping] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [preview, setPreview] = useState<AlbumPhoto[]>([]);

  useEffect(() => {
    const load = () =>
      listAlbum()
        .then((all) => {
          setPhotos(all);
          setPreview(pickRandom(all, 6));
        })
        .catch(() => setPhotos([]));
    load();
    window.addEventListener(ALBUM_UPDATED, load);
    return () => window.removeEventListener(ALBUM_UPDATED, load);
  }, []);

  const openPhoto = ({ id, thumb }: AlbumPhoto) => {
    setViewer({ id, src: thumb });
    getAlbumPhoto(id).then((big) => big && setViewer((v) => (v?.id === id ? { id, src: big } : v)));
  };

  const downloadOne = async () => {
    if (viewer) saveFile(await dataUrlToBlob(viewer.src), fileName(viewer.id));
  };

  const downloadAll = async () => {
    setZipping(true);
    try {
      const zip = new JSZip();
      const images = await getAllAlbumImages();
      images.forEach((img, i) => zip.file(fileName(i + 1), img.split(",")[1], { base64: true }));
      saveFile(await zip.generateAsync({ type: "blob" }), `album-xv-${invitation.firstName.toLowerCase()}.zip`);
    } finally {
      setZipping(false);
    }
  };

  return (
    <Screen
      id="album"
      footer={
        <footer className="credit">
          Invitación digital por{" "}
          <a href="https://www.instagram.com/invitalive/" target="_blank" rel="noreferrer">
            <InstagramIcon className="h-5 w-5" />
            invitalive
          </a>
        </footer>
      }
    >
      <ScreenTitle icon="corazon" title="Nuestros recuerdos" />

      {!albumEnabled ? (
        <p className="type-body mt-5 text-center italic">Muy pronto compartiremos el álbum</p>
      ) : photos.length === 0 ? (
        <p className="type-body mt-5 text-center italic">¡Sé el primero en subir una foto!</p>
      ) : (
        <>
          <div className="album-grid album-preview mt-5">
            {preview.map((photo) => (
              <button key={photo.id} type="button" onClick={() => openPhoto(photo)} aria-label="Ver foto">
                <img src={photo.thumb} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <button type="button" className="pill-button mt-5" onClick={() => setShowAll(true)}>
            <Icon name="fotos" className="h-5 w-5 invert brightness-0" />
            Ver álbum ({photos.length})
          </button>
        </>
      )}

      <p className="mt-8 flex items-baseline justify-center gap-3">
        <span className="type-script">{invitation.firstName}</span>
        <span className="type-xv text-3xl">XV</span>
      </p>

      {showAll &&
        createPortal(
          <div className="album-modal" role="dialog" aria-label="Álbum completo">
            <button
              type="button"
              className="glass-button right-[18px] z-[71]"
              onClick={() => setShowAll(false)}
              aria-label="Cerrar álbum"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <h2 className="type-title text-center text-white">Nuestros recuerdos</h2>
            <p className="type-label mt-1 text-center text-celeste-200">{photos.length} fotos</p>
            <div className="album-grid album-full mt-4">
              {photos.map((photo) => (
                <button key={photo.id} type="button" onClick={() => openPhoto(photo)} aria-label="Ver foto">
                  <img src={photo.thumb} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <button type="button" className="pill-button mt-4 shrink-0" onClick={downloadAll} disabled={zipping}>
              <Icon name="subir" className="h-5 w-5 rotate-180 invert brightness-0" />
              {zipping ? "Preparando…" : "Descargar todas"}
            </button>
          </div>,
          document.body,
        )}

      {viewer &&
        createPortal(
        <div className="photo-modal z-[80]" role="dialog" aria-label="Foto del álbum">
          <button
            type="button"
            className="glass-button right-[18px] z-[81]"
            onClick={() => setViewer(null)}
            aria-label="Cerrar"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <img src={viewer.src} alt="Foto del álbum" className="photo-result" />
          <button type="button" className="pill-button mt-5" onClick={downloadOne}>
            Descargar
          </button>
        </div>,
          document.body,
        )}
    </Screen>
  );
}
