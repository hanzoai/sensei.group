import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Pause, Play } from "lucide-react";
import { KINETIC_ACTS, KINETIC_BLOCK_COUNTS, KINETIC_FRAMES } from "../data/agencyContent";

gsap.registerPlugin(ScrollTrigger);

/**
 * Restores the OG 125-frame scroll-driven monochrome animation from
 * `sensei-group/site/src/layout/home/index.tsx` & `ImagePreloader.tsx`,
 * upgraded to smooth GSAP ScrollTrigger scrub (zero wheel-hijacking,
 * zero mobile scroll trapping, full keyboard & reduced-motion support).
 */
const KineticStorySequence: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [loadedCount, setLoadedCount] = useState<number>(1);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const preloadedRef = useRef<HTMLImageElement[]>([]);

  const totalFrames = KINETIC_FRAMES.length;

  // Background image preloader (never blocks initial paint of frame 1)
  useEffect(() => {
    let cancelled = false;
    let count = 0;
    const imgs: HTMLImageElement[] = [];

    KINETIC_FRAMES.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      const onDone = () => {
        if (cancelled) return;
        count += 1;
        if (count === totalFrames || count % 15 === 0) {
          setLoadedCount(count);
        }
      };
      img.onload = onDone;
      img.onerror = onDone;
      imgs.push(img);
    });

    preloadedRef.current = imgs;
    return () => {
      cancelled = true;
    };
  }, [totalFrames]);

  // GSAP ScrollTrigger scrub on desktop — never traps wheel/touch events
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top+=68",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => {
          const next = Math.min(
            totalFrames - 1,
            Math.max(0, Math.round(self.progress * (totalFrames - 1)))
          );
          setFrameIndex(next);
        },
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, [totalFrames]);

  // Optional smooth playback loop for mobile / interactive inspection
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % totalFrames);
    }, 65);
    return () => window.clearInterval(timer);
  }, [autoPlay, totalFrames]);

  const activeActIndex = useMemo(() => {
    const [b0, b1] = KINETIC_BLOCK_COUNTS;
    if (frameIndex < b0) return 0;
    if (frameIndex < b0 + b1) return 1;
    return 2;
  }, [frameIndex]);

  const actPercents = useMemo(() => {
    const [b0, b1, b2] = KINETIC_BLOCK_COUNTS;
    if (frameIndex < b0) {
      return [Math.round(((frameIndex + 1) / b0) * 100), 0, 0];
    }
    if (frameIndex < b0 + b1) {
      return [100, Math.round(((frameIndex - b0 + 1) / b1) * 100), 0];
    }
    return [100, 100, Math.round(((frameIndex - b0 - b1 + 1) / b2) * 100)];
  }, [frameIndex]);

  const activeAct = KINETIC_ACTS[activeActIndex] ?? KINETIC_ACTS[0];

  const jumpToAct = useCallback((actIdx: number) => {
    const target = KINETIC_ACTS[actIdx];
    if (!target) return;
    setAutoPlay(false);
    setFrameIndex(target.frameStart + Math.floor(target.frameCount * 0.45));
  }, []);

  const isExternalCta = activeAct.ctaHref.startsWith("http");

  return (
    <section
      id="kinetic-story"
      className="sg-kinetic-section"
      aria-label="Scroll-driven Sensei growth studio story"
    >
      <div ref={trackRef} className="sg-kinetic-track">
        <div className="sg-kinetic-sticky">
          <div className="hz-container hz-mx-auto">
            <div className="sg-kinetic-grid">
              {/* Left: OG 125-frame monochrome geometric canvas */}
              <div className="sg-kinetic-stage">
                <img
                  src={KINETIC_FRAMES[frameIndex]}
                  alt={`Sensei kinetic sequence act ${activeAct.code}, frame ${frameIndex + 1} of ${totalFrames}`}
                  className="sg-kinetic-img"
                  width={720}
                  height={720}
                />
                <div className="sg-kinetic-hud hz-mono">
                  <span>
                    ACT {activeAct.code} · {activeAct.tag.toUpperCase()}
                  </span>
                  <span>
                    {String(frameIndex + 1).padStart(3, "0")} / {totalFrames}
                  </span>
                </div>
              </div>

              {/* Right: Editorial narrative synchronized to scroll progress */}
              <div>
                <div className="hz-row hz-ai-center hz-gap-3 hz-mb-4">
                  <span className="hz-pill hz-mono">
                    {activeAct.code} · {activeAct.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAutoPlay((p) => !p)}
                    className="hz-btn hz-btn-ghost hz-mono"
                    aria-pressed={autoPlay}
                  >
                    {autoPlay ? <Pause className="hz-sq-2" /> : <Play className="hz-sq-2" />}
                    {autoPlay ? "Pause Reel" : "Play Reel"}
                  </button>
                </div>

                <div className="hz-eyebrow hz-mb-3">{activeAct.eyebrow}</div>
                <h2 className="hz-t-4xl hz-w-bold hz-mb-5 hz-tracking-tight">
                  {activeAct.headline}
                </h2>
                <p className="hz-t-lg hz-fg-soft hz-leading-relaxed hz-mb-4">
                  {activeAct.body1}
                </p>
                <p className="hz-t-base hz-fg-muted hz-leading-relaxed hz-mb-6">
                  {activeAct.body2}
                </p>

                <div className="hz-row hz-ai-center hz-gap-4">
                  <a
                    href={activeAct.ctaHref}
                    target={isExternalCta ? "_blank" : undefined}
                    rel={isExternalCta ? "noreferrer" : undefined}
                    className="hz-btn hz-btn-primary"
                  >
                    {activeAct.ctaLabel}
                    <ArrowRight className="hz-sq-2" />
                  </a>
                  <span className="hz-t-xs hz-fg-faint hz-mono">
                    {loadedCount >= totalFrames
                      ? "125 frames ready · scroll or select an act"
                      : `Preloading frames (${loadedCount}/${totalFrames})`}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom 3-act interactive progress rail (restoring OG 3-bar progress UI) */}
            <div className="sg-act-bar-grid" role="tablist" aria-label="Story sequence acts">
              {KINETIC_ACTS.map((act, idx) => {
                const isActive = idx === activeActIndex;
                return (
                  <button
                    key={act.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToAct(idx)}
                    className={isActive ? "sg-act-tab sg-act-tab-active" : "sg-act-tab"}
                  >
                    <div className="sg-progress-track">
                      <div
                        className="sg-progress-fill"
                        style={{ width: `${actPercents[idx]}%` }}
                      />
                    </div>
                    <div className="hz-row hz-ai-center hz-gap-2 hz-mb-1">
                      <span className="hz-t-xs hz-mono hz-fg-muted">{act.code}</span>
                      <span className="hz-t-base hz-w-semibold hz-fg">{act.progressTitle}</span>
                    </div>
                    <span className="hz-t-xs hz-fg-muted">{act.progressSubtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KineticStorySequence;
