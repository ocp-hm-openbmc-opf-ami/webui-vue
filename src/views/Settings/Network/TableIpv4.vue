<template>
  <div>
    <!-- Warning Alert -->
    <b-alert
      v-if="enableIpv4InterfaceChecking"
      data-test-id="tableIpv4-alert-ipv4ipv6StatusInfo"
      show
      variant="warning"
      class="mb-3"
    >
      {{ $t('pageNetwork.ipv4ipv6statusinfo') }}
    </b-alert>

    <!-- IPv4 Configuration Options -->
    <b-row class="mb-4">
      <b-col md="4">
        <dl>
          <dt data-test-id="tableIpv4-label-useDomainName">
            {{ $t('pageNetwork.useDomainName') }}
            <b-icon-question-circle
              v-if="showFieldHelp"
              v-b-tooltip.hover
              data-test-id="tableIpv4-icon-useDomainNameHelp"
              class="ml-1"
              :title="$t('pageNetwork.modal.useDomainNameHelp')"
            />
          </dt>
          <dd data-test-id="tableIpv4-value-useDomainName">
            <b-form-checkbox
              v-model="useDomainNameState"
              data-test-id="DHCPv4-switch-useDomainName"
              switch
              :disabled="
                interfaceId === 'hostusb0' ||
                !ipv4SettingsStatus ||
                isButtonDisable
              "
              @change="changeDhcpv4DomainNameState"
            >
              <span
                v-if="useDomainNameState"
                data-test-id="tableIpv4-status-useDomainNameEnabled"
              >
                {{ $t('global.status.enabled') }}
              </span>
              <span
                v-else
                data-test-id="tableIpv4-status-useDomainNameDisabled"
                >{{ $t('global.status.disabled') }}</span
              >
            </b-form-checkbox>
          </dd>
        </dl>
      </b-col>
      <b-col md="4">
        <dl>
          <dt data-test-id="tableIpv4-label-useDns">
            {{ $t('pageNetwork.useDns') }}
            <b-icon-question-circle
              v-if="showFieldHelp"
              v-b-tooltip.hover
              data-test-id="tableIpv4-icon-useDnsHelp"
              class="ml-1"
              :title="$t('pageNetwork.modal.useDnsHelp')"
            />
          </dt>
          <dd data-test-id="tableIpv4-value-useDns">
            <b-form-checkbox
              v-model="useDnsState"
              data-test-id="DHCPv4-switch-useDns"
              switch
              :disabled="
                interfaceId === 'hostusb0' ||
                !ipv4SettingsStatus ||
                isButtonDisable
              "
              @change="changeDhcpv4DnsState"
            >
              <span
                v-if="useDnsState"
                data-test-id="tableIpv4-status-useDnsEnabled"
              >
                {{ $t('global.status.enabled') }}
              </span>
              <span v-else data-test-id="tableIpv4-status-useDnsDisabled">{{
                $t('global.status.disabled')
              }}</span>
            </b-form-checkbox>
          </dd>
        </dl>
      </b-col>
      <b-col md="4">
        <dl>
          <dt data-test-id="tableIpv4-label-useNtp">
            {{ $t('pageNetwork.useNtp') }}
            <b-icon-question-circle
              v-if="showFieldHelp"
              v-b-tooltip.hover
              data-test-id="tableIpv4-icon-useNtpHelp"
              class="ml-1"
              :title="$t('pageNetwork.modal.useNtpHelp')"
            />
          </dt>
          <dd data-test-id="tableIpv4-value-useNtp">
            <b-form-checkbox
              v-model="useNtpState"
              data-test-id="DHCPv4-switch-useNtp"
              switch
              :disabled="
                interfaceId === 'hostusb0' ||
                !ipv4SettingsStatus ||
                isButtonDisable
              "
              @change="changeDhcpv4NtpState"
            >
              <span
                v-if="useNtpState"
                data-test-id="tableIpv4-status-useNtpEnabled"
              >
                {{ $t('global.status.enabled') }}
              </span>
              <span v-else data-test-id="tableIpv4-status-useNtpDisabled">{{
                $t('global.status.disabled')
              }}</span>
            </b-form-checkbox>
          </dd>
        </dl>
      </b-col>
    </b-row>

    <!-- IPv4 Addresses Section -->
    <div class="mt-4">
      <b-row class="mb-3">
        <b-col>
          <h5 class="mb-0" data-test-id="tableIpv4-title-ipv4Addresses">
            {{ $t('pageNetwork.ipv4Addresses') }}
          </h5>
        </b-col>
        <b-col class="text-right" md="auto">
          <b-form-checkbox
            v-model="globalNetworkSettings[tabIndex].ipv4DhcpEnabled"
            data-test-id="tableIpv4-checkbox-ipv4DhcpEnabled"
            switch
            :disabled="
              interfaceId === 'hostusb0' ||
              !ipv4SettingsStatus ||
              isButtonDisable
            "
            @change="changeDhcpIpv4State"
          >
            <span data-test-id="tableIpv4-label-dhcp">
              {{ $t('pageNetwork.dhcp') }}
            </span>
          </b-form-checkbox>
        </b-col>
      </b-row>

      <!-- IPv4 Table -->
      <b-table
        data-test-id="tableIpv4-table-ipv4"
        responsive="md"
        hover
        :fields="ipv4TableFields"
        :items="form.ipv4TableItems"
        :empty-text="$t('global.table.emptyMessage')"
        class="mb-0"
        show-empty
      >
        <template #cell(actions)="{ item, index }">
          <table-row-action
            v-for="(action, actionIndex) in item.actions"
            :key="actionIndex"
            :data-test-id="`tableIpv4-button-${action.value}Row-${index}`"
            :value="action.value"
            :title="action.title"
            :enabled="action.enabled && ipv4SettingsStatus"
            @click-table-action="editIpv4TableRow(index)"
          >
            <template #icon>
              <icon-edit v-if="action.value === 'edit'" />
            </template>
          </table-row-action>
        </template>
      </b-table>
    </div>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconEdit from '@carbon/icons-vue/es/edit/20';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import TableRowAction from '@/components/Global/TableRowAction';
import { mapState } from 'vuex';

export default {
  name: 'Ipv4Table',
  components: {
    IconEdit,
    TableRowAction,
  },
  mixins: [BVToastMixin, LoadingBarMixin],
  props: {
    tabIndex: {
      type: Number,
      default: 0,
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
      networkOverlay: false,
      ipv4BtnDisable: false,
      form: {
        ipv4TableItems: [],
      },
      actions: [
        {
          value: 'edit',
          title: this.$t('global.action.edit'),
        },
      ],
      ipv4TableFields: [
        {
          key: 'Address',
          label: this.$t('pageNetwork.table.ipAddress'),
        },
        {
          key: 'Gateway',
          label: this.$t('pageNetwork.table.gateway'),
        },
        {
          key: 'SubnetMask',
          label: this.$t('pageNetwork.table.subnet'),
        },
        {
          key: 'AddressOrigin',
          label: this.$t('pageNetwork.table.addressOrigin'),
        },
        { key: 'actions', label: '', tdClass: 'text-right' },
      ],
      interfaceId: this.$store.getters['network/selectedInterfaceId'],
      enableIpv4Network: true,
      enableIpv4InterfaceChecking: false,
    };
  },
  computed: {
    ...mapState('network', [
      'ethernetData',
      'globalNetworkSettings',
      'selectedInterfaceId',
    ]),
    useDomainNameState: {
      get() {
        return this.$store.getters['network/globalNetworkSettings'][
          this.tabIndex
        ].dhcpv4.useDomainNameEnabled;
      },
      set(newValue) {
        this.$store.commit('network/setDhcpDomainNameState', {
          value: newValue,
          protocol: 'v4',
        });
      },
    },
    ipv4SettingsStatus() {
      return this.$store.getters['network/globalNetworkSettings'][this.tabIndex]
        .ipv4Status;
    },
    ipv6SettingsStatus() {
      return this.$store.getters['network/globalNetworkSettings'][this.tabIndex]
        .ipv6Status;
    },
    useDnsState: {
      get() {
        return this.$store.getters['network/globalNetworkSettings'][
          this.tabIndex
        ].dhcpv4.useDnsEnabled;
      },
      set(newValue) {
        this.$store.commit('network/setDhcpDnsState', {
          value: newValue,
          protocol: 'v4',
        });
      },
    },
    useNtpState: {
      get() {
        return this.$store.getters['network/globalNetworkSettings'][
          this.tabIndex
        ].dhcpv4.useNtpEnabled;
      },
      set(newValue) {
        this.$store.commit('network/setDhcpNtpState', {
          value: newValue,
          protocol: 'v4',
        });
      },
    },
    getOemAmiActions() {
      return this.ethernetData[this.tabIndex].Actions?.Oem ? true : false;
    },
  },
  watch: {
    // Watch for change in tab index
    tabIndex() {
      this.getIpv4TableItems();
    },
    ethernetData() {
      this.getIpv4TableItems();
    },
    selectedInterfaceId: function (value) {
      this.interfaceId = value;
    },
  },
  created() {
    this.getIpv4TableItems();
  },
  methods: {
    getIpv4TableItems() {
      this.ipv4BtnDisable =
        this.ethernetData[this.tabIndex].IPv4StaticAddresses.length < 2 &&
        this.ethernetData[this.tabIndex].DHCPv4.DHCPEnabled == false
          ? false
          : true;
      const index = this.tabIndex;
      const addresses = this.ethernetData[index].IPv4Addresses || [];
      this.form.ipv4TableItems = addresses.filter((ipv4) => {
        if (ipv4.AddressOrigin !== 'IPv4LinkLocal') {
          return ipv4;
        }
      });
      this.form.ipv4TableItems = this.form.ipv4TableItems.map((ipv4) => {
        return {
          Address: ipv4.Address,
          SubnetMask: ipv4.SubnetMask,
          Gateway: ipv4.Gateway,
          AddressOrigin: ipv4.AddressOrigin,
          actions: [
            {
              value: 'edit',
              title: this.$t('pageNetwork.table.editIpv4'),
              enabled:
                (this.ethernetData[this.tabIndex].DHCPv4.DHCPEnabled == false
                  ? true
                  : false) && !this.isButtonDisable,
            },
          ],
        };
      });
      this.enableIpv4Network = this.ipv4SettingsStatus;
    },
    editIpv4TableRow(index) {
      this.$emit('ipv4TableData', this.form.ipv4TableItems);
      this.$emit('ipv4EditData', index);
      this.$bvModal.show('modal-add-ipv4');
    },
    initAddIpv4Address() {
      this.$emit('addIpv4');
      this.$emit('ipv4TableData', this.form.ipv4TableItems);
      this.$bvModal.show('modal-add-ipv4');
    },
    changeDhcpIpv4State(dhcpEnable) {
      if (dhcpEnable) {
        this.$bvModal
          .msgBoxConfirm(this.$tc('pageNetwork.modal.confirmMessage'), {
            title: this.$tc('pageNetwork.modal.confirmTitle'),
            okTitle: this.$t('global.action.ok'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          })
          .then((addConfirmed) => {
            if (addConfirmed) {
              const data = { dhcpEnable: dhcpEnable, index: this.tabIndex };
              this.$store.commit('network/setIpv4Dhcp', data);
              this.$store
                .dispatch('network/saveIpv4Dhcp', true)
                .then((message) => {
                  this.successToast(message);
                  this.$bvModal
                    .msgBoxOk(
                      this.$tc('pageNetwork.modal.informationMessage'),
                      {
                        title: this.$tc('pageNetwork.modal.informatiomTitle'),
                      },
                    )
                    .then((addConfirmed) => {
                      if (addConfirmed) {
                        this.$emit('networkOverlay', true);
                        setTimeout(() => {
                          this.$store.dispatch(
                            'authentication/customizedResetLogout',
                          );
                          window.location.reload();
                        }, 2000); // wait to load the session
                      }
                    });
                })
                .catch(({ message }) => this.errorToast(message));
            } else {
              const data = { dhcpEnable: !dhcpEnable, index: this.tabIndex };
              this.$store.commit('network/setIpv4Dhcp', data);
            }
          });
      } else {
        const data = { dhcpEnable: !dhcpEnable, index: this.tabIndex };
        this.$store.commit('network/setIpv4Dhcp', data);
        if (this.ethernetData[this.tabIndex].IPv4StaticAddresses.length < 2) {
          this.$bvModal.show('modal-add-ipv4');
        } else {
          this.$bvModal.msgBoxOk(
            this.$tc('pageNetwork.modal.ipv4Confirmation'),
            {
              title: this.$tc('pageNetwork.modal.confirm'),
            },
          );
          const data = { dhcpEnable: dhcpEnable, index: this.tabIndex };
          this.$store.commit('network/setIpv4Dhcp', data);
          this.form.ipv4TableItems.forEach((element) => {
            if (this.ipv4SettingsStatus) {
              element.actions = [
                {
                  value: 'edit',
                  title: this.$t('pageNetwork.table.editIpv4'),
                  enabled: true,
                },
              ];
            }
          });
        }
      }
    },
    changeDhcpv4DomainNameState(state) {
      this.$store
        .dispatch('network/saveDhcpv4DomainNameState', state)
        .then((success) => {
          this.successToast(success);
        })
        .catch(({ message }) => this.errorToast(message));
    },
    changeDhcpv4DnsState(state) {
      this.$store
        .dispatch('network/saveDhcpv4DnsState', state)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message));
    },
    changeDhcpv4NtpState(state) {
      this.$store
        .dispatch('network/saveDhcpv4NtpState', state)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message));
    },
    ipv4StatusUpdate(state) {
      const IPv4IPv4Configuration = {
        IPv4Enable: state,
      };
      if (this.ipv6SettingsStatus || state) {
        this.$bvModal
          .msgBoxConfirm(this.$t('pageNetwork.modal.confirmMsg'), {
            title: this.$tc('pageNetwork.ipv4'),
            okTitle: this.$tc('global.action.ok'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          })
          .then((saveConfirmed) => {
            if (saveConfirmed) {
              this.startLoader();
              this.$store
                .dispatch(
                  'network/networkIpv4Ipv6Status',
                  IPv4IPv4Configuration,
                )
                .then(() => {
                  this.successToast(
                    this.$t('pageNetwork.toast.ipv4StatusUpdated'),
                  );
                  setTimeout(() => {
                    this.$store.dispatch(
                      'authentication/customizedResetLogout',
                    );
                    window.location.reload();
                  }, 2000); // wait to load the session
                })
                .catch(({ message }) => this.errorToast(message));
            } else {
              this.enableIpv4Network = !this.enableIpv4Network;
              this.$emit('revertIpv4Toggle');
            }
          });
      } else {
        this.enableIpv4Network = !this.enableIpv4Network;
        this.$emit('revertIpv4Toggle');
        this.enableIpv4InterfaceChecking = true;
        setTimeout(() => {
          this.enableIpv4InterfaceChecking = false;
        }, 3000); // Show selected Network interface options Ipv6 Ipv4 enable/disable information for 3 seconds.
      }
    },
  },
};
</script>
<style lang="scss">
.network_header_block {
  h2 {
    display: inline-block;
  }
}
.network_header_enable {
  display: inline-block !important;
  margin-left: 10px;
}
.inline_block_element {
  display: inline-block;
}
</style>
