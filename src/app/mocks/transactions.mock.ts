import { Transaction } from '../core/models';

export const TRANSACTIONS_MOCK: Transaction[] = [
  { id: 1, type: 'DEPOSIT', amount: 50000, date: '2026-06-01T10:00:00', description: 'Dépôt carte bancaire' },
  { id: 2, type: 'TRANSFER_OUT', amount: 2000, date: '2026-06-05T14:22:00', counterpartPhone: '+221770000002' },
  { id: 3, type: 'BILL_PAYMENT', amount: 5000, date: '2026-06-10T09:45:00', description: 'Facture ISM' },
  { id: 4, type: 'WITHDRAW', amount: 10000, fee: 100, date: '2026-06-18T16:05:00' },
];
