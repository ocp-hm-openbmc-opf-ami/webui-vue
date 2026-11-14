<template>
  <div class="video-remote-container">
    <div
      class="video-remote-card"
      data-test-id="videoRemoteStorage-card-videoRemote"
    >
      <div class="video-remote-card-header">
        <h3
          class="video-remote-card-title"
          data-test-id="videoRemoteStorage-text-title"
        >
          <icon-cloud />
          {{ $t('pageVideo.videoRemote') }}
        </h3>
      </div>
      <div class="video-remote-card-body">
        <!-- Enable Remote Recording -->
        <div class="remote-enable-section d-flex justify-content-between">
          <label
            class="remote-enable-label d-flex align-items-center"
            data-test-id="videoRemoteStorage-label-recordVideotoRemoteServer"
          >
            {{ $t('pageVideo.videoRemoteSettings.recordVideotoRemoteServer') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="
                $t(
                  'pageVideo.videoRemoteSettings.recordVideoToRemoteServerHelp',
                )
              "
              class="help-icon ml-2"
              data-test-id="videoRemoteStorage-icon-recordVideoToRemoteServerHelp"
            />

            <b-form-checkbox
              v-model="videoRemote.RecordToRemote"
              data-test-id="videoRemoteStorage-checkbox-RecordToRemote"
              switch
              class="form-check-switch ml-2"
              :disabled="isButtonDisable"
            >
              <span
                v-if="videoRemote.RecordToRemote"
                class="text-success font-weight-bold"
                data-test-id="videoRemoteStorage-status-recordToRemoteEnabled"
              >
                {{ $t('global.status.enabled') }}
              </span>
              <span
                v-else
                class="text-muted"
                data-test-id="videoRemoteStorage-status-recordToRemoteDisabled"
              >
                {{ $t('global.status.disabled') }}
              </span>
            </b-form-checkbox>
          </label>
          <!-- Share Type Configuration -->
          <div class="d-flex justify-content-between">
            <label
              class="remote-enable-label mt-2 d-flex align-items-center"
              data-test-id="videoRemoteStorage-label-videoRemoteShareType"
            >
              <icon-share />
              {{ $t('pageVideo.videoRemoteSettings.videoRemoteShareType') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="
                  $t('pageVideo.videoRemoteSettings.videoRemoteShareTypeHelp')
                "
                class="help-icon ml-2"
                data-test-id="videoRemoteStorage-icon-videoRemoteShareTypeHelp"
              />
            </label>
            <div class="share-type-options">
              <b-form-radio-group
                v-model="videoRemote.ShareType"
                data-test-id="videoRemoteStorage-radioGroup-shareType"
                :disabled="isButtonDisable || !videoRemote.RecordToRemote"
                class="d-flex align-items-center mt-2"
              >
                <b-form-radio
                  value="nfs"
                  data-test-id="video-videoRemoteSettings-sharetype-nfs"
                  class="mr-3"
                >
                  {{ $t('pageVideo.videoRemoteSettings.nfs') }}
                </b-form-radio>
                <b-form-radio
                  value="cifs"
                  data-test-id="video-videoRemoteSettings-sharetype-cifs"
                >
                  {{ $t('pageVideo.videoRemoteSettings.cifs') }}
                </b-form-radio>
              </b-form-radio-group>
            </div>
          </div>
        </div>

        <div class="remote-settings-grid">
          <div class="row">
            <!-- Maximum Dumps -->
            <div class="col-lg-3">
              <div
                class="remote-setting-item"
                :class="{ disabled: !videoRemote.RecordToRemote }"
              >
                <label
                  class="remote-setting-label d-flex align-items-center"
                  data-test-id="videoRemoteStorage-label-videoRemoteMaximumDumps"
                >
                  {{
                    $t('pageVideo.videoRemoteSettings.videoRemoteMaximumDumps')
                  }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t(
                        'pageVideo.videoRemoteSettings.videoRemoteMaximumDumpsHelp',
                      )
                    "
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-videoRemoteMaximumDumpsHelp"
                  />
                </label>
                <b-form-input
                  id="videoRemoteMaximumDumps"
                  v-model="videoRemote.MaxDumps"
                  data-test-id="videoRemoteStorage-input-videoRemoteMaximumDumps"
                  type="number"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.MaxDumps.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="!videoRemote.RecordToRemote || isButtonDisable"
                  @input="$v.videoRemote.MaxDumps.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.MaxDumps.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-maxDumpsInvalid"
                >
                  <template v-if="!$v.videoRemote.MaxDumps.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.videoRemote.MaxDumps.required &&
                      !$v.videoRemote.MaxDumps.pattern
                    "
                  >
                    {{ $t('pageVideo.form.maxDumpRangeRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Maximum Duration -->
            <div class="col-lg-3">
              <div
                class="remote-setting-item"
                :class="{ disabled: !videoRemote.RecordToRemote }"
              >
                <label
                  class="remote-setting-label d-flex align-items-center"
                  data-test-id="videoRemoteStorage-label-videoRemoteMaximumDuration"
                >
                  {{
                    $t(
                      'pageVideo.videoRemoteSettings.videoRemoteMaximumDuration',
                    )
                  }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t(
                        'pageVideo.videoRemoteSettings.videoRemoteMaximumDurationHelp',
                      )
                    "
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-videoRemoteMaximumDurationHelp"
                  />
                </label>
                <b-form-input
                  id="videoRemoteMaximumDuration"
                  v-model="videoRemote.MaxDuration"
                  data-test-id="videoRemoteStorage-input-videoRemoteMaximumDuration"
                  type="number"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.MaxDuration.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="!videoRemote.RecordToRemote || isButtonDisable"
                  @input="$v.videoRemote.MaxDuration.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.MaxDuration.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-maxDurationInvalid"
                >
                  <template v-if="!$v.videoRemote.MaxDuration.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.videoRemote.MaxDuration.required &&
                      !$v.videoRemote.MaxDuration.pattern
                    "
                  >
                    {{ $t('pageVideo.form.maxDurationRangeRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Maximum Size -->
            <div class="col-lg-3">
              <div
                class="remote-setting-item"
                :class="{ disabled: !videoRemote.RecordToRemote }"
              >
                <label
                  class="remote-setting-label d-flex align-items-center"
                  data-test-id="videoRemoteStorage-label-videoRemoteMaximumSize"
                >
                  {{
                    $t('pageVideo.videoRemoteSettings.videoRemoteMaximumSize')
                  }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t(
                        'pageVideo.videoRemoteSettings.videoRemoteMaximumSizeHelp',
                      )
                    "
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-videoRemoteMaximumSizeHelp"
                  />
                </label>
                <b-form-input
                  id="videoRemoteMaximumSize"
                  v-model="videoRemote.MaxSize"
                  data-test-id="videoRemoteStorage-input-videoRemoteMaximumSize"
                  type="number"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.MaxSize.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="!videoRemote.RecordToRemote || isButtonDisable"
                  @input="$v.videoRemote.MaxSize.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.MaxSize.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-maxSizeInvalid"
                >
                  <template v-if="!$v.videoRemote.MaxSize.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.videoRemote.MaxSize.required &&
                      !$v.videoRemote.MaxSize.pattern
                    "
                  >
                    {{ $t('pageVideo.form.maxSizeRangeRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Server Address -->
            <div class="col-lg-3">
              <div
                class="remote-setting-item"
                :class="{ disabled: !videoRemote.RecordToRemote }"
              >
                <label
                  class="remote-setting-label d-flex align-items-center"
                  data-test-id="videoRemoteStorage-label-videoRemoteServerAddress"
                >
                  {{
                    $t('pageVideo.videoRemoteSettings.videoRemoteServerAddress')
                  }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t(
                        'pageVideo.videoRemoteSettings.videoRemoteServerAddressHelp',
                      )
                    "
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-videoRemoteServerAddressHelp"
                  />
                </label>
                <b-form-input
                  id="videoRemoteServerAddress"
                  v-model="videoRemote.ServerIP"
                  data-test-id="videoRemoteStorage-input-videoRemoteServerAddress"
                  type="text"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.ServerIP.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="!videoRemote.RecordToRemote || isButtonDisable"
                  @input="$v.videoRemote.ServerIP.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.ServerIP.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-serverIPInvalid"
                >
                  <template v-if="!$v.videoRemote.ServerIP.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.videoRemote.ServerIP.required &&
                      !$v.videoRemote.ServerIP.pattern
                    "
                  >
                    {{ $t('global.form.invalidValue') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Path in Server -->
            <div class="col-lg-3">
              <div
                class="remote-setting-item"
                :class="{ disabled: !videoRemote.RecordToRemote }"
              >
                <label
                  class="remote-setting-label d-flex align-items-center"
                  data-test-id="videoRemoteStorage-label-videoRemotePathInServer"
                >
                  {{
                    $t('pageVideo.videoRemoteSettings.videoRemotePathInServer')
                  }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t(
                        'pageVideo.videoRemoteSettings.videoRemotePathInServerHelp',
                      )
                    "
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-videoRemotePathInServerHelp"
                  />
                </label>
                <b-form-input
                  id="videoRemotePathInServer"
                  v-model="videoRemote.PathInServer"
                  data-test-id="videoRemoteStorage-input-videoRemotePathInServer"
                  type="text"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.PathInServer.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="!videoRemote.RecordToRemote || isButtonDisable"
                  @input="$v.videoRemote.PathInServer.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.PathInServer.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-pathInServerInvalid"
                >
                  <template v-if="!$v.videoRemote.PathInServer.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.videoRemote.PathInServer.required &&
                      !$v.videoRemote.PathInServer.pattern
                    "
                  >
                    {{ $t('global.form.invalidValue') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
            <!-- CIFS Authentication -->
            <!-- Username -->
            <div
              v-if="
                videoRemote.RecordToRemote && videoRemote.ShareType === 'cifs'
              "
              class="col-lg-3"
            >
              <div class="remote-setting-item">
                <label
                  class="remote-setting-label d-flex align-items-center"
                  data-test-id="videoRemoteStorage-label-username"
                >
                  {{ $t('pageVideo.videoRemoteSettings.username') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageVideo.videoRemoteSettings.usernameHelp')"
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-usernameHelp"
                  />
                </label>
                <b-form-input
                  id="username"
                  v-model="videoRemote.UserName"
                  data-test-id="videoRemoteStorage-input-username"
                  type="text"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.UserName.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="isButtonDisable"
                  @input="$v.videoRemote.UserName.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.UserName.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-usernameInvalid"
                >
                  <template v-if="!$v.videoRemote.UserName.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Password -->
            <div
              v-if="
                videoRemote.RecordToRemote && videoRemote.ShareType === 'cifs'
              "
              class="col-lg-3"
            >
              <div class="remote-setting-item">
                <label
                  class="remote-setting-label d-flex align-items-center mt-1"
                  data-test-id="videoRemoteStorage-label-password"
                >
                  {{ $t('pageVideo.videoRemoteSettings.password') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageVideo.videoRemoteSettings.passwordHelp')"
                    class="help-icon ml-2"
                    data-test-id="videoRemoteStorage-icon-passwordHelp"
                  />
                </label>
                <b-form-input
                  id="password"
                  v-model="videoRemote.Password"
                  data-test-id="videoRemoteStorage-input-password"
                  type="password"
                  :state="
                    formSubmitted
                      ? $v.videoRemote.Password.$error
                        ? false
                        : null
                      : null
                  "
                  :disabled="isButtonDisable"
                  @input="$v.videoRemote.Password.$touch()"
                />
                <b-form-invalid-feedback
                  :state="
                    formSubmitted && $v.videoRemote.Password.$error
                      ? false
                      : null
                  "
                  role="alert"
                  data-test-id="videoRemoteStorage-text-passwordInvalid"
                >
                  <template v-if="!$v.videoRemote.Password.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <b-button
            data-test-id="videoRemoteStorage-button-resetVideoRemoteStorageForm"
            variant="secondary"
            :disabled="isButtonDisable"
            @click="resetVideoRemoteStorageForm"
          >
            {{ $t('global.action.cancel') }}
          </b-button>
          <b-button
            data-test-id="videoRemoteStorage-button-submit"
            variant="primary"
            type="submit"
            :disabled="isButtonDisable"
            @click="onOk"
          >
            <icon-save />
            {{ $t('global.action.save') }}
          </b-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { requiredIf, helpers } from 'vuelidate/lib/validators';
import { mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconCloud from '@carbon/icons-vue/es/cloud/20';
import IconShare from '@carbon/icons-vue/es/share/20';

const ipv4 = helpers.regex(
  'ipv4',
  /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
);
const hostnameOrFqdn = helpers.regex(
  'hostnameOrFqdn',
  /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
);

export default {
  name: 'VideoRemoteStorage',
  components: {
    IconSave,
    IconCloud,
    IconShare,
  },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  props: {
    isButtonDisable: {
      required: true,
      type: Boolean,
      default: false,
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      formSubmitted: false,
      videoRemote: {
        RecordToRemote: false,
        MaxDumps: 1,
        MaxDuration: 1,
        MaxSize: 1,
        ServerIP: '',
        PathInServer: '',
        ShareType: 'nfs',
        UserName: '',
        Password: '',
      },
    };
  },
  computed: {
    ...mapState('autoVideo', ['videoRemoteRecordConfiguration']),
  },
  watch: {
    videoRemoteRecordConfiguration() {
      this.initVideoRemoteStorageSettings();
    },
  },
  validations() {
    return {
      videoRemote: {
        MaxDumps: {
          required: requiredIf(function () {
            return this.videoRemote.RecordToRemote;
          }),
          pattern: helpers.regex('pattern', /^[1-9]\d*$/),
        },
        MaxDuration: {
          required: requiredIf(function () {
            return this.videoRemote.RecordToRemote;
          }),
          pattern: helpers.regex('pattern', /^(?:[1-9]|1[0-9]|20)$/),
        },
        MaxSize: {
          required: requiredIf(function () {
            return this.videoRemote.RecordToRemote;
          }),
          pattern: function (val) {
            if (!val) return true;
            const numVal = parseInt(val);
            return !isNaN(numVal) && numVal >= 1 && numVal <= 100;
          },
        },
        ServerIP: {
          required: requiredIf(function () {
            return this.videoRemote.RecordToRemote;
          }),
          pattern: function (value) {
            if (!value) return true;
            return ipv4(value) || hostnameOrFqdn(value);
          },
        },
        PathInServer: {
          required: requiredIf(function () {
            return this.videoRemote.RecordToRemote;
          }),
          pattern: helpers.regex('pattern', /^[a-zA-Z0-9_./-]+$/),
        },
        UserName: {
          required: requiredIf(function () {
            return (
              this.videoRemote.RecordToRemote &&
              this.videoRemote.ShareType === 'cifs'
            );
          }),
        },
        Password: {
          required: requiredIf(function () {
            return (
              this.videoRemote.RecordToRemote &&
              this.videoRemote.ShareType === 'cifs'
            );
          }),
        },
      },
    };
  },
  created() {
    this.initVideoRemoteStorageSettings();
  },
  methods: {
    initVideoRemoteStorageSettings() {
      this.startLoader();
      this.$store
        .dispatch('autoVideo/getVideoRemoteStorage')
        .then(() => {
          const config =
            this.$store.getters['autoVideo/getVideoRemoteStorageValues'] || {};
          this.videoRemote = {
            RecordToRemote: config.RecordToRemote,
            MaxDumps: config.MaxDumps,
            MaxDuration: config.MaxDuration,
            MaxSize: config.MaxSize,
            ServerIP: config.ServerIP,
            ShareType: config.ShareType,
            PathInServer: config.PathInServer,
            Password: '',
            UserName: config.UserName ?? '',
          };
          this.$nextTick(() => {
            this.$v.$reset();
            this.formSubmitted = false;
          });
        })
        .finally(() => {
          this.endLoader();
        });
    },
    resetVideoRemoteStorageForm() {
      this.initVideoRemoteStorageSettings();
    },
    onOk() {
      this.formSubmitted = true;
      this.$v.$touch();
      if (this.$v.$invalid) return;

      let params = {};
      params = {
        RecordToRemote: this.videoRemote.RecordToRemote,
        MaxDumps:
          this.videoRemote.MaxDumps == ''
            ? 0
            : parseInt(this.videoRemote.MaxDumps),
        MaxDuration:
          this.videoRemote.MaxDuration == ''
            ? 0
            : parseInt(this.videoRemote.MaxDuration),
        MaxSize:
          this.videoRemote.MaxSize == ''
            ? 0
            : parseInt(this.videoRemote.MaxSize),
        ServerIP: this.videoRemote.ServerIP,
        ShareType: this.videoRemote.ShareType,
        PathInServer: this.videoRemote.PathInServer,
      };
      if (this.videoRemote.ShareType == 'cifs') {
        params.UserName = this.videoRemote.UserName;
        params.Password = this.videoRemote.Password;
      }
      this.startLoader();
      this.$store
        .dispatch('autoVideo/setVideoRemoteStorage', params)
        .then((success) => {
          this.successToast(success);
          this.initVideoRemoteStorageSettings();
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.endLoader();
          this.formSubmitted = false;
          this.$v.$reset();
        });
    },
  },
};
</script>

<style lang="scss" scoped>
@import './VideoRemoteStorage.scss';
</style>
