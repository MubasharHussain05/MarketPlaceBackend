import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 15 minutes
  max: 10, // 5 attempts
  message: { error: "Too many login attempts, please try again after 1 minutes" },
  standardHeaders: true,
  legacyHeaders: false,
});
