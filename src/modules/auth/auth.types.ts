export type Role = "panitia" | "organisator" | "mahasiswa";

export interface TokenPayload {
    sub: string;
    role: Role;
    email: string;
}

export interface LoginRequest {
    email: string;
    password: string;
    role: Role;
}

export interface AuthenticatedUser {
  id: string;
  role: Role;
  email: string;
  name: string;
}

export interface LoginResponse {
  accessToken: string;
  user: AuthenticatedUser;
}

export interface RefreshResponse {
  accessToken: string;
}