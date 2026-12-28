import { useState } from 'react';
import { Plus } from 'lucide-react';
import Header from './components/Header';
import GalleryStrip from './components/GalleryStrip';
import PlotCard from './components/PlotCard';
import PricingSection from './components/PricingSection';
import MarketGrowthSection from './components/MarketGrowthSection';
import LocationMap from './components/LocationMap';
import PillButton from './components/PillButton';
import EnquiryModal from './components/EnquiryModal';
import Lightbox from './components/Lightbox';
import { useScrollEffects } from './hooks/useScrollEffects';
import {
  FAQS,
  PLOTS,
  ROVERA,
  type GallerySlide,
  type PlotOption,
} from './data/rovera';

export default function App() {
  useScrollEffects();

  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [modal, setModal] = useState<{ open: boolean; title: string; plot?: string }>({
    open: false,
    title: 'get in touch',
  });
  const [lightbox, setLightbox] = useState<{ slides: GallerySlide[]; index: number | null }>({
    slides: [],
    index: null,
  });

  const openEnquiry = (title = 'get in touch', plot?: string) => {
    setModal({ open: true, title, plot });
  };

  const handleSelectPlot = (plot: PlotOption) => {
    openEnquiry(plot.name, plot.name);
  };

  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header onEnquire={(ctx) => openEnquiry(ctx || 'get in touch')} />

      <main id="main">
        {/* 1. Hook & Aspiration: Full-bleed twilight hero */}
        <section className="hero" aria-label="Rovera luxury plotted enclave">
          <div className="hero-media" data-hero-parallax="">
            <img
              src={ROVERA.heroImage}
              alt="Rovera monumental double-height flamed basalt entrance gate at twilight"
              className="hero-img hero-img--cinema"
            />
          </div>
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-caption" data-hero-copy="">
            <h1 className="hero-title">Where Luxury Finds Its Address</h1>
          </div>
        </section>

        {/* 2. Visual Desire: Horizontal draggable BBF staggered spaces gallery */}
        <GalleryStrip
          onOpenSlide={(slides, index) => setLightbox({ slides, index })}
        />

        {/* 3. Show the Work: Monumental 2-column plot showcase (no prices yet) */}
        <section id="plots" className="container projects-section">
          <h2 className="projects-heading" data-reveal="">
            discover our four villa plot configurations
          </h2>

          <ul className="bbf-projects-grid">
            {PLOTS.map((plot, idx) => (
              <PlotCard
                key={plot.id}
                plot={plot}
                onSelect={handleSelectPlot}
                delay={idx % 2 === 1 ? 90 : 0}
              />
            ))}
          </ul>
        </section>

        {/* 4. Emotional Anchor: Full-bleed 100svh manifesto */}
        <section className="manifesto" aria-label="Rovera philosophy">
          <div className="manifesto-bg">
            <img
              src={ROVERA.manifestoImage}
              alt="Tree-lined wide paved avenue inside the gated enclave"
              className="parallax-img"
              data-parallax="0.16"
              loading="lazy"
            />
          </div>
          <div className="manifesto-scrim" aria-hidden="true" />
          <div className="manifesto-content" data-reveal="">
            <div className="manifesto-dots" aria-hidden="true">
              <span className="manifesto-dot" />
              <span className="manifesto-dot" />
            </div>
            <p className="manifesto-words">
              <span className="manifesto-word">quiet.</span>
              <span className="manifesto-word">plotted.</span>
              <span className="manifesto-word">living.</span>
            </p>
            <h2 className="manifesto-sub">
              24 freehold villa plots with an 8-meter basalt entrance, 100% underground utilities, and a 10,000 sq.ft clubhouse
            </h2>
            <PillButton
              variant="outline-light"
              className="manifesto-action"
              onClick={() => openEnquiry('book a site visit')}
            >
              book a site visit
            </PillButton>
          </div>
        </section>

        {/* 5. Craft & Substance: Editorial overview + asymmetric parallax collage */}
        <section id="overview" className="container editorial-section">
          <div className="editorial-grid">
            <div className="editorial-copy" data-reveal="">
              <p className="editorial-text">
                Rovera is an intimate 3-acre gated plotted enclave on Devanahalli–Doddaballapura Road — built with 40-ft cobblestone avenues, underground utilities, clear freehold title, and a 10,000 sq.ft resident clubhouse reserved for just 24 families.
              </p>

              <PillButton
                variant="light"
                className="editorial-btn"
                onClick={() => openEnquiry('book a site visit')}
              >
                schedule a visit
              </PillButton>
            </div>

            <div className="editorial-collage">
              <div className="collage-main parallax-frame">
                <img
                  src={ROVERA.editorialMain}
                  alt="Landscaped internal boulevard along the Devanahalli–Doddaballapura corridor"
                  className="parallax-img"
                  data-parallax="0.1"
                  loading="lazy"
                />
              </div>
              <div className="collage-float parallax-frame">
                <img
                  src={ROVERA.editorialFloat}
                  alt="Clubhouse pergola entrance courtyard"
                  className="parallax-img"
                  data-parallax="-0.12"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Rational Proof Before Price: Animated 5-year land appreciation */}
        <MarketGrowthSection
          onRequestReport={() => openEnquiry('get the detailed land report')}
        />

        {/* 7. Value Reveal: Pricing cards after desire & market proof */}
        <PricingSection
          onSelectTier={(title, plotName) => openEnquiry(title, plotName)}
        />

        {/* 8. Practical Verification: Monochrome Cielia-style location map */}
        <LocationMap />

        {/* 9. Objection Handling: Quick factual answers */}
        <section id="faq" className="container faq-section">
          <div className="faq-wrap" data-reveal="">
            <h2 className="faq-heading">quick answers</h2>
            <div className="faq-list">
              {FAQS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div key={item.id} className="faq-item">
                    <h3>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${item.id}`}
                        onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      >
                        <span>{item.question}</span>
                        <Plus
                          size={18}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className={`faq-plus ${isOpen ? 'is-open' : ''}`}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={`faq-${item.id}`} role="region" className="faq-answer">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 10. Conversion Close: Centered BBF footer */}
      <footer id="contact" className="container bbf-footer">
        <div data-reveal="">
          <h2 className="footer-cta-title">step into quiet plotted living</h2>
          <PillButton
            variant="light"
            className="footer-cta-btn"
            onClick={() => openEnquiry('get in touch')}
          >
            enquire
          </PillButton>
        </div>

        <div className="footer-brand" data-reveal="">
          <img src={ROVERA.logo} alt="Rovera" className="footer-logo" />
        </div>

        <address className="footer-address">{ROVERA.address}</address>
        <a href={ROVERA.phoneHref} className="underline-draw footer-phone">
          {ROVERA.phone}
        </a>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#spaces" className="underline-draw">
            spaces
          </a>
          <a href="#plots" className="underline-draw">
            plots
          </a>
          <a href="#pricing" className="underline-draw">
            pricing
          </a>
          <a href="#location" className="underline-draw">
            location
          </a>
          <a href="#faq" className="underline-draw">
            faq
          </a>
        </nav>

        <div className="footer-bottom">
          <span>© rovera 2026</span>
          <a href="#top" className="underline-draw">
            back to top
          </a>
        </div>
      </footer>

      <EnquiryModal
        open={modal.open}
        title={modal.title}
        initialPlot={modal.plot}
        onClose={() => setModal((prev) => ({ ...prev, open: false }))}
      />

      <Lightbox
        slides={lightbox.slides}
        index={lightbox.index}
        onChangeIndex={(next) => setLightbox((prev) => ({ ...prev, index: next }))}
        onClose={() => setLightbox((prev) => ({ ...prev, index: null }))}
      />
    </div>
  );
}
