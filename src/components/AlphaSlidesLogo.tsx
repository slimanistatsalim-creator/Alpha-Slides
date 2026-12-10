import React, { useId } from 'react';

interface AlphaSlidesLogoProps {
  size?: number;
  showWordmark?: boolean;
  showDeveloperCredit?: boolean;
  variant?: 'artwork' | 'vector';
  className?: string;
}

export const AlphaSlidesLogo: React.FC<AlphaSlidesLogoProps> = ({
  size = 28,
  showWordmark = false,
  showDeveloperCredit = false,
  variant = 'artwork',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `alphaBg_${uid}`;
  const backId = `alphaBack_${uid}`;
  const apexId = `alphaApex_${uid}`;

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}>
      {variant === 'artwork' ? (
        <img
          src="/src/assets/images/alpha_slides_logo_1796906730508.jpg"
          alt="Alpha Slides Logo"
          width={size}
          height={size}
          referrerPolicy="no-referrer"
          className="rounded-lg object-cover shrink-0 shadow-xs ring-1 ring-slate-900/10 dark:ring-white/15"
          style={{ width: size, height: size }}
        />
      ) : (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0 drop-shadow-xs"
        >
          <defs>
            <linearGradient id={bgId} x1="4" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id={backId} x1="8" y1="3" x2="36" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id={apexId} x1="14" y1="10" x2="26" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect
            x="8"
            y="4"
            width="28"
            height="22"
            rx="4.5"
            fill={`url(#${backId})`}
            stroke="#38BDF8"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <rect x="4" y="9" width="29" height="24" rx="5.5" fill={`url(#${bgId})`} />
          <rect
            x="4.6"
            y="9.6"
            width="27.8"
            height="22.8"
            rx="5"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M18.5 13.5L11.2 28.5H14.9L16.3 25.3H20.7L22.1 28.5H25.8L18.5 13.5ZM17.35 22.6L18.5 19.7L19.65 22.6H17.35Z"
            fill={`url(#${apexId})`}
          />
          <rect x="26.5" y="14.5" width="3" height="14" rx="1.5" fill="#F59E0B" />
          <circle cx="28" cy="12" r="1.4" fill="#FCD34D" />
        </svg>
      )}

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap text-slate-900 dark:text-white">
            Alpha <span className="text-[#0b57d0] dark:text-sky-400 font-semibold">Slides</span>
          </span>
          {showDeveloperCredit && (
            <span className="text-[10px] font-medium text-[#737373] dark:text-slate-400 tracking-tight whitespace-nowrap mt-0.5">
              Design at Speed · by Slimani Salim
            </span>
          )}
        </span>
      )}
    </span>
  );
};
