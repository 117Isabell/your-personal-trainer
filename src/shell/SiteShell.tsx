import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

const SITE_NAME = "Trainer";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="site-content">
          <NavLink className="site-name" to="/">
            {SITE_NAME}
          </NavLink>
          <nav className="site-nav" aria-label="Primary">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>
      <main className="site-main">
        <div className="site-content">{children}</div>
      </main>
      <footer className="site-footer">
        <div className="site-content">
          <span className="site-name">{SITE_NAME}</span>
          <p>This portfolio is in progress.</p>
        </div>
      </footer>
    </div>
  );
}
