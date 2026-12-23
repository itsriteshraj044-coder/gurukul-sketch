import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo.webp';
import logoStackedUrl from '../assets/logo-stacked.webp';
import { site } from '../config/site';

/**
 * Brand logo (transparent background, gold emblem + black lettering, for light surfaces).
 *  - horizontal: emblem beside the wordmark, used in the navigation and preloader
 *  - stacked:    emblem above the wordmark, used in the footer
 */
const variants = {
  horizontal: { src: logoUrl, width: 1200, height: 223 },
  stacked: { src: logoStackedUrl, width: 800, height: 402 },
} as const;

type Props = { className?: string; onClick?: () => void; variant?: keyof typeof variants };

export function Logo({ className = '', onClick, variant = 'horizontal' }: Props) {
  const v = variants[variant];
  return (
    <Link to="/" className={`logo ${className}`} aria-label={`${site.name}, home`} onClick={onClick}>
      <img src={v.src} alt={site.domain.toUpperCase()} width={v.width} height={v.height} decoding="async" />
    </Link>
  );
}

export { logoUrl };
