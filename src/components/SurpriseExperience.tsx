import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Gift, Pause, Play, Sparkles } from 'lucide-react';
import type { SurpriseData } from '../types/surprise.ts';
import { computeCountdown, getThemeTokens } from '../utils/surpriseLogic.ts';
import { audioEngine } from '../utils/audioEngine.ts';
import { ThemeBackdrop } from './ThemeBackdrop.tsx';
import { MusicVinylPlayer } from './MusicVinylPlayer.tsx';
import { BalloonPopupStage } from './BalloonPopupStage.tsx';
import { InteractiveCake } from './InteractiveCake.tsx';
import { PhotoGallery } from './PhotoGallery.tsx';
import { NotesAndMessages } from './NotesAndMessages.tsx';

interface SurpriseExperienceProps {
  surprise: SurpriseData;
  embedded?: boolean;
  skipCurtain?: boolean;
  onBackToStudio?: () => void;
  onAddWish?: (author: string, message: string) => Promise<void>;
}

export function SurpriseExperience({
  surprise,
  embedded = false,
  skipCurtain = false,
  onBackToStudio,
  onAddWish,
}: SurpriseExperienceProps) {
  const theme = getThemeTokens(surprise.theme);
  const [opened, setOpened] = useState(embedded || skipCurtain);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(surprise.birthdayDate)
  );
  const [localWishes, setLocalWishes] = useState(surprise.wishes);

  useEffect(() => {
    setLocalWishes(surprise.wishes);
  }, [surprise.wishes]);

  useEffect(() => {
    setCountdown(computeCountdown(surprise.birthdayDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(surprise.birthdayDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [surprise.birthdayDate]);

  useEffect(() => {
    return () => {
      audioEngine.stopBuiltinTrack();
    };
  }, []);

  const handleOpenGift = () => {
    audioEngine.playCelebrationChime();
    setOpened(true);
    if (surprise.music.sourceType === 'builtin' || surprise.music.audioUrl) {
      setIsPlayingMusic(true);
    }
  };

  const handleAddWish = async (author: string, message: string) => {
    if (onAddWish) {
      await onAddWish(author, message);
      return;
    }
    setLocalWishes((prev) => [
      {
        id: `local-${Date.now()}`,
        author,
        message,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  // Animated name characters
  const nameChars = Array.from(surprise.recipientName || 'Friend');

  if (!opened) {
    const ribbonColors = theme.multiColors ?? [theme.accent, theme.secondaryAccent];
    return (
      <div
        className="relative min-h-screen flex items-center justify-center p-5 sm:p-8 overflow-hidden"
        style={{ color: theme.textPrimary }}
      >
        <ThemeBackdrop theme={theme} heroEntrance />
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          className="relative z-10 max-w-md w-full rounded-[2rem] border overflow-hidden text-center shadow-2xl backdrop-blur-md"
          style={{
            backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.90)' : `${theme.bgSurface}F2`,
            borderColor: theme.borderSubtle,
          }}
        >
          {/* Unique Multi-Color Top Ribbon */}
          <div
            aria-hidden="true"
            className="h-2 w-full"
            style={{
              background: `linear-gradient(90deg, ${ribbonColors.join(', ')})`,
            }}
          />

          <div className="p-7 sm:p-10">
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center border shadow-md"
              style={{
                background: `linear-gradient(135deg, ${ribbonColors[0]}26, ${ribbonColors[2 % ribbonColors.length]}26)`,
                borderColor: theme.accent,
                color: theme.accent,
              }}
            >
              <Gift className="w-8 h-8" />
            </motion.div>

            {/* Colorful decorative dots */}
            <div aria-hidden="true" className="flex items-center justify-center gap-1.5 mb-3">
              {ribbonColors.slice(0, 5).map((col, idx) => (
                <span
                  key={idx}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: col }}
                />
              ))}
            </div>

            <p className="text-xs font-semibold tracking-wide mb-2" style={{ color: theme.accent }}>
              {surprise.relationshipTag}
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl font-semibold leading-tight"
              style={{ color: theme.textPrimary }}
            >
              For <span className="italic">{surprise.recipientName}</span>
            </h1>
            <p className="text-sm mt-3 leading-relaxed" style={{ color: theme.textMuted }}>
              {surprise.senderName} prepared a birthday surprise with music, memories, love heart balloons, and a candlelit wish.
            </p>

            <button
              type="button"
              onClick={handleOpenGift}
              className="mt-7 w-full min-h-[48px] px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] cursor-pointer shadow-lg"
              style={{
                background: theme.isLight
                  ? `linear-gradient(135deg, ${ribbonColors[0]}, ${ribbonColors[1 % ribbonColors.length]})`
                  : theme.accent,
                color: theme.accentText,
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span>Open Your Birthday Surprise</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${embedded ? 'min-h-full rounded-[2rem] overflow-hidden' : 'min-h-screen pb-24'}`}
      style={{ color: theme.textPrimary }}
      data-testid={embedded ? 'embedded-surprise-preview' : 'fullscreen-surprise'}
    >
      <ThemeBackdrop theme={theme} contained={embedded} />

      {/* Top minimal bar for fullscreen view */}
      {!embedded && onBackToStudio && (
        <header
          className="sticky top-0 z-30 backdrop-blur-md border-b px-4 sm:px-8 h-14 flex items-center justify-between"
          style={{
            backgroundColor: `${theme.bgCanvas}CC`,
            borderColor: theme.borderSubtle,
          }}
        >
          <button
            type="button"
            onClick={onBackToStudio}
            className="min-h-[40px] px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-80 cursor-pointer whitespace-nowrap"
            style={{ color: theme.textPrimary }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Create Your Own</span>
          </button>

          <span className="font-display italic text-lg truncate px-2" style={{ color: theme.accent }}>
            For {surprise.recipientName}
          </span>

          <button
            type="button"
            onClick={() => setIsPlayingMusic((prev) => !prev)}
            aria-label={isPlayingMusic ? 'Pause birthday song' : 'Play birthday song'}
            className="min-h-[40px] px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            style={{
              borderColor: theme.borderSubtle,
              color: theme.textPrimary,
            }}
          >
            {isPlayingMusic ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlayingMusic ? 'Playing' : 'Music'}</span>
          </button>
        </header>
      )}

      {/* Main Content */}
      <main
        className={`relative z-10 mx-auto ${
          embedded ? 'px-4 py-6 space-y-6' : 'max-w-4xl px-4 sm:px-6 pt-8 sm:pt-12 space-y-8 sm:space-y-10'
        }`}
      >
        {/* Hero Card with Portrait & Animated Name */}
        <section
          aria-label="Birthday hero celebration"
          className="relative rounded-3xl overflow-hidden border shadow-2xl"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div className={`relative w-full ${embedded ? 'aspect-[4/4.6]' : 'aspect-[4/4.8] sm:aspect-[16/10]'}`}>
            <img
              src={surprise.heroPhotoUrl}
              alt={`${surprise.recipientName} celebration portrait`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div
              className="absolute inset-0"
              style={{
                background: theme.isLight
                  ? `linear-gradient(180deg, ${theme.bgCanvas}00 0%, ${theme.bgCanvas}4D 34%, ${theme.bgCanvas}E8 56%, ${theme.bgCanvas} 82%)`
                  : `linear-gradient(180deg, rgba(10,9,20,0.08) 0%, rgba(10,9,20,0.62) 52%, ${theme.bgCanvas} 100%)`,
              }}
            />

            <div className={`absolute inset-x-0 bottom-0 flex flex-col items-center text-center ${embedded ? 'p-5' : 'p-6 sm:p-10'}`}>
              <span
                className="text-xs font-medium tracking-wide mb-2"
                style={{ color: theme.accent }}
              >
                {surprise.relationshipTag}
              </span>

              <h1
                className={`font-display italic font-semibold leading-tight text-balance ${
                  embedded ? 'text-3xl' : 'text-4xl sm:text-6xl'
                }`}
                style={{ color: theme.textPrimary }}
              >
                {surprise.heroHeadline}
              </h1>

              {/* Staggered Name Animation */}
              <div
                aria-label={surprise.recipientName}
                className={`mt-1 flex flex-wrap justify-center font-display font-bold tracking-tight ${
                  embedded ? 'text-4xl' : 'text-5xl sm:text-7xl'
                }`}
                style={{ color: theme.accent }}
              >
                {nameChars.map((ch, idx) => (
                  <motion.span
                    key={`${ch}-${idx}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 * idx,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={ch === ' ' ? 'w-3' : 'inline-block'}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </div>

              <p
                className={`mt-3 max-w-xl leading-relaxed ${embedded ? 'text-xs' : 'text-sm sm:text-base'}`}
                style={{ color: theme.textMuted }}
              >
                {surprise.heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Birthday Countdown Strip */}
        <section
          aria-label="Birthday countdown"
          className={`rounded-3xl border text-center backdrop-blur-md shadow-sm ${embedded ? 'p-4' : 'p-6'}`}
          style={{
            backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}EB`,
            borderColor: theme.borderSubtle,
          }}
        >
          <p className="text-xs font-medium mb-3" style={{ color: theme.accent }}>
            {countdown.isBirthdayToday
              ? `Today is ${surprise.recipientName}'s Birthday`
              : countdown.isPast
              ? `Celebrating ${surprise.recipientName}'s Milestone`
              : 'Countdown to the Big Day'}
          </p>

          {countdown.isBirthdayToday ? (
            <p className="font-display italic text-2xl sm:text-3xl" style={{ color: theme.textPrimary }}>
              It is officially your day—celebrate loud!
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit, idx) => (
                <div
                  key={unit.label}
                  className="rounded-xl border py-2.5 px-2"
                  style={{
                    backgroundColor: theme.isLight ? 'rgba(255, 255, 255, 0.78)' : theme.bgCanvas,
                    borderColor: theme.isLight
                      ? `${(theme.multiColors?.[idx % theme.multiColors.length] ?? theme.accent)}55`
                      : theme.borderSubtle,
                  }}
                >
                  <div
                    className={`font-mono-num font-semibold ${embedded ? 'text-lg' : 'text-2xl sm:text-3xl'}`}
                    style={{ color: theme.textPrimary }}
                  >
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: theme.textMuted }}>
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Favorite Music Vinyl Player */}
        <MusicVinylPlayer
          music={surprise.music}
          albumArtUrl={surprise.heroPhotoUrl}
          theme={theme}
          isPlaying={isPlayingMusic}
          onTogglePlay={setIsPlayingMusic}
          compact={embedded}
        />

        {/* Interactive Balloon Popup */}
        <BalloonPopupStage
          balloons={surprise.balloons}
          theme={theme}
          compact={embedded}
        />

        {/* Interactive Birthday Cake */}
        <InteractiveCake
          recipientName={surprise.recipientName}
          cakeMessage={surprise.cakeMessage}
          candleCount={surprise.candleCount}
          theme={theme}
          compact={embedded}
        />

        {/* Photo Gallery */}
        <PhotoGallery
          photos={surprise.gallery}
          theme={theme}
          compact={embedded}
        />

        {/* Letter, Open-When Envelopes, Secret Message & Wishes */}
        <NotesAndMessages
          letterTitle={surprise.letterTitle}
          letterPages={surprise.letterPages}
          senderName={surprise.senderName}
          comfortNotes={surprise.comfortNotes}
          secretMessage={surprise.secretMessage}
          wishes={localWishes}
          onAddWish={handleAddWish}
          theme={theme}
          compact={embedded}
        />

        {/* Quiet Sign-off */}
        <footer className="text-center py-4 text-xs" style={{ color: theme.textMuted }}>
          Crafted with care by {surprise.senderName} for {surprise.recipientName}
        </footer>
      </main>
    </div>
  );
}
