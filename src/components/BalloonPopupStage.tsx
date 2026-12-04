import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';
import type { BalloonWish, ThemeTokens } from '../types/surprise.ts';
import { audioEngine } from '../utils/audioEngine.ts';

interface BalloonPopupStageProps {
  balloons: BalloonWish[];
  theme: ThemeTokens;
  compact?: boolean;
}

const POP_BURST_OFFSETS = [
  { x: -24, y: -22, r: -25 },
  { x: 24, y: -20, r: 22 },
  { x: -28, y: 12, r: -18 },
  { x: 28, y: 14, r: 28 },
  { x: 0, y: -30, r: 0 },
];

export function BalloonPopupStage({
  balloons,
  theme,
  compact = false,
}: BalloonPopupStageProps) {
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [activeWish, setActiveWish] = useState<BalloonWish | null>(null);
  const [justPoppedId, setJustPoppedId] = useState<string | null>(null);

  const handlePop = (balloon: BalloonWish) => {
    if (poppedIds.includes(balloon.id)) {
      setActiveWish(balloon);
      return;
    }
    audioEngine.playBalloonPop();
    setJustPoppedId(balloon.id);
    setPoppedIds((prev) => [...prev, balloon.id]);
    setActiveWish(balloon);
    window.setTimeout(() => {
      setJustPoppedId((curr) => (curr === balloon.id ? null : curr));
    }, 650);
  };

  const handleReset = () => {
    setPoppedIds([]);
    setActiveWish(null);
    setJustPoppedId(null);
  };

  const poppedCount = poppedIds.length;
  const totalCount = balloons.length;

  return (
    <section
      aria-label="Interactive birthday love heart balloon wishes"
      className={`rounded-3xl border backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
      style={{
        backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}EA`,
        borderColor: theme.borderSubtle,
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium mb-1 inline-flex items-center gap-1.5" style={{ color: theme.accent }}>
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Love Heart Balloons</span>
          </p>
          <h3
            className={`font-display font-semibold ${compact ? 'text-2xl' : 'text-3xl'}`}
            style={{ color: theme.textPrimary }}
          >
            Tap a heart balloon to pop a wish
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span
            className="text-xs font-mono-num"
            style={{ color: theme.textMuted }}
            data-testid="balloon-progress"
          >
            {poppedCount} of {totalCount} popped
          </span>
          {poppedCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Release all heart balloons again"
              className="min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              style={{
                borderColor: theme.borderSubtle,
                color: theme.textPrimary,
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Release Again</span>
            </button>
          )}
        </div>
      </div>

      {/* Heart Balloon Grid */}
      <div
        className={`grid gap-4 ${
          compact ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
        }`}
      >
        {balloons.map((balloon, index) => {
          const isPopped = poppedIds.includes(balloon.id);
          const showBurst = justPoppedId === balloon.id;
          return (
            <div key={balloon.id} className="relative flex flex-col items-center">
              {/* Cute heart confetti pop burst */}
              {showBurst && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                  {POP_BURST_OFFSETS.map((pt, pIdx) => (
                    <motion.span
                      key={pIdx}
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                      animate={{ x: pt.x, y: pt.y, scale: 1.1, rotate: pt.r, opacity: 0 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      className="absolute"
                    >
                      <Heart
                        className="w-3.5 h-3.5 fill-current"
                        style={{ color: pIdx % 2 === 0 ? balloon.color : theme.accent }}
                      />
                    </motion.span>
                  ))}
                </div>
              )}

              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key="intact-heart"
                    type="button"
                    onClick={() => handlePop(balloon)}
                    aria-label={`Pop heart balloon ${balloon.label}`}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.45, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    whileTap={{ scale: 0.92 }}
                    className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-2xl p-2 min-h-[118px] justify-center"
                  >
                    <div
                      className="animate-float-slow transition-transform group-hover:scale-105"
                      style={{ animationDelay: `${(index % 4) * 0.45}s` }}
                    >
                      <svg
                        viewBox="0 0 100 120"
                        className={compact ? 'w-16 h-22' : 'w-20 h-26 sm:w-24 sm:h-28'}
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient id={`heart-grad-${balloon.id}`} cx="32%" cy="28%" r="72%">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                            <stop offset="28%" stopColor={balloon.color} stopOpacity="0.96" />
                            <stop offset="100%" stopColor={balloon.color} stopOpacity="0.78" />
                          </radialGradient>
                        </defs>

                        {/* Glossy Love Heart Balloon */}
                        <path
                          d="M50 82 C50 82 14 58 14 33 C14 19 25 11 36.5 11 C43.5 11 47.8 15.2 50 20 C52.2 15.2 56.5 11 63.5 11 C75 11 86 19 86 33 C86 58 50 82 50 82 Z"
                          fill={`url(#heart-grad-${balloon.id})`}
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />

                        {/* Cute glossy reflection curve */}
                        <path
                          d="M25 27 C25 21 30 18 35 18"
                          fill="none"
                          stroke="rgba(255,255,255,0.75)"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx="24" cy="34" r="1.8" fill="rgba(255,255,255,0.75)" />

                        {/* Balloon knot */}
                        <polygon points="46,81 54,81 50,87" fill={balloon.color} />

                        {/* Curly ribbon string */}
                        <path
                          d="M50 87 Q 42 96, 52 103 T 47 118"
                          stroke={theme.isLight ? 'rgba(110, 74, 58, 0.48)' : 'rgba(255,255,255,0.55)'}
                          strokeWidth="1.8"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <span
                      className="text-xs font-medium mt-0.5"
                      style={{ color: theme.textMuted }}
                    >
                      {balloon.label}
                    </span>
                  </motion.button>
                ) : (
                  <motion.button
                    key="popped-heart"
                    type="button"
                    onClick={() => setActiveWish(balloon)}
                    aria-label={`Read popped wish from ${balloon.label}`}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="min-h-[118px] w-full rounded-2xl border p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-colors"
                    style={{
                      borderColor:
                        activeWish?.id === balloon.id ? theme.accent : theme.borderSubtle,
                      backgroundColor:
                        activeWish?.id === balloon.id ? theme.accentSoft : 'transparent',
                    }}
                  >
                    <Heart
                      className="w-5 h-5 mb-1.5 fill-current"
                      style={{ color: balloon.color }}
                    />
                    <span className="text-xs font-semibold" style={{ color: theme.textPrimary }}>
                      {balloon.label}
                    </span>
                    <span className="text-[11px] mt-0.5" style={{ color: theme.textMuted }}>
                      Popped
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Revealed popup wish card */}
      <AnimatePresence mode="wait">
        {activeWish && (
          <motion.div
            key={activeWish.id}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="mt-6 rounded-2xl border p-4 sm:p-5 flex items-start gap-3"
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
            }}
            role="status"
          >
            <Heart
              className="w-5 h-5 shrink-0 mt-0.5 fill-current"
              style={{ color: activeWish.color }}
            />
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: theme.accent }}>
                {activeWish.label}
              </p>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.textPrimary }}>
                {activeWish.wish}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
