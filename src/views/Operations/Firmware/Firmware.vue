<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div class="firmware-header" data-test-id="firmware-container-header">
      <div class="firmware-header-content">
        <div class="firmware-header-title">
          <h1 data-test-id="firmware-title-page">
            {{ $t('appPageTitle.firmware') }}
            <b-icon-question-circle
              v-b-tooltip.hover
              :title="$t('pageFirmware.helpToggle')"
              class="help-toggle-icon ml-2"
              font-scale="1"
              data-test-id="firmware-icon-helpToggle"
              @click="showHelp = !showHelp"
            />
          </h1>
        </div>
        <p
          class="firmware-header-desc"
          data-test-id="firmware-text-pageDescription"
        >
          {{ $t('pageFirmware.pageDescription') }}
        </p>
      </div>
      <b-button
        to="/operations/maintainance"
        variant="primary"
        data-test-id="firmware-button-preserveConfiguration"
      >
        {{ $t('appNavigation.preserveConfiguration') }}
      </b-button>
    </div>

    <!-- Alert Section -->
    <alerts-server-power
      v-if="isServerPowerOffRequired"
      :is-server-off="isServerOff"
    />

    <!-- Firmware Information Section -->
    <div class="firmware-section">
      <div
        class="firmware-section-card"
        data-test-id="firmware-section-firmwareInformation"
      >
        <div
          class="firmware-section-card-header d-flex align-items-center"
          data-test-id="firmware-header-firmwareInformation"
        >
          <icon-information class="mr-2" />
          <span
            class="firmware-section-card-header-title"
            data-test-id="firmware-title-firmwareInformation"
          >
            {{ $t('pageFirmware.firmwareInformation') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageFirmware.firmwareInformationHelp')"
              class="ml-2"
              data-test-id="firmware-icon-firmwareInformationHelp"
            />
          </span>
        </div>
        <div class="firmware-section-card-content">
          <b-row>
            <b-col xl="6">
              <!-- BMC Firmware -->
              <bmc-cards
                :is-page-disabled="isPageDisabled"
                :show-help="showHelp"
              />
            </b-col>

            <b-col xl="6">
              <!-- Host Firmware -->
              <host-cards
                v-if="!isSingleFileUploadEnabled"
                :show-help="showHelp"
              />
            </b-col>
          </b-row>
        </div>
      </div>

      <!-- Update Firmware Section -->
      <div
        class="firmware-section-card"
        data-test-id="firmware-section-updateFirmware"
      >
        <div
          class="firmware-section-card-header d-flex align-items-center justify-content-between"
          data-test-id="firmware-header-updateFirmware"
        >
          <div class="d-flex align-items-center">
            <icon-update-now class="mr-2" />
            <span
              class="firmware-section-card-header-title"
              data-test-id="firmware-title-updateFirmware"
            >
              {{ $t('pageFirmware.sectionTitleUpdateFirmware') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageFirmware.updateFirmwareHelp')"
                class="ml-2"
                data-test-id="firmware-icon-updateFirmwareHelp"
              />
            </span>
          </div>
          <div class="multipart-controls d-flex align-items-center">
            <label
              class="multipart_fontsize mb-0 mr-2 text-white"
              data-test-id="firmware-label-multiPartSupport"
            >
              {{ $t('pageFirmware.form.updateFirmware.multiPartSupport') }}
            </label>
            <b-form-checkbox
              v-model="multiPartChangStatus"
              data-test-id="firmware-multiPart-support-checkbox"
              class="firmware_header_inline mr-2"
              switch
            >
            </b-form-checkbox>
            <!-- <label class="mb-0 text-white">{{
              $t('pageFirmware.form.updateFirmware.multiPartSupportEnd')
            }}</label> -->
          </div>
        </div>
        <div class="firmware-section-card-content">
          <b-row>
            <!-- Apply Time Card (Left) -->
            <b-col
              v-if="httpPushUriOptions !== undefined"
              sm="12"
              md="12"
              :lg="isNewMultipart ? '12' : '6'"
              :xl="isNewMultipart ? '12' : '6'"
            >
              <firmware-card-time-apply
                :current-bmc-time-value="currentBmcTime"
                :set-apply-time-status="setApplyTimeValue"
                :is-multi-part-status="multiPartChangStatus"
                :show-help="showHelp"
                :trigger-validation="triggerApplyTimeValidation"
                @validationSuccess="isValidationSuccess"
                @applyTimeForm="isApplyTimeForm"
              ></firmware-card-time-apply>
            </b-col>
            <!-- Update Form Card (Right) -->
            <b-col
              sm="12"
              md="12"
              :lg="isNewMultipart ? '12' : '6'"
              :xl="isNewMultipart ? '12' : '6'"
            >
              <form-update
                v-if="showFWinfo"
                :is-server-off="isServerOff"
                :is-page-disabled="isPageDisabled"
                :is-validation-status="validationStatus"
                :is-multi-part-status="multiPartChangStatus"
                :apply-time-form-value="applyTimeFormvalues"
                :show-help="showHelp"
                @multiplePartJsonContent="isOnMultiplePartJsonContent"
                @onSubmitUploadOk="isOnSubmitUploadOk"
                @onGetApplyTimeSetValue="isOnGetApplyTimeSetValue"
                @triggerApplyTimeValidation="onTriggerApplyTimeValidation"
              />
            </b-col>
          </b-row>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import AlertsServerPower from './FirmwareAlertServerPower';
import BmcCards from './FirmwareCardsBmc';
import FormUpdate from './FirmwareFormUpdate';
import HostCards from './FirmwareCardsHost';
// import PageTitle from '@/components/Global/PageTitle';
import FirmwareCardTimeApply from './FirmwareCardTimeApply';
import IconInformation from '@carbon/icons-vue/es/information/20';
import IconUpdateNow from '@carbon/icons-vue/es/update-now/20';

import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

export default {
  name: 'FirmwareSingleImage',
  components: {
    AlertsServerPower,
    BmcCards,
    FormUpdate,
    HostCards,
    // PageTitle,
    FirmwareCardTimeApply,
    IconInformation,
    IconUpdateNow,
  },
  mixins: [LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      loading,
      isServerPowerOffRequired:
        process.env.VUE_APP_SERVER_OFF_REQUIRED === 'true',
      validationStatus: true,
      triggerApplyTimeValidation: false,
      applyTimeFormvalues: {},
      currentBmcTime: '',
      setApplyTimeValue: {},
      globalPrivilege: this.$store.getters['global/userPrivilege'],
      showHelp: false,
      multiPartChangStatus: false,
      MultiplePartJsonFormat: {},
      showFWinfo: false,
    };
  },
  computed: {
    // PFR builds keep the existing multipart layout; the new full-width
    // multi-target layout applies only when PFR is disabled.
    isPfrEnabled() {
      return (
        isFeatureEnabled('VUE_APP_ONETREE_INTEL_PFR_ENABLED') ||
        isFeatureEnabled('VUE_APP_ONETREE_AMI_PFR_ENABLED')
      );
    },
    isNewMultipart() {
      return this.multiPartChangStatus && !this.isPfrEnabled;
    },
    serverStatus() {
      return this.$store.getters['global/serverStatus'];
    },
    isServerOff() {
      return this.serverStatus === 'off' ? true : false;
    },
    isSingleFileUploadEnabled() {
      return this.$store.getters['firmware/isSingleFileUploadEnabled'];
    },
    isPageDisabled() {
      if (this.globalPrivilege !== 'Administrator') {
        return true;
      } else if (this.isServerPowerOffRequired) {
        return !this.isServerOff || this.loading || this.isOperationInProgress;
      }
      return this.loading || this.isOperationInProgress;
    },
    httpPushUriOptions() {
      return this.$store.getters['firmware/httpPushUriOptions'];
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('firmware/getFirmwareInformation').finally(() => {
      this.showFWinfo = true;
      this.endLoader();
    });
  },
  methods: {
    isApplyTimeForm(val) {
      this.applyTimeFormvalues = val;
    },
    isValidationSuccess(val) {
      this.validationStatus = val;
    },
    isOnSubmitUploadOk(val) {
      this.currentBmcTime = val;
    },
    isOnGetApplyTimeSetValue(val) {
      this.setApplyTimeValue = val;
    },
    isOnMultiplePartJsonContent(val) {
      this.MultiplePartJsonFormat = val;
    },
    onTriggerApplyTimeValidation() {
      this.triggerApplyTimeValidation = !this.triggerApplyTimeValidation;
    },
  },
};
</script>
<style scoped lang="scss">
@import './Firmware.scss';

.multipart-controls {
  .multipart_fontsize {
    font-weight: 600;
    color: #fff !important;
    font-size: 0.875rem;
  }

  label {
    color: #fff !important;
    font-size: 0.875rem;
  }
}

.firmware_header_inline {
  align-items: center;
  margin: 0;

  ::v-deep .custom-control {
    min-height: auto;
    padding-left: 0;
  }

  ::v-deep .custom-switch {
    padding-left: 2.25rem;

    .custom-control-label {
      &::before {
        top: 0.125rem;
        left: -2.25rem;
        width: 1.75rem;
        height: 1rem;
        background-color: rgba(255, 255, 255, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.5);
        border-radius: 0.5rem;
        transition: all 0.15s ease-in-out;
      }

      &::after {
        top: 0.25rem;
        left: -2.125rem;
        width: 0.75rem;
        height: 0.75rem;
        background-color: #fff;
        border-radius: 50%;
        transition: all 0.15s ease-in-out;
      }
    }

    .custom-control-input:checked ~ .custom-control-label {
      &::before {
        background-color: rgba(255, 255, 255, 0.8);
        border-color: #fff;
      }

      &::after {
        transform: translateX(0.75rem);
        background-color: #007bff;
      }
    }
  }
}

.ml5 {
  margin-left: 5px;
}
</style>
