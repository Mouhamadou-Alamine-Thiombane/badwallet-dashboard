import { Facture } from '../core/models';

export const BILLS_MOCK: Facture[] = [
  { reference: 'FAC-ISM-3-1', unite: 'ISM', amount: 5000, dueDate: '2026-07-05', status: 'UNPAID' },
  { reference: 'FAC-ISM-3-3', unite: 'ISM', amount: 7500, dueDate: '2026-07-05', status: 'UNPAID' },
  { reference: 'FAC-WOYAFAL-3-1', unite: 'WOYAFAL', amount: 12000, dueDate: '2026-07-10', status: 'UNPAID' },
];
