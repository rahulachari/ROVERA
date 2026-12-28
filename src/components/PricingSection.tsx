import PillButton from './PillButton';

interface PricingSectionProps {
  onSelectTier: (title: string, plotName: string) => void;
}

const PRICING_TIERS = [
  {
    id: 'curated',
    eyebrow: 'curated plot',
    price: '₹ 85 Lakhs*',
    detail: "Starting · 1,500 sq.ft (30' × 50')",
    plotName: 'courtyard plot',
    featured: false,
  },
  {
    id: 'signature',
    eyebrow: 'signature plot',
    price: '₹ 1.35 Cr*',
    detail: "Starting · 2,400 sq.ft (40' × 60')",
    plotName: 'signature plot',
    featured: true,
    badge: 'most popular',
  },
  {
    id: 'grand',
    eyebrow: 'grand estate',
    price: 'On request*',
    detail: "Starting · 3,500+ sq.ft (50' × 70')",
    plotName: 'grand estate',
    featured: false,
  },
] as const;

export default function PricingSection({ onSelectTier }: PricingSectionProps) {
  return (
    <section id="pricing" className="container pricing-section" aria-labelledby="pricing-heading">
      <div className="pricing-head" data-reveal="">
        <p className="pricing-eyebrow">pricing</p>
        <h2 id="pricing-heading" className="pricing-title">
          plot sizes &amp; starting prices.
        </h2>
        <p className="pricing-subtitle">
          Indicative starting prices for our villa plots. Request the complete cost sheet for
          plot-wise availability and full details.
        </p>
      </div>

      <div className="pricing-grid">
        {PRICING_TIERS.map((tier, idx) => (
          <article
            key={tier.id}
            className={`pricing-card ${tier.featured ? 'pricing-card--featured' : ''}`}
            data-reveal=""
            style={{ transitionDelay: `${idx * 80}ms` }}
          >
            {tier.featured && 'badge' in tier && (
              <span className="pricing-badge">{tier.badge}</span>
            )}

            <div className="pricing-card-top">
              <p className="pricing-card-eyebrow">{tier.eyebrow}</p>
              <p className="pricing-card-price">{tier.price}</p>
              <p className="pricing-card-detail">{tier.detail}</p>
            </div>

            <PillButton
              variant={tier.featured ? 'outline-light' : 'dark'}
              className="pricing-card-btn"
              onClick={() => onSelectTier(`cost sheet — ${tier.eyebrow}`, tier.plotName)}
            >
              get cost sheet
            </PillButton>
          </article>
        ))}
      </div>

      <p className="pricing-footnote">
        *Prices indicative, subject to revision. Excludes statutory charges and registration.
      </p>
    </section>
  );
}
