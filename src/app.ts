import express, { Express } from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import passport from 'passport';
import expressLayouts from 'express-ejs-layouts';
import { configurePassport } from './config/passport';
import { configureSession } from './middleware/session';
import { setUserInLocals } from './middleware/auth';
import authRoutes from './routes/auth.routes';
import dashboardRoutes from './routes/dashboard.routes';
import adminRoutes from './routes/admin.routes';

const app: Express = express();

// Security
app.use(helmet());
app.use(cors());

// Logging
app.use(morgan('dev'));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Session & Passport
configureSession(app);
configurePassport();
app.use(passport.initialize());
app.use(passport.session());

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// Locals
app.use(setUserInLocals);

// Routes
app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/admin', adminRoutes);

// Public routes
app.get('/', (_req, res) => {
  res.render('public/index', { title: 'AI Skill Market' });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).render('public/404', { title: 'Not Found' });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).render('public/500', { title: 'Server Error' });
});

export default app;