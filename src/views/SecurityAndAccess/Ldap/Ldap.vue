<template>
  <b-container fluid="xl">
    <!-- LDAP Header (matching Overview styles) - Always visible -->
    <div class="overview-header" data-test-id="ldap-header-page">
      <div class="overview-header-content">
        <div class="overview-header-title">
          <h1 data-test-id="ldap-title-page">
            {{ $t('appNavigation.externalUsers') }}
            <b-icon-question-circle
              v-show="activeMainTab === 'ldap'"
              v-b-tooltip.hover
              data-test-id="ldap-icon-helpToggle"
              :title="$t('pageLdap.helpToggle')"
              class="help-toggle-icon ml-2"
              font-scale="1"
              @click="showHelp = !showHelp"
            />
          </h1>
        </div>
        <p
          class="overview-header-desc"
          data-test-id="ldap-text-pageDescription"
        >
          {{ $t('pageLdap.pageDescription') }}
        </p>
      </div>
      <!-- Status Cards - Only visible when LDAP tab is active -->
      <div v-show="activeMainTab === 'ldap'" class="col-12 col-lg-5">
        <div
          class="ldap-status-cards"
          data-test-id="ldap-container-statusCards"
        >
          <div
            v-for="card in stateCards"
            :key="card.key"
            class="ldap-status-card"
            :class="card.key"
            :data-test-id="`ldap-statCard-${card.key}`"
          >
            <div class="ldap-status-content">
              <div
                class="ldap-status-desc"
                :data-test-id="`ldap-value-${card.key}`"
              >
                {{ card.value }}
              </div>
              <div
                class="ldap-status-title"
                :data-test-id="`ldap-label-${card.key}`"
              >
                {{ card.label }}
                <!-- <b-icon-question-circle
                  v-if="showHelp && card.helpKey"
                  v-b-tooltip.hover
                  :title="$t(card.helpKey)"
                  class="status-help-icon ml-1"
                /> -->
              </div>
            </div>
          </div>
        </div>
        <!-- Placeholder for Radius tab or when status cards are hidden -->
        <div v-show="activeMainTab !== 'ldap'" class="header-placeholder">
          <!-- Empty space to maintain header layout balance -->
        </div>
      </div>
    </div>

    <b-alert
      v-if="isExternalUser"
      show
      variant="warning"
      data-test-id="ldap-alert-externalUserRestriction"
    >
      {{ $t('global.alerts.externalUserRestriction') }}
    </b-alert>

    <!-- Main Navigation Tabs -->
    <div class="consolidated-tabs-container">
      <b-card class="auth-tabs-row" data-test-id="ldap-tabs-main">
        <div class="auth-tabs-group">
          <button
            v-for="tab in mainTabs"
            :key="tab.id"
            :data-test-id="`ldap-button-setActiveMainTab-${tab.id}`"
            class="auth-tab-btn"
            :class="{ active: activeMainTab === tab.id }"
            @click="setActiveMainTab(tab.id)"
          >
            <component :is="tab.icon" class="tab-icon mr-2" />
            <span
              class="auth-tab-label"
              :data-test-id="`ldap-text-tabLabel-${tab.id}`"
              >{{ tab.label }}</span
            >
          </button>
        </div>
      </b-card>

      <!-- Tab Content -->
      <b-card
        class="tab-content-container"
        data-test-id="ldap-container-tabContent"
      >
        <!-- LDAP Configuration Tab -->
        <div
          v-show="activeMainTab === 'ldap'"
          class="tab-content"
          data-test-id="ldap-tab-ldap"
        >
          <!-- Main Content Row -->
          <div class="row g-3">
            <!-- LDAP Configuration Card - 8 columns -->
            <div class="col-lg-8">
              <div
                class="ldap-modal-card mb-4"
                data-test-id="ldap-card-ldapConfiguration"
              >
                <div
                  class="ldap-modal-header d-flex align-items-center justify-content-between"
                  data-test-id="ldap-header-ldapConfiguration"
                >
                  <div
                    class="ldap-modal-title"
                    data-test-id="ldap-title-ldapConfiguration"
                  >
                    <icon-ldap class="mr-2" />
                    {{ $t('pageLdap.ldapConfiguration') }}
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <div
                      class="ldap-modal-title-sub"
                      data-test-id="ldap-label-serviceType"
                    >
                      {{ $t('pageLdap.form.serviceType') }}:
                    </div>
                    <div
                      class="ldap-radio-group"
                      data-test-id="ldap-radioGroup-serviceType"
                    >
                      <button
                        v-for="opt in [
                          { text: $t('pageLdap.form.openLDAP'), value: false },
                          {
                            text: $t('pageLdap.form.activeDirectory'),
                            value: true,
                          },
                        ]"
                        :key="opt.value"
                        type="button"
                        class="ldap-radio-btn"
                        :data-test-id="`ldap-radio-activeDirectoryEnabled-${opt.value}`"
                        :class="{
                          active: form.activeDirectoryEnabled === opt.value,
                        }"
                        :aria-pressed="
                          form.activeDirectoryEnabled === opt.value
                            ? 'true'
                            : 'false'
                        "
                        tabindex="0"
                        @click="
                          form.activeDirectoryEnabled = opt.value;
                          onChangeServiceType(opt.value);
                        "
                      >
                        <span
                          v-if="form.activeDirectoryEnabled === opt.value"
                          class="ldap-radio-dot"
                          :data-test-id="`ldap-icon-radioDot-${opt.value}`"
                        ></span>
                        <span
                          :data-test-id="`ldap-label-activeDirectoryEnabled-${opt.value}`"
                          >{{ opt.text }}</span
                        >
                      </button>
                    </div>
                  </div>
                </div>
                <div class="ldap-modal-body">
                  <div class="mb-3">
                    <!-- Authentication Control -->
                    <b-form-checkbox
                      v-model="form.ldapAuthenticationEnabled"
                      :label="$t('global.action.enable')"
                      switch
                      data-test-id="ldap-checkbox-ldapAuthenticationEnabled"
                      :disabled="loading || isExternalUser || isButtonDisable"
                      class="small"
                      @change="onChangeldapAuthenticationEnabled"
                    >
                      {{ $t('pageLdap.authenticationControl') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="ldap-icon-authenticationControlHelp"
                        :title="$t('pageLdap.authenticationControlTooltip')"
                        class="ml-1"
                      />
                    </b-form-checkbox>
                  </div>
                  <div>
                    <!-- LDAP Configuration -->
                    <div class="row g-2">
                      <div class="col-md-6 mb-2">
                        <b-form-group
                          label-for="server-uri"
                          data-test-id="ldap-group-serverUri"
                          :state="getValidationState($v.form.serverUri)"
                        >
                          <template #label>
                            <span
                              class="d-flex align-items-center label-c"
                              data-test-id="ldap-label-serverUri"
                            >
                              {{ $t('pageLdap.form.serverUri') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                data-test-id="ldap-icon-serverUriHelp"
                                :title="$t('pageLdap.form.serverUriTooltip')"
                                class="ml-1"
                              />
                            </span>
                          </template>
                          <b-input-group
                            :prepend="ldapProtocol"
                            data-test-id="ldap-container-serverUriInputGroup"
                          >
                            <b-form-input
                              id="server-uri"
                              v-model="form.serverUri"
                              data-test-id="ldap-input-serverUri"
                              :state="getValidationState($v.form.serverUri)"
                              :disabled="
                                loading ||
                                isExternalUser ||
                                !form.ldapAuthenticationEnabled
                              "
                            />
                          </b-input-group>
                          <b-form-invalid-feedback
                            :force-show="
                              getValidationState($v.form.serverUri) === false
                            "
                            role="alert"
                            data-test-id="ldap-text-serverUriInvalid"
                          >
                            {{ $t('global.form.fieldRequired') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </div>

                      <div class="col-md-6 col-xl-4 mb-2">
                        <b-form-group
                          label-for="bind-dn"
                          class="mb-2"
                          data-test-id="ldap-group-bindDn"
                          :state="getValidationState($v.form.bindDn)"
                        >
                          <template #label>
                            <span
                              class="d-flex align-items-center label-c small"
                              data-test-id="ldap-label-bindDn"
                            >
                              {{ $t('pageLdap.form.bindDn') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                data-test-id="ldap-icon-bindDnHelp"
                                :title="$t('pageLdap.bindDnTooltip')"
                                class="ml-1"
                              />
                            </span>
                          </template>
                          <b-form-input
                            id="bind-dn"
                            v-model="form.bindDn"
                            data-test-id="ldap-input-bindDn"
                            :state="getValidationState($v.form.bindDn)"
                            :disabled="
                              loading ||
                              isExternalUser ||
                              !form.ldapAuthenticationEnabled
                            "
                          />
                          <b-form-invalid-feedback
                            role="alert"
                            data-test-id="ldap-text-bindDnInvalid"
                          >
                            {{ $t('global.form.fieldRequired') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </div>
                      <div class="col-md-6 col-xl-4 mb-3">
                        <b-form-group
                          label-for="bind-password"
                          data-test-id="ldap-group-bindPassword"
                          :state="getValidationState($v.form.bindPassword)"
                        >
                          <template #label>
                            <span
                              class="d-flex align-items-center label-c"
                              data-test-id="ldap-label-bindPassword"
                            >
                              {{ $t('pageLdap.form.bindPassword') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                data-test-id="ldap-icon-bindPasswordHelp"
                                :title="$t('pageLdap.bindPasswordTooltip')"
                                class="ml-1"
                              />
                            </span>
                          </template>
                          <input-password-toggle
                            data-test-id="ldap-container-bindPasswordToggle"
                          >
                            <b-form-input
                              id="bind-password"
                              v-model="form.bindPassword"
                              type="password"
                              data-test-id="ldap-input-togglePassword"
                              :state="getValidationState($v.form.bindPassword)"
                              autocomplete="new-password"
                              :disabled="
                                loading ||
                                isExternalUser ||
                                !form.ldapAuthenticationEnabled
                              "
                            />
                          </input-password-toggle>
                          <b-form-invalid-feedback
                            :force-show="
                              getValidationState($v.form.bindPassword) === false
                            "
                            role="alert"
                            data-test-id="ldap-text-bindPasswordInvalid"
                          >
                            {{ $t('global.form.fieldRequired') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </div>
                      <div class="col-md-6 col-xl-4 mb-3">
                        <b-form-group
                          label-for="base-dn"
                          data-test-id="ldap-group-baseDn"
                          :state="getValidationState($v.form.baseDn)"
                        >
                          <template #label>
                            <span
                              class="d-flex align-items-center label-c"
                              data-test-id="ldap-label-baseDn"
                            >
                              {{ $t('pageLdap.form.baseDn') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                data-test-id="ldap-icon-baseDnHelp"
                                :title="$t('pageLdap.baseDnTooltip')"
                                class="ml-1"
                              />
                            </span>
                          </template>
                          <b-form-input
                            id="base-dn"
                            v-model="form.baseDn"
                            data-test-id="ldap-input-baseDn"
                            :state="getValidationState($v.form.baseDn)"
                            :disabled="
                              loading ||
                              isExternalUser ||
                              !form.ldapAuthenticationEnabled
                            "
                          />
                          <b-form-invalid-feedback
                            role="alert"
                            data-test-id="ldap-text-baseDnInvalid"
                          >
                            {{ $t('global.form.fieldRequired') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </div>
                      <div class="col-md-6 col-xl-4 mb-3">
                        <b-form-group
                          label-for="user-id-attribute"
                          data-test-id="ldap-group-userIdAttribute"
                        >
                          <template #label>
                            <span
                              class="d-flex align-items-center label-c"
                              data-test-id="ldap-label-userIdAttribute"
                            >
                              {{ $t('pageLdap.form.userIdAttribute') }}
                              {{ $t('global.form.optional') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                data-test-id="ldap-icon-userIdAttributeHelp"
                                :title="$t('pageLdap.userIdAttributeTooltip')"
                                class="ml-1"
                              />
                            </span>
                          </template>
                          <b-form-input
                            id="user-id-attribute"
                            v-model="form.userIdAttribute"
                            data-test-id="ldap-input-userIdAttribute"
                            :disabled="
                              loading ||
                              isExternalUser ||
                              !form.ldapAuthenticationEnabled
                            "
                          />
                        </b-form-group>
                      </div>
                      <div class="col-md-6 col-xl-4 mb-3">
                        <b-form-group
                          label-for="group-id-attribute"
                          data-test-id="ldap-group-groupIdAttribute"
                        >
                          <template #label>
                            <span
                              class="d-flex align-items-center label-c"
                              data-test-id="ldap-label-groupIdAttribute"
                            >
                              {{ $t('pageLdap.form.groupIdAttribute') }}
                              {{ $t('global.form.optional') }}
                              <b-icon-question-circle
                                v-if="showHelp"
                                v-b-tooltip.hover
                                data-test-id="ldap-icon-groupIdAttributeHelp"
                                :title="$t('pageLdap.groupIdAttributeTooltip')"
                                class="ml-1"
                              />
                            </span>
                          </template>
                          <b-form-input
                            id="group-id-attribute"
                            v-model="form.groupIdAttribute"
                            data-test-id="ldap-input-groupIdAttribute"
                            :disabled="
                              loading ||
                              isExternalUser ||
                              !form.ldapAuthenticationEnabled
                            "
                          />
                        </b-form-group>
                      </div>
                    </div>
                  </div>
                  <div class="d-flex justify-content-end">
                    <b-button
                      variant="primary"
                      data-test-id="ldap-button-saveSettings"
                      :disabled="loading || isExternalUser || isButtonDisable"
                      @click="handleSubmit"
                    >
                      <icon-save class="me-1" />
                      <span>{{ $t('global.action.save') }}</span>
                    </b-button>
                  </div>
                </div>
              </div>
            </div>

            <!-- SSL/TLS Security Card - 4 columns -->
            <div class="col-lg-4">
              <div
                class="ldap-modal-card mb-4"
                data-test-id="ldap-card-sslTlsSecurity"
              >
                <div
                  class="ldap-modal-header d-flex align-items-center justify-content-between"
                  data-test-id="ldap-header-sslTlsSecurity"
                >
                  <div
                    class="ldap-modal-title d-flex align-items-center mb-2"
                    data-test-id="ldap-title-sslTlsSecurity"
                  >
                    <icon-security-services class="mr-2" />
                    {{ $t('pageLdap.sslTlsSecurity') }}
                  </div>
                  <div class="d-flex align-items-center">
                    <b-form-checkbox
                      id="enable-secure-ldap"
                      v-model="form.secureLdapEnabled"
                      switch
                      data-test-id="ldap-checkbox-secureLdapEnabled"
                      :disabled="
                        !caCertificateExpiration ||
                        !ldapCertificateExpiration ||
                        isExternalUser
                      "
                    >
                      <span
                        class="d-flex align-items-center"
                        data-test-id="ldap-label-secureLdapEnabled"
                      >
                        {{ $t('global.action.enable') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          data-test-id="ldap-icon-secureLdapEnableHelp"
                          :title="$t('pageLdap.secureLdapEnableTooltip')"
                          class="ml-1"
                        />
                      </span>
                    </b-form-checkbox>
                  </div>
                </div>
                <div class="ldap-modal-body">
                  <b-form-group data-test-id="ldap-group-secureLdapUsingSsl">
                    <template #label>
                      <span
                        class="d-flex align-items-center label-c"
                        data-test-id="ldap-label-secureLdapUsingSsl"
                      >
                        {{ $t('pageLdap.form.secureLdapUsingSsl') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          data-test-id="ldap-icon-secureLdapHelp"
                          :title="$t('pageLdap.form.secureLdapHelper')"
                          class="ml-1"
                        />
                      </span>
                    </template>
                    <div class="row mt-3">
                      <div class="col-12 mb-3">
                        <div
                          class="ssl-cert-card card p-2"
                          data-test-id="ldap-card-caCertificate"
                        >
                          <div
                            class="ssl-cert-title mb-1 label-c small"
                            data-test-id="ldap-label-caCertificateValidUntil"
                          >
                            {{ $t('pageLdap.form.caCertificateValidUntil') }}
                            <b-icon-question-circle
                              v-if="showHelp"
                              v-b-tooltip.hover
                              data-test-id="ldap-icon-caCertificateValidUntilHelp"
                              :title="
                                $t('pageLdap.caCertificateValidUntilTooltip')
                              "
                              class="ml-1"
                            />
                          </div>
                          <div
                            class="ssl-cert-status small"
                            :class="{ invalid: !caCertificateExpiration }"
                            data-test-id="ldap-value-caCertificateValidUntil"
                          >
                            <span v-if="caCertificateExpiration"
                              >{{ caCertificateExpiration || formatDate }}
                            </span>
                            <span v-else>{{
                              $t('pageLdap.notConfigured')
                            }}</span>
                          </div>
                        </div>
                      </div>
                      <div class="col-12">
                        <div
                          class="ssl-cert-card card p-2"
                          data-test-id="ldap-card-ldapCertificate"
                        >
                          <div
                            class="ssl-cert-title mb-1 label-c small"
                            data-test-id="ldap-label-ldapCertificateValidUntil"
                          >
                            {{ $t('pageLdap.form.ldapCertificateValidUntil') }}
                            <b-icon-question-circle
                              v-if="showHelp"
                              v-b-tooltip.hover
                              data-test-id="ldap-icon-ldapCertificateValidUntilHelp"
                              :title="
                                $t('pageLdap.LDAPCertificatevaliduntilTooltip')
                              "
                              class="ml-1"
                            />
                          </div>
                          <div
                            class="ssl-cert-status small"
                            :class="{ invalid: !ldapCertificateExpiration }"
                            data-test-id="ldap-value-ldapCertificateValidUntil"
                          >
                            <span v-if="ldapCertificateExpiration"
                              >{{ ldapCertificateExpiration || formatDate }}
                            </span>
                            <span v-else>{{
                              $t('pageLdap.notConfigured')
                            }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <b-link
                      class="d-inline-block mt-2"
                      to="/security-and-access/certificates"
                      data-test-id="ldap-link-manageSslCertificates"
                    >
                      {{ $t('pageLdap.form.manageSslCertificates') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        data-test-id="ldap-icon-manageSslCertificatesHelp"
                        :title="$t('pageLdap.manageSslCertificatesTooltip')"
                        class="ml-1"
                      />
                    </b-link>
                  </b-form-group>
                </div>
              </div>
            </div>
          </div>

          <!-- Role Groups Card -->
          <div class="row g-3">
            <div class="col-12">
              <div
                class="ldap-modal-card mb-4"
                data-test-id="ldap-card-roleGroups"
              >
                <div
                  class="ldap-modal-header d-flex align-items-center justify-content-between"
                  data-test-id="ldap-header-roleGroups"
                >
                  <div
                    class="ldap-modal-title"
                    data-test-id="ldap-title-roleGroups"
                  >
                    <icon-role-group class="mr-2" />
                    {{ $t('pageLdap.roleGroups') }}
                  </div>
                  <b-button
                    data-test-id="ldap-button-initRoleGroupModal"
                    variant="primary"
                    :disabled="
                      !isServiceEnabled || isExternalUser || isButtonDisable
                    "
                    @click="
                      $refs.roleGroupsTable &&
                        $refs.roleGroupsTable.initRoleGroupModal(null)
                    "
                  >
                    <icon-add class="me-1" />
                    <span>{{ $t('pageLdap.addRoleGroup') }}</span>
                  </b-button>
                </div>
                <div class="ldap-modal-body">
                  <table-role-groups ref="roleGroupsTable" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Radius Configuration Tab -->
        <div
          v-show="activeMainTab === 'radius'"
          class="tab-content"
          data-test-id="ldap-tab-radius"
        >
          <radius />
        </div>
      </b-card>
    </div>
  </b-container>
</template>

<script>
import { mapGetters } from 'vuex';
import { find } from 'lodash';
import { requiredIf } from 'vuelidate/lib/validators';
import { privilegesId } from '@/store/modules/GlobalStore';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';

// Import components that were in LdapSettings
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import TableRoleGroups from './TableRoleGroups';

// Import components for tabs
import Radius from '../Radius/Radius.vue';

// Import icons
import IconLdap from '@carbon/icons-vue/es/user--avatar/20';
import IconRadius from '@carbon/icons-vue/es/radio-button/20';
import IconRoleGroup from '@carbon/icons-vue/es/user--multiple/20';
import IconSecurityServices from '@carbon/icons-vue/es/security/20';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconAdd from '@carbon/icons-vue/es/add/20';

export default {
  name: 'AuthenticationServices',
  components: {
    InputPasswordToggle,
    TableRoleGroups,
    Radius,
    IconLdap,
    IconRadius,
    IconRoleGroup,
    IconSecurityServices,
    IconSave,
    IconAdd,
  },
  mixins: [BVToastMixin, VuelidateMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      showHelp: false,
      activeMainTab: 'ldap', // Default to LDAP tab
      loading,
      // Form data from LdapSettings
      form: {
        ldapAuthenticationEnabled: this.$store.getters['ldap/isServiceEnabled'],
        secureLdapEnabled: false,
        activeDirectoryEnabled:
          this.$store.getters['ldap/isActiveDirectoryEnabled'],
        serverUri: '',
        bindDn: '',
        bindPassword: '',
        baseDn: '',
        userIdAttribute: '',
        groupIdAttribute: '',
      },
    };
  },
  computed: {
    ...mapGetters('authentication', ['isExternalUser']),
    ...mapGetters('global', ['userPrivilege']),
    ...mapGetters('ldap', [
      'isActiveDirectoryEnabled',
      'ldap',
      'activeDirectory',
    ]),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    sslCertificates() {
      return this.$store.getters['certificates/allCertificates'];
    },
    caCertificateExpiration() {
      const caCertificate = find(this.sslCertificates, {
        type: 'TrustStore Certificate',
      });
      if (caCertificate === undefined) return null;
      return caCertificate.validUntil;
    },
    ldapCertificateExpiration() {
      const ldapCertificate = find(this.sslCertificates, {
        type: 'LDAP Certificate',
      });
      if (ldapCertificate === undefined) return null;
      return ldapCertificate.validUntil;
    },
    ldapProtocol() {
      return this.form.secureLdapEnabled ? 'ldaps://' : 'ldap://';
    },
    stateCards() {
      return [
        {
          key: 'enabled',
          value: this.isServiceEnabled ? 1 : 0,
          label: this.$t('pageLdap.diskCacheCapacityOptions.enable'),
          helpKey: 'pageLdap.statusCard.enabledHelp',
        },
        {
          key: 'unsecured',
          value: this.ldap?.unsecuredCount ? 0 : 1,
          label: this.$t('pageLdap.diskCacheCapacityOptions.unsecured'),
          helpKey: 'pageLdap.statusCard.unsecuredHelp',
        },
        {
          key: 'openldap',
          value: this.isActiveDirectoryEnabled ? 0 : 1,
          label: this.$t('pageLdap.form.openLDAP'),
          helpKey: 'pageLdap.statusCard.openldapHelp',
        },
        // {
        //   key: 'missing',
        //   value: !this.isServiceEnabled ? 1 : 0,
        //   label: this.$t('pageLdap.diskCacheCapacityOptions.missing'),
        //   helpKey: 'pageLdap.statusCard.missingHelp',
        // },
      ];
    },
    isServiceEnabled() {
      return this.$store.getters['ldap/isServiceEnabled'] || false;
    },
    roleGroups() {
      return this.$store.getters['ldap/roleGroups'] || 0;
    },
    mainTabs() {
      return [
        {
          id: 'ldap',
          label: this.$t('appPageTitle.ldap') || 'LDAP',
          icon: 'IconLdap',
        },
        {
          id: 'radius',
          label: this.$t('appPageTitle.radius') || 'Radius',
          icon: 'IconRadius',
        },
      ];
    },
  },
  validations: {
    form: {
      ldapAuthenticationEnabled: {},
      secureLdapEnabled: {},
      activeDirectoryEnabled: {
        required: requiredIf(function () {
          return this.form.ldapAuthenticationEnabled;
        }),
      },
      serverUri: {
        required: requiredIf(function () {
          return this.form.ldapAuthenticationEnabled;
        }),
      },
      bindDn: {
        required: requiredIf(function () {
          return this.form.ldapAuthenticationEnabled;
        }),
      },
      bindPassword: {
        required: requiredIf(function () {
          return this.form.ldapAuthenticationEnabled;
        }),
      },
      baseDn: {
        required: requiredIf(function () {
          return this.form.ldapAuthenticationEnabled;
        }),
      },
      userIdAttribute: {},
      groupIdAttribute: {},
    },
  },
  created() {
    this.startLoader();
    // Initialize both services
    this.$store
      .dispatch('ldap/getAccountSettings')
      .then(() => {
        this.form.activeDirectoryEnabled = !!this.isActiveDirectoryEnabled;
        this.onChangeServiceType(this.form.activeDirectoryEnabled);
        this.$v.form.$reset();
      })
      .finally(() => this.endLoader());
    this.$store
      .dispatch('certificates/getCertificates')
      .finally(() => this.endLoader());
  },
  methods: {
    setActiveMainTab(tabId) {
      this.activeMainTab = tabId;
    },
    // Methods from LdapSettings
    setFormValues(serviceType) {
      if (!serviceType) {
        serviceType = this.form.activeDirectoryEnabled
          ? this.activeDirectory
          : this.ldap;
      }
      const {
        serviceAddress = '',
        bindDn = '',
        baseDn = '',
        userAttribute = '',
        groupsAttribute = '',
      } = serviceType;
      const secureLdap =
        serviceAddress && serviceAddress.includes('ldaps://') ? true : false;
      const serverUri = serviceAddress
        ? serviceAddress.replace(/ldaps?:\/\//, '')
        : '';
      this.form.secureLdapEnabled = secureLdap;
      this.form.serverUri = serverUri;
      this.form.bindDn = bindDn;
      this.form.bindPassword = '';
      this.form.baseDn = baseDn;
      this.form.userIdAttribute = userAttribute;
      this.form.groupIdAttribute = groupsAttribute;
    },
    async handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      const otherService = this.form.activeDirectoryEnabled
        ? this.ldap
        : this.activeDirectory;
      if (otherService.serviceEnabled) {
        const otherServiceName = this.$t(
          this.form.activeDirectoryEnabled
            ? 'pageLdap.form.openLDAP'
            : 'pageLdap.form.activeDirectory',
        );
        const confirmed = await this.$bvModal.msgBoxConfirm(
          this.$t('pageLdap.modal.changeServiceTypeMessage', {
            otherService: otherServiceName,
          }),
          {
            title: this.$t('pageLdap.form.serviceType'),
            okTitle: this.$t('global.action.confirm'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'cancel',
          },
        );
        if (!confirmed) return;
      }
      const data = {
        serviceEnabled: this.form.ldapAuthenticationEnabled,
        activeDirectoryEnabled: this.form.activeDirectoryEnabled,
        serviceAddress: `${this.ldapProtocol}${this.form.serverUri}`,
        bindDn: this.form.bindDn,
        bindPassword: this.form.bindPassword,
        baseDn: this.form.baseDn,
        userIdAttribute: this.form.userIdAttribute,
        groupIdAttribute: this.form.groupIdAttribute,
      };
      this.startLoader();
      return this.$store
        .dispatch('ldap/saveAccountSettings', data)
        .then((success) => {
          this.successToast(success);
          this.onChangeServiceType(this.form.activeDirectoryEnabled);
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.form.bindPassword = '';
          this.$v.form.$reset();
          this.endLoader();
        });
    },
    onChangeServiceType(isActiveDirectoryEnabled) {
      this.$v.form.activeDirectoryEnabled.$touch();
      const serviceType = isActiveDirectoryEnabled
        ? this.activeDirectory
        : this.ldap;
      this.setFormValues(serviceType);
      this.form.ldapAuthenticationEnabled = serviceType.serviceEnabled;
    },
    onChangeldapAuthenticationEnabled(isServiceEnabled) {
      this.$v.form.ldapAuthenticationEnabled.$touch();
      if (!isServiceEnabled) {
        this.setFormValues(
          this.form.activeDirectoryEnabled ? this.activeDirectory : this.ldap,
        );
      }
      this.$v.form.$reset();
    },
  },
};
</script>

<style lang="scss" src="./Ldap.scss"></style>
