
export type UserRole = "customer" | "admin" | "staff";

export interface AuthUser {
  id: number;
  name: string;
  surname: string;
  email: string;
  contact_number: number;
  address: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
}

export interface RegisterData {
  name: string;
  surname: string;
  email: string;
  password: string;
  contact_number: string;
  address: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
  user: AuthUser;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: AuthUser;
}
