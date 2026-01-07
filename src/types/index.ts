export interface User {
  id: number;
  name: string;
  email: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface Transaction {
  id: number;
  wallet_id: number;
  category_id: number;
  total: number;
  date_transaction: string; // YYYY-MM-DD
  description?: string;
  image_url?: string;
  wallet?: Wallet;
  category?: Category;
}

export interface Wallet {
  id: number;
  name: string;
}

export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface TransactionFormData {
  image?: File | null;
  date_transaction: string;
  wallet_id: string; // Form inputs are often strings
  category_id: string; // Form inputs are often strings
  total: number;
  description: string;
}
