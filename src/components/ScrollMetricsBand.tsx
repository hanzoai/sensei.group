import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMPACT_METRICS, type ImpactMetric } from "../data/agencyContent";

gsap.registerPlugin(ScrollTrigger);

export function formatImpactValue(value: number, metric: ImpactMetric): string {
  if (metric.displayFormat === "billion") {
    if (value >= 1e9) return `${metric.prefix ?? ""}${Math.round(value / 1e9)}B`;
    if (value >= 1e6) return `${metric.prefix ?? ""}${Math.round(value / 1e6)}M`;
    return `${metric.prefix ?? ""}${Math.round(value)}`;
  }
  return `${metric.prefix ?? ""}${Math.round(value)}`;
}

/**
 * Restores the OG GSAP + ScrollTrigger rolling impact counters from
 * `sensei-group/site/src/blocks/components/scroll-num.tsx` with full
 * prefers-reduced-motion accessibility and clean ScrollTrigger lifecycle.
 */
const ScrollMetricsBand: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const counterRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      IMPACT_METRICS.forEach((metric, idx) => {
        const node = counterRefs.current[idx];
        if (node) node.textContent = formatImpactValue(metric.target, metric);
      });
      return;
    }

    const ctx = gsap.context(() => {
      IMPACT_METRICS.forEach((metric, index) => {
        const node = counterRefs.current[index];
        if (!node) return;
        const tweenObj = { val: 0 };

        gsap.to(tweenObj, {
          val: metric.target,
          duration: 1.1 + index * 0.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            node.textContent = formatImpactValue(tweenObj.val, metric);
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="fast-facts"
      ref={sectionRef}
      className="sg-metrics-band"
      aria-label="Verified historical Sensei Group impact"
    >
      <div className="hz-container hz-mx-auto hz-px-0">
        <div className="sg-metrics-grid">
          {IMPACT_METRICS.map((metric, idx) => (
            <div key={metric.id} className="sg-metric-cell">
              <div className="sg-metric-value hz-chrome">
                <span
                  ref={(node) => {
                    counterRefs.current[idx] = node;
                  }}
                >
                  {formatImpactValue(metric.target, metric)}
                </span>
                <span>{metric.suffix}</span>
              </div>
              <div className="sg-metric-label">{metric.label}</div>
              <div className="sg-metric-footnote">{metric.footnote}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollMetricsBand;
