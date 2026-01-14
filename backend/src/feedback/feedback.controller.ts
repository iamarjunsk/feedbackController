import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto, UpdateFeedbackStatusDto, FeedbackFilterDto } from './dto';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { JwtAuthGuard } from '../auth/guards';
import { Project } from '@prisma/client';

@Controller()
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  // Public endpoint - authenticated via API Key
  @Post('v1/submissions')
  @UseGuards(ApiKeyGuard)
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  create(
    @Request() req: { project: Project },
    @Body() dto: CreateFeedbackDto,
  ) {
    return this.feedbackService.create(req.project, dto);
  }

  // Protected endpoints - authenticated via JWT
  @Get('v1/feedback/:projectId')
  @UseGuards(JwtAuthGuard)
  findAll(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
    @Query() filters: FeedbackFilterDto,
  ) {
    return this.feedbackService.findAllByProject(req.user.id, projectId, filters);
  }

  @Get('v1/feedback/:projectId/stats')
  @UseGuards(JwtAuthGuard)
  getStats(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
  ) {
    return this.feedbackService.getStats(req.user.id, projectId);
  }

  @Get('v1/feedback/:projectId/:id')
  @UseGuards(JwtAuthGuard)
  findOne(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ) {
    return this.feedbackService.findOne(req.user.id, projectId, id);
  }

  @Patch('v1/feedback/:projectId/:id')
  @UseGuards(JwtAuthGuard)
  updateStatus(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
    @Param('id') id: string,
    @Body() dto: UpdateFeedbackStatusDto,
  ) {
    return this.feedbackService.updateStatus(req.user.id, projectId, id, dto.status);
  }
}
