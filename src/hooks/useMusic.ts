import { useEffect, useRef, useState } from "react";
import { invitation } from "../invitation";
import { asset } from "../asset";

const volume = 0.6;
const fadeMs = 1200;

// Música de fondo: reproduce el MP3 de la invitación en bucle, con entrada y salida suaves.
export default function useMusic() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio(asset(invitation.music));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;
    return () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      audio.pause();
    };
  }, []);

  // Lleva el volumen hasta `target` poco a poco; al terminar ejecuta `done`.
  const fadeTo = (target: number, done?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    const step = (target - audio.volume) / (fadeMs / 50);
    fadeRef.current = window.setInterval(() => {
      const next = audio.volume + step;
      if ((step >= 0 && next >= target) || (step < 0 && next <= target)) {
        audio.volume = target;
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        done?.();
      } else {
        audio.volume = next;
      }
    }, 50);
  };

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    // Los navegadores solo permiten sonar tras un toque; si lo bloquean, el botón queda en pausa.
    audio
      .play()
      .then(() => {
        setPlaying(true);
        fadeTo(volume);
      })
      .catch(() => setPlaying(false));
  };

  const pause = () => {
    setPlaying(false);
    fadeTo(0, () => audioRef.current?.pause());
  };

  return { playing, play, pause, toggle: playing ? pause : play };
}
