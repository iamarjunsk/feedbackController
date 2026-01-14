import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto, UpdateFeedbackStatusDto, FeedbackFilterDto } from './dto';
import { Project } from '@prisma/client';
export declare class FeedbackController {
    private readonly feedbackService;
    constructor(feedbackService: FeedbackService);
    create(req: {
        project: Project;
    }, dto: CreateFeedbackDto): Promise<{
        id: string;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        status: import("@prisma/client").$Enums.FeedbackStatus;
        createdAt: Date;
    }>;
    findAll(req: {
        user: {
            id: string;
        };
    }, projectId: string, filters: FeedbackFilterDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.FeedbackType;
        title: string;
        status: import("@prisma/client").$Enums.FeedbackStatus;
    }[]>;
    getStats(req: {
        user: {
            id: string;
        };
    }, projectId: string): Promise<{
        total: number;
        byStatus: Record<string, number>;
        byType: Record<string, number>;
    }>;
    findOne(req: {
        user: {
            id: string;
        };
    }, projectId: string, id: string): Promise<{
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
    updateStatus(req: {
        user: {
            id: string;
        };
    }, projectId: string, id: string, dto: UpdateFeedbackStatusDto): Promise<{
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
}
