import { PrismaService } from '../prisma/prisma.service';
import { CreateFeedbackDto, FeedbackFilterDto, FeedbackStatus } from './dto';
import { Project } from '@prisma/client';
import { NotificationsService } from '../notifications/notifications.service';
export declare class FeedbackService {
    private readonly prisma;
    private readonly notificationsService;
    constructor(prisma: PrismaService, notificationsService: NotificationsService);
    create(project: Project, dto: CreateFeedbackDto): Promise<{
        id: string;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        status: import("@prisma/client").$Enums.FeedbackStatus;
        createdAt: Date;
    }>;
    findAllByProject(userId: string, projectId: string, filters?: FeedbackFilterDto): Promise<{
        data: {
            id: string;
            type: import("@prisma/client").$Enums.FeedbackType;
            title: string;
            status: import("@prisma/client").$Enums.FeedbackStatus;
            createdAt: Date;
            updatedAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(userId: string, projectId: string, feedbackId: string): Promise<{
        id: string;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        content: string;
        status: import("@prisma/client").$Enums.FeedbackStatus;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
    }>;
    updateStatus(userId: string, projectId: string, feedbackId: string, status: FeedbackStatus): Promise<{
        id: string;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        content: string;
        status: import("@prisma/client").$Enums.FeedbackStatus;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
    }>;
    getStats(userId: string, projectId: string): Promise<{
        total: number;
        byStatus: Record<string, number>;
        byType: Record<string, number>;
    }>;
}
