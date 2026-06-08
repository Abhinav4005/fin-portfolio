export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
  exp: number;
}

export interface LoginResponse {
  success: boolean;
  message: string;
}