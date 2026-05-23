import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as bcrypt from "bcryptjs"
import { JwtService } from '@nestjs/jwt';
import { User, UserDocument } from "../models/user.schema";
import { RegisterAuthDto } from "../dto/auth.register";
import { LoginDto } from "../dto/auth.log-in";



@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {}


    async register(body: RegisterAuthDto) {
        const existing = await this.userModel.findOne({ email: body.email});

        if(existing) {
            throw new ConflictException("Email allaqachon ro'yxatdan o'tgan")
        }

        const hashedPassword = await bcrypt.hash(body.password, 10);

        const user = await this.userModel.create({
            name: body.name,
            email: body.email,
            password: hashedPassword,
            phone: body.phone,
        }) as UserDocument;

        const token = await this.generateToken(user._id.toString() , user.role);

        return {
            success:true,
            data: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                role: user.role
            },
            ...token
        };
    }




    async login(body: LoginDto) {
        const user = await this.userModel.findOne({ email: body.email});
        if(!user) {
            throw new NotFoundException("User topilmadi!")
        }

        const isMatch = await bcrypt.compare(body.password , user.password);
        if(!isMatch) {
            throw new UnauthorizedException("Parol noto'g'ri");
        }

        const token = await this.generateToken(user.id , user.role);

        return {
            success: true,
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            ...token
        }
    }



    async refresh(refreshToken: string) {
        try {
            const payload = await this.jwtService.verifyAsync(refreshToken , {
                secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            });

            const user = await this.userModel.findById(payload.sub);
            if(!user) {
                throw new UnauthorizedException("Foydalanuvchi topilmadi")
            }

            const token = await this.generateToken(user.id , user.role);

            return {
                success: true,
                ...token,
            };
            
        } catch {
            throw new UnauthorizedException("Refresh token yaroqsiz")
        }
    }




private async generateToken(userId: string, role: string) {
  const payload: { sub: string; role: string } = { sub: userId, role };

  const jwtSecret = this.configService.getOrThrow<string>('JWT_SECRET');
  const jwtExpiresIn = this.configService.getOrThrow<string>('JWT_EXPIRES_IN');
  const jwtRefreshSecret = this.configService.getOrThrow<string>('JWT_REFRESH_SECRET');
  const jwtRefreshExpiresIn = this.configService.getOrThrow<string>('JWT_REFRESH_EXPIRES_IN');

  const accessToken = await this.jwtService.signAsync(payload, {
    secret: jwtSecret,
    expiresIn: jwtExpiresIn as any,
  });

  const refreshToken = await this.jwtService.signAsync(payload, {
    secret: jwtRefreshSecret,
    expiresIn: jwtRefreshExpiresIn as any,
  });

  return { accessToken, refreshToken };
}


}