import { Test, TestingModule } from '@nestjs/testing';
import { LogbookRecordsService } from './logbook-records.service';

describe('LogbookRecordsService', () => {
  let service: LogbookRecordsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LogbookRecordsService],
    }).compile();

    service = module.get<LogbookRecordsService>(LogbookRecordsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
