import { v4 as uuid } from 'uuid';
import db from '../db';
import { CreateUserRequest, User, KycStatus, AmlResult } from '../models/types';

export const createUser = (payload: CreateUserRequest): User => {
  const existing = db.data!.users.find((user) => user.email === payload.email);
  if (existing) {
    throw new Error('Email already registered');
  }

  const user: User = {
    id: uuid(),
    email: payload.email,
    fullName: payload.fullName,
    dob: payload.dob,
    country: payload.country,
    kycStatus: 'pending',
    amlStatus: 'clear',
    createdAt: new Date().toISOString()
  };

  db.data!.users.push(user);
  db.write();
  return user;
};

export const getUserById = (userId: string): User | undefined => {
  return db.data!.users.find((user) => user.id === userId);
};

export const updateUserKycStatus = (userId: string, status: KycStatus): void => {
  const user = getUserById(userId);
  if (!user) {
    return;
  }
  user.kycStatus = status;
  db.write();
};

export const updateUserAmlStatus = (userId: string, result: AmlResult): void => {
  const user = getUserById(userId);
  if (!user) {
    return;
  }
  user.amlStatus = result;
  db.write();
};
