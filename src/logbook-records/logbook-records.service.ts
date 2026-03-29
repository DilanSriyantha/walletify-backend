import { Injectable } from '@nestjs/common';
import { PrismaClientService } from 'src/prisma-client/prisma-client.service';
import { CreateLogbookRecordRequest, UpdateLogbookRecordRequest } from './types';

@Injectable()
export class LogbookRecordsService {
    constructor(
        private readonly prisma: PrismaClientService,
    ) { }

    async getAll() {
        const records = await this.prisma.logbookRecord.findMany();

        return records;
    }

    async getAllByLogbook(id: string) {
        const records = await this.prisma.logbookRecord.findMany({
            where: { logbookId: id },
        });

        return records;
    }

    async getOne(id: string) {
        const record = await this.prisma.logbookRecord.findUnique({
            where: { id: id },
        });

        return record;
    }

    async create(req: CreateLogbookRecordRequest) {
        const res = await this.prisma.logbookRecord.create({
            data: {
                type: req.type,
                amount: req.amount,
                description: req.description,
                category: req.category,
                date: req.date,
                logbookId: req.logbookId,
            }
        });

        return res;
    }

    async update(req: UpdateLogbookRecordRequest) {
        const res = await this.prisma.logbookRecord.update({
            where: { id: req.id },
            data: {
                type: req.type,
                amount: req.amount,
                description: req.description,
                category: req.category,
                date: req.date,
            }
        });

        return res;
    }

    async delete(id: string) {
        const success = await this.prisma.logbookRecord.delete({
            where: { id: id }
        });

        return success;
    }
}
