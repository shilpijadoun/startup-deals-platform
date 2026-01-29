import { create } from 'zustand';

type User = {
  id: string;
  email: string;
  type: 'user' | 'admin';
};

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: true,
    }),

  logout: () => {
    document.cookie = 'token=; Max-Age=0; path=/';
    set({ user: null, isAuthenticated: false });
  },
}));