import { createHmac, randomBytes, timingSafeEqual } from 'crypto';

/**
 * Guest accounts for the website / installed PWA (no Telegram).
 * Token: "g1.<24 hex id>.<hmac>" signed with a key derived from BOT_TOKEN, so no new secret is needed.
 * The user record is the normal User row with telegramId "web_<id>".
 */
const PREFIX = 'g1';

function key(botToken: string): Buffer {
  return createHmac('sha256', 'DriveMasterWebGuest').update(botToken).digest();
}

function sign(id: string, botToken: string): string {
  return createHmac('sha256', key(botToken)).update(`${PREFIX}.${id}`).digest('hex');
}

export function webUserIdFromGuest(id: string): string {
  return `web_${id}`;
}

export function createGuestToken(botToken: string): { token: string; telegramId: string } {
  const id = randomBytes(12).toString('hex');
  return { token: `${PREFIX}.${id}.${sign(id, botToken)}`, telegramId: webUserIdFromGuest(id) };
}

/** Returns "web_<id>" for a valid token, otherwise null. */
export function verifyGuestToken(token: string, botToken: string | undefined): string | null {
  if (!botToken) return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== PREFIX || !/^[0-9a-f]{24}$/.test(parts[1]) || !/^[0-9a-f]{64}$/.test(parts[2])) {
    return null;
  }
  const expected = Buffer.from(sign(parts[1], botToken), 'hex');
  const given = Buffer.from(parts[2], 'hex');
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  return webUserIdFromGuest(parts[1]);
}
