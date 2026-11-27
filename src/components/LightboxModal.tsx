import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxItem {
  title: string;
  caption?: string;
  src: string;
  alt: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0A1D17]/92 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full bg-[#102B23] border border-[#244B3D] text-[#F3F0E7]"
      >
        <div className="px-5 py-3.5 border-b border-[#244B3D] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-serif text-lg sm:text-xl font-medium truncate">
              {item.title}
            </p>
            {item.caption && (
              <p className="font-mono text-[11px] text-[#A6B59F] truncate">
                {item.caption}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-9 h-9 border border-[#244B3D] text-[#F3F0E7] hover:border-[#D5B477] hover:text-[#D5B477] transition-colors shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        <div className="bg-[#0A1D17] flex items-center justify-center max-h-[75vh] overflow-hidden">
          <ResilientImage
            src={item.src}
            alt={item.alt}
            fallbackTitle={item.title}
            fallbackSubtitle={item.caption}
            variant="evergreen"
            className="max-h-[75vh] w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
