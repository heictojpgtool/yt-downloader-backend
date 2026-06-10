import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { StorageModule } from '../../storage/storage.module';
import { DownloadModule } from '../download/download.module';
import { YtdlpModule } from '../ytdlp/ytdlp.module';
import { CleanupModule } from '../cleanup/cleanup.module';
import { AuthModule } from '../auth/auth.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InfoModule } from '../info/info.module';
import { BlogModule } from '../blog/blog.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    StorageModule,
    AuthModule,
    DownloadModule,
    YtdlpModule,
    CleanupModule,
    InfoModule,
    BlogModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
