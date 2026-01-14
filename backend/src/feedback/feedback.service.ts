import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFeedbackDto, FeedbackFilterDto, FeedbackStatus } from './dto';
import { Project, FeedbackType as PrismaFeedbackType, FeedbackStatus as PrismaFeedbackStatus } from '@prisma/client';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class FeedbackService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async create(project: Project, dto: CreateFeedbackDto) {
    const feedback = await this.prisma.feedback.create({
      data: {
        type: dto.type as unknown as PrismaFeedbackType,
        title: dto.title,
        content: dto.content,
        metadata: dto.metadata ? (dto.metadata as object) : undefined,
        projectId: project.id,
      },
    });

    // Send email notification for bug reports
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

  async findAllByProject(userId: string, projectId: string, filters?: FeedbackFilterDto) {
    // Verify project ownership
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    const where: {
      projectId: string;
      status?: PrismaFeedbackStatus;
      type?: PrismaFeedbackType;
    } = { projectId };

    if (filters?.status) {
      where.status = filters.status as unknown as PrismaFeedbackStatus;
    }

    if (filters?.type) {
      where.type = filters.type as unknown as PrismaFeedbackType;
    }

    return this.prisma.feedback.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        type: true,
        title: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(userId: string, projectId: string, feedbackId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    const feedback = await this.prisma.feedback.findUnique({
      where: { id: feedbackId },
    });

    if (!feedback || feedback.projectId !== projectId) {
      throw new NotFoundException('Feedback not found');
    }

    return feedback;
  }

  async updateStatus(userId: string, projectId: string, feedbackId: string, status: FeedbackStatus) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    const feedback = await this.prisma.feedback.findUnique({
      where: { id: feedbackId },
    });

    if (!feedback || feedback.projectId !== projectId) {
      throw new NotFoundException('Feedback not found');
    }

    return this.prisma.feedback.update({
      where: { id: feedbackId },
      data: { status: status as unknown as PrismaFeedbackStatus },
    });
  }

  async getStats(userId: string, projectId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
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
      }, {} as Record<string, number>),
      byType: byType.reduce((acc, item) => {
        acc[item.type] = item._count;
        return acc;
      }, {} as Record<string, number>),
    };
  }
}
