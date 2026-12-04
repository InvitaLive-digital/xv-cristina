import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "../asset";
import { albumEnabled, uploadToAlbum } from "../album";
import { invitation } from "../invitation";
import { CloseIcon } from "./Icons";

// Tamaño de la foto final: vertical 4:5, ideal para WhatsApp e Instagram.
const W = 1080;
const H = 1350;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

// Dibuja una imagen ajustada al ancho `w`, opcionalmente espejada en horizontal y/o vertical.
function drawCorner(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  flipX = false,
  flipY = false,
) {
  const h = (img.height / img.width) * w;
  ctx.save();
  ctx.translate(x + (flipX ? w : 0), y + (flipY ? h : 0));
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
  ctx.drawImage(img, 0, 0, w, h);
  ctx.restore();
}

// Fecha corta para el marco, ej. "29 · 12 · 2026".
const dateShort = invitation.date
  .toLocaleDateString("es-PE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "America/Lima" })
  .split("/")
  .join(" · ");

// Compone la foto del invitado con el marco de la invitación y devuelve un archivo JPG.
async function composePhoto(photoUrl: string): Promise<Blob> {
  const [photo, cornerTop, cornerBottomLeft, cornerBottomRight, crown] = await Promise.all([
    loadImage(photoUrl),
    loadImage(asset("/img/esquina_sup_der.webp")),
    loadImage(asset("/img/esquina_inf_izq.webp")),
    loadImage(asset("/img/esquina_inf_der.webp")),
    loadImage(asset("/img/corona.webp")),
    document.fonts.load('120px "Pinyon Script"'),
    document.fonts.load('600 40px "Cormorant Garamond"'),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Foto recortada para llenar el lienzo (como background-size: cover).
  const scale = Math.max(W / photo.width, H / photo.height);
  const pw = photo.width * scale;
  const ph = photo.height * scale;
  ctx.drawImage(photo, (W - pw) / 2, (H - ph) / 2, pw, ph);

  // Velo claro abajo para que el texto se lea sobre cualquier foto.
  const veil = ctx.createLinearGradient(0, H * 0.6, 0, H);
  veil.addColorStop(0, "rgba(244, 247, 252, 0)");
  veil.addColorStop(0.55, "rgba(244, 247, 252, 0.82)");
  veil.addColorStop(1, "rgba(244, 247, 252, 0.95)");
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, W, H);

  // Borde plateado fino.
  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.strokeStyle = "rgba(158, 167, 179, 0.8)";
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, W - 88, H - 88);

  // Flores en las cuatro esquinas.
  const cw = W * 0.34;
  drawCorner(ctx, cornerTop, W - cw, 0, cw);
  drawCorner(ctx, cornerTop, 0, 0, cw, true);
  drawCorner(ctx, cornerBottomLeft, 0, H - (cornerBottomLeft.height / cornerBottomLeft.width) * cw, cw);
  drawCorner(ctx, cornerBottomRight, W - cw, H - (cornerBottomRight.height / cornerBottomRight.width) * cw, cw);

  // Tiara y textos: frase, nombre y fecha corta.
  const crownW = 130;
  ctx.drawImage(crown, (W - crownW) / 2, H - 395, crownW, (crown.height / crown.width) * crownW);

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#23456f";
  ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
  ctx.shadowBlur = 14;

  // "Yo estuve en los XV de": frase desde el invitado, con XV en romana.
  const lineY = H - 245;
  const before = "Yo estuve en los ";
  const after = " de";
  ctx.font = '54px "Pinyon Script"';
  const wBefore = ctx.measureText(before).width;
  const wAfter = ctx.measureText(after).width;
  ctx.font = '500 72px "Cormorant Garamond"';
  const wXv = ctx.measureText("XV").width;
  let x = W / 2 - (wBefore + wXv + wAfter) / 2;
  ctx.textAlign = "left";
  ctx.font = '54px "Pinyon Script"';
  ctx.fillText(before, x, lineY);
  x += wBefore;
  ctx.font = '500 72px "Cormorant Garamond"';
  ctx.fillText("XV", x, lineY);
  x += wXv;
  ctx.font = '54px "Pinyon Script"';
  ctx.fillText(after, x, lineY);

  ctx.textAlign = "center";
  ctx.font = '112px "Pinyon Script"';
  ctx.fillText(invitation.firstName, W / 2, H - 135);
  ctx.font = '600 32px "Cormorant Garamond"';
  ctx.fillStyle = "#2f5283";
  ctx.letterSpacing = "8px";
  ctx.fillText(dateShort, W / 2, H - 82);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob!), "image/jpeg", 0.9));
}

// Rechaza la promesa si tarda más de `ms`, para que ningún botón quede trabado.
function withTimeout<T>(promise: Promise<T>, ms: number) {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}

// Botones de cámara y galería: el invitado obtiene su foto con el marco de los XV.
export default function PhotoBooth() {
  const [result, setResult] = useState<{ url: string; file: File } | null>(null);
  const [busy, setBusy] = useState(false);
  const [upload, setUpload] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [notice, setNotice] = useState("");
  const [pressed, setPressed] = useState<{ which: "camera" | "gallery"; x: number; y: number; key: number } | null>(
    null,
  );

  // Efecto al tocar: onda de luz desde el punto tocado. Se activa en el "click" (no al apoyar
  // el dedo): Safari en iPhone cancela el toque si la pantalla cambia al apoyar el dedo.
  const press = (which: "camera" | "gallery") => (event: React.MouseEvent<HTMLInputElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPressed({ which, x: event.clientX - rect.left, y: event.clientY - rect.top, key: Date.now() });
    setTimeout(() => setPressed(null), 700);
  };

  const buttonClass = (which: "camera" | "gallery") =>
    `photo-button ${pressed?.which === which ? "is-pressed" : pressed ? "is-dimmed" : ""} ${busy ? "is-busy" : ""}`;

  const ripple = (which: "camera" | "gallery") =>
    pressed?.which === which && (
      <span key={pressed.key} className="photo-ripple" style={{ left: pressed.x, top: pressed.y }} aria-hidden="true" />
    );

  // Libera la foto anterior de la memoria cuando se reemplaza o se cierra.
  useEffect(() => {
    return () => {
      if (result) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const onPick = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;
    setBusy(true);
    setNotice("");
    const source = URL.createObjectURL(picked);
    try {
      const blob = await withTimeout(composePhoto(source), 20_000);
      const file = new File([blob], `xv-${invitation.firstName.toLowerCase()}.jpg`, { type: "image/jpeg" });
      setResult({ url: URL.createObjectURL(blob), file });
      setUpload("idle");
    } catch {
      setNotice("No pudimos abrir esa foto. Intenta con otra o tómala de nuevo.");
    } finally {
      URL.revokeObjectURL(source);
      setBusy(false);
    }
  };

  const canShare = result && navigator.canShare?.({ files: [result.file] });

  const share = () => {
    if (!result) return;
    navigator.share({ files: [result.file], title: `XV años de ${invitation.firstName}` }).catch(() => {});
  };

  const sendToAlbum = async () => {
    if (!result) return;
    setUpload("sending");
    try {
      await withTimeout(uploadToAlbum(result.file), 45_000);
      setUpload("done");
    } catch {
      setUpload("error");
    }
  };

  return (
    <>
      {/* Cámara (abre la cámara frontal en el celular) y galería (elige una foto ya tomada). */}
      <div className="mt-7 flex flex-col items-center gap-5">
        <div className={buttonClass("camera")}>
          {ripple("camera")}
          <span aria-hidden="true" className="text-2xl">📷</span>
          {busy ? "Preparando tu foto…" : "Tómate una foto"}
          {/* Selector invisible encima de todo el botón: el dedo lo toca directamente. */}
          <input
            type="file"
            accept="image/*"
            capture="user"
            className="photo-input"
            aria-label="Tómate una foto"
            onClick={press("camera")}
            onChange={onPick}
            disabled={busy}
          />
        </div>
        <div className={buttonClass("gallery")}>
          {ripple("gallery")}
          <span aria-hidden="true" className="text-2xl">🖼️</span>
          Sube tu foto
          {/* Selector invisible encima de todo el botón: el dedo lo toca directamente. */}
          <input
            type="file"
            accept="image/*"
            className="photo-input"
            aria-label="Sube tu foto"
            onClick={press("gallery")}
            onChange={onPick}
            disabled={busy}
          />
        </div>
      </div>
      {notice && <p className="type-body mt-3 text-center text-[1.05rem] italic">{notice}</p>}

      {result &&
        createPortal(
          <div className="photo-modal" role="dialog" aria-label="Tu foto con el marco de los XV">
            <button
              type="button"
              className="glass-button right-[18px] z-[71]"
              onClick={() => setResult(null)}
              aria-label="Cerrar"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <img src={result.url} alt="Tu foto con el marco de los XV años" className="photo-result" />
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {albumEnabled && (
                <button
                  type="button"
                  className="pill-button"
                  onClick={sendToAlbum}
                  disabled={upload === "sending" || upload === "done"}
                >
                  {upload === "sending"
                    ? "Subiendo…"
                    : upload === "done"
                      ? "¡En el álbum! ✓"
                      : upload === "error"
                        ? "Reintentar"
                        : "Subir al álbum"}
                </button>
              )}
              {upload === "error" && (
                <p className="w-full text-center text-sm text-white">
                  No se pudo subir. Revisa tu conexión a internet y vuelve a intentarlo.
                </p>
              )}
              {canShare && (
                <button type="button" className="pill-button" onClick={share}>
                  Compartir
                </button>
              )}
              <a href={result.url} download={result.file.name} className="pill-button">
                Guardar
              </a>
              <button type="button" className="pill-button" onClick={() => setResult(null)}>
                Otra foto
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
