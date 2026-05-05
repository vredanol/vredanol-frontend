import { useState } from 'react';
import type { GroupedByDate } from '../lib/utils';

type SelectionState<T> = {
  activeGroup: GroupedByDate<T> | null;
  selectedIds: number[];
};

export const useGroupSelection = <T>() => {
  const [state, setState] = useState<SelectionState<T>>({
    activeGroup: null,
    selectedIds: [],
  });

  const setActiveGroup = (group: GroupedByDate<T> | null = null) => {
    setState({ activeGroup: group, selectedIds: [] });
  };

  const selectItem = (targetId: number) => {
    setState((prev) => ({
      ...prev,
      selectedIds: prev.selectedIds.includes(targetId)
        ? prev.selectedIds
        : [...prev.selectedIds, targetId],
    }));
  };

  const deselectItem = (targetId: number) => {
    setState((prev) => ({
      ...prev,
      selectedIds: prev.selectedIds.filter((id) => id !== targetId),
    }));
  };

  const toggleItem = (targetId: number) => {
    setState((prev) => {
      const isSelected = prev.selectedIds.includes(targetId);
      return {
        ...prev,
        selectedIds: isSelected
          ? prev.selectedIds.filter((id) => id !== targetId)
          : [...prev.selectedIds, targetId],
      };
    });
  };

  const clearSelection = () => {
    setState((prev) => ({ ...prev, selectedIds: [] }));
  };

  const isSelected = (id: number) => {
    return state.selectedIds.includes(id);
  };

  return {
    // Данные
    activeGroup: state.activeGroup,
    selectedIds: state.selectedIds,
    // Методы
    setActiveGroup,
    selectItem,
    deselectItem,
    toggleItem,
    clearSelection,
    // Хелперы
    isSelected,
  };
};
