import type { Request, Response, NextFunction } from "express";
import { AppError } from "./error-handler";

export interface AuthenticatedRequest extends Request {
  userId?: string;
  workspaceId?: string;
}

export function requireAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const auth = (req as any).auth;

  if (!auth || !auth.userId) {
    throw new AppError("Authentication required", 401);
  }

  req.userId = auth.userId;
  next();
}

export function optionalAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const auth = (req as any).auth;

  if (auth && auth.userId) {
    req.userId = auth.userId;
  }

  next();
}
