import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import SenseiHeader from "../components/SenseiHeader";
import SenseiFooter from "../components/SenseiFooter";
import { CASE_STUDIES } from "../data/caseStudies";

const CaseStudiesIndex: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(CASE_STUDIES.map((cs) => cs.category)));
    return ["All", ...uniq];
  }, []);

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((cs) => cs.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="hz-page">
      <SenseiHeader />

      <main className="hz-grow">
        <section className="hz-section hz-border-b">
          <div className="hz-container hz-mx-auto">
            <div className="hz-mb-5">
              <Link to="/" className="hz-link hz-t-sm hz-mono">
                <ArrowLeft className="hz-sq-2" />
                Back to Sensei.Group
              </Link>
            </div>

            <div className="hz-mw-xl hz-mb-6">
              <div className="hz-eyebrow hz-mb-2">Archive · 11 Verified Launches</div>
              <h1 className="hz-t-5xl hz-w-bold hz-chrome hz-mb-4 hz-tracking-tight">
                Case Studies.
              </h1>
              <p className="hz-t-lg hz-fg-muted hz-leading-relaxed">
                Over a decade of category-defining launches across consumer hardware, entertainment, Web3, wellness,
                and institutional fintech — built and scaled by Sensei.Group.
              </p>
            </div>

            <div className="hz-row hz-gap-2 hz-wrap hz-mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? "tab-button mono-tab-active" : "tab-button"}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hz-grid hz-grid-3 hz-gap-5">
              {filtered.map((cs) => (
                <Link key={cs.slug} to={`/case-study/${cs.slug}`} className="sg-case-card">
                  <div className="sg-case-card-visual">
                    <img
                      src={cs.overviewImage}
                      alt=""
                      aria-hidden="true"
                      className="sg-case-card-bg"
                      loading="lazy"
                    />
                    {cs.logoPath ? (
                      <img
                        src={cs.logoPath}
                        alt={`${cs.title} mark`}
                        className="sg-case-card-logo"
                        loading="lazy"
                      />
                    ) : (
                      <span className="hz-t-2xl hz-w-bold hz-mono">{cs.title}</span>
                    )}
                  </div>

                  <div className="sg-case-card-body">
                    <div>
                      <div className="hz-mb-3">
                        <span className="hz-pill hz-mono">{cs.category}</span>
                      </div>
                      <div className="sg-case-metric hz-mb-1">{cs.headlineMetric}</div>
                      <div className="hz-t-xs hz-fg-muted hz-mono hz-mb-3">{cs.headlineMetricLabel}</div>
                      <h2 className="hz-t-xl hz-w-bold hz-mb-2">{cs.title}</h2>
                      <p className="hz-t-sm hz-fg-muted hz-leading-relaxed">{cs.summary}</p>
                    </div>

                    <div className="hz-row hz-jc-between hz-ai-center hz-pt-4 hz-border-t">
                      <span className="hz-t-xs hz-mono hz-fg-soft">
                        {cs.secondaryMetric ?? cs.tagline}
                      </span>
                      <span className="hz-row hz-ai-center hz-gap-1 hz-t-xs hz-w-semibold">
                        View Study
                        <ArrowRight className="hz-sq-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="hz-section hz-bg-surface">
          <div className="hz-container hz-mx-auto hz-align-center">
            <h2 className="hz-t-3xl hz-w-bold hz-mb-3">Ready to Write the Next Case Study?</h2>
            <p className="hz-fg-muted hz-container-narrow hz-mx-auto hz-mb-5">
              Speak directly with Sensei principals about your upcoming product launch, growth system, or enterprise AI
              transformation.
            </p>
            <div className="hz-row hz-jc-center hz-gap-3 hz-wrap">
              <a
                href="https://cal.com/hanzo-ai/30min"
                target="_blank"
                rel="noreferrer"
                className="hz-btn hz-btn-primary"
              >
                <Calendar className="hz-sq-2" />
                Schedule Strategy Call
              </a>
              <a href="mailto:hello@sensei.group" className="hz-btn">
                hello@sensei.group
              </a>
            </div>
          </div>
        </section>
      </main>

      <SenseiFooter />
    </div>
  );
};

export default CaseStudiesIndex;
