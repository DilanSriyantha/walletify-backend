import { Test, TestingModule } from '@nestjs/testing';
import { LogbookRecordsController } from './logbook-records.controller';

describe('LogbookRecordsController', () => {
  let controller: LogbookRecordsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LogbookRecordsController],
    }).compile();

    controller = module.get<LogbookRecordsController>(LogbookRecordsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
