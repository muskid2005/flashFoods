import { create } from "zustand";

export const useStore = create((set) => ({
  name: null,
  setUser: (data) => set({ name: data }),
  clearUser: () => set(() => ({ name: null })),
}));
