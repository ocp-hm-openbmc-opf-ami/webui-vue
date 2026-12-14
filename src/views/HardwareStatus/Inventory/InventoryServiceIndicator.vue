<template>
  <div
    class="form-background pl-4 pt-4 pb-1"
    data-test-id="inventoryService-container-serviceIndicator"
  >
    <b-row>
      <b-col sm="6" md="6" lg="6">
        <dl class="d-flex font-weight-700">
          <dt class="mb-0" data-test-id="inventoryService-label-powerStatus">
            {{ $t('pageInventory.systemIndicator.powerStatus') }}
            <span
              class="ml-2"
              data-test-id="inventoryService-value-powerStatus"
              >{{ $t(powerStatus) }}</span
            >
          </dt>
        </dl>
      </b-col>
      <b-col sm="6" md="6" lg="6">
        <dl class="d-flex font-weight-700">
          <dt class="mb-0" data-test-id="inventoryService-label-identifyLed">
            {{ $t('pageInventory.systemIndicator.identifyLed') }}
          </dt>
          <dd
            class="mb-0 ml-2"
            data-test-id="inventoryService-value-identifyLed"
          >
            <b-form-checkbox
              id="identifyLedSwitchService"
              v-model="systems.locationIndicatorActive"
              :disabled="isButtonDisable"
              data-test-id="inventoryService-toggle-identifyLed"
              switch
              @change="toggleIdentifyLedSwitch"
            >
              <span
                v-if="systems.locationIndicatorActive"
                data-test-id="inventoryService-status-identifyLedOn"
              >
                {{ $t('global.status.on') }}
              </span>
              <span
                v-else
                data-test-id="inventoryService-status-identifyLedOff"
              >
                {{ $t('global.status.off') }}
              </span>
            </b-form-checkbox>
          </dd>
        </dl>
      </b-col>
    </b-row>
  </div>
</template>
<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  mixins: [BVToastMixin],
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    systems() {
      let systemData = this.$store.getters['system/systems'][0];
      return systemData ? systemData : {};
    },
    serverStatus() {
      return this.$store.getters['system/serverStatus'];
    },
    powerStatus() {
      if (this.serverStatus === 'unreachable') {
        return `global.status.off`;
      }
      return `global.status.${this.serverStatus}`;
    },
  },
  created() {
    this.$store.dispatch('system/getSystem').finally(() => {
      // Emit initial data fetch complete to parent component
      this.$root.$emit('hardware-status-service-complete');
    });
  },
  methods: {
    toggleIdentifyLedSwitch(state) {
      this.$store
        .dispatch('system/changeIdentifyLedState', state)
        .then(() => {
          if (state) {
            this.successToast(
              this.$t('pageInventory.toast.successEnableIdentifyLed'),
            );
          } else {
            this.successToast(
              this.$t('pageInventory.toast.successDisableIdentifyLed'),
            );
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.$store.dispatch('system/getSystem');
          this.$store.dispatch('bmc/getBmcInfo');
          this.$store.dispatch('chassis/getChassisInfo');
        });
    },
  },
};
</script>

<style lang="scss" scoped src="./Inventory.scss"></style>
