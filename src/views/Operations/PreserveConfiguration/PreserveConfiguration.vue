<template>
  <div>
    <!-- <b-container fluid="xl"> -->
    <!-- Modern Page Header -->
    <!-- <div class="preserve-header">
      <div class="preserve-header-content">
        <div class="preserve-header-title">
          <h1>{{ $t('appNavigation.preserveConfiguration') }}</h1>
        </div>
        <p class="preserve-header-desc">
          {{ $t('pagePreserve.headerDescription') }}
        </p>
      </div>
    </div> -->

    <!-- Navigation Info Card -->
    <div
      class="preserve-navigation-card navi mb-3 mt-3"
      data-test-id="preserveConfiguration-banner-navigationInfo"
    >
      <b-icon
        icon="info-circle-fill"
        variant="info"
        data-test-id="preserveConfiguration-icon-navigationInfo"
      ></b-icon>
      {{ $t('pagePreserve.navigationInfoPreserve') }}
      <router-link
        :to="`/operations/firmware`"
        class="preserve-link"
        data-test-id="preserveConfiguration-link-firmware"
      >
        <strong>{{ $t('appPageTitle.firmware') }}</strong>
      </router-link>
      <!-- {{ $t('pagePreserve.navigationInfoExtensionPreserve') }}
      <router-link :to="`/operations/factory-default`" class="preserve-link">
        <strong>{{ $t('appPageTitle.factoryDefault') }}</strong>
      </router-link> -->
    </div>

    <!-- Main Configuration Card -->
    <!-- <page-section> -->
    <div class="preserve-config-container">
      <div
        class="preserve-config-card"
        data-test-id="preserveConfiguration-card-configurationOptions"
      >
        <!-- Card Header like Dumps -->
        <div
          class="dumps-card-header"
          data-test-id="preserveConfiguration-header-configurationOptions"
        >
          <div class="dumps-card-header-title d-flex align-items-center">
            <icon-settings-adjust
              data-test-id="preserveConfiguration-icon-configurationOptions"
            />
            <span
              data-test-id="preserveConfiguration-title-configurationOptions"
              >{{ $t('pagePreserve.configurationOptions') }}</span
            >
          </div>
        </div>
        <div class="dumps-card-content">
          <!-- Configuration Options Grid -->
          <div class="preserve-options-container">
            <!-- Select All Option -->
            <div class="preserve-select-all">
              <b-form-checkbox
                v-model="checkAll"
                data-test-id="preserveConfiguration-checkbox-checkAll"
                class="preserve-checkbox-all"
                @change="toggleAllCheckboxes"
              >
                <span
                  class="preserve-checkbox-label"
                  data-test-id="preserveConfiguration-label-checkAll"
                >
                  {{ $t('global.table.selectAll') }}
                </span>
              </b-form-checkbox>
            </div>

            <!-- Configuration Grid -->
            <div class="preserve-options-grid">
              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.authentication"
                  data-test-id="preserveConfiguration-checkbox-authentication"
                  class="preserve-checkbox"
                  @change="onAuthenticationChange"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-authentication"
                  >
                    {{ $t('pagePreserve.authentication') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div
                v-if="visibleKeys.includes('bootOverride')"
                class="preserve-option-item"
              >
                <b-form-checkbox
                  v-model="checkboxes.bootOverride"
                  data-test-id="preserveConfiguration-checkbox-bootOverride"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-bootOverride"
                  >
                    {{ $t('pagePreserve.bootOverride') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div
                v-if="visibleKeys.includes('extLog')"
                class="preserve-option-item"
              >
                <b-form-checkbox
                  v-model="checkboxes.extLog"
                  data-test-id="preserveConfiguration-checkbox-extLog"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-extLog"
                  >
                    {{ $t('pagePreserve.extLog') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.fru"
                  data-test-id="preserveConfiguration-checkbox-fru"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-fru"
                  >
                    {{ $t('pagePreserve.fru') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.ipmi"
                  data-test-id="preserveConfiguration-checkbox-ipmi"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-ipmi"
                  >
                    {{ $t('pagePreserve.ipmi') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div
                v-if="visibleKeys.includes('kvm')"
                class="preserve-option-item"
              >
                <b-form-checkbox
                  v-model="checkboxes.kvm"
                  data-test-id="preserveConfiguration-checkbox-kvm"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-kvm"
                  >
                    {{ $t('pagePreserve.kvm') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.network"
                  data-test-id="preserveConfiguration-checkbox-network"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-network"
                  >
                    {{ $t('pagePreserve.network') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.ntp"
                  data-test-id="preserveConfiguration-checkbox-ntp"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-ntp"
                  >
                    {{ $t('pagePreserve.ntp') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div
                v-if="visibleKeys.includes('rackmanager')"
                class="preserve-option-item"
              >
                <b-form-checkbox
                  v-model="checkboxes.rackmanager"
                  data-test-id="preserveConfiguration-checkbox-rackmanager"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-rackmanager"
                  >
                    {{ $t('pagePreserve.rackmanager') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.redfish"
                  data-test-id="preserveConfiguration-checkbox-redfish"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-redfish"
                  >
                    {{ $t('pagePreserve.redfish') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sdr"
                  data-test-id="preserveConfiguration-checkbox-sdr"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-sdr"
                  >
                    {{ $t('pagePreserve.sdr') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sel"
                  data-test-id="preserveConfiguration-checkbox-sel"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-sel"
                  >
                    {{ $t('pagePreserve.sel') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.smtp"
                  data-test-id="preserveConfiguration-checkbox-smtp"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-smtp"
                  >
                    {{ $t('pagePreserve.smtp') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.snmp"
                  data-test-id="preserveConfiguration-checkbox-snmp"
                  class="preserve-checkbox"
                  @change="onSnmpChange"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-snmp"
                  >
                    {{ $t('pagePreserve.snmp') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div
                v-if="visibleKeys.includes('sol')"
                class="preserve-option-item"
              >
                <b-form-checkbox
                  v-model="checkboxes.sol"
                  data-test-id="preserveConfiguration-checkbox-sol"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-sol"
                  >
                    {{ $t('pagePreserve.sol') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sysLog"
                  data-test-id="preserveConfiguration-checkbox-sysLog"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-sysLog"
                  >
                    {{ $t('pagePreserve.sysLog') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="preserve-option-item">
                <b-form-checkbox
                  v-model="checkboxes.serviceManager"
                  data-test-id="preserveConfiguration-checkbox-serviceManager"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-serviceManager"
                  >
                    {{ $t('pagePreserve.serviceManager') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div
                v-if="visibleKeys.includes('ubootEnv')"
                class="preserve-option-item"
              >
                <b-form-checkbox
                  v-model="checkboxes.ubootEnv"
                  data-test-id="preserveConfiguration-checkbox-ubootEnv"
                  class="preserve-checkbox"
                >
                  <span
                    class="preserve-checkbox-label"
                    data-test-id="preserveConfiguration-label-ubootEnv"
                  >
                    {{ $t('pagePreserve.ubootEnv') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Save Button -->
            <div class="preserve-actions">
              <b-button
                data-test-id="preserveConfiguration-button-submit"
                type="submit"
                variant="primary"
                class="sm m-2"
                :disabled="isButtonDisable"
                @click="SaveConfig"
              >
                <icon-save />
                {{ $t('global.action.save') }}
              </b-button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- </page-section> -->
    <!-- </b-container> -->
  </div>
</template>

<script>
// import PageSection from '@/components/Global/PageSection';
// import PageTitle from '@/components/Global/PageTitle';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
import { mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconSettingsAdjust from '@carbon/icons-vue/es/settings--adjust/20';
// import IconInfo from '@carbon/icons-vue/es/information--filled/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'PreserveConfig',
  components: { IconSave, IconSettingsAdjust },
  mixins: [BVToastMixin, LoadingBarMixin, FeatureMixin],
  data() {
    return {
      checkAll: '',
      checkboxes: {
        authentication: '',
        bootOverride: '',
        extLog: '',
        fru: '',
        ipmi: '',
        kvm: '',
        network: '',
        ntp: '',
        redfish: '',
        rackmanager: '',
        sdr: '',
        sel: '',
        smtp: '',
        snmp: '',
        sol: '',
        sysLog: '',
        serviceManager: '',
        ubootEnv: '',
      },
    };
  },
  computed: {
    ...mapState('preserveConfig', ['preserveConfigValues']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return (
        this.userPrivilege === privilegesId.readOnly ||
        this.userPrivilege === privilegesId.operator
      );
    },
    isKVMEnabled() {
      return process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true';
    },
    isPSMEnabled() {
      return this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED');
    },
    isRMEnabled() {
      return process.env.VUE_APP_ONETREE_RM_ENABLED === 'true';
    },
    visibleKeys() {
      const hidden = [];
      if (this.isPSMEnabled || this.isRMEnabled) {
        hidden.push('bootOverride', 'extLog', 'sol');
      }
      if (this.isPSMEnabled) hidden.push('ubootEnv');
      if (!this.isKVMEnabled) hidden.push('kvm');
      if (!this.isRMEnabled) hidden.push('rackmanager');
      return Object.keys(this.checkboxes).filter(
        (key) => !hidden.includes(key),
      );
    },
  },
  watch: {
    preserveConfigValues() {
      this.initpreserveConfigValues();
    },
    checkboxes: {
      handler(val) {
        this.checkAll = this.visibleKeys.every((key) => val[key]);
      },
      deep: true,
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('preserveConfig/getPreserveConfig')
      .catch(({ message }) => this.errorToast(message))
      .finally(() => this.endLoader());
  },
  methods: {
    initpreserveConfigValues() {
      const config =
        this.$store.getters['preserveConfig/getPreserveConfigValues'] || {};
      const shouldCheckAuthAndSnmp = Boolean(
        config.AUTHENTICATION || config.SNMP,
      );
      this.checkboxes = {
        authentication: shouldCheckAuthAndSnmp,
        bootOverride: config.Boot_Override,
        extLog: config.EXTLOG,
        fru: config.FRU,
        ipmi: config.IPMI,
        kvm: config.KVM,
        network: config.NETWORK,
        ntp: config.NTP,
        redfish: config.REDFISH,
        rackmanager: config.RackManager,
        sdr: config.SDR,
        sel: config.SEL,
        smtp: config.SMTP,
        snmp: shouldCheckAuthAndSnmp,
        sol: config.SOL,
        sysLog: config.SYSLOG,
        serviceManager: config.ServiceManager,
        ubootEnv: config.U_BOOT_ENV,
      };
    },
    onAuthenticationChange(isChecked) {
      if (this.checkboxes.snmp !== isChecked) {
        this.checkboxes.snmp = isChecked;
      }
    },
    onSnmpChange(isChecked) {
      if (this.checkboxes.authentication !== isChecked) {
        this.checkboxes.authentication = isChecked;
      }
    },
    SaveConfig() {
      this.$bvModal
        .msgBoxConfirm(this.$tc('pagePreserve.toast.preserveConfirmation'), {
          title: this.$tc('pagePreserve.toast.title'),
          okTitle: this.$t('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((confirmed) => {
          if (confirmed) {
            const saveConfigValues = Object.fromEntries(
              this.visibleKeys.map((key) => [key, this.checkboxes[key]]),
            );
            this.startLoader();
            this.$store
              .dispatch('preserveConfig/savePreserveConfig', saveConfigValues)
              .then((message) => {
                this.successToast(message);
                return Promise.all([
                  this.$store.dispatch('preserveConfig/getPreserveConfig'),
                  this.$store.dispatch('FactoryDefault/getResetDefault'),
                ]);
              })
              .catch(({ message }) => this.errorToast(message))
              .finally(() => this.endLoader());
          }
        });
    },
    toggleAllCheckboxes() {
      this.visibleKeys.forEach((key) => {
        this.checkboxes[key] = this.checkAll;
      });
    },
  },
};
</script>

<style lang="scss" scoped>
@import './PreserveConfiguration.module.scss';
</style>
