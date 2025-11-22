import { Injectable, computed, signal } from '@angular/core';
import { LoginResponse, UserDto, TenantDto } from '@qlogistics/shared/models';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  // Persist token so refresh keeps you signed in
  token = signal<string | null>(localStorage.getItem('token'));
  user = signal<UserDto | null>(null);
  tenant = signal<TenantDto | null>(null);

  isAuthenticated = computed(() => !!this.token());

  setLogin(res: LoginResponse) {
    this.token.set(res.accessToken);
    this.user.set(res.user);
    this.tenant.set(res.tenant);
    localStorage.setItem('token', res.accessToken);
  }

  clear() {
    this.token.set(null);
    this.user.set(null);
    this.tenant.set(null);
    localStorage.removeItem('token');
  }
}
