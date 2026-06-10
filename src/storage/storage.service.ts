import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface StoredDownload {
  id: string;
  originalUrl: string;
  status: 'PENDING' | 'DOWNLOADING' | 'CONVERTING' | 'COMPLETED' | 'FAILED' | 'EXPIRED';
  filename: string;
  downloadUrl: string | null;
  downloader: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly dataDir: string;
  private readonly downloadsPath: string;
  private downloads: StoredDownload[] = [];

  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.downloadsPath = path.join(this.dataDir, 'downloads.json');
  }

  onModuleInit() {
    this.ensureDataDirectory();
    this.loadDownloads();
  }

  private ensureDataDirectory() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.downloadsPath)) {
      fs.writeFileSync(this.downloadsPath, '[]', 'utf-8');
    }
  }

  private loadDownloads() {
    try {
      const raw = fs.readFileSync(this.downloadsPath, 'utf-8');
      this.downloads = JSON.parse(raw);
    } catch {
      this.downloads = [];
    }
  }

  private saveDownloads() {
    fs.writeFileSync(this.downloadsPath, JSON.stringify(this.downloads, null, 2), 'utf-8');
  }

  createDownload(data: {
    originalUrl: string;
    downloader: string;
    filename: string;
  }): StoredDownload {
    const download: StoredDownload = {
      id: this.generateId(),
      originalUrl: data.originalUrl,
      status: 'PENDING',
      filename: data.filename,
      downloadUrl: null,
      downloader: data.downloader,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.downloads.push(download);
    this.saveDownloads();
    return download;
  }

  updateDownload(id: string, data: { status?: StoredDownload['status']; downloadUrl?: string | null }) {
    const index = this.downloads.findIndex((d) => d.id === id);
    if (index === -1) return null;
    if (data.status) this.downloads[index].status = data.status;
    if (data.downloadUrl !== undefined) this.downloads[index].downloadUrl = data.downloadUrl;
    this.downloads[index].updatedAt = new Date().toISOString();
    this.saveDownloads();
    return this.downloads[index];
  }

  getDownload(id: string): StoredDownload | undefined {
    return this.downloads.find((d) => d.id === id);
  }

  getDownloadByFilename(filename: string): StoredDownload | undefined {
    return this.downloads.find((d) => d.filename === filename);
  }

  getDownloadsByFilename(filename: string): StoredDownload[] {
    return this.downloads.filter((d) => d.filename === filename);
  }

  private generateId(): string {
    return `dl_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }
}
