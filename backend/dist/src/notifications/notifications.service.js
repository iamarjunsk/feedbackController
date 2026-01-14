"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const mailer_1 = require("@nestjs-modules/mailer");
const config_1 = require("@nestjs/config");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    mailerService;
    configService;
    logger = new common_1.Logger(NotificationsService_1.name);
    constructor(mailerService, configService) {
        this.mailerService = mailerService;
        this.configService = configService;
    }
    async sendBugReportAlert(project, feedback) {
        const smtpHost = this.configService.get('SMTP_HOST');
        if (!smtpHost || smtpHost === 'smtp.example.com') {
            this.logger.warn('Email not configured, skipping bug report alert');
            return;
        }
        try {
            await this.mailerService.sendMail({
                to: this.configService.get('MAIL_FROM'),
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
        }
        catch (error) {
            this.logger.error(`Failed to send bug report alert: ${error}`);
        }
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mailer_1.MailerService,
        config_1.ConfigService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map