import { create } from "zustand";

export type NavType = "catalog" | "loans" | "rooms" | "digital";

interface NavStore {
  activeNav: NavType;
  setActiveNav: (nav: NavType) => void;
}

export const useNavStore = create<NavStore>((set) => ({
  activeNav: "catalog",
  setActiveNav: (nav) => set({ activeNav: nav }),
}));