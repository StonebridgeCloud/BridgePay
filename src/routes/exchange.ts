import { Router, Request, Response } from 'express';
import { getExchangeQuote } from '../services/exchangeService';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { from, to, amount } = req.query;
  try {
    if (typeof from !== 'string' || typeof to !== 'string' || typeof amount !== 'string') {
      throw new Error('from, to and amount are required query parameters');
    }
    const quote = await getExchangeQuote(from, to, Number(amount));
    res.json(quote);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

export default router;
