import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Layers } from "lucide-react";
import SenseiHeader from "../components/SenseiHeader";
import SenseiFooter from "../components/SenseiFooter";
import { CASE_STUDIES, getCaseStudyBySlugOrId } from "../data/caseStudies";

const CaseStudyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = getCaseStudyBySlugOrId(slug);

  if (!study) {
    return (
      <div className="hz-page">
        <SenseiHeader />
        <main className="hz-grow hz-section">
          <div className="hz-container hz-mx-auto hz-align-center">
            <div className="hz-eyebrow hz-mb-2">404 · Case Study Not Found</div>
            <h1 className="hz-t-4xl hz-w-bold hz-mb-4">We couldn&apos;t find that case study.</h1>
            <p className="hz-fg-muted hz-mb-6">
              Browse all 11 flagship Sensei launches in the archive.
            </p>
            <Link to="/case-study" className="hz-btn hz-btn-primary">
              Browse All Case Studies
              <ArrowRight className="hz-sq-2" />
            </Link>
          </div>
        </main>
        <SenseiFooter />
      </div>
    );
  }

  const nextStudy = CASE_STUDIES.find((cs) => cs.slug === study.nextSlug) ?? CASE_STUDIES[0];

  return (
    <div className="hz-page">
      <SenseiHeader />

      <main className="hz-grow">
        {/* Hero */}
        <section className="hz-section hz-border-b">
          <div className="hz-container hz-mx-auto">
            <div className="hz-row hz-jc-between hz-ai-center hz-mb-6 hz-wrap hz-gap-3">
              <Link to="/case-study" className="hz-link hz-t-sm hz-mono">
                <ArrowLeft className="hz-sq-2" />
                All Case Studies
              </Link>
              <span className="hz-pill hz-mono">{study.category}</span>
            </div>

            <div className="hz-grid hz-grid-2 hz-gap-7 hz-ai-center">
              <div>
                <div className="hz-eyebrow hz-mb-2">{study.tagline}</div>
                <h1 className="hz-t-5xl hz-w-bold hz-chrome hz-mb-4 hz-tracking-tight">
                  {study.title}
                </h1>
                <p className="hz-t-xl hz-fg-soft hz-leading-relaxed hz-mb-6">{study.summary}</p>

                <div className="hz-grid hz-grid-2 hz-gap-4 hz-mb-6">
                  <div className="hz-card hz-card-tight">
                    <div className="hz-eyebrow hz-mb-1">Headline Outcome</div>
                    <div className="sg-case-metric">{study.headlineMetric}</div>
                    <div className="hz-t-xs hz-fg-muted hz-mt-1">{study.headlineMetricLabel}</div>
                  </div>
                  <div className="hz-card hz-card-tight">
                    <div className="hz-eyebrow hz-mb-1">Growth Signal</div>
                    <div className="hz-t-xl hz-w-bold hz-mt-1">
                      {study.secondaryMetric ?? study.tagline}
                    </div>
                    <div className="hz-t-xs hz-fg-muted hz-mt-1">Sensei × Hanzo Execution</div>
                  </div>
                </div>

                <div className="hz-row hz-ai-center hz-gap-2 hz-wrap">
                  <span className="hz-t-xs hz-mono hz-fg-muted hz-row hz-ai-center hz-gap-1">
                    <Layers className="hz-sq-2" />
                    Stack:
                  </span>
                  {study.hanzoStack.map((prim) => (
                    <span key={prim} className="hz-badge hz-bg-inverse hz-mono">
                      Hanzo {prim}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sg-kinetic-stage">
                <img
                  src={study.overviewImage}
                  alt={`${study.title} geometric visual`}
                  className="sg-kinetic-img"
                />
                {study.logoPath && (
                  <div className="sg-kinetic-hud hz-mono">
                    <span>{study.title.toUpperCase()}</span>
                    <span>{study.headlineMetric}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Narrative, Strategy & Verified Results */}
        <section className="hz-section hz-bg-surface hz-border-b">
          <div className="hz-container hz-mx-auto">
            <div className="hz-mw-xl hz-mb-7">
              <div className="hz-eyebrow hz-mb-2">Overview</div>
              <div className="hz-stack-4">
                {study.fullDescription.map((para) => (
                  <p key={para} className="hz-t-lg hz-fg-soft hz-leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="hz-grid hz-grid-2 hz-gap-6">
              <div className="hz-card">
                <div className="hz-eyebrow hz-mb-3">01 · Strategy &amp; Execution</div>
                <h2 className="hz-t-2xl hz-w-bold hz-mb-4">How Sensei Built Momentum</h2>
                <div className="hz-stack-3">
                  {study.strategy.map((step, i) => (
                    <div key={step} className="hz-row hz-ai-start hz-gap-3">
                      <span className="hz-badge hz-bg-inverse hz-mono">0{i + 1}</span>
                      <span className="hz-t-base hz-fg-soft hz-leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hz-card">
                <div className="hz-eyebrow hz-mb-3">02 · Verified Results</div>
                <h2 className="hz-t-2xl hz-w-bold hz-mb-4">Measurable Commercial Impact</h2>
                <div className="hz-stack-3">
                  {study.results.map((res) => (
                    <div key={res} className="hz-row hz-ai-start hz-gap-3">
                      <CheckCircle2 className="hz-sq-3 hz-fg hz-mt-1" />
                      <span className="hz-t-base hz-fg hz-leading-relaxed">{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Next Case Study & Engagement CTA */}
        <section className="hz-section">
          <div className="hz-container hz-mx-auto">
            <div className="hz-grid hz-grid-2 hz-gap-6">
              <div className="hz-card hz-col hz-jc-between">
                <div>
                  <div className="hz-eyebrow hz-mb-2">Next Case Study</div>
                  <h3 className="hz-t-3xl hz-w-bold hz-mb-2">{nextStudy.title}</h3>
                  <p className="hz-t-base hz-fg-muted hz-mb-4">
                    {nextStudy.headlineMetric} — {nextStudy.summary}
                  </p>
                </div>
                <div>
                  <Link to={`/case-study/${nextStudy.slug}`} className="hz-btn">
                    Read {nextStudy.title}
                    <ArrowRight className="hz-sq-2" />
                  </Link>
                </div>
              </div>

              <div className="sg-split-card-agency hz-col hz-jc-between">
                <div>
                  <div className="hz-eyebrow hz-mb-2">Work With Sensei.Group</div>
                  <h3 className="hz-t-3xl hz-w-bold hz-mb-2">
                    Scale Your Launch With the Same Playbook.
                  </h3>
                  <p className="hz-t-base hz-fg-soft hz-mb-4">
                    Deploy Sensei&apos;s AI-native growth studio and Hanzo Open Intelligence stack on your next
                    category-defining milestone.
                  </p>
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

export default CaseStudyDetail;
