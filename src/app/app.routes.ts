import { Routes } from '@angular/router';
import { authGuard } from './core/guards';
import { roleGuard } from './core/guards';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },

  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },

  {
    path: 'agent',
    canActivate: [authGuard, roleGuard],
    data: { role: 'agent' },
    loadComponent: () => import('./layouts/agent-layout/agent-layout.component').then((m) => m.AgentLayoutComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'wallets' },
      {
        path: 'wallets',
        loadComponent: () =>
          import('./features/agent/wallet-list/wallet-list.component').then((m) => m.WalletListComponent),
      },
      {
        path: 'wallets/create',
        loadComponent: () =>
          import('./features/agent/wallet-create/wallet-create.component').then((m) => m.WalletCreateComponent),
      },
      {
        path: 'wallets/search',
        loadComponent: () =>
          import('./features/agent/wallet-search/wallet-search.component').then((m) => m.WalletSearchComponent),
      },
      {
        path: 'deposit',
        loadComponent: () => import('./features/agent/deposit/deposit.component').then((m) => m.DepositComponent),
      },
      {
        path: 'withdraw',
        loadComponent: () => import('./features/agent/withdraw/withdraw.component').then((m) => m.WithdrawComponent),
      },
    ],
  },

  {
    path: 'client',
    canActivate: [authGuard, roleGuard],
    data: { role: 'client' },
    loadComponent: () =>
      import('./layouts/client-layout/client-layout.component').then((m) => m.ClientLayoutComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/client/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'transactions',
        loadComponent: () =>
          import('./features/client/transactions/transactions.component').then((m) => m.TransactionsComponent),
      },
      {
        path: 'transfer',
        loadComponent: () =>
          import('./features/client/transfer/transfer.component').then((m) => m.TransferComponent),
      },
      { path: 'bills', pathMatch: 'full', redirectTo: 'bills/current' },
      {
        path: 'bills/current',
        loadComponent: () =>
          import('./features/client/bills/current/current-bills.component').then((m) => m.CurrentBillsComponent),
      },
      {
        path: 'bills/history',
        loadComponent: () =>
          import('./features/client/bills/history/bills-history.component').then((m) => m.BillsHistoryComponent),
      },
    ],
  },

  { path: '**', redirectTo: 'auth/login' },
];
