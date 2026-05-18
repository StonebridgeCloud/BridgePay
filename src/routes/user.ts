import { Router, Request, Response } from 'express';
import { createUser, getUserById } from '../services/userService';
import { CreateUserRequest } from '../models/types';

const router = Router();

router.post('/', (req: Request, res: Response) => {
  const payload = req.body as CreateUserRequest;
  try {
    const user = createUser(payload);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/:userId', (req: Request, res: Response) => {
  const user = getUserById(req.params.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

export default router;
