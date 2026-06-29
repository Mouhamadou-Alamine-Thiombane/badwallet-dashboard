export type UserRole = 'agent' | 'client';

export interface AppUser {
  phone: string;
  role: UserRole;
  email?: string;
  walletCode?: string;
  token: string;
}
