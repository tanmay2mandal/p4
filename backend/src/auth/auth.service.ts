import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from "bcrypt"
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {


    constructor(
        private readonly prismaService: PrismaService,
        private readonly jwtService:JwtService
    ){}


    async register(data: RegisterDto){

        const user= await this.prismaService.user.findUnique({
            where:{
                email:data.email
            }
        })

        if(user){
            throw new Error("User is already registered");
        }

        const hashedPassword= await bcrypt.hash(data.password, 10);

       const create = await this.prismaService.user.create({
  data: {
    name: data.name,
    email: data.email,
    password: hashedPassword,
    role: data.role,

    ...(data.role === 'STUDENT' && {
      student: {
        create: {
          rollNo: data.rollNo!,
          branch: data.branch!,
          cgpa: data.cgpa!
        }
      }
    })
  }
});

        return {
            message:"user registered successfully!!",
            create
        }
    }


    async login(data: LoginDto){

    console.log("login data:", data);

    const user = await this.prismaService.user.findUnique({
        where:{
            email:data.email
        }
    });

    console.log("found user:", user);

    if(!user){
        throw new UnauthorizedException("invalid credentials");
    }

    const isValid = await bcrypt.compare(
        data.password,
        user.password
    );

    console.log("password valid:", isValid);

    if(!isValid){
        throw new UnauthorizedException("password doesn't match");
    }

    const payload = {
        sub:user.id,
        email:user.email,
        role:user.role
    };

    return {
        message:"User is successfully log in",
        access_token:this.jwtService.sign(payload)
    };
}
}
