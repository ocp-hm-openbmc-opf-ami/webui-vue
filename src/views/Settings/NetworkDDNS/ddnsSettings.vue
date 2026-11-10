<template>
  <b-container fluid="xl">
    <page-section
      :section-title="$t('pageDDNSNetwork.ddnsConfiguration.dhcpConfiguration')"
    >
      <b-row>
        <b-col sm="4">
          <b-form-group
            :label="$t('pageDDNSNetwork.ddnsConfiguration.sendNsupdateEnabled')"
          >
            <b-form-checkbox
              v-model="sendNsupdateEnabled"
              data-test-id="ddns-toggle-ns-update"
              switch
              :disabled="isButtonDisable"
              @change="changeNsupdateEnabled"
            >
              <span v-if="sendNsupdateEnabled">
                {{ $t('global.status.enabled') }}
              </span>
              <span v-else>{{ $t('global.status.disabled') }}</span>
            </b-form-checkbox>
          </b-form-group>
        </b-col>
      </b-row>
    </page-section>
    <page-section
      :section-title="$t('pageDDNSNetwork.ddnsConfiguration.hostConfiguration')"
    >
      <b-row>
        <b-col sm="4">
          <b-form-group
            :label="$t('pageDDNSNetwork.ddnsConfiguration.hostNameSetting')"
          >
            <b-row>
              <b-col md="4">
                <b-form-radio
                  v-model="hostNameSetting"
                  name="Host-Name-Setting"
                  data-test-id="host-name-setting-manual"
                  value="Manual"
                >
                  {{ $t('pageDDNSNetwork.ddnsConfiguration.manual') }}
                </b-form-radio>
              </b-col>
              <b-col>
                <b-form-radio
                  v-model="hostNameSetting"
                  name="Host-Name-Setting"
                  data-test-id="host-name-setting-auto"
                  value="Auto"
                >
                  {{ $t('pageDDNSNetwork.ddnsConfiguration.auto') }}
                </b-form-radio>
              </b-col>
            </b-row>
          </b-form-group>
        </b-col>
        <b-col sm="3">
          <dl v-if="hostNameSetting === 'Auto' || hostNameSetting === ''">
            <dt>
              {{ $t('pageNetwork.hostname') }}
            </dt>
            <dd style="word-break: break-all" data-test-id="host-name-default">
              {{ dataFormatter(defaultHostName) }}
            </dd>
          </dl>
          <b-form-group
            v-if="hostNameSetting === 'Manual'"
            :label="$t('pageDDNSNetwork.ddnsConfiguration.hostName')"
            label-for="Static-Host-Name"
          >
            <b-form-input
              id="host-Name"
              v-model="StaticHostName"
              data-test-id="host-name-input"
              type="text"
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
        </b-col>
      </b-row>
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
    </page-section>
  </b-container>
</template>

<script>
import PageSection from '@/components/Global/PageSection';
import { mapState } from 'vuex';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { requiredIf } from 'vuelidate/lib/validators';
// 1-63 chars, letters/digits/hyphens, no leading/trailing hyphen, no "--"
const HOSTNAME_REGEX = /^(?!.*--)[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
export default {
  name: 'DDNSSettings',
  components: {
    PageSection,
    IconSave,
  },
  mixins: [BVToastMixin, VuelidateMixin, LoadingBarMixin, DataFormatterMixin],
  props: {
    isButtonDisable: {
      required: true,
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
    ]),
    sendNsupdateEnabled: {
      get() {
        return this.$store.getters['ddnsNetwork/nsUpdateEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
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
  },
  methods: {
    changeNsupdateEnabled(state) {
      this.startLoader();
      this.$store
        .dispatch('ddnsNetwork/saveNsupdateEnabled', state)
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
