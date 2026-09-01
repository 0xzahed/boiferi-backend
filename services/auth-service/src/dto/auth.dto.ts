export interface RegisterDto {
  name: string;
  email?: string;
  phone: string;
  address?: string;
  password: string;
  confirmPassword: string;
}

export interface LoginDto {
  phone: string;
  password: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  newPassword: string;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    permissions?: string[] | null;
  };
}
