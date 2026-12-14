<template>
  <b-modal
    id="modal-view"
    ref="modal"
    :title="
      $t('pageAutonomousCrashDump.modal.jsonViewer', {
        fileName: title,
      })
    "
    size="xl"
    header-text-variant="dark"
    data-test-id="acdModalview-modal-view"
  >
    <vue-json-pretty
      :deep="3"
      :show-icon="true"
      :data="data"
      data-test-id="acdModalview-container-json"
    />

    <template #modal-footer="{ cancel }">
      <b-button
        data-test-id="acdModalview-button-cancel"
        variant="primary"
        @click="cancel()"
      >
        {{ $t('pageAutonomousCrashDump.action.close') }}
      </b-button>
    </template>
  </b-modal>
</template>

<script>
import VueJsonPretty from 'vue-json-pretty';

export default {
  components: {
    VueJsonPretty,
  },
  props: {
    data: {
      type: Object,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
::v-deep .modal-body {
  max-height: 70vh;
  overflow: auto;
}

::v-deep .vjs-tree {
  white-space: pre;
  overflow-x: auto;
}

::v-deep .vjs-value__string {
  white-space: nowrap;
}
</style>
