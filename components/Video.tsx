'use client';
import React, { useEffect, useRef, useState } from 'react';
import { PauseIcon, PlayIcon, Volume2Icon, VolumeXIcon } from 'lucide-react';

/** Vertical video: loops silently while on screen; tap for sound. */
export function Video({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(false);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false); // paused by the visitor: do not restart on scroll

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // Reduced motion: no autoplay, show the normal player controls instead.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    let io: IntersectionObserver | undefined;
    // Start the video only after the page has loaded, so it does not compete with the first paint.
    const start = () => { io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!stopped.current) v.play().catch(() => setStill(true)); }
      else { v.pause(); v.muted = true; setMuted(true); }
    }, { threshold: 0.5 });
    io.observe(v); };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); io?.disconnect(); };
  }, []);

  function toggleSound() {
    const v = ref.current;
    if (!v) return;
    // Only one video has sound at a time.
    if (v.muted) document.querySelectorAll('video').forEach((other) => { if (other !== v) other.muted = true; });
    v.muted = !v.muted;
    stopped.current = false;
    v.play().catch(() => {});
  }

  function togglePlay() {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-xl2 ${className}`}>
      <img src={src.replace('.mp4', '.webp')} alt="" width={540} height={960} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <video ref={ref} src={src} muted loop playsInline preload="none" controls={still}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)} aria-label={label} className="relative h-full w-full object-cover" />
      {!still && (
        <button type="button" onClick={toggleSound} aria-label={`${muted ? 'Turn sound on' : 'Turn sound off'}: ${label}`} className="absolute inset-0 flex items-end justify-end p-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/70 text-chalk">{muted ? <VolumeXIcon size={16} /> : <Volume2Icon size={16} />}</span>
        </button>
      )}
      {!still && (
        <button type="button" onClick={togglePlay} aria-label={`${playing ? 'Pause' : 'Play'}: ${label}`} className="absolute right-1 top-1 grid h-11 w-11 place-items-center">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/70 text-chalk">{playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}</span>
        </button>
      )}
    </div>
  );
}
