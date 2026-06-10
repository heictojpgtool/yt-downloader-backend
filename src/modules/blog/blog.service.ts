import { Injectable, NotFoundException } from '@nestjs/common';
import { BlogStorageService } from '../../storage/blog-storage.service';
import { CreateBlogDto, UpdateBlogDto } from './dto/blog.dto';

@Injectable()
export class BlogService {
  constructor(private readonly storage: BlogStorageService) {}

  findAll(platform?: string) {
    return this.storage.findAll(platform);
  }

  findBySlug(slug: string) {
    const post = this.storage.findBySlug(slug);
    if (!post) throw new NotFoundException('Blog post not found');
    return post;
  }

  findById(id: string) {
    const post = this.storage.findById(id);
    if (!post) throw new NotFoundException('Blog post not found');
    return post;
  }

  create(dto: CreateBlogDto) {
    return this.storage.create({
      title: dto.title,
      slug: dto.slug,
      content: dto.content,
      excerpt: dto.excerpt || '',
      platform: dto.platform,
      imageUrl: dto.imageUrl || '',
      author: dto.author || 'Admin',
      published: dto.published ?? true,
    });
  }

  update(id: string, dto: UpdateBlogDto) {
    const updated = this.storage.update(id, dto);
    if (!updated) throw new NotFoundException('Blog post not found');
    return updated;
  }

  delete(id: string) {
    const deleted = this.storage.delete(id);
    if (!deleted) throw new NotFoundException('Blog post not found');
    return { message: 'Blog post deleted successfully' };
  }
}
