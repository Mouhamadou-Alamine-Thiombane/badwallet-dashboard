import { Injectable, computed, inject, signal } from '@angular/core';
import { Transaction, TransactionType } from '../models';
import { WalletApiService } from '../services';

export interface TransactionFilters {
  dateFrom?: string;
  dateTo?: string;
  type?: TransactionType | '';
}

/**
 * Signal de l'historique des transactions du portefeuille courant + filtres appliqués.
 * Le backend ne propose qu'un listing brut par téléphone : le filtrage par date/type
 * est donc effectué côté client via un Signal `computed`.
 */
@Injectable({ providedIn: 'root' })
export class TransactionsStore {
  private readonly api = inject(WalletApiService);

  private readonly all = signal<Transaction[]>([]);
  readonly filters = signal<TransactionFilters>({});
  readonly loading = signal<boolean>(false);

  readonly transactions = computed<Transaction[]>(() => {
    const { dateFrom, dateTo, type } = this.filters();
    return this.all().filter((tx) => {
      if (type && tx.type !== type) return false;
      const txDate = tx.date?.slice(0, 10);
      if (dateFrom && txDate && txDate < dateFrom) return false;
      if (dateTo && txDate && txDate > dateTo) return false;
      return true;
    });
  });

  loadTransactions(phone: string): void {
    if (!phone) return;
    this.loading.set(true);
    this.api.getTransactions(phone).subscribe({
      next: (list) => {
        this.all.set(list ?? []);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  setFilters(filters: TransactionFilters): void {
    this.filters.set(filters);
  }

  addTransaction(transaction: Transaction): void {
    this.all.update((list) => [transaction, ...list]);
  }
}
