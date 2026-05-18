export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'SGD' | 'JPY' | 'MXN' | 'INR';
export type KycStatus = 'pending' | 'verified' | 'rejected';
export type AmlResult = 'clear' | 'flagged';

export interface Wallet {
  id: string;
  ownerId: string;
  currency: Currency;
  balance: number;
  createdAt: string;
}

export interface CreateWalletRequest {
  ownerId: string;
  currency: Currency;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  dob: string;
  country: string;
  kycStatus: KycStatus;
  amlStatus: AmlResult;
  createdAt: string;
}

export interface CreateUserRequest {
  email: string;
  fullName: string;
  dob: string;
  country: string;
}

export interface KycRequest {
  userId: string;
  documentType: string;
  documentNumber: string;
  country: string;
}

export interface KycProfile {
  userId: string;
  documentType: string;
  documentNumber: string;
  country: string;
  status: KycStatus;
  reviewedAt: string;
  notes: string;
}

export interface AmlCheck {
  id: string;
  transferId: string;
  userId: string;
  riskScore: number;
  result: AmlResult;
  reason: string;
  createdAt: string;
}

export interface TransferRequest {
  fromWalletId: string;
  toWalletId?: string;
  toExternal?: {
    account: string;
    bank: string;
    country: string;
    currency: Currency;
  };
  amount: number;
  currency: Currency;
  convertToCurrency?: Currency;
  note?: string;
}

export interface Transfer {
  id: string;
  fromWalletId: string;
  toWalletId?: string;
  toExternal?: {
    account: string;
    bank: string;
    country: string;
    currency: Currency;
  };
  amount: number;
  currency: Currency;
  convertedAmount?: number;
  convertedCurrency?: Currency;
  fee: number;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
  message: string;
}

export interface ExchangeQuote {
  fromCurrency: Currency;
  toCurrency: Currency;
  rate: number;
  originalAmount: number;
  convertedAmount: number;
}
