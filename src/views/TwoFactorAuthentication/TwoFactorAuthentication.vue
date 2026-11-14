<template>
  <div>
    <div
      class="ChangePassword-root"
      data-test-id="twoFactorAuthentication-container-page"
    >
      <div
        class="ChangePassword-main-card"
        data-test-id="twoFactorAuthentication-card-main"
      >
        <div class="ChangePassword-illustration">
          <div class="logo-stack">
            <img
              class="logo-illusion company"
              src="@/assets/images/login_form_company_logo.svg"
              :alt="altLogo"
              data-test-id="twoFactorAuthentication-icon-companyLogo"
            />
            <img
              class="logo-illusion product xlarge"
              src="@/assets/images/login_form_product_logo.svg"
              alt="MegaRAC OneTree"
              data-test-id="twoFactorAuthentication-icon-productLogo"
            />
            <div class="product-description-container">
              <span
                class="product-description subtitle"
                data-test-id="twoFactorAuthentication-text-productDescription"
              >
                Next-Generation BMC Solution
              </span>
            </div>
          </div>
        </div>
        <div class="ChangePassword-card-wrap">
          <b-form
            class="form"
            novalidate
            data-test-id="twoFactorAuthentication-form-tfa"
            @submit.prevent="changeTfa"
          >
            <p
              class="tfa-message"
              data-test-id="twoFactorAuthentication-text-verificationCodeMessage"
            >
              {{ $t('pageTfa.verificationCodeMessage') }}
            </p>
            <input-password-toggle
              data-test-id="twoFactorAuthentication-container-passwordToggle"
            >
              <b-form-input
                id="tfa"
                v-model="verificationCode"
                type="password"
                minlength="6"
                maxlength="8"
                class="form-control-with-button input"
                :placeholder="$t('pageTfa.verificationCode')"
                aria-describedby="newtfa-required"
                data-test-id="login-input-newtfa"
                autofocus="autofocus"
                autocomplete="one-time-code"
                :state="getValidationState($v.verificationCode)"
                @input="$v.verificationCode.$touch()"
              >
              </b-form-input>
              <b-form-invalid-feedback
                id="newtfa-required"
                role="alert"
                data-test-id="twoFactorAuthentication-text-verificationCodeError"
              >
                <template v-if="!$v.verificationCode.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template
                  v-else-if="
                    !$v.verificationCode.maxLength ||
                    !$v.verificationCode.minLength
                  "
                >
                  {{
                    $t('global.form.lengthMustBeBetween', { min: 6, max: 8 })
                  }}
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
              {{ $t('pageTfa.submit') }}
            </b-button>
          </b-form>
        </div>
      </div>
      <div
        class="copyright-text"
        data-test-id="twoFactorAuthentication-text-copyright"
      >
        Copyright © {{ new Date().getFullYear() }} AMI
      </div>
    </div>
  </div>
</template>

<script>
import { required, maxLength, minLength } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

export default {
  name: 'ChangeTfa',
  components: { InputPasswordToggle },
  mixins: [VuelidateMixin, BVToastMixin],
  beforeRouteLeave(to, from, next) {
    // Check if user is navigating back to login page
    if (to.name === 'login' || to.path === '/login') {
      // Call logout to destroy the session
      this.$store.dispatch('authentication/logout');
    }
    next();
  },
  data() {
    return {
      verificationCode: null,
      altLogo: process.env.VUE_APP_COMPANY_NAME || 'AMI',
      customizableGuiName: process.env.VUE_APP_GUI_NAME || '',
      username: this.$store.getters['global/username'],
      disableSubmitButton: false,
      changeTfaError: false,
    };
  },
  validations() {
    return {
      verificationCode: {
        required,
        maxLength: maxLength(8),
        minLength: minLength(6),
      },
    };
  },
  methods: {
    changeTfa() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.disableSubmitButton = true;
      let data = {
        username: this.username,
        verificationcode: this.verificationCode,
      };

      this.$store
        .dispatch('authentication/verifyOtp', data)
        .then((response) => {
          if (response.Authentication == 'Success') {
            this.$router.push('/');
          }
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => (this.disableSubmitButton = false))
        .catch(() => (this.changeTfaError = true));
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../ChangePassword/ChangePassword.scss';

.tfa-message {
  color: #232b38;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1.2rem;
}
</style>
