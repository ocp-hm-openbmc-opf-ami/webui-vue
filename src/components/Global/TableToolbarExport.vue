<template>
  <b-button
    :data-test-id="testId('tableToolbarExport-button-export')"
    class="d-flex align-items-center"
    variant="primary"
    :download="download"
    :href="href"
  >
    {{ $t('global.action.export') }}
  </b-button>
</template>

<script>
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  mixins: [DataTestIdMixin],
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    fileName: {
      type: String,
      default: 'data',
    },
  },
  computed: {
    dataForExport() {
      return JSON.stringify(this.data);
    },
    download() {
      return `${this.fileName}.json`;
    },
    href() {
      return `data:text/json;charset=utf-8,${this.dataForExport}`;
    },
  },
};
</script>
