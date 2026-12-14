<template>
  <div>
    <div
      class="ChangePassword-root"
      data-test-id="changePassword-container-page"
    >
      <div
        class="ChangePassword-main-card"
        data-test-id="changePassword-card-main"
      >
        <div class="ChangePassword-illustration">
          <div class="logo-stack">
            <img
              class="logo-illusion company"
              src="../../assets/images/login_form_company_logo.svg"
              :alt="altLogo"
              data-test-id="changePassword-icon-companyLogo"
            />
            <img
              class="logo-illusion product xlarge"
              src="../../assets/images/login_form_product_logo.svg"
              alt="MegaRAC OneTree"
              data-test-id="changePassword-icon-productLogo"
            />
            <div class="product-description-container">
              <span
                class="product-description subtitle"
                data-test-id="changePassword-text-productDescription"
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
        <div class="ChangePassword-card-wrap">
          <b-form
            class="form"
            novalidate
            data-test-id="changePassword-form-changePassword"
            @submit.prevent="changePassword"
          >
            <input-password-toggle
              data-test-id="changePassword-container-passwordToggle"
            >
              <b-form-input
                id="password"
                v-model="form.password"
                class="form-control-with-button input"
                placeholder="New Password"
                aria-describedby="newpassword-required"
                data-test-id="login-input-newpassword"
                autofocus="autofocus"
                type="password"
                :state="getValidationState($v.form.password)"
                autocomplete="new-password"
                @input="$v.form.password.$touch()"
              >
              </b-form-input>
              <b-form-invalid-feedback
                id="newpassword-required"
                role="alert"
                data-test-id="changePassword-text-passwordError"
              >
                <template v-if="!$v.form.password.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
            <div class="mb-4"></div>
            <input-password-toggle
              data-test-id="changePassword-container-passwordConfirmToggle"
            >
              <b-form-input
                id="password-confirm"
                v-model="form.passwordConfirm"
                class="form-control-with-button input"
                placeholder="Confirm Password"
                aria-describedby="confirmpassword-required"
                data-test-id="changePassword-input-passwordConfirm"
                type="password"
                :state="getValidationState($v.form.passwordConfirm)"
                autocomplete="new-password"
                @input="$v.form.passwordConfirm.$touch()"
              >
              </b-form-input>
              <b-form-invalid-feedback
                id="confirmpassword-required"
                role="alert"
                data-test-id="changePassword-text-passwordConfirmError"
              >
                <template v-if="!$v.form.passwordConfirm.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="!$v.form.passwordConfirm.sameAsPassword">
                  {{ $t('global.form.passwordsDoNotMatch') }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
            <b-button
              class="btns"
              type="submit"
              variant="primary"
              data-test-id="login-button-submit"
              :disabled="disableSubmitButton"
            >
              {{ $t('pageChangePassword.submit') }}
            </b-button>
          </b-form>
        </div>
      </div>
      <div class="copyright-text" data-test-id="changePassword-text-copyright">
        <!-- <img
          class="copyright-text-logo"
          src="../../assets/images/open_bmc_logo.png"
          alt="Company Logo"
        /> -->
        Copyright © {{ new Date().getFullYear() }} AMI
      </div>
    </div>
  </div>
</template>

<script>
import { required, sameAs } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

export default {
  name: 'ChangePassword',
  components: { InputPasswordToggle },
  mixins: [VuelidateMixin, BVToastMixin, LoadingBarMixin, FeatureMixin],
  data() {
    return {
      form: {
        password: '',
        passwordConfirm: '',
      },
      altLogo: process.env.VUE_APP_COMPANY_NAME || 'AMI',
      customizableGuiName: process.env.VUE_APP_GUI_NAME || '',
      username: this.$store.getters['global/username'],
      disableSubmitButton: false,
      changePasswordError: false,
    };
  },
  computed: {
    isRackManager() {
      return isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED');
    },
  },
  mounted() {
    window.onpopstate = () => {
      //click browser back button
      this.$store.commit('authentication/logout');
    };
  },
  validations() {
    return {
      form: {
        password: {
          required,
        },
        passwordConfirm: {
          required,
          sameAsPassword: sameAs('password'),
        },
      },
    };
  },
  methods: {
    changePassword() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.disableSubmitButton = true;
      let routerPath = this.$router.history.current.path;
      let data = {
        originalUsername: this.username,
        password: this.form.password,
        routerPath: routerPath,
      };

      this.$store
        .dispatch('userManagement/updateUser', data)
        .then((success) => {
          this.successToast(success);
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.disableSubmitButton = false;
          setTimeout(() => {
            this.$store.dispatch('authentication/logout').finally(() => {
              this.$router.push('/login');
            });
          }, 2000);
        });
    },
  },
};
</script>

<style lang="scss" scoped>
@import './ChangePassword.scss';
</style>
