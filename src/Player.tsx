import { lazy, Suspense } from "react";
const Vinyl = lazy(() => import("./scenes/Vinyl"));
import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { config } from "./data/story";
const format = (s: number) =>
  Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
export default function Player({ gl, still }: { gl: boolean; still: boolean }) {
  const volume = useRef(1),
    gain = useRef<GainNode | null>(null),
    render = useRef<() => void>(() => {});
  const audio = useRef<HTMLAudioElement>(null),
    waves = useRef<HTMLDivElement>(null),
    ctx = useRef<AudioContext | null>(null),
    frame = useRef(0);
  const [playing, set] = useState(false),
    [length, duration] = useState(0),
    [time, seek] = useState(0),
    [error, fail] = useState(false);
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      void ctx.current?.close();
    },
    [],
  );
  async function toggle() {
    const a = audio.current!;
    if (!a.paused) return a.pause();
    if (!ctx.current && window.AudioContext) {
      const c = (ctx.current = new AudioContext()),
        an = c.createAnalyser();
      an.fftSize = 128;
      gain.current = c.createGain();
      gain.current.gain.value = volume.current;
      c.createMediaElementSource(a)
        .connect(an)
        .connect(gain.current)
        .connect(c.destination);
      const data = new Uint8Array(an.frequencyBinCount);
      function draw() {
        an.getByteFrequencyData(data);
        Array.from(waves.current?.children || []).forEach((b, i) => {
          (b as HTMLElement).style.height = 3 + data[i] * 0.15 + "px";
        });
        frame.current = requestAnimationFrame(draw);
      }
      if (!still) render.current = draw;
    }
    await ctx.current?.resume();
    try {
      await a.play();
    } catch {
      fail(true);
    }
  }
  return (
    <div className={"player " + (playing ? "playing" : "")}>
      <audio
        ref={audio}
        preload="metadata"
        src={config.music}
        onError={() => fail(true)}
        onLoadedMetadata={(e) => duration(e.currentTarget.duration)}
        onTimeUpdate={(e) => seek(e.currentTarget.currentTime)}
        onPlay={() => {
          set(true);
          render.current();
        }}
        onPause={() => {
          set(false);
          cancelAnimationFrame(frame.current);
        }}
      />
      {gl ? (
        <Suspense fallback={<div className="record" />}>
          <Vinyl play={playing && !still} />
        </Suspense>
      ) : (
        <div className="disc">
          <div>✦</div>
        </div>
      )}
      {error ? (
        <small>A música será adicionada em breve.</small>
      ) : (
        <>
          <div ref={waves} className="waves">
            {Array.from({ length: 42 }, (_, i) => (
              <b key={i} />
            ))}
          </div>
          <div className="controls">
            <button
              className="round"
              disabled={!length}
              aria-label={playing ? "Pausar" : "Reproduzir"}
              onClick={toggle}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            {format(time)}
            <input
              aria-label="Progresso"
              type="range"
              value={time}
              max={length}
              step=".1"
              onChange={(e) =>
                (audio.current!.currentTime = Number(e.target.value))
              }
            />
            {format(length)}
            <Volume2 />
            <input
              aria-label="Volume"
              type="range"
              defaultValue="1"
              max="1"
              step=".01"
              onChange={(e) => {
                volume.current = Number(e.target.value);
                if (gain.current) gain.current.gain.value = volume.current;
                else if (!window.AudioContext)
                  audio.current!.volume = volume.current;
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
