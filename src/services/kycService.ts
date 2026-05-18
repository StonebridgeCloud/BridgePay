import { v4 as uuid } from 'uuid';
import db from '../db';
import { appConfig } from '../config';
import { KycRequest, KycProfile, AmlCheck, AmlResult } from '../models/types';
import { getUserById, updateUserKycStatus, updateUserAmlStatus } from './userService';

const sanctions = ['BLOCKED', 'SANCTIONED', 'PENALTY'];

export const submitKyc = (payload: KycRequest): KycProfile => {
  const user = getUserById(payload.userId);
  if (!user) {
    throw new Error('User not found');
  }

  const isValidDocument = payload.documentNumber.trim().length >= appConfig.kycMinDocumentLength;
  const isRiskCountry = appConfig.amlRiskCountries.includes(payload.country.toUpperCase());
  const status = !isRiskCountry && isValidDocument ? 'verified' : 'pending';
  const notes = isRiskCountry ? 'High-risk jurisdiction detected' : 'Document verification in process';

  updateUserKycStatus(payload.userId, status);

  const profile: KycProfile = {
    userId: payload.userId,
    documentType: payload.documentType,
    documentNumber: payload.documentNumber,
    country: payload.country,
    status,
    reviewedAt: new Date().toISOString(),
    notes
  };

  const existing = db.prepare('SELECT userId FROM kyc_profiles WHERE userId = ?').get(payload.userId);
  if (existing) {
    db.prepare('UPDATE kyc_profiles SET documentType = ?, documentNumber = ?, country = ?, status = ?, reviewedAt = ?, notes = ? WHERE userId = ?')
      .run(payload.documentType, payload.documentNumber, payload.country, status, profile.reviewedAt, profile.notes, payload.userId);
  } else {
    db.prepare('INSERT INTO kyc_profiles (userId, documentType, documentNumber, country, status, reviewedAt, notes) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(payload.userId, payload.documentType, payload.documentNumber, payload.country, status, profile.reviewedAt, profile.notes);
  }

  return profile;
};

export const getKycProfile = (userId: string): KycProfile | undefined => {
  return db.prepare('SELECT * FROM kyc_profiles WHERE userId = ?').get(userId);
};

export const runAmlCheck = (
  transferId: string,
  userId: string,
  amount: number,
  country?: string,
  account?: string
): AmlCheck => {
  const riskScore = [
    country && appConfig.amlRiskCountries.includes(country.toUpperCase()) ? 40 : 0,
    amount > appConfig.amlAmountThreshold ? 30 : 0,
    account && sanctions.some((term) => account.toUpperCase().includes(term)) ? 50 : 0
  ].reduce((sum, value) => sum + value, 0);

  const result: AmlResult = riskScore >= 30 ? 'flagged' : 'clear';
  const reason = result === 'flagged' ? 'AML rules triggered' : 'No risk indicators';

  updateUserAmlStatus(userId, result);

  const check: AmlCheck = {
    id: uuid(),
    transferId,
    userId,
    riskScore,
    result,
    reason,
    createdAt: new Date().toISOString()
  };

  db.prepare('INSERT INTO aml_checks (id, transferId, userId, riskScore, result, reason, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(check.id, transferId, userId, check.riskScore, check.result, check.reason, check.createdAt);

  return check;
};
