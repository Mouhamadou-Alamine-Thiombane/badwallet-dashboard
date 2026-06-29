import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BalanceStore, UserStore } from '../../../core/state';
import { XofPipe } from '../../../shared/pipes';

@Component({
  selector: 'app-client-header',
  standalone: true,
  imports: [CommonModule, XofPipe],
  template: `
    <header class="client-header">
      <div class="brand">
        <span class="logo">👛</span>
        <span>BadWallet</span>
      </div>
      <div class="balance-pill" [class.loading]="balanceStore.loading()">
        <span class="label">Solde</span>
        <strong>{{ balanceStore.balance() | xof }}</strong>
      </div>
      <div class="actions">
        <span class="phone">{{ userStore.user()?.phone }}</span>
        <button type="button" (click)="logout()">Déconnexion</button>
      </div>
    </header>
  `,
  styles: [`
    .client-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 24px; background: #fff; border-bottom: 1px solid var(--color-border); }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; }
    .logo { font-size: 20px; }
    .balance-pill { display: flex; flex-direction: column; align-items: flex-end; padding: 6px 16px; border-radius: 999px; background: #eef4ff; color: var(--color-primary); transition: opacity 0.2s; }
    .balance-pill.loading { opacity: 0.5; }
    .balance-pill .label { font-size: 11px; text-transform: uppercase; opacity: 0.7; }
    .actions { display: flex; align-items: center; gap: 16px; font-size: 14px; }
    .phone { color: var(--color-text-muted); }
    button { background: #fff; border: 1px solid var(--color-border); padding: 8px 14px; border-radius: 8px; cursor: pointer; }
  `],
})
export class ClientHeaderComponent {
  readonly balanceStore = inject(BalanceStore);
  readonly userStore = inject(UserStore);
  private readonly router = inject(Router);

  logout(): void {
    this.userStore.clearUser();
    this.balanceStore.reset();
    this.router.navigate(['/auth/login']);
  }
}
