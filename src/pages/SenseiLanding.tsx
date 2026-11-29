import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cpu,
  Mail,
  Sparkles,
} from "lucide-react";
import SenseiHeader from "../components/SenseiHeader";
import SenseiFooter from "../components/SenseiFooter";
import ScrollMetricsBand from "../components/ScrollMetricsBand";
import KineticStorySequence from "../components/KineticStorySequence";
import ClientLogoWall from "../components/ClientLogoWall";
import GrowthSystemSection from "../components/GrowthSystemSection";
import CaseStudyGallery from "../components/CaseStudyGallery";
import SenseiNetworkSection from "../components/SenseiNetworkSection";
import { PRACTICE_AREAS } from "../data/agencyContent";

gsap.registerPlugin(ScrollTrigger);

const SenseiLanding: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const orbitRef = useRef<HTMLDivElement | null>(null);

  // Subtle scroll-linked parallax & scale on the hero OG black-circle + orbital motif
  useEffect(() => {
    const hero = heroRef.current;
    const orbit = orbitRef.current;
    if (!hero || !orbit || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(orbit, {
        y: 64,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div className="hz-page">
      <SenseiHeader />

      <main className="hz-grow">
        {/* 1. KINETIC HERO */}
        <section ref={heroRef} className="sg-hero">
          <div className="sg-hero-grid-bg" aria-hidden="true" />

          <div ref={orbitRef} className="sg-hero-orbit-wrap" aria-hidden="true">
            <img
              src="/assets/content/black-circle.png"
              alt=""
              className="sg-hero-circle"
              width={398}
              height={406}
            />
            <div className="sg-orbit-ring">
              <span className="sg-orbit-node" />
            </div>
            <div className="sg-orbit-ring sg-orbit-ring-inner">
              <span className="sg-orbit-node" />
            </div>
            <div className="sg-orbit-ring sg-orbit-ring-core" />
          </div>

          <div className="hz-container hz-mx-auto sg-hero-content">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="hz-col hz-ai-center"
            >
              <div className="hz-row hz-jc-center hz-gap-2 hz-mb-5 hz-wrap">
                <span className="hz-pill hz-mono">
                  <Sparkles className="hz-sq-2" />
                  AI-Native Agency &amp; Growth Studio
                </span>
                <span className="hz-pill hz-mono">
                  Powered by Hanzo Open Intelligence
                </span>
              </div>

              <h1 className="sg-hero-title hz-chrome hz-mb-5">
                Cut Through Complexity. Scale Category Leaders.
              </h1>

              <p className="sg-hero-subtitle hz-mb-6">
                Sensei.Group is the AI-native agency, growth studio, and enterprise transformation arm founded by the
                team behind <strong className="hz-fg">Hanzo AI</strong> — uniting a decade of breakout launches
                (Triller, Damon, Skully, Bellabeat, Casper, Cover) with Hanzo&apos;s open intelligence stack and
                L3–L9 certified human Senseis.
              </p>

              <div className="hz-col-row hz-gap-3 hz-jc-center hz-ai-center">
                <a href="#engage" className="hz-btn hz-btn-primary hz-btn-lg">
                  Start a Growth Engagement
                  <ArrowRight className="hz-sq-2" />
                </a>
                <a
                  href="https://hanzo.ai"
                  target="_blank"
                  rel="noreferrer"
                  className="hz-btn hz-btn-lg"
                >
                  Explore Hanzo Platform
                  <ArrowUpRight className="hz-sq-2" />
                </a>
              </div>

              <div className="hz-mt-4">
                <Link to="/case-study" className="hz-link hz-t-sm hz-mono">
                  Or inspect all 11 flagship case studies →
                </Link>
              </div>

              <div className="sg-hero-frame-strip">
                <div className="sg-hero-frame-pill">
                  <div>
                    <div className="hz-t-xs hz-mono hz-fg-muted">POSITIONING</div>
                    <div className="hz-t-sm hz-w-semibold">Sensei = Agency &amp; Studio</div>
                  </div>
                  <span className="hz-t-xs hz-mono hz-fg-faint">01</span>
                </div>
                <div className="sg-hero-frame-pill">
                  <div>
                    <div className="hz-t-xs hz-mono hz-fg-muted">FOUNDATION</div>
                    <div className="hz-t-sm hz-w-semibold">Hanzo = Open Platform</div>
                  </div>
                  <span className="hz-t-xs hz-mono hz-fg-faint">02</span>
                </div>
                <div className="sg-hero-frame-pill">
                  <div>
                    <div className="hz-t-xs hz-mono hz-fg-muted">SPECIALISTS</div>
                    <div className="hz-t-sm hz-w-semibold">L3–L9 Verified Senseis</div>
                  </div>
                  <span className="hz-t-xs hz-mono hz-fg-faint">03</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. OG GSAP SCROLLTRIGGER ROLLING IMPACT METRICS */}
        <ScrollMetricsBand />

        {/* 3. OG 125-FRAME SCROLL-DRIVEN KINETIC SEQUENCE */}
        <KineticStorySequence />

        {/* 4. OG 20 ICONIC CLIENT & PARTNER MARKS */}
        <ClientLogoWall />

        {/* 5. THE SENSEI x HANZO GROWTH SYSTEM */}
        <GrowthSystemSection />

        {/* 6. AGENCY PRACTICE AREAS (4 PILLARS) */}
        <section id="practices" className="hz-section hz-border-b">
          <div className="hz-container hz-mx-auto">
            <div className="hz-mw-xl hz-mb-6">
              <div className="hz-eyebrow hz-mb-2">Agency Practice Areas · Four Core Pillars</div>
              <h2 className="hz-t-4xl hz-w-bold hz-mb-3 hz-tracking-tight">
                Full-Stack Growth, Design, Launch &amp; AI Transformation.
              </h2>
              <p className="hz-fg-muted hz-t-lg hz-leading-relaxed">
                Whether you are launching a flagship hardware category, reinventing enterprise operations on Hanzo OS,
                or compounding direct acquisition, Sensei embeds senior principals directly into your execution cadence.
              </p>
            </div>

            <div className="hz-grid hz-grid-2 hz-gap-5">
              {PRACTICE_AREAS.map((area) => (
                <article key={area.number} className="hz-card hz-card-interactive hz-col hz-jc-between">
                  <div>
                    <div className="hz-row hz-jc-between hz-ai-center hz-mb-4">
                      <span className="hz-badge hz-bg-inverse hz-mono">{area.number}</span>
                      <span className="hz-t-xs hz-mono hz-fg-muted">{area.subtitle}</span>
                    </div>
                    <h3 className="hz-t-2xl hz-w-bold hz-mb-3">{area.title}</h3>
                    <p className="hz-t-base hz-fg-muted hz-leading-relaxed hz-mb-5">{area.description}</p>
                  </div>

                  <div className="hz-border-t hz-pt-4 hz-stack-2">
                    {area.deliverables.map((item) => (
                      <div key={item} className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg-soft">
                        <CheckCircle2 className="hz-sq-2 hz-fg-muted" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. OG HORIZONTAL CASE STUDY GALLERY & STUDIO CULTURE */}
        <CaseStudyGallery />

        {/* 8. CERTIFIED L3-L9 HUMAN SENSEIS & HIP-1349 AGENT ESCALATION */}
        <SenseiNetworkSection />

        {/* 9. PLATFORM VS AGENCY SPLIT BAND */}
        <section id="engage" className="hz-section hz-bg-surface">
          <div className="hz-container hz-mx-auto">
            <div className="hz-align-center hz-mb-7">
              <div className="hz-eyebrow hz-mb-2">Platform vs. Agency — Choose Your Path</div>
              <h2 className="hz-t-4xl hz-w-bold hz-mb-3 hz-tracking-tight">
                Build Yourself on Hanzo, or Scale With Sensei.
              </h2>
              <p className="hz-container-narrow hz-mx-auto hz-fg-muted hz-t-lg">
                Hanzo is the open intelligence platform. Sensei.Group is the dedicated studio and certified specialist
                team that turns it into category-leading revenue.
              </p>
            </div>

            <div className="hz-grid hz-grid-2 hz-gap-6">
              {/* Left: Hanzo Platform */}
              <div className="sg-split-card-platform hz-col hz-jc-between">
                <div>
                  <div className="hz-row hz-ai-center hz-gap-2 hz-mb-4">
                    <Cpu className="hz-sq-3 hz-fg-muted" />
                    <span className="hz-eyebrow">Self-Serve Open Intelligence Platform</span>
                  </div>
                  <h3 className="hz-t-3xl hz-w-bold hz-mb-3">
                    Need the Open Intelligence Platform?
                  </h3>
                  <p className="hz-t-base hz-fg-muted hz-leading-relaxed hz-mb-5">
                    For engineering teams, founders, and builders deploying Hanzo directly — 99 open applications,
                    369 HIPs, cloud &amp; local OS, $99 Founders plan, and unified <span className="hz-mono">/v1/</span>{" "}
                    APIs.
                  </p>

                  <div className="hz-stack-2 hz-mb-6">
                    <div className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg-soft">
                      <CheckCircle2 className="hz-sq-2 hz-fg-muted" />
                      <span>99 open-source &amp; cloud applications on hanzo.app</span>
                    </div>
                    <div className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg-soft">
                      <CheckCircle2 className="hz-sq-2 hz-fg-muted" />
                      <span>369 open specifications at hips.hanzo.ai</span>
                    </div>
                    <div className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg-soft">
                      <CheckCircle2 className="hz-sq-2 hz-fg-muted" />
                      <span>$99 Founders tier, unified API &amp; local Hanzo OS</span>
                    </div>
                  </div>
                </div>

                <div className="hz-row hz-gap-3 hz-wrap">
                  <a href="https://hanzo.ai" target="_blank" rel="noreferrer" className="hz-btn">
                    Explore hanzo.ai
                    <ArrowUpRight className="hz-sq-2" />
                  </a>
                  <a href="https://hips.hanzo.ai" target="_blank" rel="noreferrer" className="hz-btn hz-btn-ghost">
                    Read 369 HIPs
                    <ArrowUpRight className="hz-sq-2" />
                  </a>
                </div>
              </div>

              {/* Right: Sensei Agency & Growth Studio */}
              <div className="sg-split-card-agency hz-col hz-jc-between">
                <div>
                  <div className="hz-row hz-ai-center hz-gap-2 hz-mb-4">
                    <Sparkles className="hz-sq-3 hz-fg" />
                    <span className="hz-eyebrow">Dedicated Agency &amp; Transformation Partner</span>
                  </div>
                  <h3 className="hz-t-3xl hz-w-bold hz-mb-3">
                    Need a Dedicated Growth, Brand &amp; AI Partner?
                  </h3>
                  <p className="hz-t-base hz-fg-soft hz-leading-relaxed hz-mb-5">
                    Engage Sensei.Group&apos;s principals, creative directors, growth engineers, and L3–L9 certified
                    human Senseis to launch your product, scale acquisition, or transform enterprise AI operations end
                    to end.
                  </p>

                  <div className="hz-stack-2 hz-mb-6">
                    <div className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg">
                      <CheckCircle2 className="hz-sq-2" />
                      <span>Dedicated senior growth, design &amp; AI transformation pods</span>
                    </div>
                    <div className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg">
                      <CheckCircle2 className="hz-sq-2" />
                      <span>Full Sensei × Hanzo Growth System deployed for your brand</span>
                    </div>
                    <div className="hz-row hz-ai-center hz-gap-2 hz-t-sm hz-fg">
                      <CheckCircle2 className="hz-sq-2" />
                      <span>Direct access to verified L3–L9 specialists &amp; custom SLAs</span>
                    </div>
                  </div>
                </div>

                <div className="hz-row hz-gap-3 hz-wrap">
                  <a
                    href="https://cal.com/hanzo-ai/30min"
                    target="_blank"
                    rel="noreferrer"
                    className="hz-btn hz-btn-primary"
                  >
                    <Calendar className="hz-sq-2" />
                    Book 30-Min Strategy Call
                  </a>
                  <a href="mailto:hello@sensei.group" className="hz-btn">
                    <Mail className="hz-sq-2" />
                    hello@sensei.group
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SenseiFooter />
    </div>
  );
};

export default SenseiLanding;
