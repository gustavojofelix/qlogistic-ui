import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
//import type { Request } from 'express';
import { JwtPayload } from './auth.service';
// Minimal request shape so we don't depend on express types
type RequestLike = {
  headers: Record<string, string | string[] | undefined>;
  user?: JwtPayload;
};

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    // const req = context
    //   .switchToHttp()
    //   .getRequest<Request & { user?: JwtPayload }>();

    const req = context.switchToHttp().getRequest<RequestLike>();
    const authHeader = (req.headers['authorization'] as string) ?? '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) throw new UnauthorizedException('Missing Bearer token');

    try {
      const payload = this.jwt.verify<JwtPayload>(token, {
        secret: process.env.JWT_SECRET ?? 'dev_secret_change_me',
      });
      req.user = payload; // attach for controllers
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
