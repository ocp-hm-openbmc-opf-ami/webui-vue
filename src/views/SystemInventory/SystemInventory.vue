<template>
  <div
    class="system-inventory-container"
    data-test-id="systemInventory-container-page"
  >
    <!-- Header Card with Overview -->
    <div
      class="inventory-header card"
      data-test-id="systemInventory-container-header"
    >
      <div class="header-content">
        <div>
          <h1 data-test-id="systemInventory-title-page">
            {{ $t('appPageTitle.systemInventory') }}
          </h1>
          <div
            class="page-subtitle"
            data-test-id="systemInventory-text-pageDescription"
          >
            {{
              $t('pageSystemInventory.subtitle') ||
              'View comprehensive system hardware and component information'
            }}
          </div>
        </div>
      </div>
    </div>
    <!-- SNMP-style Tab Navigation -->
    <div
      class="inventory-content card"
      data-test-id="systemInventory-container-tabNavigation"
    >
      <div>
        <div
          class="snmp-tabs-group"
          data-test-id="systemInventory-tabs-navigation"
        >
          <button
            v-for="(tab, index) in visibleTabs"
            :key="index"
            :data-test-id="`systemInventory-button-onTabChange-${tab.key}`"
            :class="['snmp-tab-btn', { active: tabIndex === index }]"
            @click="onTabChange(index)"
          >
            <component
              :is="tab.icon"
              class="tab-icon"
              :data-test-id="`systemInventory-icon-tab-${tab.key}`"
            />
            <span
              class="snmp-tab-label"
              :data-test-id="`systemInventory-text-tabLabel-${tab.key}`"
            >
              {{ tab.title }}
            </span>
          </button>
        </div>
      </div>
    </div>
    <div
      class="inventory-content card"
      data-test-id="systemInventory-container-tabContent"
    >
      <!-- Tab Content -->
      <div>
        <!-- System Tab -->
        <div
          v-if="tabIndex === 0"
          class="tab-pane active"
          data-test-id="systemInventory-tab-system"
        >
          <system class="component-content"></system>
        </div>

        <!-- Processor Tab -->
        <div
          v-if="tabIndex === 1"
          class="tab-pane active"
          data-test-id="systemInventory-tab-processor"
        >
          <processor class="component-content"></processor>
          <fpga class="component-content"></fpga>
        </div>

        <!-- Memory Controller Tab -->
        <div
          v-if="tabIndex === 2"
          class="tab-pane active"
          data-test-id="systemInventory-tab-memory"
        >
          <memory-controller class="component-content"></memory-controller>
          <memory-assembly class="component-content"></memory-assembly>
          <memory-metrics class="component-content"></memory-metrics>
        </div>

        <!-- Baseboard Tab -->
        <div
          v-if="tabIndex === 3"
          class="tab-pane active"
          data-test-id="systemInventory-tab-baseboard"
        >
          <baseboard class="component-content"></baseboard>
          <network-interfaces class="component-content"></network-interfaces>
          <network-interface-ipv6
            class="component-content"
          ></network-interface-ipv6>
        </div>

        <!-- Power Tab -->
        <div
          v-if="tabIndex === 4"
          class="tab-pane active"
          data-test-id="systemInventory-tab-power"
        >
          <power-control
            v-if="!isAMDVenicePlatform"
            class="component-content"
          ></power-control>
          <voltage-control class="component-content"></voltage-control>
        </div>

        <!-- Thermal Tab -->
        <div
          v-if="tabIndex === 5"
          class="tab-pane active"
          data-test-id="systemInventory-tab-thermal"
        >
          <thermal class="component-content"></thermal>
          <temperature class="component-content"></temperature>
        </div>

        <!-- PCIe Device Tab -->
        <div
          v-if="tabIndex === 6"
          class="tab-pane active"
          data-test-id="systemInventory-tab-pcieDevice"
        >
          <pcie-device class="component-content"></pcie-device>
        </div>

        <!-- PCIe Function Tab -->
        <div
          v-if="tabIndex === 7"
          class="tab-pane active"
          data-test-id="systemInventory-tab-pcieFunction"
        >
          <pcie-function class="component-content"></pcie-function>
        </div>

        <!-- Storage Tab -->
        <div
          v-if="tabIndex === 8 && hideTab"
          class="tab-pane active"
          data-test-id="systemInventory-tab-storage"
        >
          <storage-information class="component-content"></storage-information>
          <storage-controller class="component-content"></storage-controller>
          <storage-drive class="component-content"></storage-drive>
          <storage-volume class="component-content"></storage-volume>
          <simple-storage class="component-content"></simple-storage>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import PageTitle from '@/components/Global/PageTitle';
import System from './System.vue';
import Processor from './Processor.vue';
import MemoryController from './MemoryController.vue';
import Baseboard from './Baseboard.vue';
import NetworkInterfaces from './NetworkInterfaces.vue';
import NetworkInterfaceIpv6 from './NetworkInterfaceIPv6.vue';
import PowerControl from './PowerControl.vue';
import VoltageControl from './VoltageControl.vue';
import Thermal from './Thermal.vue';
import Temperature from './Temperature.vue';
import PcieDevice from './PcieDevice.vue';
import PcieFunction from './PcieFunction.vue';
import StorageInformation from './StorageInformation.vue';
import StorageController from './StorageController.vue';
import StorageDrive from './StorageDrive.vue';
import StorageVolume from './StorageVolume.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import Fpga from './FPGA.vue';
import MemoryAssembly from './Assembly.vue';
import MemoryMetrics from './MemoryMetrics.vue';
import IconSystem from '@carbon/icons-vue/es/bare-metal-server/20';
import IconProcessor from '@carbon/icons-vue/es/chip/20';
import IconMemory from '@carbon/icons-vue/es/data--1/20';
import IconBaseboard from '@carbon/icons-vue/es/dashboard/20';
import IconPower from '@carbon/icons-vue/es/flash/20';
import IconThermal from '@carbon/icons-vue/es/temperature/20';
import IconDevice from '@carbon/icons-vue/es/network--1/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconStorage from '@carbon/icons-vue/es/data--base/20';

import SimpleStorage from './SimpleStorage.vue';
export default {
  name: 'SystemInventory',
  components: {
    PageTitle,
    System,
    Processor,
    MemoryController,
    Baseboard,
    NetworkInterfaces,
    NetworkInterfaceIpv6,
    PowerControl,
    VoltageControl,
    Thermal,
    Temperature,
    PcieDevice,
    PcieFunction,
    StorageInformation,
    StorageController,
    StorageDrive,
    StorageVolume,
    SimpleStorage,
    Fpga,
    MemoryAssembly,
    MemoryMetrics,
    // Icons
    IconSystem,
    IconProcessor,
    IconMemory,
    IconBaseboard,
    IconPower,
    IconThermal,
    IconDevice,
    IconSettings,
    IconStorage,
  },
  mixins: [LoadingBarMixin],
  data() {
    return {
      tabIndex: 0,
      hideTab: true,
      showHelp: false,
      isAMDVenicePlatform:
        process.env.VUE_APP_ONETREE_MULTI_HOST_SUPPORT_ENABLED === 'true'
          ? true
          : false,
    };
  },
  computed: {
    visibleTabs() {
      const tabs = [
        {
          title: this.$t('pageSystemInventory.system.system'),
          icon: 'IconSystem',
          key: 'system',
        },
        {
          title: this.$t('pageSystemInventory.processor.processor'),
          icon: 'IconProcessor',
          key: 'processor',
        },
        {
          title: this.$t(
            'pageSystemInventory.memoryController.memoryController',
          ),
          icon: 'IconMemory',
          key: 'memory',
        },
        {
          title: this.$t('pageSystemInventory.baseBoard.baseBoard'),
          icon: 'IconBaseboard',
          key: 'baseboard',
        },
        {
          title: this.$t('pageSystemInventory.power.power'),
          icon: 'IconPower',
          key: 'power',
        },
        {
          title: this.$t('pageSystemInventory.thermal.thermal'),
          icon: 'IconThermal',
          key: 'thermal',
        },
        {
          title: this.$t('pageSystemInventory.pcieDevice.pcieDevice'),
          icon: 'IconDevice',
          key: 'pcieDevice',
        },
        {
          title: this.$t('pageSystemInventory.pcieFunction.pcieFunction'),
          icon: 'IconSettings',
          key: 'pcieFunction',
        },
      ];

      if (this.hideTab) {
        tabs.push({
          title: this.$t('pageSystemInventory.storage.storage'),
          icon: 'IconStorage',
          key: 'storage',
        });
      }

      return tabs;
    },
  },
  created() {
    this.onTabChange(0);
  },
  methods: {
    async onTabChange(index) {
      this.tabIndex = index;
      this.startLoader();
      let apiCalls = [];

      const tabsNeedingChassisCollection = [3, 4, 5]; // Baseboard, Power, Thermal
      if (tabsNeedingChassisCollection.includes(index)) {
        await this.$store.dispatch('SystemStore/ChassisCollection');
      }

      switch (index) {
        case 0: // System
          apiCalls.push(this.$store.dispatch('SystemStore/getSystemsInfo'));
          break;
        case 1: // Processor
          apiCalls.push(
            this.$store.dispatch('SystemStore/getProcessorsInfo'),
            // Add FPGA info if needed
          );
          break;
        case 2: // Memory Controller
          apiCalls.push(
            this.$store.dispatch('SystemStore/getMemoryControllersInfo'),
            // Add MemoryAssembly and MemoryMetrics if needed
          );
          break;
        case 3: // Baseboard
          apiCalls.push(
            this.$store.dispatch('SystemStore/getBaseBoardInfo'),
            this.$store.dispatch(
              'SystemStore/getBasebordInfoNetworkinterfaces',
            ),
            this.$store.dispatch(
              'SystemStore/getBasebordInfoNetworkInterfacesIpv6',
            ),
          );
          break;
        case 4: // Power
          if (!this.isAMDVenicePlatform) {
            apiCalls.push(this.$store.dispatch('SystemStore/getPowerInfo'));
          }
          apiCalls.push(this.$store.dispatch('SystemStore/getVoltageInfo'));
          break;
        case 5: // Thermal
          apiCalls.push(
            this.$store.dispatch('SystemStore/getFansInfo'),
            this.$store.dispatch('SystemStore/getTemperatureInfo'),
          );
          break;
        case 6: // PCIe Device
          apiCalls.push(this.$store.dispatch('SystemStore/getPcieDeviceInfo'));
          break;
        case 7: // PCIe Function
          apiCalls.push(
            this.$store.dispatch('SystemStore/getPcieFunctionInfo'),
          );
          break;
        case 8: // Storage (if shown)
          apiCalls.push(this.$store.dispatch('SystemStore/getStorageInfo'));
          apiCalls.push(
            this.$store.dispatch('SystemStore/getSimpleStorageInfo'),
          );
          break;
        default:
          break;
      }
      try {
        await Promise.all(apiCalls);
      } finally {
        this.endLoader();
      }
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
