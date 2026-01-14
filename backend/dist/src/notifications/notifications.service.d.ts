import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { Project, Feedback } from '@prisma/client';
export declare class NotificationsService {
    private readonly mailerService;
    private readonly configService;
    private readonly logger;
    constructor(mailerService: MailerService, configService: ConfigService);
    sendBugReportAlert(project: Project, feedback: Feedback): Promise<void>;
}
