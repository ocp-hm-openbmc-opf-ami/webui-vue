<template>
  <overview-card
    :title="$t('pageOverview.inventory')"
    :to="`/hardware-status/inventory`"
  >
    <template #icon>
      <icon-hardware />
    </template>
    <b-row class="mt-3">
      <b-col sm="6">
        <dl class="overview-section-dl">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewInventory-label-systemIdentifyLed"
          >
            {{ $t('pageOverview.systemIdentifyLed') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.systemIdentifyLedHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewInventory-icon-helpSystemIdentifyLed"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewInventory-value-systemIdentifyLed"
          >
            <b-form-checkbox
              id="identifyLedSwitch"
              v-model="systems.locationIndicatorActive"
              data-test-id="overviewInventory-checkbox-identifyLed"
              switch
              :disabled="isButtonDisable"
              @change="toggleIdentifyLedSwitch"
            >
              <span
                v-if="systems.locationIndicatorActive"
                data-test-id="overviewInventory-status-identifyLedOn"
              >
                {{ $t('global.status.on') }}
              </span>
              <span
                v-else
                data-test-id="overviewInventory-status-identifyLedOff"
              >
                {{ $t('global.status.off') }}
              </span>
            </b-form-checkbox>
          </dd>
        </dl>
      </b-col>
      <b-col sm="6">
        <dl class="overview-section-dl">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewInventory-label-overAllSystemHealth"
          >
            {{ $t('global.table.overAllSystemHealth') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.overAllSystemHealthHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewInventory-icon-helpOverAllSystemHealth"
            />
          </dt>
          <dd
            v-if="greenLed || amberLed || blueLed"
            class="overview-section-value"
            data-test-id="overviewInventory-value-overAllSystemHealth"
          >
            <b-icon
              icon="circle-fill"
              :animation="greenBlinkStatus"
              :style="greenLedStatus"
              :title="greenLed"
              font-scale="2"
              data-test-id="overviewInventory-status-greenLed"
            />
            <span> </span>
            <b-icon
              icon="circle-fill"
              :animation="amberBlinkStatus"
              :style="amberLedStatus"
              :title="amberLed"
              font-scale="2"
              data-test-id="overviewInventory-status-amberLed"
            />
            <b-icon
              icon="circle-fill"
              :animation="blueBlinkStatus"
              :style="blueLedStatus"
              :title="blueLed"
              font-scale="2"
              data-test-id="overviewInventory-status-blueLed"
            />
          </dd>
          <dd
            v-else
            class="overview-section-value"
            data-test-id="overviewInventory-value-overAllSystemHealth"
          >
            {{ $t('global.status.notAvailable') }}
          </dd>
        </dl>
      </b-col>
    </b-row>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import { BIcon } from 'bootstrap-vue';
import { mapGetters } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import IconHardware from '@carbon/icons-vue/es/chip/20';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

export default {
  name: 'Inventory',
  components: {
    OverviewCard,
    BIcon,
    IconHardware,
  },
  mixins: [BVToastMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      greenBlinkStatus: null,
      amberBlinkStatus: null,
      blueBlinkStatus: null,
      greenLedStatus: null,
      amberLedStatus: null,
      blueLedStatus: null,
    };
  },
  computed: {
    ...mapGetters('dashboard', [
      'systems',
      'systemHealthLEDs',
      'locationIndicatorStatus',
    ]),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    systems() {
      const systemData = this.$store.getters['dashboard/systems'][0];
      return systemData
        ? {
            ...systemData,
            locationIndicatorActive: this.locationIndicatorStatus,
          }
        : {};
    },
    greenLed() {
      return this.systemHealthLEDs.greenLED;
    },
    amberLed() {
      return this.systemHealthLEDs.amberLED;
    },
    blueLed() {
      return this.systemHealthLEDs.blueLED;
    },
  },
  watch: {
    greenLed() {
      this.setGreenLED();
    },
    amberLed() {
      this.setAmberLed();
    },
    blueLed() {
      this.setBlueLed();
    },
  },
  created() {
    this.$store.dispatch('dashboard/fetchDashboardData').finally(() => {
      this.$root.$emit('overview-inventory-complete');
      this.setGreenLED();
      this.setAmberLed();
      this.setBlueLed();
    });
  },
  methods: {
    toggleIdentifyLedSwitch(state) {
      this.$store
        .dispatch('dashboard/updateLocationIndicator', state)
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
        .catch(({ message }) => this.errorToast(message));
    },
    setGreenLED() {
      // Handle Green LED status
      if (this.greenLed == 'Blinking') {
        this.greenBlinkStatus = 'throb';
        this.greenLedStatus = 'color: #008000; margin: 5px';
      }
      if (this.greenLed == 'On') {
        this.greenBlinkStatus = null;
        this.greenLedStatus = 'color: #008000; margin: 5px';
      }
      if (this.greenLed == 'Off' || this.greenLed == 'Unknown') {
        this.greenBlinkStatus = null;
        this.greenLedStatus =
          'color: #8fbc8f; margin: 5px; filter: brightness(0.9)';
      }
    },
    setAmberLed() {
      // Handle Amber LED status
      if (this.amberLed == 'Blinking') {
        this.amberBlinkStatus = 'throb';
        this.amberLedStatus = 'color: #ffbf00; margin: 5px';
      }
      if (this.amberLed == 'On') {
        this.amberBlinkStatus = null;
        this.amberLedStatus = 'color: #ffbf00; margin: 5px';
      }
      if (this.amberLed == 'Off' || this.amberLed == 'Unknown') {
        this.amberBlinkStatus = null;
        this.amberLedStatus =
          'color: #cc9900; margin: 5px; filter: brightness(0.9)';
      }
    },
    setBlueLed() {
      // Handle Blue LED status
      if (this.blueLed == 'Blinking') {
        this.blueBlinkStatus = 'throb';
        this.blueLedStatus = 'color: #00bfff; margin: 5px';
      }
      if (this.blueLed == 'Off' || this.blueLed == 'Unknown') {
        this.blueBlinkStatus = null;
        this.blueLedStatus =
          'color: #617f89; margin: 5px; filter: brightness(0.9)';
      }
    },
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
