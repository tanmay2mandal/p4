import { Body, Controller,Get,Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@Controller('api/auth')
export class AuthController {

    constructor(
        private readonly authService: AuthService,
    ){}


@UseGuards(JwtAuthGuard)
@Get()
test(){
    return {
        message:"protected user"
    }
}


@UseGuards(JwtAuthGuard)
@Get("profile")
profile(
    @CurrentUser() user:any
){
    return {
        message:user
    }
}


@Post("/register")
register(
    @Body() data:RegisterDto
){
    return this.authService.register(data);
}

@Post("login")
login(
    @Body() data:LoginDto
){
    return this.authService.login(data);
}

}
