import { Request, Response, NextFunction } from 'express';

interface AuthRequest extends Request {
  user?: { id: number; role: string };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;


  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const expected = `Bearer ${process.env.API_TOKEN}`;

  if (authHeader !== expected) {
    return res.status(401).json({ message: "Unauthorized - token mismatch" });
  }

  req.user = { id: 1, role: 'admin' };
  next();
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};
