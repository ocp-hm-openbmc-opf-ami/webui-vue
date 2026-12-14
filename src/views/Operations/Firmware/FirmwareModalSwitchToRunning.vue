<template>
  <b-modal
    id="modal-switch-to-running"
    :ok-title="$t('pageFirmware.modal.switchImages')"
    :cancel-title="$t('global.action.cancel')"
    :title="$t('pageFirmware.modal.switchRunningImage')"
    data-test-id="firmwareModalSwitchToRunning-modal-switchToRunning"
    @ok="$emit('ok')"
  >
    <p data-test-id="firmwareModalSwitchToRunning-text-switchRunningImageInfo">
      {{ $t('pageFirmware.modal.switchRunningImageInfo') }}
    </p>
    <p
      class="m-0"
      data-test-id="firmwareModalSwitchToRunning-text-switchRunningImageInfo2"
    >
      {{
        $t('pageFirmware.modal.switchRunningImageInfo2', {
          backup,
        })
      }}
    </p>
  </b-modal>
</template>

<script>
export default {
  props: {
    backup: {
      type: String,
      required: true,
    },
  },
};
</script>
