import type { ThemeTokens } from '../types/surprise.ts';

interface ThemeBackdropProps {
  theme: ThemeTokens;
  contained?: boolean;
  heroEntrance?: boolean;
}

type StickerKind =
  | 'heart'
  | 'cupcake'
  | 'gift'
  | 'star'
  | 'envelope'
  | 'rose'
  | 'ribbon'
  | 'sparkle'
  | 'daisy'
  | 'cakeSlice'
  | 'butterfly'
  | 'cherry'
  | 'partyHat';

interface StickerSpec {
  kind: StickerKind;
  top: string;
  left: string;
  size: number;
  rotate: number;
  delay: string;
  variant: 'a' | 'b';
  opacity: number;
  colorIdx: number;
  accentIdx: number;
}

const STICKERS: StickerSpec[] = [
  { kind: 'heart', top: '3%', left: '4%', size: 36, rotate: -12, delay: '0s', variant: 'a', opacity: 0.9, colorIdx: 0, accentIdx: 2 },
  { kind: 'daisy', top: '5%', left: '87%', size: 36, rotate: 14, delay: '0.5s', variant: 'b', opacity: 0.9, colorIdx: 2, accentIdx: 0 },
  { kind: 'cupcake', top: '11%', left: '15%', size: 38, rotate: 8, delay: '1.1s', variant: 'b', opacity: 0.88, colorIdx: 1, accentIdx: 0 },
  { kind: 'envelope', top: '14%', left: '78%', size: 36, rotate: -10, delay: '0.4s', variant: 'a', opacity: 0.88, colorIdx: 3, accentIdx: 0 },
  { kind: 'butterfly', top: '20%', left: '4%', size: 34, rotate: 16, delay: '1.7s', variant: 'a', opacity: 0.88, colorIdx: 3, accentIdx: 2 },
  { kind: 'gift', top: '23%', left: '90%', size: 38, rotate: -8, delay: '0.9s', variant: 'b', opacity: 0.9, colorIdx: 4, accentIdx: 2 },
  { kind: 'cakeSlice', top: '30%', left: '9%', size: 36, rotate: -14, delay: '1.4s', variant: 'a', opacity: 0.86, colorIdx: 5, accentIdx: 0 },
  { kind: 'star', top: '34%', left: '84%', size: 32, rotate: 12, delay: '2.0s', variant: 'b', opacity: 0.9, colorIdx: 2, accentIdx: 0 },
  { kind: 'ribbon', top: '41%', left: '3%', size: 34, rotate: 10, delay: '0.5s', variant: 'b', opacity: 0.88, colorIdx: 0, accentIdx: 2 },
  { kind: 'cherry', top: '45%', left: '91%', size: 34, rotate: -12, delay: '1.3s', variant: 'a', opacity: 0.88, colorIdx: 0, accentIdx: 1 },
  { kind: 'partyHat', top: '52%', left: '11%', size: 34, rotate: -16, delay: '2.3s', variant: 'a', opacity: 0.86, colorIdx: 4, accentIdx: 2 },
  { kind: 'rose', top: '56%', left: '86%', size: 34, rotate: 9, delay: '0.8s', variant: 'b', opacity: 0.88, colorIdx: 0, accentIdx: 1 },
  { kind: 'heart', top: '63%', left: '5%', size: 34, rotate: 14, delay: '1.1s', variant: 'b', opacity: 0.9, colorIdx: 5, accentIdx: 2 },
  { kind: 'daisy', top: '67%', left: '89%', size: 32, rotate: -10, delay: '1.9s', variant: 'a', opacity: 0.88, colorIdx: 3, accentIdx: 2 },
  { kind: 'gift', top: '74%', left: '10%', size: 36, rotate: -9, delay: '0.3s', variant: 'a', opacity: 0.88, colorIdx: 1, accentIdx: 2 },
  { kind: 'butterfly', top: '78%', left: '82%', size: 34, rotate: 15, delay: '1.6s', variant: 'b', opacity: 0.86, colorIdx: 4, accentIdx: 0 },
  { kind: 'cupcake', top: '85%', left: '4%', size: 34, rotate: -11, delay: '1.2s', variant: 'b', opacity: 0.88, colorIdx: 3, accentIdx: 5 },
  { kind: 'cakeSlice', top: '89%', left: '88%', size: 36, rotate: 8, delay: '0.7s', variant: 'a', opacity: 0.9, colorIdx: 0, accentIdx: 1 },
  { kind: 'sparkle', top: '8%', left: '34%', size: 24, rotate: 12, delay: '1.8s', variant: 'a', opacity: 0.78, colorIdx: 2, accentIdx: 0 },
  { kind: 'cherry', top: '10%', left: '63%', size: 28, rotate: -8, delay: '0.9s', variant: 'b', opacity: 0.78, colorIdx: 0, accentIdx: 1 },
  { kind: 'ribbon', top: '88%', left: '28%', size: 30, rotate: 10, delay: '1.4s', variant: 'a', opacity: 0.82, colorIdx: 5, accentIdx: 2 },
  { kind: 'star', top: '91%', left: '66%', size: 28, rotate: -12, delay: '2.1s', variant: 'b', opacity: 0.82, colorIdx: 2, accentIdx: 4 },
  { kind: 'sparkle', top: '48%', left: '49%', size: 24, rotate: 16, delay: '2.2s', variant: 'a', opacity: 0.55, colorIdx: 1, accentIdx: 2 },
  { kind: 'heart', top: '28%', left: '28%', size: 26, rotate: -14, delay: '0.6s', variant: 'b', opacity: 0.62, colorIdx: 0, accentIdx: 3 },
  { kind: 'sparkle', top: '72%', left: '62%', size: 24, rotate: 18, delay: '1.5s', variant: 'a', opacity: 0.6, colorIdx: 4, accentIdx: 2 },
];

const ENTRANCE_EXTRA_STICKERS: StickerSpec[] = [
  { kind: 'partyHat', top: '18%', left: '24%', size: 38, rotate: -14, delay: '0.3s', variant: 'a', opacity: 0.92, colorIdx: 2, accentIdx: 0 },
  { kind: 'butterfly', top: '20%', left: '72%', size: 36, rotate: 12, delay: '0.8s', variant: 'b', opacity: 0.92, colorIdx: 3, accentIdx: 5 },
  { kind: 'cherry', top: '76%', left: '22%', size: 36, rotate: -9, delay: '1.1s', variant: 'b', opacity: 0.92, colorIdx: 0, accentIdx: 1 },
  { kind: 'cakeSlice', top: '76%', left: '74%', size: 38, rotate: 11, delay: '0.5s', variant: 'a', opacity: 0.92, colorIdx: 5, accentIdx: 2 },
  { kind: 'daisy', top: '44%', left: '19%', size: 32, rotate: -18, delay: '1.4s', variant: 'a', opacity: 0.88, colorIdx: 1, accentIdx: 2 },
  { kind: 'heart', top: '46%', left: '78%', size: 32, rotate: 15, delay: '1.7s', variant: 'b', opacity: 0.9, colorIdx: 0, accentIdx: 2 },
];

const CONFETTI_DOTS = [
  { top: '9%', left: '26%', size: 6, colorIdx: 0 },
  { top: '18%', left: '67%', size: 5, colorIdx: 1 },
  { top: '31%', left: '38%', size: 6, colorIdx: 2 },
  { top: '43%', left: '69%', size: 5, colorIdx: 3 },
  { top: '60%', left: '31%', size: 6, colorIdx: 4 },
  { top: '73%', left: '66%', size: 5, colorIdx: 5 },
  { top: '87%', left: '37%', size: 6, colorIdx: 0 },
  { top: '26%', left: '53%', size: 5, colorIdx: 1 },
  { top: '65%', left: '48%', size: 5, colorIdx: 2 },
];

function CuteStickerSvg({
  kind,
  primary,
  secondary,
  isLight,
}: {
  kind: StickerKind;
  primary: string;
  secondary: string;
  isLight: boolean;
}) {
  const outline = '#FFFDF8';
  const shadowStyle = isLight
    ? 'drop-shadow(0 4px 8px rgba(92, 58, 46, 0.20))'
    : 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.42))';

  switch (kind) {
    case 'heart':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M20 35 C20 35 5 25.5 5 14.5 C5 9.5 9 6 13.5 6 C16.5 6 18.8 7.6 20 10 C21.2 7.6 23.5 6 26.5 6 C31 6 35 9.5 35 14.5 C35 25.5 20 35 20 35 Z"
            fill={primary}
            stroke={outline}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="13" r="2.2" fill="#FFFFFF" opacity="0.75" />
          <circle cx="16.5" cy="10.5" r="1.1" fill="#FFFFFF" opacity="0.75" />
        </svg>
      );

    case 'cupcake':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M10 22 L30 22 L27 35 L13 35 Z"
            fill={secondary}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M8 22 C8 14.5 14 11.5 20 11.5 C26 11.5 32 14.5 32 22 Z"
            fill="#FFE3EA"
            stroke={outline}
            strokeWidth="2.4"
          />
          <circle cx="20" cy="8.5" r="3.4" fill={primary} stroke={outline} strokeWidth="1.8" />
          <circle cx="15" cy="18" r="1.4" fill={primary} />
          <circle cx="24" cy="17" r="1.4" fill={secondary} />
          <circle cx="20" cy="19.5" r="1.2" fill="#5C947B" />
        </svg>
      );

    case 'gift':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <rect
            x="8"
            y="16"
            width="24"
            height="18"
            rx="3.5"
            fill={primary}
            stroke={outline}
            strokeWidth="2.4"
          />
          <rect
            x="6"
            y="12"
            width="28"
            height="6"
            rx="2.5"
            fill={secondary}
            stroke={outline}
            strokeWidth="2.2"
          />
          <rect x="18" y="12" width="4" height="22" fill={outline} />
          <path
            d="M20 12 C15.5 6 10.5 7 12 11 C13 13 18 12 20 12 Z M20 12 C24.5 6 29.5 7 28 11 C27 13 22 12 20 12 Z"
            fill={secondary}
            stroke={outline}
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M20 4 L24.5 14 L35.5 15.2 L27.2 22.8 L29.5 33.8 L20 28.2 L10.5 33.8 L12.8 22.8 L4.5 15.2 L15.5 14 Z"
            fill={primary}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="17.5" r="1.5" fill="#2C1E18" />
          <circle cx="23" cy="17.5" r="1.5" fill="#2C1E18" />
          <path d="M18 21 Q20 23 22 21" stroke="#2C1E18" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'envelope':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <rect
            x="5"
            y="10"
            width="30"
            height="21"
            rx="3.5"
            fill="#FFF7EC"
            stroke={outline}
            strokeWidth="2.4"
          />
          <path d="M6 12 L20 22 L34 12" fill="none" stroke={primary} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M20 25.5 C20 25.5 15.5 22 15.5 19.2 C15.5 17.6 16.8 16.5 18.2 16.5 C19.1 16.5 19.7 17 20 17.7 C20.3 17 20.9 16.5 21.8 16.5 C23.2 16.5 24.5 17.6 24.5 19.2 C24.5 22 20 25.5 20 25.5 Z"
            fill={secondary}
          />
        </svg>
      );

    case 'rose':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path d="M20 21 L20 35" stroke="#5C947B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M20 28 C14 27 12 24 14 22 C16 21 19 24 20 28 Z" fill="#5C947B" stroke={outline} strokeWidth="1.2" />
          <circle cx="20" cy="14" r="8.5" fill={primary} stroke={outline} strokeWidth="2.4" />
          <path
            d="M16 14 C16 11 23 10 24 14 C24 17 18 18 17 15"
            fill="none"
            stroke={outline}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ribbon':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M20 19 C13 11 6 13 7 20 C8 25 14 24 20 19 Z M20 19 C27 11 34 13 33 20 C32 25 26 24 20 19 Z"
            fill={primary}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M18 22 L13 33 M22 22 L27 33" stroke={primary} strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="19.5" r="3.5" fill={secondary} stroke={outline} strokeWidth="1.8" />
        </svg>
      );

    case 'daisy':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="20"
              cy="9.5"
              rx="4.2"
              ry="7.5"
              fill={outline}
              stroke={primary}
              strokeWidth="1.2"
              transform={`rotate(${deg} 20 20)`}
            />
          ))}
          <circle cx="20" cy="20" r="6.5" fill={secondary} stroke={outline} strokeWidth="1.8" />
          <circle cx="18.2" cy="19.2" r="1.1" fill="#2C1E18" />
          <circle cx="21.8" cy="19.2" r="1.1" fill="#2C1E18" />
          <path d="M18.5 21.8 Q20 23.2 21.5 21.8" stroke="#2C1E18" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'cakeSlice':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M8 20 L31 14 L33 31 L8 31 Z"
            fill="#F9E5C9"
            stroke={outline}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M8 24 L32 21" stroke={primary} strokeWidth="3" />
          <path
            d="M8 20 Q14 15 20 17 Q26 12 31 14 L31 18 Q25 19 20 21 Q14 20 8 23 Z"
            fill={primary}
          />
          <circle cx="24" cy="12" r="3.2" fill={secondary} stroke={outline} strokeWidth="1.5" />
        </svg>
      );

    case 'butterfly':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M20 18 C13 8 4 11 7 19 C9 23 15 22 20 20 Z M20 18 C27 8 36 11 33 19 C31 23 25 22 20 20 Z"
            fill={primary}
            stroke={outline}
            strokeWidth="2.2"
          />
          <path
            d="M20 21 C14 23 10 29 14 32 C17 33 19 27 20 23 Z M20 21 C26 23 30 29 26 32 C23 33 21 27 20 23 Z"
            fill={secondary}
            stroke={outline}
            strokeWidth="2"
          />
          <rect x="18.8" y="14" width="2.4" height="14" rx="1.2" fill="#4A3228" />
        </svg>
      );

    case 'cherry':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path d="M14 25 Q18 13 24 8 M26 26 Q25 16 24 8" fill="none" stroke={secondary} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M24 8 C29 6 33 9 31 13 C28 14 25 11 24 8 Z" fill={secondary} stroke={outline} strokeWidth="1.4" />
          <circle cx="13.5" cy="27" r="6.2" fill={primary} stroke={outline} strokeWidth="2.2" />
          <circle cx="26" cy="28" r="6.2" fill={primary} stroke={outline} strokeWidth="2.2" />
          <circle cx="11.5" cy="25" r="1.4" fill="#FFFFFF" opacity="0.75" />
          <circle cx="24" cy="26" r="1.4" fill="#FFFFFF" opacity="0.75" />
        </svg>
      );

    case 'partyHat':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M20 8 L31 33 L9 33 Z"
            fill={primary}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="7.5" r="3.5" fill={secondary} stroke={outline} strokeWidth="1.6" />
          <circle cx="17" cy="22" r="1.8" fill={outline} opacity="0.85" />
          <circle cx="23" cy="26" r="1.8" fill={secondary} />
          <circle cx="15" cy="29" r="1.6" fill={secondary} />
        </svg>
      );

    case 'sparkle':
    default:
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" style={{ filter: shadowStyle }}>
          <path
            d="M20 4 C21.5 14 26 18.5 36 20 C26 21.5 21.5 26 20 36 C18.5 26 14 21.5 4 20 C14 18.5 18.5 14 20 4 Z"
            fill={primary}
            stroke={outline}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ThemeBackdrop({
  theme,
  contained = false,
  heroEntrance = false,
}: ThemeBackdropProps) {
  const palette = theme.multiColors && theme.multiColors.length > 0
    ? theme.multiColors
    : [theme.accent, theme.secondaryAccent, theme.swatchPrimary, theme.swatchSecondary];

  const stickerList = heroEntrance ? [...STICKERS, ...ENTRANCE_EXTRA_STICKERS] : STICKERS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-0 overflow-hidden ${contained ? 'absolute' : 'fixed z-0'}`}
      style={{ background: theme.bgCanvas }}
    >
      {/* Multi-tone watercolor aura gradient */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: theme.gradientHero,
        }}
      />

      {/* Unique stationery grid + soft dot weave pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${theme.patternTint} 1.4px, transparent 1.4px), linear-gradient(to right, ${theme.patternTint} 1px, transparent 1px), linear-gradient(to bottom, ${theme.patternTint} 1px, transparent 1px)`,
          backgroundSize: '28px 28px, 56px 56px, 56px 56px',
          opacity: theme.isLight ? 0.85 : 0.45,
        }}
      />

      {/* Delicate decorative ribbon waves */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{ opacity: theme.isLight ? 0.34 : 0.16 }}
      >
        <path
          d="M-40 160 Q 260 60, 560 175 T 1240 130"
          fill="none"
          stroke={palette[0]}
          strokeWidth="2.2"
          strokeDasharray="8 10"
        />
        <path
          d="M-30 740 Q 320 630, 680 760 T 1240 690"
          fill="none"
          stroke={palette[1 % palette.length]}
          strokeWidth="2.2"
          strokeDasharray="6 11"
        />
        <circle cx="170" cy="110" r="110" fill={palette[2 % palette.length]} opacity="0.14" />
        <circle cx="1040" cy="790" r="140" fill={palette[3 % palette.length]} opacity="0.14" />
      </svg>

      {/* Colorful Confetti Dots */}
      {CONFETTI_DOTS.map((dot, idx) => (
        <span
          key={`dot-${idx}`}
          className="absolute rounded-full"
          style={{
            top: dot.top,
            left: dot.left,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            opacity: theme.isLight ? 0.68 : 0.55,
            backgroundColor: palette[dot.colorIdx % palette.length],
          }}
        />
      ))}

      {/* Cute Multi-Color Die-Cut Floating Stickers */}
      {stickerList.map((sticker, idx) => (
        <div
          key={`sticker-${idx}`}
          className={`absolute ${
            sticker.variant === 'a' ? 'animate-sticker-a' : 'animate-sticker-b'
          }`}
          style={{
            top: sticker.top,
            left: sticker.left,
            width: `${contained ? Math.round(sticker.size * 0.68) : sticker.size}px`,
            height: `${contained ? Math.round(sticker.size * 0.68) : sticker.size}px`,
            opacity: contained ? sticker.opacity * 0.72 : sticker.opacity,
            animationDelay: sticker.delay,
          }}
        >
          <div style={{ transform: `rotate(${sticker.rotate}deg)` }} className="w-full h-full">
            <CuteStickerSvg
              kind={sticker.kind}
              primary={palette[sticker.colorIdx % palette.length]}
              secondary={palette[sticker.accentIdx % palette.length]}
              isLight={theme.isLight}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
