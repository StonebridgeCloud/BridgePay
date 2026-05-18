import fs from 'fs';
import path from 'path';
import { LowSync } from 'lowdb';
import { JSONFileSync } from 'lowdb/node';
import { User, Wallet, Transfer, KycProfile, AmlCheck } from './models/types';

export type DbSchema = {
  users: User[];
  wallets: Wallet[];
  transfers: Transfer[];
  kyc_profiles: KycProfile[];
  aml_checks: AmlCheck[];
};

const dataDir = path.resolve(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'bridgepay.json');
const adapter = new JSONFileSync<DbSchema>(dbPath);
const db = new LowSync(adapter, {
  users: [],
  wallets: [],
  transfers: [],
  kyc_profiles: [],
  aml_checks: []
});

db.read();

export default db;
