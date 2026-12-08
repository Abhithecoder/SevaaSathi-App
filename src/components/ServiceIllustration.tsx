import { ServiceId } from '../types';

interface ServiceIllustrationProps {
  serviceId: ServiceId;
  className?: string;
}

export function ServiceIllustration({ serviceId, className = 'w-12 h-12' }: ServiceIllustrationProps) {
  switch (serviceId) {
    case 'ac-service':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="14" width="52" height="24" rx="5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="12" y1="29" x2="52" y2="29" stroke="#1D4ED8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="21" r="2.5" fill="#EA580C" />
          <path d="M18 44c0 3-2 4-2 7M32 44c0 3-2 4-2 7M46 44c0 3-2 4-2 7" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'tv-repair':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="12" width="48" height="32" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <rect x="13" y="17" width="38" height="22" rx="2" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M24 44v6M40 44v6M18 50h28" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 28l5 5 9-9" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'fridge-repair':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="16" y="8" width="32" height="48" rx="5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="16" y1="26" x2="48" y2="26" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="22" y1="15" x2="22" y2="21" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="22" y1="33" x2="22" y2="43" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M36 17h4" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'washing-machine':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="12" y1="21" x2="52" y2="21" stroke="#1D4ED8" strokeWidth="2.2" />
          <circle cx="20" cy="15.5" r="2" fill="#EA580C" />
          <circle cx="27" cy="15.5" r="2" fill="#1D4ED8" />
          <circle cx="32" cy="37" r="11" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M25 38c2.5-2.5 5.5-2.5 7 0s4.5 2.5 7 0" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'geyser':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="17" y="9" width="30" height="40" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M32 21c3.5 4.2 5 7 5 9.5a5 5 0 1 1-10 0c0-2.5 1.5-5.3 5-9.5Z" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 49v7M40 49v7" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'electrician':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <path
            d="M35 16L21 34h10l-2 14 14-18H33l2-14Z"
            fill="#FFEDD5"
            stroke="#EA580C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
