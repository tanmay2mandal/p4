import { IsArray, IsEnum } from "class-validator";
import { ApplicationStatus } from "@prisma/client";


export class BatchStatusDto {


    @IsArray()
    ids!:number[];


    @IsEnum(ApplicationStatus)
    status!:ApplicationStatus;

}