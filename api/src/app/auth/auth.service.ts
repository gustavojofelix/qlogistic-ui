import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export interface UserDto {
  id: string;
  email: string;
  fullName: string;
  tenantId: string;
  roles: string[];
}

export interface TenantDto {
  id: string;
  name: string;
  isActive: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: UserDto;
  tenant: TenantDto;
}

export interface JwtPayload {
  sub: string;
  email: string;
  tenantId: string;
  roles: string[];
  iat?: number;
  exp?: number;
}

@Injectable()
export class AuthService {
  constructor(private readonly jwt: JwtService) {}

  /**
   * TEMP implementation so the service is usable immediately.
   * We’ll swap this to a UsersService + hashed passwords later.
   */
  async login(dto: LoginRequest): Promise<LoginResponse> {
    const user = this.validateDemo(dto.email, dto.password);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      tenantId: user.tenantId,
      roles: user.roles,
    };

    const accessToken = await this.jwt.signAsync(payload);
    const tenant: TenantDto = {
      id: user.tenantId,
      name: 'Acme Logistics',
      isActive: true,
    };

    return { accessToken, user, tenant };
  }

  /** Demo-only validator (remove later). */
  private validateDemo(email: string, password: string): UserDto | null {
    const demo = {
      id: 'u1',
      email: 'admin@example.com',
      fullName: 'Admin User',
      tenantId: 't1',
      roles: ['Admin'],
      password: 'Password123!',
    };
    if (
      email.toLowerCase() === demo.email.toLowerCase() &&
      password === demo.password
    ) {
      const { password: _p, ...user } = demo;
      return user;
    }
    return null;
  }
}
