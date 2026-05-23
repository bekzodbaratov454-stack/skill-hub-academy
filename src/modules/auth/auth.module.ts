import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { User, UserSchema } from "../models/user.schema";
import { JwtModule } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';


@Module({
    imports: [
        MongooseModule.forFeature([{ name : User.name , schema: UserSchema}]),
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (configService : ConfigService) => ({
                secret: configService.getOrThrow<string>('JWT_SECRET'),
                signOptions: {
                    expiresIn: configService.getOrThrow('JWT_EXPIRES_IN') as any,
                },
            }),
        }),
    ],
    controllers : [AuthController],
    providers : [AuthService , ConfigService , JwtAuthGuard , RolesGuard],
    exports: [AuthService , JwtAuthGuard , RolesGuard],
})

export class AuthModule {}