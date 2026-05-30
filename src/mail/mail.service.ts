import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASS'),
      },
        tls: {
    rejectUnauthorized: false,
  },
    });
  }

  async sendActivationEmail(email: string, token: string) {
    const url = `http://localhost:4000/auth/activate/${token}`;

    await this.transporter.sendMail({
      from: `"SkillHub Academy" <${this.configService.get('MAIL_USER')}>`,
      to: email,
      subject: '✅ SkillHub Academy — Emailingizni tasdiqlang',
      html: `
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Email tasdiqlash</title>
</head>
<body style="margin:0; padding:0; background-color:#f0f4ff; font-family:'Segoe UI', Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0f4ff; padding: 40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow: 0 4px 24px rgba(79,70,229,0.10);">

          <!-- HEADER -->
          <tr>
            <td style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 40px 48px 32px; text-align:center;">
              <div style="display:inline-block; background:rgba(255,255,255,0.15); border-radius:12px; padding: 10px 22px; margin-bottom:16px;">
                <span style="font-size:22px; font-weight:800; color:#ffffff; letter-spacing:1px;">🎓 SkillHub Academy</span>
              </div>
              <h1 style="margin:0; font-size:26px; font-weight:700; color:#ffffff; line-height:1.3;">
                Xush kelibsiz!
              </h1>
              <p style="margin:10px 0 0; font-size:15px; color:rgba(255,255,255,0.85);">
                Ro'yxatdan o'tganingiz uchun rahmat
              </p>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="padding: 40px 48px 32px;">
              <p style="margin:0 0 16px; font-size:16px; color:#374151; line-height:1.6;">
                Salom! 👋
              </p>
              <p style="margin:0 0 16px; font-size:16px; color:#374151; line-height:1.6;">
                <strong>SkillHub Academy</strong> platformasida akkauntingiz muvaffaqiyatli yaratildi.
                Hisobingizni faollashtirish uchun quyidagi tugmani bosing:
              </p>

              <!-- BUTTON -->
              <table cellpadding="0" cellspacing="0" style="margin: 32px auto;">
                <tr>
                  <td align="center" style="border-radius:10px; background: linear-gradient(135deg, #4f46e5, #7c3aed);">
                    <a href="${url}"
                       style="display:inline-block; padding:14px 40px; font-size:16px; font-weight:700;
                              color:#ffffff; text-decoration:none; border-radius:10px; letter-spacing:0.5px;">
                      ✅ Emailni tasdiqlash
                    </a>
                  </td>
                </tr>
              </table>

              <!-- INFO BOX -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#f5f3ff; border-left: 4px solid #7c3aed; border-radius:8px; padding:16px 20px;">
                    <p style="margin:0; font-size:14px; color:#6d28d9; line-height:1.6;">
                      ⏰ <strong>Eslatma:</strong> Ushbu link <strong>24 soat</strong> davomida amal qiladi.
                      Muddati o'tib ketsa, qayta ro'yxatdan o'tishingiz mumkin.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:28px 0 0; font-size:14px; color:#6b7280; line-height:1.6;">
                Agar tugma ishlamasa, quyidagi linkni brauzeringizga nusxalab kiriting:
              </p>
              <p style="margin:8px 0 0; font-size:13px; word-break:break-all;">
                <a href="${url}" style="color:#4f46e5; text-decoration:none;">${url}</a>
              </p>

              <p style="margin:28px 0 0; font-size:15px; color:#374151;">
                Agar siz bu so'rovni yubormagan bo'lsangiz, ushbu xatni e'tiborsiz qoldiring.
              </p>
            </td>
          </tr>

          <!-- DIVIDER -->
          <tr>
            <td style="padding: 0 48px;">
              <hr style="border:none; border-top:1px solid #e5e7eb; margin:0;" />
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding: 28px 48px 36px; text-align:center;">
              <p style="margin:0 0 6px; font-size:13px; color:#9ca3af;">
                © 2026 <strong style="color:#4f46e5;">SkillHub Academy</strong>. Barcha huquqlar himoyalangan.
              </p>
              <p style="margin:0; font-size:12px; color:#d1d5db;">
                Bu xat avtomatik yuborilgan. Iltimos, javob qaytarmang.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
      `,
    });
  }
}