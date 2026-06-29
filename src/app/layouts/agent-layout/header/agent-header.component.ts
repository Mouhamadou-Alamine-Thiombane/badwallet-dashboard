import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserStore } from '../../../core/state';

@Component({
  selector: 'app-agent-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="agent-header">
      <div class="brand">
        <span class="logo">💼</span>
        <span>BadWallet · Espace Agent</span>
      </div>
      <div class="actions">
        <span class="agent-name">{{ userStore.user()?.phone }}</span>
        <button type="button" (click)="logout()">Déconnexion</button>
      </div>
    </header>
  `,
  styles: [`
    .agent-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 24px; background: #101828; color: #fff; }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; }
    .logo { font-size: 20px; }
    .actions { display: flex; align-items: center; gap: 16px; font-size: 14px; }
    .agent-name { opacity: 0.8; }
    button { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25); color: #fff; padding: 8px 14px; border-radius: 8px; cursor: pointer; }
  `],
})
export class AgentHeaderComponent {
  readonly userStore = inject(UserStore);
  private readonly router = inject(Router);

  logout(): void {
    this.userStore.clearUser();
    this.router.navigate(['/auth/login']);
  }
}
