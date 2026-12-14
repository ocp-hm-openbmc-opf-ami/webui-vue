<template>
  <div class="gpgpu-component-container" data-test-id="fPGA-container-root">
    <!-- SNMP Style Tab Navigation - Outside content card -->
    <div class="fpga-tabs-container" data-test-id="fPGA-tabs-activeTab">
      <div class="fpga-tabs-wrapper">
        <div class="fpga-tabs-group">
          <button
            v-if="fpgaDeviceBasedChecking"
            data-test-id="fPGA-button-activeTab"
            :class="[
              'fpga-tab-btn',
              { active: activeTab === 'fpgaProcessorTab' },
            ]"
            @click="activeTab = 'fpgaProcessorTab'"
          >
            <div class="fpga-tab-label" data-test-id="fPGA-label-processorTab">
              <icon-processor class="tab-icon" />
              <span>{{
                $t('gpgpu.tab.gpgpuInterfaceProcessorTab') || 'Processor'
              }}</span>
            </div>
          </button>
          <button
            data-test-id="fPGA-button-activeTabChassis"
            :class="[
              'fpga-tab-btn',
              { active: activeTab === 'fpgaChassisTab' },
            ]"
            @click="activeTab = 'fpgaChassisTab'"
          >
            <div class="fpga-tab-label" data-test-id="fPGA-label-chassisTab">
              <icon-chassis class="tab-icon" />
              <span>{{
                $t('gpgpu.tab.gpgpuInterfaceChassisTab') || 'Chassis'
              }}</span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Content Card -->
    <div class="component-content card" data-test-id="fPGA-card-content">
      <!-- Tab Content -->
      <div class="tab-content">
        <!-- FPGA Processor Information Tab -->
        <div
          v-if="activeTab === 'fpgaProcessorTab' && fpgaDeviceBasedChecking"
          class="tab-pane active"
          data-test-id="fPGA-section-processorTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="fPGA-title-processorInformation"
              >
                <icon-processor />
                {{
                  $t('gpgpu.processorInformation') || 'Processor Information'
                }}
              </h3>
              <div class="gpu-device-select-wrapper">
                <div class="gpu-device-form-group">
                  <label
                    for="fpgaProcessor"
                    class="gpu-device-label"
                    data-test-id="fPGA-label-fpgaProcessor"
                  >
                    {{ $t('gpgpu.fpga.fpgaDevices') }}
                  </label>
                  <b-form-select
                    id="fpgaProcessor"
                    v-model="selectedFpgaProcessorDevice"
                    :options="fpgaProcessorOptions"
                    data-test-id="fpgaProcessor-option"
                    class="gpu-device-select"
                    @change="onFpgaProcessorDeviceChange"
                  ></b-form-select>
                </div>
              </div>
            </div>
            <div class="table-scroll-wrapper">
              <fpga-processor-tab
                ref="processorTab"
                :processor-info="processorInfo"
                :selected-device="selectedFpgaProcessorDevice"
                class="component-section"
              />
            </div>
          </div>
        </div>

        <!-- FPGA Chassis Information Tab -->
        <div
          v-if="activeTab === 'fpgaChassisTab'"
          class="tab-pane active"
          data-test-id="fPGA-section-chassisTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="fPGA-title-chassisInformation"
              >
                <icon-chassis />
                {{ $t('gpgpu.chassisInformation') || 'Chassis Information' }}
              </h3>
              <div class="gpu-device-select-wrapper">
                <div class="gpu-device-form-group">
                  <label
                    for="fpgaChassis"
                    class="gpu-device-label"
                    data-test-id="fPGA-label-fpgaChassis"
                  >
                    {{ $t('gpgpu.fpga.fpgaDevices') }}
                  </label>
                  <b-form-select
                    id="fpgaChassis"
                    v-model="selectedFpgaChassisDevice"
                    :options="fpgaChassisOptions"
                    data-test-id="fpgaChassis-option"
                    class="gpu-device-select"
                    @change="onFpgaChassisDeviceChange"
                  ></b-form-select>
                </div>
              </div>
            </div>
            <div class="table-scroll-wrapper">
              <fpga-chassis-tab
                ref="chassisTab"
                :device-info="deviceInfo"
                :selected-device="selectedFpgaChassisDevice"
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
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import FpgaProcessorTab from './FPGAProcessorTab.vue';
import FpgaChassisTab from './FPGAChassisTab.vue';
import IconProcessor from '@carbon/icons-vue/es/data--1/20';
import IconChassis from '@carbon/icons-vue/es/wifi--controller/20';

export default {
  components: {
    FpgaProcessorTab,
    FpgaChassisTab,
    IconProcessor,
    IconChassis,
  },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  props: {
    deviceInfo: {
      type: Array,
      default: () => [],
    },
    processorInfo: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      activeTab: 'fpgaProcessorTab',
      // FPGA Processor Tab Data
      selectedFpgaProcessorDevice: null,
      fpgaProcessorOptions: [],
      // FPGA Chassis Tab Data
      selectedFpgaChassisDevice: null,
      fpgaChassisOptions: [],
    };
  },
  computed: {
    fpgaDeviceBasedChecking() {
      return this.$store.getters['gpu/getFpgaModelStatusInfo'];
    },
  },
  watch: {
    // Watch for processor info changes from parent
    processorInfo: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.initializeFpgaData();
        }
      },
      immediate: true,
    },
    // Watch for device info changes from parent
    deviceInfo: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.initializeFpgaData();
        }
      },
      immediate: true,
    },
  },
  created() {
    this.activeTab = this.fpgaDeviceBasedChecking
      ? 'fpgaProcessorTab'
      : 'fpgaChassisTab'; // activate the tab based on the model

    // Initialize data when component is created
    this.initializeFpgaData();
  },
  methods: {
    // Initialize FPGA data and dropdown options
    initializeFpgaData() {
      this.initializeProcessorTab();
      this.initializeChassisTab();
    },

    // Initialize processor tab with device options
    initializeProcessorTab() {
      // Use processor info from props if available, otherwise from store
      const fpgaProcessorData =
        this.processorInfo ||
        this.$store.getters['gpu/getFpgaProcessorData'] ||
        [];
      if (fpgaProcessorData.length > 0) {
        this.fpgaProcessorOptions = fpgaProcessorData.map((device) => ({
          value: device.Id,
          text: device.Id,
        }));
        this.selectedFpgaProcessorDevice =
          this.fpgaProcessorOptions[0]?.value || '';

        // Initialize the processor tab with data
        this.$nextTick(() => {
          if (this.$refs.processorTab) {
            this.$refs.processorTab.fpgaProcessorOptionBind(fpgaProcessorData);
            // Also trigger initialization if method exists
            if (this.$refs.processorTab.initializeDropdownOptions) {
              this.$refs.processorTab.initializeDropdownOptions();
            }
          }
        });
      }
    },

    // Initialize chassis tab with device options
    initializeChassisTab() {
      // Let the chassis tab initialize itself using its own logic
      this.$nextTick(() => {
        if (this.$refs.chassisTab) {
          // The chassis tab has its own initialization in created() hook
          // Just ensure it gets the available chassis options from parent
          const chassisInfo =
            this.$store.getters['gpu/getGpgpuChassisData'] || [];
          if (chassisInfo.length > 0) {
            // Set the parent dropdown options based on chassis tab's options
            setTimeout(() => {
              if (
                this.$refs.chassisTab &&
                this.$refs.chassisTab.fpgaChassisOptions
              ) {
                this.fpgaChassisOptions =
                  this.$refs.chassisTab.fpgaChassisOptions;
                this.selectedFpgaChassisDevice =
                  this.fpgaChassisOptions[0]?.value || null;
              }
            }, 100);
          }
        }
      });
    },

    // FPGA Processor Device Change Handler
    onFpgaProcessorDeviceChange() {
      if (this.$refs.processorTab) {
        this.$refs.processorTab.fpgaProcessorDeviceInfoChange(
          this.selectedFpgaProcessorDevice,
        );
      }
    },
    // FPGA Chassis Device Change Handler
    onFpgaChassisDeviceChange() {
      if (this.$refs.chassisTab) {
        this.$refs.chassisTab.gpgpuChassisInfoChange(
          this.selectedFpgaChassisDevice,
        );
      }
    },
  },
};
</script>
<style src="./Gpgpu.scss" lang="scss" scoped></style>
