<template>
  <div>
    <div class="login-root" data-test-id="login-container-page">
      <div class="login-main-card" data-test-id="login-card-main">
        <div class="login-illustration">
          <div class="logo-stack">
            <img
              class="logo-illusion company"
              src="../../assets/images/login_form_company_logo.svg"
              alt="Company Logo"
              data-test-id="login-icon-companyLogo"
            />
            <img
              class="logo-illusion product xlarge"
              src="../../assets/images/login_form_product_logo.svg"
              alt="Product Logo"
              data-test-id="login-icon-productLogo"
            />
            <div class="product-description-container">
              <span
                class="product-description subtitle"
                data-test-id="login-text-productDescription"
              >
                {{
                  isRackManager
                    ? 'Next-Generation Rack Solution'
                    : 'Next-Generation ' + deviceName + ' Solution'
                }}
              </span>
            </div>
          </div>
        </div>
        <div class="login-card-wrap">
          <b-form
            class="form"
            novalidate
            data-test-id="login-form-login"
            @submit.prevent="login"
          >
            <alert
              class="login-error mb-4"
              :show="authError"
              variant="danger"
              :dismissible="true"
              data-test-id="login-alert-authError"
            >
              <p
                v-if="authLocked"
                id="login-error-alert"
                data-test-id="login-text-authLockMessage"
              >
                {{ $t('pageLogin.alert.authLockmessage') }}
              </p>
              <p
                v-else
                id="login-error-alert"
                data-test-id="login-text-authErrorMessage"
              >
                {{ $t('pageLogin.alert.message') }}
              </p>
            </alert>
            <b-form-input
              id="username"
              v-model="userInfo.username"
              type="text"
              class="input"
              :placeholder="$t('pageLogin.username')"
              aria-describedby="login-error-alert username-required"
              :state="getValidationState($v.userInfo.username)"
              data-test-id="login-input-username"
              autofocus="autofocus"
              @input="$v.userInfo.username.$touch()"
            >
            </b-form-input>
            <b-form-invalid-feedback
              id="username-required"
              class="valid"
              role="alert"
              data-test-id="login-text-usernameRequired"
            >
              <template v-if="!$v.userInfo.username.required">
                {{ $t('global.form.usernameRequired') }}
              </template>
            </b-form-invalid-feedback>
            <div class="mb-4"></div>
            <input-password-toggle
              :isloginpage="true"
              data-test-id="login-container-passwordToggle"
            >
              <b-form-input
                id="password"
                v-model="userInfo.password"
                :placeholder="$t('pageLogin.password')"
                aria-describedby="login-error-alert password-required"
                :state="getValidationState($v.userInfo.password)"
                type="password"
                class="form-control-with-button input"
                data-test-id="login-input-password"
                autocomplete="new-password"
                @input="$v.userInfo.password.$touch()"
              >
              </b-form-input>
              <b-form-invalid-feedback
                id="password-required"
                class="valid"
                role="alert"
                data-test-id="login-text-passwordRequired"
              >
                <template v-if="!$v.userInfo.password.required">
                  {{ $t('global.form.passwordRequired') }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
            <b-form-select
              id="language"
              v-model="$i18n.locale"
              class="input"
              :options="languages"
              data-test-id="login-select-language"
            ></b-form-select>
            <b-row class="align-items-center">
              <b-col cols="7"></b-col>
              <b-col cols="5" class="d-flex justify-content-end">
                <b-link
                  href="#"
                  data-test-id="login-link-forgot-password"
                  class="forgot-password-link"
                  @click.prevent="handleForgotPassword"
                >
                  {{ $t('pageLogin.forgotPassword.forgotPassword') }}
                </b-link>
              </b-col>
              <b-col cols="12">
                <b-button
                  class="btns"
                  type="submit"
                  variant="primary"
                  data-test-id="login-button-submit"
                  :disabled="disableSubmitButton"
                >
                  {{ $t('pageLogin.logIn') }}
                </b-button>
              </b-col>
            </b-row>
          </b-form>

          <forgot-password-modal
            ref="forgotPasswordModal"
            :username="userInfo.username"
          />
        </div>
      </div>
      <!-- <div class="copyright-text">
        <img
          class="copyright-text-logo"
          src="../../assets/images/open_bmc_logo.png"
          alt="Company Logo"
        />
        Copyright © {{ new Date().getFullYear() }} AMI
      </div> -->
    </div>
  </div>
</template>

<script>
import { required } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import i18n from '@/i18n';
import Alert from '@/components/Global/Alert';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import Cookies from 'js-cookie';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
import { getDefaultLandingRoute } from '@/utilities/DefaultRoute';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

export default {
  name: 'Login',
  components: {
    Alert,
    InputPasswordToggle,
    ForgotPasswordModal: () => import('./ForgotPasswordModal'),
  },
  mixins: [VuelidateMixin, BVToastMixin, FeatureMixin],
  data() {
    return {
      userInfo: {
        username: null,
        password: null,
      },
      altLogo: process.env.VUE_APP_COMPANY_NAME || 'AMI',
      customizableGuiName: process.env.VUE_APP_GUI_NAME || '',
      disableSubmitButton: false,
      languages: [
        {
          value: 'en-US',
          text: 'US - English',
        },
        {
          value: 'ru',
          text: 'Russian - Русский',
        },
      ],
    };
  },
  computed: {
    isRackManager() {
      return isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED');
    },
    authError() {
      return this.$store.getters['authentication/authError'];
    },
    authLocked() {
      return this.$store.getters['authentication/authLocked'];
    },
  },
  created() {
    localStorage.setItem('pollingEnabled', 'false');
    if (process.env.VUE_APP_CHINESE_ZH_CN_LANGUAGE_SUPPORT == 'true')
      this.languages.push({
        value: 'zh-CN',
        text: 'China - 中文 (简体)',
      });
    if (process.env.VUE_APP_TAIWAN_ZH_TW_LANGUAGE_SUPPORT == 'true')
      this.languages.push({
        value: 'zh-TW',
        text: 'Taiwan - 中文 (正體)',
      });
    if (process.env.VUE_APP_GERMAN_DE_LANGUAGE_SUPPORT == 'true')
      this.languages.push({
        value: 'de-DE',
        text: 'Germany - Deutsch',
      });
  },
  validations: {
    userInfo: {
      username: {
        required,
      },
      password: {
        required,
      },
    },
  },
  methods: {
    async handleForgotPassword() {
      if (!this.userInfo.username) {
        this.errorToast(this.$t('pageLogin.forgotPassword.enterUsername'));
        return;
      }

      const confirmed = await this.$bvModal.msgBoxConfirm(
        this.$t('pageLogin.forgotPassword.confirmReset'),
        {
          title: this.$t('pageLogin.forgotPassword.title'),
          okVariant: 'primary',
          okTitle: this.$t('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          hideHeaderClose: false,
        },
      );

      if (confirmed) {
        try {
          await this.$store.dispatch('authentication/generateOtp', {
            username: this.userInfo.username,
          });
          this.$refs.forgotPasswordModal.$refs.modal.show();
        } catch (error) {
          let errorMessage = error.message;

          // Check for specific SMTP mail ID error
          if (
            error.response &&
            error.response.data &&
            error.response.data.error &&
            error.response.data.error ===
              'SMTP Mail ID is not configured for user'
          ) {
            errorMessage = this.$t(
              'pageLogin.forgotPassword.smtpMailIdNotConfigured',
            );
          }
          // Check for specific SMTP server error
          else if (
            error.response &&
            error.response.data &&
            error.response.data.error &&
            error.response.data.error === 'SMTP Server is not configured'
          ) {
            errorMessage = this.$t(
              'pageLogin.forgotPassword.smtpServerNotConfigured',
            );
          }
          // Check for SMTP email account or server not configured
          else if (
            error.response &&
            error.response.data &&
            error.response.data.error &&
            error.response.data.error ===
              'The user does not have an SMTP mail ID and SMTP server configured'
          ) {
            errorMessage = this.$t(
              'pageLogin.forgotPassword.smtpEmailAccountOrServerNotConfigured',
            );
          }
          // Check for failed to generate OTP code
          else if (
            error.response &&
            error.response.data &&
            error.response.data.error &&
            error.response.data.error === 'Failed to generate OTP code'
          ) {
            errorMessage = this.$t(
              'pageLogin.forgotPassword.failedToGenerateOtp',
            );
          }

          this.errorToast(errorMessage);
        }
      }
    },
    login: function () {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      if (!Cookies.get('XSRF-TOKEN')) {
        this.disableSubmitButton = true;
        const username = this.userInfo.username;
        const password = this.userInfo.password;
        this.$store
          .dispatch('authentication/login', { username, password })
          .then(() => {
            localStorage.setItem('storedLanguage', i18n.locale);
            localStorage.setItem('storedUsername', username);
            this.$store.commit('global/setUsername', username);
            this.$store.commit('global/setLanguagePreference', i18n.locale);
            this.$store.dispatch('global/getManagerinstance');
            return this.$store.dispatch('authentication/getUserInfo', username);
          })
          .then(async ({ PasswordChangeRequired, Oem, isRemoteAccount }) => {
            const tfaStatus = Oem?.Ami?.TwoFacEnableStatus;
            const accountTfaEnabled =
              tfaStatus === true || String(tfaStatus).toLowerCase() === 'true';
            // /login may omit TwoFacEnableStatus, so the account status also forces OTP
            const tfaEnabled =
              !!this.$store.getters['authentication/tfaEnabled'] ||
              accountTfaEnabled;
            if (tfaStatus !== undefined && tfaStatus !== 'N/A') {
              this.$store.commit('authentication/setTfaFeatureEnabled', true);
              this.$store.commit('authentication/setTfaEnabled', tfaEnabled);
            }
            if (tfaEnabled) {
              this.$store.commit('authentication/setTfaPending', true);
            }
            const isExternalUser =
              this.$store.getters['authentication/isExternalUser'] ||
              isRemoteAccount;
            if (!isExternalUser && Oem?.Ami?.WebRoleId) {
              this.$store.commit('global/setPrivilege', Oem.Ami.WebRoleId);
            } else if (isExternalUser) {
              const roleId = await this.$store.dispatch(
                'authentication/getRemoteUserRole',
              );
              if (roleId) {
                localStorage.setItem('loginRoleId', roleId);
                this.$store.commit('global/setPrivilege', roleId);
              }
            }
            if (PasswordChangeRequired) {
              this.$router.push('/change-password');
            } else {
              if (tfaEnabled) {
                this.$router.push('/two-factor-authentication');
              } else {
                const url = new URL(window.location.href);
                const nextPath = url.searchParams.get('next');
                if (nextPath && nextPath.startsWith('/redfish/v1')) {
                  const match = nextPath.match(/^\/redfish\/v1\/[^/]+/);
                  if (match) {
                    window.location.href = window.location.origin + match[0];
                  }
                } else {
                  this.$router.push(getDefaultLandingRoute());
                }
                this.$store.dispatch('license/getUserAlertCount');
                this.$store.commit('license/setisLicense', false);
              }
            }
          })
          .catch(({ message }) => {
            if (
              message.includes(
                i18n.t('pagePolicies.toast.errorMaxSessionLogin'),
              ) ||
              message.includes(i18n.t('pagePolicies.toast.noPrivilegeUser'))
            ) {
              this.errorToast(message);
            }
          })
          .finally(() => (this.disableSubmitButton = false));
      } else {
        const url = new URL(window.location.href);
        const nextPath = url.searchParams.get('next');
        if (nextPath && nextPath.startsWith('/redfish/v1')) {
          const match = nextPath.match(/^\/redfish\/v1\/[^/]+/);
          if (match) {
            window.location.href = window.location.origin + match[0];
          }
        } else {
          window.location.href = '/';
        }
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import './Login.scss';
</style>
