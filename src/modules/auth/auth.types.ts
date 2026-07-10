export type Role = "panitia" | "organisator" | "mahasiswa" | "userexternal";
export type PasswordLoginRole = Exclude<Role, "userexternal">;

export interface TokenPayload {
    sub: string;
    role: Role;
    email: string;
}

export interface LoginRequest {
    email: string;
    password: string;
    role: PasswordLoginRole;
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
