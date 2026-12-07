"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import type { Walkthrough } from "@/content/site";
import { cn } from "@/lib/ui";

import { Expand, Minimize, Pause, Play, Skip } from "./icons";

const subscribe = () => () => {};
const control =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-white";

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

type MobileVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function ProjectWalkthrough({ slug, title, tour }: { slug: string; title: string; tour: Walkthrough }) {
  const videoRef = useRef<MobileVideo>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const descriptionId = useId();
  // Keep native video controls usable before hydration and when JavaScript is disabled.
  const enhanced = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(tour.duration);
  const [speed, setSpeed] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState(false);
  const base = `/walkthroughs/${slug}`;
  const active = Math.max(
    0,
    tour.chapters.findLastIndex(({ start }) => elapsed >= start),
  );
  const playLabel = playing ? "Pause" : "Play";
  const screenLabel = fullscreen ? "Exit fullscreen" : "Enter fullscreen";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pausedByUser = false;

    const syncPlayback = () => {
      if (!visible || document.hidden || reduced.matches) {
        video.pause();
      } else if (!pausedByUser) {
        // Browsers can require a user gesture. The play button stays available.
        void video.play().catch(() => {});
      }
    };

    const onPause = () => {
      if (visible && !document.hidden && !reduced.matches) pausedByUser = true;
    };
    const onPlay = () => {
      pausedByUser = false;
    };
    const onFullscreen = () => setFullscreen(document.fullscreenElement === playerRef.current);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35;
        if (visible) video.preload = "metadata";
        syncPlayback();
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    reduced.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      reduced.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      document.removeEventListener("fullscreenchange", onFullscreen);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  function seek(seconds: number, play = false) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    setElapsed(seconds);
    if (play) void video.play().catch(() => {});
  }

  async function toggleFullscreen() {
    const video = videoRef.current;
    if (!video) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.fullscreenEnabled) await playerRef.current?.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      else window.open(video.src, "_blank", "noopener,noreferrer");
    } catch {
      // The standalone player is also available in browsers that restrict fullscreen.
      window.open(video.src, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <figure className="relative z-20 mx-auto max-w-4xl text-center">
      <div
        ref={playerRef}
        className={cn("overflow-hidden text-white", fullscreen ? "flex flex-col bg-black" : "rounded-2xl bg-[#141414]")}
      >
        <div className="relative min-h-0 flex-1">
          <video
            ref={videoRef}
            aria-label={`${title} walkthrough`}
            aria-describedby={descriptionId}
            className={cn("block w-full object-contain", fullscreen ? "absolute inset-0 h-full" : "h-auto")}
            width={tour.width}
            height={tour.height}
            src={`${base}.mp4`}
            poster={`${base}.jpg`}
            controls={!enhanced}
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={({ currentTarget }) => setElapsed(currentTarget.currentTime)}
            onDurationChange={({ currentTarget }) => {
              if (Number.isFinite(currentTarget.duration)) setDuration(currentTarget.duration);
            }}
            onRateChange={({ currentTarget }) => setSpeed(currentTarget.playbackRate)}
            onError={() => setError(true)}
          >
            <a href={`${base}.mp4`}>Watch the {title} walkthrough</a>
          </video>
          {enhanced && !error && (
            <button
              type="button"
              tabIndex={-1}
              aria-label={`${playLabel} ${title} walkthrough`}
              className="absolute inset-0 cursor-pointer"
              onClick={togglePlayback}
            />
          )}
        </div>
        {error ? (
          <p role="status" className="p-4 text-sm">
            Playback unavailable.{" "}
            <a className="underline" href={`${base}.mp4`}>
              Open the video
            </a>
          </p>
        ) : (
          enhanced && (
            <div role="group" aria-label={`${title} playback controls`} className="px-3 pb-2 sm:px-5 sm:pb-3">
              <div className="relative flex h-11 items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1.5 h-1 overflow-hidden rounded-full bg-white/30"
                >
                  <div className="h-full bg-white" style={{ width: `${(100 * elapsed) / duration}%` }} />
                  {tour.chapters.slice(1).map(({ start }) => (
                    <span
                      key={start}
                      className="absolute inset-y-0 w-[3px] bg-[#141414]"
                      style={{ left: `${(100 * start) / duration}%` }}
                    />
                  ))}
                </div>
                <input
                  className="walkthrough-seek"
                  type="range"
                  aria-label="Seek"
                  aria-valuetext={`${clock(elapsed)} of ${clock(duration)}, ${tour.chapters[active].label}`}
                  min={0}
                  max={duration}
                  step={0.1}
                  value={elapsed}
                  onChange={(event) => seek(event.currentTarget.valueAsNumber)}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    seek(Math.max(0, Math.min(duration, elapsed + (event.key === "ArrowLeft" ? -1 : 1))));
                  }}
                />
              </div>
              <div className="flex items-center gap-0 sm:gap-1">
                <button
                  type="button"
                  className={control}
                  aria-label="Previous chapter"
                  title="Previous chapter"
                  onClick={() => seek(tour.chapters[Math.max(0, active - 1)].start, true)}
                >
                  <Skip className="size-5 rotate-180" />
                </button>
                <button
                  type="button"
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-black hover:bg-white/85 focus-visible:outline-white"
                  aria-label={playLabel}
                  title={playLabel}
                  onClick={togglePlayback}
                >
                  {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
                </button>
                <button
                  type="button"
                  className={control}
                  aria-label="Next chapter"
                  title="Next chapter"
                  onClick={() => seek(tour.chapters[(active + 1) % tour.chapters.length].start, true)}
                >
                  <Skip className="size-5" />
                </button>
                <span className="ml-1 text-xs whitespace-nowrap tabular-nums sm:ml-3 sm:text-sm">
                  {clock(elapsed)} <span className="text-white/65 max-[355px]:hidden">/ {clock(duration)}</span>
                </span>
                <select
                  aria-label="Playback speed"
                  title="Playback speed"
                  className="ml-auto h-11 w-11 shrink-0 cursor-pointer appearance-none rounded-lg bg-transparent text-center text-sm font-medium tabular-nums hover:bg-white/10 focus-visible:outline-white sm:w-14"
                  value={speed}
                  onChange={(event) => {
                    if (videoRef.current) videoRef.current.playbackRate = Number(event.currentTarget.value);
                  }}
                >
                  {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                    <option key={rate} className="bg-[#141414] text-white" value={rate}>
                      {rate}×
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={control}
                  aria-label={screenLabel}
                  title={screenLabel}
                  onClick={toggleFullscreen}
                >
                  {fullscreen ? <Minimize className="size-5" /> : <Expand className="size-5" />}
                </button>
              </div>
            </div>
          )
        )}
      </div>
      <figcaption className="mt-4 sm:mt-5">
        {enhanced && !error && (
          <div
            role="group"
            aria-label={`${title} walkthrough chapters`}
            className="mx-auto flex max-w-2xl gap-1 sm:gap-3"
          >
            {tour.chapters.map(({ start, label }, index) => (
              <button
                key={start}
                type="button"
                aria-pressed={active === index}
                onClick={() => seek(start, true)}
                className={cn(
                  "flex min-h-12 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 border-b-2 px-0.5 pb-2 text-[0.8125rem] leading-tight font-medium hover:text-fg sm:min-h-14 sm:flex-row sm:gap-2 sm:text-base",
                  active === index ? "border-fg text-fg" : "border-line text-muted hover:border-line-strong",
                )}
              >
                <span aria-hidden="true" className="text-xs font-normal tabular-nums">
                  {clock(start)}
                </span>
                {label}
              </button>
            ))}
          </div>
        )}
        <p
          id={descriptionId}
          className="mx-auto mt-4 min-h-[3lh] max-w-xl text-sm leading-relaxed text-balance text-muted sm:min-h-[2lh]"
        >
          {tour.chapters[active].description}
        </p>
      </figcaption>
    </figure>
  );
}
