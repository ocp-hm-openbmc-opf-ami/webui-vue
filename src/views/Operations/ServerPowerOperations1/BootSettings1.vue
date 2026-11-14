<template>
  <div class="boot-settings-form" data-test-id="bootSettings1-container-form">
    <b-form novalidate @submit.prevent="handleSubmit">
      <!-- Boot Source Override -->
      <div
        class="setting-group"
        data-test-id="bootSettings1-section-bootOverride"
      >
        <div
          class="setting-group-header"
          data-test-id="bootSettings1-header-bootOverride"
        >
          <icon-settings class="setting-icon" />
          <span data-test-id="bootSettings1-title-bootSettingsOverride">{{
            $t('pageServerPowerOperations1.bootSettings.bootSettingsOverride')
          }}</span>
        </div>
        <div class="setting-group-body">
          <b-form-select
            id="boot-option"
            v-model="form.bootOption"
            data-test-id="bootSettings1-select-bootOption"
            :disabled="!bootSourceOptions || bootSourceOptions.length === 0"
            :options="bootSourceOptions"
            class="boot-select"
            @change="onChangeSelect"
          />
          <div class="boot-checkbox-row mt-3">
            <b-form-checkbox
              v-model="form.oneTimeBoot"
              data-test-id="bootSettings1-checkbox-oneTimeBoot"
              :disabled="isOneTimeBootDisabled"
              class="boot-checkbox"
              :class="{ 'is-disabled': isOneTimeBootDisabled }"
              @change="$v.form.oneTimeBoot.$touch()"
            >
              <span
                class="checkbox-label"
                data-test-id="bootSettings1-label-oneTimeBoot"
                >{{
                  $t(
                    'pageServerPowerOperations1.bootSettings.enableOneTimeBoot',
                  )
                }}</span
              >
            </b-form-checkbox>
          </div>
        </div>
      </div>

      <!-- TPM Required Policy -->
      <div
        class="setting-group"
        data-test-id="bootSettings1-section-tpmRequiredPolicy"
      >
        <div
          class="setting-group-header"
          data-test-id="bootSettings1-header-tpmRequiredPolicy"
        >
          <icon-security class="setting-icon" />
          <span data-test-id="bootSettings1-title-tpmRequiredPolicy">{{
            $t('pageServerPowerOperations1.bootSettings.tpmRequiredPolicy')
          }}</span>
        </div>
        <div class="setting-group-body">
          <p
            class="setting-helper"
            data-test-id="bootSettings1-text-tpmRequiredPolicyHelper"
          >
            {{
              $t(
                'pageServerPowerOperations1.bootSettings.tpmRequiredPolicyHelper',
              )
            }}
          </p>
          <div class="boot-checkbox-row">
            <b-form-checkbox
              id="tpm-required-policy"
              v-model="form.tpmPolicyOn"
              data-test-id="bootSettings1-checkbox-tpmRequiredPolicy"
              class="boot-checkbox"
              @change="$v.form.tpmPolicyOn.$touch()"
            >
              <span
                class="checkbox-label"
                data-test-id="bootSettings1-label-tpmRequiredPolicy"
                >{{ $t('global.status.enabled') }}</span
              >
            </b-form-checkbox>
          </div>
        </div>
      </div>

      <!-- Save Button -->
      <div class="boot-save-row">
        <b-button
          data-test-id="bootSettings1-button-submit"
          variant="primary"
          type="submit"
          size="lg"
          class="boot-save-btn"
          :disabled="globalPrivilege !== 'Administrator'"
        >
          <icon-save />
          {{ $t('global.action.save') }}
        </b-button>
      </div>
    </b-form>
  </div>
</template>

<script>
import { mapState } from 'vuex';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconSecurity from '@carbon/icons-vue/es/security/20';

const forcedOneTimeBootTargets = ['BiosSetup', 'UefiBootNext', 'UefiTarget'];

export default {
  name: 'BootSettings1',
  components: { IconSave, IconSettings, IconSecurity },
  mixins: [BVToastMixin, LoadingBarMixin],
  data() {
    return {
      form: {
        bootOption: this.$store.getters['serverBootSettings/bootSource'],
        oneTimeBoot: this.$store.getters['serverBootSettings/overrideEnabled'],
        tpmPolicyOn: this.$store.getters['serverBootSettings/tpmEnabled'],
      },
      globalPrivilege: this.$store.getters['global/userPrivilege'],
    };
  },
  computed: {
    ...mapState('serverBootSettings', [
      'bootSourceOptions',
      'bootSource',
      'overrideEnabled',
      'tpmEnabled',
    ]),
    isForcedOneTimeBootTarget() {
      return forcedOneTimeBootTargets.includes(this.form.bootOption);
    },
    isOneTimeBootDisabled() {
      return this.form.bootOption === 'None' || this.isForcedOneTimeBootTarget;
    },
  },
  watch: {
    bootSource: function (value) {
      this.form.bootOption = value;
      if (forcedOneTimeBootTargets.includes(value)) {
        this.form.oneTimeBoot = true;
      }
    },
    overrideEnabled: function (value) {
      this.form.oneTimeBoot = this.isForcedOneTimeBootTarget || value;
    },
    tpmEnabled: function (value) {
      this.form.tpmPolicyOn = value;
    },
  },
  validations: {
    // Empty validations to leverage vuelidate form states
    // to check for changed values
    form: {
      bootOption: {},
      oneTimeBoot: {},
      tpmPolicyOn: {},
    },
  },
  created() {
    this.$root.$emit('server-power-operations1-boot-settings-complete');
  },
  methods: {
    handleSubmit() {
      this.startLoader();
      const tpmPolicyChanged = this.$v.form.tpmPolicyOn.$dirty;
      let settings;
      let bootSource = this.form.bootOption;
      let overrideEnabled = this.form.oneTimeBoot;
      let tpmEnabled = null;

      if (tpmPolicyChanged) tpmEnabled = this.form.tpmPolicyOn;
      settings = { bootSource, overrideEnabled, tpmEnabled };

      this.$store
        .dispatch('serverBootSettings/saveSettings', settings)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.$v.form.$reset();
          this.endLoader();
        });
    },
    onChangeSelect(selectedOption) {
      this.$v.form.bootOption.$touch();
      // Disable one time boot for None and forced one-time boot targets
      if (selectedOption === 'None') {
        this.form.oneTimeBoot = false;
      }
      // Enable one time boot for forced one-time boot targets.
      if (forcedOneTimeBootTargets.includes(selectedOption)) {
        this.form.oneTimeBoot = true;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
$primary: #416f89;
$primary-dark: #3b5d6b;
$text-dark: #2d3748;
$text-muted: #718096;
$border: #e2e8f0;
$bg-section: #f0f4f8;

.boot-settings-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.setting-group {
  background: $bg-section;
  border: 1px solid $border;
  border-radius: 8px;
  overflow: hidden;

  .setting-group-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
    border-bottom: 1px solid $border;
    padding: 0.5rem 0.75rem;
    font-size: 0.82rem;
    font-weight: 600;
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 0.04em;

    .setting-icon {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
      color: #fff;
    }
  }

  .setting-group-body {
    padding: 0.75rem;
  }
}

.boot-select {
  width: 100%;
  border: 1px solid $border;
  border-radius: 6px;
  padding: 0.4rem 0.65rem;
  font-size: 0.9rem;
  color: $text-dark;
  background-color: #fff;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border-color: $primary;
    box-shadow: 0 0 0 3px rgba(65, 111, 137, 0.15);
    outline: none;
  }

  &:disabled {
    background-color: #e9ecef;
    opacity: 0.7;
    cursor: not-allowed;
  }
}

.boot-checkbox-row {
  display: flex;
  align-items: center;
}

.boot-checkbox {
  .checkbox-label {
    font-size: 0.9rem;
    color: $text-dark;
    font-weight: 500;
  }

  &.is-disabled {
    .checkbox-label {
      color: $text-muted;
      opacity: 0.65;
      cursor: not-allowed;
    }

    ::v-deep .custom-control-label {
      cursor: not-allowed;
    }
  }
}

.setting-helper {
  font-size: 0.8rem;
  color: $text-muted;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.boot-save-row {
  display: flex;
  justify-content: flex-end;
  padding-top: 0.25rem;

  .boot-save-btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-weight: 600;
    border-radius: 8px;

    svg {
      width: 16px;
      height: 16px;
    }
  }
}
</style>
