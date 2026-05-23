import type { Request, Response, NextFunction, RequestHandler } from "express";
import { getRedis } from "../config/redis";
import { logger } from "../utils/logger";

interface RateLimitOptions {
  windowMs: number;
  max: number;
  keyPrefix?: string;
}

export function rateLimiter(options: RateLimitOptions): RequestHandler {
  const { windowMs, max, keyPrefix = "rl" } = options;
  const windowSeconds = Math.ceil(windowMs / 1000);

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const redis = getRedis();
      const identifier = (req as any).userId || req.ip || "anonymous";
      const key = `${keyPrefix}:${identifier}`;

      const current = await redis.incr(key);

      if (current === 1) {
        await redis.expire(key, windowSeconds);
      }

      res.setHeader("X-RateLimit-Limit", max.toString());
      res.setHeader("X-RateLimit-Remaining", Math.max(0, max - current).toString());

      if (current > max) {
        res.status(429).json({
          success: false,
          error: "Too many requests, please try again later",
        });
        return;
      }

      next();
    } catch (err) {
      logger.warn("Rate limiter error, allowing request", {
        error: (err as Error).message,
      });
      next();
    }
  };
}
