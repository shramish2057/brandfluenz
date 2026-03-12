import { randomBytes } from "crypto";

/** Generate a short, URL-safe referral code (8 chars). */
export function generateReferralCode(): string {
  return randomBytes(6).toString("base64url").slice(0, 8);
}
