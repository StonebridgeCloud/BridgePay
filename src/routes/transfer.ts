import { Router, Request, Response } from 'express';
import { createTransfer, getTransferById } from '../services/paymentService';
import { TransferRequest } from '../models/types';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  const payload = req.body as TransferRequest;
  try {
    const transfer = await createTransfer(payload);
    res.status(201).json(transfer);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/:transferId', (req: Request, res: Response) => {
  const transfer = getTransferById(req.params.transferId);
  if (!transfer) {
    return res.status(404).json({ error: 'Transfer not found' });
  }
  res.json(transfer);
});

export default router;
