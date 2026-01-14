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
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const auth_service_1 = require("../auth/auth.service");
let ProjectsService = class ProjectsService {
    prisma;
    authService;
    constructor(prisma, authService) {
        this.prisma = prisma;
        this.authService = authService;
    }
    async create(userId, dto) {
        const apiKey = this.authService.generateApiKey();
        const project = await this.prisma.project.create({
            data: {
                name: dto.name,
                description: dto.description,
                apiKey,
                userId,
            },
        });
        return {
            ...project,
            feedbackCount: 0,
        };
    }
    async findAll(userId) {
        const projects = await this.prisma.project.findMany({
            where: { userId },
            include: {
                _count: {
                    select: { feedbacks: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        return projects.map((project) => ({
            id: project.id,
            name: project.name,
            description: project.description,
            apiKey: project.apiKey,
            feedbackCount: project._count.feedbacks,
            createdAt: project.createdAt,
            updatedAt: project.updatedAt,
        }));
    }
    async findOne(userId, projectId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            include: {
                _count: {
                    select: { feedbacks: true },
                },
            },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        return {
            id: project.id,
            name: project.name,
            description: project.description,
            apiKey: project.apiKey,
            feedbackCount: project._count.feedbacks,
            createdAt: project.createdAt,
            updatedAt: project.updatedAt,
        };
    }
    async update(userId, projectId, dto) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        return this.prisma.project.update({
            where: { id: projectId },
            data: dto,
        });
    }
    async remove(userId, projectId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        await this.prisma.project.delete({
            where: { id: projectId },
        });
        return { message: 'Project deleted successfully' };
    }
    async regenerateApiKey(userId, projectId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        if (project.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        const newApiKey = this.authService.generateApiKey();
        const updatedProject = await this.prisma.project.update({
            where: { id: projectId },
            data: { apiKey: newApiKey },
        });
        return {
            id: updatedProject.id,
            apiKey: updatedProject.apiKey,
            message: 'API key regenerated successfully',
        };
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        auth_service_1.AuthService])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map