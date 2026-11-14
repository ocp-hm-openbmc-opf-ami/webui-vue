<template>
  <b-modal
    id="modal-add-ipv4"
    ref="modal"
    data-test-id="modalIpv4-modal-addIpv4"
    :title="$t('pageNetwork.table.addIpv4Address')"
    modal-class="ipv4-modal"
    @hidden="resetForm"
  >
    <div class="ipv4-form-container">
      <b-form id="form-ipv4" @submit.prevent="handleSubmit">
        <div class="ipv4-section">
          <div
            class="ipv4-section-title"
            data-test-id="modalIpv4-title-ipv4Configuration"
          >
            <icon-network />
            {{ $t('pageNetwork.modal.ipv4Configuration') }}
          </div>
          <div class="ipv4-row">
            <div class="ipv4-col">
              <label
                for="ipAddress"
                class="d-flex align-items-center"
                data-test-id="modalIpv4-label-ipAddress"
              >
                {{ $t('pageNetwork.modal.ipAddress') }}
                <b-icon-question-circle
                  v-if="showFieldHelp"
                  v-b-tooltip.hover
                  data-test-id="modalIpv4-icon-ipAddressHelp"
                  :title="$t('pageNetwork.modal.ipAddressHelp')"
                  class="ml-1 align-middle help-icon"
                />
              </label>
              <b-form-input
                id="ipAddress"
                v-model="form.ipAddress"
                data-test-id="modalIpv4-input-ipAddress"
                type="text"
                :state="getValidationState($v.form.ipAddress)"
                @input="$v.form.ipAddress.$touch()"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="modalIpv4-alert-ipAddressInvalid"
              >
                <template v-if="!$v.form.ipAddress.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template
                  v-if="
                    $v.form.ipAddress.required && !$v.form.ipAddress.pattern
                  "
                >
                  {{ $t('global.form.invalidFormat') }}
                </template>
              </b-form-invalid-feedback>
            </div>
            <div class="ipv4-col">
              <label
                for="gateway"
                class="d-flex align-items-center"
                data-test-id="modalIpv4-label-gateway"
              >
                {{ $t('pageNetwork.modal.gateway') }}
                <b-icon-question-circle
                  v-if="showFieldHelp"
                  v-b-tooltip.hover
                  data-test-id="modalIpv4-icon-gatewayHelp"
                  :title="$t('pageNetwork.modal.gatewayHelp')"
                  class="ml-1 align-middle help-icon"
                />
              </label>
              <b-form-input
                id="gateway"
                v-model="form.gateway"
                data-test-id="modalIpv4-input-gateway"
                type="text"
                :state="getValidationState($v.form.gateway)"
                @input="$v.form.gateway.$touch()"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="modalIpv4-alert-gatewayInvalid"
              >
                <template v-if="!$v.form.gateway.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template
                  v-if="$v.form.gateway.required && !$v.form.gateway.ipAddress"
                >
                  {{ $t('global.form.invalidFormat') }}
                </template>
              </b-form-invalid-feedback>
            </div>
            <div class="ipv4-col">
              <label
                for="subnetMask"
                class="d-flex align-items-center"
                data-test-id="modalIpv4-label-subnetMask"
              >
                {{ $t('pageNetwork.modal.subnetMask') }}
                <b-icon-question-circle
                  v-if="showFieldHelp"
                  v-b-tooltip.hover
                  data-test-id="modalIpv4-icon-subnetMaskHelp"
                  :title="$t('pageNetwork.modal.subnetMaskHelp')"
                  class="ml-1 align-middle help-icon"
                />
              </label>
              <b-form-input
                id="subnetMask"
                v-model="form.subnetMask"
                data-test-id="modalIpv4-input-subnetMask"
                type="text"
                :state="getValidationState($v.form.subnetMask)"
                @input="$v.form.subnetMask.$touch()"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="modalIpv4-alert-subnetMaskInvalid"
              >
                <template v-if="!$v.form.subnetMask.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template
                  v-if="
                    $v.form.subnetMask.required && !$v.form.subnetMask.ipAddress
                  "
                >
                  {{ $t('global.form.invalidFormat') }}
                </template>
              </b-form-invalid-feedback>
            </div>
          </div>
        </div>
      </b-form>
    </div>
    <template #modal-footer="{ cancel }">
      <b-button
        data-test-id="modalIpv4-button-cancel"
        variant="secondary"
        @click="cancel()"
      >
        <icon-cancel />
        {{ $t('global.action.cancel') }}
      </b-button>
      <b-button
        data-test-id="modalIpv4-button-submit"
        form="form-ipv4"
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
import { required } from 'vuelidate/lib/validators';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';
export default {
  components: {
    IconCancel,
    IconAdd,
    IconNetwork,
  },
  mixins: [VuelidateMixin],
  props: {
    defaultGateway: {
      type: String,
      default: '',
    },
    ipv4Data: {
      type: Object,
      default: () => {},
    },
    addIpv4: {
      type: Boolean,
      default: false,
    },
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        ipAddress: '',
        gateway: '',
        subnetMask: '',
      },
      isAddIpv4: false,
    };
  },
  computed: {
    isAddDisabled() {
      return this.$v.$anyDirty && this.$v.$invalid;
    },
  },
  watch: {
    defaultGateway() {
      this.form.gateway = this.defaultGateway;
    },
    addIpv4() {
      this.isAddIpv4 = this.addIpv4;
      if (this.isAddIpv4) {
        this.form.ipAddress = null;
        this.form.gateway = null;
        this.form.subnetMask = null;
      }
    },
    ipv4Data() {
      this.form.ipAddress = this.ipv4Data?.Address;
      this.form.gateway = this.ipv4Data?.Gateway;
      this.form.subnetMask = this.ipv4Data?.SubnetMask;
    },
  },
  validations() {
    return {
      form: {
        ipAddress: {
          required,
          pattern: function (val) {
            return this.ipv4addressValidation(val);
          },
        },
        gateway: {
          required,
          pattern: function (val) {
            return this.ipv4gatewayValidation(val);
          },
        },
        subnetMask: {
          required,
          pattern: function (val) {
            return this.ipv4subnetValidation(val);
          },
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$bvModal
        .msgBoxConfirm(this.$tc('pageNetwork.modal.confirmMessage'), {
          title: this.$tc('pageNetwork.modal.confirmTitle'),
          okTitle: this.$t('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((addConfirmed) => {
          if (addConfirmed) {
            this.$emit('ok', {
              Address: this.form.ipAddress,
              Gateway: this.form.gateway,
              SubnetMask: this.form.subnetMask,
            });
            this.closeModal();
          }
        });
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      if (this.isAddIpv4) {
        this.form.ipAddress = null;
        this.form.gateway = null;
        this.form.subnetMask = null;
      } else {
        this.form.ipAddress = this.ipv4Data?.Address;
        this.form.gateway = this.ipv4Data?.Gateway;
        this.form.subnetMask = this.ipv4Data?.SubnetMask;
      }
      this.$v.$reset();
      this.$emit('hidden');
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
    ipv4addressValidation(value) {
      if (
        !/^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))$/.test(
          value,
        ) ||
        /^localhost$|^127(?:\.[0-9]+){0,2}\.[0-9]+$|^(?:0*\\:)*?:?0*1$/.test(
          value,
        ) ||
        (value != undefined &&
          value != null &&
          (String(value).charAt(0) == '0' ||
            '#255.255.255.0#0.24.56.4#255.255.255.255#'.indexOf(
              '#' + value + '#',
            ) > -1))
      ) {
        return false;
      } else {
        return true;
      }
    },
    ipv4subnetValidation(value) {
      if (
        !/^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))$/.test(
          value,
        ) ||
        (value != undefined && value != null && String(value).charAt(0) == '0')
      ) {
        return false;
      } else {
        return true;
      }
    },
    ipv4gatewayValidation(value) {
      if (
        !/^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))$/.test(
          value,
        ) ||
        (value != undefined && value != null && String(value).charAt(0) == '0')
      ) {
        return false;
      } else {
        return true;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
// IPv4 Modal Styling (inspired by Radius forms)
::v-deep .ipv4-modal .modal-dialog {
  max-width: 800px;
}

.ipv4-form-container {
  padding: 0;
}

.ipv4-section {
  margin-bottom: 1.5rem;

  .ipv4-section-title {
    display: flex;
    align-items: center;
    background: #4d6c82;
    color: #ffffff;
    font-size: 0.875rem;
    font-weight: 600;
    padding: 0.5rem 0.75rem;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    margin-bottom: 1rem;

    svg {
      width: 1rem;
      height: 1rem;
      margin-right: 0.375rem;
      fill: currentColor;
    }
  }
}

.ipv4-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.ipv4-col {
  min-width: 0;

  label {
    font-weight: 800;
    font-size: 0.9rem;
    letter-spacing: 0.01em;
    color: #2d5c88;
    margin-bottom: 0.5rem;
    display: block;

    .help-icon {
      color: #6c757d;
      font-size: 0.8rem;
      cursor: help;
    }
  }

  input {
    width: 100%;
    height: 40px;
    padding: 0.5rem 0.75rem;
    font-size: 0.875rem;
    line-height: 1.5;
    color: #2d5c88;
    background-color: #fff;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    transition:
      border-color 0.15s ease-in-out,
      box-shadow 0.15s ease-in-out;

    &:focus {
      color: #2d5c88;
      background-color: #fff;
      border-color: #80bdff;
      outline: 0;
      box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    }

    &.is-invalid {
      border-color: #dc3545;
    }

    &.is-valid {
      border-color: #28a745;
    }
  }

  .invalid-feedback {
    color: #dc3545;
    font-size: 0.8rem;
    margin-top: 0.25rem;
  }
}

// Responsive design
@media (max-width: 768px) {
  .ipv4-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
