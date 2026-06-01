import type { Request, Response, NextFunction, RequestHandler } from "express";
import { getRedis } from "../config/redis";
import { logger } from "../utils/logger";

interface RateLimitOptions {
  windowMs: number;
  max: number;
  keyPrefix?: string;
}

// Lua script to atomically increment and set expiry.
// Returns the current count after increment.
const RATE_LIMIT_SCRIPT = `
local key = KEYS[1]
local window = tonumber(ARGV[1])
local current = redis.call("INCR", key)
if current == 1 then
  redis.call("EXPIRE", key, window)
end
return current
`;

export function rateLimiter(options: RateLimitOptions): RequestHandler {
  const { windowMs, max, keyPrefix = "rl" } = options;
  const windowSeconds = Math.ceil(windowMs / 1000);

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const redis = getRedis();
      const identifier = (req as any).userId || req.ip || "anonymous";
      const key = `${keyPrefix}:${identifier}`;

      const current = (await redis.eval(
        RATE_LIMIT_SCRIPT,
        1,
        key,
        windowSeconds.toString()
      )) as number;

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
