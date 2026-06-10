import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  platform: 'youtube' | 'facebook' | 'instagram' | 'tiktok' | 'universal';
  imageUrl: string;
  author: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class BlogStorageService implements OnModuleInit {
  private readonly dataDir: string;
  private readonly blogsPath: string;
  private blogs: BlogPost[] = [];

  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.blogsPath = path.join(this.dataDir, 'blogs.json');
  }

  onModuleInit() {
    this.ensureDataDirectory();
    this.loadBlogs();
  }

  private ensureDataDirectory() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.blogsPath)) {
      fs.writeFileSync(this.blogsPath, '[]', 'utf-8');
    }
  }

  private loadBlogs() {
    try {
      const raw = fs.readFileSync(this.blogsPath, 'utf-8');
      this.blogs = JSON.parse(raw);
    } catch {
      this.blogs = [];
    }
  }

  private saveBlogs() {
    fs.writeFileSync(this.blogsPath, JSON.stringify(this.blogs, null, 2), 'utf-8');
  }

  findAll(platform?: string): BlogPost[] {
    let result = this.blogs;
    if (platform) {
      result = result.filter((b) => b.platform === platform);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  findBySlug(slug: string): BlogPost | undefined {
    return this.blogs.find((b) => b.slug === slug);
  }

  findById(id: string): BlogPost | undefined {
    return this.blogs.find((b) => b.id === id);
  }

  create(data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): BlogPost {
    const post: BlogPost = {
      ...data,
      id: `blog_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.blogs.push(post);
    this.saveBlogs();
    return post;
  }

  update(id: string, data: Partial<Omit<BlogPost, 'id' | 'createdAt'>>): BlogPost | null {
    const index = this.blogs.findIndex((b) => b.id === id);
    if (index === -1) return null;
    this.blogs[index] = { ...this.blogs[index], ...data, updatedAt: new Date().toISOString() };
    this.saveBlogs();
    return this.blogs[index];
  }

  delete(id: string): boolean {
    const index = this.blogs.findIndex((b) => b.id === id);
    if (index === -1) return false;
    this.blogs.splice(index, 1);
    this.saveBlogs();
    return true;
  }
}
