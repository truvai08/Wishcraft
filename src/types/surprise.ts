export type ThemeId =
  | 'honey-beige'
  | 'pistachio-beige'
  | 'peach-linen'
  | 'midnight-rose'
  | 'golden-hour'
  | 'ocean-dream'
  | 'lavender-galaxy';

export type MusicSourceType = 'builtin' | 'youtube' | 'audio-url' | 'uploaded';

export type BuiltinTrackId = 'starlight-box' | 'midnight-waltz' | 'golden-acoustic';

export interface MusicConfig {
  sourceType: MusicSourceType;
  builtinTrackId: BuiltinTrackId;
  trackTitle: string;
  artistName: string;
  youtubeUrl: string;
  audioUrl: string;
}

export interface BalloonWish {
  id: string;
  label: string;
  wish: string;
  color: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  date: string;
}

export interface NoteCard {
  id: string;
  prompt: string;
  message: string;
}

export interface FriendMessage {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface SurpriseData {
  id?: string;
  theme: ThemeId;
  recipientName: string;
  senderName: string;
  relationshipTag: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroPhotoUrl: string;
  birthdayDate: string;
  cakeMessage: string;
  candleCount: number;
  music: MusicConfig;
  balloons: BalloonWish[];
  gallery: GalleryPhoto[];
  letterTitle: string;
  letterPages: string[];
  comfortNotes: NoteCard[];
  secretMessage: string;
  wishes: FriendMessage[];
  passcode?: string;
  customSlug?: string;
}

export interface ThemeTokens {
  id: ThemeId;
  name: string;
  subtitle: string;
  bestFor: string;
  isLight: boolean;
  swatchPrimary: string;
  swatchSecondary: string;
  bgCanvas: string;
  bgSurface: string;
  bgSurfaceHover: string;
  borderSubtle: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  secondaryAccent: string;
  gradientHero: string;
  multiColors: string[];
  patternTint: string;
}

export interface ValidationErrors {
  recipientName?: string;
  senderName?: string;
  heroHeadline?: string;
  musicUrl?: string;
  general?: string;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayToday: boolean;
  isPast: boolean;
}
