import { BadRequestException, Body, Controller, Get, GoneException, Post, Query, UseGuards } from '@nestjs/common';
import { PaymentsService } from '../payments/payments.service';
import { UsersService } from '../users/users.service';
import { TelegramAuthGuard } from './telegram-auth.guard';

@Controller('api/payments')
@UseGuards(TelegramAuthGuard)
export class PaymentsWebController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly usersService: UsersService,
  ) {}

  @Post('request-premium')
  requestPremium(@Body() _body: { telegramId?: string; phone?: string }) {
    // DriveMaster is fully free (2026-12-07): no new payment requests. Old rows stay as history.
    throw new GoneException({ statusCode: 410, code: 'APP_IS_FREE', message: "DriveMaster to'liq bepul" });
  }

  @Get('my-status')
  async myStatus(@Query('telegramId') telegramId?: string) {
    if (!telegramId) throw new BadRequestException('telegramId talab qilinadi');
    const user = await this.usersService.findOrCreateByTelegramId(telegramId);
    return this.paymentsService.getLatestForUser(user.id);
  }
}
