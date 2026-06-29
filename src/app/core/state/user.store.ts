import { Injectable, computed, inject, signal } from '@angular/core';
import { AppUser, UserRole } from '../models';
import { AuthService } from '../services';

/**
 * Signal global de l'utilisateur connecté (Client ou Agent). Initialisé depuis le
 * stockage local au démarrage de l'application (voir APP_INITIALIZER dans app.config.ts).
 */
@Injectable({ providedIn: 'root' })
export class UserStore {
  private readonly auth = inject(AuthService);

  readonly user = signal<AppUser | null>(null);
  readonly role = computed<UserRole | null>(() => this.user()?.role ?? null);
  readonly isAuthenticated = computed(() => this.user() !== null);

  init(): void {
    this.user.set(this.auth.restore());
  }

  setUser(user: AppUser): void {
    this.user.set(user);
  }

  clearUser(): void {
    this.auth.logout();
    this.user.set(null);
  }
}
