import { useState } from "react";
import FeatherRain from "./components/FeatherRain";
import { MusicIcon } from "./components/Icons";
import Menu from "./components/Menu";
import useMusic from "./hooks/useMusic";
import useReveal from "./hooks/useReveal";
import AlbumSection from "./sections/AlbumSection";
import Countdown from "./sections/Countdown";
import Cover from "./sections/Cover";
import DateTime from "./sections/DateTime";
import DressCode from "./sections/DressCode";
import Hero, { type HeroStage } from "./sections/Hero";
import Location from "./sections/Location";
import GirlMessage from "./sections/GirlMessage";
import Message from "./sections/Message";
import Photos from "./sections/Photos";
import Rsvp from "./sections/Rsvp";

export default function App() {
  const [stage, setStage] = useState<HeroStage>("closed");
  const music = useMusic();
  useReveal(stage);

  const open = () => {
    setStage("open");
    music.play();
  };

  const opened = stage === "open";

  return (
    <main className={`overflow-hidden ${opened ? "" : "h-[100svh]"}`}>
      <FeatherRain />

      {opened && (
        <>
          <Menu />
          <button
            type="button"
            onClick={music.toggle}
            className={`glass-button left-[18px] ${music.playing ? "is-playing" : ""}`}
            aria-label={music.playing ? "Pausar música" : "Reproducir música"}
          >
            <span className="music-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <MusicIcon className="h-5 w-5" muted={!music.playing} />
          </button>
        </>
      )}

      {/* Flujo: invitación con sobre cerrado → sobre abierto → quinceañera → sus palabras → cuenta → fecha → mensaje → ubicación → vestimenta → confirmar → fotos → álbum */}
      <Hero stage={stage} onOpen={open} />
      {opened && (
        <>
          <Cover />
          <GirlMessage />
          <Countdown />
          <DateTime />
          <Message />
          <Location />
          <DressCode />
          <Rsvp />
          <Photos />
          <AlbumSection />
        </>
      )}
    </main>
  );
}
