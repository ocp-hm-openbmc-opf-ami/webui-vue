<template>
  <b-container fluid="xl">
    <div v-if="networkOverlay">
      <b-overlay :show="true" opacity="0.6" no-wrap fixed class="full-overlay">
        <template #overlay>
          <div></div>
        </template>
      </b-overlay>
    </div>

    <!-- Header Section (SNMP style) -->
    <div class="network-header" data-test-id="network-container-header">
      <div class="network-header-content">
        <div class="d-flex align-items-center">
          <h1 data-test-id="network-title-networkSettings">
            {{ $t('pageNetwork.networkSettings') }}
            <b-icon-question-circle
              v-b-tooltip.hover
              data-test-id="network-icon-helpToggle"
              :title="$t('pageCups.helpToggle')"
              class="help-toggle-icon ml-2"
              font-scale="1"
              @click.stop="toggleFieldHelp"
            />
          </h1>
        </div>
        <p
          class="header-description"
          data-test-id="network-text-networkConfigurationDesc"
        >
          {{ $t('pageNetwork.networkConfigurationDesc') }}
        </p>
      </div>
    </div>

    <!-- Main Navigation Tabs -->
    <div class="consolidated-tabs-container">
      <b-card class="network-tabs-row" data-test-id="network-tabs-mainTabs">
        <div class="network-tabs-group">
          <button
            v-for="tab in mainTabs"
            :key="tab.id"
            :data-test-id="`network-button-setActiveMainTab-${tab.id}`"
            class="network-tab-btn"
            :class="{ active: activeMainTab === tab.id }"
            @click="setActiveMainTab(tab.id)"
          >
            <component :is="tab.icon" class="tab-icon mr-2" />
            <span class="network-tab-label">{{ tab.label }}</span>
          </button>
        </div>
      </b-card>

      <!-- Tab Content -->
      <b-card
        class="tab-content-container"
        data-test-id="network-container-tabContent"
      >
        <!-- Network Settings Tab -->
        <div
          v-show="activeMainTab === 'network'"
          class="tab-content"
          data-test-id="network-section-network"
        >
          <!-- Global settings for all interfaces -->
          <network-global-settings
            :is-button-disable="isButtonDisable"
            :show-field-help="showFieldHelp"
          />

          <!-- Interface tabs with SNMP styling -->
          <div v-show="ethernetData">
            <b-card
              class="network-tabs-row"
              data-test-id="network-tabs-interfaceTabs"
            >
              <div class="network-tabs-group">
                <button
                  v-for="(data, index) in ethernetData"
                  :key="data.Id"
                  :data-test-id="`network-button-getTabIndex-${index}`"
                  class="network-tab-btn"
                  :class="{ active: tabIndex === index }"
                  @click="getTabIndex(index)"
                >
                  <span class="network-tab-label">{{ data.Id }}</span>
                </button>
              </div>
            </b-card>

            <div
              v-for="(data, index) in ethernetData"
              v-show="tabIndex === index"
              :key="data.Id"
            >
              <!-- Card 1: Link Information -->
              <b-card
                class="network-card mb-4"
                :data-test-id="`network-card-linkInformation-${index}`"
              >
                <div class="network-card-header">
                  <h5
                    class="network-card-title"
                    :data-test-id="`network-title-linkInformation-${index}`"
                  >
                    <icon-link class="mr-2" />
                    {{ $t('pageNetwork.linkInformation') }}
                  </h5>
                </div>
                <div class="network-card-content">
                  <b-row>
                    <b-col md="6">
                      <dl>
                        <dt :data-test-id="`network-label-linkStatus-${index}`">
                          {{ $t('pageNetwork.linkStatus') }}
                          <b-icon-question-circle
                            v-if="showFieldHelp"
                            v-b-tooltip.hover
                            :data-test-id="`network-icon-linkStatusHelp-${index}`"
                            class="ml-1"
                            :title="$t('pageNetwork.linkStatusHelpDetails')"
                          />
                        </dt>
                        <dd :data-test-id="`network-value-linkStatus-${index}`">
                          <status-icon
                            :data-test-id="`network-status-linkStatus-${index}`"
                            :status="getLinkStatus(data.LinkStatus)"
                            class="mr-2"
                          />
                          {{
                            dataFormatter(getLinkStatusText(data.LinkStatus))
                          }}
                        </dd>
                      </dl>
                    </b-col>
                    <b-col md="6">
                      <dl>
                        <dt :data-test-id="`network-label-speed-${index}`">
                          {{ $t('pageNetwork.speed') }}
                          <b-icon-question-circle
                            v-if="showFieldHelp"
                            v-b-tooltip.hover
                            :data-test-id="`network-icon-speedHelp-${index}`"
                            class="ml-1"
                            :title="$t('pageNetwork.speedHelpDetails')"
                          />
                        </dt>
                        <dd :data-test-id="`network-value-speed-${index}`">
                          {{ dataFormatter(data.SpeedMbps) }}
                          <span
                            v-if="data.SpeedMbps"
                            :data-test-id="`network-text-speedUnit-${index}`"
                            >Mbps</span
                          >
                        </dd>
                      </dl>
                    </b-col>
                  </b-row>
                </div>
              </b-card>

              <!-- Card 2: Interface Settings -->
              <b-card
                class="network-card mb-4"
                :data-test-id="`network-card-interfaceSection-${index}`"
              >
                <div class="network-card-header">
                  <h5
                    class="network-card-title"
                    :data-test-id="`network-title-interfaceSection-${index}`"
                  >
                    <icon-settings class="mr-2" />
                    {{ $t('pageNetwork.interfaceSection') }}
                  </h5>
                </div>
                <div class="network-card-content">
                  <network-interface-settings
                    :tab-index="tabIndex"
                    :lan-interface-status="enableLANInterface"
                    :is-button-disable="isButtonDisable"
                    :show-field-help="showFieldHelp"
                  />
                </div>
              </b-card>

              <!-- Card 3: IPv4 Settings -->
              <b-card
                class="network-card mb-4"
                :data-test-id="`network-card-ipv4-${index}`"
              >
                <div class="network-card-header">
                  <div
                    class="d-flex justify-content-between align-items-center"
                  >
                    <h5
                      class="network-card-title mb-0"
                      :data-test-id="`network-title-ipv4-${index}`"
                    >
                      <icon-network class="mr-2" />
                      {{ $t('pageNetwork.ipv4') }}
                    </h5>
                    <b-form-checkbox
                      v-if="getOemAmiActions"
                      v-model="ipv4Enabled"
                      :data-test-id="`network-checkbox-ipv4Enabled-${index}`"
                      switch
                      class="network-header-toggle"
                      :disabled="data.Id === 'hostusb0' || isButtonDisable"
                      @change="ipv4StatusUpdate"
                    >
                      <span
                        class="toggle-label"
                        :data-test-id="`network-label-ipv4Enabled-${index}`"
                      >
                        {{ $t('global.status.enabled') }}
                      </span>
                    </b-form-checkbox>
                  </div>
                </div>
                <div class="network-card-content">
                  <table-ipv-4
                    ref="tableIpv4"
                    :tab-index="tabIndex"
                    :lan-interface-status="enableLANInterface"
                    :is-button-disable="isButtonDisable"
                    :show-field-help="showFieldHelp"
                    @ipv4EditData="getIpv4EditData"
                    @ipv4TableData="getIpv4TableData"
                    @addIpv4="isAddIpv4"
                    @networkOverlay="isNetworkOverlay"
                    @revertIpv4Toggle="revertIpv4Toggle"
                  />
                </div>
              </b-card>

              <!-- Card 4: IPv6 Settings -->
              <b-card
                class="network-card mb-4"
                :data-test-id="`network-card-ipv6-${index}`"
              >
                <div class="network-card-header">
                  <div
                    class="d-flex justify-content-between align-items-center"
                  >
                    <h5
                      class="network-card-title mb-0"
                      :data-test-id="`network-title-ipv6-${index}`"
                    >
                      <icon-network class="mr-2" />
                      {{ $t('pageNetwork.ipv6') }}
                    </h5>
                    <b-form-checkbox
                      v-if="getOemAmiActions"
                      v-model="ipv6Enabled"
                      :data-test-id="`enableIpv6-network-${index}`"
                      switch
                      class="network-header-toggle"
                      :disabled="data.Id === 'hostusb0' || isButtonDisable"
                      @change="ipv6StatusUpdate"
                    >
                      <span
                        class="toggle-label"
                        :data-test-id="`network-label-ipv6Enabled-${index}`"
                      >
                        {{ $t('global.status.enabled') }}
                      </span>
                    </b-form-checkbox>
                  </div>
                </div>
                <div class="network-card-content">
                  <table-ipv-6
                    ref="tableIpv6"
                    :tab-index="tabIndex"
                    :lan-interface-status="enableLANInterface"
                    :is-button-disable="isButtonDisable"
                    :show-field-help="showFieldHelp"
                    @ipv6EditData="getIpv6EditData"
                    @ipv6TableData="getIpv6TableData"
                    @addIpv6="isAddIpv6"
                    @networkOverlay="isNetworkOverlay"
                    @addIpv6TabIndex="isAddIpv6TabIndex"
                    @ipv6DeleteTableData="isIpv6DeleteTableData"
                    @revertIpv6Toggle="revertIpv6Toggle"
                  />
                </div>
              </b-card>

              <!-- Card 5: Static DNS -->
              <b-card
                class="network-card mb-4"
                :data-test-id="`network-card-staticDns-${index}`"
              >
                <div class="network-card-header">
                  <h5
                    class="network-card-title"
                    :data-test-id="`network-title-staticDns-${index}`"
                  >
                    <icon-dns class="mr-2" />
                    {{ $t('pageNetwork.staticDns') }}
                  </h5>
                </div>
                <div class="network-card-content">
                  <table-dns
                    :tab-index="tabIndex"
                    :lan-interface-status="enableLANInterface"
                    :is-button-disable="isButtonDisable"
                    :show-field-help="showFieldHelp"
                  />
                </div>
              </b-card>
            </div>
          </div>
        </div>

        <!-- Network Bond Tab -->
        <div
          v-if="activeMainTab === 'bond'"
          class="tab-content"
          data-test-id="network-section-bond"
        >
          <bond-settings :show-field-help="showFieldHelp" />
        </div>

        <!-- Network Link Tab -->
        <div
          v-if="activeMainTab === 'link'"
          class="tab-content"
          data-test-id="network-section-link"
        >
          <network-link-settings :show-field-help="showFieldHelp" />
        </div>

        <!-- Network DDNS Tab -->
        <div
          v-if="activeMainTab === 'ddns'"
          class="tab-content"
          data-test-id="network-section-ddns"
        >
          <network-ddns-settings :show-field-help="showFieldHelp" />
        </div>

        <!-- VLAN Tab -->
        <div
          v-if="activeMainTab === 'vlan'"
          class="tab-content"
          data-test-id="network-section-vlan"
        >
          <vlan-settings :show-field-help="showFieldHelp" />
        </div>
      </b-card>
    </div>

    <!-- Modals -->
    <modal-ipv4
      :default-gateway="defaultGateway"
      :ipv4-data="ipv4Data"
      :add-ipv4="addIpv4"
      :show-field-help="showFieldHelp"
      @ok="saveIpv4Address"
    />
    <modal-ipv6
      :ipv6-data="ipv6Data"
      :add-ipv6="addIpv6"
      :ipv6-index-value="ipv6IndexValue"
      :modal-success="isIpv6ModalSuccess"
      :tab-index="tabIndex"
      :is-button-disable="isButtonDisable"
      @ok="saveIpv6Address"
      @closeIpv6Modal="isIpv6closeAddModal"
    />
    <modal-dns :show-field-help="showFieldHelp" @ok="saveDnsAddress" />
    <modal-mac-address :mac-address="currentMacAddress" @ok="saveSettings" />
    <modal-enable-lan
      :modal-success="isModalSuccess"
      :ethernet-data="enableLanNetworkSettings"
      @ok="enableLansave"
      @closeAddModal="iscloseAddModal"
    />
  </b-container>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import ModalMacAddress from './ModalMacAddress.vue';
import ModalIpv4 from './ModalIpv4.vue';
import ModalIpv6 from './ModalIpv6.vue';
import ModalDns from './ModalDns.vue';
import NetworkGlobalSettings from './NetworkGlobalSettings.vue';
import NetworkInterfaceSettings from './NetworkInterfaceSettings.vue';
import StatusIcon from '@/components/Global/StatusIcon';
import TableIpv4 from './TableIpv4.vue';
import TableIpv6 from './TableIpv6.vue';
import TableDns from './TableDns.vue';
import ModalEnableLan from './ModalEnableLan.vue';
// Import other network components
import BondSettings from '../Bond/bond.vue';
import NetworkLinkSettings from '../NetworkLink/NetworkLink.vue';
import NetworkDdnsSettings from '../NetworkDDNS/DDNS.vue';
import VlanSettings from '../Vlan/Vlan.vue';
import { mapState } from 'vuex';
import _ from 'lodash';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';
import IconLink from '@carbon/icons-vue/es/link/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';
import IconDns from '@carbon/icons-vue/es/earth/20';
import IconBond from '@carbon/icons-vue/es/network--2/20';
import IconSpeed from '@carbon/icons-vue/es/flash/20';
import IconCloud from '@carbon/icons-vue/es/cloud/20';
import IconVlan from '@carbon/icons-vue/es/network--overlay/20';
export default {
  name: 'Network',
  components: {
    ModalMacAddress,
    ModalIpv4,
    ModalIpv6,
    ModalDns,
    NetworkGlobalSettings,
    NetworkInterfaceSettings,
    StatusIcon,
    TableDns,
    TableIpv4,
    TableIpv6,
    ModalEnableLan,
    BondSettings,
    NetworkLinkSettings,
    NetworkDdnsSettings,
    VlanSettings,
    IconLink,
    IconSettings,
    IconNetwork,
    IconDns,
    IconBond,
    IconSpeed,
    IconCloud,
    IconVlan,
  },
  mixins: [BVToastMixin, DataFormatterMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      showFieldHelp: false,
      networkOverlay: false,
      currentMacAddress: '',
      defaultGateway: '',
      addIpv6: false,
      ipv6Data: null,
      ipv6TableData: [],
      ipv6Index: null,
      addIpv4: false,
      ipv4Data: null,
      ipv4TableData: [],
      ipv4Index: null,
      loading,
      tabIndex: 0,
      activeMainTab: 'network', // Default to network tab
      isModalSuccess: false,
      interfaceOptions: [],
      ineterfaceOptions: [],
      enableLANInterface: true,
      ipv6IndexValue: {},
      isIpv6ModalSuccess: false,
      ipv4Enabled: false,
      ipv6Enabled: false,
    };
  },
  computed: {
    ...mapState('network', ['ethernetData', 'enableLanNetworkSettings']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    getOemAmiActions() {
      // Return true for now, this should be based on actual OEM AMI settings
      return true;
    },
    isPsmOrRmEnabled() {
      return (
        isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') ||
        isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      );
    },
    mainTabs() {
      const tabs = [
        {
          id: 'network',
          label: this.$t('pageNetwork.network') || 'Network',
          icon: 'IconNetwork',
        },
        {
          id: 'bond',
          label: this.$t('appPageTitle.Bond') || 'Bond',
          icon: 'IconBond',
        },
        {
          id: 'link',
          label: this.$t('appPageTitle.networkLink') || 'Network Link',
          icon: 'IconSpeed',
        },
        {
          id: 'ddns',
          label: this.$t('appPageTitle.networkDDNS') || 'DDNS',
          icon: 'IconCloud',
        },
        {
          id: 'vlan',
          label: this.$t('appPageTitle.vlan') || 'VLAN',
          icon: 'IconVlan',
        },
      ];
      return this.isPsmOrRmEnabled
        ? tabs.filter((tab) => tab.id === 'network')
        : tabs;
    },
  },
  watch: {
    ethernetData() {
      this.getModalInfo();
      this.updateToggleStates();
    },
    tabIndex() {
      this.updateToggleStates();
    },
  },
  created() {
    this.startLoader();
    Promise.all([this.$store.dispatch('network/getEthernetData')]).finally(
      () => {
        this.endLoader();
        this.updateToggleStates();
        if (this.ethernetData && this.ethernetData.length > 0) {
          this.getTabIndex(0);
        }
      },
    );
  },
  methods: {
    setActiveMainTab(tabId) {
      this.activeMainTab = tabId;
    },
    toggleFieldHelp() {
      this.showFieldHelp = !this.showFieldHelp;
    },
    getLinkStatus(status) {
      // Return status for StatusIcon component
      if (status === 'LinkUp') return 'success';
      if (status === 'LinkDown') return 'secondary';
      return 'secondary';
    },
    getLinkStatusText(status) {
      // Return formatted text for link status
      if (status === 'LinkUp') return this.$t('pageNetwork.linkUp');
      if (status === 'LinkDown') return this.$t('pageNetwork.linkDown');
      return this.$t('global.status.unknown');
    },
    getIPv4EnabledState(tabIndex) {
      // Get IPv4 enabled state for the current interface
      if (this.ethernetData && this.ethernetData[tabIndex]) {
        return (
          this.ethernetData[tabIndex].IPv4StaticAddresses?.length > 0 ||
          this.ethernetData[tabIndex].DHCPv4?.DHCPEnabled
        );
      }
      return false;
    },
    getIPv6EnabledState(tabIndex) {
      // Get IPv6 enabled state for the current interface
      if (this.ethernetData && this.ethernetData[tabIndex]) {
        return (
          this.ethernetData[tabIndex].IPv6StaticAddresses?.length > 0 ||
          this.ethernetData[tabIndex].DHCPv6?.OperatingMode !== 'Disabled'
        );
      }
      return false;
    },
    ipv4StatusUpdate() {
      const table = Array.isArray(this.$refs.tableIpv4)
        ? this.$refs.tableIpv4[this.tabIndex]
        : this.$refs.tableIpv4;
      table?.ipv4StatusUpdate(this.ipv4Enabled);
    },
    ipv6StatusUpdate() {
      const table = Array.isArray(this.$refs.tableIpv6)
        ? this.$refs.tableIpv6[this.tabIndex]
        : this.$refs.tableIpv6;
      table?.ipv6StatusUpdate(this.ipv6Enabled);
    },
    revertIpv4Toggle() {
      this.ipv4Enabled = this.getIPv4EnabledState(this.tabIndex);
    },
    revertIpv6Toggle() {
      this.ipv6Enabled = this.getIPv6EnabledState(this.tabIndex);
    },
    updateToggleStates() {
      // Update toggle states based on current interface data
      if (this.ethernetData && this.ethernetData[this.tabIndex]) {
        //const currentInterface = this.ethernetData[this.tabIndex];
        this.ipv4Enabled = this.getIPv4EnabledState(this.tabIndex);
        this.ipv6Enabled = this.getIPv6EnabledState(this.tabIndex);
      }
    },
    // ...existing methods...
    isNetworkOverlay() {
      this.networkOverlay = true;
    },
    isAddIpv6() {
      this.addIpv6 = true;
      this.ipv6Data = null;
      this.ipv6IndexValue = this.ethernetData[this.tabIndex];
    },
    isAddIpv6TabIndex() {
      this.addIpv6 = true;
      this.ipv6Data = null;
      this.ipv6IndexValue = this.ethernetData[this.tabIndex];
    },
    getIpv6TableData(ipv6) {
      this.getTabIndex(this.tabIndex);
      this.ipv6TableData = ipv6;
      this.ipv6Index = null;
      this.ipv6IndexValue = this.ethernetData[this.tabIndex];
    },
    isIpv6DeleteTableData() {
      this.getTabIndex(this.tabIndex);
      this.ipv6IndexValue = this.ethernetData[this.tabIndex];
    },
    getIpv6EditData(index) {
      this.ipv6Data = this.ipv6TableData[index];
      this.ipv6Index = index;
      this.addIpv6 = false;
      this.ipv6IndexValue = this.ethernetData[this.tabIndex];
    },
    isAddIpv4() {
      this.addIpv4 = true;
      this.ipv4Data = null;
    },
    getIpv4TableData(ipv4) {
      this.ipv4TableData = ipv4;
      this.ipv4Index = null;
    },
    getIpv4EditData(index) {
      this.ipv4Data = this.ipv4TableData[index];
      this.ipv4Index = index;
      this.addIpv4 = false;
    },
    getModalInfo() {
      this.defaultGateway =
        this.$store.getters['network/globalNetworkSettings'][
          this.tabIndex
        ].defaultGateway;

      this.currentMacAddress =
        this.$store.getters['network/globalNetworkSettings'][
          this.tabIndex
        ].macAddress;
    },
    getTabIndex(selectedIndex) {
      this.tabIndex = selectedIndex;
      this.$store.dispatch('network/setSelectedTabIndex', this.tabIndex);
      this.$store.dispatch(
        'network/setSelectedTabId',
        this.ethernetData[selectedIndex].Id,
      );
      this.getModalInfo();
    },
    saveIpv4Address(modalFormData) {
      this.startLoader();
      if (this.ipv4Index == null) {
        this.ipv4TableData.push(modalFormData);
      } else {
        this.ipv4TableData[this.ipv4Index] = modalFormData;
      }
      const ipv4Array = this.ipv4TableData.map((ipv4) => {
        const { Address, SubnetMask, Gateway } = ipv4;
        return {
          Address,
          SubnetMask,
          Gateway,
        };
      });
      this.$store
        .dispatch('network/editIpv4Address', ipv4Array)
        .then((message) => {
          this.successToast(message);
          this.$bvModal
            .msgBoxOk(this.$tc('pageNetwork.modal.informationMessage'), {
              title: this.$tc('pageNetwork.modal.informatiomTitle'),
            })
            .then((addConfirmed) => {
              if (addConfirmed) {
                this.networkOverlay = true;
                setTimeout(() => {
                  this.$store.dispatch('authentication/customizedResetLogout');
                  window.location.reload();
                }, 2000); // wait to load the session
              }
            });
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveIpv6Address(modalFormData) {
      this.startLoader();
      var ipv6AddressDataClone = [];
      ipv6AddressDataClone = _.cloneDeep(this.ipv6TableData);
      if (this.ipv6Index == null) {
        ipv6AddressDataClone.push(modalFormData);
      } else {
        ipv6AddressDataClone[this.ipv6Index] = modalFormData;
      }
      const dhcpv6State = this.ethernetData[this.tabIndex].DHCPv6.OperatingMode;
      const ipv6Data = ipv6AddressDataClone;
      const getOemAmiActions = this.ethernetData[this.tabIndex].Actions?.Oem
        ? true
        : false;
      this.$store
        .dispatch('network/saveIpv6Address', {
          dhcpv6State,
          ipv6Data,
          modalFormData,
          getOemAmiActions,
        })
        .then((message) => {
          this.successToast(message);
          this.isIpv6ModalSuccess = true;
          this.$bvModal
            .msgBoxOk(this.$tc('pageNetwork.modal.informationMessage'), {
              title: this.$tc('pageNetwork.modal.informatiomTitle'),
            })
            .then((addConfirmed) => {
              if (addConfirmed) {
                this.networkOverlay = true;
                setTimeout(() => {
                  this.$store.dispatch('authentication/customizedResetLogout');
                  window.location.reload();
                }, 2000); // wait to load the session
              }
            });
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveDnsAddress(modalFormData) {
      this.startLoader();
      this.$store
        .dispatch('network/saveDnsAddress', modalFormData)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    saveSettings(modalFormData) {
      this.startLoader();
      this.$store
        .dispatch('network/saveSettings', modalFormData)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    enableLansave(val) {
      this.startLoader();
      this.$store
        .dispatch('network/interfaceEnabledStatus', val)
        .then(() => {
          // this.successToast(message);
          this.$store.dispatch('authentication/customizedResetLogout');
          setTimeout(() => {
            window.location.reload();
          }, 2000); // wait to load the session
          this.isModalSuccess = true;
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    iscloseAddModal(val) {
      this.isModalSuccess = val;
    },
    isIpv6closeAddModal(val) {
      this.isIpv6ModalSuccess = val;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './NetworkSettings.scss';

// Main Navigation Tabs (using existing network tab structure)
.consolidated-tabs-container {
  .network-tabs-row {
    margin-bottom: 1rem;
  }

  .tab-content-container {
    padding: 3px !important;
    .tab-content {
      animation: fadeIn 0.3s ease-in-out;
    }
  }

  // Icon styling for main tabs
  .network-tab-btn .tab-icon {
    width: 18px;
    height: 18px;
    margin-right: 0.5rem;
  }
}

// Animation for tab content
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
