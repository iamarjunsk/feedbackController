import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { CreateProjectDto, UpdateProjectDto } from './dto';
export declare class ProjectsService {
    private readonly prisma;
    private readonly authService;
    constructor(prisma: PrismaService, authService: AuthService);
    create(userId: string, dto: CreateProjectDto): Promise<{
        feedbackCount: number;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        apiKey: string;
        userId: string;
    }>;
    findAll(userId: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        apiKey: string;
        feedbackCount: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(userId: string, projectId: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        apiKey: string;
        feedbackCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(userId: string, projectId: string, dto: UpdateProjectDto): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        apiKey: string;
        userId: string;
    }>;
    remove(userId: string, projectId: string): Promise<{
        message: string;
    }>;
    regenerateApiKey(userId: string, projectId: string): Promise<{
        id: string;
        apiKey: string;
        message: string;
    }>;
}
