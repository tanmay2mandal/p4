import { Test, TestingModule } from '@nestjs/testing';
import { PlacementDrivesController } from './placement_drives.controller';

describe('PlacementDrivesController', () => {
  let controller: PlacementDrivesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlacementDrivesController],
    }).compile();

    controller = module.get<PlacementDrivesController>(PlacementDrivesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
