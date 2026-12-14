<template>
  <div class="page-section">
    <b-card data-test-id="firmwareCardsHost-card-host">
      <template #header>
        <div
          class="card-header-styled"
          data-test-id="firmwareCardsHost-header-host"
        >
          <div class="d-flex align-items-center">
            <icon-server class="mr-2" />
            <span
              class="card-header-title"
              data-test-id="firmwareCardsHost-title-sectionTitleHostCards"
            >
              {{ $t('pageFirmware.sectionTitleHostCards') }}
            </span>
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageFirmware.hostSectionHelp')"
              class="card-header-help-icon ml-2"
              font-scale="0.9"
              data-test-id="firmwareCardsHost-icon-hostSectionHelp"
            />
          </div>
          <div class="d-flex align-items-center">
            <b-form-checkbox
              id="ClearConfigSwitch"
              v-model="clearConfigState"
              data-test-id="firmware-toggle-clear-Config"
              class="mb-0"
              switch
              :disabled="isButtonDisable"
              @change="changeClearConfigState"
            >
              <span
                class="text-white"
                data-test-id="firmwareCardsHost-label-clearConfig"
              >
                {{ $t('pageFirmware.cardTitleClearConfig') }}
              </span>
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageFirmware.clearConfigHelp')"
                class="ml-1"
                font-scale="0.9"
                data-test-id="firmwareCardsHost-icon-clearConfigHelp"
              />
            </b-form-checkbox>
          </div>
        </div>
      </template>
      <b-card-body>
        <!-- Running Version -->
        <div class="firmware-info-section">
          <div
            class="firmware-label d-flex align-items-center"
            data-test-id="firmwareCardsHost-label-runningVersion"
          >
            <strong>{{ $t('pageFirmware.cardTitleRunning') }}</strong>
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageFirmware.runningImageHelp')"
              class="ml-1"
              font-scale="0.9"
              data-test-id="firmwareCardsHost-icon-runningImageHelp"
            />
          </div>
          <div
            class="firmware-version"
            data-test-id="firmwareCardsHost-value-runningVersion"
          >
            {{ runningVersion }}
          </div>
        </div>

        <!-- Backup Version -->
        <div class="firmware-info-section">
          <div
            class="firmware-label d-flex align-items-center"
            data-test-id="firmwareCardsHost-label-backupVersion"
          >
            <strong>{{ $t('pageFirmware.cardTitleBackup') }}</strong>
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageFirmware.backupImageHelp')"
              class="ml-1"
              font-scale="0.9"
              data-test-id="firmwareCardsHost-icon-backupImageHelp"
            />
          </div>
          <div
            class="firmware-version"
            data-test-id="firmwareCardsHost-value-backupVersion"
          >
            <status-icon
              v-if="showBackupImageStatus"
              status="danger"
              data-test-id="firmwareCardsHost-status-backupImage"
            />
            <span
              v-if="showBackupImageStatus"
              class="sr-only"
              data-test-id="firmwareCardsHost-text-backupStatus"
            >
              {{ backupStatus }}
            </span>
            {{ backupVersion }}
          </div>
        </div>
      </b-card-body>
    </b-card>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconServer from '@carbon/icons-vue/es/virtual-machine/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: { IconServer },
  mixins: [BVToastMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    running() {
      return this.$store.getters['firmware/activeHostFirmware'];
    },
    backup() {
      return this.$store.getters['firmware/backupHostFirmware'];
    },
    clearConfigState: {
      get() {
        return this.$store.getters['firmware/clearConfigState'];
      },
      set(newValue) {
        return newValue;
      },
    },
    runningVersion() {
      if (this.running?.version === 'NA') {
        return '--';
      } else {
        return this.running?.version || '--';
      }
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
  },
  methods: {
    changeClearConfigState(state) {
      this.$store
        .dispatch('firmware/saveClearConfig', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message));
    },
  },
};
</script>

<style lang="scss" scoped>
@import './Firmware.scss';
</style>
