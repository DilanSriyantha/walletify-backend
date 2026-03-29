import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { LogbooksModule } from './logbooks/logbooks.module';
import { AuthModule } from './auth/auth.module';
import { AuthCoreModule } from './auth-core/auth-core.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaClientModule } from './prisma-client/prisma-client.module';
import { LogbookRecordsModule } from './logbook-records/logbook-records.module';
import { WalletModule } from './wallet/wallet.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    LogbooksModule,
    AuthModule,
    AuthCoreModule,
    PrismaClientModule,
    LogbookRecordsModule,
    WalletModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
