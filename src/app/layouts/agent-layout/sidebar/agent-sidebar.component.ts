import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-agent-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="agent-sidebar">
      <a routerLink="/agent/wallets" routerLinkActive="active">Portefeuilles</a>
      <a routerLink="/agent/wallets/create" routerLinkActive="active">Créer un portefeuille</a>
      <a routerLink="/agent/wallets/search" routerLinkActive="active">Recherche client</a>
      <a routerLink="/agent/deposit" routerLinkActive="active">Dépôt</a>
      <a routerLink="/agent/withdraw" routerLinkActive="active">Retrait</a>
    </nav>
  `,
  styles: [`
    .agent-sidebar { display: flex; flex-direction: column; gap: 4px; padding: 20px 12px; width: 220px; background: #f8f9fc; border-right: 1px solid var(--color-border); min-height: calc(100vh - 60px); }
    a { padding: 10px 14px; border-radius: 8px; color: var(--color-text); font-size: 14px; font-weight: 500; }
    a:hover { background: #eef1f7; }
    a.active { background: var(--color-primary); color: #fff; }
  `],
})
export class AgentSidebarComponent {}
