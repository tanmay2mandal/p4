import {
  Controller,
  Get,
  Patch,
  Param,
  Req,
  UseGuards,
  ParseIntPipe
} from '@nestjs/common';

import { OffersService } from './offers.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';


@Controller('api/offers')
export class OffersController {

  constructor(
    private service: OffersService
  ) {}


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('STUDENT')
  @Get('my-offers')
  getMyOffers(
    @Req() req
  ) {

    return this.service.getMyOffers(
      req.user.id
    );

  }

  @UseGuards(JwtAuthGuard, RolesGuard)
@Roles('STUDENT')
@Patch(':id/accept')
acceptOffer(
  @Param('id', ParseIntPipe) id: number,
  @Req() req
) {

  return this.service.acceptOffer(
    id,
    req.user.id
  );

}



@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('STUDENT')
@Patch(':id/reject')
rejectOffer(
  @Param('id', ParseIntPipe) id: number,
  @Req() req
) {

  return this.service.rejectOffer(
    id,
    req.user.id
  );

}

}