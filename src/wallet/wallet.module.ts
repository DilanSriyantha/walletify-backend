import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { LogbooksModule } from 'src/logbooks/logbooks.module';
import { LogbookRecordsModule } from 'src/logbook-records/logbook-records.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    LogbooksModule,
    LogbookRecordsModule,
    AuthModule,
  ],
  controllers: [WalletController],
  providers: [WalletService]
})
export class WalletModule { }
