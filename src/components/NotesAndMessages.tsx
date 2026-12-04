import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Lock, Mail, MailOpen, Send, Unlock } from 'lucide-react';
import type { FriendMessage, NoteCard, ThemeTokens } from '../types/surprise.ts';
import { audioEngine } from '../utils/audioEngine.ts';

interface NotesAndMessagesProps {
  letterTitle: string;
  letterPages: string[];
  senderName: string;
  comfortNotes: NoteCard[];
  secretMessage: string;
  wishes: FriendMessage[];
  onAddWish: (author: string, message: string) => Promise<void>;
  theme: ThemeTokens;
  compact?: boolean;
}

export function NotesAndMessages({
  letterTitle,
  letterPages,
  senderName,
  comfortNotes,
  secretMessage,
  wishes,
  onAddWish,
  theme,
  compact = false,
}: NotesAndMessagesProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [openedNoteIds, setOpenedNoteIds] = useState<string[]>([]);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const [wishAuthor, setWishAuthor] = useState('');
  const [wishBody, setWishBody] = useState('');
  const [wishStatus, setWishStatus] = useState<'idle' | 'saving' | 'error'>('idle');
  const [wishError, setWishError] = useState('');

  const safePages = letterPages.length > 0 ? letterPages : ['Happy Birthday!'];
  const currentPage = Math.min(pageIndex, safePages.length - 1);

  const toggleNote = (id: string) => {
    if (!openedNoteIds.includes(id)) {
      audioEngine.playEnvelopeOpen();
      setOpenedNoteIds((prev) => [...prev, id]);
    } else {
      setOpenedNoteIds((prev) => prev.filter((item) => item !== id));
    }
  };

  const handleRevealSecret = () => {
    if (!secretRevealed) {
      audioEngine.playCelebrationChime();
    }
    setSecretRevealed(!secretRevealed);
  };

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishAuthor.trim() || !wishBody.trim()) {
      setWishError('Please enter your name and birthday message.');
      return;
    }
    setWishError('');
    setWishStatus('saving');
    try {
      await onAddWish(wishAuthor.trim(), wishBody.trim());
      setWishAuthor('');
      setWishBody('');
      setWishStatus('idle');
    } catch {
      setWishStatus('error');
      setWishError('Could not save your note right now.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Authentic Floating Stationery Paper Letter */}
      <section
        aria-label="Heartfelt birthday letter"
        className={`rounded-3xl border backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
        style={{
          backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}F2`,
          borderColor: theme.borderSubtle,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <p className="text-xs font-medium mb-1 inline-flex items-center gap-1.5" style={{ color: theme.accent }}>
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Personal Letter</span>
            </p>
            <h3
              className={`font-display font-semibold ${compact ? 'text-2xl' : 'text-3xl'}`}
              style={{ color: theme.textPrimary }}
            >
              {letterTitle}
            </h3>
          </div>
          <span className="text-xs font-mono-num" style={{ color: theme.textMuted }}>
            Page {currentPage + 1} / {safePages.length}
          </span>
        </div>

        {/* Floating Original Paper Letter Card */}
        <div className="relative pt-3 pb-2">
          {/* Decorative masking tape holding the letter */}
          <div
            aria-hidden="true"
            className="w-20 h-5 mx-auto -mb-2.5 relative z-20 rounded-sm shadow-sm rotate-[-2deg]"
            style={{
              backgroundColor: 'rgba(233, 196, 106, 0.72)',
              border: '1px dashed rgba(120, 82, 30, 0.25)',
            }}
          />

          <div
            className="animate-letter-float relative z-10 rounded-xl border border-[#DFC8A4] overflow-hidden"
            style={{
              backgroundColor: '#FBF3E4',
              boxShadow: theme.isLight
                ? '0 18px 36px rgba(92, 58, 46, 0.16)'
                : '0 20px 45px rgba(0,0,0,0.45)',
              backgroundImage:
                'repeating-linear-gradient(180deg, transparent 0px, transparent 31px, rgba(168, 134, 96, 0.14) 32px)',
              color: '#2C1D16',
            }}
          >
            {/* Airmail top border stripe */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full"
              style={{
                background:
                  'repeating-linear-gradient(135deg, #D9536F 0px, #D9536F 10px, #FBF3E4 10px, #FBF3E4 18px, #4F7CAC 18px, #4F7CAC 28px, #FBF3E4 28px, #FBF3E4 36px)',
              }}
            />

            <div className={`${compact ? 'p-5' : 'p-6 sm:p-9'} min-h-[210px] flex flex-col justify-between`}>
              {/* Top postage stamp + salutation row */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <p className="font-display italic text-xl sm:text-2xl font-semibold text-[#5C3A2E]">
                  Dearest,
                </p>

                {/* Vintage heart postage stamp */}
                <div
                  aria-hidden="true"
                  className="shrink-0 w-14 h-16 rounded border-2 border-dashed border-[#C79A74] bg-[#F5E6CC] flex flex-col items-center justify-center rotate-[4deg] shadow-sm"
                >
                  <Heart className="w-5 h-5 text-[#C94A6A] fill-[#C94A6A]" />
                  <span className="text-[8px] font-mono-num uppercase tracking-wider text-[#6E4A3A] mt-1">
                    With Love
                  </span>
                </div>
              </div>

              {/* Letter body with smooth page turn */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentPage}
                  initial={{ opacity: 0, y: 8, rotateX: 8 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-lg sm:text-xl leading-[32px] whitespace-pre-line text-[#2C1D16]"
                >
                  {safePages[currentPage]}
                </motion.p>
              </AnimatePresence>

              {/* Signature & Wax Seal */}
              <div className="mt-7 pt-4 border-t border-[#DEC9AA] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Cute Red Wax Seal */}
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#B93857] shadow-inner border-2 border-[#D96B84] flex items-center justify-center shrink-0"
                  >
                    <Heart className="w-4 h-4 text-[#FFE4EA] fill-[#FFE4EA]" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#7A5949]">
                      Always yours
                    </span>
                    <span className="font-display italic text-xl font-bold text-[#3B231A]">
                      — {senderName}
                    </span>
                  </div>
                </div>

                {safePages.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPageIndex(Math.max(0, currentPage - 1))}
                      disabled={currentPage === 0}
                      aria-label="Previous letter page"
                      className="min-h-[40px] min-w-[40px] rounded-lg border border-[#C7AE8D] bg-[#F5E8D3] text-[#3B231A] flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed hover:bg-[#ECD9BC] transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageIndex(Math.min(safePages.length - 1, currentPage + 1))}
                      disabled={currentPage === safePages.length - 1}
                      aria-label="Next letter page"
                      className="min-h-[40px] min-w-[40px] rounded-lg border border-[#C7AE8D] bg-[#F5E8D3] text-[#3B231A] flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed hover:bg-[#ECD9BC] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cute Sealed Envelope Comfort Notes */}
      {comfortNotes.length > 0 && (
        <section
          aria-label="Open-when personal notes"
          className={`rounded-3xl border backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
          style={{
            backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}F2`,
            borderColor: theme.borderSubtle,
          }}
        >
          <div className="mb-5">
            <p className="text-xs font-medium mb-1" style={{ color: theme.accent }}>
              Little Love Envelopes
            </p>
            <h3
              className={`font-display font-semibold ${compact ? 'text-2xl' : 'text-3xl'}`}
              style={{ color: theme.textPrimary }}
            >
              Notes to open whenever you want
            </h3>
          </div>

          <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {comfortNotes.map((note) => {
              const isOpen = openedNoteIds.includes(note.id);
              return (
                <motion.button
                  key={note.id}
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  aria-expanded={isOpen}
                  whileTap={{ scale: 0.985 }}
                  className="text-left rounded-2xl border p-4 sm:p-5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-current/40 relative overflow-hidden"
                  style={{
                    backgroundColor: isOpen
                      ? '#FBF3E4'
                      : theme.isLight
                      ? 'rgba(255, 255, 255, 0.72)'
                      : theme.bgCanvas,
                    borderColor: isOpen ? '#DFC69B' : theme.borderSubtle,
                    color: isOpen ? '#2C1D16' : theme.textPrimary,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold">
                      {note.prompt}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: isOpen ? 'rgba(185, 56, 87, 0.14)' : theme.accentSoft,
                      }}
                    >
                      {isOpen ? (
                        <MailOpen className="w-4 h-4 text-[#B93857]" />
                      ) : (
                        <Mail className="w-4 h-4" style={{ color: theme.accent }} />
                      )}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="font-display text-base sm:text-lg leading-relaxed mt-3 pt-3 border-t border-[#DEC9AA] text-[#2C1D16]"
                      >
                        {note.message}
                      </motion.p>
                    ) : (
                      <p className="text-xs mt-1.5" style={{ color: theme.textMuted }}>
                        Tap to break the heart seal
                      </p>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* Tap-to-Reveal Secret Message */}
      {secretMessage && (
        <section
          aria-label="Secret birthday surprise note"
          className={`rounded-3xl border text-center backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
          style={{
            backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}F2`,
            borderColor: theme.borderSubtle,
          }}
        >
          <p className="text-xs font-medium mb-1" style={{ color: theme.accent }}>
            Secret Postscript
          </p>
          <h3
            className={`font-display font-semibold mb-4 ${compact ? 'text-xl' : 'text-2xl'}`}
            style={{ color: theme.textPrimary }}
          >
            One final hidden note
          </h3>

          <button
            type="button"
            onClick={handleRevealSecret}
            aria-expanded={secretRevealed}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            style={{
              backgroundColor: secretRevealed ? theme.accentSoft : theme.accent,
              borderColor: secretRevealed ? theme.accent : 'transparent',
              color: secretRevealed ? theme.accent : theme.accentText,
            }}
          >
            {secretRevealed ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{secretRevealed ? 'Hide Secret Note' : 'Tap to Reveal Secret'}</span>
          </button>

          <AnimatePresence>
            {secretRevealed && (
              <motion.p
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-5 text-sm sm:text-base max-w-lg mx-auto leading-relaxed"
                style={{ color: theme.textPrimary }}
              >
                {secretMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </section>
      )}

      {/* Birthday Messages & Guest Wishes Wall */}
      <section
        aria-label="Birthday messages wall"
        className={`rounded-3xl border backdrop-blur-md shadow-sm ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
        style={{
          backgroundColor: theme.isLight ? 'rgba(255, 251, 244, 0.88)' : `${theme.bgSurface}F2`,
          borderColor: theme.borderSubtle,
        }}
      >
        <div className="mb-5">
          <p className="text-xs font-medium mb-1" style={{ color: theme.accent }}>
            Messages & Replies
          </p>
          <h3
            className={`font-display font-semibold ${compact ? 'text-2xl' : 'text-3xl'}`}
            style={{ color: theme.textPrimary }}
          >
            Birthday wall
          </h3>
        </div>

        <div className={`grid gap-3 mb-6 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
          {wishes.map((w) => (
            <article
              key={w.id}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: theme.isLight ? 'rgba(255, 255, 255, 0.72)' : theme.bgCanvas,
                borderColor: theme.borderSubtle,
              }}
            >
              <p className="text-sm leading-relaxed" style={{ color: theme.textPrimary }}>
                “{w.message}”
              </p>
              <p className="text-xs font-medium mt-2" style={{ color: theme.accent }}>
                — {w.author}
              </p>
            </article>
          ))}
        </div>

        <form onSubmit={handleWishSubmit} className="space-y-3 pt-4 border-t" style={{ borderColor: theme.borderSubtle }}>
          <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
            Add a birthday wish or thank-you note
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="wish-author-input" className="sr-only">
                Your name
              </label>
              <input
                id="wish-author-input"
                type="text"
                value={wishAuthor}
                onChange={(e) => setWishAuthor(e.target.value)}
                placeholder="Your name"
                maxLength={50}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: theme.isLight ? 'rgba(255, 255, 255, 0.82)' : 'rgba(0, 0, 0, 0.25)',
                  borderColor: theme.borderSubtle,
                  color: theme.textPrimary,
                }}
              />
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <label htmlFor="wish-message-input" className="sr-only">
                Write a birthday message
              </label>
              <input
                id="wish-message-input"
                type="text"
                value={wishBody}
                onChange={(e) => setWishBody(e.target.value)}
                placeholder="Write a warm message..."
                maxLength={240}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: theme.isLight ? 'rgba(255, 255, 255, 0.82)' : 'rgba(0, 0, 0, 0.25)',
                  borderColor: theme.borderSubtle,
                  color: theme.textPrimary,
                }}
              />
              <button
                type="submit"
                disabled={wishStatus === 'saving'}
                aria-label="Post birthday message"
                className="min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentText,
                }}
              >
                <Send className="w-4 h-4" />
                <span>Post</span>
              </button>
            </div>
          </div>
          {wishError && (
            <p className={`text-xs ${theme.isLight ? 'text-rose-700' : 'text-rose-300'}`} role="alert">
              {wishError}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
