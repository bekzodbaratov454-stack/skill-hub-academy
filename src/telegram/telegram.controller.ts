// src/telegram/telegram.controller.ts
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('telegram')
export class TelegramController {
  constructor(private readonly telegramService: TelegramService) {}

  // Student: saytda "Telegramni ulash" tugmasini bosadi
  // GET /telegram/link  → t.me/bot?start=userId linki qaytadi
  @Get('link')
  getLink(@CurrentUser() user: any) {
    return {
      success: true,
      link: this.telegramService.getTelegramLink(user.sub),
    };
  }

  // Student: qo'lda telegram_id kiritmoqchi bo'lsa (backup usul)
  // POST /telegram/connect  body: { telegram_id: "123456789" }
  @Post('connect')
  connect(
    @Body('telegram_id') telegramId: string,
    @CurrentUser() user: any,
  ) {
    return this.telegramService.connectTelegram(user.sub, telegramId);
  }

  // O'qituvchi: vazifa bo'yicha reminder yuboradi
  // POST /telegram/remind/:taskId
  @UseGuards(RolesGuard)
  @Roles('teacher')
  @Post('remind/:taskId')
  sendReminder(
    @Param('taskId') taskId: string,
    @CurrentUser() user: any,
  ) {
    return this.telegramService.sendReminder(taskId, user.sub);
  }
}