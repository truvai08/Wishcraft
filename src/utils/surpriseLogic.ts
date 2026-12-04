import type {
  BuiltinTrackId,
  CountdownParts,
  SurpriseData,
  ThemeId,
  ThemeTokens,
  ValidationErrors,
} from '../types/surprise.ts';

export const THEME_LIST: ThemeTokens[] = [
  {
    id: 'honey-beige',
    name: 'Honey Beige',
    subtitle: 'Warm linen beige with terracotta rose, sage, marigold & lilac accents',
    bestFor: 'Cozy editorial birthday gifts with vibrant unique colors',
    isLight: true,
    swatchPrimary: '#D95F76',
    swatchSecondary: '#639A82',
    bgCanvas: '#F5ECE0',
    bgSurface: '#FFFBF4',
    bgSurfaceHover: '#F9F0E3',
    borderSubtle: 'rgba(118, 82, 58, 0.16)',
    textPrimary: '#2D1E18',
    textMuted: '#6E554B',
    accent: '#C94D68',
    accentText: '#FFFDF9',
    accentSoft: 'rgba(201, 77, 104, 0.12)',
    secondaryAccent: '#5C947B',
    gradientHero:
      'radial-gradient(circle at 18% 14%, rgba(232, 133, 101, 0.22), transparent 46%), radial-gradient(circle at 84% 22%, rgba(92, 148, 123, 0.20), transparent 48%), radial-gradient(circle at 75% 80%, rgba(142, 116, 186, 0.18), transparent 50%), radial-gradient(circle at 22% 82%, rgba(223, 157, 56, 0.20), transparent 48%)',
    multiColors: ['#D95F76', '#5C947B', '#DF9D38', '#8E74BA', '#5699B8', '#E88565'],
    patternTint: 'rgba(136, 98, 70, 0.08)',
  },
  {
    id: 'pistachio-beige',
    name: 'Sage & Berry Cream',
    subtitle: 'Oatmeal beige paired with pistachio sage, mulberry, butter & periwinkle',
    bestFor: 'Playful scrapbook vibes, best friends & nature lovers',
    isLight: true,
    swatchPrimary: '#5A9077',
    swatchSecondary: '#B34D72',
    bgCanvas: '#F2ECE0',
    bgSurface: '#FCF9F2',
    bgSurfaceHover: '#F4EFE4',
    borderSubtle: 'rgba(72, 92, 74, 0.16)',
    textPrimary: '#222B24',
    textMuted: '#58665A',
    accent: '#4D836B',
    accentText: '#FFFDF9',
    accentSoft: 'rgba(77, 131, 107, 0.13)',
    secondaryAccent: '#B34D72',
    gradientHero:
      'radial-gradient(circle at 20% 18%, rgba(90, 144, 119, 0.22), transparent 48%), radial-gradient(circle at 82% 20%, rgba(179, 77, 114, 0.17), transparent 46%), radial-gradient(circle at 50% 85%, rgba(223, 169, 70, 0.20), transparent 52%)',
    multiColors: ['#4D836B', '#B34D72', '#DFA946', '#6E7FC2', '#E07A68', '#529CA6'],
    patternTint: 'rgba(77, 105, 86, 0.08)',
  },
  {
    id: 'peach-linen',
    name: 'Apricot & Lilac Beige',
    subtitle: 'Soft almond-beige canvas with coral peach, orchid lilac & mint teal',
    bestFor: 'Sweet pastel aesthetics & dreamy keepsakes',
    isLight: true,
    swatchPrimary: '#DF6E5C',
    swatchSecondary: '#8B6AB6',
    bgCanvas: '#F7EBE2',
    bgSurface: '#FFF9F5',
    bgSurfaceHover: '#FBEFE6',
    borderSubtle: 'rgba(130, 82, 92, 0.16)',
    textPrimary: '#2E1E24',
    textMuted: '#725660',
    accent: '#C95472',
    accentText: '#FFFDF9',
    accentSoft: 'rgba(201, 84, 114, 0.12)',
    secondaryAccent: '#8B6AB6',
    gradientHero:
      'radial-gradient(circle at 76% 16%, rgba(139, 106, 182, 0.20), transparent 48%), radial-gradient(circle at 18% 24%, rgba(223, 110, 92, 0.20), transparent 48%), radial-gradient(circle at 65% 84%, rgba(87, 156, 145, 0.18), transparent 50%)',
    multiColors: ['#DF6E5C', '#8B6AB6', '#DBA13E', '#579C91', '#C95472', '#5B80B5'],
    patternTint: 'rgba(135, 84, 96, 0.08)',
  },
  {
    id: 'midnight-rose',
    name: 'Midnight Rose',
    subtitle: 'Rose pink and champagne gold under a starry night',
    bestFor: 'Partners and anyone unforgettable',
    isLight: false,
    swatchPrimary: '#E8799B',
    swatchSecondary: '#E9C46A',
    bgCanvas: '#0A0914',
    bgSurface: '#131124',
    bgSurfaceHover: '#1B1833',
    borderSubtle: 'rgba(255, 255, 255, 0.10)',
    textPrimary: '#F7F3EC',
    textMuted: '#B4AEC7',
    accent: '#E9C46A',
    accentText: '#14101C',
    accentSoft: 'rgba(233, 196, 106, 0.14)',
    secondaryAccent: '#E8799B',
    gradientHero:
      'radial-gradient(circle at 70% 15%, rgba(232, 121, 155, 0.22), transparent 52%), radial-gradient(circle at 15% 75%, rgba(184, 146, 255, 0.14), transparent 50%)',
    multiColors: ['#E8799B', '#E9C46A', '#B892FF', '#56CFE1', '#F4A261', '#F2B5D4'],
    patternTint: 'rgba(255, 255, 255, 0.05)',
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    subtitle: 'Warm amber sunset tones with rich espresso depth',
    bestFor: 'Best friends, brothers & warm-hearted celebrations',
    isLight: false,
    swatchPrimary: '#F4A261',
    swatchSecondary: '#E9C46A',
    bgCanvas: '#110C08',
    bgSurface: '#1C140E',
    bgSurfaceHover: '#261C14',
    borderSubtle: 'rgba(255, 235, 205, 0.12)',
    textPrimary: '#FBF6EE',
    textMuted: '#C9B8A6',
    accent: '#F4A261',
    accentText: '#1A1109',
    accentSoft: 'rgba(244, 162, 97, 0.16)',
    secondaryAccent: '#E9C46A',
    gradientHero: 'radial-gradient(circle at 75% 15%, rgba(244, 162, 97, 0.2), transparent 55%)',
    multiColors: ['#F4A261', '#E9C46A', '#E8799B', '#8AB17D', '#E76F51', '#F2CC8F'],
    patternTint: 'rgba(255, 235, 205, 0.05)',
  },
  {
    id: 'ocean-dream',
    name: 'Ocean Dream',
    subtitle: 'Deep twilight teal with seafoam pearl highlights',
    bestFor: 'Travel lovers, calm souls & coastal memories',
    isLight: false,
    swatchPrimary: '#56CFE1',
    swatchSecondary: '#A8DADC',
    bgCanvas: '#06121A',
    bgSurface: '#0D1E2A',
    bgSurfaceHover: '#132A3A',
    borderSubtle: 'rgba(168, 218, 220, 0.13)',
    textPrimary: '#F0F8FA',
    textMuted: '#9FC2CF',
    accent: '#56CFE1',
    accentText: '#05151E',
    accentSoft: 'rgba(86, 207, 225, 0.15)',
    secondaryAccent: '#F3D078',
    gradientHero: 'radial-gradient(circle at 70% 15%, rgba(86, 207, 225, 0.18), transparent 55%)',
    multiColors: ['#56CFE1', '#F3D078', '#A8DADC', '#FF9F9F', '#90E0EF', '#B892FF'],
    patternTint: 'rgba(168, 218, 220, 0.05)',
  },
  {
    id: 'lavender-galaxy',
    name: 'Lavender Galaxy',
    subtitle: 'Soft violet twilight with stardust silver accents',
    bestFor: 'Dreamers, creatives & late-night conversations',
    isLight: false,
    swatchPrimary: '#B892FF',
    swatchSecondary: '#F2B5D4',
    bgCanvas: '#0D0A1A',
    bgSurface: '#17122B',
    bgSurfaceHover: '#20193B',
    borderSubtle: 'rgba(216, 198, 255, 0.12)',
    textPrimary: '#F7F4FD',
    textMuted: '#B8AFD6',
    accent: '#B892FF',
    accentText: '#110C22',
    accentSoft: 'rgba(184, 146, 255, 0.16)',
    secondaryAccent: '#F2B5D4',
    gradientHero: 'radial-gradient(circle at 70% 15%, rgba(184, 146, 255, 0.2), transparent 55%)',
    multiColors: ['#B892FF', '#F2B5D4', '#E9C46A', '#72EFDD', '#FFAFCC', '#A2D2FF'],
    patternTint: 'rgba(216, 198, 255, 0.05)',
  },
];

export const BUILTIN_TRACKS: Record<
  BuiltinTrackId,
  { id: BuiltinTrackId; title: string; artist: string; tempoBpm: number }
> = {
  'starlight-box': {
    id: 'starlight-box',
    title: 'Starlight Birthday Box',
    artist: 'Wishcraft Music Box',
    tempoBpm: 92,
  },
  'midnight-waltz': {
    id: 'midnight-waltz',
    title: 'Midnight Piano Waltz',
    artist: 'Wishcraft Acoustic',
    tempoBpm: 84,
  },
  'golden-acoustic': {
    id: 'golden-acoustic',
    title: 'Golden Hour Chimes',
    artist: 'Wishcraft Ensemble',
    tempoBpm: 100,
  },
};

export const DEMO_IMAGES = {
  hero: '/src/assets/images/hero_birthday_portrait_1796386084781.jpg',
  roadtrip: '/src/assets/images/gallery_roadtrip_sunset_1796386085420.jpg',
  coffee: '/src/assets/images/gallery_coffee_morning_1796386085901.jpg',
  sparklers: '/src/assets/images/gallery_sparklers_night_1796386086136.jpg',
  cake: '/src/assets/images/gallery_cake_candles_1796386086564.jpg',
};

export function getThemeTokens(themeId: ThemeId): ThemeTokens {
  return THEME_LIST.find((t) => t.id === themeId) ?? THEME_LIST[0];
}

export function createDefaultSurprise(): SurpriseData {
  const upcomingDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  const yyyy = upcomingDate.getFullYear();
  const mm = String(upcomingDate.getMonth() + 1).padStart(2, '0');
  const dd = String(upcomingDate.getDate()).padStart(2, '0');

  return {
    id: 'demo',
    theme: 'honey-beige',
    recipientName: 'Aarav',
    senderName: 'Meera',
    relationshipTag: 'For my favorite person in the room',
    heroHeadline: 'Happy Birthday',
    heroSubtitle:
      'Sending you oceans of warmth, late-night laughter, and a little corner of the internet built just for you.',
    heroPhotoUrl: DEMO_IMAGES.hero,
    birthdayDate: `${yyyy}-${mm}-${dd}`,
    cakeMessage: 'Close your eyes, make a big wish, and tap the candles.',
    candleCount: 5,
    music: {
      sourceType: 'builtin',
      builtinTrackId: 'starlight-box',
      trackTitle: 'Starlight Birthday Box',
      artistName: 'Our Birthday Soundtrack',
      youtubeUrl: '',
      audioUrl: '',
    },
    balloons: [
      {
        id: 'b1',
        label: 'Wish 01',
        wish: 'May every quiet coffee morning this year feel effortless and bright.',
        color: '#D95F76',
      },
      {
        id: 'b2',
        label: 'Wish 02',
        wish: 'Here is to spontaneous road trips with the playlist turned all the way up.',
        color: '#5C947B',
      },
      {
        id: 'b3',
        label: 'Wish 03',
        wish: 'Never lose the way you make everyone at the table laugh until they cry.',
        color: '#DF9D38',
      },
      {
        id: 'b4',
        label: 'Wish 04',
        wish: 'May the big leap you have been dreaming about land better than imagined.',
        color: '#8E74BA',
      },
      {
        id: 'b5',
        label: 'Wish 05',
        wish: 'More golden evenings, zero unread alarms, and cake for breakfast.',
        color: '#5699B8',
      },
      {
        id: 'b6',
        label: 'Wish 06',
        wish: 'You are deeply appreciated—today and on all the ordinary Tuesdays too.',
        color: '#E88565',
      },
    ],
    gallery: [
      {
        id: 'g1',
        url: DEMO_IMAGES.roadtrip,
        caption: 'Golden hour drive along the coast—zero GPS, best detour ever.',
        date: 'Oct 2025',
      },
      {
        id: 'g2',
        url: DEMO_IMAGES.coffee,
        caption: 'Slow Sunday coffee & the note you kept inside your jacket.',
        date: 'Jan 2026',
      },
      {
        id: 'g3',
        url: DEMO_IMAGES.sparklers,
        caption: 'Midnight sparklers when we promised to celebrate every small win.',
        date: 'Jun 2026',
      },
      {
        id: 'g4',
        url: DEMO_IMAGES.cake,
        caption: 'Save the first slice—tonight is all yours.',
        date: 'Today',
      },
    ],
    letterTitle: 'A Letter Before Midnight',
    letterPages: [
      'Another trip around the sun, and somehow you still manage to make every ordinary evening feel like a scene worth remembering. From late-night tea runs to quietly cheering people on when no one is looking, you bring a steadiness and warmth that is rare.',
      'I put this little page together so you could always come back to a snapshot of how much you mean to the people around you. Take your time scrolling through the photos, pop a few balloons, and do not forget to blow out the candles.',
      'Whatever this next year brings—new cities, bold goals, or quiet weekends—I hope it treats you with the exact same kindness you hand out so freely. Happy Birthday, Aarav.',
    ],
    comfortNotes: [
      {
        id: 'n1',
        prompt: 'Open when you need a smile',
        message: 'Remember the coastal detour when we got completely lost and still found the best sunset spot on earth. You turn chaos into stories.',
      },
      {
        id: 'n2',
        prompt: 'Open when you feel overwhelmed',
        message: 'Breathe out. You do not have to solve everything tonight. Look how far you have already carried yourself this year.',
      },
      {
        id: 'n3',
        prompt: 'Open for your next adventure',
        message: 'Next round of coffee and plane tickets is on me—pick the destination whenever you are ready.',
      },
      {
        id: 'n4',
        prompt: 'One thing I admire most',
        message: 'You listen with your whole attention. People feel genuinely safe around you, and that is a superpower.',
      },
    ],
    secretMessage:
      'P.S. Check your jacket pocket tonight—there is a real handwritten card and dinner reservation waiting for 8:00 PM.',
    wishes: [
      {
        id: 'w1',
        author: 'Kabir',
        message: 'Happy birthday legend! Still undefeated at rooftop trivia.',
        createdAt: '2026-12-03T18:30:00Z',
      },
      {
        id: 'w2',
        author: 'Ananya',
        message: 'Wishing you the warmest year ahead—save me a corner piece of cake!',
        createdAt: '2026-12-03T20:15:00Z',
      },
    ],
    passcode: '',
  };
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Bare 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam;
      }
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live')) {
        const id = parts[1];
        return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function validateSurpriseInput(data: SurpriseData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.recipientName || data.recipientName.trim().length === 0) {
    errors.recipientName = 'Please enter the birthday person’s name.';
  } else if (data.recipientName.trim().length > 48) {
    errors.recipientName = 'Name must be 48 characters or fewer.';
  }

  if (!data.senderName || data.senderName.trim().length === 0) {
    errors.senderName = 'Please enter who this surprise is from.';
  }

  if (!data.heroHeadline || data.heroHeadline.trim().length === 0) {
    errors.heroHeadline = 'Please add a birthday headline.';
  }

  if (data.music.sourceType === 'youtube') {
    if (!data.music.youtubeUrl.trim()) {
      errors.musicUrl = 'Paste a valid YouTube song link or switch to a built-in melody.';
    } else if (!extractYouTubeId(data.music.youtubeUrl)) {
      errors.musicUrl = 'That does not look like a valid YouTube video URL.';
    }
  }

  if (data.music.sourceType === 'audio-url') {
    const raw = data.music.audioUrl.trim();
    if (!raw || (!raw.startsWith('https://') && !raw.startsWith('http://') && !raw.startsWith('data:audio/'))) {
      errors.musicUrl = 'Enter a direct audio URL (https://...) or upload an audio file.';
    }
  }

  return errors;
}

export function computeCountdown(targetDateStr: string, nowMs: number = Date.now()): CountdownParts {
  if (!targetDateStr) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayToday: true, isPast: false };
  }

  const parsed = new Date(
    targetDateStr.includes('T') ? targetDateStr : `${targetDateStr}T00:00:00`
  );
  if (Number.isNaN(parsed.getTime())) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayToday: false, isPast: false };
  }

  const nowDate = new Date(nowMs);
  const sameDay =
    parsed.getFullYear() === nowDate.getFullYear() &&
    parsed.getMonth() === nowDate.getMonth() &&
    parsed.getDate() === nowDate.getDate();

  if (sameDay) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayToday: true, isPast: false };
  }

  const diffMs = parsed.getTime() - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayToday: false, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isBirthdayToday: false, isPast: false };
}

const CUTE_SUFFIXES = ['xo', 'luv', 'joy', 'hbd', 'star', 'cake', 'bday', 'gem'];

export function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
}

export function makeCuteSlug(
  recipientName: string,
  customSlug?: string,
  existingIds: Set<string> = new Set(),
  randomIndex = 0
): string {
  const customClean = customSlug ? sanitizeSlug(customSlug) : '';
  if (customClean.length >= 2) {
    if (!existingIds.has(customClean)) return customClean;
    const alt = `${customClean.slice(0, 24)}-${((randomIndex % 89) + 10).toString(36)}`;
    if (!existingIds.has(alt)) return alt;
  }

  const base = sanitizeSlug(recipientName).slice(0, 14) || 'wish';
  for (let i = 0; i < CUTE_SUFFIXES.length; i += 1) {
    const candidate = `${base}-${CUTE_SUFFIXES[(randomIndex + i) % CUTE_SUFFIXES.length]}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }

  const shortCode = Math.abs(randomIndex + 36).toString(36).slice(0, 3);
  return `${base}-${shortCode}`;
}

export function buildShareUrl(origin: string, giftId: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}/for/${encodeURIComponent(giftId)}`;
}

export function isPublicHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return host !== 'localhost' && host !== '127.0.0.1' && host !== '0.0.0.0' && host.includes('.');
  } catch {
    return false;
  }
}

export function pickPreferredShareUrl(fullUrl: string, shortUrl?: string | null): string {
  if (shortUrl && /^https:\/\/[a-z0-9.-]+\/[a-zA-Z0-9_-]+/.test(shortUrl.trim())) {
    return shortUrl.trim();
  }
  return fullUrl;
}

export function buildWhatsAppShareUrl(
  shareUrl: string,
  recipientName: string,
  senderName: string,
  hasPasscode?: boolean
): string {
  const lockHint = hasPasscode ? ' (Ask me for our secret passcode!)' : '';
  const message = `Happy Birthday ${recipientName}! 🎂✨ ${senderName} made a cute little birthday surprise just for you: ${shareUrl}${lockHint}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function sanitizeGiftPayload(raw: Partial<SurpriseData>): SurpriseData {
  const base = createDefaultSurprise();
  const validThemes: ThemeId[] = [
    'honey-beige',
    'pistachio-beige',
    'peach-linen',
    'midnight-rose',
    'golden-hour',
    'ocean-dream',
    'lavender-galaxy',
  ];

  const theme: ThemeId =
    raw.theme && validThemes.includes(raw.theme) ? raw.theme : base.theme;

  const candleCount =
    typeof raw.candleCount === 'number'
      ? Math.min(9, Math.max(1, Math.round(raw.candleCount)))
      : base.candleCount;

  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : undefined,
    theme,
    recipientName:
      typeof raw.recipientName === 'string' ? raw.recipientName.trim().slice(0, 60) : base.recipientName,
    senderName:
      typeof raw.senderName === 'string' ? raw.senderName.trim().slice(0, 60) : base.senderName,
    relationshipTag:
      typeof raw.relationshipTag === 'string'
        ? raw.relationshipTag.trim().slice(0, 80)
        : base.relationshipTag,
    heroHeadline:
      typeof raw.heroHeadline === 'string'
        ? raw.heroHeadline.trim().slice(0, 60)
        : base.heroHeadline,
    heroSubtitle:
      typeof raw.heroSubtitle === 'string'
        ? raw.heroSubtitle.trim().slice(0, 260)
        : base.heroSubtitle,
    heroPhotoUrl:
      typeof raw.heroPhotoUrl === 'string' && raw.heroPhotoUrl.trim()
        ? raw.heroPhotoUrl.trim()
        : base.heroPhotoUrl,
    birthdayDate:
      typeof raw.birthdayDate === 'string' ? raw.birthdayDate.trim() : base.birthdayDate,
    cakeMessage:
      typeof raw.cakeMessage === 'string' ? raw.cakeMessage.trim().slice(0, 180) : base.cakeMessage,
    candleCount,
    music: {
      sourceType: raw.music?.sourceType ?? base.music.sourceType,
      builtinTrackId: raw.music?.builtinTrackId ?? base.music.builtinTrackId,
      trackTitle: raw.music?.trackTitle?.trim() || base.music.trackTitle,
      artistName: raw.music?.artistName?.trim() || base.music.artistName,
      youtubeUrl: raw.music?.youtubeUrl?.trim() || '',
      audioUrl: raw.music?.audioUrl?.trim() || '',
    },
    balloons: Array.isArray(raw.balloons) && raw.balloons.length > 0
      ? raw.balloons.slice(0, 12).map((b, idx) => ({
          id: b.id || `b-${idx + 1}`,
          label: (b.label || `Wish ${idx + 1}`).slice(0, 30),
          wish: (b.wish || '').slice(0, 220),
          color: b.color || '#E8799B',
        }))
      : base.balloons,
    gallery: Array.isArray(raw.gallery)
      ? raw.gallery.slice(0, 12).map((g, idx) => ({
          id: g.id || `g-${idx + 1}`,
          url: g.url,
          caption: (g.caption || '').slice(0, 160),
          date: (g.date || '').slice(0, 32),
        }))
      : base.gallery,
    letterTitle:
      typeof raw.letterTitle === 'string' && raw.letterTitle.trim()
        ? raw.letterTitle.trim().slice(0, 80)
        : base.letterTitle,
    letterPages:
      Array.isArray(raw.letterPages) && raw.letterPages.length > 0
        ? raw.letterPages.map((p) => String(p).slice(0, 900)).filter((p) => p.trim().length > 0)
        : base.letterPages,
    comfortNotes: Array.isArray(raw.comfortNotes)
      ? raw.comfortNotes.slice(0, 8).map((n, idx) => ({
          id: n.id || `n-${idx + 1}`,
          prompt: (n.prompt || 'Open me').slice(0, 80),
          message: (n.message || '').slice(0, 360),
        }))
      : base.comfortNotes,
    secretMessage:
      typeof raw.secretMessage === 'string'
        ? raw.secretMessage.trim().slice(0, 360)
        : base.secretMessage,
    wishes: Array.isArray(raw.wishes)
      ? raw.wishes.slice(0, 40).map((w, idx) => ({
          id: w.id || `w-${idx + 1}`,
          author: (w.author || 'Friend').slice(0, 50),
          message: (w.message || '').slice(0, 240),
          createdAt: w.createdAt || new Date().toISOString(),
        }))
      : base.wishes,
    passcode: typeof raw.passcode === 'string' ? raw.passcode.trim().slice(0, 32) : '',
  };
}
