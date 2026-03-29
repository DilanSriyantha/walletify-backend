import { Module } from '@nestjs/common';
import { LogbookRecordsService } from './logbook-records.service';
import { LogbookRecordsController } from './logbook-records.controller';
import { PrismaClientModule } from 'src/prisma-client/prisma-client.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [PrismaClientModule, AuthModule],
  providers: [LogbookRecordsService],
  controllers: [LogbookRecordsController],
  exports: [LogbookRecordsService],
})
export class LogbookRecordsModule { }
