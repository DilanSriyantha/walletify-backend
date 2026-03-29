import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { LogbookRecordsService } from './logbook-records.service';
import type { CreateLogbookRecordRequest, UpdateLogbookRecordRequest } from './types';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('api/v1/logbook-records')
export class LogbookRecordsController {
    constructor(
        private readonly logbookRecordsService: LogbookRecordsService
    ) { }

    @UseGuards(AuthGuard)
    @Get("get-all")
    getAll() {
        return this.logbookRecordsService.getAll();
    }

    @UseGuards(AuthGuard)
    @Get("get-all-by-logbook")
    getAllByLogbook(
        @Query("logbookId") logbookId: string
    ) {
        return this.logbookRecordsService.getAllByLogbook(logbookId);
    }

    @UseGuards(AuthGuard)
    @Get("one")
    getOne(
        @Query("id") id: string
    ) {
        return this.logbookRecordsService.getOne(id);
    }

    @UseGuards(AuthGuard)
    @Post("create")
    create(
        @Body() req: CreateLogbookRecordRequest
    ) {
        return this.logbookRecordsService.create(req);
    }

    @UseGuards(AuthGuard)
    @Post("update")
    update(
        @Query("id") id: string,
        @Body() req: UpdateLogbookRecordRequest
    ) {
        req["id"] = id;
        return this.logbookRecordsService.update(req);
    }

    @UseGuards(AuthGuard)
    @Delete("delete/:id")
    delete(
        @Param("id") id: string
    ) {
        return this.logbookRecordsService.delete(id);
    }
}
