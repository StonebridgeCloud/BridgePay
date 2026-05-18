import { v4 as uuid } from 'uuid';
import { Wallet, Currency, CreateWalletRequest } from '../models/types';
import db from '../db';
import { appConfig } from '../config';

export const createWallet = (payload: CreateWalletRequest): Wallet => {
  if (!appConfig.supportedCurrencies.includes(payload.currency)) {
    throw new Error(`Currency not supported: ${payload.currency}`);
  }

  const wallet: Wallet = {
    id: uuid(),
    ownerId: payload.ownerId,
    currency: payload.currency,
    balance: 0,
    createdAt: new Date().toISOString()
  };

  db.data!.wallets.push(wallet);
  db.write();
  return wallet;
};

export const getWalletById = (walletId: string): Wallet | undefined => {
  return db.data!.wallets.find((wallet) => wallet.id === walletId);
};

export const getWalletsByOwner = (ownerId: string): Wallet[] => {
  return db.data!.wallets.filter((wallet) => wallet.ownerId === ownerId);
};

export const adjustWalletBalance = (walletId: string, amount: number): Wallet => {
  const wallet = getWalletById(walletId);
  if (!wallet) {
    throw new Error('Wallet not found');
  }

  if (wallet.balance + amount < 0) {
    throw new Error('Insufficient funds');
  }

  wallet.balance += amount;
  db.write();
  return wallet;
};

export const simulateDeposit = (walletId: string, amount: number): Wallet => {
  if (amount <= 0) {
    throw new Error('Deposit amount must be greater than zero');
  }
  return adjustWalletBalance(walletId, amount);
};

export const supportedCurrencies = (): Currency[] => {
  return appConfig.supportedCurrencies as Currency[];
};
