'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Shield } from 'lucide-react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export default function BrandLogo({ size = 32, className = '' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`rounded-lg bg-[var(--accent-primary)] text-[var(--text-on-accent)] flex items-center justify-center shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        <Shield size={Math.round(size * 0.56)} strokeWidth={1.75} />
      </div>
    );
  }

  return (
    <Image
      src="/logo/logo.png"
      alt="SAKSHAM Logo"
      width={size}
      height={size}
      unoptimized
      onError={() => setImgFailed(true)}
      className={`rounded-lg object-contain shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
