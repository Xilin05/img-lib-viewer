<!-- image-list/components/ImageGrid.vue -->
<template>
  <div class="image-grid" :class="[`grid-cols-${columns}`]">
    <ThumbnailItem
      v-for="item in items"
      :key="item.path"
      :item="item"
      :selected="selectedItems.has(item.path)"
      :thumbnail-size="thumbnailSize"
      @select="handleSelect"
      @open="handleOpen"
    />
  </div>
</template>

<script setup>
import { computed } from "vue";
import ThumbnailItem from "./ThumbnailItem.vue";

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  selectedItems: {
    type: Set,
    default: () => new Set(),
  },
  columns: {
    type: Number,
    default: 4,
  },
  thumbnailSize: {
    type: Object,
    default: () => ({ width: 200, height: 200 }),
  },
});

const emit = defineEmits(["select", "open"]);

const handleSelect = ({ item, shiftKey, ctrlKey }) => {
  emit("select", { item, shiftKey, ctrlKey });
};

const handleOpen = (item) => {
  emit("open", item);
};
</script>

<style scoped>
.image-grid {
  display: grid;
  gap: 16px;
  padding: 16px;
}

.image-grid.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}
.image-grid.grid-cols-3 {
  grid-template-columns: repeat(3, 1fr);
}
.image-grid.grid-cols-4 {
  grid-template-columns: repeat(4, 1fr);
}
.image-grid.grid-cols-5 {
  grid-template-columns: repeat(5, 1fr);
}
.image-grid.grid-cols-6 {
  grid-template-columns: repeat(6, 1fr);
}
</style>
