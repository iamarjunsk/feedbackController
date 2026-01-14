import { IsEnum, IsString, IsOptional, IsObject, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum FeedbackType {
  BUG = 'BUG',
  FEATURE = 'FEATURE',
  SUPPORT = 'SUPPORT',
  GENERAL = 'GENERAL',
}

export class CreateFeedbackDto {
  @ApiProperty({
    enum: FeedbackType,
    example: FeedbackType.BUG,
    description: 'Type of feedback',
  })
  @IsEnum(FeedbackType)
  type: FeedbackType;

  @ApiProperty({
    example: 'Login button not working',
    description: 'Short title for the feedback',
    maxLength: 200,
  })
  @IsString()
  @MaxLength(200)
  title: string;

  @ApiProperty({
    example: 'When I click the login button on the homepage, nothing happens. I am using Chrome on macOS.',
    description: 'Detailed feedback content',
    maxLength: 5000,
  })
  @IsString()
  @MaxLength(5000)
  content: string;

  @ApiPropertyOptional({
    example: {
      url: 'https://example.com/login',
      browser: 'Chrome 120',
      userId: 'user-123',
    },
    description: 'Additional metadata about the feedback',
  })
  @IsOptional()
  @IsObject()
  metadata?: {
    url?: string;
    browser?: string;
    userId?: string;
    [key: string]: unknown;
  };
}
