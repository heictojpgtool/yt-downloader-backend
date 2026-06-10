import { Module } from '@nestjs/common';
import { InfoService } from './info.service';
import { InfoController } from './info.controller';
import { YtdlpModule } from '../ytdlp/ytdlp.module';

@Module({
  imports: [YtdlpModule],
  providers: [InfoService],
  controllers: [InfoController],
})
export class InfoModule {}