import { create } from 'zustand';

interface HistorySelectionStore {
  selectedIds: string[];
  selectItem: (targetId: string) => void;
  deselectItem: (targetId: string) => void;
  toggleItem: (targetId: string) => void;
  clearSelection: () => void;
  isSelected: (id: string) => boolean;
}

export const useHistorySelectionStore = create<HistorySelectionStore>(
  (set, get) => ({
    selectedIds: [],
    selectItem: (targetId) =>
      set((state) => ({
        selectedIds: state.selectedIds.includes(targetId)
          ? state.selectedIds
          : [...state.selectedIds, targetId],
      })),
    deselectItem: (targetId) =>
      set((state) => ({
        selectedIds: state.selectedIds.filter((id) => id !== targetId),
      })),
    toggleItem: (targetId) =>
      set((state) => {
        const isSelected = state.selectedIds.includes(targetId);
        return {
          selectedIds: isSelected
            ? state.selectedIds.filter((id) => id !== targetId)
            : [...state.selectedIds, targetId],
        };
      }),
    clearSelection: () => set({ selectedIds: [] }),
    isSelected: (id) => get().selectedIds.includes(id),
  })
);
