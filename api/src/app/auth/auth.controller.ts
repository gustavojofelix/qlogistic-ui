import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  AuthService,
  LoginRequest,
  LoginResponse,
  JwtPayload,
  UserDto,
  TenantDto,
} from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly jwt: JwtService
  ) {}

  @Post('login')
  async login(@Body() body: LoginRequest): Promise<LoginResponse> {
    return this.auth.login(body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@Req() req: Request & { user: JwtPayload }): Promise<UserDto> {
    const { sub, email, tenantId, roles } = req.user;
    return { id: sub, email, fullName: 'Current User', tenantId, roles };
  }

  @UseGuards(JwtAuthGuard)
  @Get('tenant')
  async tenant(@Req() req: Request & { user: JwtPayload }): Promise<TenantDto> {
    return { id: req.user.tenantId, name: 'Acme Logistics', isActive: true };
  }
}
