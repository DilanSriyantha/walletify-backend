import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaClientService } from 'src/prisma-client/prisma-client.service';
import { UsersService } from 'src/users/users.service';
import { CreateLogbookRequest, UpdateLogbookRequest } from './types';

@Injectable()
export class LogbooksService {
    constructor(
        private readonly prisma: PrismaClientService,
        private readonly usersService: UsersService,
    ) { }

    async getAll() {
        const logbooks = await this.prisma.logbook.findMany({
            include: {
                logbookRecords: false,
            }
        });

        return logbooks;
    }

    async getAllByUser(email: string) {
        const user = await this.usersService.getOneByEmail(email);

        const logbooks = await this.prisma.logbook.findMany({
            where: { userId: user?.id },
            include: {
                logbookRecords: false,
            }
        });

        return logbooks;
    }

    async getOneByUser(email: string) {
        const user = await this.usersService.getOneByEmail(email);

        const logbook = await this.prisma.logbook.findUnique({
            where: { id: user?.id },
            include: {
                logbookRecords: false,
            }
        });

        return logbook;
    }

    async create(req: CreateLogbookRequest) {
        const user = await this.usersService.getOneByEmail(req.userEmail);

        const logbook = await this.prisma.logbook.create({
            data: {
                name: req.name,
                color: req.color,
                description: req.description,
                userId: user?.id,
            }
        });

        return logbook;
    }

    async update(req: UpdateLogbookRequest) {
        const logbook = await this.prisma.logbook.update({
            where: { id: req.id },
            data: {
                name: req.name,
                color: req.color,
                description: req.description,
            }
        });

        return logbook;
    }

    async delete(id: string) {
        const record = await this.prisma.logbook.findUnique({
            where: { id: id }
        });

        if (!record) {
            throw new NotFoundException("Logbbook not found");
        }

        const records_deleted = await this.prisma.logbookRecord.deleteMany({
            where: { logbookId: id },
        });

        if (!records_deleted) {
            throw new InternalServerErrorException("Could not delete logbook records associated with the logbook");
        }

        const success = await this.prisma.logbook.delete({
            where: { id: id },
        });

        return success;
    }
}
