import { Injectable } from '@nestjs/common';
import { LogbookRecordsService } from 'src/logbook-records/logbook-records.service';
import { LogbooksService } from 'src/logbooks/logbooks.service';

@Injectable()
export class WalletService {
    constructor(
        private readonly logbooksService: LogbooksService,
        private readonly logbookRecordsService: LogbookRecordsService,
    ) { }

    async getWallet(userEmail: string) {
        const logbooks = await this.logbooksService.getAllByUser(userEmail);
        const logbookRecords = await this.logbookRecordsService.getAll();

        return {
            logbooks,
            logbookRecords,
        };
    }
}
