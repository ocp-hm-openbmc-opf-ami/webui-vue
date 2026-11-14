<template>
  <b-container
    fluid="xl"
    class="gpgpu-container"
    data-test-id="gpgpu-container-page"
  >
    <!-- Header Card with Overview -->
    <div class="nvme-header card" data-test-id="gpgpu-section-header">
      <div class="header-content">
        <div>
          <div class="header-title-row">
            <page-title />
          </div>
          <div class="page-subtitle" data-test-id="gpgpu-text-subtitle">
            {{ $t('gpgpu.subtitle') }}
          </div>
        </div>
      </div>
    </div>

    <!-- SNMP Style Tab Navigation - Outside card like NIC Information -->
    <div class="gpgpu-tabs-container" data-test-id="gpgpu-tabs-activeTab">
      <div class="gpgpu-tabs-wrapper">
        <div class="gpgpu-tabs-group">
          <button
            data-test-id="gpgpu-button-activeTab"
            class="gpgpu-tab-btn"
            :class="{ active: activeTab === 'gpgpuTab' }"
            @click="activeTab = 'gpgpuTab'"
          >
            <span class="gpgpu-tab-label" data-test-id="gpgpu-label-gpgpuTab">
              <icon-gpu class="tab-icon" />
              {{ $t('gpgpu.gpgpuInterfaceHeader') || 'GPU Information' }}
            </span>
          </button>
          <button
            data-test-id="gpgpu-button-activeTabFpga"
            class="gpgpu-tab-btn"
            :class="{ active: activeTab === 'fpgaTab' }"
            @click="activeTab = 'fpgaTab'"
          >
            <span class="gpgpu-tab-label" data-test-id="gpgpu-label-fpgaTab">
              <icon-chip class="tab-icon" />
              {{ $t('gpgpu.fpga.fpgaInterfaceHeader') || 'FPGA Information' }}
            </span>
          </button>
          <button
            data-test-id="gpgpu-button-activeTabBaseBoard"
            class="gpgpu-tab-btn"
            :class="{ active: activeTab === 'baseBoardTab' }"
            @click="activeTab = 'baseBoardTab'"
          >
            <span
              class="gpgpu-tab-label"
              data-test-id="gpgpu-label-baseBoardTab"
            >
              <icon-board class="tab-icon" />
              BaseBoard
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content Card -->
    <div class="gpgpu-content card" data-test-id="gpgpu-card-content">
      <!-- Tab Content -->
      <div class="tab-content">
        <div
          v-if="activeTab === 'gpgpuTab'"
          class="tab-pane active"
          data-test-id="gpgpu-section-gpgpuTab"
        >
          <gpu-info
            :processor-info="gpuProcessorInfo"
            class="component-content"
          ></gpu-info>
        </div>
        <div
          v-if="activeTab === 'fpgaTab'"
          class="tab-pane active"
          data-test-id="gpgpu-section-fpgaTab"
        >
          <fpga-info
            :device-info="fpgaDeviceInfo"
            :processor-info="fpgaProcessorInfo"
            class="component-content"
          ></fpga-info>
        </div>
        <div
          v-if="activeTab === 'baseBoardTab'"
          class="tab-pane active"
          data-test-id="gpgpu-section-baseBoardTab"
        >
          <base-board-info
            :device-info="baseBoardDeviceInfo"
            class="component-content"
          ></base-board-info>
        </div>
      </div>
    </div>
  </b-container>
</template>
<script>
import PageTitle from '@/components/Global/PageTitle';
import GpuInfo from './Gpu.vue';
import FpgaInfo from './FPGA.vue';
import BaseBoardInfo from './BaseBoard.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconGpu from '@carbon/icons-vue/es/data--1/20';
import IconChip from '@carbon/icons-vue/es/document--configuration/20';
import IconBoard from '@carbon/icons-vue/es/wifi--controller/20';

export default {
  components: {
    PageTitle,
    GpuInfo,
    FpgaInfo,
    BaseBoardInfo,
    IconGpu,
    IconChip,
    IconBoard,
  },
  mixins: [LoadingBarMixin, BVToastMixin],
  data() {
    return {
      chassisInfo: '',
      fpgaDeviceInfo: [],
      baseBoardDeviceInfo: [],
      gpuSystemsInfo: {},
      gpuProcessorInfo: [],
      fpgaProcessorInfo: [],
      activeTab: 'gpgpuTab',
    };
  },
  created() {
    this.startLoader();
    this.$store.dispatch('gpu/getGpgpuChassisData').catch(({ message }) => {
      this.endLoader();
      this.errorToast(message);
    });
    this.startLoader();
    this.$store
      .dispatch('firmware/getFirmwareInventory')
      .catch(({ message }) => {
        this.endLoader();
        this.errorToast(message);
      });
    this.startLoader();
    this.$store
      .dispatch('gpu/getGpuSystems')
      .then(() => {
        this.startLoader();
        this.gpuSystemsInfo = this.$store.getters['gpu/getGpuSystemsInfo'];
        this.$store
          .dispatch('gpu/getGpuProcessors', this.gpuSystemsInfo)
          .then(() => {
            this.gpuProcessorInfo =
              this.$store.getters['gpu/getGpuProcessorData'];
            this.fpgaProcessorInfo =
              this.$store.getters['gpu/getFpgaProcessorData'];
            this.endLoader();
          })
          .catch(({ message }) => {
            this.endLoader();
            this.errorToast(message);
          });
      })
      .catch(({ message }) => {
        this.errorToast(message);
        this.endLoader();
      });
  },
};
</script>
<style src="./Gpgpu.scss" lang="scss" scoped></style>
