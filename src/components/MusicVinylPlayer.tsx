import { useEffect, useRef, useState } from 'react';
import { Disc3, Music2, Pause, Play, Volume2, VolumeX, ExternalLink } from 'lucide-react';
import type { MusicConfig, ThemeTokens } from '../types/surprise.ts';
import { BUILTIN_TRACKS, extractYouTubeId } from '../utils/surpriseLogic.ts';
import { audioEngine } from '../utils/audioEngine.ts';

interface MusicVinylPlayerProps {
  music: MusicConfig;
  albumArtUrl: string;
  theme: ThemeTokens;
  isPlaying: boolean;
  onTogglePlay: (next: boolean) => void;
  compact?: boolean;
}

export function MusicVinylPlayer({
  music,
  albumArtUrl,
  theme,
  isPlaying,
  onTogglePlay,
  compact = false,
}: MusicVinylPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const youtubeId =
    music.sourceType === 'youtube' ? extractYouTubeId(music.youtubeUrl) : null;

  const isAudioFile =
    (music.sourceType === 'audio-url' || music.sourceType === 'uploaded') &&
    Boolean(music.audioUrl);

  const builtinMeta = BUILTIN_TRACKS[music.builtinTrackId] ?? BUILTIN_TRACKS['starlight-box'];
  const displayTitle =
    music.sourceType === 'builtin'
      ? music.trackTitle || builtinMeta.title
      : music.trackTitle || 'Our Birthday Song';
  const displayArtist =
    music.sourceType === 'builtin'
      ? music.artistName || builtinMeta.artist
      : music.artistName || 'Dedicated Track';

  useEffect(() => {
    setAudioError(null);
    if (isPlaying && !isMuted) {
      if (isAudioFile && audioRef.current) {
        audioEngine.stopBuiltinTrack();
        audioRef.current.play().catch(() => {
          setAudioError('Tap Play to start audio in your browser.');
          onTogglePlay(false);
        });
      } else if (music.sourceType === 'builtin') {
        audioEngine.startBuiltinTrack(music.builtinTrackId);
      }
    } else {
      audioEngine.stopBuiltinTrack();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }

    return () => {
      audioEngine.stopBuiltinTrack();
    };
  }, [isPlaying, isMuted, music.sourceType, music.builtinTrackId, music.audioUrl, isAudioFile]);

  const handleMuteToggle = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  return (
    <section
      aria-label="Favorite birthday music player"
      className={`rounded-3xl border backdrop-blur-md shadow-sm transition-colors ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
      style={{
        backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}EA`,
        borderColor: theme.borderSubtle,
      }}
    >
      {isAudioFile && (
        <audio
          ref={audioRef}
          src={music.audioUrl}
          loop
          preload="metadata"
          onError={() => setAudioError('Unable to load this audio source.')}
        />
      )}

      <div className={`flex ${compact ? 'flex-col gap-4' : 'flex-col sm:flex-row sm:items-center gap-6'}`}>
        {/* Vinyl disc */}
        <div className="relative shrink-0 mx-auto sm:mx-0">
          <div
            className={`relative rounded-full flex items-center justify-center shadow-2xl border border-white/15 ${
              compact ? 'w-24 h-24' : 'w-32 h-32'
            } ${isPlaying ? 'animate-spin-slow' : ''}`}
            style={{
              background:
                'radial-gradient(circle, #2a2a35 0%, #111118 42%, #1d1d26 55%, #0b0b10 72%, #171720 100%)',
            }}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/25 bg-black/40 flex items-center justify-center">
              {albumArtUrl ? (
                <img
                  src={albumArtUrl}
                  alt={displayTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Disc3 className="w-6 h-6 opacity-70" style={{ color: theme.accent }} />
              )}
            </div>
            <span
              aria-hidden="true"
              className="absolute w-2.5 h-2.5 rounded-full bg-black border border-white/40"
            />
          </div>
        </div>

        {/* Track info + controls */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-medium mb-1" style={{ color: theme.accent }}>
            <Music2 className="w-3.5 h-3.5 shrink-0" />
            <span>Our Song</span>
          </div>
          <h3
            className={`font-display font-semibold truncate ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}
            style={{ color: theme.textPrimary }}
          >
            {displayTitle}
          </h3>
          <p className="text-sm truncate mt-0.5" style={{ color: theme.textMuted }}>
            {displayArtist}
          </p>

          {audioError && (
            <p className={`text-xs mt-2 ${theme.isLight ? 'text-rose-700' : 'text-rose-300'}`} role="alert">
              {audioError}
            </p>
          )}

          {music.sourceType === 'youtube' && youtubeId ? (
            <div className="mt-4 space-y-3">
              <div className="overflow-hidden rounded-xl border aspect-video bg-black" style={{ borderColor: theme.borderSubtle }}>
                <iframe
                  title={displayTitle}
                  src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs underline-offset-4 hover:underline"
                style={{ color: theme.textMuted }}
              >
                Open on YouTube <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ) : (
            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <button
                type="button"
                onClick={() => onTogglePlay(!isPlaying)}
                aria-label={isPlaying ? `Pause ${displayTitle}` : `Play ${displayTitle}`}
                className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentText,
                }}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Pause Music' : 'Play Song'}</span>
              </button>

              <button
                type="button"
                onClick={handleMuteToggle}
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl border inline-flex items-center justify-center transition-colors cursor-pointer"
                style={{
                  borderColor: theme.borderSubtle,
                  color: theme.textPrimary,
                }}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
