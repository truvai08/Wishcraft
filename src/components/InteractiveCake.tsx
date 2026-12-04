import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, RotateCcw, Wind } from 'lucide-react';
import type { ThemeTokens } from '../types/surprise.ts';
import { audioEngine } from '../utils/audioEngine.ts';

interface InteractiveCakeProps {
  recipientName: string;
  cakeMessage: string;
  candleCount: number;
  theme: ThemeTokens;
  compact?: boolean;
}

export function InteractiveCake({
  recipientName,
  cakeMessage,
  candleCount,
  theme,
  compact = false,
}: InteractiveCakeProps) {
  const safeCount = Math.min(9, Math.max(1, candleCount));
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: safeCount }, () => true)
  );
  const [wishGranted, setWishGranted] = useState(false);

  useEffect(() => {
    setLitCandles(Array.from({ length: safeCount }, () => true));
    setWishGranted(false);
  }, [safeCount]);

  const litRemaining = litCandles.filter(Boolean).length;

  const extinguishSingle = (idx: number) => {
    if (!litCandles[idx]) return;
    audioEngine.playCandleBlow();
    const next = [...litCandles];
    next[idx] = false;
    setLitCandles(next);
    if (next.every((c) => !c)) {
      setWishGranted(true);
      audioEngine.playCelebrationChime();
    }
  };

  const blowAllCandles = () => {
    if (litRemaining === 0) return;
    audioEngine.playCandleBlow();
    setLitCandles(Array.from({ length: safeCount }, () => false));
    setWishGranted(true);
    window.setTimeout(() => {
      audioEngine.playCelebrationChime();
    }, 180);
  };

  const relightCandles = () => {
    setLitCandles(Array.from({ length: safeCount }, () => true));
    setWishGranted(false);
  };

  return (
    <section
      aria-label="Interactive birthday cake"
      className={`rounded-3xl border text-center backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
      style={{
        backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}EA`,
        borderColor: theme.borderSubtle,
      }}
    >
      <p className="text-xs font-medium mb-1" style={{ color: theme.accent }}>
        Make a Wish
      </p>
      <h3
        className={`font-display font-semibold ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}
        style={{ color: theme.textPrimary }}
      >
        {wishGranted ? `Wish Locked In for ${recipientName}` : `Blow Out the Candles, ${recipientName}`}
      </h3>
      <p className="text-sm max-w-md mx-auto mt-2" style={{ color: theme.textMuted }}>
        {wishGranted
          ? 'May everything you wished for tonight find its way to you this year.'
          : cakeMessage}
      </p>

      {/* Cute celebratory hearts when wish granted */}
      {wishGranted && (
        <div aria-hidden="true" className="relative h-6 mt-2 flex justify-center gap-4">
          {[-2, -1, 0, 1, 2].map((offset) => (
            <motion.span
              key={offset}
              initial={{ opacity: 0, y: 14, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], y: -22, scale: 1.15 }}
              transition={{ duration: 1.4, delay: Math.abs(offset) * 0.1 }}
              className="text-sm"
              style={{ color: offset % 2 === 0 ? theme.secondaryAccent : theme.accent }}
            >
              ♥
            </motion.span>
          ))}
        </div>
      )}

      {/* Cake Visual */}
      <div className="mt-8 mb-6 flex flex-col items-center select-none">
        {/* Candles row */}
        <div className="flex items-end justify-center gap-3 sm:gap-4 mb-[-4px] z-10">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => extinguishSingle(idx)}
              aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
              className="flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-1 pt-2 min-w-[28px]"
            >
              <div className="h-7 flex items-end justify-center">
                <AnimatePresence mode="wait">
                  {isLit ? (
                    <motion.div
                      key="flame"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.2, opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="relative flex flex-col items-center"
                    >
                      <div
                        className="w-3.5 h-5 rounded-full animate-flicker"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 70%, #FFF7D6 0%, #FBBF24 45%, #F97316 100%)',
                          boxShadow: '0 0 14px rgba(251, 191, 36, 0.75)',
                        }}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0.7, y: 0 }}
                      animate={{ opacity: 0, y: -16 }}
                      transition={{ duration: 1.1 }}
                      className={`w-1.5 h-4 rounded-full blur-[1px] ${
                        theme.isLight ? 'bg-stone-500/40' : 'bg-white/30'
                      }`}
                    />
                  )}
                </AnimatePresence>
              </div>
              <span
                className="w-[2px] h-2"
                style={{
                  backgroundColor: theme.isLight ? '#7A5440' : 'rgba(254, 243, 199, 0.75)',
                }}
              />
              <span
                className="w-2.5 h-10 sm:h-12 rounded-t-sm border-b border-black/20"
                style={{
                  background:
                    idx % 2 === 0
                      ? `linear-gradient(180deg, ${theme.multiColors?.[idx % theme.multiColors.length] ?? theme.accent}, ${theme.secondaryAccent})`
                      : `linear-gradient(180deg, #F7F3EC, ${theme.multiColors?.[idx % theme.multiColors.length] ?? theme.accent})`,
                }}
              />
            </button>
          ))}
        </div>

        {/* Top tier */}
        <div
          className={`${compact ? 'w-44 h-12' : 'w-52 sm:w-64 h-14'} rounded-t-2xl relative overflow-hidden border-t border-x border-white/15`}
          style={{
            background: `linear-gradient(180deg, ${theme.secondaryAccent} 0%, #3E2723 45%, #2B1917 100%)`,
          }}
        >
          {/* Frosting scallops */}
          <div className="flex justify-around">
            {Array.from({ length: 6 }).map((_, idx) => (
              <span
                key={idx}
                className="w-8 h-4 rounded-b-full opacity-95"
                style={{ backgroundColor: '#FFF5EB' }}
              />
            ))}
          </div>
        </div>

        {/* Bottom tier with animated name plaque */}
        <div
          className={`${compact ? 'w-56 h-16' : 'w-68 sm:w-80 h-20'} rounded-t-xl rounded-b-lg relative flex items-center justify-center border border-white/15 shadow-xl`}
          style={{
            background: `linear-gradient(180deg, #4A2C2A 0%, #2B1817 100%)`,
          }}
        >
          <div
            className="px-4 py-1.5 rounded-full border text-sm sm:text-base font-display italic font-semibold tracking-wide"
            style={{
              backgroundColor: 'rgba(255, 248, 236, 0.94)',
              borderColor: '#E9C46A',
              color: '#4A2C2A',
            }}
          >
            Happy Birthday, {recipientName}
          </div>
        </div>

        {/* Cake stand */}
        <div
          className={`${compact ? 'w-64' : 'w-76 sm:w-96'} h-3 rounded-full mt-0.5`}
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
            opacity: 0.65,
          }}
        />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {litRemaining > 0 ? (
          <button
            type="button"
            onClick={blowAllCandles}
            className="min-h-[44px] px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
            }}
          >
            <Wind className="w-4 h-4" />
            <span>Blow Out Candles ({litRemaining})</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={relightCandles}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            style={{
              borderColor: theme.borderSubtle,
              color: theme.textPrimary,
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Relight Candles</span>
          </button>
        )}
      </div>

      {litRemaining > 0 && litRemaining < safeCount && (
        <p className="text-xs mt-3 inline-flex items-center gap-1.5" style={{ color: theme.textMuted }}>
          <Flame className="w-3.5 h-3.5" style={{ color: theme.accent }} />
          <span>{litRemaining} candle{litRemaining === 1 ? '' : 's'} still glowing</span>
        </p>
      )}
    </section>
  );
}
