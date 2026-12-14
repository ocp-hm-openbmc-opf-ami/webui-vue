<template>
  <div class="network-link-container" data-test-id="networkLink-container-page">
    <div class="network-link-card" data-test-id="networkLink-card-networkLink">
      <div
        class="network-link-header"
        data-test-id="networkLink-section-header"
      >
        <div class="header-left">
          <icon-speed class="header-icon" />
          <h1 data-test-id="networkLink-header-title">
            {{ $t('appPageTitle.networkLink') || 'Network Link' }}
          </h1>
        </div>
        <div class="header-right">
          <b-form-checkbox
            id="autoNegotiation"
            v-model="form.AutoNeg"
            data-test-id="networklink-autoNegotiation"
            :disabled="isButtonDisable || isNCSI"
            switch
            class="header-switch"
          >
            <span
              class="switch-label"
              data-test-id="networkLink-label-autoNegotiation"
            >
              {{ $t('networkLink.autonegotiation') }}
              <b-icon-question-circle
                v-if="showFieldHelp"
                v-b-tooltip.hover
                class="ml-1 align-middle"
                data-test-id="networkLink-icon-helpAutoNeg"
                :title="$t('networkLink.helpAutoNeg')"
              />
            </span>
          </b-form-checkbox>
        </div>
      </div>
      <div class="network-link-body">
        <div
          v-if="sameNetworkLink"
          class="network-link-warning"
          data-test-id="networkLink-alert-sameNetworkLinkSettings"
        >
          {{ $t('networkLink.sameNetworkLinkSettings') }}
        </div>
        <div
          v-if="isNCSI"
          class="network-link-warning"
          data-test-id="networkLink-alert-ncsiNetworkLinkSettings"
        >
          {{ $t('networkLink.ncsiNetworkLinkSettings') }}
        </div>
        <div
          v-else-if="disabledNetworkLinkStatus"
          class="network-link-warning"
          data-test-id="networkLink-alert-modifyNetworkLinkSettings"
        >
          {{ $t('networkLink.modifyNetworkLinkSettings') }}
        </div>
        <!-- <div class="network-link-info">
          <b-icon-question-circle class="help-icon" @click="showHelp.info = !showHelp.info" aria-label="Show help" />
          <span>{{ $t('networkLink.dragDropInfo') || 'Drag and Drop the PAM modules to change their position in the sequence.' }}</span>
        </div>
        <transition name="fade">
          <div v-if="showHelp.info" class="help-info">
            {{ $t('networkLink.helpInfo') || 'You can reorder the modules by dragging them. This affects authentication order.' }}
          </div>
        </transition> -->
        <div class="network-link-fields">
          <div class="network-link-fields-row">
            <div class="field">
              <label data-test-id="networkLink-label-lanInterface">
                {{ $t('networkLink.lanInterface') }}
                <b-icon-question-circle
                  v-if="showFieldHelp"
                  v-b-tooltip.hover
                  class="ml-1 align-middle"
                  data-test-id="networkLink-icon-helpLanInterface"
                  :title="
                    $t('networkLink.helpLanInterface') ||
                    'Select the LAN interface to configure.'
                  "
                />
              </label>
              <b-form-select
                id="protocol"
                v-model="form.lanInterface"
                :options="linkInterfaceOptions"
                data-test-id="lanInterface-option"
                :state="getValidationState($v.form.lanInterface)"
                @change="onChangeSelect"
              ></b-form-select>
              <b-form-invalid-feedback
                role="alert"
                data-test-id="networkLink-alert-lanInterfaceRequired"
              >
                <template v-if="!$v.form.lanInterface.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </div>
            <div class="field">
              <label data-test-id="networkLink-label-linkSpeed">
                {{ $t('networkLink.linkSpeed') }}
                <b-icon-question-circle
                  v-if="showFieldHelp"
                  v-b-tooltip.hover
                  class="ml-1 align-middle"
                  data-test-id="networkLink-icon-helpLinkSpeed"
                  :title="
                    $t('networkLink.helpLinkSpeed') ||
                    'Select the link speed for the interface.'
                  "
                />
              </label>
              <div v-if="isNCSI">
                <span data-test-id="networkLink-value-linkSpeed">
                  100 {{ $t('networkLink.Mbps') }}
                </span>
              </div>
              <div v-else-if="!form.AutoNeg">
                <b-form-select
                  id="protocol"
                  v-model="form.SpeedMbps"
                  :options="linkLinkSpeedOptions"
                  data-test-id="bondInterface-option"
                  :state="getValidationState($v.form.SpeedMbps)"
                >
                  <template #first>
                    <b-form-select-option
                      :value="valueDefault"
                      disabled
                      data-test-id="networkLink-dropdownItem-linkSpeedPlaceholder"
                    >
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="networkLink-alert-linkSpeedRequired"
                >
                  <template v-if="!$v.form.SpeedMbps.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
              <div v-else>
                <span data-test-id="networkLink-value-linkSpeedAuto">
                  {{ speedMbpsLabel }} {{ $t('networkLink.Mbps') }}
                </span>
              </div>
            </div>
            <div class="field">
              <label data-test-id="networkLink-label-duplexMode">
                {{ $t('networkLink.duplexMode') }}
                <b-icon-question-circle
                  v-if="showFieldHelp"
                  v-b-tooltip.hover
                  class="ml-1 align-middle"
                  data-test-id="networkLink-icon-helpDuplexMode"
                  :title="
                    $t('networkLink.helpDuplexMode') ||
                    'Choose between full or half duplex mode.'
                  "
                />
              </label>
              <b-form-radio-group
                v-if="!isNCSI && !form.AutoNeg"
                v-model="form.FullDuplex"
                stacked
                data-test-id="networkLink-radio-duplexMode"
              >
                <div>
                  <b-form-radio
                    data-test-id="networkLink-radio-Full"
                    value="Full"
                    class="mr10 radio-inline"
                  >
                    {{ $t('networkLink.fullDuplex') }}
                  </b-form-radio>
                  <b-form-radio
                    data-test-id="networkLink-radio-Half"
                    value="Half"
                    class="mr10 radio-inline"
                  >
                    {{ $t('networkLink.halfDuplex') }}
                  </b-form-radio>
                </div>
              </b-form-radio-group>
              <span v-else data-test-id="networkLink-value-duplexMode">
                {{
                  form.FullDuplex === 'Full'
                    ? $t('networkLink.fullDuplex')
                    : $t('networkLink.halfDuplex')
                }}
              </span>
            </div>
            <!-- Save button in the same row -->
            <div class="field button-field">
              <label class="invisible-label">&nbsp;</label>
              <button
                data-test-id="networkLink-button-onSave"
                class="network-link-btn"
                :disabled="disabledNetworkLinkStatus || isButtonDisable"
                @click="onSave"
              >
                <icon-save />
                {{ $t('global.action.save') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import { required, requiredIf } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import _ from 'lodash';
import { mapState } from 'vuex';
import IconSpeed from '@carbon/icons-vue/es/flash/20';
import IconSave from '@carbon/icons-vue/es/save/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
export default {
  components: {
    IconSave,
    IconSpeed,
  },
  mixins: [LoadingBarMixin, VuelidateMixin, BVToastMixin],
  props: {
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      valueDefault: '',
      loading,
      form: {
        AutoNeg: '',
        SpeedMbps: '',
        FullDuplex: '',
        lanInterface: '',
      },
      networkLinkoldVal: {},
      linkInterfaceOptions: [],
      InterfaceOptionData: [],
      linkLinkSpeedOptions: [
        {
          text: '100 Mbps',
          value: 100,
        },
        {
          text: '10 Mbps',
          value: 10,
        },
      ],
      networkLinkData: [],
      sameNetworkLink: false,
      speedMbpsLabel: '',
      disabledNetworkLinkStatus: false,
      // showHelp removed, not needed for tooltip
      isNCSI: false,
    };
  },
  computed: {
    ...mapState('networkLink', ['interfaceData']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    enabledinputfield() {
      if (!this.form.enableBonding || this.checkBondStatus) {
        return true;
      } else {
        return false;
      }
    },
  },
  watch: {
    interfaceData() {
      this.getInterfaceInfo();
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('networkLink/getNetworkEthernetData').finally(() => {
      this.endLoader();
    });
  },
  validations() {
    return {
      form: {
        lanInterface: {
          required,
        },
        SpeedMbps: {
          required: requiredIf(function (form) {
            if (!form.AutoNeg && !this.disabledNetworkLinkStatus) {
              return true;
            }
          }),
        },
      },
    };
  },
  methods: {
    getInterfaceInfo() {
      this.InterfaceOptionData =
        this.$store.getters['networkLink/getInterfaceData'];
      this.InterfaceOptionData.forEach((val) => {
        if (!val.includes('usb')) {
          let interfaceoptions = {
            text: val,
            value: val,
          };
          this.linkInterfaceOptions.push(interfaceoptions);
        }
      });

      this.onChangeSelect(this.linkInterfaceOptions[0].value);
    },
    onChangeSelect(selectedVal) {
      this.startLoader();
      this.$store
        .dispatch('networkLink/getInterfaceNetworkLinkData', selectedVal)
        .then(() => {
          this.networkLinkData =
            this.$store.getters['networkLink/getNetworkLinkData'];
          this.form = {
            AutoNeg: this.networkLinkData.AutoNeg,
            lanInterface: selectedVal,
            SpeedMbps: '',
          };
          if (
            this.networkLinkData?.AutoNeg &&
            this.networkLinkData?.SpeedMbps === 65535
          ) {
            this.speedMbpsLabel = this.$t('global.status.unknown');
          } else {
            this.speedMbpsLabel = this.networkLinkData.SpeedMbps;
          }
          if (
            !this.networkLinkData.AutoNeg &&
            (this.networkLinkData.SpeedMbps == 10 ||
              this.networkLinkData.SpeedMbps == 100)
          ) {
            this.form.SpeedMbps = this.networkLinkData.SpeedMbps;
          }
          if (this.networkLinkData.FullDuplex) {
            this.form.FullDuplex = 'Full';
          } else {
            this.form.FullDuplex = 'Half';
          }
          this.networkLinkoldVal = _.cloneDeep(this.form);
          this.isNCSI =
            !!this.networkLinkData.Oem?.Ami?.NCSIConfiguration?.IsNCSI;
          if (
            this.networkLinkData.VLAN?.VLANEnable ||
            this.networkLinkData.Oem?.Ami?.BondConfiguration ||
            this.isNCSI
          ) {
            this.disabledNetworkLinkStatus = true;
          } else {
            this.disabledNetworkLinkStatus = false;
          }
        })
        .finally(() => {
          this.endLoader();
        });
    },
    onSave() {
      if (!this.disabledNetworkLinkStatus) {
        this.$v.$touch();
        if (this.$v.$invalid) return;
        let networkInterfaceLink = {};
        if (
          JSON.stringify(this.form) !== JSON.stringify(this.networkLinkoldVal)
        ) {
          this.startLoader();
          if (this.form.AutoNeg) {
            networkInterfaceLink.AutoNeg = this.form.AutoNeg;
          } else {
            networkInterfaceLink = _.cloneDeep(this.form);
            networkInterfaceLink.FullDuplex =
              this.form.FullDuplex == 'Full' ? true : false;
          }
          const selectedLanInterface = this.form.lanInterface;
          delete networkInterfaceLink.lanInterface;
          this.$store
            .dispatch('networkLink/setInterfaceNetworkLinkData', {
              networkInterfaceLink,
              selectedLanInterface,
            })
            .then((success) => {
              this.successToast(success);
              this.networkLinkoldVal = {};
              this.onChangeSelect(selectedLanInterface);
            })
            .catch(({ message }) => {
              this.errorToast(message);
              this.endLoader();
            });
        } else {
          this.sameNetworkLink = true;
          setTimeout(() => {
            this.sameNetworkLink = false;
          }, 3000); // Show same Network Link Configuration information for 5 seconds.
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
@import './NetworkLink.module.scss';

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
