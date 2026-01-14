import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { Project, Feedback } from '@prisma/client';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {}

  async sendBugReportAlert(project: Project, feedback: Feedback) {
    const smtpHost = this.configService.get<string>('SMTP_HOST');

    // Skip if email is not configured
    if (!smtpHost || smtpHost === 'smtp.example.com') {
      this.logger.warn('Email not configured, skipping bug report alert');
      return;
    }

    try {
      await this.mailerService.sendMail({
        to: this.configService.get<string>('MAIL_FROM'),
        subject: `🐛 New Bug Report: ${feedback.title}`,
        html: `
          <h2>New Bug Report in ${project.name}</h2>
          <p><strong>Title:</strong> ${feedback.title}</p>
          <p><strong>Content:</strong></p>
          <pre>${feedback.content}</pre>
          <p><strong>Submitted at:</strong> ${feedback.createdAt.toISOString()}</p>
          ${feedback.metadata ? `<p><strong>Metadata:</strong> ${JSON.stringify(feedback.metadata)}</p>` : ''}
        `,
      });
      this.logger.log(`Bug report alert sent for feedback ${feedback.id}`);
    } catch (error) {
      this.logger.error(`Failed to send bug report alert: ${error}`);
    }
  }
}
