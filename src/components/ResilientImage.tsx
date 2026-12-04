import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2F6] via-[#E2E8F0] to-[#DBEAFE] p-6 text-center text-[#334155] ${className}`}
      >
        <ImageOff className="mb-3 h-7 w-7 text-[#2563EB]" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-display text-sm font-semibold tracking-tight text-[#0F172A]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
