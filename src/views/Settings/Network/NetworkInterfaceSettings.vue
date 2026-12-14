<template>
  <div>
    <b-row>
      <b-col md="6">
        <dl>
          <dt data-test-id="networkInterfaceSettings-label-fqdn">
            {{ $t('pageNetwork.fqdn') }}
            <b-icon-question-circle
              v-if="showFieldHelp"
              v-b-tooltip.hover
              data-test-id="networkInterfaceSettings-icon-fqdnHelp"
              class="ml-1"
              :title="$t('pageNetwork.modal.fqdnHelp')"
            />
          </dt>
          <dd data-test-id="networkInterfaceSettings-value-fqdn">
            {{ dataFormatter(fqdn) }}
          </dd>
        </dl>
      </b-col>
      <b-col md="6">
        <dl class="text-nowrap">
          <dt data-test-id="networkInterfaceSettings-label-macAddress">
            {{ $t('pageNetwork.macAddress') }}
            <b-button
              data-test-id="networkInterfaceSettings-button-initMacAddressModal"
              variant="link"
              class="p-1"
              :disabled="
                interfaceId === 'hostusb0' ||
                !lanInterfaceStatus ||
                isButtonDisable
              "
              @click="initMacAddressModal()"
            >
              <icon-edit :title="$t('pageNetwork.modal.editMacAddressTitle')" />
            </b-button>
            <b-icon-question-circle
              v-if="showFieldHelp"
              v-b-tooltip.hover
              data-test-id="networkInterfaceSettings-icon-macAddressHelp"
              class="ml-1"
              :title="$t('pageNetwork.modal.macAddressHelp')"
            />
          </dt>
          <dd data-test-id="networkInterfaceSettings-value-macAddress">
            {{ dataFormatter(ethernetData.MACAddress) }}
          </dd>
        </dl>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconEdit from '@carbon/icons-vue/es/edit/16';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { mapState } from 'vuex';

export default {
  name: 'Ipv4Table',
  components: {
    IconEdit,
  },
  mixins: [BVToastMixin, DataFormatterMixin],
  props: {
    tabIndex: {
      type: Number,
      default: 0,
    },
    lanInterfaceStatus: {
      type: Boolean,
      default: true,
    },
    isButtonDisable: {
      required: true,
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
      selectedInterface: '',
      linkStatus: '',
      linkSpeed: '',
      fqdn: '',
      macAddress: '',
      interfaceId: this.$store.getters['network/selectedInterfaceId'],
    };
  },
  computed: {
    ...mapState('network', ['selectedInterfaceId']),
    ethernetData() {
      return this.$store.getters['network/ethernetData'][this.tabIndex];
    },
  },
  watch: {
    // Watch for change in tab index
    tabIndex() {
      this.getSettings();
    },
    selectedInterfaceId: function (value) {
      this.interfaceId = value;
    },
  },
  created() {
    this.getSettings();
  },
  methods: {
    getSettings() {
      this.selectedInterface = this.tabIndex;
      this.linkStatus = this.ethernetData.LinkStatus;
      // Display "Unknown" when AutoNeg is true and SpeedMbps is 65535
      if (
        this.ethernetData?.AutoNeg &&
        this.ethernetData?.SpeedMbps === 65535
      ) {
        this.linkSpeed = this.$t('global.status.unknown');
      } else {
        this.linkSpeed = this.ethernetData.SpeedMbps;
      }
      this.fqdn = this.ethernetData.FQDN;
      this.macAddress = this.ethernetData.MACAddress;
    },
    initMacAddressModal() {
      this.$bvModal.show('modal-mac-address');
      this.$parent.currentMacAddress = this.ethernetData.MACAddress;
    },
  },
};
</script>
