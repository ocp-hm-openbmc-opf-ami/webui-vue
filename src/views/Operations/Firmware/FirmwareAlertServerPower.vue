<template>
  <b-row>
    <b-col xl="10">
      <!-- Operation in progress alert -->
      <alert
        v-if="isOperationInProgress"
        variant="info"
        class="mb-5"
        data-test-id="firmwareAlertServerPower-alert-operationInProgress"
      >
        <p data-test-id="firmwareAlertServerPower-text-operationInProgress">
          {{ $t('pageFirmware.alert.operationInProgress') }}
        </p>
      </alert>
      <!-- Power off server warning alert -->
      <alert
        v-else-if="!isServerOff"
        variant="warning"
        class="mb-5"
        data-test-id="firmwareAlertServerPower-alert-serverMustBePoweredOff"
      >
        <p
          class="mb-0"
          data-test-id="firmwareAlertServerPower-text-serverMustBePoweredOffTo"
        >
          {{ $t('pageFirmware.alert.serverMustBePoweredOffTo') }}
        </p>
        <ul class="m-0">
          <li
            data-test-id="firmwareAlertServerPower-text-switchRunningAndBackupImages"
          >
            {{ $t('pageFirmware.alert.switchRunningAndBackupImages') }}
          </li>
          <li data-test-id="firmwareAlertServerPower-text-updateFirmware">
            {{ $t('pageFirmware.alert.updateFirmware') }}
          </li>
        </ul>
        <template #action>
          <b-link
            to="/operations/server-power-operations"
            data-test-id="firmwareAlertServerPower-link-viewServerPowerOperations"
          >
            {{ $t('pageFirmware.alert.viewServerPowerOperations') }}
          </b-link>
        </template>
      </alert>
    </b-col>
  </b-row>
</template>

<script>
import Alert from '@/components/Global/Alert';

export default {
  components: { Alert },
  props: {
    isServerOff: {
      required: true,
      type: Boolean,
    },
  },
  computed: {
    isOperationInProgress() {
      return this.$store.getters['controls/isOperationInProgress'];
    },
  },
};
</script>
