import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export function Logo({ className = '', size = 'md', showTagline = false }: LogoProps) {
  const sizes = {
    sm: { icon: 'w-6 h-6', text: 'text-lg', tagline: 'text-[9px]' },
    md: { icon: 'w-8 h-8', text: 'text-xl', tagline: 'text-[10px]' },
    lg: { icon: 'w-10 h-10', text: 'text-2xl', tagline: 'text-xs' },
    xl: { icon: 'w-14 h-14', text: 'text-3xl', tagline: 'text-sm' },
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* 3D Cube Vector Symbol */}
      <div className={`relative ${currentSize.icon} flex-shrink-0 flex items-center justify-center`}>
        <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-[#007bff] to-[#00d2ff] opacity-80 blur-[6px]" />
        <svg
          viewBox="0 0 100 100"
          className="relative w-full h-full drop-shadow-[0_2px_10px_rgba(0,123,255,0.5)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top Face */}
          <path
            d="M50 12 L85 30 L50 48 L15 30 Z"
            fill="url(#logo-top)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
          />
          {/* Left Face */}
          <path
            d="M15 30 L50 48 L50 88 L15 70 Z"
            fill="url(#logo-left)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          {/* Right Face */}
          <path
            d="M50 48 L85 30 L85 70 L50 88 Z"
            fill="url(#logo-right)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
          />
          {/* Inner B Symbol */}
          <text
            x="50"
            y="62"
            fill="#ffffff"
            fontSize="34"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
          >
            B
          </text>
          
          <defs>
            <linearGradient id="logo-top" x1="15" y1="12" x2="85" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00d2ff" />
              <stop offset="1" stopColor="#007bff" />
            </linearGradient>
            <linearGradient id="logo-left" x1="15" y1="30" x2="50" y2="88" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0056b3" />
              <stop offset="1" stopColor="#050b18" />
            </linearGradient>
            <linearGradient id="logo-right" x1="50" y1="30" x2="85" y2="88" gradientUnits="userSpaceOnUse">
              <stop stopColor="#007bff" />
              <stop offset="1" stopColor="#0d47a1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col">
        <span className={`${currentSize.text} font-black tracking-tight leading-none text-white flex items-center`}>
          Block<span className="bx-text-gradient font-black">Exchange</span>
        </span>
        {showTagline && (
          <span className={`${currentSize.tagline} tracking-widest uppercase font-semibold text-[#00d2ff] opacity-90 mt-1`}>
            your home for profits
          </span>
        )}
      </div>
    </div>
  );
}
