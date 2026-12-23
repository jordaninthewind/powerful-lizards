import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { SiteFooter } from '../../components/SiteFooter';
import { SiteNav } from '../../components/SiteNav';
import { SHOW_CUSTOM_LIZARDS } from '../../features';
import type { Work } from './works';
import '../../App.css';
import './PortfolioPage.css';

interface PortfolioLayoutProps {
  title: string;
  lede?: ReactNode;
  /** Big, all-caps statement headline (the home page intro) instead of a regular page title */
  statement?: boolean;
  notes?: { term: string; text: string }[];
  works?: Work[];
  customRequest?: boolean;
  /** Center the Custom Lizards block instead of left-aligning it */
  centerCustomRequest?: boolean;
  children?: ReactNode;
}

export function PortfolioLayout({ title, lede, statement, notes, works, customRequest, centerCustomRequest, children }: PortfolioLayoutProps) {
  return (
    <div className="pf-root">
      <SiteNav />

      <main className="pf-page">
        <header className={`pf-section-head${statement ? ' pf-section-head--statement' : ''}`}>
          <h1 className="pf-heading">{title}</h1>
          {lede && <p className="pf-subheading">{lede}</p>}
        </header>

        {notes && (
          <dl className="pf-notes">
            {notes.map(note => (
              <div key={note.term}>
                <dt>{note.term}</dt>
                <dd>{note.text}</dd>
              </div>
            ))}
          </dl>
        )}

        {works && works.length > 0 && (
          <section className="pf-grid" aria-label={`${title} gallery`}>
            {works.map(work => (
              <figure key={work.src} className={`pf-item${work.wide ? ` pf-item--wide-${work.wide}` : ''}`}>
                <img src={work.src} alt={work.alt} title={work.title} loading="lazy" />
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
      </main>

      <SiteFooter />
    </div>
  );
}
