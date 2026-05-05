import express from 'express';

const router = express.Router();

router.get('/signup', (req, res) => {
  res.send('Hello World! sign up');
});

router.get('/login', (req, res) => {
  res.send('Hello World! login');
});

export default router;