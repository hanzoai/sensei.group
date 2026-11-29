import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CASE_STUDIES } from "../data/caseStudies";
import { STUDIO_PHOTOS } from "../data/agencyContent";

gsap.registerPlugin(ScrollTrigger);

/**
 * Restores the OG horizontal scroll-driven case study gallery for all 11
 * iconic Sensei launches (Triller, Damon, Skully, Bellabeat, Casper, Cover,
 * Arca, Kanoa, Myle, Unikoin, Wolf) with GSAP ScrollTrigger reveal, tactile
 * drag/arrow/keyboard scrolling, and direct links to `/case-study/:slug`.
 */
const CaseStudyGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(12);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".sg-case-card",
        { y: 24, opacity: 0.72 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const updateProgress = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    const pct = Math.min(100, Math.max(10, Math.round((rail.scrollLeft / maxScroll) * 100)));
    setScrollProgress(pct);
  }, []);

  const scrollRail = useCallback((direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * 390, behavior: "smooth" });
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollRail(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollRail(-1);
    }
  };

  return (
    <section id="work" ref={sectionRef} className="hz-section hz-bg-surface hz-border-b">
      <div className="hz-container hz-mx-auto">
        <div className="hz-col-row hz-jc-between hz-ai-end hz-gap-4 hz-mb-6">
          <div className="hz-mw-xl">
            <div className="hz-eyebrow hz-mb-2">Selected Case Studies · 11 Flagship Launches</div>
            <h2 className="hz-t-4xl hz-w-bold hz-mb-2 hz-tracking-tight">
              Category Leaders Scaled by Sensei.
            </h2>
            <p className="hz-fg-muted hz-t-base">
              Glide horizontally through verified outcomes across hardware, entertainment, Web3, wellness, and
              institutional fintech — or open any launch for the full strategy and results breakdown.
            </p>
          </div>

          <div className="hz-row hz-ai-center hz-gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              className="hz-btn hz-btn-icon"
              aria-label="Scroll case studies left"
            >
              <ChevronLeft className="hz-sq-3" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              className="hz-btn hz-btn-icon"
              aria-label="Scroll case studies right"
            >
              <ChevronRight className="hz-sq-3" />
            </button>
            <Link to="/case-study" className="hz-btn">
              All 11 Studies
              <ArrowRight className="hz-sq-2" />
            </Link>
          </div>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div
          ref={railRef}
          onScroll={updateProgress}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-label="Horizontal case studies gallery — use left and right arrow keys to scroll"
          className="sg-case-rail"
        >
          {CASE_STUDIES.map((cs) => (
            <Link key={cs.slug} to={`/case-study/${cs.slug}`} className="sg-case-card">
              <div className="sg-case-card-visual">
                <img
                  src={cs.overviewImage}
                  alt=""
                  aria-hidden="true"
                  className="sg-case-card-bg"
                />
                {cs.logoPath ? (
                  <img
                    src={cs.logoPath}
                    alt={`${cs.title} mark`}
                    className="sg-case-card-logo"
                  />
                ) : (
                  <span className="hz-t-2xl hz-w-bold hz-mono">{cs.title}</span>
                )}
              </div>

              <div className="sg-case-card-body">
                <div>
                  <div className="hz-row hz-jc-between hz-ai-center hz-mb-3">
                    <span className="hz-pill hz-mono">{cs.category}</span>
                  </div>
                  <div className="sg-case-metric hz-mb-1">{cs.headlineMetric}</div>
                  <div className="hz-t-xs hz-fg-muted hz-mono hz-mb-3">{cs.headlineMetricLabel}</div>
                  <h3 className="hz-t-xl hz-w-bold hz-mb-2">{cs.title}</h3>
                  <p className="hz-t-sm hz-fg-muted hz-leading-relaxed hz-clamp-3">{cs.summary}</p>
                </div>

                <div className="hz-row hz-jc-between hz-ai-center hz-pt-4 hz-border-t">
                  <span className="hz-t-xs hz-mono hz-fg-soft">
                    {cs.secondaryMetric ?? cs.tagline}
                  </span>
                  <span className="hz-row hz-ai-center hz-gap-1 hz-t-xs hz-w-semibold">
                    Read
                    <ArrowRight className="hz-sq-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Rail Scroll Progress Indicator */}
        <div className="sg-progress-track hz-mt-3 hz-mb-7" aria-hidden="true">
          <div className="sg-progress-fill" style={{ width: `${scrollProgress}%` }} />
        </div>

        {/* Studio Culture Strip (OG monochrome editorial photography) */}
        <div className="hz-pt-6 hz-border-t">
          <div className="hz-col-row hz-jc-between hz-ai-end hz-gap-3 hz-mb-5">
            <div>
              <div className="hz-eyebrow hz-mb-1">We Believe in Innovation</div>
              <h3 className="hz-t-2xl hz-w-bold">Principals in the Room — Not Junior Handoffs.</h3>
            </div>
            <span className="hz-t-xs hz-mono hz-fg-muted">SAN FRANCISCO · LOS ANGELES · GLOBAL</span>
          </div>

          <div className="hz-grid hz-grid-3 hz-gap-4">
            {STUDIO_PHOTOS.map((photo) => (
              <figure key={photo.src} className="sg-studio-photo-card hz-m-0">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="sg-studio-photo"
                  loading="lazy"
                />
                <figcaption className="hz-p-4 hz-t-xs hz-mono hz-fg-muted">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyGallery;
