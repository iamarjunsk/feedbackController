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
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            type: import("@prisma/client").$Enums.FeedbackType;
            title: string;
            status: import("@prisma/client").$Enums.FeedbackStatus;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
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
        status: import("@prisma/client").$Enums.FeedbackStatus;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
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
        status: import("@prisma/client").$Enums.FeedbackStatus;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        projectId: string;
    }>;
}
