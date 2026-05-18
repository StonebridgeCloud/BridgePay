# BridgePay Artifacts

## Backend Source Files
- `src/index.ts` - Express bootstrap with API routes and frontend static serve
- `src/config.ts` - Application configuration with KYC, AML, and exchange settings
- `src/db.ts` - SQLite database initialization with schema
- `src/models/types.ts` - TypeScript domain types for users, wallets, transfers, KYC, AML

## Services (Business Logic)
- `src/services/userService.ts` - User creation and KYC/AML status management
- `src/services/walletService.ts` - Wallet creation, lookup, and balance management
- `src/services/paymentService.ts` - Transfer execution with AML checks and currency conversion
- `src/services/exchangeService.ts` - Real-time exchange rate lookups via exchangerate.host
- `src/services/kycService.ts` - KYC submission and AML risk scoring

## Routes (API Endpoints)
- `src/routes/user.ts` - User registration and lookup endpoints
- `src/routes/kyc.ts` - KYC verification and profile endpoints
- `src/routes/wallet.ts` - Wallet creation, deposit, and lookup endpoints
- `src/routes/transfer.ts` - Transfer creation and status endpoints
- `src/routes/exchange.ts` - Real-time FX quote endpoints

## Frontend Files
- `frontend/index.html` - User interface with forms for all operations
- `frontend/styles.css` - Responsive UI styling
- `frontend/app.js` - Form handlers and API client

## Database
- `data/bridgepay.db` - SQLite database (auto-created on startup)

## Key Features

### Database Persistence
- SQLite stores all data persistently
- Automatic schema initialization on startup
- Relationships between users, wallets, transfers, KYC, and AML checks

### KYC/AML Compliance
- Document verification with length validation
- Risk country checking against sanctions list
- Risk scoring based on transfer amount and country
- Automatic flagging for high-risk transactions

### Exchange & Conversion
- Real-time FX rates from exchangerate.host
- Automatic conversion for cross-currency transfers
- Fee calculation on all transfers (0.5% by default)
- Historical conversion tracking

### User Experience
- Simple frontend forms for all operations
- Real-time validation and error messages
- JSON response display for all API calls
