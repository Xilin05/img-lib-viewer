// image-list/composables/useSelection.js
import { ref } from "vue";

/**
 * 选择功能组合式函数
 */
export function useSelection() {
  const selectedItems = ref(new Set());
  const lastSelectedIndex = ref(-1);
  const shiftStartIndex = ref(-1);

  const hasSelection = selectedItems.value.size > 0;
  const selectionCount = selectedItems.value.size;

  const selectItem = (item, index, shiftKey = false, ctrlKey = false) => {
    if (!shiftKey && !ctrlKey) {
      // 单独点击
      selectedItems.value.clear();
      selectedItems.value.add(item.path);
      lastSelectedIndex.value = index;
      shiftStartIndex.value = -1;
    } else if (shiftKey && lastSelectedIndex.value !== -1) {
      // Shift选择
      const start = Math.min(lastSelectedIndex.value, index);
      const end = Math.max(lastSelectedIndex.value, index);

      selectedItems.value.clear();
      for (let i = start; i <= end; i++) {
        selectedItems.value.add(item.path);
      }
    } else if (ctrlKey) {
      // Ctrl选择
      if (selectedItems.value.has(item.path)) {
        selectedItems.value.delete(item.path);
      } else {
        selectedItems.value.add(item.path);
      }
      lastSelectedIndex.value = index;
      shiftStartIndex.value = -1;
    }
  };

  const toggleSelectAll = (items) => {
    if (selectedItems.value.size === items.length) {
      selectedItems.value.clear();
    } else {
      items.forEach((item) => {
        selectedItems.value.add(item.path);
      });
    }
  };

  const clearSelection = () => {
    selectedItems.value.clear();
    lastSelectedIndex.value = -1;
    shiftStartIndex.value = -1;
  };

  return {
    selectedItems,
    hasSelection,
    selectionCount,
    selectItem,
    toggleSelectAll,
    clearSelection,
  };
}
