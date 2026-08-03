import {
Controller,
Post,
Get,
Patch,
Param,
Body,
Req,
UseGuards,
Query
} from '@nestjs/common';


import { ApplicationsService } from './applications.service';

import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

import { RolesGuard } from '../common/guards/roles.guard';

import { Roles } from '../common/decorators/roles.decorator';

import { UpdateStatusDto } from './dto/update-status.dto';

import { BatchStatusDto } from './dto/batch-status.dto';



@Controller('api/applications')


export class ApplicationsController {


constructor(
private service:ApplicationsService
){}


@UseGuards(
JwtAuthGuard
)
@Post(':driveId')
apply(
@Param('driveId') driveId:string,
@Req() req
){
console.log("user:", req.user.id);
return this.service.apply(
req.user.id,
Number(driveId)
);

}



@UseGuards(
JwtAuthGuard,
RolesGuard
)
@Get('drive/:driveId')

@Roles('ADMIN')

findByDrive(
@Param('driveId') driveId:string
){

return this.service.findByDrive(
Number(driveId)
);

}



@UseGuards(
JwtAuthGuard,
RolesGuard
)
@Patch('batch/status')

@Roles('ADMIN')

batchStatus(
@Body() dto:BatchStatusDto
){

return this.service.batchUpdate(
dto.ids,
dto.status
);

}

@UseGuards(
JwtAuthGuard,
RolesGuard
)
@Patch(':id/status')

@Roles('ADMIN')

updateStatus(
@Param('id') id:string,
@Body() dto:UpdateStatusDto
){

return this.service.updateStatus(
Number(id),
dto.status
);

}

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('STUDENT')
@Get('my-applications')
getMyApplications(
  @Req() req
) {

  return this.service.getMyApplications(
    req.user.id
  );
}












}