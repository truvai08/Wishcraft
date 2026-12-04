import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import type { GalleryPhoto, ThemeTokens } from '../types/surprise.ts';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  theme: ThemeTokens;
  compact?: boolean;
}

export function PhotoGallery({ photos, theme, compact = false }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, photos.length]);

  if (photos.length === 0) {
    return (
      <section
        aria-label="Photo gallery"
        className={`rounded-2xl border text-center ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
        style={{
          backgroundColor: theme.bgSurface,
          borderColor: theme.borderSubtle,
        }}
      >
        <p className="text-sm" style={{ color: theme.textMuted }}>
          No photos added yet. Upload memories in the studio builder to see them here.
        </p>
      </section>
    );
  }

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      aria-label="Birthday memory photo gallery"
      className={`rounded-3xl border backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
      style={{
        backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}EA`,
        borderColor: theme.borderSubtle,
      }}
    >
      <div className="mb-6">
        <p className="text-xs font-medium mb-1" style={{ color: theme.accent }}>
          Memory Gallery
        </p>
        <h3
          className={`font-display font-semibold ${compact ? 'text-2xl' : 'text-3xl'}`}
          style={{ color: theme.textPrimary }}
        >
          Snapshots worth keeping
        </h3>
      </div>

      <div
        className={`grid gap-4 ${
          compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {photos.map((photo, index) => {
          const isBroken = brokenIds[photo.id];
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open photo ${index + 1}: ${photo.caption || 'Memory'}`}
              className="group text-left rounded-xl overflow-hidden border transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer flex flex-col"
              style={{
                backgroundColor: theme.isLight ? 'rgba(255, 255, 255, 0.80)' : theme.bgCanvas,
                borderColor: theme.borderSubtle,
              }}
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden ${
                  theme.isLight ? 'bg-[#E9DEC9]' : 'bg-black/30'
                }`}
              >
                {!isBroken && photo.url ? (
                  <img
                    src={photo.url}
                    alt={photo.caption || `Memory ${index + 1}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
                    style={{ background: theme.accentSoft }}
                  >
                    <ImageOff className="w-6 h-6 mb-1.5 opacity-60" style={{ color: theme.accent }} />
                    <span className="text-xs" style={{ color: theme.textMuted }}>
                      {photo.date || 'Memory'}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-1.5">
                <p
                  className="text-xs sm:text-sm leading-snug line-clamp-2"
                  style={{ color: theme.textPrimary }}
                >
                  {photo.caption || 'Captured moment'}
                </p>
                {photo.date && (
                  <span className="text-[11px]" style={{ color: theme.textMuted }}>
                    {photo.date}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox viewer"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-w-3xl w-full flex flex-col items-center">
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption || 'Expanded birthday memory'}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain mx-auto"
                />
              </div>

              <div className="mt-4 w-full flex items-center justify-between gap-4 text-white">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
                  }
                  aria-label="Previous photo"
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="text-center px-2">
                  <p className="text-sm sm:text-base">{activePhoto.caption}</p>
                  <p className="text-xs text-white/60 mt-1 font-mono-num">
                    {activePhoto.date ? `${activePhoto.date} · ` : ''}
                    {selectedIndex + 1} / {photos.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                  aria-label="Next photo"
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
