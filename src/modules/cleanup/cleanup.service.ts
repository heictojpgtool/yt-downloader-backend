import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { join } from 'path';
import * as fs from 'fs';
import { promisify } from 'util';
import { StorageService } from '../../storage/storage.service';

const stat = promisify(fs.stat);
const unlink = promisify(fs.unlink);
const readdir = promisify(fs.readdir);

@Injectable()
export class CleanupService {
  private readonly logger = new Logger(CleanupService.name);
  private readonly downloadPath: string;

  constructor(private storage: StorageService) {
    this.downloadPath = join(__dirname, '..', '..', '..', 'downloads');
  }

  @Cron(CronExpression.EVERY_HOUR)
  async cleanupOldFiles() {
    this.logger.log('Starting cleanup of old downloaded files...');

    try {
      const files = await readdir(this.downloadPath);
      let deletedCount = 0;

      for (const file of files) {
        const filePath = join(this.downloadPath, file);
        try {
          const stats = await stat(filePath);
          const fileAge = Date.now() - stats.mtime.getTime();
          const isOlder = fileAge > 12 * 60 * 60 * 1000;

          if (isOlder) {
            await unlink(filePath);
            deletedCount++;
            this.logger.debug(`Deleted old file: ${file}`);

            const downloads = this.storage.getDownloadsByFilename(file);
            for (const download of downloads) {
              this.storage.updateDownload(download.id, { status: 'EXPIRED' });
            }
          }
        } catch (error) {
          this.logger.error(`Error processing file ${file}:`, error);
        }
      }

      this.logger.log(`Cleanup completed. Deleted ${deletedCount} files.`);
    } catch (error) {
      this.logger.error('Error during cleanup:', error);
    }
  }
}
