import { AppUser } from '../core/models';

export const USERS_MOCK: AppUser[] = [
  { phone: '+221770000001', role: 'client', email: 'client1@badwallet.sn', walletCode: 'WLT-0000001', token: 'mock.token.client1' },
  { phone: 'AGT-001', role: 'agent', token: 'mock.token.agent1' },
];
