import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';

import { SHOW_CUSTOM_LIZARDS } from '../features';
import { CATEGORIES, categoryPath } from '../pages/Portfolio/works';
import { InstagramIcon } from './InstagramIcon';
import { LogoBadge } from './LogoBadge';
import './SiteNav.css';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `site-nav__link${isActive ? ' site-nav__link--active' : ''}`;

const INSTAGRAM_URL = 'https://www.instagram.com/tulsi.and.friends';

/** Centered masthead: social icon at the left, large title in the middle, links in a row below. */
export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const inWork = pathname.startsWith('/work/');

  const closeAll = () => {
    setMenuOpen(false);
    setWorkOpen(false);
  };

  useEffect(() => {
    if (!menuOpen && !workOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) closeAll();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, workOpen]);

  return (
    <header className="site-nav">
      <nav ref={navRef} className="site-nav__inner" aria-label="Main">
        <a
          href={INSTAGRAM_URL}
          className="site-nav__social"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <InstagramIcon />
        </a>

        <Link to="/" className="site-nav__brand" aria-label="Tulsi and Friends" onClick={closeAll}>
          <LogoBadge />
        </Link>

        <button
          type="button"
          className="site-nav__menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <ul
          id="site-nav-links"
          className={`site-nav__links${menuOpen ? ' site-nav__links--open' : ''}`}
        >
          <li>
            <NavLink to="/" end className={linkClass} onClick={closeAll}>
              Featured
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass} onClick={closeAll}>
              About
            </NavLink>
          </li>
          <li
            className="site-nav__group"
            onMouseEnter={() => {
              if (window.matchMedia('(hover: hover)').matches) setWorkOpen(true);
            }}
            onMouseLeave={() => {
              if (window.matchMedia('(hover: hover)').matches) setWorkOpen(false);
            }}
          >
            <button
              type="button"
              className={`site-nav__link site-nav__group-toggle${inWork ? ' site-nav__link--active' : ''}`}
              aria-expanded={workOpen}
              aria-controls="site-nav-work"
              onClick={() => setWorkOpen(open => !open)}
            >
              Work
              <span className="site-nav__chevron" aria-hidden="true" />
            </button>
            <ul
              id="site-nav-work"
              className={`site-nav__sub${workOpen ? ' site-nav__sub--open' : ''}`}
            >
              {CATEGORIES.map(category => (
                <li key={category.slug}>
                  <NavLink to={categoryPath(category.slug)} className={linkClass} onClick={closeAll}>
                    {category.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>
          {SHOW_CUSTOM_LIZARDS && (
            <li>
              <NavLink to="/build-a-powerful-lizard" className={linkClass} onClick={closeAll}>
                Custom Lizards
              </NavLink>
            </li>
          )}
          <li>
            <NavLink to="/where-to-buy" className={linkClass} onClick={closeAll}>
              Where to Buy
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={linkClass} onClick={closeAll}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
