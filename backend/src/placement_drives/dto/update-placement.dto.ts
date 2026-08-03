import {
IsString,
IsNumber,
IsDateString
} from 'class-validator';


export class UpdatePlacementDto {


@IsString()
companyName!:string;


@IsString()
jobRole!:string;


@IsNumber()
package!:number;


@IsString()
location!:string;


@IsDateString()
lastDate!:string;


}