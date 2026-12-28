import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ROVERA } from '../data/rovera';

interface HeaderProps {
  onEnquire: (context?: string) => void;
}

const MENU_ITEMS = [
  { label: 'spaces', href: '#spaces' },
  { label: 'plots', href: '#plots' },
  { label: 'overview', href: '#overview' },
  { label: 'land growth', href: '#market' },
  { label: 'pricing', href: '#pricing' },
  { label: 'location', href: '#location' },
  { label: 'faq', href: '#faq' },
];

export default function Header({ onEnquire }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="header" data-scroll-header>
        <div className="header-inner">
          {/* Far Left: Always show original full-color Rovera logo */}
          <a href="#top" className="brand-link" aria-label="Rovera home">
            <img
              src={ROVERA.logo}
              alt="Rovera"
              className="brand-logo brand-logo--always-color"
            />
          </a>

          {/* Dead Center: Signature BBF white pill "contact us ->" */}
          <button
            type="button"
            className="header-contact-pill"
            onClick={() => onEnquire('get in touch')}
          >
            <span>contact us</span>
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" className="header-pill-arrow" />
          </button>

          {/* Far Right: Minimal lowercase "menu" */}
          <button
            type="button"
            className="header-menu-link"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="bbf-menu-drawer"
            onClick={() => setMenuOpen(true)}
          >
            menu
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="bbf-menu-drawer"
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="container menu-overlay-inner">
            <div className="menu-overlay-top">
              <a
                href="#top"
                className="brand-link"
                aria-label="Rovera home"
                onClick={() => setMenuOpen(false)}
              >
                <img src={ROVERA.logo} alt="Rovera" className="brand-logo" />
              </a>

              <button
                type="button"
                className="menu-close-btn"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <span>close</span>
                <X size={18} strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            <div className="menu-overlay-body">
              <ul className="bbf-menu-list" aria-label="Sections">
                {MENU_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="bbf-menu-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="menu-overlay-meta">
                <p className="menu-meta-address">{ROVERA.addressSingle}</p>
                <a href={ROVERA.phoneHref} className="underline-draw menu-meta-link">
                  {ROVERA.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
