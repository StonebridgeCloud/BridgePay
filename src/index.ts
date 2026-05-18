import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import walletRoutes from './routes/wallet';
import transferRoutes from './routes/transfer';
import userRoutes from './routes/user';
import kycRoutes from './routes/kyc';
import exchangeRoutes from './routes/exchange';
import { appConfig } from './config';

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/wallets', walletRoutes);
app.use('/api/transfers', transferRoutes);
app.use('/api/users', userRoutes);
app.use('/api/kyc', kycRoutes);
app.use('/api/exchange', exchangeRoutes);

app.get('/api/status', (_req, res) => {
  res.json({ service: 'BridgePay', status: 'ok' });
});

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(appConfig.port, () => {
  console.log(`BridgePay backend listening on port ${appConfig.port}`);
});
