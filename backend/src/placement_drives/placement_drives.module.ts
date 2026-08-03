import { Module } from '@nestjs/common';
import { PlacementDrivesService } from './placement_drives.service';
import { PlacementDrivesController } from './placement_drives.controller';

@Module({
  providers: [PlacementDrivesService],
  controllers: [PlacementDrivesController]
})
export class PlacementDrivesModule {}
