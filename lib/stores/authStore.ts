// lib/store/authStore.ts - типи та хук, а саме глобальний стан, для зручного доступу
// до стану авторизації з будь-якої сторінки, який міститиме: булеве значення
// isAuthenticated, об’єкт користувача та методи оновлення цього стану

import { create } from "zustand";
import { User } from "../api/api";

type AuthStore = {
  isAuthenticated: boolean;
  user: User | null;
  setUser: (user: User) => void;
  clearIsAuthenticated: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  user: null,
  setUser: (user: User) => {
    set(() => ({ user, isAuthenticated: true }));
  },
  clearIsAuthenticated: () => {
    set(() => ({ user: null, isAuthenticated: false }));
  },
}));
