import React from "react";
import { Link } from "react-router-dom";
import { CLIENT_LOGOS, type ClientLogo } from "../data/agencyContent";

const ROW_ONE = CLIENT_LOGOS.slice(0, 10);
const ROW_TWO = CLIENT_LOGOS.slice(10, 20);

const LogoTile: React.FC<{ logo: ClientLogo; duplicate?: boolean }> = ({ logo, duplicate }) => {
  const inner = (
    <img
      src={logo.src}
      alt={duplicate ? "" : logo.name}
      className="sg-logo-mark"
      decoding="async"
    />
  );

  if (logo.caseStudySlug && !duplicate) {
    return (
      <Link
        to={`/case-study/${logo.caseStudySlug}`}
        className="sg-logo-item"
        title={`Read ${logo.name} case study`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <div className="sg-logo-item" aria-hidden={duplicate || undefined} title={duplicate ? undefined : logo.name}>
      {inner}
    </div>
  );
};

/**
 * Restores all 20 iconic client & partner marks from `sensei-group/site`
 * in a monochrome dual-row marquee with hover pause and reduced-motion wrap.
 */
const ClientLogoWall: React.FC = () => {
  return (
    <section className="sg-marquee-section hz-py-7" aria-label="Clients and partners scaled by Sensei Group">
      <div className="hz-container hz-mx-auto hz-align-center hz-mb-6">
        <div className="hz-eyebrow hz-mb-3">Trusted by Category Leaders &amp; Frontier Builders</div>
        <p className="hz-t-3xl hz-w-semibold hz-mw-xl hz-mx-auto hz-leading-tight">
          <span className="hz-fg">Sensei has powered over 100 companies</span>{" "}
          <span className="hz-fg-muted">from zero to millions of dollars in revenue per month.</span>
        </p>
      </div>

      <div className="sg-marquee-shell hz-mb-4">
        <div className="sg-marquee-track">
          {ROW_ONE.map((logo) => (
            <LogoTile key={`r1-a-${logo.id}`} logo={logo} />
          ))}
          {ROW_ONE.map((logo) => (
            <LogoTile key={`r1-b-${logo.id}`} logo={logo} duplicate />
          ))}
        </div>
      </div>

      <div className="sg-marquee-shell">
        <div className="sg-marquee-track sg-marquee-track-reverse">
          {ROW_TWO.map((logo) => (
            <LogoTile key={`r2-a-${logo.id}`} logo={logo} />
          ))}
          {ROW_TWO.map((logo) => (
            <LogoTile key={`r2-b-${logo.id}`} logo={logo} duplicate />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogoWall;
