import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { Project, Feedback } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async sendBugReportAlert(project: Project, feedback: Feedback) {
    const smtpHost = this.configService.get<string>('SMTP_HOST');
    const recipient = (project as any).user.email;
    const subject = `🐛 New Bug Report: ${feedback.title}`;

    // Skip if email is not configured
    if (!smtpHost || smtpHost === 'smtp.example.com') {
      this.logger.warn('Email not configured, skipping bug report alert');
      await this.logEmail(recipient, subject, 'SKIPPED', 'SMTP host not configured');
      return;
    }

    try {
      await this.mailerService.sendMail({
        to: recipient,
        subject: subject,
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
      await this.logEmail(recipient, subject, 'SENT', undefined, { feedbackId: feedback.id, projectId: project.id });
    } catch (error) {
      this.logger.error(`Failed to send bug report alert: ${error}`);
      await this.logEmail(recipient, subject, 'FAILED', error.message || String(error), { feedbackId: feedback.id, projectId: project.id });
    }
  }

  private async logEmail(recipient: string, subject: string, status: 'SENT' | 'FAILED' | 'SKIPPED', error?: string, metadata?: any) {
    try {
      await this.prisma.emailLog.create({
        data: {
          recipient,
          subject,
          status,
          error,
          metadata: metadata || {},
        },
      });
    } catch (e) {
      this.logger.error(`Failed to save email log: ${e}`);
    }
  }

  async getEmailLogs(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [logs, total] = await Promise.all([
      this.prisma.emailLog.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.emailLog.count(),
    ]);

    return {
      data: logs,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
