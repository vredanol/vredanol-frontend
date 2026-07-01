import { create } from 'zustand';
import type { User } from '../types';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type { MeResponse } from '../api';

export type UserState = {
  user: User | null;
  isAuth: boolean;
  isInit: boolean;
  setUser: (user: User | null) => void;
  checkAuthWithRefresh: () => Promise<boolean>;
};

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  isAuth: false,
  isInit: false,
  setUser: (user) => set({ user: user, isAuth: Boolean(user), isInit: true }),
  checkAuthWithRefresh: async () => {
    const { isAuth, isInit } = get();
    if (isAuth) return true;
    if (isInit) return false;

    try {
      const user = await apiClient<MeResponse>(API_ENDPOINTS.ME.INDEX, {
        method: 'GET',
      });
      set({ user, isAuth: true, isInit: true });
      return true;
    } catch (error) {
      set({ user: null, isAuth: false, isInit: true });
      return false;
    }
  },
}));
