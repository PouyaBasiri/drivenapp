import express, { Router } from 'express';
import passport from 'passport';
import bcrypt from 'bcrypt';
import prisma from '../config/database';
import { config } from '../config';

const router: Router = express.Router();

// GET /auth/login — render login form
router.get('/login', (req, res) => {
  res.render('public/login', { title: 'Sign In' });
});

// GET /auth/register — render register form
router.get('/register', (req, res) => {
  res.render('public/register', { title: 'Create Account' });
});

// POST /auth/login — authenticate user
router.post(
  '/login',
  passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/auth/login',
    failureFlash: false,
  }),
);

// POST /auth/register — create new user
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Check if user exists
    let existingUser;
    try {
      existingUser = await prisma.user.findUnique({ where: { email } });
    } catch {
      // Database unavailable — redirect to login
      return res.redirect('/auth/register');
    }
    if (existingUser) {
      return res.redirect('/auth/login');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: 'USER',
      },
    });

    // Log the user in
    req.login(user, (err) => {
      if (err) {
        return res.redirect('/auth/login');
      }
      return res.redirect('/dashboard');
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.redirect('/auth/register');
  }
});

// POST /auth/logout — sign out
router.post('/logout', (req, res) => {
  req.logout((err: any) => {
    if (err) {
      console.error('Logout error:', err);
    }
    res.redirect('/');
  });
});

// GET /auth/google — Google OAuth
router.get('/google', (req, res) => {
  if (!config.google.clientId || !config.google.clientSecret) {
    return res.status(501).json({ error: 'Google OAuth not configured' });
  }
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res);
});

// GET /auth/google/callback — Google OAuth callback
router.get('/google/callback', (req, res) => {
  if (!config.google.clientId || !config.google.clientSecret) {
    return res.status(501).json({ error: 'Google OAuth not configured' });
  }
  passport.authenticate('google', { failureRedirect: '/auth/login' })(req, res, () => {
    res.redirect('/dashboard');
  });
});

export default router;