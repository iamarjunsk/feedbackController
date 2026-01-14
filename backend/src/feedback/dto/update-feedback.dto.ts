import { IsEnum, IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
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
    description: 'Filter by feedback type (BUG, FEATURE, SUPPORT, GENERAL)',
    example: 'BUG',
  })
  @IsOptional()
  type?: string;

  @ApiPropertyOptional({
    description: 'Page number (starts from 1)',
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Number of items per page',
    default: 50,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 50;
}
