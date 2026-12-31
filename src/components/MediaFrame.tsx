import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { OWNER_NAME } from '../data/academyContent';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  showWatermark?: boolean;
  caption?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  showWatermark = true,
  caption,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950 p-6 text-center text-white">
          <Building2 className="mb-3 h-10 w-10 text-emerald-300" aria-hidden="true" />
          <p className="font-display text-lg font-medium">{alt}</p>
        </div>
      )}

      {showWatermark && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rr-watermark-dark"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent px-4 py-3">
            <div className="flex items-end justify-between gap-4">
              {caption ? (
                <p className="text-xs font-medium text-white/95">{caption}</p>
              ) : (
                <span />
              )}
              <span className="shrink-0 font-sans text-[11px] font-semibold tracking-[0.18em] text-white/90">
                © {OWNER_NAME}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
