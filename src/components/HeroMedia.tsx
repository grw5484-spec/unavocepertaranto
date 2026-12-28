import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import heroVideo from "@/assets/videos/taranto-movimento.mp4.asset.json";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/content";

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) videoRef.current?.pause();
    };
    applyPreference();
    preference.addEventListener("change", applyPreference);
    return () => preference.removeEventListener("change", applyPreference);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => setPaused(true));
    } else {
      video.pause();
    }
  };

  const showStill = reducedMotion || videoFailed;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-muted shadow-xl shadow-foreground/10">
      <img
        src={images.sunset.src}
        alt={images.sunset.alt}
        width={images.sunset.width}
        height={images.sunset.height}
        fetchPriority="high"
        className="aspect-[438/331] size-full object-cover"
      />
      {!showStill ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={images.sunset.src}
          aria-label="Taranto al tramonto con linee grafiche animate"
          className="absolute inset-0 size-full object-cover"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onError={() => setVideoFailed(true)}
        >
          <source src={heroVideo.url} type="video/mp4" />
        </video>
      ) : null}
      {!showStill ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={togglePlayback}
          className="absolute bottom-3 right-3 rounded-full px-4 font-semibold shadow-lg"
          aria-label={paused ? "Riprendi il filmato" : "Metti in pausa il filmato"}
        >
          {paused ? (
            <Play className="fill-current" aria-hidden="true" />
          ) : (
            <Pause className="fill-current" aria-hidden="true" />
          )}
          {paused ? "Riprendi" : "Pausa"}
        </Button>
      ) : null}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10" />
    </div>
  );
}
