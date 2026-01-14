import { ProjectsService } from './projects.service';
import { CreateProjectDto, UpdateProjectDto } from './dto';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    create(req: {
        user: {
            id: string;
        };
    }, dto: CreateProjectDto): Promise<{
        feedbackCount: number;
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        apiKey: string;
        userId: string;
    }>;
    findAll(req: {
        user: {
            id: string;
        };
    }): Promise<{
        id: string;
        name: string;
        description: string | null;
        apiKey: string;
        feedbackCount: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(req: {
        user: {
            id: string;
        };
    }, id: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        apiKey: string;
        feedbackCount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(req: {
        user: {
            id: string;
        };
    }, id: string, dto: UpdateProjectDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        apiKey: string;
        userId: string;
    }>;
    remove(req: {
        user: {
            id: string;
        };
    }, id: string): Promise<{
        message: string;
    }>;
    regenerateKey(req: {
        user: {
            id: string;
        };
    }, id: string): Promise<{
        id: string;
        apiKey: string;
        message: string;
    }>;
}
