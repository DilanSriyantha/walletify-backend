import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { LogbooksService } from './logbooks.service';
import type { CreateLogbookRequest, UpdateLogbookRequest } from './types';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('api/v1/logbooks')
export class LogbooksController {
    constructor(
        private readonly logbooksService: LogbooksService,
    ) { }

    @UseGuards(AuthGuard)
    @Get("get-all")
    getAll() {
        return this.logbooksService.getAll();
    }

    @UseGuards(AuthGuard)
    @Get("get-all-by-user")
    getAllByUser(
        @Query("userEmail") userEmail: string
    ) {
        return this.logbooksService.getAllByUser(userEmail);
    }

    @UseGuards(AuthGuard)
    @Get("get-one")
    getOne(
        @Query("userEmail") userEmail: string
    ) {
        return this.logbooksService.getOneByUser(userEmail);
    }

    @UseGuards(AuthGuard)
    @Post("create")
    create(
        @Body() req: CreateLogbookRequest
    ) {
        return this.logbooksService.create(req);
    }

    @UseGuards(AuthGuard)
    @Post("update")
    update(
        @Param("id") id: string,
        @Body() req: UpdateLogbookRequest
    ) {
        return this.logbooksService.update(req);
    }

    @UseGuards(AuthGuard)
    @Delete("delete/:id")
    delete(
        @Param("id") id: string
    ) {
        return this.logbooksService.delete(id);
    }
}
