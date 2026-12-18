import { randomBytes, createHash } from "node:crypto";

export function generateToken() {
  // generating token
  const generatedToken = randomBytes(32).toString("hex");

  return generatedToken;
}

export function hashToken(token: string) {
  // hashing token
  const tokenHash = createHash("sha256").update(token).digest("hex");

  return tokenHash;
}
