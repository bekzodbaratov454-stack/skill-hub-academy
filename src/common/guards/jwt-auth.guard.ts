import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private jwtService : JwtService,
        private configService : ConfigService,
    ) {}


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) throw new UnauthorizedException('Token topilmadi');

    req.user = await this.jwtService
      .verifyAsync(token, { secret: this.configService.get('JWT_SECRET') })
      .catch(() => { throw new UnauthorizedException('Token yaroqsiz'); });

    return true;
  }



}