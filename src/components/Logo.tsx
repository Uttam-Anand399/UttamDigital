import { Link } from 'react-router-dom';

interface LogoProps {
  light?: boolean;
  compact?: boolean;
}

export function Logo({ light = false, compact = false }: LogoProps) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Uttam Digital home">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy-800 to-electric-700 shadow-lg shadow-navy-900/20 transition-transform group-hover:scale-105">
        <span className="text-lg font-extrabold text-white">UD</span>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`text-base font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
          UTTAM DIGITAL
        </span>
        {!compact && (
          <span className={`text-[11px] font-medium ${light ? 'text-navy-300' : 'text-navy-500'}`}>
            Build Online. Grow Faster.
          </span>
        )}
      </div>
    </Link>
  );
}
