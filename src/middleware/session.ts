import session from 'express-session';
import { config } from '../config';

export function configureSession(app: any): void {
  // Use memory store by default (Redis can be configured for production)
  const store = new session.MemoryStore();

  app.use(
    session({
      store,
      secret: config.sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: config.nodeEnv === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    }),
  );
}