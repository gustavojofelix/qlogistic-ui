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
