<template>
  <div>
    <div class="page-section">
      <b-card data-test-id="firmwareCardsBmc-card-bmc">
        <template #header>
          <div
            class="card-header-styled"
            data-test-id="firmwareCardsBmc-header-bmc"
          >
            <div class="d-flex align-items-center">
              <icon-chip class="mr-2" />
              <span
                class="card-header-title"
                data-test-id="firmwareCardsBmc-title-sectionTitle"
              >
                {{ sectionTitle }}
              </span>
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageFirmware.bmcSectionHelp')"
                class="card-header-help-icon ml-2"
                font-scale="0.9"
                data-test-id="firmwareCardsBmc-icon-bmcSectionHelp"
              />
            </div>
            <b-btn
              v-if="!switchToBackupImageDisabled && !isPageDisabled && backup"
              v-b-modal.modal-switch-to-running
              data-test-id="firmware-button-switchToRunning"
              variant="primary"
              size="sm"
            >
              <icon-switch class="d-none d-sm-inline-block mr-1" />
              {{ $t('pageFirmware.cardActionSwitchToRunning') }}
            </b-btn>
          </div>
        </template>
        <b-card-body>
          <!-- Running Version -->
          <div class="firmware-info-section">
            <div
              class="firmware-label d-flex align-items-center"
              data-test-id="firmwareCardsBmc-label-runningVersion"
            >
              <strong>{{ $t('pageFirmware.cardTitleRunning') }}</strong>
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageFirmware.runningImageHelp')"
                class="ml-1"
                font-scale="0.9"
                data-test-id="firmwareCardsBmc-icon-runningImageHelp"
              />
            </div>
            <div
              class="firmware-version"
              data-test-id="firmwareCardsBmc-value-runningVersion"
            >
              {{ runningVersion }}
              <span
                v-if="runningVersion != '--'"
                class="d-block text-muted"
                data-test-id="firmwareCardsBmc-value-bmcActiveFirmwareId"
              >
                {{ bmcActiveFirmwareId }}
              </span>
            </div>
          </div>

          <!-- Backup Version -->
          <div class="firmware-info-section">
            <div
              class="firmware-label d-flex align-items-center"
              data-test-id="firmwareCardsBmc-label-backupVersion"
            >
              <strong>{{ $t('pageFirmware.cardTitleBackup') }}</strong>
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageFirmware.backupImageHelp')"
                class="ml-1"
                font-scale="0.9"
                data-test-id="firmwareCardsBmc-icon-backupImageHelp"
              />
            </div>
            <div
              class="firmware-version"
              data-test-id="firmwareCardsBmc-value-backupVersion"
            >
              <status-icon
                v-if="showBackupImageStatus"
                status="danger"
                data-test-id="firmwareCardsBmc-status-backupImage"
              />
              <span
                v-if="showBackupImageStatus"
                class="sr-only"
                data-test-id="firmwareCardsBmc-text-backupStatus"
              >
                {{ backupStatus }}
              </span>
              {{ backupVersion }}
            </div>
          </div>
        </b-card-body>
      </b-card>
    </div>
    <modal-switch-to-running :backup="backupVersion" @ok="switchToRunning" />
  </div>
</template>

<script>
import IconSwitch from '@carbon/icons-vue/es/arrows--horizontal/20';
import IconChip from '@carbon/icons-vue/es/chip/20';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

import ModalSwitchToRunning from './FirmwareModalSwitchToRunning';

export default {
  components: { IconSwitch, IconChip, ModalSwitchToRunning },
  mixins: [BVToastMixin, LoadingBarMixin],
  props: {
    isPageDisabled: {
      required: true,
      type: Boolean,
      default: false,
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      loading,
      switchToBackupImageDisabled:
        process.env.VUE_APP_SWITCH_TO_BACKUP_IMAGE_DISABLED === 'true',
    };
  },
  computed: {
    isSingleFileUploadEnabled() {
      return this.$store.getters['firmware/isSingleFileUploadEnabled'];
    },
    sectionTitle() {
      if (this.isSingleFileUploadEnabled) {
        return this.$t('pageFirmware.sectionTitleBmcCardsCombined');
      }
      return this.$t('pageFirmware.sectionTitleBmcCards');
    },
    running() {
      return this.$store.getters['firmware/activeBmcFirmware'];
    },
    backup() {
      return this.$store.getters['firmware/backupBmcFirmware'];
    },
    runningVersion() {
      return this.running?.version || '--';
    },
    backupVersion() {
      return this.backup?.version || '--';
    },
    backupStatus() {
      return this.backup?.status || null;
    },
    showBackupImageStatus() {
      return (
        this.backupStatus === 'Critical' || this.backupStatus === 'Warning'
      );
    },
    bmcActiveFirmwareId() {
      return this.$t(
        this.$store.getters['firmware/getBmcActiveFirmwareId'] === 'bmc_bkup'
          ? 'pageFirmware.runningImageBootedFromBackup'
          : 'pageFirmware.runningImageBootedFromActive',
      );
    },
  },
  methods: {
    switchToRunning() {
      this.startLoader();
      const timerId = setTimeout(() => {
        this.endLoader();
        this.infoToast(this.$t('pageFirmware.toast.verifySwitchMessage'), {
          title: this.$t('pageFirmware.toast.verifySwitch'),
          refreshAction: true,
        });
      }, 60000);

      this.$store
        .dispatch('firmware/switchBmcFirmwareAndReboot')
        .then(() =>
          this.infoToast(this.$t('pageFirmware.toast.rebootStartedMessage'), {
            title: this.$t('pageFirmware.toast.rebootStarted'),
          }),
        )
        .catch(({ message }) => {
          this.errorToast(message);
          clearTimeout(timerId);
          this.endLoader();
        });
    },
  },
};
</script>
<style scoped lang="scss">
@import './Firmware.scss';
</style>
