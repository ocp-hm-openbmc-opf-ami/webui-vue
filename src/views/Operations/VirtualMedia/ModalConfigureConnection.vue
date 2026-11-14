<template>
  <b-modal
    id="configure-connection"
    ref="modal"
    size="lg"
    modal-class="virtual-media-modal redesigned"
    no-close-on-backdrop
    data-test-id="modalConfigureConnection-modal-configureConnection"
    @ok="onOk"
    @hidden="resetForm"
    @show="initModal"
  >
    <template #modal-title>
      <div class="modal-title-container d-flex align-items-center">
        <span data-test-id="modalConfigureConnection-title-modal">{{
          $t('pageVirtualMedia.modal.title')
        }}</span>
        <b-icon-question-circle
          v-b-tooltip.click
          :title="$t('pageVirtualMedia.modal.helpToggle')"
          class="help-toggle-icon ml-2"
          style="cursor: pointer; vertical-align: middle"
          data-test-id="modalConfigureConnection-icon-helpToggle"
          @click.stop="showHelp = !showHelp"
        />
      </div>
    </template>

    <b-form
      id="form-connection"
      novalidate
      data-test-id="modalConfigureConnection-form-connection"
      @submit.prevent="handleSubmit"
    >
      <div class="redesigned-modal-container">
        <!-- Server Configuration Section -->
        <div
          class="modal-section"
          data-test-id="modalConfigureConnection-section-serverConfiguration"
        >
          <div class="section-header">
            <icon-connection class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalConfigureConnection-title-serverConfiguration"
              >Server Configuration</span
            >
          </div>

          <div class="section-content">
            <!-- Server URI and Image Path Row -->
            <div class="two-column-row">
              <!-- Server URI -->
              <div class="form-column">
                <label
                  for="serverUri"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalConfigureConnection-label-serverUri"
                >
                  <span>{{ $t('pageVirtualMedia.modal.serverUri') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageVirtualMedia.modal.serverUriHelp')"
                    class="ml-1"
                    data-test-id="modalConfigureConnection-icon-serverUriHelp"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-connection />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="serverUri"
                    v-model="form.serverUri"
                    type="text"
                    placeholder="Enter server address"
                    :state="getValidationState($v.form.serverUri)"
                    data-test-id="configureConnection-input-serverUri"
                    @input="$v.form.serverUri.$touch()"
                  />
                </b-input-group>
                <div
                  v-if="showHelp"
                  class="form-help-text"
                  data-test-id="modalConfigureConnection-text-serverUriSupport"
                >
                  <strong>Supported formats:</strong><br />
                  <span
                    v-for="(item, index) in $t(
                      'pageVirtualMedia.modal.serverUriSupport',
                    )"
                    :key="index"
                    class="help-item"
                    :data-test-id="`modalConfigureConnection-text-serverUriSupportItem-${index}`"
                  >
                    <icon-checkmark class="help-check" />{{ $t(item) }}
                  </span>
                </div>
                <b-form-invalid-feedback
                  :state="getValidationState($v.form.serverUri)"
                  role="alert"
                >
                  <template v-if="!$v.form.serverUri.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.form.serverUri.required && !$v.form.serverUri.pattern
                    "
                  >
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- Image Path -->
              <div class="form-column">
                <label
                  for="imagePath"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalConfigureConnection-label-imagePath"
                >
                  <span>{{ $t('pageVirtualMedia.modal.imagePath') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageVirtualMedia.modal.imagePathHelp')"
                    class="ml-1"
                    data-test-id="modalConfigureConnection-icon-imagePathHelp"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-folder />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="imagePath"
                    v-model="form.imagePath"
                    type="text"
                    maxlength="256"
                    placeholder="Enter image file path"
                    :state="getValidationState($v.form.imagePath)"
                    data-test-id="configureConnection-input-imagePath"
                    @input="$v.form.imagePath.$touch()"
                  />
                </b-input-group>
                <div
                  v-if="showHelp"
                  class="form-help-text"
                  data-test-id="modalConfigureConnection-text-imagePathSupport"
                >
                  {{ $t('pageVirtualMedia.modal.imagePathSupport') }}<br />
                  {{ $t('pageVirtualMedia.modal.imagePathSupportCharacter') }}
                </div>
                <b-form-invalid-feedback
                  :state="getValidationState($v.form.imagePath)"
                  role="alert"
                >
                  <template v-if="!$v.form.imagePath.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.form.imagePath.required && !$v.form.imagePath.pattern
                    "
                  >
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Protocol Selection Section -->
        <div
          class="modal-section"
          data-test-id="modalConfigureConnection-section-transferProtocol"
        >
          <div class="section-header">
            <!-- <icon-settings class="section-icon" /> -->
            <span
              class="section-title"
              data-test-id="modalConfigureConnection-title-transferProtocol"
              >Transfer Protocol</span
            >
          </div>

          <div class="section-content">
            <div class="form-column">
              <label
                class="form-label d-flex align-items-center flex-direction-row"
                data-test-id="modalConfigureConnection-label-protocolType"
              >
                <span>Select Protocol Type</span>
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  title="Choose the appropriate protocol for your server connection"
                  class="ml-1"
                  data-test-id="modalConfigureConnection-icon-protocolTypeHelp"
                />
              </label>
              <div
                class="protocol-selection d-flex"
                data-test-id="modalConfigureConnection-radioGroup-transferProtocolType"
              >
                <b-form-radio
                  v-for="option in options"
                  :key="option.value"
                  v-model="form.transferProtocolType"
                  :data-test-id="`modalConfigureConnection-radio-transferProtocolType-${option.value}`"
                  :value="option.value"
                  class="protocol-radio-card"
                  @change="mountChange($event)"
                >
                  <div class="protocol-card">
                    <div class="protocol-icon">
                      <!-- <icon-connection /> -->
                    </div>
                    <div class="protocol-info">
                      <strong
                        :data-test-id="`modalConfigureConnection-label-transferProtocolType-${option.value}`"
                        >{{ option.text }}</strong
                      >
                      <!-- <small>{{ getProtocolDescription(option.value) }}</small> -->
                    </div>
                  </div>
                </b-form-radio>
              </div>
            </div>
          </div>
        </div>

        <!-- Authentication Section -->
        <div
          v-if="
            form.transferProtocolType && form.transferProtocolType !== 'NFS'
          "
          class="modal-section"
          data-test-id="modalConfigureConnection-section-authentication"
        >
          <div class="section-header">
            <icon-user class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalConfigureConnection-title-authentication"
              >Authentication</span
            >
          </div>

          <div class="section-content">
            <div class="two-column-row">
              <!-- Username -->
              <div class="form-column">
                <label
                  for="username"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalConfigureConnection-label-username"
                >
                  <span>{{ $t('pageVirtualMedia.modal.username') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    title="Enter the username for server authentication"
                    class="ml-1"
                    data-test-id="modalConfigureConnection-icon-usernameHelp"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-user />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="username"
                    v-model="form.username"
                    type="text"
                    placeholder="Enter username"
                    :state="getValidationState($v.form.username)"
                    data-test-id="configureConnection-input-username"
                    autocomplete="new-username"
                    @input="$v.form.username.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  :state="getValidationState($v.form.username)"
                  role="alert"
                >
                  <template v-if="!$v.form.username.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- Password -->
              <div class="form-column">
                <label
                  for="password"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalConfigureConnection-label-password"
                >
                  <span>{{ $t('pageVirtualMedia.modal.password') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    title="Enter the password for server authentication"
                    class="ml-1"
                    data-test-id="modalConfigureConnection-icon-passwordHelp"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-password />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="password"
                    v-model="form.password"
                    type="password"
                    placeholder="Enter password"
                    :state="getValidationState($v.form.password)"
                    data-test-id="configureConnection-input-password"
                    autocomplete="new-password"
                    @input="$v.form.password.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  :state="getValidationState($v.form.password)"
                  role="alert"
                >
                  <template v-if="!$v.form.password.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Mount Options Section -->
        <div
          class="modal-section"
          data-test-id="modalConfigureConnection-section-mountOptions"
        >
          <div class="section-header">
            <icon-settings class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalConfigureConnection-title-mountOptions"
              >Mount Options</span
            >
          </div>

          <div class="section-content">
            <div class="form-column">
              <div class="checkbox-group">
                <b-form-checkbox
                  v-model="form.isRW"
                  :disabled="isCDImage()"
                  data-test-id="configureConnection-input-isRW"
                  class="custom-checkbox"
                >
                  <div class="checkbox-content">
                    <strong data-test-id="modalConfigureConnection-label-isRW"
                      >Read/Write Access</strong
                    >
                    <!-- <span v-if="showHelp" class="checkbox-help"
                      >Allow write operations to the mounted image</span
                    > -->
                  </div>
                </b-form-checkbox>

                <div
                  v-if="isCDImage()"
                  class="cd-notice"
                  data-test-id="modalConfigureConnection-alert-rwDisabledForCD"
                >
                  <icon-information class="notice-icon" />
                  <span>{{
                    $t('pageVirtualMedia.modal.rwDisabledForCD')
                  }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </b-form>

    <template #modal-footer="{ ok, cancel }">
      <div class="modal-footer-redesigned">
        <b-button
          data-test-id="modalConfigureConnection-button-cancel"
          variant="outline-secondary"
          @click="cancel()"
        >
          <icon-cancel class="btn-icon" />
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          data-test-id="modalConfigureConnection-button-ok"
          variant="primary"
          @click="ok()"
        >
          <icon-save class="btn-icon" />
          {{ $t('global.action.save') }}
        </b-button>
      </div>
    </template>
  </b-modal>
</template>

<script>
import { required, requiredIf, helpers } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconConnection from '@carbon/icons-vue/es/connection--send/20';
import IconInformation from '@carbon/icons-vue/es/information/20';
import IconCheckmark from '@carbon/icons-vue/es/checkmark/20';
// import IconWarning from '@carbon/icons-vue/es/warning/20';
import IconFolder from '@carbon/icons-vue/es/folder/20';
import IconUser from '@carbon/icons-vue/es/user/20';
import IconPassword from '@carbon/icons-vue/es/password/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';

export default {
  components: {
    IconSave,
    IconCancel,
    IconConnection,
    IconInformation,
    IconCheckmark,
    // IconWarning,
    IconFolder,
    IconUser,
    IconPassword,
    IconSettings,
  },
  mixins: [VuelidateMixin, BVToastMixin],
  props: {
    connection: {
      type: Object,
      default: null,
      validator: (prop) => {
        console.log(prop);
        return true;
      },
    },
  },
  data() {
    return {
      showHelp: false,
      options: [
        { text: 'CIFS', value: 'CIFS' },
        { text: 'HTTPS', value: 'HTTPS' },
        { text: 'NFS', value: 'NFS' },
      ],
      form: {
        serverUri: null,
        imagePath: null,
        username: null,
        password: null,
        isRW: false,
        transferProtocolType: '',
      },
    };
  },
  watch: {
    connection: function (value) {
      if (value === null) return;
      Object.assign(this.form, value);
    },
    'form.imagePath': function () {
      // Reset RW checkbox to false when switching to CD image
      if (this.isCDImage()) {
        this.form.isRW = false;
      }
    },
  },
  validations() {
    return {
      form: {
        serverUri: {
          required,
          pattern: helpers.regex(
            'pattern',
            /^(?=.{1,253}$)(?:(?!-)[A-Za-z0-9-]{1,63}(?<!-)\.)+[A-Za-z]{2,6}$|^(localhost|127\.0\.0\.1|(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])|([0-9A-Fa-f]{1,4}:){7,7}[0-9A-Fa-f]{1,4}|(::1))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
          ),
        },
        imagePath: {
          required,
          pattern: helpers.regex(
            'pattern',
            /^[a-zA-Z0-9/\\_.-]+(\.(iso|nrg|ima|img))$/,
          ),
        },
        username: {
          required: requiredIf(function () {
            return (
              this.form.transferProtocolType !== undefined &&
              this.form.transferProtocolType !== 'NFS'
            );
          }),
        },
        password: {
          required: requiredIf(function () {
            return (
              this.form.transferProtocolType !== undefined &&
              this.form.transferProtocolType !== 'NFS'
            );
          }),
        },
      },
    };
  },

  methods: {
    isCDImage() {
      if (!this.form.imagePath) return false;
      const path = this.form.imagePath.toLowerCase();
      return path.endsWith('.iso') || path.endsWith('.nrg');
    },
    mountChange() {
      this.form.username = '';
      this.form.password = '';
    },
    getProtocolDescription(protocol) {
      const descriptions = {
        NFS: 'Network File System - No authentication required',
        CIFS: 'Common Internet File System - Requires credentials',
        HTTPS: 'HTTP Secure - Requires credentials and SSL',
      };
      return descriptions[protocol] || '';
    },
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      let connectionData = {};
      Object.assign(connectionData, this.form);
      const isIPv6 = this.ipv6Regex(connectionData.serverUri);
      if (isIPv6) {
        connectionData.serverUri = `[${connectionData.serverUri}]`;
      }
      this.$store.commit('virtualMedia/setSlotData', {
        slotId: connectionData.id,
        slotData: connectionData,
      });
      this.$emit('ok', connectionData);
      this.closeModal();
    },
    ipv6Regex(serverUri) {
      const ipv6Pattern =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
      return ipv6Pattern.test(serverUri);
    },
    initModal() {
      if (this.connection) {
        Object.assign(this.form, this.connection);
      }
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.form.serverUri = null;
      this.form.imagePath = null;
      this.form.username = null;
      this.form.password = null;
      this.form.isRW = false;
      this.form.transferProtocolType = '';
      this.$v.$reset();
    },
    onOk(bvModalEvt) {
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
  },
};
</script>

<style lang="scss" scoped>
// Enhanced Modal Styling matching Firmware Design
@import './VirtualMedia.scss';
</style>
