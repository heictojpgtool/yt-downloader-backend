import { Module } from '@nestjs/common';
import { DownloadController } from './download.controller';
import { DownloadService } from './download.service';
import { YtdlpModule } from '../ytdlp/ytdlp.module';
import { StorageModule } from '../../storage/storage.module';

@Module({
  imports: [StorageModule, YtdlpModule],
  controllers: [DownloadController],
  providers: [DownloadService],
  exports: [DownloadService],
})
export class DownloadModule {}
