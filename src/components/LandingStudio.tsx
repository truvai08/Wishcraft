import { useState } from 'react';
import { ArrowDown, ExternalLink, Sparkles } from 'lucide-react';
import type { SurpriseData } from '../types/surprise.ts';
import { THEME_LIST, createDefaultSurprise, getThemeTokens } from '../utils/surpriseLogic.ts';
import { ThemeBackdrop } from './ThemeBackdrop.tsx';
import { SurpriseExperience } from './SurpriseExperience.tsx';
import { StudioBuilder } from './StudioBuilder.tsx';

interface LandingStudioProps {
  onOpenSurprise: (id: string) => void;
}

export function LandingStudio({ onOpenSurprise }: LandingStudioProps) {
  const [draft, setDraft] = useState<SurpriseData>(() => createDefaultSurprise());
  const activeTheme = getThemeTokens(draft.theme);

  const features = [
    {
      title: 'Animated Name Reveal',
      desc: 'Their name cascades onto the screen with warm editorial serif motion and a bespoke cover portrait.',
    },
    {
      title: 'Favorite Song Vinyl Player',
      desc: 'Upload an MP3, paste a YouTube song link, or pick a built-in celebratory melody with a spinning vinyl record.',
    },
    {
      title: 'Balloon Popup Wishes',
      desc: 'Floating balloons they tap to pop—each one bursts with sound and reveals a personal birthday wish.',
    },
    {
      title: 'Interactive Candle Cake',
      desc: 'A tiered cake inscribed with their name where every flickering candle can be tapped or blown out.',
    },
    {
      title: 'Memory Photo Gallery',
      desc: 'Upload favorite snapshots with dates and captions, complete with a smooth fullscreen lightbox.',
    },
    {
      title: 'Private Link & QR Code',
      desc: 'Generate a permanent shareable link in one click—ready for WhatsApp, text, or a printed card QR code.',
    },
  ];

  const isLight = activeTheme.isLight;
  const dividerCls = isLight ? 'border-[#DFCEB8]' : 'border-white/10';
  const surfaceCls = isLight
    ? 'border-[#DFCEB8] bg-[#FFFBF4]/88 backdrop-blur-md shadow-sm'
    : 'border-white/10 bg-[#131124]/80';

  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: activeTheme.bgCanvas, color: activeTheme.textPrimary }}
    >
      <ThemeBackdrop theme={activeTheme} />

      {/* 3-Zone Top Bar */}
      <header
        className={`relative z-20 border-b backdrop-blur-md ${dividerCls}`}
        style={{
          backgroundColor: isLight ? 'rgba(245, 236, 224, 0.80)' : 'rgba(0, 0, 0, 0.22)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 md:gap-8">
          <a
            href="/"
            className="inline-flex items-baseline gap-1.5 sm:gap-2 whitespace-nowrap shrink-0"
            style={{ color: activeTheme.textPrimary }}
          >
            <span className="font-display text-2xl font-bold tracking-tight">
              Wishcraft
            </span>
            <span className="font-sans text-[10px] sm:text-[11px] font-normal tracking-normal opacity-45">
              made by Vaibhavan
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
            style={{ color: activeTheme.textMuted }}
          >
            <a
              href="#live-demo"
              className="hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              Live Demo
            </a>
            <a
              href="#features"
              className="hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#create"
              className="hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              Customize
            </a>
            <a
              href="#steps"
              className="hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
          </nav>

          <a
            href="#create"
            className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center hover:brightness-105 transition whitespace-nowrap shrink-0 shadow-sm"
            style={{ backgroundColor: activeTheme.accent, color: activeTheme.accentText }}
          >
            Create Surprise
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
          <p className="text-xs font-semibold tracking-wide mb-4" style={{ color: activeTheme.accent }}>
            Interactive Birthday Surprise Pages · Shareable Link & QR
          </p>
          <h1
            className="font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.04] text-balance max-w-3xl mx-auto"
            style={{ color: activeTheme.textPrimary }}
          >
            A birthday gift website{' '}
            <span className="italic" style={{ color: activeTheme.accent }}>
              made just for him
            </span>
          </h1>
          <p
            className="mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: activeTheme.textMuted }}
          >
            Skip generic greeting cards. Build a personal mobile-first birthday experience with an animated name reveal, photo gallery, love heart balloons, candle-blowing cake, favorite music, and heartfelt notes—then send one cute link.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#create"
              className="min-h-[48px] px-7 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:brightness-105 transition whitespace-nowrap shadow-md"
              style={{ backgroundColor: activeTheme.accent, color: activeTheme.accentText }}
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Birthday Surprise</span>
            </a>
            <a
              href="#live-demo"
              className={`min-h-[48px] px-6 py-3 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition whitespace-nowrap ${
                isLight
                  ? 'border-[#CFB89B] bg-white/65 hover:bg-white'
                  : 'border-white/20 hover:bg-white/5'
              }`}
              style={{ color: activeTheme.textPrimary }}
            >
              <span>Try Live Demo</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          <div className={`mt-12 grid grid-cols-3 gap-4 max-w-xl mx-auto pt-8 border-t ${dividerCls}`}>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: activeTheme.textPrimary }}>
                {THEME_LIST.length}
              </p>
              <p className="text-xs mt-1" style={{ color: activeTheme.textMuted }}>
                Curated Themes
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: activeTheme.textPrimary }}>
                Instant
              </p>
              <p className="text-xs mt-1" style={{ color: activeTheme.textMuted }}>
                Shareable Link + QR
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: activeTheme.textPrimary }}>
                Mobile
              </p>
              <p className="text-xs mt-1" style={{ color: activeTheme.textMuted }}>
                Smooth Touch Transitions
              </p>
            </div>
          </div>
        </section>

        {/* Live Demo Split (Reference-matched section) */}
        <section
          id="live-demo"
          className={`max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 border-t ${dividerCls}`}
        >
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            {/* Left Info & Theme Selector */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold mb-2" style={{ color: activeTheme.accent }}>
                  Live Demo
                </p>
                <h2
                  className="font-display italic text-4xl sm:text-5xl font-semibold"
                  style={{ color: activeTheme.textPrimary }}
                >
                  Try it right here
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: activeTheme.textMuted }}>
                  Scroll inside the phone preview to pop love heart balloons, blow out cake candles, flip through the floating letter, and switch themes to watch the mood transform live.
                </p>
              </div>

              {/* Active Theme Card */}
              <div
                className="rounded-2xl border p-5 backdrop-blur-md shadow-sm"
                style={{
                  backgroundColor: isLight ? 'rgba(255, 251, 244, 0.90)' : activeTheme.bgSurface,
                  borderColor: activeTheme.borderSubtle,
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: activeTheme.swatchPrimary }}
                  />
                  <p className="text-base font-semibold" style={{ color: activeTheme.textPrimary }}>
                    {activeTheme.name}
                  </p>
                </div>
                <p className="text-sm mt-1.5" style={{ color: activeTheme.textMuted }}>
                  {activeTheme.subtitle}
                </p>
                <p className="text-xs mt-2" style={{ color: activeTheme.textMuted }}>
                  Best for: {activeTheme.bestFor}
                </p>
              </div>

              {/* Theme Picker Radio Group */}
              <div role="radiogroup" aria-label="Preview theme" className="flex flex-wrap gap-2">
                {THEME_LIST.map((item) => {
                  const selected = draft.theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setDraft((prev) => ({ ...prev, theme: item.id }))}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
                        selected
                          ? isLight
                            ? 'border-[#C94D68] bg-[#C94D68]/12 text-[#2D1E18]'
                            : 'border-[#E9C46A] bg-[#E9C46A]/15 text-white'
                          : isLight
                          ? 'border-[#DFCEB8] bg-white/75 text-[#6E554B] hover:text-[#2D1E18]'
                          : 'border-white/15 bg-black/25 text-[#B4AEC7] hover:text-white'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.swatchPrimary }}
                      />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#create"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:brightness-105 transition whitespace-nowrap shadow-sm"
                  style={{ backgroundColor: activeTheme.accent, color: activeTheme.accentText }}
                >
                  Customize in {activeTheme.name}
                </a>
                <button
                  type="button"
                  onClick={() => onOpenSurprise('demo')}
                  className={`min-h-[44px] px-5 py-2.5 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
                    isLight
                      ? 'border-[#CFB89B] bg-white/70 hover:bg-white'
                      : 'border-white/20 hover:bg-white/5'
                  }`}
                  style={{ color: activeTheme.textPrimary }}
                >
                  <span>Open Fullscreen Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Interactive Phone Frame */}
            <div className="lg:col-span-7 flex justify-center">
              <div
                aria-label="Interactive birthday phone preview"
                className={`w-full max-w-[390px] h-[720px] rounded-[2.6rem] border-[6px] shadow-2xl overflow-hidden flex flex-col ${
                  isLight ? 'border-[#3C2B23] bg-[#F5ECE0]' : 'border-[#26233B] bg-[#090812]'
                }`}
              >
                {/* Phone notch bar */}
                <div
                  className={`h-7 flex items-center justify-center shrink-0 ${
                    isLight ? 'bg-[#3C2B23]' : 'bg-black/80'
                  }`}
                >
                  <div className="w-20 h-3.5 rounded-full bg-black/40" />
                </div>
                <div className="flex-1 overflow-y-auto preview-scroll">
                  <SurpriseExperience surprise={draft} embedded skipCurtain />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Inside */}
        <section
          id="features"
          className={`max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 border-t ${dividerCls}`}
        >
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold mb-2" style={{ color: activeTheme.accent }}>
              Inside Every Link
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold" style={{ color: activeTheme.textPrimary }}>
              Everything to make him smile
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat, idx) => (
              <div
                key={feat.title}
                className={`rounded-2xl border p-6 ${surfaceCls}`}
              >
                <p
                  className="font-mono-num text-xs font-semibold mb-2"
                  style={{
                    color: activeTheme.multiColors?.[idx % activeTheme.multiColors.length] ?? activeTheme.accent,
                  }}
                >
                  0{idx + 1}.
                </p>
                <h3 className="text-lg font-semibold" style={{ color: activeTheme.textPrimary }}>
                  {feat.title}
                </h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: activeTheme.textMuted }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Studio Builder + Live Synced Preview */}
        <section
          id="create"
          className={`max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 border-t ${dividerCls}`}
        >
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <StudioBuilder
                draft={draft}
                onChange={setDraft}
                onOpenGeneratedLink={onOpenSurprise}
              />
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-6 flex flex-col items-center">
              <div className="w-full max-w-[380px] flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-medium" style={{ color: activeTheme.textMuted }}>
                  Live Mobile Preview
                </span>
                <span className="text-xs font-semibold" style={{ color: activeTheme.accent }}>
                  {activeTheme.name}
                </span>
              </div>

              <div
                className={`w-full max-w-[380px] h-[680px] rounded-[2.4rem] border-[6px] shadow-2xl overflow-hidden flex flex-col ${
                  isLight ? 'border-[#3C2B23] bg-[#F5ECE0]' : 'border-[#26233B] bg-[#090812]'
                }`}
              >
                <div
                  className={`h-6 flex items-center justify-center shrink-0 ${
                    isLight ? 'bg-[#3C2B23]' : 'bg-black/80'
                  }`}
                >
                  <div className="w-16 h-3 rounded-full bg-black/40" />
                </div>
                <div className="flex-1 overflow-y-auto preview-scroll">
                  <SurpriseExperience surprise={draft} embedded skipCurtain />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple 3-Step Guide */}
        <section
          id="steps"
          className={`max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 border-t ${dividerCls}`}
        >
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Personalize in minutes',
                body: 'Add his name, upload favorite memories, choose a song or YouTube link, and write notes.',
              },
              {
                num: '02',
                title: 'Generate your private link',
                body: 'Click Generate Surprise Link to save his page and get a ready-to-send URL and QR code.',
              },
              {
                num: '03',
                title: 'Send & celebrate together',
                body: 'Share on WhatsApp at midnight and watch him pop balloons, blow candles, and read your letter.',
              },
            ].map((step, idx) => (
              <div
                key={step.num}
                className={`rounded-2xl border p-6 ${surfaceCls}`}
              >
                <span
                  className="font-mono-num text-xs font-semibold"
                  style={{
                    color: activeTheme.multiColors?.[idx % activeTheme.multiColors.length] ?? activeTheme.accent,
                  }}
                >
                  {step.num}
                </span>
                <h3 className="text-lg font-semibold mt-2" style={{ color: activeTheme.textPrimary }}>
                  {step.title}
                </h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: activeTheme.textMuted }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={`relative z-10 border-t py-8 px-4 text-center text-xs ${dividerCls}`} style={{ color: activeTheme.textMuted }}>
        Wishcraft <span className="text-[11px] opacity-55">made by Vaibhavan</span> · Crafted for unforgettable birthday surprises
      </footer>
    </div>
  );
}
