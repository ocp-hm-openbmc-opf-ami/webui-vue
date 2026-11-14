<template>
  <overview-card
    :title="$t('pageOverview.firmwareInformation')"
    :to="`/operations/firmware`"
  >
    <template #icon>
      <settings-20 />
    </template>
    <div class="mt-3">
      <dl class="overview-section-dl">
        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewFirmware-label-runningVersion"
          >
            {{ $t('pageOverview.runningVersion') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.runningVersionHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewFirmware-icon-helpRunningVersion"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewFirmware-value-runningVersion"
          >
            {{ dataFormatter(runningVersion) }}
            <span
              v-if="runningVersion != '--'"
              class="d-block text-muted"
              data-test-id="overviewFirmware-value-bmcActiveFirmwareId"
            >
              ({{ bmcActiveFirmwareId }})
            </span>
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewFirmware-label-backupVersion"
          >
            {{ $t('pageOverview.backupVersion') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.backupVersionHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewFirmware-icon-helpBackupVersion"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewFirmware-value-backupVersion"
          >
            {{ dataFormatter(backupVersion) }}
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewFirmware-label-firmwareVersion"
          >
            {{ $t('pageOverview.firmwareVersion') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.firmwareVersionHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewFirmware-icon-helpFirmwareVersion"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewFirmware-value-firmwareVersion"
          >
            {{ dataFormatter(firmwareVersion) }}
          </dd>
        </div>
      </dl>
    </div>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { mapState } from 'vuex';
import Settings20 from '@carbon/icons-vue/es/settings/20';

export default {
  name: 'Firmware',
  components: {
    OverviewCard,
    Settings20,
  },
  mixins: [DataFormatterMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    ...mapState({
      server: (state) => state.system.systems[0],
      backupBmcFirmware() {
        return this.$store.getters['firmware/backupBmcFirmware'];
      },
      backupVersion() {
        return this.backupBmcFirmware?.version;
      },
      activeBmcFirmware() {
        return this.$store.getters[`firmware/activeBmcFirmware`];
      },
      firmwareVersion() {
        return this.server?.firmwareVersion;
      },
      runningVersion() {
        return this.activeBmcFirmware?.version || '--';
      },
      bmcActiveFirmwareId() {
        return this.$t(
          this.$store.getters['firmware/getBmcActiveFirmwareId'] === 'bmc_bkup'
            ? 'pageFirmware.runningImageBootedFromBackup'
            : 'pageFirmware.runningImageBootedFromActive',
        );
      },
    }),
  },
  created() {
    Promise.all([
      this.$store.dispatch('firmware/getFirmwareInformation'),
      this.$store.dispatch('system/getSystem'),
    ]).finally(() => {
      this.$root.$emit('overview-firmware-complete');
    });
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
