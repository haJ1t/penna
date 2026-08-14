'use client';

import React from 'react';
import Link from 'next/link';

export interface PegasusLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showTagline?: boolean;
  className?: string;
  href?: string;
}

export function PegasusLogo({
  size = 'md',
  showText = true,
  showTagline = true,
  className = '',
  href = '/',
}: PegasusLogoProps) {
  const crestDimensions = {
    sm: { box: 34, icon: 22 },
    md: { box: 44, icon: 28 },
    lg: { box: 56, icon: 36 },
  }[size];

  const fontSizeClass = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  }[size];

  const content = (
    <div
      className={`brand-logo-link ${className}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: size === 'sm' ? '0.6rem' : '0.85rem' }}
    >
      {/* Pegasus Crest Emblem */}
      <div
        className="brand-crest-wrapper"
        style={{
          width: crestDimensions.box,
          height: crestDimensions.box,
          minWidth: crestDimensions.box,
        }}
      >
        <svg
          width={crestDimensions.icon}
          height={crestDimensions.icon}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="pegasusGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2B2" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#997A15" />
            </linearGradient>
            <linearGradient id="pegasusWingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E5C158" />
              <stop offset="100%" stopColor="#B38F24" />
            </linearGradient>
          </defs>

          {/* Background subtle diamond crest */}
          <path
            d="M24 3L43 14V34L24 45L5 34V14L24 3Z"
            stroke="url(#pegasusGoldGrad)"
            strokeWidth="1.5"
            strokeOpacity="0.5"
            fill="none"
          />

          {/* Rearing Pegasus Body */}
          <path
            d="M23 27C21.5 25 21 21 23 18C24.5 15.5 28 14 30 11C31 9.5 30.5 7.5 29 7C27 6.5 25.5 8 24 9.5C23 10.5 22 10.5 21 9.5C19.5 8 20.5 6 22 5C24.5 3.5 28.5 4 31 6.5C33.5 9 34 12.5 32 15C30.5 17 28 18.5 27 21C26 23.5 26.5 26.5 28 29L33 36C33.5 37 32.5 38 31 38C29.5 38 27.5 35 26 33C24.5 35 22 38 20 38C19 38 18 37 18.5 35.5L20 31L16 35C15 36 14 35.5 14 34.5C14 33.5 16 30.5 17.5 28C19 25.5 18 24 16 25C14.5 25.5 13 25 13.5 23.5C14 22 16.5 22.5 18.5 24C20.5 25.5 22 25 23 27Z"
            fill="url(#pegasusGoldGrad)"
          />

          {/* Majestic Outspread Wings */}
          <path
            d="M22 18C18 13 13 10 7 11C11 13.5 14.5 17 17 21C14 17 10.5 15 6 16C9.5 18.5 12.5 22 14.5 26C12.5 23 9.5 21.5 6 22.5C9 24.5 11.5 27.5 13 31C14.5 28 17 23 22 18Z"
            fill="url(#pegasusWingGrad)"
          />

          {/* Open Book / Foundation Base */}
          <path
            d="M14 41C18 39.5 22 40 24 41.5C26 40 30 39.5 34 41C31 42.5 27 42.5 24 43.5C21 42.5 17 42.5 14 41Z"
            fill="url(#pegasusGoldGrad)"
          />
          <circle cx="24" cy="5.5" r="1.5" fill="#FFF2B2" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="brand-text-block">
          <span
            className="brand-name"
            style={{
              fontSize: size === 'sm' ? '1.15rem' : size === 'lg' ? '1.75rem' : '1.38rem',
            }}
          >
            PENNA
          </span>
          {showTagline && (
            <span
              className="brand-tagline"
              style={{
                fontSize: size === 'sm' ? '0.58rem' : size === 'lg' ? '0.72rem' : '0.64rem',
              }}
            >
              BOOKS • LONDON &amp; ISTANBUL
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} style={{ textDecoration: 'none', color: 'inherit' }}>
        {content}
      </Link>
    );
  }

  return content;
}
