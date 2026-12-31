"use client";

import { useEffect, useRef, useState } from "react";
import { ModeIcon } from "./mode-icon";
import { modes, type Mode } from "./modes";
import styles from "./landing.module.css";

const LOOP_SECONDS = 16;
const BARS = 36;
const LOW_HZ = 45;
const HIGH_HZ = 14000;

type Playing = {
  context: AudioContext;
  normal: GainNode;
  ride: GainNode;
  song: AnalyserNode;
  noise: AnalyserNode;
  sources: AudioBufferSourceNode[];
};

async function load(context: AudioContext, name: string) {
  const res = await fetch(`/ridesound/sound/${name}.m4a`);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  return context.decodeAudioData(await res.arrayBuffer());
}

/** Level of each bar in dB, from an analyser, on a scale that spaces notes evenly. */
function levels(analyser: AnalyserNode, data: Float32Array<ArrayBuffer>) {
  analyser.getFloatFrequencyData(data);
  const perBin = analyser.context.sampleRate / analyser.fftSize;
  return Array.from({ length: BARS }, (_, i) => {
    const from = LOW_HZ * (HIGH_HZ / LOW_HZ) ** (i / BARS);
    const to = LOW_HZ * (HIGH_HZ / LOW_HZ) ** ((i + 1) / BARS);
    let power = 0;
    for (let b = Math.floor(from / perBin); b <= Math.ceil(to / perBin); b++) power += 10 ** ((data[b] ?? -120) / 10);
    return 10 * Math.log10(power + 1e-12);
  });
}

export function SoundDemo() {
  const [mode, setMode] = useState<Mode>(modes[0]);
  const [on, setOn] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "playing" | "failed">("idle");
  const playing = useRef<Playing | null>(null);
  const run = useRef(0);
  const canvas = useRef<HTMLCanvasElement>(null);

  function stop() {
    run.current++;
    const p = playing.current;
    playing.current = null;
    p?.sources.forEach((s) => s.stop());
    void p?.context.close();
    setState("idle");
  }

  async function play(next: Mode, ride: boolean) {
    stop();
    const id = ++run.current;
    setState("loading");
    // Made inside the click, or phones refuse to play.
    const context = new AudioContext();
    try {
      const [music, after, road] = await Promise.all(
        ["music", `after-${next.id}`, `noise-${next.id}`].map((n) => load(context, n)),
      );
      if (id !== run.current) return void context.close();
      const normal = new GainNode(context, { gain: ride ? 0 : 1 });
      const rideGain = new GainNode(context, { gain: ride ? 1 : 0 });
      const options = { fftSize: 8192, smoothingTimeConstant: 0.86 };
      const song = new AnalyserNode(context, options);
      const noise = new AnalyserNode(context, options);
      const out = new GainNode(context, { gain: 0.8 });
      song.connect(out);
      noise.connect(out);
      out.connect(context.destination);
      normal.connect(song);
      rideGain.connect(song);
      const at = context.currentTime + 0.05;
      const sources = (
        [
          [music, normal],
          [after, rideGain],
          [road, noise],
        ] as const
      ).map(([buffer, to]) => {
        const s = new AudioBufferSourceNode(context, { buffer, loop: true, loopStart: 0, loopEnd: LOOP_SECONDS });
        s.connect(to);
        s.start(at);
        return s;
      });
      playing.current = { context, normal, ride: rideGain, song, noise, sources };
      setState("playing");
    } catch {
      void context.close();
      if (id === run.current) setState("failed");
    }
  }

  function choose(ride: boolean) {
    setOn(ride);
    const p = playing.current;
    if (!p) return void play(mode, ride);
    const t = p.context.currentTime;
    p.normal.gain.setTargetAtTime(ride ? 0 : 1, t, 0.03);
    p.ride.gain.setTargetAtTime(ride ? 1 : 0, t, 0.03);
  }

  function pick(next: Mode) {
    setMode(next);
    if (state === "playing" || state === "loading") void play(next, on);
  }

  useEffect(
    () => () => {
      run.current++;
      void playing.current?.context.close();
    },
    [],
  );

  // The picture: road noise in grey, the song in front of it. Drawn from the sound itself while it plays.
  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext("2d");
    if (!el || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = playing.current;
    const data = new Float32Array(4096);
    let frame = 0;
    let last = 0;

    const draw = (song: number[], noise: number[]) => {
      const w = el.width;
      const h = el.height;
      const slot = w / BARS;
      const height = (db: number) => Math.max(0.02, Math.min(1, (db + 64) / 40)) * h;
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < BARS; i++) {
        g.fillStyle = on ? "#d7ff3e" : "#f2f3ee";
        const s = height(song[i]);
        g.fillRect(i * slot + slot * 0.14, h - s, slot * 0.72, s);
        g.fillStyle = "rgba(92, 98, 110, 0.94)";
        const n = height(noise[i]);
        g.fillRect(i * slot, h - n, slot + 1, n);
      }
    };

    if (state !== "playing" || !p) {
      // Before it plays: the mode's real curve above a typical noise shape.
      const gain = (i: number) => {
        const x = (i / (BARS - 1)) * 8;
        const k = Math.min(7, Math.floor(x));
        return on ? mode.eq[k] + (mode.eq[k + 1] - mode.eq[k]) * (x - k) + 6 : 0;
      };
      const bars = Array.from({ length: BARS }, (_, i) => i);
      draw(
        bars.map((i) => -40 + 3 * Math.sin(i * 1.7) + 2 * Math.sin(i * 0.6) - i * 0.32 + gain(i)),
        bars.map((i) => -30 - i * 0.75 + 1.5 * Math.sin(i * 0.9)),
      );
      return;
    }
    const tick = (now: number) => {
      if (now - last > (still ? 500 : 0)) {
        last = now;
        draw(levels(p.song, data), levels(p.noise, data));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state, on, mode]);

  return (
    <section className={styles.demo} aria-label="Hear the difference">
      <div className={styles.demoModes} role="radiogroup" aria-label="Where are you?">
        {modes.map((m) => (
          <button key={m.id} type="button" role="radio" aria-checked={m.id === mode.id} onClick={() => pick(m)}>
            <ModeIcon id={m.id} />
            {m.name}
          </button>
        ))}
      </div>
      <canvas ref={canvas} className={styles.scope} width={1080} height={420} aria-hidden="true" />
      <p className={styles.legend}>
        <span data-on={on || undefined}>Your song</span>
        <span>{mode.id === "quietNight" ? "A quiet room" : mode.noise}</span>
      </p>
      <div className={styles.demoSwitch} role="group" aria-label="Sound">
        <button type="button" aria-pressed={state === "playing" && !on} onClick={() => choose(false)}>
          Normal
        </button>
        <button type="button" aria-pressed={state === "playing" && on} data-ride onClick={() => choose(true)}>
          Ride Sound
        </button>
      </div>
      <p className={styles.demoNote} role="status">
        {state === "idle" && "Headphones on, then press Normal. Switch to Ride Sound in the quiet part."}
        {state === "loading" && "Loading the sound…"}
        {state === "failed" && "The sound did not load. Check your connection and try again."}
        {state === "playing" && (
          <>
            {on ? "The quiet part is above the noise now." : "Notice how the quiet part disappears."}{" "}
            <button type="button" className={styles.stop} onClick={stop}>
              Stop
            </button>
          </>
        )}
      </p>
    </section>
  );
}
