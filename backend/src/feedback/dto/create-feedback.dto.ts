import { IsEnum, IsString, IsOptional, IsObject, MaxLength } from 'class-validator';

export enum FeedbackType {
  BUG = 'BUG',
  FEATURE = 'FEATURE',
  SUPPORT = 'SUPPORT',
  GENERAL = 'GENERAL',
}

export class CreateFeedbackDto {
  @IsEnum(FeedbackType)
  type: FeedbackType;

  @IsString()
  @MaxLength(200)
  title: string;

  @IsString()
  @MaxLength(5000)
  content: string;

  @IsOptional()
  @IsObject()
  metadata?: {
    url?: string;
    browser?: string;
    userId?: string;
    [key: string]: unknown;
  };
}
