<template>
  <div class="component-content" data-test-id="fPGAProcessorTab-container">
    <!-- FPGA Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="fPGAProcessorTab-section-fpga"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="fPGAProcessorTab-title-fpga">
          <icon-fpga />
          {{ $t('gpgpu.fpga.fpgaInterfaceFpgaContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="fPGAProcessorTab-table-fpga"
          :fields="fpgainfofields"
          :items="fpga_info"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- Processor Port Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="fPGAProcessorTab-section-processorPort"
    >
      <div class="table-header">
        <h3
          class="table-title"
          data-test-id="fPGAProcessorTab-title-processorPort"
        >
          <icon-port />
          {{ $t('gpgpu.fpga.fpgaInterfaceProcessorPortContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="fPGAProcessorTab-table-processorPort"
          :fields="fpgaPortInfofields"
          :items="fpgaPortInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table mb-0 auto_scroll"
        ></b-table>
      </div>
    </div>
  </div>
</template>
<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';

// Carbon Icons
import IconFpga from '@carbon/icons-vue/es/chip/20';
import IconPort from '@carbon/icons-vue/es/network--2/20';

export default {
  components: {
    IconFpga,
    IconPort,
  },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  props: {
    processorInfo: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      fpgainfofields: [
        'Id',
        'Name',
        'Version',
        'Updateable',
        'HealthRollup',
        'State',
      ],
      fpgaPortInfofields: [
        'Id',
        'Name',
        'CurrentSpeedGbps',
        'ActiveWidth',
        'MetricsId',
        'MetricsName',
        'PCIeErrorsNAKSentCount',
        'PCIeErrorsL0ToRecoveryCount',
        'PCIeErrorsReplayCount',
        'PCIeErrorsNonFatalErrorCount',
        'PCIeErrorsReplayRolloverCount',
        'PCIeErrorsNAKReceivedCount',
        'PCIeErrorsCorrectableErrorCount',
        'PCIeErrorsFatalErrorCount',
      ],
      fpga_info: [],
      //fpga Info
      fpgainfo: [],
      fpgaPortInfo: [],
      selectfpgaProcessorDevice: '',
      fpgaProcessorOptions: [],
      fpgaOptions: [],
      fpgaProcessoeDevicseInfo: [],
      activeTab: 'fpgaProcessorTab',
      fpgaProcessorInfo: [],
    };
  },
  watch: {
    processorInfo(val) {
      if (this.fpgaProcessorInfo.length <= 0) {
        this.fpgaProcessorInfo = val;
      }
    },
    fpgaProcessorInfo(val) {
      this.fpgaProcessorOptionBind(val);
    },
  },
  created() {
    this.fpgaProcessorInfo = this.$store.getters['gpu/getFpgaProcessorData'];
  },
  methods: {
    // Initialize dropdown options for parent component
    initializeDropdownOptions() {
      const fpgaProcessorInfo = this.$store.getters['gpu/getFpgaProcessorData'];
      if (fpgaProcessorInfo && fpgaProcessorInfo.length > 0) {
        this.fpgaProcessorOptionBind(fpgaProcessorInfo);
      }
    },

    //DropDown Change action
    fpgaProcessorDeviceInfoChange(selectedval) {
      this.startLoader();
      this.fpgaPortInit(selectedval);
      this.fpgaInventoryInt(selectedval);
    },
    fpgaProcessorOptionBind(val) {
      this.fpgaProcessorOptions = [];
      this.fpgaPortInfo = [];
      let fpgaOptionsVal = {};
      this.selectfpgaProcessorDevice = '';
      this.fpgaProcessoeDevicseInfo = [];
      this.fpgaProcessoeDevicseInfo = val;
      if (this.fpgaProcessoeDevicseInfo.length > 0) {
        this.fpgaProcessoeDevicseInfo.forEach((val) => {
          if (this.fpgaProcessoeDevicseInfo.length > 0) {
            fpgaOptionsVal = {
              value: val.Id,
              text: val.Id,
            };
            this.fpgaProcessorOptions.push(fpgaOptionsVal);
            this.selectfpgaProcessorDevice = this.fpgaProcessorOptions[0].value;
          }
        });
        this.fpgaProcessorDeviceInfoChange(this.selectfpgaProcessorDevice);
      }
    },

    //Processor START
    fpgaInventoryInt(selectedval) {
      this.fpga_info = [];
      var fpgaInfovalue = {};
      const fpgaFirmwareinfo =
        this.$store.getters['firmware/getFpgaFirmwareinfo'];
      const FwVersion = 'FW_' + selectedval;
      fpgaFirmwareinfo &&
        fpgaFirmwareinfo.forEach((val) => {
          if (FwVersion == val.Id) {
            fpgaInfovalue = {
              Id: this.getValidValue(val.Id),
              Name: this.getValidValue(val.Name),
              Version: this.getValidValue(val.Version),
              Updateable: this.getValidValue(val.Updateable),
              HealthRollup: this.getValidValue(val.Status.HealthRollup),
              State: this.getValidValue(val.Status.HealthRollup),
            };
            this.fpga_info.push(fpgaInfovalue);
          }
        });
    },
    fpgaPortInit(selectedval) {
      this.fpgaPortInfo = [];
      var metricsCollection = {};
      var getfpgaPortData = {};
      this.fpgaProcessoeDevicseInfo.forEach((val) => {
        if (selectedval == val.Id) {
          if (val.Ports) {
            this.$store
              .dispatch('gpu/getFpgaPortData', val.Ports['@odata.id'])
              .then(() => {
                metricsCollection = {};
                getfpgaPortData = this.$store.getters['gpu/getfpgaPortData'];
                getfpgaPortData.fpgaMetricsCollection.forEach((val) => {
                  metricsCollection = {
                    MetricsId: this.getValidValue(val.Id),
                    MetricsName: this.getValidValue(val.Name),
                    PCIeErrorsCorrectableErrorCount: this.getValidValue(
                      val.PCIeErrors.CorrectableErrorCount,
                    ),
                    PCIeErrorsFatalErrorCount: this.getValidValue(
                      val.PCIeErrors.FatalErrorCount,
                    ),
                    PCIeErrorsL0ToRecoveryCount: this.getValidValue(
                      val.PCIeErrors.L0ToRecoveryCount,
                    ),
                    PCIeErrorsNAKReceivedCount: this.getValidValue(
                      val.PCIeErrors.NAKReceivedCount,
                    ),
                    PCIeErrorsNAKSentCount: this.getValidValue(
                      val.PCIeErrors.NAKSentCount,
                    ),
                    PCIeErrorsNonFatalErrorCount: this.getValidValue(
                      val.PCIeErrors.NonFatalErrorCount,
                    ),
                    PCIeErrorsReplayCount: this.getValidValue(
                      val.PCIeErrors.ReplayCount,
                    ),
                    PCIeErrorsReplayRolloverCount: this.getValidValue(
                      val.PCIeErrors.ReplayRolloverCount,
                    ),
                  };
                });
                getfpgaPortData.fpgaPortHostCollection.forEach((val) => {
                  metricsCollection.Id = val.Id;
                  (metricsCollection.Name = val.Name),
                    (metricsCollection.ActiveWidth = val.ActiveWidth),
                    (metricsCollection.CurrentSpeedGbps = val.CurrentSpeedGbps);
                });
                this.fpgaPortInfo.push(metricsCollection);
              })
              .finally(() => {
                this.endLoader();
              });
          } else {
            this.endLoader();
          }
        }
      });
    },

    //Processor END
  },
};
</script>
<style lang="scss">
// Remove scoped to allow proper inheritance
.component-content {
  margin: 0;
  padding: 0;

  .gpgpu-table-container {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

    .table-header {
      background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      min-height: 3.5rem;

      .table-title {
        color: #fff;
        margin: 0;
        font-size: 1.1rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.75rem;

        svg {
          width: 1.25rem;
          height: 1.25rem;
          fill: currentColor;
        }
      }
    }

    .table-scroll-wrapper {
      overflow-x: auto;

      .gpgpu-info-table {
        margin-bottom: 0;
        font-size: 0.875rem;

        &.auto_scroll {
          overflow: auto;
          box-shadow: 4px 6px 12px 0 rgba(0, 0, 0, 0.3);
          background-color: white;
        }

        thead th {
          background-color: #f8fafc;
          border-bottom: 2px solid #e2e8f0;
          font-weight: 600;
          font-size: 0.8rem;
          color: #374151;
          white-space: nowrap;
          text-transform: uppercase;
          letter-spacing: 0.025em;
          padding: 0.75rem 1rem;
        }

        tbody td {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: middle;
          color: #4b5563;
          font-size: 0.875rem;
        }

        tbody tr {
          transition: background-color 0.15s ease;

          &:hover {
            background-color: #f8fafc;
          }

          &:last-child td {
            border-bottom: none;
          }
        }
      }
    }
  }
}

// Maintain backward compatibility
.auto_scroll {
  overflow: auto;
  box-shadow: 4px 6px 12px 0 rgba(0, 0, 0, 0.3);
  background-color: white;
}
.table_auto {
  margin-bottom: 20px;
}
</style>
