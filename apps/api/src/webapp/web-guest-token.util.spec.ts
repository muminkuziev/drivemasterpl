import { createGuestToken, verifyGuestToken } from './web-guest-token.util';

describe('web guest token', () => {
  const secret = '123:abc';
  it('round-trips', () => {
    const { token, telegramId } = createGuestToken(secret);
    expect(telegramId).toMatch(/^web_[0-9a-f]{24}$/);
    expect(verifyGuestToken(token, secret)).toBe(telegramId);
  });
  it('rejects tampering, other keys and junk', () => {
    const { token } = createGuestToken(secret);
    const parts = token.split('.');
    parts[1] = parts[1].replace(/^./, (c) => (c === 'a' ? 'b' : 'a'));
    expect(verifyGuestToken(parts.join('.'), secret)).toBeNull();
    expect(verifyGuestToken(token, 'other')).toBeNull();
    expect(verifyGuestToken('g1.x.y', secret)).toBeNull();
    expect(verifyGuestToken(token, undefined)).toBeNull();
  });
});
