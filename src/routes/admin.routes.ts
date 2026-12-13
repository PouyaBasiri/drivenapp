import express, { Router } from 'express';
import { requireAdmin } from '../middleware/auth';

const router: Router = express.Router();

// All admin routes require ADMIN role
router.use(requireAdmin);

// GET /admin — admin dashboard
router.get('/', (req, res) => {
  res.render('admin/index', {
    title: 'Admin Panel',
    user: (req as any).user,
  });
});

// Placeholder routes for future admin features
router.get('/users', requireAdmin, (_req, res) => {
  res.status(501).json({ error: 'User management not yet implemented' });
});

router.get('/skills', requireAdmin, (_req, res) => {
  res.status(501).json({ error: 'Skill management not yet implemented' });
});

export default router;