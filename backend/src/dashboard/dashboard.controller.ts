import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { DashboardService }
  from './dashboard.service';

import { JwtAuthGuard }
  from '../common/guards/jwt-auth.guard';

import { RolesGuard }
  from '../common/guards/roles.guard';

import { Roles }
  from '../common/decorators/roles.decorator';


@Controller('api/dashboard')
@UseGuards(
  JwtAuthGuard,
  RolesGuard
)
export class DashboardController {

  constructor(
    private readonly dashboardService:
      DashboardService
  ) {}


  @Get('admin')
  @Roles('ADMIN')
  getAdminDashboard() {

    return this.dashboardService
      .getAdminDashboard();

  }

  @Get('student')
@Roles('STUDENT')
getStudentDashboard(
  @Req() req
) {

  return this.dashboardService
    .getStudentDashboard(
      req.user.id
    );

}

}