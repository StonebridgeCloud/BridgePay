import { Router, Request, Response } from 'express';
import { createWallet, getWalletById, getWalletsByOwner, simulateDeposit } from '../services/walletService';
import { CreateWalletRequest } from '../models/types';

const router = Router();

router.post('/', (req: Request, res: Response) => {
  const payload = req.body as CreateWalletRequest;
  try {
    const wallet = createWallet(payload);
    res.status(201).json(wallet);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.post('/:walletId/deposit', (req: Request, res: Response) => {
  const { walletId } = req.params;
  const { amount } = req.body;

  try {
    const wallet = simulateDeposit(walletId, Number(amount));
    res.json(wallet);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/:walletId', (req: Request, res: Response) => {
  const wallet = getWalletById(req.params.walletId);
  if (!wallet) {
    return res.status(404).json({ error: 'Wallet not found' });
  }
  res.json(wallet);
});

router.get('/owner/:ownerId', (req: Request, res: Response) => {
  const wallets = getWalletsByOwner(req.params.ownerId);
  res.json(wallets);
});

export default router;
