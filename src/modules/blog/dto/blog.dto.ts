import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsBoolean, IsOptional, IsIn } from 'class-validator';

export class CreateBlogDto {
  @ApiProperty({ description: 'Blog post title' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'URL-friendly slug' })
  @IsString()
  slug: string;

  @ApiProperty({ description: 'Blog post content (HTML/markdown)' })
  @IsString()
  content: string;

  @ApiPropertyOptional({ description: 'Short excerpt' })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiProperty({
    description: 'Target platform',
    enum: ['youtube', 'facebook', 'instagram', 'tiktok', 'universal'],
  })
  @IsString()
  @IsIn(['youtube', 'facebook', 'instagram', 'tiktok', 'universal'])
  platform: 'youtube' | 'facebook' | 'instagram' | 'tiktok' | 'universal';

  @ApiPropertyOptional({ description: 'Featured image URL' })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Author name' })
  @IsOptional()
  @IsString()
  author?: string;

  @ApiPropertyOptional({ description: 'Publish status' })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}

export class UpdateBlogDto {
  @ApiPropertyOptional({ description: 'Blog post title' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ description: 'URL-friendly slug' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ description: 'Blog post content (HTML/markdown)' })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiPropertyOptional({ description: 'Short excerpt' })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiPropertyOptional({
    description: 'Target platform',
    enum: ['youtube', 'facebook', 'instagram', 'tiktok', 'universal'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['youtube', 'facebook', 'instagram', 'tiktok', 'universal'])
  platform?: 'youtube' | 'facebook' | 'instagram' | 'tiktok' | 'universal';

  @ApiPropertyOptional({ description: 'Featured image URL' })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Author name' })
  @IsOptional()
  @IsString()
  author?: string;

  @ApiPropertyOptional({ description: 'Publish status' })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}

export class BlogResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  content: string;

  @ApiProperty()
  excerpt: string;

  @ApiProperty()
  platform: string;

  @ApiProperty()
  imageUrl: string;

  @ApiProperty()
  author: string;

  @ApiProperty()
  published: boolean;

  @ApiProperty()
  createdAt: string;

  @ApiProperty()
  updatedAt: string;
}
