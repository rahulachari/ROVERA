import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

interface EnquiryModalProps {
  open: boolean;
  title: string;
  initialPlot?: string;
  onClose: () => void;
}

export default function EnquiryModal({
  open,
  title,
  initialPlot,
  onClose,
}: EnquiryModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="bbf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bbf-modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bbf-modal-panel">
        <div className="bbf-modal-head">
          <div>
            <h2 id="bbf-modal-heading" className="bbf-modal-title">
              {title}
            </h2>
            <p className="bbf-modal-sub">
              Get the brochure, cost sheet, and private site visit schedule.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="bbf-circle-close"
            aria-label="Close enquiry dialog"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <EnquiryForm initialPlot={initialPlot} submitLabel="send" />
      </div>
    </div>
  );
}
