<template>
  <b-container fluid="xl" data-test-id="profileSettings-container-page">
    <div
      class="page-header-card event-logs-header minimal"
      data-test-id="profileSettings-header-page"
    >
      <div class="header-content">
        <div class="header-left">
          <div class="header-text">
            <div class="header-title">
              <page-title />
            </div>
            <p
              class="sub-heading"
              data-test-id="profileSettings-text-description"
            >
              {{ $t('pageProfileSettings.pageDescription') }}
            </p>
          </div>
        </div>
      </div>
      <div class="header-stats">
        <div
          class="stat-card-mini"
          data-test-id="profileSettings-statCard-username"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="profileSettings-value-username"
            >
              {{ username }}
            </div>
            <div
              class="stat-label"
              data-test-id="profileSettings-label-username"
            >
              {{ $t('pageProfileSettings.username') }}
            </div>
          </div>
        </div>
        <div
          class="stat-card-mini ok"
          data-test-id="profileSettings-statCard-userPrivilege"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="profileSettings-value-userPrivilege"
            >
              {{ userPrivilege }}
            </div>
            <div
              class="stat-label"
              data-test-id="profileSettings-label-userPrivilege"
            >
              {{ $t('pageProfileSettings.userPrivilege') }}
            </div>
          </div>
        </div>
        <div
          class="stat-card-mini resolved"
          data-test-id="profileSettings-statCard-userType"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="profileSettings-value-userType"
            >
              {{ userType || 'Local' }}
            </div>
            <div
              class="stat-label"
              data-test-id="profileSettings-label-userType"
            >
              Account Type
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="Profile-section">
      <!-- Main Profile Settings Card -->
      <div
        class="Profile-section-card"
        data-test-id="profileSettings-card-profileInfo"
      >
        <div
          class="Profile-section-card-header d-flex align-items-center"
          data-test-id="profileSettings-header-profileInfo"
        >
          <span class="Profile-section-card-header-icon">
            <icon-user-settings />
          </span>
          <span
            class="Profile-section-card-header-title d-flex align-items-center"
            data-test-id="profileSettings-title-profileInfo"
          >
            {{ $t('pageProfileSettings.profileInfoTitle') }}
          </span>
        </div>
        <div class="Profile-section-card-content">
          <b-row>
            <!-- Left Column - Timezone (6 cols) -->
            <b-col md="6">
              <!-- Timezone Settings Section -->
              <div
                class="settings-subsection"
                data-test-id="profileSettings-section-timezoneDisplay"
              >
                <div
                  class="Profile-section-card-header d-flex align-items-center"
                  data-test-id="profileSettings-header-timezoneDisplay"
                >
                  <icon-time class="me-2" />
                  <h6
                    class="Profile-section-card-header-title"
                    data-test-id="profileSettings-title-timezoneDisplay"
                  >
                    {{ $t('pageProfileSettings.timezoneDisplay') }}
                  </h6>
                </div>
                <div class="subsection-content">
                  <p
                    class="Profile-section-desc mb-3"
                    data-test-id="profileSettings-text-timezoneDisplayDesc"
                  >
                    <i class="fas fa-info-circle me-1"></i>
                    {{ $t('pageProfileSettings.timezoneDisplayDesc') }}
                  </p>

                  <b-form-group
                    :label="$t('pageProfileSettings.timezone')"
                    class="mb-0"
                    data-test-id="profileSettings-label-timezone"
                  >
                    <div class="timezone-options">
                      <b-form-radio
                        v-model="form.isUtcDisplay"
                        :value="true"
                        data-test-id="profileSettings-radio-defaultUTC"
                        class="timezone-radio mb-3"
                      >
                        <div class="timezone-option-content">
                          <div
                            class="Profile-section-label"
                            data-test-id="profileSettings-label-defaultUTC"
                          >
                            {{
                              $t('pageProfileSettings.defaultUTC', {
                                defaultTimezone,
                              })
                            }}
                          </div>
                          <div
                            class="Profile-section-value"
                            data-test-id="profileSettings-value-defaultUTC"
                          >
                            {{ $t('pageProfileSettings.coordinateSystemTime') }}
                          </div>
                        </div>
                      </b-form-radio>

                      <b-form-radio
                        v-model="form.isUtcDisplay"
                        :value="false"
                        data-test-id="profileSettings-radio-browserOffset"
                        class="timezone-radio"
                      >
                        <div class="timezone-option-content">
                          <div
                            class="Profile-section-label"
                            data-test-id="profileSettings-label-browserOffset"
                          >
                            {{
                              $t('pageProfileSettings.browserOffset', {
                                timezone,
                              })
                            }}
                          </div>
                          <div
                            class="Profile-section-value"
                            data-test-id="profileSettings-value-browserOffset"
                          >
                            {{ $t('pageProfileSettings.localTime') }}
                          </div>
                        </div>
                      </b-form-radio>
                    </div>
                  </b-form-group>
                </div>
              </div>
            </b-col>

            <!-- Right Column - Password Change (6 cols) -->
            <b-col md="6">
              <div
                class="settings-subsection"
                data-test-id="profileSettings-section-changePassword"
              >
                <div
                  class="Profile-section-card-header d-flex align-items-center"
                  data-test-id="profileSettings-header-changePassword"
                >
                  <icon-security class="me-2" />
                  <h6
                    class="Profile-section-card-header-title"
                    data-test-id="profileSettings-title-changePassword"
                  >
                    {{ $t('pageProfileSettings.changePassword') }}
                  </h6>
                </div>
                <div class="subsection-content">
                  <b-form
                    data-test-id="profileSettings-form-changePassword"
                    @submit.prevent="submitForm"
                  >
                    <b-form-group
                      id="input-group-current-password"
                      :label="$t('pageProfileSettings.currentPassword')"
                      label-for="old-password"
                      class="mb-2"
                      data-test-id="profileSettings-label-currentPassword"
                    >
                      <input-password-toggle
                        data-test-id="profileSettings-container-currentPasswordToggle"
                      >
                        <b-form-input
                          id="old-password"
                          v-model="form.currentPassword"
                          type="password"
                          data-test-id="profileSettings-input-ocurrentPassword"
                          autocomplete="current-password"
                          class="form-control-with-button"
                          placeholder="Enter your current password"
                        />
                      </input-password-toggle>
                    </b-form-group>

                    <!-- Password Requirements Info -->
                    <div class="mb-3">
                      <b-form-text
                        id="password-help-block"
                        class="mb-2"
                        data-test-id="profileSettings-text-passwordRequirements"
                      >
                        <i class="fas fa-info-circle me-1"></i>
                        {{
                          $t('pageUserManagement.modal.passwordMustBeBetween', {
                            min: passwordRequirements.minLength,
                            max: passwordRequirements.maxLength,
                          })
                        }}
                      </b-form-text>
                    </div>

                    <!-- New Password and Confirm Password in Single Row -->
                    <b-row>
                      <b-col md="6">
                        <b-form-group
                          id="input-group-new-password"
                          :label="$t('pageProfileSettings.newPassword')"
                          label-for="password"
                          class="mb-3"
                          data-test-id="profileSettings-label-newPassword"
                        >
                          <input-password-toggle
                            data-test-id="profileSettings-container-newPasswordToggle"
                          >
                            <b-form-input
                              id="password"
                              v-model="form.newPassword"
                              type="password"
                              aria-describedby="password-help-block"
                              :state="getValidationState($v.form.newPassword)"
                              data-test-id="profileSettings-input-newPassword"
                              class="form-control-with-button"
                              autocomplete="new-password"
                              placeholder="Enter new password"
                              @input="$v.form.newPassword.$touch()"
                            />
                            <b-form-invalid-feedback
                              :state="getValidationState($v.form.newPassword)"
                              role="alert"
                              data-test-id="profileSettings-text-newPasswordError"
                            >
                              <template v-if="!$v.form.newPassword.pattern">
                                <i class="fas fa-exclamation-triangle me-1"></i>
                                {{ $t('global.form.invalidFormat') }}
                              </template>
                            </b-form-invalid-feedback>
                          </input-password-toggle>
                        </b-form-group>
                      </b-col>

                      <b-col md="6">
                        <b-form-group
                          id="input-group-confirm-password"
                          :label="$t('pageProfileSettings.confirmPassword')"
                          label-for="password-confirmation"
                          class="mb-3"
                          data-test-id="profileSettings-label-confirmPassword"
                        >
                          <input-password-toggle
                            data-test-id="profileSettings-container-confirmPasswordToggle"
                          >
                            <b-form-input
                              id="password-confirmation"
                              v-model="form.confirmPassword"
                              type="password"
                              :state="
                                getValidationState($v.form.confirmPassword)
                              "
                              data-test-id="profileSettings-input-confirmPassword"
                              class="form-control-with-button"
                              autocomplete="new-password"
                              placeholder="Confirm new password"
                              @input="$v.form.confirmPassword.$touch()"
                            />
                            <b-form-invalid-feedback
                              :state="
                                getValidationState($v.form.confirmPassword)
                              "
                              role="alert"
                              data-test-id="profileSettings-text-confirmPasswordError"
                            >
                              <template
                                v-if="!$v.form.confirmPassword.sameAsPassword"
                              >
                                <i class="fas fa-exclamation-triangle me-1"></i>
                                {{
                                  $t('pageProfileSettings.passwordsDoNotMatch')
                                }}
                              </template>
                            </b-form-invalid-feedback>
                          </input-password-toggle>
                        </b-form-group>
                      </b-col>
                    </b-row>
                  </b-form>
                </div>
              </div>
            </b-col>
          </b-row>
        </div>
        <!-- Footer with Action Buttons -->
        <div
          class="Profile-section-card-footer"
          data-test-id="profileSettings-section-footer"
        >
          <div class="action-buttons">
            <b-button
              variant="primary"
              type="submit"
              data-test-id="profileSettings-button-saveSettings"
              @click="submitForm"
            >
              <icon-save class="me-2" />
              {{ $t('global.action.save') }}
            </b-button>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import { sameAs } from 'vuelidate/lib/validators';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import LocalTimezoneLabelMixin from '@/components/Mixins/LocalTimezoneLabelMixin';
import PageTitle from '@/components/Global/PageTitle';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconTime from '@carbon/icons-vue/es/time/20';
import IconSecurity from '@carbon/icons-vue/es/security/20';
import IconUserSettings from '@carbon/icons-vue/es/user--settings/20';
import { mapState } from 'vuex';

export default {
  name: 'ProfileSettings',
  components: {
    InputPasswordToggle,
    PageTitle,
    IconSave,
    IconTime,
    IconSecurity,
    IconUserSettings,
  },
  mixins: [
    BVToastMixin,
    LocalTimezoneLabelMixin,
    LoadingBarMixin,
    VuelidateMixin,
  ],
  data() {
    return {
      form: {
        newPassword: '',
        confirmPassword: '',
        currentPassword: '',
        isUtcDisplay: this.$store.getters['global/isUtcDisplay'],
      },
      defaultTimezone: '',
    };
  },
  computed: {
    ...mapState('global', ['timeZone']),
    username() {
      return this.$store.getters['global/username'];
    },
    passwordRequirements() {
      return this.$store.getters['userManagement/accountPasswordRequirements'];
    },
    timezone() {
      return this.localOffset();
    },
    userPrivilege() {
      return this.$store.getters['global/userPrivilege'];
    },
    userType() {
      return this.$store.getters['authentication/userType'];
    },
  },
  watch: {
    timeZone() {
      this.defaultTimezoneval();
    },
  },
  created() {
    this.startLoader();
    this.defaultTimezoneval();
    this.$store
      .dispatch('userManagement/getAccountSettings')
      .finally(() => this.endLoader());
  },
  validations() {
    return {
      form: {
        newPassword: {
          pattern: function (pw) {
            return this.passwordValidation(pw);
          },
        },
        confirmPassword: {
          sameAsPassword: sameAs('newPassword'),
        },
      },
    };
  },
  methods: {
    getPrivilegeBadgeVariant(privilege) {
      const privilegeMap = {
        Administrator: 'danger',
        Operator: 'warning',
        User: 'info',
        ReadOnly: 'secondary',
      };
      return privilegeMap[privilege] || 'secondary';
    },
    saveNewPasswordInputData() {
      this.$v.form.confirmPassword.$touch();
      this.$v.form.newPassword.$touch();
      if (this.$v.$invalid) return;
      let userData = {
        originalUsername: this.username,
        password: this.form.newPassword,
        privilege: this.userPrivilege,
        delayLogout: true,
      };

      this.$store
        .dispatch('userManagement/updateUser', userData)
        .then((message) => {
          (this.form.newPassword = ''),
            (this.form.confirmPassword = ''),
            (this.form.currentPassword = '');
          this.$v.$reset();
          this.successToast(message);
          setTimeout(() => {
            this.$store.dispatch('authentication/logout');
          }, 2000);
        })
        .catch(({ message }) => this.errorToast(message));
    },
    saveTimeZonePrefrenceData() {
      localStorage.setItem('storedUtcDisplay', this.form.isUtcDisplay);
      this.$store.commit('global/setUtcTime', this.form.isUtcDisplay);
      this.successToast(
        this.$t('pageProfileSettings.toast.successUpdatingTimeZone'),
      );
    },
    submitForm() {
      const passwordAttempted =
        this.form.currentPassword ||
        this.form.newPassword ||
        this.form.confirmPassword;

      if (passwordAttempted) {
        if (
          !this.form.currentPassword ||
          !this.form.newPassword ||
          !this.form.confirmPassword
        ) {
          this.$v.form.newPassword.$touch();
          this.$v.form.confirmPassword.$touch();
          this.errorToast(
            this.$t('pageProfileSettings.toast.passwordFieldsRequired') ||
              'Please fill in all password fields.',
          );
          return;
        }
        this.$bvModal
          .msgBoxConfirm(
            this.$t('pageUserManagement.modal.logoutConfirmMessage', {
              user: this.username,
            }),
            {
              title: this.$tc('pageUserManagement.modal.logoutAlert'),
              okTitle: this.$tc('global.action.ok'),
              cancelTitle: this.$t('global.action.cancel'),
            },
          )
          .then((confirmed) => {
            if (confirmed) {
              this.confirmAuthenticate();
            }
          });
      } else {
        this.saveTimeZonePrefrenceData();
      }
    },
    passwordValidation(val) {
      if (!/^(?=.*[\w\d]).+/gi.test(val)) {
        return false;
      }
      return true;
    },
    confirmAuthenticate() {
      this.$v.form.newPassword.$touch();
      if (this.$v.$invalid) return;

      const username = this.username;
      const password = this.form.currentPassword;

      this.$store
        .dispatch('authentication/login', { username, password })
        .then(() => {
          this.saveNewPasswordInputData();
        })
        .catch(() => {
          this.$v.$reset();
          this.errorToast(
            this.$t('pageProfileSettings.toast.wrongCredentials'),
          );
        });
    },
    defaultTimezoneval() {
      const timeZoneName = this.$store.getters['global/timeZone'];
      if (timeZoneName !== null) {
        this.defaultTimezone =
          this.$options.filters.shortTzOffset(timeZoneName);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import './ProfileSettings.scss';
</style>
