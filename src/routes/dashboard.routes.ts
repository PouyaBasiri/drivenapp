import express, { Router } from 'express';
import { requireAuth } from '../middleware/auth';

const router: Router = express.Router();

// GET /dashboard — user dashboard (protected)
router.get('/', requireAuth, (req, res) => {
  res.render('dashboard/index', {
    title: 'Dashboard',
    user: (req as any).user,
  });
});

export default router;