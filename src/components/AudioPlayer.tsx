import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

interface AudioPlayerProps {
  src: string;
  label: string;
}

export const AudioPlayer = ({ src, label }: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [scrubbing, setScrubbing] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => {
      setCurrent(a.currentTime);
      setProgress(a.duration ? (a.currentTime / a.duration) * 100 : 0);
    };
    const onLoad = () => setDuration(a.duration || 0);
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onLoad);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onLoad);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play();
      setPlaying(true);
    }
  };

  const seekTo = (clientX: number, el: HTMLElement) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    a.currentTime = pct * duration;
    setCurrent(a.currentTime);
    setProgress(pct * 100);
  };

  const startScrub = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    setScrubbing(true);
    seekTo(e.clientX, el);
  };

  const moveScrub = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbing) return;
    seekTo(e.clientX, e.currentTarget);
  };

  const endScrub = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbing) return;
    setScrubbing(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const skip = (delta: number) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    a.currentTime = Math.min(duration, Math.max(0, a.currentTime + delta));
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); skip(5); }
    if (e.key === "ArrowLeft") { e.preventDefault(); skip(-5); }
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  return (
    <div className="border border-border p-4 bg-secondary/30">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
        /// {label}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => skip(-10)}
          className="flex-shrink-0 w-9 h-9 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
          aria-label="Back 10 seconds"
        >
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={toggle}
          className="flex-shrink-0 w-12 h-12 bg-foreground text-background flex items-center justify-center hover:bg-bone transition-colors"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>
        <button
          onClick={() => skip(10)}
          className="flex-shrink-0 w-9 h-9 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
          aria-label="Forward 10 seconds"
        >
          <SkipForward className="w-4 h-4" />
        </button>
        <div className="flex-1 min-w-0">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(current)}
            onPointerDown={startScrub}
            onPointerMove={moveScrub}
            onPointerUp={endScrub}
            onPointerCancel={endScrub}
            onKeyDown={onKey}
            className="relative py-3 -my-1 cursor-pointer touch-none group outline-none"
          >
            <div className="relative h-1.5 bg-border">
              <div
                className={`absolute top-0 left-0 h-full bg-foreground ${scrubbing ? "" : "transition-[width] duration-100"}`}
                style={{ width: `${progress}%` }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-foreground opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity"
                style={{ left: `${progress}%`, opacity: scrubbing ? 1 : undefined }}
              />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
            <span>{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
      </div>
      <audio ref={audioRef} src={src} preload="metadata" />
    </div>
  );
};
