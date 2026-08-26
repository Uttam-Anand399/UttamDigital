import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'whatsapp';
  className?: string;
  external?: boolean;
  showArrow?: boolean;
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
  external = false,
  showArrow = false,
}: ButtonLinkProps) {
  const base = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    gold: 'btn-gold',
    whatsapp: 'btn-whatsapp',
  }[variant];

  const classes = `${base} ${className}`;

  if (external) {
    return (
      <a href={to} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
        {showArrow && <ArrowRight className="h-5 w-5" />}
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      {children}
      {showArrow && <ArrowRight className="h-5 w-5" />}
    </Link>
  );
}
