import express from 'express';
import { signup } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', await signup);

router.get('/login', (req, res) => {
  res.send('Hello World! login');
});

export default router;