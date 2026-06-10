import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiSecurity,
} from '@nestjs/swagger';
import { BlogService } from './blog.service';
import { CreateBlogDto, UpdateBlogDto } from './dto/blog.dto';
import { Public } from '../auth/public.decorator';
import { AdminOnly } from '../auth/admin.decorator';
import { AdminGuard } from '../auth/admin.guard';

@ApiTags('Blog')
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all blog posts, optionally filtered by platform' })
  @ApiQuery({
    name: 'platform',
    required: false,
    description: 'Filter by platform (youtube, facebook, instagram, tiktok, universal)',
  })
  @ApiResponse({ status: HttpStatus.OK, description: 'Blog posts retrieved successfully' })
  async findAll(@Query('platform') platform?: string) {
    return this.blogService.findAll(platform);
  }

  @Public()
  @Get(':slug')
  @ApiOperation({ summary: 'Get a blog post by slug' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Blog post retrieved successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Blog post not found' })
  async findBySlug(@Param('slug') slug: string) {
    return this.blogService.findBySlug(slug);
  }

  @AdminOnly()
  @Post()
  @ApiOperation({ summary: 'Create a new blog post (admin only)' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Blog post created successfully' })
  async create(@Body() dto: CreateBlogDto) {
    return this.blogService.create(dto);
  }

  @AdminOnly()
  @Put(':id')
  @ApiOperation({ summary: 'Update a blog post (admin only)' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Blog post updated successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Blog post not found' })
  async update(@Param('id') id: string, @Body() dto: UpdateBlogDto) {
    return this.blogService.update(id, dto);
  }

  @AdminOnly()
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a blog post (admin only)' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Blog post deleted successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Blog post not found' })
  async delete(@Param('id') id: string) {
    return this.blogService.delete(id);
  }
}
