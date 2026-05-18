import type { ScanFormat } from '@/entities/scan';
import { create } from 'zustand';

type ScanStore = {
  scanResult: { payload: string; type: ScanFormat } | null;
  file: File | null;

  setScanResult: (result: { payload: string; type: ScanFormat } | null) => void;
  setFile: (file: File | null) => void;

  reset: () => void;
};

const initialState = {
  scanResult: null,
  file: null,
};

export const useScanStore = create<ScanStore>((set) => ({
  ...initialState,

  setScanResult: (scanResult) => set({ scanResult }),
  setFile: (file) => set({ file }),

  reset: () => set(initialState),
}));
