export interface RegisterRequest {
  companyName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  userId: number;
  companyId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  userId: number;
  companyId: number;
  firstName: string;
  lastName: string;
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
  token: string;
  tokenType: 'Bearer';
  expiresIn: number;
  message: string;
}

export interface CurrentUserResponse {
  userId: number;
  companyId: number;
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
}