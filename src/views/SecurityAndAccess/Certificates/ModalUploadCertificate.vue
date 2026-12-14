<template>
  <b-modal
    id="upload-certificate"
    ref="modal"
    data-test-id="modalUploadCertificate-modal-uploadCertificate"
    dialog-class="modal-settings"
    content-class="modal-settings-content"
    @ok="onOk"
    @hidden="resetForm"
  >
    <template #modal-title>
      <span data-test-id="modalUploadCertificate-title-modal">
        <template v-if="certificate">
          {{ $t('pageCertificates.replaceCertificate') }}
        </template>
        <template v-else>
          {{ $t('pageCertificates.addNewCertificate') }}
        </template>
        <b-icon-question-circle
          v-b-tooltip.click
          data-test-id="modalUploadCertificate-icon-helpToggle"
          :title="$t('pageCertificates.helpToggle')"
          class="help-toggle-icon ml-2"
          style="cursor: pointer; vertical-align: middle"
          @click.stop="showHelp = !showHelp"
        />
      </span>
    </template>
    <b-form data-test-id="modalUploadCertificate-container-uploadForm">
      <div class="upload-cert-section">
        <!-- Replace Certificate type -->
        <template v-if="certificate !== null">
          <dl class="mb-4">
            <dt
              class="d-flex align-items-center"
              data-test-id="modalUploadCertificate-label-certificateType"
            >
              {{ $t('pageCertificates.modal.certificateType') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="modalUploadCertificate-icon-certificateTypeHelp"
                :title="$t('pageCertificates.modal.certificateTypeHelp')"
                class="ml-1"
              />
            </dt>
            <dd data-test-id="modalUploadCertificate-value-certificateType">
              {{ certificate.certificate }}
            </dd>
          </dl>
        </template>

        <!-- Add new Certificate type -->
        <template v-else>
          <b-form-group
            class="upload-cert-form-group"
            data-test-id="modalUploadCertificate-group-certificateType"
          >
            <template #label>
              <span
                class="d-flex align-items-center"
                data-test-id="modalUploadCertificate-label-certificateType"
              >
                {{ $t('pageCertificates.modal.certificateType') }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  data-test-id="modalUploadCertificate-icon-certificateTypeHelp"
                  :title="$t('pageCertificates.modal.certificateTypeHelp')"
                  class="ml-1"
                />
              </span>
            </template>
            <b-form-select
              id="certificate-type"
              v-model="form.certificateType"
              data-test-id="modalUploadCertificate-select-certificateType"
              :options="certificateOptions"
              :state="getValidationState($v.form.certificateType)"
              class="upload-cert-select"
              @input="$v.form.certificateType.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="modalUploadCertificate-text-certificateTypeInvalid"
            >
              <template v-if="!$v.form.certificateType.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </template>

        <b-form-group
          class="upload-cert-form-group"
          data-test-id="modalUploadCertificate-group-certificateFile"
        >
          <template #label>
            <span
              class="d-flex align-items-center"
              data-test-id="modalUploadCertificate-label-certificateFile"
            >
              {{ $t('pageCertificates.modal.certificateFile') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="modalUploadCertificate-icon-certificateFileHelp"
                :title="$t('pageCertificates.modal.certificateFileHelp')"
                class="ml-1"
              />
            </span>
          </template>

          <!-- Custom RADIUS-style file upload -->
          <div class="radius-style-file-upload">
            <div class="file-input-container">
              <input
                id="certificate-file"
                ref="certificateFile"
                data-test-id="modalUploadCertificate-input-certificateFile"
                type="file"
                accept=".pem"
                class="file-input-hidden"
                @change="handleFileSelect"
              />
              <div class="file-display">
                <div
                  class="file-label"
                  data-test-id="modalUploadCertificate-value-fileName"
                >
                  {{ form.file ? form.file.name : 'Choose File' }}
                </div>
                <b-button
                  data-test-id="modalUploadCertificate-button-refs"
                  variant="primary"
                  @click="$refs.certificateFile.click()"
                >
                  Browse
                </b-button>
              </div>
            </div>
            <div
              v-if="getValidationState($v.form.file) === false"
              class="invalid-feedback"
              data-test-id="modalUploadCertificate-text-certificateFileInvalid"
            >
              {{ $t('global.form.required') }}
            </div>
          </div>
        </b-form-group>
      </div>
    </b-form>
    <template #modal-ok>
      <template v-if="certificate">
        <icon-replace />
        {{ $t('global.action.replace') }}
      </template>
      <template v-else>
        <icon-add />
        {{ $t('global.action.add') }}
      </template>
    </template>
    <template #modal-cancel>
      <icon-cancel />
      {{ $t('global.action.cancel') }}
    </template>
  </b-modal>
</template>

<script>
import { required, requiredIf } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';

import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconReplace from '@carbon/icons-vue/es/renew/20';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';

import './Certificates.scss';

export default {
  components: { IconAdd, IconReplace, IconCancel },
  mixins: [VuelidateMixin],
  props: {
    certificate: {
      type: Object,
      default: null,
      validator: (prop) => {
        if (prop === null) return true;
        return (
          Object.prototype.hasOwnProperty.call(prop, 'type') &&
          Object.prototype.hasOwnProperty.call(prop, 'certificate')
        );
      },
    },
  },
  data() {
    return {
      form: {
        certificateType: null,
        file: null,
      },
      showHelp: false,
    };
  },
  computed: {
    certificateTypes() {
      return this.$store.getters['certificates/availableUploadTypes'];
    },
    certificateOptions() {
      return this.certificateTypes.map(({ type, label }) => {
        return {
          text: label,
          value: type,
        };
      });
    },
  },
  watch: {
    certificateOptions: function (options) {
      if (options.length) {
        this.form.certificateType = options[0].value;
      }
    },
  },
  validations() {
    return {
      form: {
        certificateType: {
          required: requiredIf(function () {
            return !this.certificate;
          }),
        },
        file: {
          required,
        },
      },
    };
  },
  methods: {
    handleFileSelect(event) {
      const file = event.target.files[0];
      this.form.file = file;
      this.$v.form.file.$touch();
    },
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$emit('ok', {
        addNew: !this.certificate,
        file: this.form.file,
        location: this.certificate ? this.certificate.location : null,
        type: this.certificate
          ? this.certificate.type
          : this.form.certificateType,
      });
      this.closeModal();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.form.certificateType = this.certificateOptions.length
        ? this.certificateOptions[0].value
        : null;
      this.form.file = null;
      this.$v.$reset();
    },
    onOk(bvModalEvt) {
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
  },
};
</script>
