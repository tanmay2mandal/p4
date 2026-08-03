import { Injectable } from '@nestjs/common';

import { PrismaService }
from '../prisma/prisma.service';

import { CreatePlacementDto }
from './dto/create-placement.dto';
import { UpdatePlacementDto } from './dto/update-placement.dto';


@Injectable()
export class PlacementDrivesService {


constructor(
private prisma:PrismaService
){}



create(
dto:CreatePlacementDto
){


return this.prisma.placementDrive.create({

data:{

companyName:dto.companyName,

jobRole:dto.jobRole,

package:dto.package,

location:dto.location,

lastDate:new Date(dto.lastDate)

}

});


}



findAll(){


return this.prisma.placementDrive.findMany({

include:{

_count:{

select:{

applications:true

}

}

}

});


}



findOne(id:number){


return this.prisma.placementDrive.findUnique({

where:{
id
},

include:{
_count:{
select:{
applications:true
}
}
}

});


}



update(
id:number,
data:UpdatePlacementDto
){

return this.prisma.placementDrive.update({

where:{
id
},

data

});

}



remove(id:number){


return this.prisma.placementDrive.delete({

where:{
id
}

});


}


}