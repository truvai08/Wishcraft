import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Heart,
  ImagePlus,
  Link2,
  MessageSquareHeart,
  Music,
  Plus,
  Share2,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  BuiltinTrackId,
  MusicSourceType,
  SurpriseData,
  ThemeId,
  ValidationErrors,
} from '../types/surprise.ts';
import {
  BUILTIN_TRACKS,
  THEME_LIST,
  buildShareUrl,
  buildWhatsAppShareUrl,
  getThemeTokens,
  isPublicHttpsUrl,
  makeCuteSlug,
  pickPreferredShareUrl,
  sanitizeSlug,
  validateSurpriseInput,
} from '../utils/surpriseLogic.ts';

interface StudioBuilderProps {
  draft: SurpriseData;
  onChange: (next: SurpriseData) => void;
  onOpenGeneratedLink: (id: string) => void;
}

type BuilderTab = 'basics' | 'music' | 'photos' | 'balloons' | 'notes';

const BALLOON_PALETTE = [
  '#D95F76',
  '#5C947B',
  '#DF9D38',
  '#8E74BA',
  '#5699B8',
  '#E88565',
];

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1080;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(String(reader.result));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function StudioBuilder({
  draft,
  onChange,
  onOpenGeneratedLink,
}: StudioBuilderProps) {
  const [activeTab, setActiveTab] = useState<BuilderTab>('basics');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedId, setGeneratedId] = useState<string | null>(null);
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [isShortening, setIsShortening] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const shareUrl = generatedId
    ? buildShareUrl(window.location.origin, generatedId)
    : '';
  const effectiveShareUrl = shareUrl ? pickPreferredShareUrl(shareUrl, shortUrl) : '';

  useEffect(() => {
    setShortUrl(null);
    if (!shareUrl || !isPublicHttpsUrl(shareUrl)) {
      setIsShortening(false);
      return;
    }

    let cancelled = false;
    setIsShortening(true);
    fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: shareUrl }),
    })
      .then((res) => (res.ok ? res.json() : { shortUrl: null }))
      .then((data) => {
        if (!cancelled && typeof data?.shortUrl === 'string' && data.shortUrl.length > 0) {
          setShortUrl(data.shortUrl);
        }
      })
      .catch(() => {
        // Keep full shareUrl on fallback
      })
      .finally(() => {
        if (!cancelled) {
          setIsShortening(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [shareUrl]);

  useEffect(() => {
    if (!effectiveShareUrl) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(effectiveShareUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: '#0A0914',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [effectiveShareUrl]);

  const updateField = <K extends keyof SurpriseData>(key: K, value: SurpriseData[K]) => {
    onChange({ ...draft, [key]: value });
  };

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageFile(file);
    updateField('heroPhotoUrl', dataUrl);
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 6);
    if (files.length === 0) return;
    const uploaded = await Promise.all(
      files.map(async (f, idx) => ({
        id: `g-${Date.now()}-${idx}`,
        url: await compressImageFile(f),
        caption: f.name.replace(/\.[^/.]+$/, ''),
        date: 'Memory',
      }))
    );
    updateField('gallery', [...draft.gallery, ...uploaded].slice(0, 12));
  };

  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange({
        ...draft,
        music: {
          ...draft.music,
          sourceType: 'uploaded',
          audioUrl: String(reader.result),
          trackTitle: file.name.replace(/\.[^/.]+$/, ''),
          artistName: `Chosen by ${draft.senderName || 'You'}`,
        },
      });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateLink = async () => {
    const validation = validateSurpriseInput(draft);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      if (validation.recipientName || validation.senderName || validation.heroHeadline) {
        setActiveTab('basics');
      } else if (validation.musicUrl) {
        setActiveTab('music');
      }
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/surprises', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors(result.errors ?? { general: result.error || 'Could not generate link.' });
        return;
      }
      setGeneratedId(result.id);
      setCopied(false);
    } catch {
      setErrors({ general: 'Network error while saving your surprise link.' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!effectiveShareUrl) return;
    try {
      await navigator.clipboard.writeText(effectiveShareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const tabs: { id: BuilderTab; label: string }[] = [
    { id: 'basics', label: 'Basics & Theme' },
    { id: 'music', label: 'Favorite Music' },
    { id: 'photos', label: 'Photos' },
    { id: 'balloons', label: 'Balloons & Cake' },
    { id: 'notes', label: 'Notes & Letter' },
  ];

  const activeTheme = getThemeTokens(draft.theme);
  const isLight = activeTheme.isLight;
  const inputCls = isLight
    ? 'border-[#D9C7B0] bg-white/85 text-[#2D1E18] placeholder-[#9D8576] focus:ring-[#C94D68]/35'
    : 'border-white/15 bg-black/30 text-white placeholder-[#8D86A3] focus:ring-[#E9C46A]/50';
  const labelCls = isLight ? 'text-[#6E554B]' : 'text-[#B4AEC7]';
  const cardCls = isLight ? 'border-[#DFCEB8] bg-[#FAF2E6]/85' : 'border-white/10 bg-black/20';

  return (
    <div
      className={`rounded-3xl border p-5 sm:p-7 backdrop-blur-md shadow-sm ${
        isLight
          ? 'border-[#DFCEB8] bg-[#FFFBF4]/92 text-[#2D1E18]'
          : 'border-white/10 bg-[#121022]/95 text-[#F7F3EC]'
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-4 pb-5 border-b ${
          isLight ? 'border-[#E6D7C4]' : 'border-white/10'
        }`}
      >
        <div>
          <p className="text-xs font-medium mb-1" style={{ color: activeTheme.accent }}>
            Personalization Studio
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            Customize every detail
          </h2>
        </div>

        <button
          type="button"
          onClick={handleGenerateLink}
          disabled={isGenerating}
          className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:brightness-105 transition cursor-pointer disabled:opacity-60 whitespace-nowrap shadow-sm"
          style={{
            backgroundColor: activeTheme.accent,
            color: activeTheme.accentText,
          }}
        >
          <Link2 className="w-4 h-4" />
          <span>{isGenerating ? 'Generating Link...' : 'Generate Surprise Link'}</span>
        </button>
      </div>

      {/* Section tabs */}
      <div
        role="tablist"
        aria-label="Builder sections"
        className={`flex flex-wrap gap-1.5 p-1.5 rounded-xl mt-5 ${
          isLight ? 'bg-[#EFE3D2]' : 'bg-black/30'
        }`}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? ''
                  : isLight
                  ? 'text-[#6E554B] hover:text-[#2D1E18]'
                  : 'text-[#B4AEC7] hover:text-white'
              }`}
              style={
                isActive
                  ? { backgroundColor: activeTheme.accent, color: activeTheme.accentText }
                  : undefined
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {errors.general && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
        >
          {errors.general}
        </div>
      )}

      {/* Tab Content */}
      <div className="mt-6 space-y-5">
        {activeTab === 'basics' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="recipient-name" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Birthday Person’s Name
                </label>
                <input
                  id="recipient-name"
                  type="text"
                  value={draft.recipientName}
                  onChange={(e) => updateField('recipientName', e.target.value)}
                  placeholder="e.g. Aarav"
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                />
                {errors.recipientName && (
                  <p className={`text-xs mt-1 ${isLight ? 'text-rose-700' : 'text-rose-300'}`} role="alert">
                    {errors.recipientName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="sender-name" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Your Name (From)
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={draft.senderName}
                  onChange={(e) => updateField('senderName', e.target.value)}
                  placeholder="e.g. Meera"
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                />
                {errors.senderName && (
                  <p className={`text-xs mt-1 ${isLight ? 'text-rose-700' : 'text-rose-300'}`} role="alert">
                    {errors.senderName}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="hero-headline" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Hero Headline
                </label>
                <input
                  id="hero-headline"
                  type="text"
                  value={draft.heroHeadline}
                  onChange={(e) => updateField('heroHeadline', e.target.value)}
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                />
              </div>

              <div>
                <label htmlFor="birthday-date" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Birthday Date (for Countdown)
                </label>
                <input
                  id="birthday-date"
                  type="date"
                  value={draft.birthdayDate}
                  onChange={(e) => updateField('birthdayDate', e.target.value)}
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="relationship-tag" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                Dedication Line
              </label>
              <input
                id="relationship-tag"
                type="text"
                value={draft.relationshipTag}
                onChange={(e) => updateField('relationshipTag', e.target.value)}
                className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
              />
            </div>

            <div>
              <label htmlFor="hero-subtitle" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                Opening Message
              </label>
              <textarea
                id="hero-subtitle"
                rows={2}
                value={draft.heroSubtitle}
                onChange={(e) => updateField('heroSubtitle', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
              />
            </div>

            {/* Theme selector */}
            <div>
              <p className={`text-xs font-medium mb-2 ${labelCls}`}>Color Theme</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {THEME_LIST.map((themeItem) => {
                  const selected = draft.theme === themeItem.id;
                  return (
                    <button
                      key={themeItem.id}
                      type="button"
                      onClick={() => updateField('theme', themeItem.id as ThemeId)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                        selected
                          ? isLight
                            ? 'border-[#C94D68] bg-[#C94D68]/10 text-[#2D1E18]'
                            : 'border-[#E9C46A] bg-[#E9C46A]/15 text-white'
                          : isLight
                          ? 'border-[#DFCEB8] bg-white/75 text-[#6E554B] hover:border-[#C2A98E]'
                          : 'border-white/10 bg-black/20 text-[#B4AEC7] hover:border-white/25'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                        style={{
                          background: `linear-gradient(135deg, ${themeItem.swatchPrimary}, ${themeItem.swatchSecondary})`,
                        }}
                      />
                      <span className="text-xs font-medium truncate">{themeItem.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cute short link handle & optional passcode */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="custom-slug" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Cute Link Name (optional)
                </label>
                <div
                  className={`flex items-center rounded-xl border overflow-hidden focus-within:ring-2 ${
                    isLight
                      ? 'border-[#D9C7B0] bg-white/85 focus-within:ring-[#C94D68]/35'
                      : 'border-white/15 bg-black/30 focus-within:ring-[#E9C46A]/50'
                  }`}
                >
                  <span
                    className="pl-3.5 pr-1 text-xs font-semibold shrink-0"
                    style={{ color: activeTheme.accent }}
                  >
                    /for/
                  </span>
                  <input
                    id="custom-slug"
                    type="text"
                    value={draft.customSlug ?? ''}
                    onChange={(e) => updateField('customSlug', sanitizeSlug(e.target.value))}
                    placeholder={makeCuteSlug(draft.recipientName || 'aarav')}
                    className={`w-full min-h-[44px] pr-3 bg-transparent text-sm focus:outline-none ${
                      isLight ? 'text-[#2D1E18] placeholder-[#9D8576]' : 'text-white'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="gift-passcode" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Optional Secret Passcode
                </label>
                <input
                  id="gift-passcode"
                  type="text"
                  value={draft.passcode ?? ''}
                  onChange={(e) => updateField('passcode', e.target.value)}
                  placeholder="Leave blank for instant open"
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                />
              </div>
            </div>

            <div>
              <p className={`text-xs font-medium mb-1.5 ${labelCls}`}>Cover Portrait Photo</p>
              <label
                className={`min-h-[44px] px-4 py-2 rounded-xl border border-dashed text-xs font-medium inline-flex items-center gap-2 cursor-pointer w-full justify-center ${
                  isLight
                    ? 'border-[#C9B193] bg-[#FAF2E6] hover:bg-[#F3E6D3] text-[#2D1E18]'
                    : 'border-white/25 bg-black/20 hover:bg-black/35 text-white'
                }`}
              >
                <Upload className="w-4 h-4" style={{ color: activeTheme.accent }} />
                <span>Upload Hero Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeroUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>
        )}

        {activeTab === 'music' && (
          <div className="space-y-5">
            <div>
              <p className={`text-xs font-medium mb-2 ${labelCls}`}>Music Source</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'builtin', label: 'Built-in Melody' },
                    { id: 'youtube', label: 'YouTube Song' },
                    { id: 'uploaded', label: 'Upload MP3 / Audio' },
                  ] as { id: MusicSourceType; label: string }[]
                ).map((opt) => {
                  const selected =
                    draft.music.sourceType === opt.id ||
                    (opt.id === 'uploaded' && draft.music.sourceType === 'audio-url');
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...draft,
                          music: { ...draft.music, sourceType: opt.id },
                        })
                      }
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer transition ${
                        selected
                          ? isLight
                            ? 'border-[#C94D68] bg-[#C94D68]/10 text-[#2D1E18]'
                            : 'border-[#E9C46A] bg-[#E9C46A]/15 text-white'
                          : isLight
                          ? 'border-[#DFCEB8] bg-white/75 text-[#6E554B]'
                          : 'border-white/10 bg-black/20 text-[#B4AEC7]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {draft.music.sourceType === 'builtin' && (
              <div className="grid gap-2.5 sm:grid-cols-3">
                {Object.values(BUILTIN_TRACKS).map((track) => {
                  const active = draft.music.builtinTrackId === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...draft,
                          music: {
                            ...draft.music,
                            sourceType: 'builtin',
                            builtinTrackId: track.id as BuiltinTrackId,
                            trackTitle: track.title,
                            artistName: track.artist,
                          },
                        })
                      }
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition ${
                        active
                          ? isLight
                            ? 'border-[#C94D68] bg-[#C94D68]/10'
                            : 'border-[#E9C46A] bg-[#E9C46A]/15'
                          : isLight
                          ? 'border-[#DFCEB8] bg-white/75 hover:border-[#C2A98E]'
                          : 'border-white/10 bg-black/20 hover:border-white/25'
                      }`}
                    >
                      <Music className="w-4 h-4 mb-2" style={{ color: activeTheme.accent }} />
                      <p className="text-xs font-semibold">{track.title}</p>
                      <p className={`text-[11px] mt-0.5 ${labelCls}`}>{track.artist}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {draft.music.sourceType === 'youtube' && (
              <div>
                <label htmlFor="youtube-url" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Paste Favorite YouTube Song URL
                </label>
                <input
                  id="youtube-url"
                  type="url"
                  value={draft.music.youtubeUrl}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      music: { ...draft.music, youtubeUrl: e.target.value },
                    })
                  }
                  placeholder="https://www.youtube.com/watch?v=..."
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                />
                {errors.musicUrl && (
                  <p className={`text-xs mt-1 ${isLight ? 'text-rose-700' : 'text-rose-300'}`} role="alert">
                    {errors.musicUrl}
                  </p>
                )}
              </div>
            )}

            {(draft.music.sourceType === 'uploaded' || draft.music.sourceType === 'audio-url') && (
              <div className="space-y-4">
                <label
                  className={`min-h-[48px] px-4 py-3 rounded-xl border border-dashed text-xs font-medium inline-flex items-center gap-2 cursor-pointer w-full justify-center ${
                    isLight
                      ? 'border-[#C9B193] bg-[#FAF2E6] hover:bg-[#F3E6D3] text-[#2D1E18]'
                      : 'border-white/25 bg-black/20 hover:bg-black/35 text-white'
                  }`}
                >
                  <Upload className="w-4 h-4" style={{ color: activeTheme.accent }} />
                  <span>Choose MP3 / M4A / WAV Song File</span>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioFileUpload}
                    className="sr-only"
                  />
                </label>

                <div>
                  <label htmlFor="audio-url" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                    Or paste direct audio file URL (.mp3)
                  </label>
                  <input
                    id="audio-url"
                    type="url"
                    value={draft.music.audioUrl.startsWith('data:') ? '' : draft.music.audioUrl}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        music: {
                          ...draft.music,
                          sourceType: 'audio-url',
                          audioUrl: e.target.value,
                        },
                      })
                    }
                    placeholder="https://example.com/song.mp3"
                    className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${inputCls}`}
                  />
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="track-title" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Song Display Title
                </label>
                <input
                  id="track-title"
                  type="text"
                  value={draft.music.trackTitle}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      music: { ...draft.music, trackTitle: e.target.value },
                    })
                  }
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm ${inputCls}`}
                />
              </div>
              <div>
                <label htmlFor="artist-name" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Artist / Subtitle
                </label>
                <input
                  id="artist-name"
                  type="text"
                  value={draft.music.artistName}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      music: { ...draft.music, artistName: e.target.value },
                    })
                  }
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm ${inputCls}`}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="space-y-4">
            <label
              className={`min-h-[48px] px-4 py-3 rounded-xl border border-dashed text-xs font-medium inline-flex items-center gap-2 cursor-pointer w-full justify-center ${
                isLight
                  ? 'border-[#C9B193] bg-[#FAF2E6] hover:bg-[#F3E6D3] text-[#2D1E18]'
                  : 'border-white/25 bg-black/20 hover:bg-black/35 text-white'
              }`}
            >
              <ImagePlus className="w-4 h-4" style={{ color: activeTheme.accent }} />
              <span>Add Photos to Gallery (up to 12)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryUpload}
                className="sr-only"
              />
            </label>

            <div className="space-y-3">
              {draft.gallery.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`rounded-xl border p-3 flex items-center gap-3 ${cardCls}`}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || `Gallery photo ${index + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-16 h-14 rounded-lg object-cover shrink-0 bg-black/15"
                  />
                  <div className="flex-1 grid gap-2 sm:grid-cols-3">
                    <input
                      type="text"
                      value={photo.caption}
                      aria-label={`Caption for photo ${index + 1}`}
                      onChange={(e) => {
                        const updated = [...draft.gallery];
                        updated[index] = { ...photo, caption: e.target.value };
                        updateField('gallery', updated);
                      }}
                      placeholder="Memory caption"
                      className={`sm:col-span-2 min-h-[40px] px-3 rounded-lg border text-xs ${inputCls}`}
                    />
                    <input
                      type="text"
                      value={photo.date}
                      aria-label={`Date for photo ${index + 1}`}
                      onChange={(e) => {
                        const updated = [...draft.gallery];
                        updated[index] = { ...photo, date: e.target.value };
                        updateField('gallery', updated);
                      }}
                      placeholder="Date"
                      className={`min-h-[40px] px-3 rounded-lg border text-xs ${inputCls}`}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateField(
                        'gallery',
                        draft.gallery.filter((g) => g.id !== photo.id)
                      )
                    }
                    aria-label={`Remove photo ${index + 1}`}
                    className={`min-h-[40px] min-w-[40px] rounded-lg border flex items-center justify-center cursor-pointer ${
                      isLight
                        ? 'border-[#DFCEB8] text-[#6E554B] hover:text-rose-700'
                        : 'border-white/10 text-[#B4AEC7] hover:text-rose-300'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'balloons' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cake-message" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Birthday Cake Prompt
                </label>
                <input
                  id="cake-message"
                  type="text"
                  value={draft.cakeMessage}
                  onChange={(e) => updateField('cakeMessage', e.target.value)}
                  className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm ${inputCls}`}
                />
              </div>

              <div>
                <label htmlFor="candle-count" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                  Number of Cake Candles ({draft.candleCount})
                </label>
                <input
                  id="candle-count"
                  type="range"
                  min={1}
                  max={9}
                  value={draft.candleCount}
                  onChange={(e) => updateField('candleCount', Number(e.target.value))}
                  className="w-full h-11 cursor-pointer"
                  style={{ accentColor: activeTheme.accent }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className={`text-xs font-medium ${labelCls}`}>
                  Balloon Popup Wishes ({draft.balloons.length})
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = draft.balloons.length + 1;
                    updateField('balloons', [
                      ...draft.balloons,
                      {
                        id: `b-${Date.now()}`,
                        label: `Wish 0${nextIdx}`,
                        wish: 'Wishing you endless joy and unforgettable adventures!',
                        color: BALLOON_PALETTE[nextIdx % BALLOON_PALETTE.length],
                      },
                    ]);
                  }}
                  className={`min-h-[36px] px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                    isLight
                      ? 'border-[#D9C7B0] bg-white/80 text-[#2D1E18] hover:bg-white'
                      : 'border-white/15 text-white hover:bg-white/5'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Balloon</span>
                </button>
              </div>

              {draft.balloons.map((b, idx) => (
                <div
                  key={b.id}
                  className={`rounded-xl border p-3 flex items-center gap-3 ${cardCls}`}
                >
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full shrink-0"
                    style={{ backgroundColor: b.color }}
                  />
                  <input
                    type="text"
                    value={b.label}
                    aria-label={`Balloon ${idx + 1} label`}
                    onChange={(e) => {
                      const updated = [...draft.balloons];
                      updated[idx] = { ...b, label: e.target.value };
                      updateField('balloons', updated);
                    }}
                    className={`w-24 min-h-[40px] px-2.5 rounded-lg border text-xs ${inputCls}`}
                  />
                  <input
                    type="text"
                    value={b.wish}
                    aria-label={`Balloon ${idx + 1} popup message`}
                    onChange={(e) => {
                      const updated = [...draft.balloons];
                      updated[idx] = { ...b, wish: e.target.value };
                      updateField('balloons', updated);
                    }}
                    className={`flex-1 min-h-[40px] px-3 rounded-lg border text-xs ${inputCls}`}
                  />
                  {draft.balloons.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'balloons',
                          draft.balloons.filter((item) => item.id !== b.id)
                        )
                      }
                      aria-label={`Remove balloon ${b.label}`}
                      className={`min-h-[40px] min-w-[40px] rounded-lg border flex items-center justify-center cursor-pointer ${
                        isLight
                          ? 'border-[#DFCEB8] text-[#6E554B] hover:text-rose-700'
                          : 'border-white/10 text-[#B4AEC7] hover:text-rose-300'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-5">
            <div>
              <label htmlFor="letter-title" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                Letter Title
              </label>
              <input
                id="letter-title"
                type="text"
                value={draft.letterTitle}
                onChange={(e) => updateField('letterTitle', e.target.value)}
                className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm ${inputCls}`}
              />
            </div>

            <div>
              <label htmlFor="letter-body" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                Heartfelt Birthday Letter (separate pages with a blank line)
              </label>
              <textarea
                id="letter-body"
                rows={5}
                value={draft.letterPages.join('\n\n')}
                onChange={(e) =>
                  updateField(
                    'letterPages',
                    e.target.value
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter(Boolean)
                  )
                }
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm leading-relaxed ${inputCls}`}
              />
            </div>

            <div>
              <label htmlFor="secret-message" className={`block text-xs font-medium mb-1.5 ${labelCls}`}>
                Secret Tap-to-Reveal Postscript
              </label>
              <input
                id="secret-message"
                type="text"
                value={draft.secretMessage}
                onChange={(e) => updateField('secretMessage', e.target.value)}
                className={`w-full min-h-[44px] px-3.5 rounded-xl border text-sm ${inputCls}`}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className={`text-xs font-medium ${labelCls}`}>
                  Open-When Envelope Notes ({draft.comfortNotes.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    updateField('comfortNotes', [
                      ...draft.comfortNotes,
                      {
                        id: `n-${Date.now()}`,
                        prompt: 'Open when you want a reminder',
                        message: 'You are loved more than words fit on a screen.',
                      },
                    ])
                  }
                  className={`min-h-[36px] px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                    isLight
                      ? 'border-[#D9C7B0] bg-white/80 text-[#2D1E18] hover:bg-white'
                      : 'border-white/15 text-white hover:bg-white/5'
                  }`}
                >
                  <MessageSquareHeart className="w-3.5 h-3.5" />
                  <span>Add Note</span>
                </button>
              </div>

              {draft.comfortNotes.map((note, idx) => (
                <div
                  key={note.id}
                  className={`rounded-xl border p-3 space-y-2 ${cardCls}`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={note.prompt}
                      aria-label={`Envelope ${idx + 1} title`}
                      onChange={(e) => {
                        const updated = [...draft.comfortNotes];
                        updated[idx] = { ...note, prompt: e.target.value };
                        updateField('comfortNotes', updated);
                      }}
                      className={`flex-1 min-h-[40px] px-3 rounded-lg border text-xs ${inputCls}`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'comfortNotes',
                          draft.comfortNotes.filter((n) => n.id !== note.id)
                        )
                      }
                      aria-label={`Remove envelope ${note.prompt}`}
                      className={`min-h-[40px] min-w-[40px] rounded-lg border flex items-center justify-center cursor-pointer ${
                        isLight
                          ? 'border-[#DFCEB8] text-[#6E554B] hover:text-rose-700'
                          : 'border-white/10 text-[#B4AEC7] hover:text-rose-300'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={note.message}
                    aria-label={`Envelope ${idx + 1} message`}
                    onChange={(e) => {
                      const updated = [...draft.comfortNotes];
                      updated[idx] = { ...note, message: e.target.value };
                      updateField('comfortNotes', updated);
                    }}
                    className={`w-full px-3 py-2 rounded-lg border text-xs ${inputCls}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Cute Beige Keepsake Shareable Link & QR Pass */}
      {generatedId && shareUrl && (
        <div
          data-testid="generated-link-panel"
          className="mt-8 relative rounded-3xl border border-[#DFC7A7] bg-gradient-to-br from-[#FBF4E8] via-[#F6E9D5] to-[#F3E2CB] text-[#2D1E18] overflow-hidden shadow-xl"
        >
          {/* Multi-color keepsake top ribbon */}
          <div
            aria-hidden="true"
            className="h-2 w-full"
            style={{
              background: `linear-gradient(90deg, ${activeTheme.multiColors.join(', ')})`,
            }}
          />

          {/* Cute floating mini stickers on the share card */}
          <div aria-hidden="true" className="pointer-events-none absolute top-4 right-5 opacity-80 rotate-12">
            <Heart className="w-6 h-6 text-[#D95F76] fill-[#D95F76]" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-3 right-12 opacity-60 -rotate-12">
            <Heart className="w-4 h-4 text-[#5C947B] fill-[#5C947B]" />
          </div>

          <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6 relative z-10">
            {qrDataUrl && (
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white border border-[#E5D3BA] shadow-md shrink-0">
                <img
                  src={qrDataUrl}
                  alt={`QR code for ${draft.recipientName}'s birthday link`}
                  className="w-24 h-24"
                />
                <span className="text-[10px] font-semibold tracking-wide text-[#9D3253] uppercase">
                  Scan Surprise
                </span>
              </div>
            )}

            <div className="flex-1 min-w-0 w-full">
              <p className="text-xs font-semibold text-[#C94D68] inline-flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-current text-[#D95F76]" />
                <span>
                  {isShortening
                    ? 'Creating short gift link...'
                    : shortUrl
                    ? 'Short Cute Gift Link Ready'
                    : 'Cute Beige Gift Link Ready'}
                </span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1E18] mt-0.5">
                For <span className="italic text-[#C94D68]">{draft.recipientName}</span>
              </h3>

              {/* Compact cute link bar */}
              <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[#DFC7A7] bg-white/85 px-3.5 py-2.5 shadow-sm">
                <div className="min-w-0 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#D95F76] fill-current shrink-0" />
                  <span
                    data-testid="share-link-display"
                    className="text-sm font-semibold text-[#2D1E18] truncate"
                    title={effectiveShareUrl}
                  >
                    {shortUrl ? shortUrl.replace(/^https?:\/\//, '') : `/for/${generatedId}`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[36px] px-3.5 rounded-xl bg-[#D95F76] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer hover:brightness-110 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenGeneratedLink(generatedId)}
                  className="min-h-[42px] px-4 rounded-xl bg-[#5C947B] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:brightness-105 cursor-pointer shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Surprise Page</span>
                </button>

                <a
                  href={buildWhatsAppShareUrl(
                    effectiveShareUrl,
                    draft.recipientName,
                    draft.senderName,
                    Boolean(draft.passcode)
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[42px] px-4 rounded-xl border border-[#D4BC9C] bg-white/80 text-[#2D1E18] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-white"
                >
                  <Share2 className="w-4 h-4 text-[#D95F76]" />
                  <span>Send on WhatsApp</span>
                </a>

                {qrDataUrl && (
                  <a
                    href={qrDataUrl}
                    download={`birthday-${generatedId}.png`}
                    className="min-h-[42px] px-3.5 rounded-xl border border-[#D4BC9C] bg-white/80 text-[#2D1E18] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-white"
                  >
                    <Download className="w-4 h-4 text-[#8E74BA]" />
                    <span>Save QR</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
