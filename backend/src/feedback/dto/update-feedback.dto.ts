import { IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum FeedbackStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export class UpdateFeedbackStatusDto {
  @ApiProperty({
    enum: FeedbackStatus,
    example: FeedbackStatus.IN_PROGRESS,
    description: 'New status for the feedback',
  })
  @IsEnum(FeedbackStatus)
  status: FeedbackStatus;
}

export class FeedbackFilterDto {
  @ApiPropertyOptional({
    enum: FeedbackStatus,
    example: FeedbackStatus.NEW,
    description: 'Filter by feedback status',
  })
  @IsOptional()
  @IsEnum(FeedbackStatus)
  status?: FeedbackStatus;

  @ApiPropertyOptional({
    example: 'BUG',
    description: 'Filter by feedback type (BUG, FEATURE, SUPPORT, GENERAL)',
  })
  @IsOptional()
  type?: string;
}
