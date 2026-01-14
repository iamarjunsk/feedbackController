import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { CreateProjectDto, UpdateProjectDto } from './dto';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async create(userId: string, dto: CreateProjectDto) {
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

  async findAll(userId: string) {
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

  async findOne(userId: string, projectId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      include: {
        _count: {
          select: { feedbacks: true },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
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

  async update(userId: string, projectId: string, dto: UpdateProjectDto) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    return this.prisma.project.update({
      where: { id: projectId },
      data: dto,
    });
  }

  async remove(userId: string, projectId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    await this.prisma.project.delete({
      where: { id: projectId },
    });

    return { message: 'Project deleted successfully' };
  }

  async regenerateApiKey(userId: string, projectId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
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
}
