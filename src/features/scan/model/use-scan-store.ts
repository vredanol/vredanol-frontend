import { create } from 'zustand';

type ScanStore = {
  currentId: number | null;
  file: File | null;

  setCurrentId: (id: number | null) => void;
  setFile: (file: File | null) => void;

  reset: () => void;
};

const initialState = {
  currentId: null,
  file: null,
};

export const useScanStore = create<ScanStore>((set) => ({
  ...initialState,

  setCurrentId: (id) => set({ currentId: id }),
  setFile: (file) => set({ file }),

  reset: () => set(initialState),
}));
