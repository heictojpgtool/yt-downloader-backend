import { Module } from '@nestjs/common';
import { BlogController } from './blog.controller';
import { BlogService } from './blog.service';
import { BlogStorageService } from '../../storage/blog-storage.service';

@Module({
  controllers: [BlogController],
  providers: [BlogService, BlogStorageService],
  exports: [BlogService],
})
export class BlogModule {}
