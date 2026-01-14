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
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        status: import("@prisma/client").$Enums.FeedbackStatus;
    }[]>;
    findOne(userId: string, projectId: string, feedbackId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        content: string;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        status: import("@prisma/client").$Enums.FeedbackStatus;
        projectId: string;
    }>;
    updateStatus(userId: string, projectId: string, feedbackId: string, status: FeedbackStatus): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        content: string;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        status: import("@prisma/client").$Enums.FeedbackStatus;
        projectId: string;
    }>;
    getStats(userId: string, projectId: string): Promise<{
        total: number;
        byStatus: Record<string, number>;
        byType: Record<string, number>;
    }>;
}
