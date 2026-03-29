import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('api/v1/wallet')
export class WalletController {
    constructor(
        private readonly walletService: WalletService,
    ) { }

    @UseGuards(AuthGuard)
    @Get("/")
    async getWallet(
        @Query("userEmail") userEmail: string,
    ) {
        return this.walletService.getWallet(userEmail);
    }
}
