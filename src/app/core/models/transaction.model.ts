export type TransactionType =
  | 'DEPOSIT'
  | 'WITHDRAW'
  | 'TRANSFER_IN'
  | 'TRANSFER_OUT'
  | 'BILL_PAYMENT';

export interface Transaction {
  id: number | string;
  type: TransactionType;
  amount: number;
  fee?: number;
  date: string;
  description?: string;
  counterpartPhone?: string;
}

export interface DepositDto {
  amount: number;
  paymentMethod: 'CREDIT_CARD' | 'WALLET_TARGET' | string;
}

export interface WithdrawDto {
  phoneNumber: string;
  amount: number;
}

export interface TransferDto {
  senderPhone: string;
  receiverPhone: string;
  amount: number;
  description?: string;
}

export interface PayFactureDto {
  phoneNumber: string;
  serviceName: string;
  amount: number;
}

export interface PayFacturesDto {
  phoneNumber: string;
  serviceName: string;
  factureReferences: string[];
}
