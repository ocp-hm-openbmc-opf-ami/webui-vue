<template>
  <div>
    <div v-if="factoryDefaultOverlay">
      <b-overlay :show="true" opacity="0.6" no-wrap fixed class="full-overlay">
        <template #overlay>
          <div></div>
        </template>
      </b-overlay>
    </div>
    <!-- <b-container> -->
    <!-- Modern Page Header -->
    <!-- <div class="factory-header">
        <div class="factory-header-content">
          <div class="factory-header-title">
            <h1>{{ $t('appPageTitle.factoryDefault') }}</h1>
          </div>
          <p class="factory-header-desc">
            {{ $t('PageFactoryDefault.headerDescription') }}
          </p>
        </div>
      </div> -->

    <div
      class="factory-navigation-card navi mb-3 mt-3"
      data-test-id="factoryDefault-banner-navigationInfo"
    >
      <b-icon
        icon="info-circle-fill"
        variant="info"
        data-test-id="factoryDefault-icon-navigationInfo"
      ></b-icon>
      {{ $t('PageFactoryDefault.navigationInfoFactoryDefault') }}

      <!-- <router-link
          :to="`/operations/preserve-configuration`"
          class="factory-link"
        > -->
      <strong data-test-id="factoryDefault-text-preserve"
        >{{ $t('appPageTitle.preserve') }}
      </strong>
      <!-- </router-link> -->

      {{ $t('PageFactoryDefault.navigationInfoExtensionFactoryDefault') }}
    </div>

    <!-- Main Configuration Card -->
    <!-- <page-section> -->
    <div class="factory-config-container">
      <div
        class="factory-config-card"
        data-test-id="factoryDefault-card-configurationOptions"
      >
        <!-- Card Header like Dumps -->
        <div
          class="dumps-card-header"
          data-test-id="factoryDefault-header-configurationOptions"
        >
          <div class="dumps-card-header-title d-flex align-items-center">
            <icon-settings-adjust
              data-test-id="factoryDefault-icon-configurationOptions"
            />
            <span data-test-id="factoryDefault-title-configurationOptions">{{
              $t('PageFactoryDefault.configurationOptions')
            }}</span>
          </div>
        </div>
        <div class="dumps-card-content">
          <!-- Configuration Options Grid -->
          <div class="factory-options-container">
            <!-- Configuration Grid -->
            <div class="factory-options-grid">
              <div v-if="!isPSMEnabled" class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.authentication"
                  data-test-id="factoryDefault-checkbox-authentication"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-authentication"
                  >
                    {{ $t('PageFactoryDefault.authentication') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.bootOverride"
                  data-test-id="factoryDefault-checkbox-bootOverride"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-bootOverride"
                  >
                    {{ $t('PageFactoryDefault.bootOverride') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div v-if="!isPSMEnabled" class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.extLog"
                  data-test-id="factoryDefault-checkbox-extLog"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-extLog"
                  >
                    {{ $t('PageFactoryDefault.extLog') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.fru"
                  data-test-id="factoryDefault-checkbox-fru"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-fru"
                  >
                    {{ $t('PageFactoryDefault.fru') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.ipmi"
                  data-test-id="factoryDefault-checkbox-ipmi"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-ipmi"
                  >
                    {{ $t('PageFactoryDefault.ipmi') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div v-if="isKVMEnabled" class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.kvm"
                  data-test-id="factoryDefault-checkbox-kvm"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-kvm"
                  >
                    {{ $t('PageFactoryDefault.kvm') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.network"
                  data-test-id="factoryDefault-checkbox-network"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-network"
                  >
                    {{ $t('PageFactoryDefault.network') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.ntp"
                  data-test-id="factoryDefault-checkbox-ntp"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-ntp"
                  >
                    {{ $t('PageFactoryDefault.ntp') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.redfish"
                  data-test-id="factoryDefault-checkbox-redfish"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-redfish"
                  >
                    {{ $t('PageFactoryDefault.redfish') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sdr"
                  data-test-id="factoryDefault-checkbox-sdr"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-sdr"
                  >
                    {{ $t('PageFactoryDefault.sdr') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sel"
                  data-test-id="factoryDefault-checkbox-sel"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-sel"
                  >
                    {{ $t('PageFactoryDefault.sel') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.smtp"
                  data-test-id="factoryDefault-checkbox-smtp"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-smtp"
                  >
                    {{ $t('PageFactoryDefault.smtp') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.snmp"
                  data-test-id="factoryDefault-checkbox-snmp"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-snmp"
                  >
                    {{ $t('PageFactoryDefault.snmp') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div v-if="!isPSMEnabled" class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sol"
                  data-test-id="factoryDefault-checkbox-sol"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-sol"
                  >
                    {{ $t('PageFactoryDefault.sol') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.sysLog"
                  data-test-id="factoryDefault-checkbox-sysLog"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-sysLog"
                  >
                    {{ $t('PageFactoryDefault.sysLog') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.serviceManager"
                  data-test-id="factoryDefault-checkbox-serviceManager"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-serviceManager"
                  >
                    {{ $t('PageFactoryDefault.serviceManager') }}
                  </span>
                </b-form-checkbox>
              </div>

              <div v-if="!isPSMEnabled" class="factory-option-item">
                <b-form-checkbox
                  v-model="checkboxes.ubootEnv"
                  data-test-id="factoryDefault-checkbox-ubootEnv"
                  class="factory-checkbox"
                  disabled
                >
                  <span
                    class="factory-checkbox-label"
                    data-test-id="factoryDefault-label-ubootEnv"
                  >
                    {{ $t('PageFactoryDefault.ubootEnv') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Save Button -->
            <div class="factory-actions">
              <b-button
                data-test-id="factoryDefault-button-onRestoreToDefaults"
                variant="primary"
                class="sm m-2"
                :disabled="isButtonDisable"
                @click="onRestoreToDefaults"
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
// import IconInfo from '@carbon/icons-vue/es/information--filled/20';
import IconSettingsAdjust from '@carbon/icons-vue/es/settings--adjust/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'FactoryDefault',
  components: { IconSave, IconSettingsAdjust },
  mixins: [BVToastMixin, LoadingBarMixin, FeatureMixin],
  data() {
    return {
      factoryDefaultOverlay: false,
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
    ...mapState('FactoryDefault', ['resetDefaultValues']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    isKVMEnabled() {
      return process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true';
    },
    isPSMEnabled() {
      return this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED');
    },
  },
  watch: {
    resetDefaultValues() {
      this.initResetDefaultValues();
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('FactoryDefault/getResetDefault')
      .catch(({ message }) => this.errorToast(message))
      .finally(() => this.endLoader());
  },
  methods: {
    initResetDefaultValues() {
      const config =
        this.$store.getters['FactoryDefault/getResetDefaultValues'] || {};
      this.checkboxes = {
        authentication: config.AUTHENTICATION,
        bootOverride: config.Boot_Override,
        extLog: config.EXTLOG,
        fru: config.FRU,
        ipmi: config.IPMI,
        kvm: config.KVM,
        network: config.NETWORK,
        ntp: config.NTP,
        redfish: config.REDFISH,
        sdr: config.SDR,
        sel: config.SEL,
        smtp: config.SMTP,
        snmp: config.SNMP,
        sol: config.SOL,
        sysLog: config.SYSLOG,
        serviceManager: config.ServiceManager,
        ubootEnv: config.U_BOOT_ENV,
      };
    },
    onRestoreToDefaults() {
      this.$bvModal
        .msgBoxConfirm(
          this.$tc('PageFactoryDefault.toast.FactoryDefaultConfirmation'),
          {
            title: this.$tc('PageFactoryDefault.toast.title'),
            okTitle: this.$t('global.action.ok'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((confirmed) => {
          if (confirmed) {
            this.$store
              .dispatch('FactoryDefault/saveResetDefault')
              .then((message) => {
                this.factoryDefaultOverlay = true;
                this.successToast(message);
              })
              .catch(({ message }) => this.errorToast(message));
          }
        });
    },
  },
};
</script>

<style lang="scss" scoped>
@import './FactoryDefault.module.scss';
</style>
