import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { Icon, InstagramIcon } from "../components/Icons";
import Screen from "../components/Screen";
import PhotoBooth from "../components/PhotoBooth";
import ScreenTitle from "../components/ScreenTitle";
import { invitation } from "../invitation";

export default function Photos() {
  const album = invitation.photosAlbum;
  const [qr, setQr] = useState("");

  useEffect(() => {
    if (!album) return;
    QRCode.toDataURL(album, { width: 360, margin: 1, color: { dark: "#23456f" } }).then(setQr);
  }, [album]);

  return (
    <Screen
      id="fotos"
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
      <ScreenTitle icon="fotos" title="Comparte la magia" />
      <p className="type-body mx-auto mt-5 max-w-[280px] text-center">
        Ayúdanos a guardar los recuerdos más bonitos de este día.
      </p>

      <PhotoBooth />

      {album ? (
        <>
          {qr && (
            <img
              src={qr}
              alt="Código QR del álbum de fotos"
              className="mx-auto mt-6 w-44 rounded-2xl border-4 border-white shadow-lg"
            />
          )}
          <a href={album} target="_blank" rel="noreferrer" className="pill-button mt-6">
            <Icon name="subir" className="h-5 w-5 invert brightness-0" />
            Subir foto
          </a>
        </>
      ) : (
        <p className="type-label mt-6 text-center">
          Muy pronto compartiremos el álbum
        </p>
      )}

      <p className="mt-10 flex items-baseline justify-center gap-3">
        <span className="type-script">{invitation.firstName}</span>
        <span className="type-xv text-3xl">XV</span>
      </p>

    </Screen>
  );
}
