import { TokenPayload } from "@/types/auth";

const TOKEN_EXPIRY_HOURS = Number(process.env.TOKEN_EXPIRY_HOURS ?? 1);

export function generateToken(email: string): string {
  const payload: TokenPayload = {
    userId: "user-1",
    email,
    exp: Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000,
  };

  return btoa(JSON.stringify(payload));
}

export function authenticateToken(token: string): TokenPayload | null {
  try {
    const decoded = atob(token);
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

export function isTokenExpired(exp: number): boolean {
  return Date.now() > exp;
}
