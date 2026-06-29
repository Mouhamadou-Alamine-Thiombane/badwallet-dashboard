export type FactureStatus = 'UNPAID' | 'PAID';

export interface Facture {
  reference: string;
  unite: string;
  amount: number;
  dueDate: string;
  period?: string;
  status?: FactureStatus;
}
