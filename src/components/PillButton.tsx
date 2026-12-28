import { ArrowRight } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

interface BaseProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark' | 'outline-light';
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

/**
 * Signature bbf.com pill button with sliding arrow micro-interaction inside a circular badge.
 */
export default function PillButton(props: ButtonProps | LinkProps) {
  const { children, variant = 'light', className = '' } = props;
  const variantClass =
    variant === 'dark'
      ? 'bbf-btn--dark'
      : variant === 'outline-light'
      ? 'bbf-btn--outline-light'
      : 'bbf-btn--light';

  const inner = (
    <>
      <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" className="bbf-btn__arrow-in" />
      <span className="bbf-btn__text">{children}</span>
      <span className="bbf-btn__badge" aria-hidden="true">
        <ArrowRight size={14} strokeWidth={1.6} className="bbf-btn__arrow-out" />
      </span>
    </>
  );

  if (typeof props.href === 'string') {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={`bbf-btn ${variantClass} ${className}`}
      >
        {inner}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, ...rest } = props;
  return (
    <button type={rest.type || 'button'} className={`bbf-btn ${variantClass} ${className}`} {...rest}>
      {inner}
    </button>
  );
}
