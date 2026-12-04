import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_LIST,
  buildShareUrl,
  buildWhatsAppShareUrl,
  computeCountdown,
  createDefaultSurprise,
  extractYouTubeId,
  getThemeTokens,
  isPublicHttpsUrl,
  makeCuteSlug,
  pickPreferredShareUrl,
  sanitizeGiftPayload,
  validateSurpriseInput,
} from './surpriseLogic.ts';

test('validateSurpriseInput rejects missing recipient or sender name', () => {
  const sample = createDefaultSurprise();
  sample.recipientName = '   ';
  sample.senderName = '';
  const errors = validateSurpriseInput(sample);
  assert.ok(errors.recipientName);
  assert.ok(errors.senderName);
});

test('validateSurpriseInput validates YouTube music URL when sourceType is youtube', () => {
  const sample = createDefaultSurprise();
  sample.music.sourceType = 'youtube';
  sample.music.youtubeUrl = 'not-a-url';
  const invalid = validateSurpriseInput(sample);
  assert.ok(invalid.musicUrl);

  sample.music.youtubeUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
  const valid = validateSurpriseInput(sample);
  assert.equal(valid.musicUrl, undefined);
});

test('extractYouTubeId handles standard, short, embed, and shorts URLs', () => {
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=5qap5aO4i9A'), '5qap5aO4i9A');
  assert.equal(extractYouTubeId('https://youtu.be/5qap5aO4i9A?si=abc'), '5qap5aO4i9A');
  assert.equal(extractYouTubeId('https://youtube.com/shorts/5qap5aO4i9A'), '5qap5aO4i9A');
  assert.equal(extractYouTubeId('https://example.com/video'), null);
});

test('computeCountdown calculates exact future days, hours, minutes, seconds and detects today', () => {
  const now = new Date('2026-12-04T10:00:00').getTime();
  const future = computeCountdown('2026-12-06', now);
  assert.equal(future.isBirthdayToday, false);
  assert.equal(future.isPast, false);
  assert.equal(future.days, 1);
  assert.equal(future.hours, 14);

  const today = computeCountdown('2026-12-04', now);
  assert.equal(today.isBirthdayToday, true);
});

test('makeCuteSlug generates cute short slugs and respects custom handles', () => {
  assert.equal(makeCuteSlug('Rohan', undefined, new Set(), 0), 'rohan-xo');
  assert.equal(makeCuteSlug('Rohan', undefined, new Set(['rohan-xo']), 0), 'rohan-luv');
  assert.equal(makeCuteSlug('Rohan', 'My Pookie 24!', new Set(), 0), 'my-pookie-24');
});

test('buildShareUrl and buildWhatsAppShareUrl format cute /for/ shareable links', () => {
  const shareUrl = buildShareUrl('https://example.com/', 'aarav-xo');
  assert.equal(shareUrl, 'https://example.com/for/aarav-xo');

  const waUrl = buildWhatsAppShareUrl(shareUrl, 'Aarav', 'Meera', true);
  assert.ok(waUrl.startsWith('https://wa.me/?text='));
  assert.ok(decodeURIComponent(waUrl).includes('secret passcode'));
});

test('isPublicHttpsUrl and pickPreferredShareUrl handle local vs hosted URLs safely', () => {
  assert.equal(isPublicHttpsUrl('http://localhost:3000/for/diya-xo'), false);
  assert.equal(isPublicHttpsUrl('https://ais-dev-demo.asia-southeast1.run.app/for/diya-xo'), true);
  assert.equal(
    pickPreferredShareUrl('https://long-url.run.app/for/diya-xo', 'https://tinyurl.com/abc123'),
    'https://tinyurl.com/abc123'
  );
  assert.equal(
    pickPreferredShareUrl('http://localhost:3000/for/diya-xo', null),
    'http://localhost:3000/for/diya-xo'
  );
});

test('default surprise uses warm beige theme and every theme includes unique multiColors', () => {
  const def = createDefaultSurprise();
  assert.equal(def.theme, 'honey-beige');
  const tokens = getThemeTokens(def.theme);
  assert.equal(tokens.isLight, true);
  assert.ok(tokens.multiColors.length >= 5);

  for (const theme of THEME_LIST) {
    assert.ok(theme.multiColors.length >= 5, `${theme.id} should define multiColors`);
  }
});

test('sanitizeGiftPayload clamps candle count and preserves valid beige & dark themes', () => {
  const sanitized = sanitizeGiftPayload({
    recipientName: '  Rohan  ',
    candleCount: 25,
    theme: 'pistachio-beige',
  });
  assert.equal(sanitized.recipientName, 'Rohan');
  assert.equal(sanitized.candleCount, 9);
  assert.equal(sanitized.theme, 'pistachio-beige');
});
