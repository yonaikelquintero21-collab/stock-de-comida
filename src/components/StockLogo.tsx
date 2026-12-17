import React, { useId } from 'react';

interface StockLogoProps {
  className?: string;
}

export const StockLogo: React.FC<StockLogoProps> = ({ className = 'w-10 h-10' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `stock-bg-${uid}`;
  const borderId = `stock-border-${uid}`;
  const strokeId = `stock-s-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo STOCK."
      className={className}
    >
      <defs>
        <linearGradient id={bgId} x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E1610" />
          <stop offset="55%" stopColor="#0D0D0D" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>
        <linearGradient id={borderId} x1="8" y1="8" x2="92" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5B700" />
          <stop offset="50%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#C94A00" />
        </linearGradient>
        <linearGradient id={strokeId} x1="30" y1="30" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF8F5" />
          <stop offset="65%" stopColor="#FAF8F5" />
          <stop offset="100%" stopColor="#F5B700" />
        </linearGradient>
      </defs>
      <path
        d="M28 6H72L94 28V72L72 94H28L6 72V28L28 6Z"
        fill={`url(#${bgId})`}
        stroke={`url(#${borderId})`}
        strokeWidth="5"
      />
      <path
        d="M66 32H41L31 42L69 58L59 68H34"
        stroke={`url(#${strokeId})`}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
