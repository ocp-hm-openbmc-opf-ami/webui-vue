<template>
  <b-modal
    id="modal-mac-address"
    ref="modal"
    data-test-id="modalMacAddress-modal-macAddress"
    :title="$t('pageNetwork.modal.editMacAddressTitle')"
    @hidden="resetForm"
  >
    <b-form id="mac-settings" @submit.prevent="handleSubmit">
      <b-row>
        <b-col sm="6">
          <b-form-group
            data-test-id="modalMacAddress-label-macAddress"
            :label="$t('pageNetwork.macAddress')"
            label-for="macAddress"
          >
            <b-form-input
              id="mac-address"
              v-model.trim="form.macAddress"
              data-test-id="network-input-macAddress"
              type="text"
              :state="getValidationState($v.form.macAddress)"
              @change="$v.form.macAddress.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="modalMacAddress-alert-macAddressInvalid"
            >
              <div v-if="!$v.form.macAddress.required">
                {{ $t('global.form.fieldRequired') }}
              </div>
              <div v-if="!$v.form.macAddress.macAddress">
                {{ $t('global.form.invalidFormat') }}
              </div>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>
    </b-form>
    <template #modal-footer="{ cancel }">
      <b-button
        data-test-id="modalMacAddress-button-cancel"
        variant="secondary"
        @click="cancel()"
      >
        <icon-cancel />
        {{ $t('global.action.cancel') }}
      </b-button>
      <b-button
        data-test-id="modalMacAddress-button-submit"
        form="mac-settings"
        type="submit"
        variant="primary"
        :disabled="isAddDisabled"
        @click="onOk"
      >
        <icon-add />
        {{ $t('global.action.add') }}
      </b-button>
    </template>
  </b-modal>
</template>

<script>
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { macAddress, required } from 'vuelidate/lib/validators';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';

export default {
  components: {
    IconCancel,
    IconAdd,
  },
  mixins: [VuelidateMixin],
  props: {
    macAddress: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      form: {
        macAddress: '',
      },
    };
  },
  computed: {
    isAddDisabled() {
      return this.$v.form.macAddress.$invalid;
    },
  },
  watch: {
    macAddress() {
      this.form.macAddress = this.macAddress;
    },
  },
  validations() {
    return {
      form: {
        macAddress: {
          required,
          macAddress: macAddress(),
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$emit('ok', { MACAddress: this.form.macAddress });
      this.closeModal();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.form.macAddress = this.macAddress;
      this.$v.$reset();
      this.$emit('hidden');
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
  },
};
</script>
