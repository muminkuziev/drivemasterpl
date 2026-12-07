import { BadRequestException, Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { isTheoryFreeForAll } from '../content/theory-free-for-all.util';
import { TelegramAuthGuard } from './telegram-auth.guard';

@Controller('api/profile')
@UseGuards(TelegramAuthGuard)
export class ProfileWebController {
  constructor(
    private readonly usersService: UsersService,
    private readonly config: ConfigService,
  ) {}

  @Get()
  async getProfile(@Query('telegramId') telegramId?: string) {
    if (!telegramId) throw new BadRequestException('telegramId talab qilinadi');
    const user = await this.usersService.findOrCreateByTelegramId(telegramId);
    return {
      telegramId: user.telegramId,
      isPremium: user.isPremium || isTheoryFreeForAll(),
      premiumSince: user.premiumSince,
      createdAt: user.createdAt,
      premiumPriceGrosz: 0, // fully free since 2026-12-07
      blikPhone: this.config.get<string>('ADMIN_BLIK_PHONE') || null,
    };
  }
}
