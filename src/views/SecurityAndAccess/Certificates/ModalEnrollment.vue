<template>
  <b-modal
    id="certificate-enrollment"
    ref="modal"
    dialog-class="modal-settings"
    content-class="modal-settings-content"
    :title="$t('pageCertificates.enrollment.title')"
    :ok-title="$t('pageCertificates.enrollment.trigger')"
    :cancel-title="$t('global.action.cancel')"
    :ok-disabled="isBusy || !isLoaded || !hasEnrollmentValues"
    :cancel-disabled="isSubmitting"
    :hide-header-close="isSubmitting"
    :no-close-on-backdrop="isSubmitting"
    :no-close-on-esc="isSubmitting"
    @show="loadConfiguration"
    @hide="onHide"
    @hidden="resetForm"
    @ok="onOk"
  >
    <b-alert :show="!!loadError" variant="danger">
      {{ loadError }}
      <b-button
        variant="link"
        :disabled="isBusy"
        :aria-label="$t('pageCertificates.enrollment.retry')"
        :title="$t('pageCertificates.enrollment.retry')"
        @click="loadConfiguration"
      >
        <icon-renew />
      </b-button>
    </b-alert>
    <b-form ref="form" :aria-busy="isBusy" @submit.prevent="submit">
      <fieldset :disabled="isBusy || !isLoaded">
        <b-form-group>
          <b-form-checkbox v-model="form.Enabled" switch>
            {{ $t('pageCertificates.enrollment.enabled') }}
          </b-form-checkbox>
        </b-form-group>
        <b-form-group
          :label="$t('pageCertificates.enrollment.server')"
          label-for="enrollment-server"
        >
          <b-form-input
            id="enrollment-server"
            v-model="form.Server"
            :disabled="!form.Enabled"
            :state="showServerValidation ? isValidIPAddress(form.Server) : null"
            required
            trim
            @blur="hasTouchedServer = true"
          />
          <b-form-invalid-feedback role="alert">
            <template v-if="!form.Server">
              {{ $t('pageCertificates.enrollment.serverRequired') }}
            </template>
            <template v-else>
              {{ $t('pageCertificates.enrollment.invalidIPAddress') }}
            </template>
          </b-form-invalid-feedback>
        </b-form-group>
        <b-form-group
          :label="$t('pageCertificates.enrollment.port')"
          label-for="enrollment-port"
        >
          <b-form-input
            id="enrollment-port"
            v-model.number="form.Port"
            :disabled="!form.Enabled"
            :state="showPortValidation ? isValidPort(form.Port) : null"
            type="number"
            min="0"
            max="65535"
            step="1"
            required
          />
          <b-form-invalid-feedback role="alert">
            <template v-if="form.Port === null || form.Port === ''">
              {{ $t('pageCertificates.enrollment.portRequired') }}
            </template>
            <template v-else-if="!isValidPort(form.Port)">
              {{ $t('global.form.valueMustBeBetween', { min: 0, max: 65535 }) }}
            </template>
          </b-form-invalid-feedback>
        </b-form-group>
        <b-form-group
          :label="$t('pageCertificates.enrollment.username')"
          label-for="enrollment-username"
        >
          <b-form-input
            id="enrollment-username"
            v-model="form.Username"
            :disabled="!form.Enabled"
            :state="
              showUsernameValidation ? isValidUsername(form.Username) : null
            "
            autocomplete="off"
            pattern="\S+"
            required
            @blur="hasTouchedUsername = true"
          />
          <b-form-invalid-feedback role="alert">
            <template v-if="!form.Username">
              {{ $t('global.form.usernameRequired') }}
            </template>
            <template v-else>
              {{ $t('global.form.invalidFormat') }}
            </template>
          </b-form-invalid-feedback>
        </b-form-group>
        <b-form-group
          :label="$t('pageCertificates.enrollment.password')"
          label-for="enrollment-password"
        >
          <b-form-input
            id="enrollment-password"
            v-model="form.Password"
            :disabled="!form.Enabled"
            :state="
              showPasswordValidation ? isValidPassword(form.Password) : null
            "
            type="password"
            autocomplete="new-password"
            required
          />
          <b-form-invalid-feedback role="alert">
            {{ $t('global.form.passwordRequired') }}
          </b-form-invalid-feedback>
        </b-form-group>
      </fieldset>
    </b-form>
    <template #modal-ok>
      {{ $t('pageCertificates.enrollment.save') }}
    </template>
  </b-modal>
</template>

<script>
import IconRenew from '@carbon/icons-vue/es/renew/20';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

const emptyForm = () => ({
  Enabled: false,
  Server: '',
  Port: null,
  Username: '',
  Password: '',
});

export default {
  name: 'ModalEnrollment',
  components: { IconRenew },
  mixins: [BVToastMixin],
  data() {
    return {
      form: emptyForm(),
      isLoading: false,
      isSubmitting: false,
      isLoaded: false,
      hasAttemptedSubmit: false,
      hasTouchedServer: false,
      hasTouchedUsername: false,
      loadError: '',
      loadRequest: 0,
    };
  },
  computed: {
    isBusy() {
      return this.isLoading || this.isSubmitting;
    },
    hasEnrollmentValues() {
      return [
        this.form.Server,
        this.form.Port,
        this.form.Username,
        this.form.Password,
      ].some((value) => value != null && String(value).trim() !== '');
    },
    showPortValidation() {
      return (
        this.form.Enabled &&
        (this.hasAttemptedSubmit || this.form.Port !== null)
      );
    },
    showServerValidation() {
      return (
        this.form.Enabled &&
        (this.hasAttemptedSubmit || this.hasTouchedServer || !!this.form.Server)
      );
    },
    showUsernameValidation() {
      return (
        this.form.Enabled &&
        (this.hasAttemptedSubmit ||
          this.hasTouchedUsername ||
          !!this.form.Username)
      );
    },
    showPasswordValidation() {
      return (
        this.form.Enabled && (this.hasAttemptedSubmit || !!this.form.Password)
      );
    },
  },
  watch: {
    'form.Enabled'(enabled) {
      if (!enabled) {
        this.hasAttemptedSubmit = false;
        this.hasTouchedServer = false;
        this.hasTouchedUsername = false;
      }
    },
  },
  methods: {
    async loadConfiguration() {
      const request = ++this.loadRequest;
      this.isLoading = true;
      this.isLoaded = false;
      this.loadError = '';
      try {
        const data = await this.$store.dispatch('certificates/getEnrollment');
        if (request !== this.loadRequest) return;
        this.form = {
          Enabled: data.Enabled === true,
          Server: data.Server ?? '',
          Port:
            data.Port === '' || data.Port == null ? null : Number(data.Port),
          Username: data.Username ?? '',
          Password: '',
        };
        this.isLoaded = true;
      } catch ({ message }) {
        if (request === this.loadRequest) this.loadError = message;
      } finally {
        if (request === this.loadRequest) this.isLoading = false;
      }
    },
    onOk(event) {
      event.preventDefault();
      this.submit();
    },
    onHide(event) {
      if (this.isSubmitting) event.preventDefault();
    },
    async submit() {
      if (this.isBusy || !this.isLoaded || !this.hasEnrollmentValues) return;
      if (this.form.Enabled) {
        this.hasAttemptedSubmit = true;
        if (
          !this.$refs.form.reportValidity() ||
          !this.isValidIPAddress(this.form.Server) ||
          !this.isValidUsername(this.form.Username) ||
          !this.isValidPort(this.form.Port) ||
          !this.isValidPassword(this.form.Password)
        ) {
          return;
        }
      }
      this.isSubmitting = true;
      try {
        const message = await this.$store.dispatch(
          'certificates/saveEnrollment',
          { ...this.form },
        );
        this.successToast(message);
        this.isSubmitting = false;
        this.$refs.modal.hide();
      } catch ({ message }) {
        this.errorToast(message);
      } finally {
        this.isSubmitting = false;
      }
    },
    isValidIPAddress(value) {
      const input = value?.trim();
      if (!input) return false;

      const ipv4Regex =
        /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
      const ipv6Regex =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(([0-9a-fA-F]{1,4}:){1,7}:)|(([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})|(([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2})|(([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3})|(([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4})|(([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5})|([0-9a-fA-F]{1,4}:)((:[0-9a-fA-F]{1,4}){1,6})|(:)((:[0-9a-fA-F]{1,4}){1,7}|:))$/;

      return ipv4Regex.test(input) || ipv6Regex.test(input);
    },
    isValidUsername(value) {
      return typeof value === 'string' && value.length > 0 && !/\s/.test(value);
    },
    isValidPassword(value) {
      return typeof value === 'string' && value.length > 0;
    },
    isValidPort(value) {
      return (
        value !== null &&
        value !== '' &&
        Number.isInteger(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 65535
      );
    },
    resetForm() {
      this.loadRequest++;
      this.form = emptyForm();
      this.isLoaded = false;
      this.isLoading = false;
      this.hasAttemptedSubmit = false;
      this.hasTouchedServer = false;
      this.hasTouchedUsername = false;
      this.loadError = '';
    },
  },
};
</script>
