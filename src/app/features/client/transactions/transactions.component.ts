import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionType } from '../../../core/models';
import { TransactionsStore, UserStore } from '../../../core/state';
import { XofPipe, DateFormatPipe, TransactionTypePipe } from '../../../shared/pipes';
import { LoaderComponent } from '../../../shared/components';

interface TypeOption {
  value: TransactionType | '';
  label: string;
}

const TYPE_OPTIONS: TypeOption[] = [
  { value: '', label: 'Tous les types' },
  { value: 'DEPOSIT', label: 'Dépôt' },
  { value: 'WITHDRAW', label: 'Retrait' },
  { value: 'TRANSFER_IN', label: 'Transfert reçu' },
  { value: 'TRANSFER_OUT', label: 'Transfert envoyé' },
  { value: 'BILL_PAYMENT', label: 'Paiement de facture' },
];

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, DateFormatPipe, TransactionTypePipe, LoaderComponent],
  templateUrl: './transactions.component.html',
  styleUrls: [ './transactions.component.css'],
})
export class TransactionsComponent implements OnInit {
  readonly store = inject(TransactionsStore);
  private readonly userStore = inject(UserStore);

  readonly typeOptions = TYPE_OPTIONS;
  dateFrom = '';
  dateTo = '';
  type: TransactionType | '' = '';

  ngOnInit(): void {
    const phone = this.userStore.user()?.phone;
    if (phone) {
      this.store.loadTransactions(phone);
    }
  }

  applyFilters(): void {
    this.store.setFilters({ dateFrom: this.dateFrom, dateTo: this.dateTo, type: this.type });
  }

  resetFilters(): void {
    this.dateFrom = '';
    this.dateTo = '';
    this.type = '';
    this.store.setFilters({});
  }
}
