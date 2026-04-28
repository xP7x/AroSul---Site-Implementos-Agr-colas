import { create } from "zustand";

interface State {
  isPreloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export const useStore = create<State>((set) => ({
  isPreloaderDone: false,
  setPreloaderDone: (done) => set({ isPreloaderDone: done }),
  isMenuOpen: false,
  setMenuOpen: (open) => set({ isMenuOpen: open }),
}));
