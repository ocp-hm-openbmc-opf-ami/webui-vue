<template>
  <div>
    <b-modal
      id="generate-csr"
      ref="modal"
      data-test-id="modalGenerateCsr-modal-generateCsr"
      size="lg"
      no-stacking
      dialog-class="modal-csr"
      content-class="modal-csr-content"
      @cancel="resetForm"
      @hidden="$v.$reset()"
    >
      <template #modal-title>
        <span
          class="section-title"
          data-test-id="modalGenerateCsr-title-generateCsr"
          >{{
            $t('pageCertificates.modal.generateACertificateSigningRequest')
          }}</span
        >
        <b-icon-question-circle
          v-b-tooltip.click
          data-test-id="modalGenerateCsr-icon-helpToggle"
          :title="$t('pageCertificates.helpToggle')"
          class="help-toggle-icon ml-2"
          style="cursor: pointer; vertical-align: middle"
          @click.stop="showHelp = !showHelp"
        />
      </template>
      <b-form
        id="generate-csr-form"
        novalidate
        data-test-id="modalGenerateCsr-container-generateCsrForm"
        @submit.prevent="handleSubmit"
      >
        <!-- Basic Information Section -->
        <div
          class="card-section"
          data-test-id="modalGenerateCsr-section-basicInformation"
        >
          <div
            class="section-title"
            data-test-id="modalGenerateCsr-title-basicInformation"
          >
            <icon-receipt />
            {{ $t('pageCertificates.modal.basicInformation') }}
          </div>
          <div class="card-body">
            <div class="form-row form-row-four-col">
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-certificateType">
                  {{ $t('pageCertificates.modal.certificateType') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-certificateTypeHelp"
                    :title="$t('pageCertificates.modal.certificateTypeHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-select
                  v-model="form.certificateType"
                  :options="certificateOptions"
                  :state="getValidationState($v.form.certificateType)"
                  data-test-id="modalGenerateCsr-select-certificateType"
                  @input="$v.form.certificateType.$touch()"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-certificateTypeInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-country">
                  {{ $t('pageCertificates.modal.country') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-countryHelp"
                    :title="$t('pageCertificates.modal.countryHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-select
                  v-model="form.country"
                  :options="countryOptions"
                  :state="getValidationState($v.form.country)"
                  data-test-id="modalGenerateCsr-select-country"
                  @input="$v.form.country.$touch()"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-countryInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-state">
                  {{ $t('pageCertificates.modal.state') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-stateHelp"
                    :title="$t('pageCertificates.modal.stateHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  v-model="form.state"
                  type="text"
                  :state="getValidationState($v.form.state)"
                  data-test-id="modalGenerateCsr-input-state"
                />
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-stateInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-city">
                  {{ $t('pageCertificates.modal.city') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-cityHelp"
                    :title="$t('pageCertificates.modal.cityHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  v-model="form.city"
                  type="text"
                  :state="getValidationState($v.form.city)"
                  data-test-id="modalGenerateCsr-input-city"
                />
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-cityInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Organization Details Section -->
        <div
          class="card-section"
          data-test-id="modalGenerateCsr-section-organizationDetails"
        >
          <div
            class="section-title"
            data-test-id="modalGenerateCsr-title-organizationDetails"
          >
            <icon-receipt />
            <!-- {{
              $t('pageCertificates.modal.organizationDetails') ||
              'Organization Details'
            }} -->
            Organization Details
          </div>
          <div class="card-body">
            <div class="form-row form-row-four-col">
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-companyName">
                  {{ $t('pageCertificates.modal.companyName') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-companyNameHelp"
                    :title="$t('pageCertificates.modal.companyNameHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  v-model="form.companyName"
                  type="text"
                  :state="getValidationState($v.form.companyName)"
                  data-test-id="modalGenerateCsr-input-companyName"
                />
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-companyNameInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-companyUnit">
                  {{ $t('pageCertificates.modal.companyUnit') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-companyUnitHelp"
                    :title="$t('pageCertificates.modal.companyUnitHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  v-model="form.companyUnit"
                  type="text"
                  :state="getValidationState($v.form.companyUnit)"
                  data-test-id="modalGenerateCsr-input-companyUnit"
                />
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-companyUnitInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-commonName">
                  {{ $t('pageCertificates.modal.commonName') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-commonNameHelp"
                    :title="$t('pageCertificates.modal.commonNameHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  v-model="form.commonName"
                  type="text"
                  :state="getValidationState($v.form.commonName)"
                  data-test-id="modalGenerateCsr-input-commonName"
                />
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-commonNameInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
            </div>
            <div class="form-row form-row-four-col">
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-challengePassword">
                  {{ $t('pageCertificates.modal.challengePassword') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-challengePasswordHelp"
                    :title="$t('pageCertificates.modal.challengePasswordHelp')"
                    class="ml-1"
                  />
                  <span
                    class="form-text"
                    data-test-id="modalGenerateCsr-text-challengePasswordOptional"
                  >
                    {{ $t('global.form.optional') }}
                  </span>
                </label>
                <b-form-input
                  v-model="form.challengePassword"
                  type="text"
                  data-test-id="modalGenerateCsr-input-challengePassword"
                />
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-contactPerson">
                  {{ $t('pageCertificates.modal.contactPerson') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-contactPersonHelp"
                    :title="$t('pageCertificates.modal.contactPersonHelp')"
                    class="ml-1"
                  />
                  <span
                    class="form-text"
                    data-test-id="modalGenerateCsr-text-contactPersonOptional"
                  >
                    {{ $t('global.form.optional') }}
                  </span>
                </label>
                <b-form-input
                  v-model="form.contactPerson"
                  type="text"
                  data-test-id="modalGenerateCsr-input-contactPerson"
                />
              </div>
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-emailAddress">
                  {{ $t('pageCertificates.modal.emailAddress') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-emailAddressHelp"
                    :title="$t('pageCertificates.modal.emailAddressHelp')"
                    class="ml-1"
                  />
                  <span
                    class="form-text"
                    data-test-id="modalGenerateCsr-text-emailAddressOptional"
                  >
                    {{ $t('global.form.optional') }}
                  </span>
                </label>
                <b-form-input
                  v-model="form.emailAddress"
                  type="text"
                  data-test-id="modalGenerateCsr-input-emailAddress"
                />
              </div>
              <div class="form-group" style="flex: 2">
                <label data-test-id="modalGenerateCsr-label-alternateName">
                  {{ $t('pageCertificates.modal.alternateName') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-alternateNameHelp"
                    :title="$t('pageCertificates.modal.alternateNameHelp')"
                    class="ml-1"
                  />
                  (
                  {{ $t('pageCertificates.modal.alternateNameHelperText') }}
                  )
                  {{ $t('global.form.optional') }}
                </label>
                <b-form-tags
                  v-model="form.alternateName"
                  :remove-on-delete="true"
                  :tag-pills="true"
                  input-id="alternate-name"
                  size="lg"
                  separator=" "
                  :input-attrs="{
                    'aria-describedby': 'alternate-name-help-block',
                  }"
                  :duplicate-tag-text="
                    $t('pageCertificates.modal.duplicateAlternateName')
                  "
                  placeholder=""
                  data-test-id="modalGenerateCsr-input-alternateName"
                >
                  <template #add-button-text>
                    <icon-add /> {{ $t('global.action.add') }}
                  </template>
                </b-form-tags>
              </div>
            </div>
          </div>
        </div>

        <!-- Private Key Section -->
        <div
          class="card-section"
          data-test-id="modalGenerateCsr-section-privateKey"
        >
          <div
            class="section-title"
            data-test-id="modalGenerateCsr-title-privateKey"
          >
            <icon-receipt />
            {{ $t('pageCertificates.modal.privateKey') || 'Private Key' }}
          </div>
          <div class="card-body">
            <div class="form-row form-row-four-col">
              <div class="form-group">
                <label data-test-id="modalGenerateCsr-label-keyPairAlgorithm">
                  {{ $t('pageCertificates.modal.keyPairAlgorithm') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-keyPairAlgorithmHelp"
                    :title="$t('pageCertificates.modal.keyPairAlgorithmHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-select
                  v-model="form.keyPairAlgorithm"
                  :options="keyPairAlgorithmOptions"
                  :state="getValidationState($v.form.keyPairAlgorithm)"
                  data-test-id="modalGenerateCsr-select-keyPairAlgorithm"
                  @input="$v.form.keyPairAlgorithm.$touch()"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-keyPairAlgorithmInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div v-if="form.keyPairAlgorithm === 'EC'" class="form-group">
                <label data-test-id="modalGenerateCsr-label-keyCurveId">
                  {{ $t('pageCertificates.modal.keyCurveId') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-keyCurveIdHelp"
                    :title="$t('pageCertificates.modal.keyCurveIdHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-select
                  v-model="form.keyCurveId"
                  :options="keyCurveIdOptions"
                  :state="getValidationState($v.form.keyCurveId)"
                  data-test-id="modalGenerateCsr-select-keyCurveId"
                  @input="$v.form.keyCurveId.$touch()"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-keyCurveIdInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
              <div v-if="form.keyPairAlgorithm === 'RSA'" class="form-group">
                <label data-test-id="modalGenerateCsr-label-keyBitLength">
                  {{ $t('pageCertificates.modal.keyBitLength') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalGenerateCsr-icon-keyBitLengthHelp"
                    :title="$t('pageCertificates.modal.keyBitLengthHelp')"
                    class="ml-1"
                  />
                </label>
                <b-form-select
                  v-model="form.keyBitLength"
                  :options="keyBitLengthOptions"
                  :state="getValidationState($v.form.keyBitLength)"
                  data-test-id="modalGenerateCsr-select-keyBitLength"
                  @input="$v.form.keyBitLength.$touch()"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalGenerateCsr-text-keyBitLengthInvalid"
                >
                  {{ $t('global.form.fieldRequired') }}
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>
      </b-form>
      <template #modal-footer="{ cancel }">
        <b-button
          data-test-id="modalGenerateCsr-button-cancel"
          variant="secondary"
          @click="cancel()"
        >
          <icon-cancel />
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          form="generate-csr-form"
          type="submit"
          variant="primary"
          data-test-id="modalGenerateCsr-button-ok"
          @click="onOkGenerateCsrModal"
        >
          <icon-generate />
          {{ $t('pageCertificates.generateCsr') }}
        </b-button>
      </template>
    </b-modal>
    <b-modal
      id="csr-string"
      data-test-id="modalGenerateCsr-modal-csrString"
      no-stacking
      size="lg"
      :title="$t('pageCertificates.modal.certificateSigningRequest')"
      dialog-class="modal-csr"
      content-class="modal-csr-content"
      @hidden="onHiddenCsrStringModal"
    >
      {{ csrString }}
      <template #modal-footer>
        <b-btn
          variant="secondary"
          data-test-id="modalGenerateCsr-button-copyCsrString"
          @click="copyCsrString"
        >
          <template v-if="csrStringCopied">
            <icon-checkmark />
            {{ $t('global.status.copied') }}
          </template>
          <template v-else>
            <icon-copy />
            {{ $t('global.action.copy') }}
          </template>
        </b-btn>
        <a
          :href="
            `data:application/json;charset=utf-8,` +
            encodeURIComponent(`${csrString}`)
          "
          download="certificate.csr"
          class="btn btn-primary"
          data-test-id="modalGenerateCsr-link-downloadCsr"
        >
          <icon-download />
          {{ $t('global.action.download') }}
        </a>
      </template>
    </b-modal>
  </div>
</template>

<script>
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconCheckmark from '@carbon/icons-vue/es/checkmark/20';

import { required, requiredIf } from 'vuelidate/lib/validators';

import { COUNTRY_LIST } from './CsrCountryCodes';
import { CERTIFICATE_TYPES } from '@/store/modules/SecurityAndAccess/CertificatesStore';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconGenerate from '@carbon/icons-vue/es/generate-pdf/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconCopy from '@carbon/icons-vue/es/copy/20';
export default {
  name: 'ModalGenerateCsr',
  components: {
    IconAdd,
    IconCheckmark,
    IconCancel,
    IconGenerate,
    IconDownload,
    IconCopy,
  },
  mixins: [BVToastMixin, VuelidateMixin],
  data() {
    return {
      showHelp: false,
      form: {
        certificateType: null,
        country: null,
        state: null,
        city: null,
        companyName: null,
        companyUnit: null,
        commonName: null,
        challengePassword: null,
        contactPerson: null,
        emailAddress: null,
        alternateName: [],
        keyPairAlgorithm: null,
        keyCurveId: null,
        keyBitLength: null,
      },
      certificateOptions: CERTIFICATE_TYPES.filter(
        (cert) => cert.type === 'HTTPS Certificate',
      ).map((cert) => ({
        text: cert.label,
        value: cert.type,
      })),
      countryOptions: COUNTRY_LIST.map((country) => ({
        text: country.label,
        value: country.code,
      })),
      keyPairAlgorithmOptions: ['EC', 'RSA'],
      keyCurveIdOptions: ['prime256v1', 'secp521r1', 'secp384r1'],
      keyBitLengthOptions: [2048],
      csrString: '',
      csrStringCopied: false,
    };
  },
  validations: {
    form: {
      certificateType: { required },
      country: { required },
      state: { required },
      city: { required },
      companyName: { required },
      companyUnit: { required },
      commonName: { required },
      challengePassword: {},
      contactPerson: {},
      emailAddress: {},
      alternateName: {},
      keyPairAlgorithm: { required },
      keyCurveId: {
        required: requiredIf(function (form) {
          return form.keyPairAlgorithm === 'EC';
        }),
      },
      keyBitLength: {
        required: requiredIf(function (form) {
          return form.keyPairAlgorithm === 'RSA';
        }),
      },
    },
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$store
        .dispatch('certificates/generateCsr', this.form)
        .then(({ data: { CSRString } }) => {
          this.csrString = CSRString;
          this.$bvModal.show('csr-string');
          this.$v.$reset();
        })
        .catch(({ message }) => this.errorToast(message));
    },
    resetForm() {
      for (let key of Object.keys(this.form)) {
        if (key === 'alternateName') {
          this.form[key] = [];
        } else {
          this.form[key] = null;
        }
      }
    },
    onOkGenerateCsrModal(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
    onHiddenCsrStringModal() {
      this.csrString = '';
      this.resetForm();
    },
    copyCsrString(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      navigator.clipboard.writeText(this.csrString).then(() => {
        // Show copied text for 5 seconds
        this.csrStringCopied = true;
        setTimeout(() => {
          this.csrStringCopied = false;
        }, 5000 /*5 seconds*/);
      });
    },
  },
};
</script>

<style lang="scss" src="./Certificates.scss"></style>
