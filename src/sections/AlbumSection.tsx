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

const dataUrlToBlob = (dataUrl: string) => fetch(dataUrl).then((r) => r.blob());

// Álbum compartido: las fotos de todos los invitados, con descarga individual o de todas juntas.
export default function AlbumSection() {
  const [photos, setPhotos] = useState<AlbumPhoto[]>([]);
  const [viewer, setViewer] = useState<{ id: string; src: string } | null>(null);
  const [zipping, setZipping] = useState(false);

  useEffect(() => {
    const load = () => listAlbum().then(setPhotos).catch(() => setPhotos([]));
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
          <div className="album-grid mt-5">
            {photos.map((photo) => (
              <button key={photo.id} type="button" onClick={() => openPhoto(photo)} aria-label="Ver foto">
                <img src={photo.thumb} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <button type="button" className="pill-button mt-5" onClick={downloadAll} disabled={zipping}>
            <Icon name="subir" className="h-5 w-5 rotate-180 invert brightness-0" />
            {zipping ? "Preparando…" : `Descargar todas (${photos.length})`}
          </button>
        </>
      )}

      <p className="mt-8 flex items-baseline justify-center gap-3">
        <span className="type-script">{invitation.firstName}</span>
        <span className="type-xv text-3xl">XV</span>
      </p>

      {viewer &&
        createPortal(
        <div className="photo-modal" role="dialog" aria-label="Foto del álbum">
          <button
            type="button"
            className="glass-button right-[18px] z-[71]"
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
