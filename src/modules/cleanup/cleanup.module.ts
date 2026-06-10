import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { CleanupService } from './cleanup.service';
import { StorageModule } from '../../storage/storage.module';

@Module({
  imports: [ScheduleModule.forRoot(), StorageModule],
  providers: [CleanupService],
})
export class CleanupModule {}
