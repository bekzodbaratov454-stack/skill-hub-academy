import { Injectable, NotFoundException, ForbiddenException, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Telegraf } from 'telegraf';
import { SocksProxyAgent } from 'socks-proxy-agent';
import { Task, TaskDocument } from 'src/modules/models/task.schema';
import { Course, CourseDocument } from 'src/modules/models/course.schema';
import { Enrollment, EnrollmentDocument } from 'src/modules/models/enrollment.schema';
import { User, UserDocument } from 'src/modules/models/user.schema';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot: Telegraf;

  constructor(
    private configService: ConfigService,
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
    @InjectModel(Enrollment.name) private enrollmentModel: Model<EnrollmentDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {
    const proxyUrl = this.configService.get<string>('TELEGRAM_PROXY');

    this.bot = new Telegraf(this.configService.getOrThrow('TELEGRAM_BOT_TOKEN'), {
      telegram: proxyUrl ? { agent: new SocksProxyAgent(proxyUrl) as any } : {},
    });
  }

  onModuleInit() {
    this.bot.start(async (ctx) => {
      const telegramId = ctx.from.id.toString();
      const name = ctx.from.first_name;

      // URL dan userId olish: /start 507f1f77bcf86cd799439011
      const userId = ctx.startPayload;

      if (userId) {
        await this.userModel.findByIdAndUpdate(userId, { telegram_id: telegramId });
        await ctx.reply(
          `✅ Salom, ${name}!\n\nTelegramingiz SkillHub Academy ga muvaffaqiyatli ulandi!\n\nEndi o'qituvchilaringiz yuborgan eslatmalarni shu yerda olasiz. 🎓`
        );
      } else {
        await ctx.reply(
          `👋 Salom, ${name}!\n\nSkillHub Academy botiga xush kelibsiz!\n\nTelegramni ulash uchun saytdagi profilingizga o'ting.`
        );
      }
    });

    this.bot.launch();
    console.log('Telegram bot ishga tushdi ✅');
  }

  getTelegramLink(userId: string): string {
    const botUsername = this.configService.getOrThrow('TELEGRAM_BOT_USERNAME');
    return `https://t.me/${botUsername}?start=${userId}`;
  }



async connectTelegram(userId: string, telegramId: string) {
  await this.userModel.findByIdAndUpdate(userId, { telegram_id: telegramId });
  return { success: true, message: 'Telegram ulandi' };
}

  async sendReminder(taskId: string, teacherId: string) {
    const task = await this.taskModel.findById(taskId);
    if (!task) throw new NotFoundException('Task topilmadi');

    const course = await this.courseModel.findById(task.course_id);
    if (!course) throw new NotFoundException('Kurs topilmadi');

    if (course.teacher_id._id?.toString() !== teacherId && course.teacher_id.toString() !== teacherId) {

      throw new ForbiddenException('Bu task sizniki emas');
    }

    const enrollments = await this.enrollmentModel
      .find({ course_id: course._id })
      .populate<{ student_id: UserDocument }>('student_id');

    const deadline = new Date(task.deadline).toLocaleDateString('uz-UZ', {
      day: '2-digit', month: '2-digit', year: 'numeric',
    });

    const message =
      `📚 *SkillHub Academy — Eslatma!*\n\n` +
      `📝 Vazifa: *${task.title}*\n` +
      `📖 Kurs: *${course.title}*\n` +
      `⏰ Muddat: *${deadline}*\n\n` +
      `${task.description}\n\n` +
      `_Vaqtida topshiring\\!_`;

    let sent = 0;
    let skipped = 0;

    for (const enrollment of enrollments) {
      const student = enrollment.student_id as UserDocument;
      if (!student?.telegram_id) { skipped++; continue; }

      try {
        await this.bot.telegram.sendMessage(student.telegram_id, message, {
          parse_mode: 'MarkdownV2',
        });
        sent++;
      } catch {
        skipped++;
      }
    }

    return {
      success: true,
      message: `Yuborildi: ${sent} ta, Telegram ulanmagan: ${skipped} ta`,
    };
  }
}