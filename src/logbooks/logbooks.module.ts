import { Module } from '@nestjs/common';
import { LogbooksService } from './logbooks.service';
import { LogbooksController } from './logbooks.controller';
import { PrismaClientModule } from 'src/prisma-client/prisma-client.module';
import { UsersModule } from 'src/users/users.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    PrismaClientModule,
    UsersModule,
    AuthModule,
  ],
  providers: [LogbooksService],
  controllers: [LogbooksController],
  exports: [LogbooksService],
})
export class LogbooksModule { }
