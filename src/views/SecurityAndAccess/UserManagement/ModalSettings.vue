<template>
  <b-modal
    id="modal-settings"
    ref="modal"
    size="md"
    modal-class="user-management-modal settings-modal"
    data-test-id="userManagement-modal-settings"
    @hidden="resetForm"
  >
    <template #modal-title>
      <div class="modal-title-container">
        <icon-settings class="modal-title-icon" />
        <div
          class="modal-title-text"
          data-test-id="userManagement-title-settingsModal"
        >
          {{ $t('pageUserManagement.accountPolicySettings') }}
          <b-icon-question-circle
            v-b-tooltip.click
            :title="$t('pageUserManagement.settings.helpToggle')"
            data-test-id="userManagement-icon-settingsHelpToggle"
            class="help-toggle-icon ml-2"
            style="cursor: pointer; vertical-align: middle"
            @click.stop="showHelp = !showHelp"
          />
          <div
            class="modal-subtitle"
            data-test-id="userManagement-text-settingsSubtitle"
          >
            {{ $t('pageUserManagement.subtitle') }}
          </div>
        </div>
      </div>
    </template>

    <b-form id="form-settings" novalidate @submit.prevent="handleSubmit">
      <div class="settings-modal-container">
        <!-- Account Security Settings Card -->
        <div class="modal-form-card">
          <div class="modal-card-body">
            <!-- Max Failed Login Attempts -->
            <div class="settings-form-group">
              <label
                for="lockout-threshold"
                class="settings-form-label d-flex align-items-center"
                data-test-id="userManagement-label-maxFailedLoginAttempts"
              >
                <span>{{
                  $t('pageUserManagement.modal.maxFailedLoginAttempts')
                }}</span>
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="
                    $t('pageUserManagement.settings.lockoutThresholdHelp')
                  "
                  data-test-id="userManagement-icon-lockoutThresholdHelp"
                  class="ml-1"
                />
              </label>
              <b-form-input
                id="lockout-threshold"
                v-model.number="form.lockoutThreshold"
                type="number"
                class="settings-form-input"
                aria-describedby="lockout-threshold-help-block"
                data-test-id="userManagement-input-lockoutThreshold"
                :state="getValidationState($v.form.lockoutThreshold)"
                @input="$v.form.lockoutThreshold.$touch()"
              />
              <div
                class="settings-field-help"
                data-test-id="userManagement-text-lockoutThresholdHelp"
              >
                Value must be between 0 – 65535
              </div>
              <b-form-invalid-feedback
                role="alert"
                data-test-id="userManagement-text-lockoutThresholdInvalid"
              >
                <template v-if="!$v.form.lockoutThreshold.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template
                  v-else-if="
                    !$v.form.lockoutThreshold.minValue ||
                    !$v.form.lockoutThreshold.maxValue
                  "
                >
                  {{
                    $t('global.form.valueMustBeBetween', {
                      min: 0,
                      max: 65535,
                    })
                  }}
                </template>
              </b-form-invalid-feedback>
            </div>

            <!-- User Unlock Method -->
            <div class="settings-form-group">
              <label
                class="settings-form-label d-flex align-items-center"
                data-test-id="userManagement-label-userUnlockMethod"
              >
                <span>{{
                  $t('pageUserManagement.modal.userUnlockMethod')
                }}</span>
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageUserManagement.settings.unlockMethodHelp')"
                  data-test-id="userManagement-icon-unlockMethodHelp"
                  class="ml-1"
                />
              </label>
              <div
                class="settings-radio-group"
                data-test-id="userManagement-radioGroup-unlockMethod"
              >
                <b-form-radio
                  v-model="form.unlockMethod"
                  name="unlock-method"
                  :value="0"
                  data-test-id="userManagement-radio-manualUnlock"
                  @input="$v.form.unlockMethod.$touch()"
                >
                  {{ $t('pageUserManagement.modal.manual') }}
                </b-form-radio>
                <b-form-radio
                  v-model="form.unlockMethod"
                  name="unlock-method"
                  :value="1"
                  data-test-id="userManagement-radio-automaticUnlock"
                  @input="$v.form.unlockMethod.$touch()"
                >
                  {{ $t('pageUserManagement.modal.automaticAfterTimeout') }}
                </b-form-radio>
              </div>

              <!-- Timeout Duration (conditional) -->
              <div
                v-if="form.unlockMethod === 1"
                class="timeout-duration-section"
              >
                <label
                  for="lockout-duration"
                  class="timeout-duration-label d-flex align-items-center"
                  data-test-id="userManagement-label-timeoutDurationSeconds"
                >
                  <span>{{
                    $t('pageUserManagement.modal.timeoutDurationSeconds')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageUserManagement.settings.lockoutDurationHelp')
                    "
                    data-test-id="userManagement-icon-lockoutDurationHelp"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  id="lockout-duration"
                  v-model.number="form.lockoutDuration"
                  type="number"
                  class="settings-form-input timeout-input"
                  aria-describedby="lockout-duration-help-block"
                  data-test-id="userManagement-input-lockoutDuration"
                  :state="getValidationState($v.form.lockoutDuration)"
                  @input="$v.form.lockoutDuration.$touch()"
                />
                <div
                  class="timeout-help-text"
                  data-test-id="userManagement-text-timeoutDuration"
                >
                  Timeout Duration (seconds)
                </div>
                <div
                  class="settings-field-help"
                  data-test-id="userManagement-text-lockoutDurationHelp"
                >
                  Must be at least 1
                </div>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="userManagement-text-lockoutDurationInvalid"
                >
                  <template v-if="!$v.form.lockoutDuration.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-else-if="!$v.form.lockoutDuration.minValue">
                    {{ $t('global.form.mustBeAtLeast', { value: 1 }) }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>
      </div>
    </b-form>

    <template #modal-footer="{ cancel }">
      <div class="modal-footer-actions">
        <b-button
          variant="secondary"
          data-test-id="userManagement-button-cancel"
          @click="cancel()"
        >
          <icon-cancel />
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          form="form-settings"
          type="submit"
          variant="primary"
          data-test-id="userManagement-button-submit"
          @click="onOk"
        >
          <icon-save />
          {{ $t('global.action.save') }}
        </b-button>
      </div>
    </template>
  </b-modal>
</template>

<script>
import { BIconQuestionCircle } from 'bootstrap-vue';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import {
  required,
  requiredIf,
  minValue,
  maxValue,
} from 'vuelidate/lib/validators';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';

export default {
  components: {
    IconSave,
    IconCancel,
    IconSettings,
    BIconQuestionCircle,
  },
  mixins: [VuelidateMixin],
  props: {
    settings: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      showHelp: false,
      form: {
        lockoutThreshold: 0,
        unlockMethod: 0,
        lockoutDuration: null,
      },
    };
  },
  watch: {
    settings: function ({ lockoutThreshold, lockoutDuration }) {
      this.form.lockoutThreshold = lockoutThreshold;
      this.form.unlockMethod = lockoutDuration ? 1 : 0;
      this.form.lockoutDuration = lockoutDuration ? lockoutDuration : null;
    },
  },
  validations: {
    form: {
      lockoutThreshold: {
        minValue: minValue(0),
        maxValue: maxValue(65535),
        required,
      },
      unlockMethod: { required },
      lockoutDuration: {
        minValue: function (value) {
          return this.form.unlockMethod === 0 || value > 0;
        },
        required: requiredIf(function () {
          return this.form.unlockMethod === 1;
        }),
      },
    },
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      let lockoutThreshold;
      let lockoutDuration;
      if (this.$v.form.lockoutThreshold.$dirty) {
        lockoutThreshold = this.form.lockoutThreshold;
      }
      if (this.$v.form.unlockMethod.$dirty) {
        lockoutDuration = this.form.unlockMethod
          ? this.form.lockoutDuration
          : 0;
      }

      this.$emit('ok', { lockoutThreshold, lockoutDuration });
      this.closeModal();
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      // Reset form models
      this.form.lockoutThreshold = this.settings.lockoutThreshold;
      this.form.unlockMethod = this.settings.lockoutDuration ? 1 : 0;
      this.form.lockoutDuration = this.settings.lockoutDuration
        ? this.settings.lockoutDuration
        : null;
      this.$v.$reset(); // clear validations
    },
  },
};
</script>

<style lang="scss" scoped>
@import './UserManagement.scss';
</style>
