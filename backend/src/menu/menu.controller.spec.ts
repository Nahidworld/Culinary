import { Test, TestingModule } from '@nestjs/testing';
import { MenuController } from './menu.controller';
import { MenuService } from './menu.service';

describe('MenuController', () => {
  let controller: MenuController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MenuController],
      providers: [
        {
          provide: MenuService,
          useValue: {
            viewAll: jest.fn(),
            findByName: jest.fn(),
            getAllMenuItems: jest.fn(),
            getMenuItemById: jest.fn(),
            createMenuItem: jest.fn(),
            updateMenuItem: jest.fn(),
            deleteMenuItem: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<MenuController>(MenuController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
