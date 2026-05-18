import { Router, Request, Response } from 'express';
import { submitKyc, getKycProfile } from '../services/kycService';
import { KycRequest } from '../models/types';

const router = Router();

router.post('/verify', (req: Request, res: Response) => {
  const payload = req.body as KycRequest;
  try {
    const profile = submitKyc(payload);
    res.status(201).json(profile);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/:userId', (req: Request, res: Response) => {
  const profile = getKycProfile(req.params.userId);
  if (!profile) {
    return res.status(404).json({ error: 'KYC profile not found' });
  }
  res.json(profile);
});

export default router;
