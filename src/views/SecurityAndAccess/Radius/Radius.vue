<template>
  <b-container fluid="xl">
    <!-- <div class="radius-header">
      <div class="radius-title d-flex align-items-center">
        <h1>{{ $t('appPageTitle.radius') }}</h1>
        <b-icon-question-circle
          v-b-tooltip.click
          :title="$t('pageRadius.helpToggle')"
          class="help-toggle-icon ml-2"
          font-scale="1"
          @click="showHelp = !showHelp"
        />
      </div>
      <p class="radius-subtitle">
        {{ $t('pageRadius.radiusConfigurationDesc') }}
      </p>
    </div> -->
    <div v-if="!radius.authentication" class="radius-alert">
      <b-alert
        :show="!isNotAdmin(userPrivilege)"
        variant="warning"
        data-test-id="radius-alert-radiusConfigurationStatus"
      >
        <strong data-test-id="radius-label-warning"
          >{{ $t('global.action.warning') }}:</strong
        >
        {{ $t('pageRadius.radiusConfigurationStatus') }}
      </b-alert>
    </div>
    <div v-if="isExternalUser">
      <b-alert
        show
        variant="warning"
        data-test-id="radius-alert-externalUserRestriction"
      >
        {{ $t('global.alerts.externalUserRestriction') }}
        Settings.
      </b-alert>
    </div>
    <div class="radius-card" data-test-id="radius-card-radiusConfiguration">
      <div
        class="radius-card-header"
        data-test-id="radius-header-radiusConfiguration"
      >
        <span
          class="radius-card-title"
          data-test-id="radius-title-radiusConfiguration"
        >
          <icon-radius />
          {{ $t('pageRadius.radiusConfiguration') }}
          <b-icon-question-circle
            v-b-tooltip.click
            data-test-id="radius-icon-helpToggle"
            :title="$t('pageRadius.helpToggle')"
            class="help-toggle-icon ml-2"
            font-scale="1"
            @click="showHelp = !showHelp"
          />
        </span>
        <b-form-checkbox
          v-model="radius.authentication"
          data-test-id="radius-checkbox-authentication"
          :disabled="isNotAdmin(userPrivilege)"
          switch
          class="radius-switch"
        >
          <span
            class="tls-auth-label"
            data-test-id="radius-label-enableRadiusAuthentication"
            >{{ $t('pageRadius.enableRadiusAuthentication') }}</span
          >
        </b-form-checkbox>
      </div>
      <div class="radius-section" data-test-id="radius-section-serverConfig">
        <div
          class="radius-section-title"
          data-test-id="radius-title-serverConfig"
        >
          <icon-server />
          {{ $t('pageRadius.serverConfig') }}
        </div>
        <div class="radius-row">
          <div class="radius-col">
            <label
              for="serverAddress"
              class="d-flex align-items-center"
              data-test-id="radius-label-serverAddress"
            >
              {{ $t('pageRadius.form.serverAddress') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-serverAddressHelp"
                :title="$t('pageRadius.serverAddressHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-input
              id="serverAddress"
              v-model="radius.serverAddress"
              data-test-id="radius-input-serverAddress"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :state="getValidationState($v.radius.serverAddress)"
              @input="$v.radius.serverAddress.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-serverAddressInvalid"
            >
              <template v-if="!$v.radius.serverAddress.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
              <template
                v-if="
                  $v.radius.serverAddress.required &&
                  !$v.radius.serverAddress.pattern
                "
              >
                {{ $t('global.form.invalidFormat') }}
              </template>
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="port"
              class="d-flex align-items-center"
              data-test-id="radius-label-port"
            >
              {{ $t('pageRadius.form.port') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-portHelp"
                :title="$t('pageRadius.portHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-input
              id="port"
              v-model="radius.port"
              data-test-id="radius-input-port"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :state="getValidationState($v.radius.port)"
              @input="$v.radius.port.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-portInvalid"
            >
              <template v-if="!$v.radius.port.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
              <template v-else-if="!$v.radius.port.pattern">
                {{ $t('global.form.invalidFormat') }}
              </template>
              <template v-else-if="!$v.radius.port.rangeValue">
                {{
                  $t('pageRadius.radiusPortValueLimits', {
                    min: 0,
                    max: 65535,
                  })
                }}
              </template>
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="secret"
              class="d-flex align-items-center"
              data-test-id="radius-label-secret"
            >
              {{ $t('pageRadius.form.secret') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-secretHelp"
                :title="$t('pageRadius.secretHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-input
              id="secret"
              v-model="radius.secret"
              data-test-id="radius-input-secret"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              type="password"
              :state="getValidationState($v.radius.secret)"
              @input="$v.radius.secret.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-secretInvalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
        </div>
      </div>
      <div class="radius-section" data-test-id="radius-section-groupConfig">
        <div
          class="radius-section-title"
          data-test-id="radius-title-groupConfig"
        >
          <icon-group />
          {{ $t('pageRadius.groupConfig') }}
        </div>
        <div class="radius-row">
          <div class="radius-col">
            <label
              for="groupName1"
              class="d-flex align-items-center"
              data-test-id="radius-label-groupName1"
            >
              {{ $t('pageRadius.form.groupName1') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-groupName1Help"
                :title="$t('pageRadius.groupName1Help')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-input
              id="groupName1"
              v-model="radius.groupName1"
              data-test-id="radius-input-groupName1"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :state="getValidationState($v.radius.groupName1)"
              @input="$v.radius.groupName1.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-groupName1Invalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="groupName2"
              class="d-flex align-items-center"
              data-test-id="radius-label-groupName2"
            >
              {{ $t('pageRadius.form.groupName2') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-groupName2Help"
                :title="$t('pageRadius.groupName2Help')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-input
              id="groupName2"
              v-model="radius.groupName2"
              data-test-id="radius-input-groupName2"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :state="getValidationState($v.radius.groupName2)"
              @input="$v.radius.groupName2.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-groupName2Invalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="groupName3"
              class="d-flex align-items-center"
              data-test-id="radius-label-groupName3"
            >
              {{ $t('pageRadius.form.groupName3') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-groupName3Help"
                :title="$t('pageRadius.groupName3Help')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-input
              id="groupName3"
              v-model="radius.groupName3"
              data-test-id="radius-input-groupName3"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :state="getValidationState($v.radius.groupName3)"
              @input="$v.radius.groupName3.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-groupName3Invalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
        </div>
      </div>
      <div class="radius-section" data-test-id="radius-section-privilegeConfig">
        <div
          class="radius-section-title"
          data-test-id="radius-title-privilegeConfig"
        >
          <icon-privilege />
          {{ $t('pageRadius.privilegeConfig') }}
        </div>
        <div class="radius-row">
          <div class="radius-col">
            <label
              for="privilege1"
              class="d-flex align-items-center"
              data-test-id="radius-label-privilege1"
            >
              {{ $t('pageRadius.form.privilege1') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-privilege1Help"
                :title="$t('pageRadius.privilege1Help')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-select
              id="privilege1"
              v-model="radius.privilege1"
              data-test-id="radius-select-privilege1"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :options="accountRoles"
              :state="getValidationState($v.radius.privilege1)"
              @input="$v.radius.privilege1.$touch()"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-privilege1Invalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="privilege2"
              class="d-flex align-items-center"
              data-test-id="radius-label-privilege2"
            >
              {{ $t('pageRadius.form.privilege2') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-privilege2Help"
                :title="$t('pageRadius.privilege2Help')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-select
              id="privilege2"
              v-model="radius.privilege2"
              data-test-id="radius-select-privilege2"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :options="accountRoles"
              :state="getValidationState($v.radius.privilege2)"
              @input="$v.radius.privilege2.$touch()"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-privilege2Invalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="privilege3"
              class="d-flex align-items-center"
              data-test-id="radius-label-privilege3"
            >
              {{ $t('pageRadius.form.privilege3') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-privilege3Help"
                :title="$t('pageRadius.privilege3Help')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-select
              id="privilege3"
              v-model="radius.privilege3"
              data-test-id="radius-select-privilege3"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              :options="accountRoles"
              :state="getValidationState($v.radius.privilege3)"
              @input="$v.radius.privilege3.$touch()"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-privilege3Invalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
        </div>
      </div>
      <div
        class="radius-section"
        data-test-id="radius-section-tlsAuthentication"
      >
        <div
          class="radius-card-header"
          data-test-id="radius-header-tlsAuthentication"
        >
          <span
            class="radius-card-title"
            data-test-id="radius-title-tlsAuthentication"
          >
            <icon-secure />
            {{ $t('pageRadius.tlsAuthentication') }}
          </span>
          <b-form-checkbox
            id="enableEapTLS"
            v-model="radius.tlsAuthenticationEnable"
            data-test-id="radius-toggle-TLS"
            switch
            :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
            @input="$v.radius.tlsAuthenticationEnable.$touch()"
          >
            <span
              class="tls-auth-label"
              data-test-id="radius-label-enableEapTlsAuthentication"
            >
              {{ $t('pageRadius.enableEAPTLSAuthentication') }}
            </span>
          </b-form-checkbox>
        </div>
        <div class="radius-row"></div>
        <div
          v-if="radius.tlsAuthenticationEnable && radius.authentication"
          class="radius-row"
        >
          <div class="radius-col">
            <label
              for="radiusCA"
              class="d-flex align-items-center"
              data-test-id="radius-label-radiusCA"
            >
              {{ $t('pageRadius.form.radiusCA') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-radiusCAHelp"
                :title="$t('pageRadius.radiusCAHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-file
              id="radiusCA"
              ref="radiusCAFile"
              v-model="radius.radiusCA"
              data-test-id="radius-file-radiusCA"
              :accept="'.pem'"
              :state="getValidationState($v.radius.radiusCA)"
              :placeholder="$t('pageRadius.form.chooseFile')"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              browse-class="custom-browse-btn"
              @input="onFileSelect($event, 'radiusCA', 'pem')"
            />
            <div
              v-if="radius.radiusCAModifiedDate"
              class="text-muted mt-1"
              data-test-id="radius-value-radiusCALastModified"
            >
              {{ $t('pageRadius.form.lastModified') }}:
              {{ radius.radiusCAModifiedDate }}
            </div>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-radiusCAInvalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="radiusClient"
              class="d-flex align-items-center"
              data-test-id="radius-label-radiusClient"
            >
              {{ $t('pageRadius.form.radiusClient') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-radiusClientHelp"
                :title="$t('pageRadius.radiusClientHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-file
              id="radiusClient"
              ref="radiusClientFile"
              v-model="radius.radiusClient"
              data-test-id="radius-file-radiusClient"
              :accept="'.pem'"
              :state="getValidationState($v.radius.radiusClient)"
              :placeholder="$t('pageRadius.form.chooseFile')"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              browse-class="custom-browse-btn"
              @input="onFileSelect($event, 'radiusClient', 'pem')"
            />
            <div
              v-if="radius.radiusClientModifiedDate"
              class="text-muted mt-1"
              data-test-id="radius-value-radiusClientLastModified"
            >
              {{ $t('pageRadius.form.lastModified') }}:
              {{ radius.radiusClientModifiedDate }}
            </div>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-radiusClientInvalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
          <div class="radius-col">
            <label
              for="radiusKey"
              class="d-flex align-items-center"
              data-test-id="radius-label-radiusKey"
            >
              {{ $t('pageRadius.form.radiusKey') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="radius-icon-radiusKeyHelp"
                :title="$t('pageRadius.radiusKeyHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-file
              id="radiusKey"
              ref="radiusKeyFile"
              v-model="radius.radiusKey"
              data-test-id="radius-file-radiusKey"
              :accept="'.pem'"
              :state="getValidationState($v.radius.radiusKey)"
              :placeholder="$t('pageRadius.form.chooseFile')"
              :disabled="!radius.authentication || isNotAdmin(userPrivilege)"
              browse-class="custom-browse-btn"
              @input="onFileSelect($event, 'radiusKey', 'pem')"
            />
            <div
              v-if="radius.radiusKeyModifiedDate"
              class="text-muted mt-1"
              data-test-id="radius-value-radiusKeyLastModified"
            >
              {{ $t('pageRadius.form.lastModified') }}:
              {{ radius.radiusKeyModifiedDate }}
            </div>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="radius-text-radiusKeyInvalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </div>
        </div>
      </div>
      <div class="radius-footer" data-test-id="radius-container-footer">
        <b-button
          data-test-id="radius-button-SaveConfig"
          variant="primary"
          class="radius-save-btn"
          :disabled="$v.radius.$invalid || isExternalUser || isButtonDisable"
          @click="SaveConfig"
        >
          <icon-save />
          {{ $t('global.action.save') }}
        </b-button>
      </div>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { requiredIf } from 'vuelidate/lib/validators';
import { mapState, mapGetters } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconRadius from '@carbon/icons-vue/es/security/20';
import IconGroup from '@carbon/icons-vue/es/group/20';
import IconPrivilege from '@carbon/icons-vue/es/user--admin/20';
import IconSecure from '@carbon/icons-vue/es/security/20';
import IconServer from '@carbon/icons-vue/es/data--base/20';

export default {
  name: 'Radius',
  components: {
    IconSave,
    IconRadius,
    IconGroup,
    IconPrivilege,
    IconSecure,
    IconServer,
  },
  mixins: [BVToastMixin, VuelidateMixin, LoadingBarMixin],
  data() {
    return {
      radius: {
        authentication: false,
        serverAddress: '',
        port: '',
        secret: '',
        groupName1: '',
        groupName2: '',
        groupName3: '',
        privilege1: null,
        privilege2: null,
        privilege3: null,
        radiusCA: '',
        radiusClient: '',
        radiusKey: '',
        radiusCAModifiedDate: '',
        radiusClientModifiedDate: '',
        radiusKeyModifiedDate: '',
        tlsAuthenticationEnable: false,
      },
      showHelp: false,
      fileUploadTLS: [],
      fileUploadDetails: {},
      isSaving: false,
    };
  },
  computed: {
    ...mapState('radius', ['radiusValues']),
    ...mapGetters('global', ['userPrivilege']),
    ...mapGetters('authentication', ['isExternalUser']),
    accountRoles() {
      return this.$store.getters['userManagement/accountRoles'];
    },
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  watch: {
    radiusValues() {
      if (!this.isSaving) {
        this.initRadiusValues();
      }
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('userManagement/getAccountRoles')
      .catch(({ message }) => this.errorToast(message));
    this.$store
      .dispatch('radius/radiusConfigValues')
      .catch(({ message }) => this.errorToast(message))
      .finally(() => this.endLoader());
  },
  validations() {
    return {
      radius: {
        serverAddress: {
          required: requiredIf(function () {
            return this.radius.authentication;
          }),
          pattern: function (val) {
            if (!this.radius.authentication) return true;
            return this.serverAddressValidation(val);
          },
        },
        port: {
          required: requiredIf(function () {
            return this.radius.authentication;
          }),
          pattern: function (val) {
            if (!this.radius.authentication) return true;
            if (/^[0-9]+$/.test(val)) {
              //handling value with leading zeors
              this.radius.port = String(Number(val));
            }
            return /^-?\d+$/.test(val);
          },
          rangeValue: function (val) {
            if (!this.radius.authentication) return true;
            if (!/^-?\d+$/.test(val)) return true;
            return val >= 0 && val <= 65535;
          },
        },
        secret: {
          required: requiredIf(function () {
            return this.radius.authentication;
          }),
        },
        privilege1: {
          required: requiredIf(function () {
            return this.radius.authentication;
          }),
        },
        groupName1: {
          required: requiredIf(function () {
            return this.radius.authentication;
          }),
        },
        privilege2: {
          required: requiredIf(function () {
            return this.radius.authentication && !!this.radius.groupName2;
          }),
        },
        groupName2: {
          required: requiredIf(function () {
            return this.radius.authentication && !!this.radius.privilege2;
          }),
        },
        privilege3: {
          required: requiredIf(function () {
            return this.radius.authentication && !!this.radius.groupName3;
          }),
        },
        groupName3: {
          required: requiredIf(function () {
            return this.radius.authentication && !!this.radius.privilege3;
          }),
        },
        radiusCA: {
          required: requiredIf(function () {
            return (
              this.radius.authentication &&
              this.radius.tlsAuthenticationEnable &&
              !this.radius.radiusCAModifiedDate
            );
          }),
        },
        radiusClient: {
          required: requiredIf(function () {
            return (
              this.radius.authentication &&
              this.radius.tlsAuthenticationEnable &&
              !this.radius.radiusClientModifiedDate
            );
          }),
        },
        radiusKey: {
          required: requiredIf(function () {
            return (
              this.radius.authentication &&
              this.radius.tlsAuthenticationEnable &&
              !this.radius.radiusKeyModifiedDate
            );
          }),
        },
        tlsAuthenticationEnable: {
          required: requiredIf(function () {
            return this.radius.authentication;
          }),
        },
      },
    };
  },
  methods: {
    initRadiusValues() {
      const config = this.$store.getters['radius/getRadiusValues'] || {};
      const radiusEnable = this.$store.getters['radius/getServiceEnabled'];
      this.$v.$reset();
      const preservedFiles = {
        radiusCA: this.radius?.radiusCA || '',
        radiusClient: this.radius?.radiusClient || '',
        radiusKey: this.radius?.radiusKey || '',
      };

      this.radius = {
        authentication: radiusEnable,
        serverAddress: config.ServiceAddress,
        port: config.ServicePort,
        secret: config.Password,
        groupName1: config.GroupName1,
        groupName2: config.GroupName2,
        groupName3: config.GroupName3,
        privilege1: config.Privilege1 === '' ? null : config.Privilege1,
        privilege2: config.Privilege2 === '' ? null : config.Privilege2,
        privilege3: config.Privilege3 === '' ? null : config.Privilege3,
        radiusCA: preservedFiles.radiusCA,
        radiusClient: preservedFiles.radiusClient,
        radiusKey: preservedFiles.radiusKey,
        radiusCAModifiedDate: config?.CAFileModifiedDate,
        radiusClientModifiedDate: config?.ClientFileModifiedDate,
        radiusKeyModifiedDate: config?.PrivateKeyFileModifiedDate,
        tlsAuthenticationEnable: config.EnableEapTLS,
      };
      this.fileUploadTLS = [];
      this.fileUploadDetails = {};
    },
    SaveConfig() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      this.isSaving = true;

      let saveConfigValues = {};
      saveConfigValues.authentication = this.radius.authentication;
      saveConfigValues.port = Number(this.radius.port);
      saveConfigValues.secret = this.radius.secret;
      saveConfigValues.serverAddress = this.radius.serverAddress;
      saveConfigValues.Privilege1 = this.radius.privilege1;
      saveConfigValues.Privilege2 = this.radius.privilege2;
      saveConfigValues.Privilege3 = this.radius.privilege3;
      saveConfigValues.GroupName1 = this.radius.groupName1;
      saveConfigValues.GroupName2 = this.radius.groupName2;
      saveConfigValues.GroupName3 = this.radius.groupName3;
      saveConfigValues.tlsAuthenticationEnable =
        this.radius.tlsAuthenticationEnable;

      this.startLoader();
      this.$store
        .dispatch('radius/saveRadiusConfig', saveConfigValues)
        .then((message) => {
          this.successToast(message);
          // After config save, upload files if TLS is enabled
          if (this.radius.tlsAuthenticationEnable) {
            this.prepareCertificatesForUpload();
            this.addCertificate();
          } else {
            this.isSaving = false; // Reset flag
            this.initRadiusValues();
            this.endLoader();
          }
        })
        .catch(({ message }) => {
          this.errorToast(message);
          this.isSaving = false; // Reset flag on error
          this.endLoader();
        });
    },
    serverAddressValidation(value) {
      if (
        !/^$/gi.test(value) &&
        (!(
          /^(([a-zA-Z]{1})|([a-zA-Z]{1}[a-zA-Z]{1})|([a-zA-Z]{1}[0-9]{1})|([0-9]{1}[a-zA-Z]{1})|([a-zA-Z0-9][a-zA-Z0-9-_]{1,61}[a-zA-Z0-9]))(.*\.)?.*\.([a-zA-Z]{2,6}|[a-zA-Z0-9-]{2,30}\.[a-zA-Z]{2,3})$/gi.test(
            value,
          ) ||
          /((^\s*((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))\s*$)|(^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$))/gi.test(
            value,
          )
        ) ||
          /^localhost$|^127(?:\.[0-9]+){0,2}\.[0-9]+$|^(?:0*\\:)*?:?0*1$/.test(
            value,
          ) ||
          String(value).charAt(0) == '0' ||
          '#255.255.255.0#0.24.56.4#255.255.255.255#'.indexOf(
            '#' + value + '#',
          ) > -1)
      ) {
        return false;
      } else {
        return true;
      }
    },
    radiusPortValueValidation(val) {
      if (
        !/^([0-9]{1,4}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$/.test(
          val,
        )
      ) {
        return false;
      }
      return true;
    },
    onFileSelect(file, type, extension) {
      if (file) {
        const fileTypeCorrect = this.getIsFileTypeCorrect(file, extension);
        if (!fileTypeCorrect) {
          this.errorToast(this.$t('global.form.invalidFormat'));
          setTimeout(() => {
            this.radius[type] = '';
            this.clearSpecificFile(type);
          }, 200);
        } else {
          // File is valid, store it
          this.radius[type] = file;
        }
      } else {
        this.radius[type] = '';
      }
    },
    clearSpecificFile(type) {
      // Map file types to their corresponding refs
      const fileRefMap = {
        radiusCA: 'radiusCAFile',
        radiusClient: 'radiusClientFile',
        radiusKey: 'radiusKeyFile',
      };

      const refName = fileRefMap[type];
      if (refName && this.$refs[refName]) {
        this.$refs[refName].reset();
      }
    },
    prepareCertificatesForUpload() {
      this.fileUploadTLS = [];
      this.fileUploadDetails = {};

      // Only add files that are actually selected and valid
      if (this.radius.radiusCA) {
        this.fileUploadDetails.radiusCA = {
          file: this.radius.radiusCA,
          type: 'radius_ca',
        };
      }
      if (this.radius.radiusClient) {
        this.fileUploadDetails.radiusClient = {
          file: this.radius.radiusClient,
          type: 'radius_client',
        };
      }
      if (this.radius.radiusKey) {
        this.fileUploadDetails.radiusKey = {
          file: this.radius.radiusKey,
          type: 'radius_key',
        };
      }

      // Only push if there are files to upload
      if (Object.keys(this.fileUploadDetails).length > 0) {
        this.fileUploadTLS.push(this.fileUploadDetails);
      }
    },
    addCertificate() {
      if (this.fileUploadTLS.length <= 0) {
        this.isSaving = false; // Reset flag
        this.initRadiusValues();
        this.endLoader();
        return;
      }

      this.fileUploadTLS.forEach((obj) => {
        Object.entries(obj).forEach((item) => {
          const file = item[1];
          const type = file.type;
          this.$store
            .dispatch('radius/addNewCertificate', { file: file.file, type })
            .then((success) => {
              this.successToast(success);
              this.isSaving = false; // Reset flag after successful upload
              this.initRadiusValues();
              this.clearFile();
            })
            .catch(({ message }) => {
              this.errorToast(message);
              this.isSaving = false; // Reset flag after error
              this.clearFile();
            })
            .finally(() => {
              this.endLoader();
            });
        });
      });
    },
    clearFile() {
      this.fileUploadTLS = [];
      this.fileUploadDetails = {};
      this.radius.radiusCA = '';
      this.radius.radiusClient = '';
      this.radius.radiusKey = '';

      if (this.$refs.radiusCAFile) {
        this.$refs.radiusCAFile.reset();
      }
      if (this.$refs.radiusClientFile) {
        this.$refs.radiusClientFile.reset();
      }
      if (this.$refs.radiusKeyFile) {
        this.$refs.radiusKeyFile.reset();
      }
    },
    getIsFileTypeCorrect(file, extension) {
      if (!file || !file.name) return false;

      const fileTypeExtension = file.name.split('.').pop().toLowerCase();
      const expectedExtension = extension.toLowerCase();

      return fileTypeExtension === expectedExtension;
    },
  },
};
</script>
<style lang="scss" src="./Radius.scss" scoped></style>
