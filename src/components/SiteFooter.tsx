import { Link } from 'react-router';

import { categoryPath } from '../pages/Portfolio/works';

/** Site-wide footer. Styles live in pages/Portfolio/PortfolioPage.css (.pf-footer). */
export function SiteFooter() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer-inner">
        <nav className="pf-footer-links" aria-label="Footer">
          <Link to="/about">About</Link>
          <Link to={categoryPath('salamander-sages')}>Regal Creatures</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/build-a-powerful-lizard">Custom Lizards</Link>
          <Link to="/where-to-buy">Where to Buy</Link>
          <a href="https://www.instagram.com/tulsi.and.friends" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </nav>
        <hr className="pf-footer-rule" />
        <p className="pf-footer-legal">
          © {new Date().getFullYear()} Anna Brown · Handmade in the Bay Area ·{' '}
          <a href="mailto:anna@tulsiandfriends.com">anna@tulsiandfriends.com</a>
        </p>
      </div>
    </footer>
  );
}
