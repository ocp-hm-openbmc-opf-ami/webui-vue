<template>
  <div>
    <p v-if="!filterActive" :data-test-id="testId('tableCellCount-text-items')">
      {{ $t('global.table.items', { count: totalNumberOfCells }) }}
    </p>
    <p v-else :data-test-id="testId('tableCellCount-text-filteredItems')">
      {{
        $t('global.table.selectedItems', {
          count: totalNumberOfCells,
          filterCount: filteredItemsCount,
        })
      }}
    </p>
  </div>
</template>

<script>
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  mixins: [DataTestIdMixin],
  props: {
    filteredItemsCount: {
      type: Number,
      required: true,
    },
    totalNumberOfCells: {
      type: Number,
      required: true,
    },
    isSearchActive: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    filterActive() {
      return (
        this.isSearchActive ||
        this.filteredItemsCount !== this.totalNumberOfCells
      );
    },
  },
};
</script>
