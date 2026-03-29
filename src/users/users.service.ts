import { Injectable } from '@nestjs/common';
import { CreateUserRequest, ModifyUserRequest } from './types';
import { PrismaClientService } from 'src/prisma-client/prisma-client.service';

@Injectable()
export class UsersService {
    constructor(
        private readonly prisma: PrismaClientService,
    ) { }

    async getAll() {
        const users = await this.prisma.user.findMany({
            include: {
                logbooks: false,
            }
        });

        return users;
    }

    async getOneByEmail(email: string) {
        const user = await this.prisma.user.findUnique({
            where: { email: email }
        });

        return user;
    }

    async create(req: CreateUserRequest) {
        const res = await this.prisma.user.create({
            data: {
                name: req.name,
                email: req.email,
                password: req.password
            }
        });

        return res;
    }

    async modify(req: ModifyUserRequest) {
        const res = await this.prisma.user.update({
            where: { email: req.email },
            data: {
                name: req.name,
            }
        });

        return res;
    }
}
