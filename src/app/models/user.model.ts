export interface User {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  role: 'admin' | 'user';
  createdAt?: string;
}
