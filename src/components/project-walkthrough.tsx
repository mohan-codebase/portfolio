"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import type { Walkthrough } from "@/content/site";
import { cn } from "@/lib/ui";

import { Pause, Play } from "./icons";

const subscribe = () => () => {};

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function ProjectWalkthrough({ slug, title, tour }: { slug: string; title: string; tour: Walkthrough }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const descriptionId = useId();
  // Keep native video controls usable before hydration and when JavaScript is disabled.
  const enhanced = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState(false);
  // On touch screens there is no hover, so a tap reveals the button for a moment.
  const [revealed, setRevealed] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastPointer = useRef("mouse");
  const base = `/walkthroughs/${slug}`;
  const active = Math.max(
    0,
    tour.chapters.findLastIndex(({ start }) => elapsed >= start),
  );
  const playLabel = playing ? "Pause" : "Play";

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
    // The walkthroughs are silent: keep the video muted no matter what.
    const keepMuted = () => {
      video.muted = true;
      video.volume = 0;
    };
    keepMuted();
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
    video.addEventListener("volumechange", keepMuted);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      reduced.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.removeEventListener("volumechange", keepMuted);
      video.pause();
    };
  }, []);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  function reveal() {
    setRevealed(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setRevealed(false), 2500);
  }

  function hide() {
    clearTimeout(hideTimer.current);
    setRevealed(false);
  }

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

  return (
    <figure className="relative z-20 mx-auto max-w-4xl text-center">
      <div className="overflow-hidden rounded-2xl bg-[#141414] text-white">
        <div className="group/player relative">
          <video
            ref={videoRef}
            aria-label={`${title} walkthrough`}
            aria-describedby={descriptionId}
            className="block h-auto w-full object-contain"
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
            onError={() => setError(true)}
          >
            <a href={`${base}.mp4`}>Watch the {title} walkthrough</a>
          </video>
          {enhanced && !error && (
            <>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                className="absolute inset-0 cursor-pointer"
                onPointerDown={(event) => (lastPointer.current = event.pointerType)}
                onClick={() => {
                  if (lastPointer.current !== "touch") togglePlayback();
                  else if (revealed) hide();
                  else reveal();
                }}
              />
              <button
                type="button"
                className={cn(
                  "absolute top-1/2 left-1/2 inline-flex size-14 -translate-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-lg transition-opacity duration-200 hover:bg-white/85 focus-visible:pointer-events-auto focus-visible:opacity-100 focus-visible:outline-white sm:size-16",
                  "group-hover/player:pointer-events-auto group-hover/player:opacity-100",
                  revealed ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                aria-label={`${playLabel} ${title} walkthrough`}
                title={playLabel}
                onPointerDown={(event) => (lastPointer.current = event.pointerType)}
                onClick={() => {
                  togglePlayback();
                  if (lastPointer.current === "touch") reveal();
                }}
              >
                {playing ? <Pause className="size-6" /> : <Play className="size-6" />}
              </button>
            </>
          )}
        </div>
        {error && (
          <p role="status" className="p-4 text-sm">
            Playback unavailable.{" "}
            <a className="underline" href={`${base}.mp4`}>
              Open the video
            </a>
          </p>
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
