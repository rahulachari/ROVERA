import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, MapPin, TrendingUp } from 'lucide-react';
import PillButton from './PillButton';

interface MarketGrowthSectionProps {
  onRequestReport: () => void;
}

const PRICE_DATA = [
  { year: '2021', value: 2900, label: '₹ 2,900', pct: 41.4 },
  { year: '2022', value: 3500, label: '₹ 3,500', pct: 50 },
  { year: '2023', value: 4200, label: '₹ 4,200', pct: 60 },
  { year: '2024', value: 4900, label: '₹ 4,900', pct: 70 },
  { year: '2025', value: 5900, label: '₹ 5,900', pct: 84.3 },
  { year: '2026', value: 7000, label: '₹ 7,000', pct: 100, current: true },
] as const;

const DRIVERS = [
  { text: 'Kempegowda International Airport expansion', level: 'high' },
  { text: 'STRR & Peripheral Ring Road connectivity', level: 'high' },
  { text: 'KIADB, KWIN City & Aerospace SEZ employment', level: 'high' },
  { text: 'New schools, hospitals & retail (Manipal, D-Mart)', level: 'medium' },
] as const;

const RISKS = [
  'Infrastructure delivery timelines may shift',
  'Returns vary by exact location, approvals, and entry price',
  'Subject to broad macroeconomic and policy conditions',
] as const;

export default function MarketGrowthSection({ onRequestReport }: MarketGrowthSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [cagr, setCagr] = useState(19);
  const [mult, setMult] = useState(2.4);
  const [currentRate, setCurrentRate] = useState(7000);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    // Start counters at 0 before reveal
    setCagr(0);
    setMult(0);
    setCurrentRate(0);

    let rafId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();

        const duration = 1100;
        const start = performance.now();

        const tick = (now: number) => {
          const raw = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - raw, 3);
          setCagr(Math.round(19 * eased));
          setMult(Number((2.4 * eased).toFixed(1)));
          setCurrentRate(Math.round((7000 * eased) / 100) * 100);
          if (raw < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setCagr(19);
            setMult(2.4);
            setCurrentRate(7000);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="market"
      className="container growth-section"
      aria-labelledby="growth-heading"
    >
      <div className="growth-head" data-reveal="">
        <p className="growth-eyebrow">land intelligence</p>
        <h2 id="growth-heading" className="growth-title">
          Devanahalli–Doddaballapura land has been on a 5-year climb.
        </h2>
        <p className="growth-subtitle">
          A data-led look at how villa-plot market prices along the corridor have moved.
        </p>
      </div>

      <div className={`growth-grid ${visible ? 'is-animated' : ''}`}>
        {/* Left pale monochrome chart card */}
        <div className="growth-card growth-card--light">
          <p className="growth-card-label">
            <TrendingUp size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>avg. market price ₹/sq.ft · Devanahalli–Doddaballapura plots</span>
          </p>

          <div className="growth-chart" role="img" aria-label="Bar chart showing plot prices rising from 2,900 rupees per sq.ft in 2021 to 7,000 in 2026">
            {PRICE_DATA.map((item, idx) => (
              <div key={item.year} className="growth-bar-col">
                <span
                  className="growth-bar-value"
                  style={{ transitionDelay: `${260 + idx * 80}ms` }}
                >
                  {item.label}
                </span>
                <div className="growth-bar-track">
                  <div
                    className={`growth-bar ${'current' in item && item.current ? 'is-current' : ''}`}
                    style={{
                      height: `${item.pct}%`,
                      transitionDelay: `${idx * 80}ms`,
                    }}
                  />
                </div>
                <span className="growth-bar-year">{item.year}</span>
              </div>
            ))}
          </div>

          <div className="growth-stats">
            <div className="growth-stat">
              <p className="growth-stat-label">5-yr CAGR</p>
              <p className="growth-stat-value">~{cagr}%</p>
            </div>
            <div className="growth-stat">
              <p className="growth-stat-label">appreciation</p>
              <p className="growth-stat-value">~{mult.toFixed(1)}×</p>
            </div>
            <div className="growth-stat">
              <p className="growth-stat-label">current ₹/sq.ft</p>
              <p className="growth-stat-value">₹ {currentRate.toLocaleString('en-IN')}</p>
            </div>
          </div>

          <p className="growth-disclaimer">
            Figures are indicative, directional, and compiled from public listing trends for
            illustration only. They are not a guarantee of future performance.
          </p>
        </div>

        {/* Right solid black drivers card */}
        <div className="growth-card growth-card--dark">
          <div>
            <p className="growth-card-label growth-card-label--dark">
              <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>what&apos;s driving growth</span>
            </p>

            <ul className="growth-drivers">
              {DRIVERS.map((d, idx) => (
                <li
                  key={d.text}
                  className="growth-driver-row"
                  style={{ transitionDelay: `${140 + idx * 85}ms` }}
                >
                  <span className="growth-driver-text">{d.text}</span>
                  <span
                    className={`growth-level-badge ${
                      d.level === 'high' ? 'is-high' : 'is-medium'
                    }`}
                  >
                    {d.level}
                  </span>
                </li>
              ))}
            </ul>

            <div className="growth-risks">
              <p className="growth-card-label growth-card-label--dark">
                <AlertTriangle size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>honest risks</span>
              </p>
              <ul className="growth-risk-list">
                {RISKS.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          <PillButton
            variant="outline-light"
            className="growth-report-btn"
            onClick={onRequestReport}
          >
            get the detailed land report
          </PillButton>
        </div>
      </div>
    </section>
  );
}
