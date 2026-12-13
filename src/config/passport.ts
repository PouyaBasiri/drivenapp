import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import bcrypt from 'bcrypt';
import prisma from './database';
import { config } from './index';

export function configurePassport(): void {
  // Local Strategy
  passport.use(
    new LocalStrategy(
      { usernameField: 'email' },
      async (email: string, password: string, done) => {
        try {
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user) {
            return done(null, false, { message: 'Invalid email or password' });
          }
          const isMatch = await bcrypt.compare(password, user.password);
          if (!isMatch) {
            return done(null, false, { message: 'Invalid email or password' });
          }
          return done(null, user);
        } catch (err: any) {
          if (err.code === 'ECONNREFUSED') {
            return done(null, false, { message: 'Database unavailable' });
          }
          return done(err);
        }
      },
    ),
  );

  // Google OAuth Strategy (stub for Phase 0 — will be fully configured in Phase 1)
  if (config.google.clientId && config.google.clientSecret) {
    passport.use(
      new GoogleStrategy(
        {
          clientID: config.google.clientId,
          clientSecret: config.google.clientSecret,
          callbackURL: '/auth/google/callback',
        },
        (
          _accessToken: string,
          _refreshToken: string,
          profile: any,
          done: (error: any, user?: any) => void,
        ) => {
          // Stub implementation
          done(null, profile);
        },
      ),
    );
  }

  // Serialization
  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await prisma.user.findUnique({ where: { id } });
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  });
}