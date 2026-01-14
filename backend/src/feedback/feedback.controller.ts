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
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiSecurity,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto, UpdateFeedbackStatusDto, FeedbackFilterDto } from './dto';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { JwtAuthGuard } from '../auth/guards';
import { Project } from '@prisma/client';

@ApiTags('Feedback')
@Controller()
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  // Public endpoint - authenticated via API Key
  @Post('v1/submissions')
  @UseGuards(ApiKeyGuard)
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @ApiOperation({
    summary: 'Submit feedback (Public API)',
    description: 'Public endpoint to submit feedback. Authenticate using x-api-key header.',
  })
  @ApiSecurity('api-key')
  @ApiResponse({
    status: 201,
    description: 'Feedback submitted successfully',
    schema: {
      example: {
        id: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890',
        type: 'BUG',
        title: 'Login button not working',
        content: 'When I click the login button, nothing happens.',
        status: 'NEW',
        metadata: { url: 'https://example.com/login', browser: 'Chrome 120' },
        projectId: 'p1b2c3d4-e5f6-7890-abcd-ef1234567890',
        createdAt: '2024-01-15T10:30:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Invalid or missing API key' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded (10 requests/minute)' })
  create(
    @Request() req: { project: Project },
    @Body() dto: CreateFeedbackDto,
  ) {
    return this.feedbackService.create(req.project, dto);
  }

  // Protected endpoints - authenticated via JWT
  @Get('v1/feedback/:projectId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all feedback for a project' })
  @ApiParam({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @ApiQuery({ name: 'status', required: false, enum: ['NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'], description: 'Filter by status' })
  @ApiQuery({ name: 'type', required: false, enum: ['BUG', 'FEATURE', 'SUPPORT', 'GENERAL'], description: 'Filter by type' })
  @ApiResponse({
    status: 200,
    description: 'List of feedback items',
    schema: {
      example: {
        data: [
          {
            id: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890',
            type: 'BUG',
            title: 'Login button not working',
            status: 'NEW',
            createdAt: '2024-01-15T10:30:00.000Z',
          },
        ],
        meta: {
          total: 100,
          page: 1,
          limit: 50,
          totalPages: 2,
        },
      },
    },
  })
  findAll(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
    @Query() filters: FeedbackFilterDto,
  ) {
    console.log(`[findAll] projectId: ${projectId}, filters:`, filters);
    try {
      return this.feedbackService.findAllByProject(req.user.id, projectId, filters);
    } catch (error) {
      console.error('[findAll] Error:', error);
      throw error;
    }
  }

  @Get('v1/feedback/:projectId/stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get feedback statistics for a project' })
  @ApiParam({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @ApiResponse({
    status: 200,
    description: 'Feedback statistics',
    schema: {
      example: {
        total: 25,
        byStatus: {
          NEW: 10,
          IN_PROGRESS: 5,
          RESOLVED: 8,
          CLOSED: 2,
        },
        byType: {
          BUG: 12,
          FEATURE: 8,
          SUPPORT: 3,
          GENERAL: 2,
        },
      },
    },
  })
  getStats(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
  ) {
    return this.feedbackService.getStats(req.user.id, projectId);
  }

  @Get('v1/feedback/:projectId/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get a single feedback item' })
  @ApiParam({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @ApiParam({ name: 'id', description: 'Feedback ID (UUID)', example: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @ApiResponse({ status: 200, description: 'Feedback details' })
  @ApiResponse({ status: 404, description: 'Feedback not found' })
  findOne(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ) {
    return this.feedbackService.findOne(req.user.id, projectId, id);
  }

  @Patch('v1/feedback/:projectId/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update feedback status' })
  @ApiParam({ name: 'projectId', description: 'Project ID (UUID)', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @ApiParam({ name: 'id', description: 'Feedback ID (UUID)', example: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  @ApiResponse({
    status: 200,
    description: 'Feedback status updated',
    schema: {
      example: {
        id: 'f1b2c3d4-e5f6-7890-abcd-ef1234567890',
        status: 'IN_PROGRESS',
        updatedAt: '2024-01-15T11:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Feedback not found' })
  updateStatus(
    @Request() req: { user: { id: string } },
    @Param('projectId') projectId: string,
    @Param('id') id: string,
    @Body() dto: UpdateFeedbackStatusDto,
  ) {
    return this.feedbackService.updateStatus(req.user.id, projectId, id, dto.status);
  }
}
