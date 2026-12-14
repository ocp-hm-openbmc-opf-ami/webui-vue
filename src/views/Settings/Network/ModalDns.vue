<template>
  <b-modal
    id="modal-dns"
    ref="modal"
    data-test-id="modalDns-modal-dns"
    :title="$t('pageNetwork.table.addDnsAddress')"
    @hidden="resetForm"
  >
    <b-alert
      v-if="bothDnsEnabled"
      show
      variant="warning"
      data-test-id="modalDns-alert-staticDnsRestricted"
    >
      {{ restrictionMessage }}
    </b-alert>
    <b-form id="form-dns" @submit.prevent="handleSubmit">
      <b-row>
        <b-col sm="6">
          <b-form-group
            data-test-id="modalDns-label-staticDns"
            :label="$t('pageNetwork.modal.staticDns')"
            label-for="staticDns"
          >
            <b-form-input
              id="staticDns"
              v-model="form.staticDns"
              data-test-id="modalDns-input-staticDns"
              type="text"
              :disabled="bothDnsEnabled"
              :state="getValidationState($v.form.staticDns)"
              @input="$v.form.staticDns.$touch()"
            />
            <b-form-invalid-feedback
              role="alert"
              data-test-id="modalDns-alert-staticDnsInvalid"
            >
              <template v-if="!$v.form.staticDns.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
              <template
                v-if="$v.form.staticDns.required && !$v.form.staticDns.pattern"
              >
                {{ $t('global.form.invalidFormat') }}
              </template>
              <template
                v-if="
                  $v.form.staticDns.required &&
                  $v.form.staticDns.pattern &&
                  !$v.form.staticDns.allowedVersion
                "
              >
                {{ restrictionMessage }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>
    </b-form>
    <template #modal-footer="{ cancel }">
      <b-button
        data-test-id="modalDns-button-cancel"
        variant="secondary"
        @click="cancel()"
      >
        <icon-cancel />
        {{ $t('global.action.cancel') }}
      </b-button>
      <b-button
        data-test-id="modalDns-button-submit"
        form="form-dns"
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
import { mapState } from 'vuex';

export default {
  components: {
    IconCancel,
    IconAdd,
  },
  mixins: [VuelidateMixin],
  props: {
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        staticDns: null,
      },
    };
  },
  computed: {
    ...mapState('network', ['ethernetData', 'selectedInterfaceId']),
    selectedInterface() {
      return this.ethernetData.find(
        (item) => item.Id === this.selectedInterfaceId,
      );
    },
    ipv4DnsEnabled() {
      return Boolean(this.selectedInterface?.DHCPv4?.UseDNSServers);
    },
    ipv6DnsEnabled() {
      return Boolean(this.selectedInterface?.DHCPv6?.UseDNSServers);
    },
    bothDnsEnabled() {
      return this.ipv4DnsEnabled && this.ipv6DnsEnabled;
    },
    restrictionMessage() {
      if (this.bothDnsEnabled) {
        return this.$t('pageNetwork.modal.staticDnsNotAllowed');
      }
      if (this.ipv4DnsEnabled) {
        return this.$t('pageNetwork.modal.ipv4StaticDnsNotAllowed');
      }
      if (this.ipv6DnsEnabled) {
        return this.$t('pageNetwork.modal.ipv6StaticDnsNotAllowed');
      }
      return '';
    },
    isAddDisabled() {
      return this.bothDnsEnabled || (this.$v.$anyDirty && this.$v.$invalid);
    },
  },
  validations() {
    return {
      form: {
        staticDns: {
          required,
          pattern: function (val) {
            return this.ipStartValidation(val);
          },
          allowedVersion: function (val) {
            if (!val || this.bothDnsEnabled) return !this.bothDnsEnabled;
            if (this.ipv4DnsEnabled) return !String(val).includes('.');
            if (this.ipv6DnsEnabled) return !String(val).includes(':');
            return true;
          },
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.bothDnsEnabled || this.$v.$invalid) return;
      this.$emit('ok', [this.form.staticDns]);
      this.closeModal();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.form.staticDns = null;
      this.$v.$reset();
      this.$emit('hidden');
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
    ipStartValidation(value) {
      if (
        (!/((^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$)|(^((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?$))/.test(
          value,
        ) ||
          /^localhost$|^127(?:\.[0-9]+){0,2}\.[0-9]+$|^(?:0*\\:)*?:?0*1$/.test(
            value,
          ) ||
          String(value).charAt(0) == '0' ||
          '#255.255.255.0#0.24.56.4#255.255.255.255#'.indexOf(
            '#' + value + '#',
          ) > -1 ||
          value.trim() == '::') &&
        !/^(?=.{1,254}$)((?=[a-z0-9-]{1 ,63}\.)(xn--+)?[a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,63}$/i.test(
          value,
        )
      ) {
        return false;
      } else {
        return true;
      }
    },
  },
};
</script>
