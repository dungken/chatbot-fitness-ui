export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role?: 'patient' | 'doctor' | 'dentist';
}

export interface AuthResponse {
  success: boolean;
  error?: string;
}
