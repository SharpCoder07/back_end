import crypto from "crypto";

export function generateResetToken() {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const expires = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

  return { token, tokenHash, expires };
}

export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}