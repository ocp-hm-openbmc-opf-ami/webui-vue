<template>
  <div class="gpgpu-component-container" data-test-id="gpu-container-root">
    <!-- SNMP Style Tab Navigation - Outside card -->
    <div class="gpu-tabs-container" data-test-id="gpu-tabs-activeTab">
      <div class="gpu-tabs-wrapper">
        <div class="gpu-tabs-group">
          <button
            data-test-id="gpu-button-activeTab"
            class="gpu-tab-btn"
            :class="{ active: activeTab === 'gpuProcessorTab' }"
            @click="activeTab = 'gpuProcessorTab'"
          >
            <span class="gpu-tab-label" data-test-id="gpu-label-processorTab">
              <icon-processor class="tab-icon" />
              {{ $t('gpgpu.tab.gpgpuInterfaceProcessorTab') || 'Processor' }}
            </span>
          </button>
          <button
            data-test-id="gpu-button-activeTabMemory"
            class="gpu-tab-btn"
            :class="{ active: activeTab === 'gpuMemoryTab' }"
            @click="activeTab = 'gpuMemoryTab'"
          >
            <span class="gpu-tab-label" data-test-id="gpu-label-memoryTab">
              <icon-memory class="tab-icon" />
              {{ $t('gpgpu.tab.gpgpuInterfaceMemoryTab') || 'Memory' }}
            </span>
          </button>
          <button
            data-test-id="gpu-button-activeTabChassis"
            class="gpu-tab-btn"
            :class="{ active: activeTab === 'gpuChassisTab' }"
            @click="activeTab = 'gpuChassisTab'"
          >
            <span class="gpu-tab-label" data-test-id="gpu-label-chassisTab">
              <icon-chassis class="tab-icon" />
              {{ $t('gpgpu.tab.gpgpuInterfaceChassisTab') || 'Chassis' }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <div class="component-content card" data-test-id="gpu-card-content">
      <!-- Tab Content -->
      <div class="tab-content">
        <!-- Processor Information Tab -->
        <div
          v-if="activeTab === 'gpuProcessorTab'"
          class="tab-pane active"
          data-test-id="gpu-section-processorTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="gpu-title-processorInformation"
              >
                <icon-processor />
                {{
                  $t('gpgpu.processorInformation') || 'Processor Information'
                }}
              </h3>
              <div class="gpu-device-select-wrapper">
                <div class="gpu-device-form-group">
                  <label
                    for="gpgpuProcessor"
                    class="gpu-device-label"
                    data-test-id="gpu-label-gpgpuProcessor"
                  >
                    {{ $t('gpgpu.gpgpuDevices') }}
                  </label>
                  <b-form-select
                    id="gpgpuProcessor"
                    v-model="selectedGpuProcessorDevice"
                    :options="gpuProcessorOptions"
                    data-test-id="gpgpuProcessor-option"
                    class="gpu-device-select"
                    @change="onGpuProcessorDeviceChange"
                  ></b-form-select>
                </div>
              </div>
            </div>
            <div class="table-scroll-wrapper">
              <gpu-processor-tab
                ref="processorTab"
                :processor-info="processorInfo"
                :selected-device="selectedGpuProcessorDevice"
                class="component-section"
              />
            </div>
          </div>
        </div>

        <!-- Memory Information Tab -->
        <div
          v-if="activeTab === 'gpuMemoryTab'"
          class="tab-pane active"
          data-test-id="gpu-section-memoryTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="gpu-title-memoryInformation"
              >
                <icon-memory />
                {{ $t('gpgpu.memoryInformation') || 'Memory Information' }}
              </h3>

              <div class="gpu-device-select-wrapper">
                <div class="gpu-device-form-group">
                  <label
                    for="gpgpuProcessor"
                    class="gpu-device-label"
                    data-test-id="gpu-label-gpgpuMemoryDevice"
                  >
                    {{ $t('gpgpu.gpgpuDevices') }}
                  </label>
                  <b-form-select
                    id="gpgpuMemoryDevice"
                    v-model="selectgpgpuMemoryDevice"
                    :options="gpgpuMemoryOptions"
                    data-test-id="gpgpuMemory-option"
                    class="gpu-device-select"
                    @change="gpgpuMemoryInfoChange"
                  ></b-form-select>
                </div>
              </div>
            </div>
            <div class="table-scroll-wrapper">
              <gpu-memory-tab ref="memoryTab" class="component-section" />
            </div>
          </div>
        </div>

        <!-- Chassis Information Tab -->
        <div
          v-if="activeTab === 'gpuChassisTab'"
          class="tab-pane active"
          data-test-id="gpu-section-chassisTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="gpu-title-chassisInformation"
              >
                <icon-chassis />
                {{ $t('gpgpu.chassisInformation') || 'Chassis Information' }}
              </h3>
              <div class="gpu-device-select-wrapper">
                <div class="gpu-device-form-group">
                  <label
                    for="gpgpuchassis"
                    class="gpu-device-label"
                    data-test-id="gpu-label-gpgpuChassis"
                  >
                    {{ $t('gpgpu.gpgpuDevices') }}
                  </label>
                  <b-form-select
                    id="gpgpuchassis"
                    v-model="selectedGpuChassisDevice"
                    :options="gpuChassisOptions"
                    data-test-id="gpgpuchassis-option"
                    class="gpu-device-select"
                    @change="onGpuChassisDeviceChange"
                  ></b-form-select>
                </div>
              </div>
            </div>
            <div class="table-scroll-wrapper">
              <gpu-chassis-tab
                ref="chassisTab"
                :selected-device="selectedGpuChassisDevice"
                class="component-section"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import GpuProcessorTab from './GpuProcessorTab.vue';
import GpuMemoryTab from './GpuMemoryTab.vue';
import GpuChassisTab from './GpuChassisTab.vue';
import IconProcessor from '@carbon/icons-vue/es/data--1/20';
import IconMemory from '@carbon/icons-vue/es/document--configuration/20';
import IconChassis from '@carbon/icons-vue/es/wifi--controller/20';

export default {
  components: {
    GpuProcessorTab,
    GpuMemoryTab,
    GpuChassisTab,
    IconProcessor,
    IconMemory,
    IconChassis,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  props: {
    processorInfo: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      activeTab: 'gpuProcessorTab',
      selectedGpuProcessorDevice: '',
      selectedGpuChassisDevice: '',
      gpuProcessorOptions: [],
      gpuMemoryOptions: [],
      gpuChassisOptions: [],
      // Memory tab related data
      selectgpgpuMemoryDevice: '',
      gpgpuMemoryOptions: [],
    };
  },
  watch: {
    // Watch for processor info changes from parent
    processorInfo: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.initializeGpuData();
        }
      },
      immediate: true,
    },
    // Watch for active tab changes to re-sync options
    activeTab: {
      handler(newTab) {
        if (newTab === 'gpuMemoryTab') {
          setTimeout(() => this.initializeMemoryAndChassisTab(), 100);
        } else if (newTab === 'gpuChassisTab') {
          setTimeout(() => this.initializeMemoryAndChassisTab(), 100);
        }
      },
    },
  },
  created() {
    // Initialize data when component is created
    this.initializeGpuData();
    // Also initialize memory and chassis options
    this.initializeMemoryAndChassisTab();
  },
  mounted() {
    // Initialize child components after mounting when refs are available
    setTimeout(() => {
      this.initializeMemoryAndChassisTab();
    }, 500);
  },
  methods: {
    initializeGpuData() {
      // Initialize processor tab data
      this.initializeProcessorTab();
    },

    initializeProcessorTab() {
      // Use processor info from props if available, otherwise from store
      const gpuProcessorData =
        this.processorInfo ||
        this.$store.getters['gpu/getGpuProcessorData'] ||
        [];
      if (gpuProcessorData.length > 0) {
        this.gpuProcessorOptions = gpuProcessorData.map((device) => ({
          value: device.Id,
          text: device.Id,
        }));
        this.selectedGpuProcessorDevice =
          this.gpuProcessorOptions[0]?.value || '';

        // Initialize the processor tab with data
        this.$nextTick(() => {
          if (this.$refs.processorTab) {
            this.$refs.processorTab.gpgpuProcessorOptionBind(gpuProcessorData);
            // Also trigger initialization if method exists
            if (this.$refs.processorTab.initializeDropdownOptions) {
              this.$refs.processorTab.initializeDropdownOptions();
            }
          }
        });
      }
    },
    initializeMemoryAndChassisTab() {
      // Initialize memory options directly
      const gpuSystemsInfo = this.$store.getters['gpu/getGpuSystemsInfo'];
      if (gpuSystemsInfo && gpuSystemsInfo.Memory) {
        this.$store.dispatch('gpu/gpuMemoryInfo', gpuSystemsInfo).then(() => {
          const memoryDeviceCollections =
            this.$store.getters['gpu/getMemoryDeviceCollections'] || [];
          if (memoryDeviceCollections.length > 0) {
            this.gpgpuMemoryOptions = memoryDeviceCollections.map((device) => ({
              value: device.Id,
              text: device.Id,
            }));
            this.selectgpgpuMemoryDevice =
              this.gpgpuMemoryOptions[0]?.value || '';
          }
        });
      }

      // Initialize chassis options directly
      const chassisInfo = this.$store.getters['gpu/getGpgpuChassisData'] || [];
      const gpuDevices = chassisInfo.filter((device) => {
        const deviceName = device['@odata.id'].split('/').pop();
        return (
          deviceName.includes('GPU') &&
          !deviceName.includes('ERoT') &&
          !deviceName.includes('IRoT')
        );
      });

      if (gpuDevices.length > 0) {
        this.gpuChassisOptions = gpuDevices.map((device) => ({
          value: device,
          text: device['@odata.id'].split('/').pop(),
        }));
        this.selectedGpuChassisDevice = this.gpuChassisOptions[0]?.value || '';
      }
    },

    // Simplified sync methods
    syncMemoryOptions() {
      // Re-run memory initialization
      this.initializeMemoryAndChassisTab();
    },

    syncChassisOptions() {
      // Re-run chassis initialization
      this.initializeMemoryAndChassisTab();
    },

    // Memory device change handler
    gpgpuMemoryInfoChange(value) {
      this.selectgpgpuMemoryDevice = value;
      // Pass the selected device to the memory tab component
      if (this.$refs.memoryTab && this.$refs.memoryTab.gpgpuMemoryInfoChange) {
        this.$refs.memoryTab.gpgpuMemoryInfoChange(value);
      }
    },

    onGpuProcessorDeviceChange(value) {
      this.selectedGpuProcessorDevice = value;
      // Pass the selected device to the processor tab component
      this.$refs.processorTab?.gpgpuProcessorInfoChange(value);
    },
    onGpuChassisDeviceChange(value) {
      this.selectedGpuChassisDevice = value;
      // Pass the selected device to the chassis tab component
      this.$refs.chassisTab?.gpgpuChassisInfoChange(value);
    },
  },
};
</script>
<style src="./Gpgpu.scss" lang="scss" scoped></style>
