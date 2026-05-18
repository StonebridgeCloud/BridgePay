import { v4 as uuid } from 'uuid';
import { TransferRequest, Transfer } from '../models/types';
import { getWalletById, adjustWalletBalance } from './walletService';
import { getUserById } from './userService';
import { getExchangeQuote } from './exchangeService';
import { runAmlCheck } from './kycService';
import db from '../db';
import { appConfig } from '../config';

const calculateFee = (amount: number): number => {
  return Number((amount * appConfig.transferFeeRate).toFixed(2));
};

export const createTransfer = async (payload: TransferRequest): Promise<Transfer> => {
  const fromWallet = getWalletById(payload.fromWalletId);
  if (!fromWallet) {
    throw new Error('Source wallet not found');
  }

  const sender = getUserById(fromWallet.ownerId);
  if (!sender || sender.kycStatus !== 'verified') {
    throw new Error('Sender must have completed KYC verification');
  }

  if (payload.amount < appConfig.minimumTransferAmount) {
    throw new Error(`Transfer amount must be at least ${appConfig.minimumTransferAmount}`);
  }

  if (!payload.toWalletId && !payload.toExternal) {
    throw new Error('Transfer destination must be a wallet or external account');
  }

  const fee = calculateFee(payload.amount);
  const totalDebit = payload.amount + fee;
  adjustWalletBalance(fromWallet.id, -totalDebit);

  let convertedAmount = payload.amount;
  let convertedCurrency = payload.currency;

  if (payload.toWalletId) {
    const toWallet = getWalletById(payload.toWalletId);
    if (!toWallet) {
      throw new Error('Destination wallet not found');
    }

    if (toWallet.currency !== payload.currency) {
      const quote = await getExchangeQuote(payload.currency, toWallet.currency, payload.amount);
      convertedAmount = quote.convertedAmount;
      convertedCurrency = toWallet.currency;
    }

    adjustWalletBalance(payload.toWalletId, convertedAmount);
  }

  if (payload.toExternal) {
    const externalCurrency = payload.toExternal.currency || payload.currency;
    if (externalCurrency !== payload.currency) {
      const quote = await getExchangeQuote(payload.currency, externalCurrency, payload.amount);
      convertedAmount = quote.convertedAmount;
      convertedCurrency = externalCurrency;
    }
  }

  const transfer: Transfer = {
    id: uuid(),
    fromWalletId: payload.fromWalletId,
    toWalletId: payload.toWalletId,
    toExternal: payload.toExternal,
    amount: payload.amount,
    currency: payload.currency,
    convertedAmount,
    convertedCurrency,
    fee,
    status: 'completed',
    createdAt: new Date().toISOString(),
    message: payload.toWalletId ? 'Internal wallet transfer completed' : 'External transfer queued for settlement'
  };

  db.prepare(
    'INSERT INTO transfers (id, fromWalletId, toWalletId, toExternalAccount, toExternalBank, toExternalCountry, toExternalCurrency, amount, currency, convertedAmount, convertedCurrency, fee, status, message, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(
    transfer.id,
    transfer.fromWalletId,
    transfer.toWalletId,
    transfer.toExternal?.account || null,
    transfer.toExternal?.bank || null,
    transfer.toExternal?.country || null,
    transfer.toExternal?.currency || null,
    transfer.amount,
    transfer.currency,
    transfer.convertedAmount || null,
    transfer.convertedCurrency || null,
    transfer.fee,
    transfer.status,
    transfer.message,
    transfer.createdAt
  );

  runAmlCheck(transfer.id, sender.id, transfer.amount, payload.toExternal?.country, payload.toExternal?.account);

  return transfer;
};

export const getTransferById = (transferId: string): Transfer | undefined => {
  return db.prepare('SELECT * FROM transfers WHERE id = ?').get(transferId);
};
