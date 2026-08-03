import {
Controller,
Post,
Get,
Put,
Delete,
Body,
Param,
UseGuards
}
from '@nestjs/common';


import { PlacementDrivesService }
from './placement_drives.service';


import { CreatePlacementDto }
from './dto/create-placement.dto';


import { JwtAuthGuard }
from '../common/guards/jwt-auth.guard';


import { RolesGuard }
from '../common/guards/roles.guard';


import { Roles }
from '../common/decorators/roles.decorator';
import { UpdatePlacementDto } from './dto/update-placement.dto';



@Controller('api/placement-drives')

@UseGuards(
JwtAuthGuard,
RolesGuard
)

export class PlacementDrivesController {



constructor(
private service:PlacementDrivesService
){}



@Post()

@Roles('ADMIN')

create(
@Body() dto:CreatePlacementDto
){

return this.service.create(dto);

}



@Get()

findAll(){

return this.service.findAll();

}



@Get(':id')

findOne(
@Param('id') id:string
){

return this.service.findOne(
Number(id)
);

}



@Put(':id')

@Roles('ADMIN')

update(
@Param('id') id:string,
@Body() dto: UpdatePlacementDto
){

return this.service.update(
Number(id),
dto
);

}



@Delete(':id')

@Roles('ADMIN')

remove(
@Param('id') id:string
){

return this.service.remove(
Number(id)
);

}


}