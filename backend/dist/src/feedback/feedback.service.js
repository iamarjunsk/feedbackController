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
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeedbackService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let FeedbackService = class FeedbackService {
    prisma;
    notificationsService;
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
    async create(project, dto) {
        const feedback = await this.prisma.feedback.create({
            data: {
                type: dto.type,
                title: dto.title,
                content: dto.content,
                metadata: dto.metadata ? dto.metadata : undefined,
                projectId: project.id,
            },
        });
        if (dto.type === 'BUG') {
            await this.notificationsService.sendBugReportAlert(project, feedback);
        }
        return {
            id: feedback.id,
            type: feedback.type,
            title: feedback.title,
            status: feedback.status,
            createdAt: feedback.createdAt,
        };
    }
    async findAllByProject(userId, projectId, filters) {
        console.log(`[FeedbackService] findAllByProject: userId=${userId}, projectId=${projectId}`);
        let project;
        try {
            project = await this.prisma.project.findUnique({
                where: { id: projectId },
            });
            console.log(`[FeedbackService] Project found:`, project ? project.id : 'null');
        }
        catch (err) {
            console.error(`[FeedbackService] Error finding project:`, err);
            throw err;
        }
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            console.warn(`[FeedbackService] Access denied: Project owner ${project.userId} !== Request user ${userId}`);
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        const where = { projectId };
        if (filters?.status) {
            where.status = filters.status;
        }
        if (filters?.type) {
            where.type = filters.type;
        }
        console.log(`[FeedbackService] Querying feedback with where:`, JSON.stringify(where));
        try {
            const page = filters?.page || 1;
            const limit = filters?.limit || 50;
            const skip = (page - 1) * limit;
            const [feedbacks, total] = await Promise.all([
                this.prisma.feedback.findMany({
                    where,
                    orderBy: { createdAt: 'desc' },
                    skip,
                    take: limit,
                    select: {
                        id: true,
                        type: true,
                        title: true,
                        status: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                }),
                this.prisma.feedback.count({ where }),
            ]);
            console.log(`[FeedbackService] Found ${feedbacks.length} items (Total: ${total})`);
            return {
                data: feedbacks,
                meta: {
                    total,
                    page,
                    limit,
                    totalPages: Math.ceil(total / limit),
                },
            };
        }
        catch (err) {
            console.error(`[FeedbackService] Error querying feedback:`, err);
            throw err;
        }
    }
    async findOne(userId, projectId, feedbackId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        const feedback = await this.prisma.feedback.findUnique({
            where: { id: feedbackId },
        });
        if (!feedback || feedback.projectId !== projectId) {
            throw new common_1.NotFoundException('Feedback not found');
        }
        return feedback;
    }
    async updateStatus(userId, projectId, feedbackId, status) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        const feedback = await this.prisma.feedback.findUnique({
            where: { id: feedbackId },
        });
        if (!feedback || feedback.projectId !== projectId) {
            throw new common_1.NotFoundException('Feedback not found');
        }
        return this.prisma.feedback.update({
            where: { id: feedbackId },
            data: { status: status },
        });
    }
    async getStats(userId, projectId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        const [total, byStatus, byType] = await Promise.all([
            this.prisma.feedback.count({ where: { projectId } }),
            this.prisma.feedback.groupBy({
                by: ['status'],
                where: { projectId },
                _count: true,
            }),
            this.prisma.feedback.groupBy({
                by: ['type'],
                where: { projectId },
                _count: true,
            }),
        ]);
        return {
            total,
            byStatus: byStatus.reduce((acc, item) => {
                acc[item.status] = item._count;
                return acc;
            }, {}),
            byType: byType.reduce((acc, item) => {
                acc[item.type] = item._count;
                return acc;
            }, {}),
        };
    }
};
exports.FeedbackService = FeedbackService;
exports.FeedbackService = FeedbackService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], FeedbackService);
//# sourceMappingURL=feedback.service.js.map