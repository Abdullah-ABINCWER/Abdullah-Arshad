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
      className="fixed inset-0 z-50 bg-[#0B1118]/92 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full bg-[#151B22] border border-[#283542] text-[#F0F2F4]"
      >
        <div className="px-5 py-3.5 border-b border-[#283542] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display text-lg sm:text-xl font-semibold truncate">
              {item.title}
            </p>
            {item.caption && (
              <p className="font-mono text-[11px] text-[#A8B1BB] truncate">
                {item.caption}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-9 h-9 border border-[#283542] text-[#F0F2F4] hover:border-[#477DFF] hover:text-[#72C9E8] transition-colors shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        <div className="bg-[#0B1118] flex items-center justify-center max-h-[75vh] overflow-hidden">
          <ResilientImage
            src={item.src}
            alt={item.alt}
            fallbackTitle={item.title}
            fallbackSubtitle={item.caption}
            variant="dark"
            className="max-h-[75vh] w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
