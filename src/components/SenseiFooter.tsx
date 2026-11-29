import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import SenseiLogo from "./SenseiLogo";

const SenseiFooter: React.FC = () => {
  return (
    <footer className="sg-footer">
      <div className="hz-container hz-mx-auto">
        <div className="sg-footer-grid hz-pb-7 hz-border-b">
          <div>
            <Link to="/" className="sg-brand hz-mb-4">
              <SenseiLogo />
              <span>Sensei.Group</span>
            </Link>
            <p className="hz-t-sm hz-fg-muted hz-leading-relaxed hz-mw-sm hz-mb-4">
              The AI-native agency, growth studio, and enterprise transformation arm founded by the team behind{" "}
              <a href="https://hanzo.ai" target="_blank" rel="noreferrer" className="hz-link hz-fg">
                Hanzo AI
              </a>
              . Powered by Hanzo Open Intelligence and L3–L9 certified human Senseis on Chain 36963.
            </p>
            <div className="hz-pill hz-mono">
              <ShieldCheck className="hz-sq-2" />
              Zero Telemetry · Privacy Preserved
            </div>
          </div>

          <div>
            <div className="hz-eyebrow hz-mb-3">Agency &amp; Studio</div>
            <ul className="sg-footer-list">
              <li>
                <a href="/#kinetic-story" className="hz-link hz-t-sm">
                  Kinetic Story
                </a>
              </li>
              <li>
                <a href="/#growth-system" className="hz-link hz-t-sm">
                  Sensei × Hanzo Growth System
                </a>
              </li>
              <li>
                <a href="/#practices" className="hz-link hz-t-sm">
                  Agency Practice Areas
                </a>
              </li>
              <li>
                <Link to="/case-study" className="hz-link hz-t-sm">
                  All 11 Case Studies
                </Link>
              </li>
              <li>
                <a href="/#engage" className="hz-link hz-t-sm">
                  Start an Engagement
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="hz-eyebrow hz-mb-3">Sensei Protocol (HIP-1349)</div>
            <ul className="sg-footer-list">
              <li>
                <a href="/#verified-roster" className="hz-link hz-t-sm">
                  Verified L3–L9 Roster
                </a>
              </li>
              <li>
                <a href="/.well-known/mcp.json" target="_blank" rel="noreferrer" className="hz-link hz-t-sm hz-mono">
                  /.well-known/mcp.json
                </a>
              </li>
              <li>
                <a href="/llms.txt" target="_blank" rel="noreferrer" className="hz-link hz-t-sm hz-mono">
                  /llms.txt
                </a>
              </li>
              <li>
                <a
                  href="https://docs.hanzo.ai/docs/university"
                  target="_blank"
                  rel="noreferrer"
                  className="hz-link hz-t-sm"
                >
                  Hanzo University (L1–L9)
                </a>
              </li>
              <li>
                <a href="https://hanzo.market" target="_blank" rel="noreferrer" className="hz-link hz-t-sm">
                  hanzo.market Escrow
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="hz-eyebrow hz-mb-3">Hanzo Ecosystem</div>
            <ul className="sg-footer-list">
              <li>
                <a href="https://hanzo.ai" target="_blank" rel="noreferrer" className="hz-link hz-t-sm">
                  hanzo.ai — Open Intelligence
                  <ArrowUpRight className="hz-sq-1" />
                </a>
              </li>
              <li>
                <a href="https://hanzo.app" target="_blank" rel="noreferrer" className="hz-link hz-t-sm">
                  hanzo.app — Cloud OS
                  <ArrowUpRight className="hz-sq-1" />
                </a>
              </li>
              <li>
                <a href="https://hips.hanzo.ai" target="_blank" rel="noreferrer" className="hz-link hz-t-sm">
                  hips.hanzo.ai — 369 HIPs
                  <ArrowUpRight className="hz-sq-1" />
                </a>
              </li>
              <li>
                <a href="https://hanzo.one" target="_blank" rel="noreferrer" className="hz-link hz-t-sm">
                  hanzo.one — Ecosystem
                  <ArrowUpRight className="hz-sq-1" />
                </a>
              </li>
              <li>
                <a href="mailto:hello@sensei.group" className="hz-link hz-t-sm">
                  <Mail className="hz-sq-2" />
                  hello@sensei.group
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hz-col-row hz-jc-between hz-ai-center hz-gap-4 hz-pt-6 hz-t-xs hz-fg-muted">
          <div>© {new Date().getFullYear()} Sensei Group. Founded by the team behind Hanzo AI.</div>
          <div className="hz-mono">eip155:36963 · HIP-1349 · sensei.group</div>
        </div>
      </div>
    </footer>
  );
};

export default SenseiFooter;
