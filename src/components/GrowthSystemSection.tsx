import React, { useMemo, useState } from "react";
import { ArrowUpRight, Layers, RefreshCw } from "lucide-react";
import { GROWTH_LOOP_STAGES, HANZO_STACK_PRIMITIVES } from "../data/agencyContent";

/**
 * Showcases the closed-loop Sensei x Hanzo Growth System powered by
 * Insights, Campaigns, CRM, Social, Marketing, Flow, Kai, Enso, and Science.
 */
const GrowthSystemSection: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>(GROWTH_LOOP_STAGES[0].id);

  const activeStage = useMemo(
    () => GROWTH_LOOP_STAGES.find((s) => s.id === activeStageId) ?? GROWTH_LOOP_STAGES[0],
    [activeStageId]
  );

  const activePrimitives = useMemo(() => new Set(activeStage.primitives), [activeStage]);

  return (
    <section id="growth-system" className="hz-section hz-border-b">
      <div className="hz-container hz-mx-auto">
        <div className="hz-col-row hz-jc-between hz-ai-end hz-gap-4 hz-mb-6">
          <div className="hz-mw-xl">
            <div className="hz-eyebrow hz-mb-2">The Sensei × Hanzo Growth System</div>
            <h2 className="hz-t-4xl hz-w-bold hz-mb-3 hz-tracking-tight">
              Not a Traditional Agency. A Closed-Loop Intelligence Engine.
            </h2>
            <p className="hz-fg-muted hz-t-lg hz-leading-relaxed">
              Every Sensei engagement runs directly on Hanzo&apos;s open intelligence stack — uniting creative
              velocity, behavioral telemetry, and automated capital allocation inside one continuously learning loop.
            </p>
          </div>
          <a
            href="https://hanzo.ai"
            target="_blank"
            rel="noreferrer"
            className="hz-btn"
          >
            Inspect Hanzo Stack
            <ArrowUpRight className="hz-sq-2" />
          </a>
        </div>

        {/* 4-Stage Interactive Closed Loop */}
        <div className="sg-loop-grid hz-mb-6" role="tablist" aria-label="Growth system loop stages">
          {GROWTH_LOOP_STAGES.map((stage) => {
            const selected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveStageId(stage.id)}
                className={selected ? "sg-loop-card sg-loop-card-active" : "sg-loop-card"}
              >
                <div className="hz-row hz-jc-between hz-ai-center hz-w-full hz-mb-3">
                  <span className="hz-badge hz-bg-inverse hz-mono">{stage.step}</span>
                  <RefreshCw className="hz-sq-2 hz-fg-muted" />
                </div>
                <h3 className="hz-t-lg hz-w-semibold hz-mb-2 hz-fg">{stage.title}</h3>
                <p className="hz-t-sm hz-fg-muted hz-leading-relaxed hz-mb-3">{stage.summary}</p>
                <div className="hz-t-xs hz-fg-soft hz-mono hz-mt-auto">{stage.outcome}</div>
              </button>
            );
          })}
        </div>

        {/* 9 Hanzo Stack Primitives Matrix */}
        <div className="hz-card">
          <div className="hz-col-row hz-jc-between hz-ai-center hz-gap-3 hz-mb-5">
            <div className="hz-row hz-ai-center hz-gap-2">
              <Layers className="hz-sq-3 hz-fg-muted" />
              <span className="hz-t-sm hz-w-semibold">
                Hanzo Primitives Powering Stage {activeStage.step}: {activeStage.title}
              </span>
            </div>
            <div className="hz-row hz-gap-2 hz-wrap">
              {activeStage.primitives.map((name) => (
                <span key={name} className="hz-badge hz-bg-inverse hz-mono">
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="sg-primitive-grid">
            {HANZO_STACK_PRIMITIVES.map((prim) => {
              const highlighted = activePrimitives.has(prim.name);
              return (
                <div
                  key={prim.name}
                  className={
                    highlighted
                      ? "sg-primitive-card sg-primitive-card-active"
                      : "sg-primitive-card sg-primitive-card-dim"
                  }
                >
                  <div className="hz-row hz-jc-between hz-ai-center hz-mb-1">
                    <span className="hz-t-base hz-w-semibold hz-fg">Hanzo {prim.name}</span>
                    <span className="hz-t-xs hz-mono hz-fg-muted">{prim.role}</span>
                  </div>
                  <p className="hz-t-xs hz-fg-muted hz-leading-relaxed">{prim.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthSystemSection;
