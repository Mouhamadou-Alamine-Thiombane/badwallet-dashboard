import { Pipe, PipeTransform } from '@angular/core';
import { TransactionType } from '../../core/models';

const LABELS: Record<TransactionType, string> = {
  DEPOSIT: 'Dépôt',
  WITHDRAW: 'Retrait',
  TRANSFER_IN: 'Transfert reçu',
  TRANSFER_OUT: 'Transfert envoyé',
  BILL_PAYMENT: 'Paiement de facture',
};

/**
 * Traduit un type de transaction technique en libellé français.
 * Usage : {{ 'DEPOSIT' | transactionType }} -> "Dépôt"
 */
@Pipe({ name: 'transactionType', standalone: true })
export class TransactionTypePipe implements PipeTransform {
  transform(value: TransactionType | string | null | undefined): string {
    if (!value) return '—';
    return LABELS[value as TransactionType] ?? value;
  }
}
