import { Test, TestingModule } from '@nestjs/testing';
import { QueueController } from './queue.controller';
import { QueueService } from './queue.service';

describe('QueueController', () => {
  let controller: QueueController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QueueController],
      providers: [
        {
          provide: QueueService,
          useValue: {
            addQueue: jest.fn(),
            viewAll: jest.fn(),
            findByName: jest.fn(),
            addOrderToQueue: jest.fn(),
            getAllQueueItems: jest.fn(),
            getQueueItemById: jest.fn(),
            updateQueueStatus: jest.fn(),
            deleteQueueItem: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<QueueController>(QueueController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
