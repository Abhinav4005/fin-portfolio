const VALID_EMAIL = process.env.AUTH_EMAIL ?? "test@finapp.com";
const VALID_PASSWORD = process.env.AUTH_PASSWORD ?? "123456";

export function validateCredentials(email: string, password: string): boolean {
  return email === VALID_EMAIL && password === VALID_PASSWORD;
}
