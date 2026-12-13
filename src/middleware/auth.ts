import { Request, Response, NextFunction } from 'express';

// Middleware to ensure user is authenticated
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Unauthorized' });
}

// Middleware to ensure user has ADMIN role
export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (req.isAuthenticated() && (req as any).user?.role === 'ADMIN') {
    return next();
  }
  res.status(403).json({ error: 'Forbidden' });
}

// Middleware to ensure user has a specific role
export function requireRole(role: 'USER' | 'ADMIN') {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.isAuthenticated() && (req as any).user?.role === role) {
      return next();
    }
    res.status(403).json({ error: 'Forbidden' });
  };
}

// Middleware to set user in res.locals for EJS views
export function setUserInLocals(req: Request, res: Response, next: NextFunction): void {
  res.locals.user = req.isAuthenticated() ? (req as any).user : null;
  next();
}