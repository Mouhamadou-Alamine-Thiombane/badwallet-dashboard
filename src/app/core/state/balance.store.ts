import { Injectable, inject, signal } from '@angular/core';
import { WalletApiService } from '../services';

/**
 * Source de vérité du solde courant. Un Signal permet au Header (et à n'importe quel
 * composant) de réagir instantanément après un dépôt/retrait/transfert/paiement,
 * sans rechargement de page et sans souscription manuelle à un Observable.
 */
@Injectable({ providedIn: 'root' })
export class BalanceStore {
  private readonly api = inject(WalletApiService);

  readonly balance = signal<number>(0);
  readonly loading = signal<boolean>(false);

  refresh(phone: string): void {
    if (!phone) return;
    this.loading.set(true);
    this.api.getBalance(phone).subscribe({
      next: (value) => {
        this.balance.set(value);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  /** Mise à jour optimiste locale (avant confirmation serveur) */
  applyDelta(delta: number): void {
    this.balance.update((current) => current + delta);
  }

  set(value: number): void {
    this.balance.set(value);
  }

  reset(): void {
    this.balance.set(0);
  }
}
