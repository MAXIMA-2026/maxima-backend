export type Role = "panitia" | "organisator" | "mahasiswa" | "external";
export type PasswordLoginRole = Exclude<Role, "external">;

export interface TokenPayload {
  sub: string;
  role: Role;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthenticatedUser {
  id: string;
  role: Role;
  email: string;
  name: string;
  division?: Division;
}

export interface LoginResponse {
  accessToken: string;
  user: AuthenticatedUser;
}

export interface ExternalAuthenticatedUser extends AuthenticatedUser {
  role: Extract<Role, "external">;
  whatsapp: string | null;
}

export interface GoogleAuthResponse {
  accessToken: string;
  user: ExternalAuthenticatedUser;
}

export interface CurrentExternalUserResponse {
  user: ExternalAuthenticatedUser;
}

export interface CurrentAuthenticatedUserResponse {
  user: AuthenticatedUser | ExternalAuthenticatedUser;
}

export interface RefreshResponse {
  accessToken: string;
}
import type { Division } from "../../constants/division.constants.js";
