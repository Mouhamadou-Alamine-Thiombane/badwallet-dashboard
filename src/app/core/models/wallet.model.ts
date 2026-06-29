export interface Wallet {
  id: number;
  phoneNumber: string;
  email: string;
  balance: number;
  code: string;
  currency: string;
  createdAt?: string;
}

export interface CreateWalletDto {
  phoneNumber: string;
  email: string;
  initialBalance: number;
  code: string;
  currency: string;
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
