<template>
  <b-modal
    id="modal-confirmation"
    ref="modal"
    data-test-id="dumpsModalConfirmation-modal-initiateSystemDump"
    :title="$t('pageDumps.modal.initiateSystemDump')"
    @hidden="resetForm"
  >
    <p data-test-id="dumpsModalConfirmation-text-initiateSystemDumpMessage1">
      <strong>
        {{ $t('pageDumps.modal.initiateSystemDumpMessage1') }}
      </strong>
    </p>
    <p data-test-id="dumpsModalConfirmation-text-initiateSystemDumpMessage2">
      {{ $t('pageDumps.modal.initiateSystemDumpMessage2') }}
    </p>
    <p data-test-id="dumpsModalConfirmation-text-initiateSystemDumpMessage3">
      <status-icon status="danger" />
      {{ $t('pageDumps.modal.initiateSystemDumpMessage3') }}
    </p>
    <b-form-checkbox
      v-model="confirmed"
      data-test-id="dumpsModalConfirmation-checkbox-confirmed"
      @input="$v.confirmed.$touch()"
    >
      {{ $t('pageDumps.modal.initiateSystemDumpMessage4') }}
    </b-form-checkbox>
    <b-form-invalid-feedback
      data-test-id="dumpsModalConfirmation-text-confirmedRequired"
      :state="getValidationState($v.confirmed)"
      role="alert"
    >
      {{ $t('global.form.required') }}
    </b-form-invalid-feedback>
    <template #modal-footer="{ cancel }">
      <b-button
        data-test-id="dumpsModalConfirmation-button-cancel"
        variant="secondary"
        @click="cancel()"
      >
        <icon-cancel />
        {{ $t('global.action.cancel') }}
      </b-button>
      <b-button
        data-test-id="dumpsModalConfirmation-button-handleSubmit"
        variant="danger"
        @click="handleSubmit"
      >
        {{ $t('pageDumps.form.initiateDump') }}
      </b-button>
    </template>
  </b-modal>
</template>

<script>
import StatusIcon from '@/components/Global/StatusIcon';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
export default {
  components: { StatusIcon, IconCancel },
  mixins: [VuelidateMixin],
  data() {
    return {
      confirmed: false,
    };
  },
  validations: {
    confirmed: {
      mustBeTrue: (value) => value === true,
    },
  },
  methods: {
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$emit('ok');
      this.closeModal();
    },
    resetForm() {
      this.confirmed = false;
      this.$v.$reset();
    },
  },
};
</script>
