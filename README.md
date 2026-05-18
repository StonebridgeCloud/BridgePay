# BridgePay

BridgePay is a complete fintech backend with multi-currency wallets, transfers, KYC/AML compliance, real FX conversion, and SQLite persistence.

## What is included
- SQLite database for wallet, user, transfer, KYC, and AML data persistence
- User registration and KYC/AML workflow
- Multi-currency wallet management
- Transfer creation with real-time exchange rate conversion
- AML risk scoring and sanctions checking
- Frontend UI for manual testing of all APIs
- Full TypeScript backend

## Getting started
1. Install dependencies:

   ```bash
   npm install
   ```

2. Start in development mode:

   ```bash
   npm run dev
   ```

3. Open browser at `http://localhost:4000`

## API endpoints
- `POST /api/users` - Create user
- `GET /api/users/:userId` - Get user details
- `POST /api/kyc/verify` - Submit KYC documentation
- `GET /api/kyc/:userId` - Get KYC profile
- `POST /api/wallets` - Create wallet
- `GET /api/wallets/:walletId` - Get wallet by ID
- `GET /api/wallets/owner/:ownerId` - List wallets by owner
- `POST /api/wallets/:walletId/deposit` - Simulate deposit
- `POST /api/transfers` - Create transfer with AML check
- `GET /api/transfers/:transferId` - Get transfer status
- `GET /api/exchange` - Get FX conversion quote

## Key features
- SQLite persistence for all data
- Real exchange rates from exchangerate.host
- KYC document validation and risk flagging
- AML risk scoring for high-amount transfers and risk countries
- Automatic currency conversion for cross-wallet transfers
- Fee calculation on all transfers
- User-friendly frontend for testing all operations

## Database
SQLite database is created automatically at `data/bridgepay.db` with schemas for:
- Users (with KYC and AML status)
- Wallets (with multi-currency support)
- Transfers (with conversion history)
- KYC Profiles
- AML Checks
