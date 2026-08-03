import {
  Controller,
  Get,
  Req,
  UseGuards
} from '@nestjs/common';

import { HistoryService } from './history.service';

import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

import { RolesGuard } from '../common/guards/roles.guard';

import { Roles } from '../common/decorators/roles.decorator';


@Controller('api/history')
export class HistoryController {

  constructor(
    private service: HistoryService
  ) {}


  // STUDENT
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('STUDENT')
  @Get('my-history')
  getMyHistory(
    @Req() req
  ) {

    return this.service.getMyHistory(
      req.user.id
    );

  }


  // ADMIN
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get()
  getAllHistory() {

    return this.service.getAllHistory();

  }

}