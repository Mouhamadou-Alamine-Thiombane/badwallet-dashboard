import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { AppUser, UserRole } from '../models';
import { WalletApiService } from './wallet-api.service';

const STORAGE_KEY = 'badwallet.session';

/**
 * L'API BadWallet ne fournit pas d'endpoint d'authentification dédié (cf. cahier des charges).
 * On simule donc une session locale :
 *  - Le Client s'identifie avec son numéro de téléphone, qui DOIT correspondre à un portefeuille
 *    existant (vérifié via GET /api/wallets/{phone}).
 *  - L'Agent s'identifie avec un simple identifiant interne (aucune table "agent" n'existe côté API).
 * Un jeton local est généré et conservé dans localStorage puis transmis par l'AuthInterceptor,
 * afin de pouvoir brancher une vraie authentification JWT plus tard sans changer le reste de l'app.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly walletApi = inject(WalletApiService);

  loginAsClient(phone: string): Observable<AppUser> {
    return this.walletApi.getWallet(phone).pipe(
      map((wallet) => {
        const user: AppUser = {
          phone: wallet.phoneNumber,
          role: 'client',
          email: wallet.email,
          walletCode: wallet.code,
          token: this.generateToken(wallet.phoneNumber, 'client'),
        };
        this.persist(user);
        return user;
      }),
      catchError(() =>
        throwError(() => new Error('Aucun portefeuille trouvé pour ce numéro de téléphone.'))
      )
    );
  }

  loginAsAgent(agentId: string): Observable<AppUser> {
    if (!agentId || agentId.trim().length < 3) {
      return throwError(() => new Error('Identifiant agent invalide.'));
    }
    const user: AppUser = {
      phone: agentId.trim(),
      role: 'agent',
      token: this.generateToken(agentId.trim(), 'agent'),
    };
    this.persist(user);
    return of(user);
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  restore(): AppUser | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AppUser;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    return this.restore()?.token ?? null;
  }

  hasRole(role: UserRole): boolean {
    return this.restore()?.role === role;
  }

  private persist(user: AppUser): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }

  private generateToken(subject: string, role: UserRole): string {
    const payload = btoa(`${subject}:${role}:${Date.now()}`);
    return `local.${payload}`;
  }
}
