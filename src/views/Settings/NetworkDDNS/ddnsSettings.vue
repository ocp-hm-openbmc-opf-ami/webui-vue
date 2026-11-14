<template>
  <div class="ddns-settings-container">
    <!-- Unified Overview-style Card with Header and Content -->
    <div class="overview-card" data-test-id="ddnsSettings-card-ddnsSettings">
      <!-- Main Header -->
      <div class="overview-header" data-test-id="ddnsSettings-container-header">
        <div class="overview-header-content">
          <div class="overview-header-title">
            <h1 data-test-id="ddnsSettings-title-networkDdns">
              <icon-cloud class="title-icon mr-2" />
              Network DDNS
            </h1>
          </div>
          <!-- <p class="overview-header-desc">
            Configure DHCP and Host settings for Dynamic DNS
          </p> -->
        </div>
      </div>

      <!-- Sub-sections Row -->
      <b-row class="no-gutters overview-subsections-row">
        <!-- Host Configuration (Left Side - 6 grids) -->
        <b-col class="col-md-6 config-header">
          <div class="overview-subsection">
            <div
              class="overview-subsection-header"
              data-test-id="ddnsSettings-header-hostConfiguration"
            >
              <icon-host class="mr-2" />
              <span>{{
                $t('pageDDNSNetwork.ddnsConfiguration.hostConfiguration')
              }}</span>
            </div>
            <div class="overview-subsection-content">
              <b-form-group
                label-for="host-name-settings"
                data-test-id="ddnsSettings-label-hostNameSetting"
              >
                <template #label>
                  Host Name Settings
                  <b-icon-question-circle
                    v-if="showFieldHelp"
                    v-b-tooltip.hover
                    data-test-id="ddnsSettings-icon-hostNameSettingHelp"
                    class="ml-1 align-middle"
                    :title="
                      $t(
                        'pageDDNSNetwork.ddnsConfiguration.hostNameSettingHelp',
                      )
                    "
                  />
                </template>
                <div
                  class="radio-group"
                  data-test-id="ddnsSettings-radio-hostNameSetting"
                >
                  <b-form-radio
                    v-model="hostNameSetting"
                    name="Host-Name-Setting"
                    data-test-id="host-name-setting-manual"
                    value="Manual"
                  >
                    Manual
                  </b-form-radio>
                  <b-form-radio
                    v-model="hostNameSetting"
                    name="Host-Name-Setting"
                    data-test-id="host-name-setting-auto"
                    value="Auto"
                  >
                    Auto
                  </b-form-radio>
                </div>
              </b-form-group>

              <!-- Auto hostname display -->
              <dl v-if="hostNameSetting === 'Auto' || hostNameSetting === ''">
                <dt data-test-id="ddnsSettings-label-defaultHostName">
                  Host Name
                  <b-icon-question-circle
                    v-if="showFieldHelp"
                    v-b-tooltip.hover
                    data-test-id="ddnsSettings-icon-hostnameHelp"
                    class="ml-1 align-middle"
                    :title="$t('pageNetwork.help.hostnameHelp')"
                  />
                </dt>
                <dd data-test-id="host-name-default">
                  {{ dataFormatter(defaultHostName) || '--' }}
                </dd>
              </dl>

              <!-- Manual hostname input -->
              <b-form-group
                v-if="hostNameSetting === 'Manual'"
                label-for="Static-Host-Name"
                data-test-id="ddnsSettings-label-staticHostName"
              >
                <template #label>
                  Host Name
                  <b-icon-question-circle
                    v-if="showFieldHelp"
                    v-b-tooltip.hover
                    data-test-id="ddnsSettings-icon-staticHostNameHelp"
                    class="ml-1 align-middle"
                    :title="
                      $t('pageDDNSNetwork.ddnsConfiguration.staticHostNameHelp')
                    "
                  />
                </template>
                <b-form-input
                  id="host-Name"
                  v-model="StaticHostName"
                  data-test-id="host-name-input"
                  type="text"
                  placeholder="Enter hostname"
                  :state="getValidationState($v.StaticHostName)"
                  :disabled="hostNameSetting === 'Auto' || isButtonDisable"
                  @input="$v.StaticHostName.$touch()"
                />
                <b-form-invalid-feedback role="alert">
                  <template v-if="!$v.StaticHostName.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-else-if="!$v.StaticHostName.pattern">
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </b-form-group>

              <div class="text-right mt-4">
                <b-button
                  type="submit"
                  variant="primary"
                  data-test-id="host-name-settings-save-button"
                  :disabled="isButtonDisable"
                  @click="saveConfigurations"
                >
                  <icon-save />
                  {{ $t('global.action.save') }}
                </b-button>
              </div>
            </div>
          </div>
        </b-col>

        <!-- DHCP Configuration (Right Side - 6 grids) -->
        <b-col class="col-md-6 config-header">
          <div class="overview-subsection">
            <div
              class="overview-subsection-header"
              data-test-id="ddnsSettings-header-dhcpConfiguration"
            >
              <icon-settings class="mr-2" />
              <span>{{
                $t('pageDDNSNetwork.ddnsConfiguration.dhcpConfiguration')
              }}</span>
            </div>
            <div class="overview-subsection-content">
              <b-form-group
                label-for="send-nsupdate-toggle"
                data-test-id="ddnsSettings-label-sendNsupdate"
              >
                <template #label>
                  Send NSUpdate
                  <b-icon-question-circle
                    v-if="showFieldHelp"
                    v-b-tooltip.hover
                    data-test-id="ddnsSettings-icon-sendNsupdateEnabledHelp"
                    class="ml-1 align-middle"
                    :title="
                      $t(
                        'pageDDNSNetwork.ddnsConfiguration.sendNsupdateEnabledHelp',
                      )
                    "
                  />
                </template>
                <b-form-checkbox
                  id="send-nsupdate-toggle"
                  v-model="sendNsupdateEnabled"
                  data-test-id="ddns-toggle-ns-update"
                  switch
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="sendNsupdateEnabled"
                    data-test-id="ddnsSettings-status-sendNsupdateEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    data-test-id="ddnsSettings-status-sendNsupdateDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </b-form-group>

              <b-form-group
                v-if="sendNsupdateEnabled"
                label-for="nsupdate-protocol"
                data-test-id="ddnsSettings-label-nsupdateProtocol"
              >
                <template #label>
                  {{ $t('pageDDNSNetwork.ddnsConfiguration.mode') }}
                  <b-icon-question-circle
                    v-if="showFieldHelp"
                    v-b-tooltip.hover
                    data-test-id="ddnsSettings-icon-nsupdateProtocolHelp"
                    class="ml-1 align-middle"
                    :title="
                      $t(
                        'pageDDNSNetwork.ddnsConfiguration.nsupdateProtocolHelp',
                      )
                    "
                  />
                </template>
                <div
                  class="radio-group"
                  data-test-id="ddnsSettings-radio-nsupdateProtocol"
                >
                  <b-form-radio
                    v-for="option in nsupdateProtocolOptions"
                    :key="option.value"
                    v-model="NsupdateProtocol"
                    name="Nsupdate-Protocol"
                    :value="option.value"
                    :disabled="isButtonDisable"
                    :data-test-id="`nsupdate-protocol-${option.value}`"
                  >
                    {{ option.text }}
                  </b-form-radio>
                </div>
              </b-form-group>

              <div class="text-right mt-4">
                <b-button
                  type="submit"
                  variant="primary"
                  data-test-id="nsupdate-settings-save-button"
                  :disabled="isButtonDisable"
                  @click="saveNsupdateConfiguration"
                >
                  <icon-save />
                  {{ $t('global.action.save') }}
                </b-button>
              </div>
            </div>
          </div>
        </b-col>
      </b-row>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconCloud from '@carbon/icons-vue/es/cloud/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconHost from '@carbon/icons-vue/es/user--avatar/20';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { requiredIf } from 'vuelidate/lib/validators';

// Hostnames allow 1-63 alphanumeric characters and internal single hyphens.
const HOSTNAME_REGEX =
  /^(?!.*--)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

export default {
  name: 'DDNSSettings',
  components: {
    IconSave,
    IconSettings,
    IconHost,
    IconCloud,
  },
  mixins: [BVToastMixin, VuelidateMixin, LoadingBarMixin, DataFormatterMixin],
  props: {
    isButtonDisable: {
      required: true,
      type: Boolean,
      default: false,
    },
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      ipPriorityType: [
        {
          value: '1',
          text: this.$t('pageDDNSNetwork.ddnsConfiguration.ipv4IPPriority'),
        },
        {
          value: '2',
          text: this.$t('pageDDNSNetwork.ddnsConfiguration.ipv6IPPriority'),
        },
      ],
      IPriority: this.$store.getters['ddnsNetwork/ipPriority'],
      hostNameSetting: this.$store.getters['ddnsNetwork/hostName'],
      StaticHostName: this.$store.getters['ddnsNetwork/staticHostName'],
      sendNsupdateEnabled: this.$store.getters['ddnsNetwork/nsUpdateEnabled'],
      nsupdateProtocolOptions: [
        {
          value: 'Auto',
          text: this.$t('pageDDNSNetwork.ddnsConfiguration.auto'),
        },
        {
          value: 'TCP',
          text: this.$t('pageDDNSNetwork.ddnsConfiguration.tcp'),
        },
        {
          value: 'UDP',
          text: this.$t('pageDDNSNetwork.ddnsConfiguration.udp'),
        },
      ],
      NsupdateProtocol: this.$store.getters['ddnsNetwork/nsupdateProtocol'],
    };
  },
  validations() {
    return {
      StaticHostName: {
        required: requiredIf(function () {
          return this.hostNameSetting === 'Manual';
        }),
        pattern: function (value) {
          if (this.hostNameSetting !== 'Manual' || !value) return true;
          return HOSTNAME_REGEX.test(value);
        },
      },
    };
  },
  computed: {
    ...mapState('ddnsNetwork', [
      'ipPriority',
      'hostName',
      'staticHostName',
      'defaultHostName',
      'nsUpdateEnabled',
      'nsupdateProtocol',
    ]),
  },
  watch: {
    ipPriority: function (value) {
      this.IPriority = value;
    },
    hostName: function (value) {
      this.hostNameSetting = value;
    },
    staticHostName: function (value) {
      this.StaticHostName = value;
    },
    nsUpdateEnabled: function (value) {
      this.sendNsupdateEnabled = value;
    },
    nsupdateProtocol: function (value) {
      this.NsupdateProtocol = value;
    },
  },
  methods: {
    saveNsupdateConfiguration() {
      this.startLoader();
      this.$store
        .dispatch('ddnsNetwork/saveNsupdateConfiguration', {
          SendNsupdateEnabled: this.sendNsupdateEnabled,
          NsupdateProtocol: this.NsupdateProtocol,
        })
        .then((success) => {
          if (success) {
            this.successToast(success);
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveConfigurations() {
      this.$v.StaticHostName.$touch();
      if (this.$v.StaticHostName.$invalid) return;
      let data = {};
      if (this.hostNameSetting === 'Manual') {
        data.HostNameSetting = this.hostNameSetting;
        data.StaticHostName = this.StaticHostName;
      }
      if (this.hostNameSetting === 'Auto') {
        data.HostNameSetting = this.hostNameSetting;
      }
      this.startLoader();
      this.$store
        .dispatch('ddnsNetwork/saveHostConfigurations', data)
        .then((success) => {
          if (success) {
            this.successToast(success);
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import './NetworkDDNSSettings.scss';
</style>
