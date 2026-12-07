import { Controller, HttpException, HttpStatus, Post, Req, ServiceUnavailableException } from '@nestjs/common';
import type { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { createGuestToken } from './web-guest-token.util';

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 60;

/** POST /api/auth/guest — start without Telegram (website / PWA). */
@Controller('api/auth')
export class WebAuthController {
  private readonly hits = new Map<string, { count: number; since: number }>();

  constructor(private readonly config: ConfigService) {}

  @Post('guest')
  guest(@Req() req: Request) {
    // Render sits behind a proxy: the client is the first X-Forwarded-For entry.
    const fwd = req.headers['x-forwarded-for'];
    const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(',')[0].trim() || req.ip || 'unknown';
    const now = Date.now();
    const entry = this.hits.get(ip);
    if (!entry || now - entry.since > WINDOW_MS) {
      this.hits.set(ip, { count: 1, since: now });
      if (this.hits.size > 10_000) this.hits.clear();
    } else if (++entry.count > MAX_PER_WINDOW) {
      throw new HttpException({ code: 'TOO_MANY_GUESTS' }, HttpStatus.TOO_MANY_REQUESTS);
    }
    const botToken = this.config.get<string>('BOT_TOKEN');
    if (!botToken) throw new ServiceUnavailableException('auth not configured');
    return createGuestToken(botToken);
  }
}
