import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import SenseiLogo from "./SenseiLogo";

const NAV_ITEMS = [
  { label: "Story", href: "/#kinetic-story", isRoute: false },
  { label: "Growth System", href: "/#growth-system", isRoute: false },
  { label: "Practices", href: "/#practices", isRoute: false },
  { label: "Work", href: "/case-study", isRoute: true },
  { label: "Sensei Network", href: "/#verified-roster", isRoute: false },
];

const SenseiHeader: React.FC = () => {
  const { isDarkMode, setMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const toggleTheme = () => {
    setMode(isDarkMode ? "light" : "dark");
  };

  return (
    <header className="sg-header">
      <div className="hz-container hz-mx-auto sg-header-inner">
        <Link to="/" className="sg-brand" onClick={() => setMobileOpen(false)}>
          <SenseiLogo />
          <span>Sensei.Group</span>
        </Link>

        <nav className="sg-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className={
                  location.pathname.startsWith("/case-study")
                    ? "sg-nav-link sg-nav-link-active"
                    : "sg-nav-link"
                }
              >
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className="sg-nav-link">
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="sg-header-actions">
          <a
            href="https://hanzo.ai"
            target="_blank"
            rel="noreferrer"
            className="hz-btn hz-btn-ghost hz-desktop-only"
          >
            hanzo.ai
            <ArrowUpRight className="hz-sq-2" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="hz-btn hz-btn-icon"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <Sun className="hz-sq-2" /> : <Moon className="hz-sq-2" />}
          </button>

          <a href="/#engage" className="hz-btn hz-btn-primary hz-desktop-only">
            Start Engagement
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="hz-btn hz-btn-icon sg-mobile-toggle"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="hz-sq-3" /> : <Menu className="hz-sq-3" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="sg-mobile-drawer">
          <div className="hz-container hz-mx-auto">
            <nav className="sg-mobile-nav-list" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="sg-nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="sg-nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              )}
              <a
                href="https://hanzo.ai"
                target="_blank"
                rel="noreferrer"
                className="sg-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Explore Hanzo Platform (hanzo.ai)
                <ArrowUpRight className="hz-sq-2" />
              </a>
              <div className="hz-mt-3">
                <a
                  href="/#engage"
                  className="hz-btn hz-btn-primary hz-btn-block"
                  onClick={() => setMobileOpen(false)}
                >
                  Start a Growth Engagement
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default SenseiHeader;
