import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { loginRequest } from '../services/authService';

interface AuthState {
  token: string | null;
  user: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      login: async (username, password) => {
        const { token } = await loginRequest(username, password);
        set({ token, user: username });
      },
      logout: () => set({ token: null, user: null }),
    }),
    { name: 'auth', storage: createJSONStorage(() => sessionStorage) }
  )
);