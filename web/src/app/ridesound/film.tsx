"use client";

import { useRef, useState } from "react";
import styles from "./landing.module.css";

export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <div className={styles.film}>
      <video
        ref={video}
        controls={started}
        playsInline
        preload="none"
        poster="/ridesound/launch.jpg"
        width={1920}
        height={1080}
        aria-label="Ride Sound launch film"
        onPlay={() => setStarted(true)}
      >
        <source src="/ridesound/launch.mp4" type="video/mp4" />
        <track kind="captions" src="/ridesound/launch.vtt" srcLang="en" label="English" />
      </video>
      {!started && (
        <button type="button" className={styles.playFilm} onClick={() => void video.current?.play()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
          </svg>
          Watch the film <span>44 seconds, with sound</span>
        </button>
      )}
    </div>
  );
}
