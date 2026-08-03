import { Test, TestingModule } from '@nestjs/testing';
import { PlacementDrivesService } from './placement_drives.service';

describe('PlacementDrivesService', () => {
  let service: PlacementDrivesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlacementDrivesService],
    }).compile();

    service = module.get<PlacementDrivesService>(PlacementDrivesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
