import { useEffect, useId, useState, type FormEvent } from 'react';
import { PLOTS } from '../data/rovera';
import { trackLead } from '../lib/tracking';
import PillButton from './PillButton';

interface EnquiryFormProps {
  initialPlot?: string;
  submitLabel?: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  consent?: string;
}

const CONTACT_METHODS = ['phone', 'whatsapp'] as const;

export default function EnquiryForm({
  initialPlot,
  submitLabel = 'send',
}: EnquiryFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [plot, setPlot] = useState(initialPlot || PLOTS[1].name);
  const [message, setMessage] = useState('');
  const [method, setMethod] = useState<(typeof CONTACT_METHODS)[number]>('whatsapp');
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlot) setPlot(initialPlot);
  }, [initialPlot]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (phone.replace(/\D/g, '').length < 10) next.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email.';
    if (!consent) next.consent = 'Please confirm consent to continue.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      trackLead(plot);
    }, 350);
  };

  if (submitted) {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <p className="form-success-title">thank you for your enquiry</p>
        <p className="form-success-text">
          Our team will reach out via {method} shortly with the brochure and cost sheet for {plot}.
        </p>
        <PillButton
          variant="light"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setPhone('');
            setEmail('');
            setMessage('');
            setErrors({});
          }}
        >
          send another request
        </PillButton>
      </div>
    );
  }

  return (
    <form className="bbf-form" onSubmit={handleSubmit} noValidate>
      <div className="bbf-form-grid">
        <div className="bbf-field">
          <label htmlFor={`${uid}-name`} className="bbf-label">
            name
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            placeholder="your full name"
            className="bbf-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <span className="bbf-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="bbf-field">
          <label htmlFor={`${uid}-phone`} className="bbf-label">
            phone number
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className="bbf-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <span className="bbf-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="bbf-field">
          <label htmlFor={`${uid}-email`} className="bbf-label">
            email
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            className="bbf-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <span className="bbf-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="bbf-field">
          <label htmlFor={`${uid}-plot`} className="bbf-label">
            plot size
          </label>
          <select
            id={`${uid}-plot`}
            className="bbf-input bbf-select"
            value={plot}
            onChange={(e) => setPlot(e.target.value)}
          >
            {PLOTS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} — {p.area} ({p.dimensions})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bbf-field">
        <label htmlFor={`${uid}-message`} className="bbf-label">
          message
        </label>
        <input
          id={`${uid}-message`}
          type="text"
          placeholder="preferred visit day or question"
          className="bbf-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="bbf-method-block">
        <span className="bbf-label">preferred contact method</span>
        <div className="bbf-method-row" role="radiogroup" aria-label="Preferred contact method">
          {CONTACT_METHODS.map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={method === m}
              className={`bbf-method-pill ${method === m ? 'is-active' : ''}`}
              onClick={() => setMethod(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="bbf-consent">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="bbf-checkbox"
          />
          <span>I give my consent to be contacted regarding Rovera villa plots.</span>
        </label>
        {errors.consent && (
          <p className="bbf-error" role="alert" style={{ marginTop: 'var(--space-3)' }}>
            {errors.consent}
          </p>
        )}
      </div>

      <div className="bbf-form-submit">
        <PillButton type="submit" variant="dark" disabled={submitting}>
          {submitting ? 'sending…' : submitLabel}
        </PillButton>
      </div>
    </form>
  );
}
