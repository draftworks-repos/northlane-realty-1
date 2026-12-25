import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { buildPexelsSrcSet } from '../utils/media';

interface SafeImageProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  widths?: number[];
}

export function SafeImage({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  className = '',
  priority = false,
  widths = [640, 960, 1280, 1600, 2400],
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EEF4F9] to-[#DCE7F2] text-[#1F5A96] ${className}`}
      >
        <Building2 className="h-8 w-8 opacity-65" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium text-[#465A75]">
          {alt}
        </span>
      </div>
    );
  }

  const srcSet = buildPexelsSrcSet(src, widths);

  return (
    <img
      src={src}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
