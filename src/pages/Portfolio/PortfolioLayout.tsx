import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { SiteFooter } from '../../components/SiteFooter';
import { SiteNav } from '../../components/SiteNav';
import { SHOW_CUSTOM_LIZARDS } from '../../features';
import type { Banner, Kind, Work } from './works';
import '../../App.css';
import './PortfolioPage.css';

interface PortfolioLayoutProps {
  title: string;
  lede?: ReactNode;
  /** Photos across the top; their title replaces the regular page heading */
  banner?: Banner;
  /** Big, all-caps statement headline (the home page intro) instead of a regular page title */
  statement?: boolean;
  kinds?: Kind[];
  works?: Work[];
  customRequest?: boolean;
  /** Center the Custom Lizards block instead of left-aligning it */
  centerCustomRequest?: boolean;
  children?: ReactNode;
}

export function PortfolioLayout({ title, lede, banner, statement, kinds, works, customRequest, centerCustomRequest, children }: PortfolioLayoutProps) {
  return (
    <div className="pf-root">
      <SiteNav />

      <main>
        {banner && (
          <div className="pf-trio">
            <div className="pf-banner">
              <img src={banner.src} alt={banner.alt} />
              <h1 className="pf-heading pf-banner-title">{banner.title}</h1>
            </div>
            {banner.sides.map(side => (
              <img key={side.src} className="pf-trio-side" src={side.src} alt={side.alt} title={side.title} />
            ))}
          </div>
        )}

        <div className="pf-page">
          {(!banner || lede) && (
            <header className={`pf-section-head${statement ? ' pf-section-head--statement' : ''}`}>
              {!banner && <h1 className="pf-heading">{title}</h1>}
              {lede && <p className="pf-subheading">{lede}</p>}
            </header>
          )}

          {kinds && (
            <div className="pf-zigzag">
              {kinds.map(kind => (
                <section key={kind.term} className="pf-zigzag-row">
                  <img src={kind.src} alt={kind.alt} loading="lazy" />
                  <div>
                    <h2 className="pf-zigzag-title">{kind.term}</h2>
                    <p className="pf-zigzag-text">{kind.text}</p>
                  </div>
                </section>
              ))}
            </div>
          )}

          {works && works.length > 0 && (
            <section className="pf-grid" aria-label={`${title} gallery`}>
              {works.map(work => (
                <figure key={work.src} className={`pf-item${work.wide ? ` pf-item--wide-${work.wide}` : ''}`}>
                  <img src={work.src} alt={work.alt} title={work.title} loading="lazy" style={{ objectPosition: work.focus }} />
                </figure>
              ))}
            </section>
          )}

          {works && works.length === 0 && (
            <p className="pf-empty">New pieces coming soon.</p>
          )}

          {children}

          {SHOW_CUSTOM_LIZARDS && customRequest && (
            <section className={`pf-cta${centerCustomRequest ? ' pf-cta--center' : ''}`} aria-labelledby="pf-cta-title">
              <h2 id="pf-cta-title" className="pf-cta-title">Custom Lizards</h2>
              <p className="pf-cta-text">
                Build your own salamander sage!
              </p>
              <Link to="/build-a-powerful-lizard" className="pf-button">
                Request a custom lizard
              </Link>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
