import { Wallet } from '../core/models';

/** Données de test pour développement hors-ligne (non utilisées par défaut). */
export const WALLETS_MOCK: Wallet[] = [
  { id: 1, phoneNumber: '+221770000001', email: 'client1@badwallet.sn', balance: 125000, code: 'WLT-0000001', currency: 'XOF', createdAt: '2026-01-12T09:00:00' },
  { id: 2, phoneNumber: '+221770000002', email: 'client2@badwallet.sn', balance: 48000, code: 'WLT-0000002', currency: 'XOF', createdAt: '2026-02-03T11:30:00' },
  { id: 3, phoneNumber: '+221770000003', email: 'client3@badwallet.sn', balance: 312500, code: 'WLT-0000003', currency: 'XOF', createdAt: '2026-03-21T08:15:00' },
];
