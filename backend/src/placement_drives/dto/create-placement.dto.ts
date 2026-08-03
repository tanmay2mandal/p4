import {
IsString,
IsNumber,
IsDateString
} from 'class-validator';


export class CreatePlacementDto {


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