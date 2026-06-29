import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-client-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="client-sidebar">
      <a routerLink="/client/dashboard" routerLinkActive="active">Tableau de bord</a>
      <a routerLink="/client/transactions" routerLinkActive="active">Transactions</a>
      <a routerLink="/client/transfer" routerLinkActive="active">Transfert</a>
      <a routerLink="/client/bills/current" routerLinkActive="active">Factures à payer</a>
      <a routerLink="/client/bills/history" routerLinkActive="active">Historique factures</a>
    </nav>
  `,
  styles: [`
    .client-sidebar { display: flex; flex-direction: column; gap: 4px; padding: 20px 12px; width: 220px; background: #f8f9fc; border-right: 1px solid var(--color-border); min-height: calc(100vh - 61px); }
    a { padding: 10px 14px; border-radius: 8px; color: var(--color-text); font-size: 14px; font-weight: 500; }
    a:hover { background: #eef1f7; }
    a.active { background: var(--color-primary); color: #fff; }
  `],
})
export class ClientSidebarComponent {}
