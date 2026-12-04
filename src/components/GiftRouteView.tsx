import { useEffect, useState } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import type { SurpriseData, ThemeId } from '../types/surprise.ts';
import { getThemeTokens } from '../utils/surpriseLogic.ts';
import { ThemeBackdrop } from './ThemeBackdrop.tsx';
import { SurpriseExperience } from './SurpriseExperience.tsx';

interface GiftRouteViewProps {
  giftId: string;
  skipCurtain?: boolean;
  onBackToStudio: () => void;
}

export function GiftRouteView({
  giftId,
  skipCurtain = false,
  onBackToStudio,
}: GiftRouteViewProps) {
  const [status, setStatus] = useState<'loading' | 'locked' | 'ready' | 'not-found'>('loading');
  const [surprise, setSurprise] = useState<SurpriseData | null>(null);
  const [lockedMeta, setLockedMeta] = useState<{
    recipientName: string;
    senderName: string;
    theme: ThemeId;
  } | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    fetch(`/api/surprises/${encodeURIComponent(giftId)}`)
      .then(async (res) => {
        if (!res.ok) {
          if (!cancelled) setStatus('not-found');
          return;
        }
        const payload = await res.json();
        if (cancelled) return;
        if (payload.locked) {
          setLockedMeta({
            recipientName: payload.recipientName,
            senderName: payload.senderName,
            theme: payload.theme,
          });
          setStatus('locked');
        } else {
          setSurprise(payload.surprise);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('not-found');
      });

    return () => {
      cancelled = true;
    };
  }, [giftId]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError('');
    try {
      const res = await fetch(`/api/surprises/${encodeURIComponent(giftId)}/unlock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setPasscodeError(payload.error || 'Incorrect passcode.');
        return;
      }
      setSurprise(payload.surprise);
      setStatus('ready');
    } catch {
      setPasscodeError('Could not verify passcode right now.');
    }
  };

  const handleAddWish = async (author: string, message: string) => {
    const res = await fetch(`/api/surprises/${encodeURIComponent(giftId)}/wishes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author, message }),
    });
    const payload = await res.json();
    if (!res.ok) {
      throw new Error(payload.error || 'Failed to add wish');
    }
    setSurprise((prev) =>
      prev ? { ...prev, wishes: [payload.wish, ...prev.wishes] } : prev
    );
  };

  const fallbackTheme = getThemeTokens('honey-beige');

  if (status === 'loading') {
    return (
      <div
        className="relative min-h-screen flex items-center justify-center p-6"
        style={{ backgroundColor: fallbackTheme.bgCanvas, color: fallbackTheme.textPrimary }}
      >
        <ThemeBackdrop theme={fallbackTheme} heroEntrance />
        <div
          className="relative z-10 rounded-3xl border px-7 py-5 shadow-lg backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(255, 251, 244, 0.90)',
            borderColor: fallbackTheme.borderSubtle,
          }}
        >
          <p className="text-sm font-medium" style={{ color: fallbackTheme.textMuted }}>
            Preparing your birthday surprise...
          </p>
        </div>
      </div>
    );
  }

  if (status === 'not-found') {
    return (
      <div
        className="relative min-h-screen flex items-center justify-center p-6 text-center"
        style={{ backgroundColor: fallbackTheme.bgCanvas, color: fallbackTheme.textPrimary }}
      >
        <ThemeBackdrop theme={fallbackTheme} heroEntrance />
        <div
          className="relative z-10 max-w-md rounded-3xl border p-8 shadow-xl backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(255, 251, 244, 0.92)',
            borderColor: fallbackTheme.borderSubtle,
          }}
        >
          <h1 className="font-display text-3xl font-semibold">Surprise link not found</h1>
          <p className="text-sm mt-2" style={{ color: fallbackTheme.textMuted }}>
            This link may have expired or been mistyped. You can create a fresh birthday surprise right away.
          </p>
          <button
            type="button"
            onClick={onBackToStudio}
            className="mt-6 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-sm"
            style={{
              backgroundColor: fallbackTheme.accent,
              color: fallbackTheme.accentText,
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Wishcraft</span>
          </button>
        </div>
      </div>
    );
  }

  if (status === 'locked' && lockedMeta) {
    const theme = getThemeTokens(lockedMeta.theme);
    return (
      <div className="relative min-h-screen flex items-center justify-center p-6" style={{ color: theme.textPrimary }}>
        <ThemeBackdrop theme={theme} heroEntrance />
        <form
          onSubmit={handleUnlock}
          className="relative z-10 max-w-md w-full rounded-3xl border p-8 text-center shadow-2xl backdrop-blur-md"
          style={{
            backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.92)' : theme.bgSurface,
            borderColor: theme.borderSubtle,
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center border"
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
              color: theme.accent,
            }}
          >
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl font-semibold">
            Private Surprise for {lockedMeta.recipientName}
          </h1>
          <p className="text-sm mt-2" style={{ color: theme.textMuted }}>
            Enter the secret passcode shared by {lockedMeta.senderName}.
          </p>

          <label htmlFor="unlock-passcode" className="sr-only">
            Secret passcode
          </label>
          <input
            id="unlock-passcode"
            type="password"
            value={passcodeInput}
            onChange={(e) => setPasscodeInput(e.target.value)}
            placeholder="Enter secret passcode"
            className="mt-6 w-full min-h-[44px] px-4 rounded-xl border text-sm text-center focus:outline-none focus:ring-2"
            style={{
              backgroundColor: theme.isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.30)',
              borderColor: theme.borderSubtle,
              color: theme.textPrimary,
            }}
          />

          {passcodeError && (
            <p className={`text-xs mt-2 ${theme.isLight ? 'text-rose-700' : 'text-rose-300'}`} role="alert">
              {passcodeError}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 w-full min-h-[46px] rounded-xl text-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
            }}
          >
            Unlock Birthday Page
          </button>
        </form>
      </div>
    );
  }

  if (!surprise) return null;

  return (
    <SurpriseExperience
      surprise={surprise}
      skipCurtain={skipCurtain}
      onBackToStudio={onBackToStudio}
      onAddWish={handleAddWish}
    />
  );
}
