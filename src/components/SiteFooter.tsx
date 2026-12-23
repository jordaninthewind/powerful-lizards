import { Link } from 'react-router';

import { SHOW_CUSTOM_LIZARDS } from '../features';
import { categoryPath } from '../pages/Portfolio/works';

/** Site-wide footer. Styles live in pages/Portfolio/PortfolioPage.css (.pf-footer). */
export function SiteFooter() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer-inner">
        <nav className="pf-footer-links" aria-label="Footer">
          <Link to="/">Featured</Link>
          <Link to="/about">About</Link>
          <Link to={categoryPath('salamander-sages')}>Work</Link>
          <Link to="/contact">Contact</Link>
          {SHOW_CUSTOM_LIZARDS && <Link to="/build-a-powerful-lizard">Custom Lizards</Link>}
          <Link to="/where-to-buy">Where to Buy</Link>
          <a href="https://www.instagram.com/tulsi.and.friends" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </nav>
        <hr className="pf-footer-rule" />
        <p className="pf-footer-legal">
          © {new Date().getFullYear()} Anna Brown
        </p>
      </div>
    </footer>
  );
}
