import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RegisterAuthDto } from "../dto/auth.register";
import { LoginDto } from "../dto/auth.log-in";
import { JwtAuthGuard } from "src/common/guards/jwt-auth.guard";
import { RolesGuard } from "src/common/guards/roles.guard";
import { Roles } from "src/common/decorators/roles.decorator";
import { CurrentUser } from "src/common/decorators/current-user.decorator";

@Controller('auth')
export class AuthController {
    constructor ( private readonly authService: AuthService ) {}


    @Post('register')
    async register(@Body() body: RegisterAuthDto) {
        return this.authService.register(body);
    }


    @HttpCode(HttpStatus.OK)
    @Post('login')
    async login(@Body() body: LoginDto) {
        return this.authService.login(body);
    }
    

    @HttpCode(HttpStatus.OK)
    @Post('refresh')
    async refresh(@Body('refreshToken') refreshToken: string) {
        return this.authService.refresh(refreshToken);
    }


    @Get('activate/:token')
    async activate(@Param('token') token: string) {
    return this.authService.activateAccount(token);
    }

    @UseGuards(JwtAuthGuard)
    @Get('me')
    getMetadata(@CurrentUser() user: any) {
        return { success: true , data: user};
    }

    @UseGuards(JwtAuthGuard , RolesGuard)
    @Roles('admin')
    @Get('admin/dashboard')
    adminDashboard(@CurrentUser()  user : any) {
            return { success: true, message: 'Admin panel', admin: user };
    }


    
}

