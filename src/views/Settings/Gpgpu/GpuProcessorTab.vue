<template>
  <div class="component-content" data-test-id="gpuProcessorTab-container">
    <!-- GPU Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuProcessorTab-section-gpuInfo"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuProcessorTab-title-gpuInfo">
          <icon-data />
          {{ $t('gpgpu.gpgpuInterfaceInfoContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuProcessorTab-table-gpuInfo"
          :fields="gpgpuinfofields"
          :items="gpgpuinfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table"
        ></b-table>
      </div>
    </div>

    <!-- Memory Summary Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuProcessorTab-section-memorySummary"
    >
      <div class="table-header">
        <h3
          class="table-title"
          data-test-id="gpuProcessorTab-title-memorySummary"
        >
          <icon-memory />
          {{ $t('gpgpu.gpgpuInterfaceProcessorMemorySummaryContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuProcessorTab-table-memorySummary"
          :fields="gpgpuProcessorMemorySummaryInfofields"
          :items="gpgpuProcessorMemorySummaryInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table"
        ></b-table>
      </div>
    </div>

    <!-- Environment Metrics Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuProcessorTab-section-environmentMetrics"
    >
      <div class="table-header">
        <h3
          class="table-title"
          data-test-id="gpuProcessorTab-title-environmentMetrics"
        >
          <icon-temperature />
          {{
            $t('gpgpu.gpgpuInterfaceProcessorEnvironmentmetricsContentTitle')
          }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuProcessorTab-table-environmentMetrics"
          :fields="gpgpuProcessorEnvironmentMetricsInfofields"
          :items="gpgpuProcessorEnvironmentMetricsInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table"
        ></b-table>
      </div>
    </div>

    <!-- Processor Metrics Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuProcessorTab-section-processorMetrics"
    >
      <div class="table-header">
        <h3
          class="table-title"
          data-test-id="gpuProcessorTab-title-processorMetrics"
        >
          <icon-processor />
          {{ $t('gpgpu.gpgpuInterfaceProcessorMetricsContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuProcessorTab-table-processorMetrics"
          :fields="gpgpuProcessorMetricsInfofields"
          :items="gpgpuProcessorMetricsInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- Port Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuProcessorTab-section-port"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuProcessorTab-title-port">
          <icon-network />
          {{ $t('gpgpu.fpga.fpgaInterfaceProcessorPortContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuProcessorTab-table-port"
          :fields="gpuPortInfofields"
          :items="gpuPortInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table mb-0 auto_scroll"
        ></b-table>
      </div>
    </div>
  </div>
</template>
<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';

// Carbon Icons
import IconData from '@carbon/icons-vue/es/data--1/20';
import IconMemory from '@carbon/icons-vue/es/document--configuration/20';
import IconTemperature from '@carbon/icons-vue/es/temperature/20';
import IconProcessor from '@carbon/icons-vue/es/chip/20';
import IconNetwork from '@carbon/icons-vue/es/network--1/20';

export default {
  components: {
    IconData,
    IconMemory,
    IconTemperature,
    IconProcessor,
    IconNetwork,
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
      gpgpuinfofields: [
        'Id',
        'Name',
        'Version',
        'Updateable',
        'HealthRollup',
        'State',
      ],
      gpgpuProcessorMemorySummaryInfofields: [
        'Id',
        'Name',
        'CorrectableECCErrorCount',
        'UncorrectableECCErrorCount',
        'OperatingSpeedMHz',
      ],
      gpgpuProcessorEnvironmentMetricsInfofields: [
        'Name',
        'EnergyJoules',
        'EnergykWhReading',
        'PowerLimitWattsControlMode',
        'PowerLimitWattsReading',
        'PowerLimitWattsSetPoint',
        'PowerWattsReading',
        'TemperatureCelsiusReading',
      ],
      gpgpuProcessorMetricsInfofields: [
        'Name',
        'BandwidthPercent',
        'CorrectableECCErrorCount',
        'UncorrectableECCErrorCount',
        'CoreVoltage',
        'PCIeRXBytes',
        'PCIeTXBytes',
        'SMUtilizationPercent',
        'OperatingSpeedMHz',
        'CorrectableErrorCount',
        'FatalErrorCount',
        'L0ToRecoveryCount',
        'NAKReceivedCount',
        'NAKSentCount',
        'NonFatalErrorCount',
        'ReplayCount',
        'ReplayRolloverCount',
      ],
      gpuPortInfofields: [
        'Id',
        'Name',
        'LinkStatus',
        'PortProtocol',
        'PortType',
        'Health',
        'HealthRollup',
        'State',
      ],
      //gpgpu Processor
      gpgpu: [],
      gpgpuinfo: [],
      gpgpuProcessorEnvironmentMetricsInfo: [],
      gpgpuProcessorMemorySummaryInfo: [],
      gpgpuProcessorSystemInterfaceInfo: [],
      gpgpuProcessorMetricsInfo: [],
      gpgpuProcessorOptions: [],
      selectgpgpuProcessorDevice: '',
      gpuPortInfo: [],
      gpuProcessorData: [],
      gpuProcessoeDevicseInfo: [],
    };
  },
  watch: {
    processorInfo(val) {
      if (this.gpuProcessorData.length <= 0) {
        this.gpuProcessorData = val;
      }
    },
    gpuProcessorData(val) {
      this.gpgpuProcessorOptionBind(val);
    },
  },
  created() {
    this.gpuProcessorData = this.$store.getters['gpu/getGpuProcessorData'];
  },
  methods: {
    // Initialize dropdown options for parent component
    initializeDropdownOptions() {
      const gpuProcessorData =
        this.processorInfo || this.$store.getters['gpu/getGpuProcessorData'];
      if (gpuProcessorData && gpuProcessorData.length > 0) {
        this.gpgpuProcessorOptionBind(gpuProcessorData);
      }
    },

    gpgpuProcessorInfoChange(selectedval) {
      this.gpgpuinfo = [];
      this.gpgpuProcessorEnvironmentMetricsInfo = [];
      this.gpgpuProcessorMemorySummaryInfo = [];
      this.gpgpuProcessorSystemInterfaceInfo = [];
      this.gpgpuProcessorMetricsInfo = [];
      this.startLoader();
      this.gpuInventoryInt(selectedval);
      this.gpuProcessorInfo(selectedval);
      this.gpgpuPortInit(selectedval);
    },
    //GPGPU Memory
    //Processor Tab Start
    gpgpuProcessorOptionBind(val) {
      this.gpgpuProcessorOptions = [];
      let gpgpuOptionsVal = {};
      this.selectgpgpuProcessorDevice = '';
      this.gpuProcessoeDevicseInfo = val || [];
      if (this.gpuProcessoeDevicseInfo.length > 0) {
        this.gpuProcessoeDevicseInfo.forEach((val) => {
          if (this.gpuProcessoeDevicseInfo.length > 0) {
            gpgpuOptionsVal = {
              value: val.Id,
              text: val.Id,
            };
            this.gpgpuProcessorOptions.push(gpgpuOptionsVal);
            this.selectgpgpuProcessorDevice =
              this.gpgpuProcessorOptions[0].value;
          }
        });
        this.gpgpuProcessorInfoChange(this.selectgpgpuProcessorDevice);
      }
      // });
    },
    gpuInventoryInt(selectedval) {
      this.gpgpuinfo = [];
      var gpuInfovalue = {};
      const gpuFirmwareinfo =
        this.$store.getters['firmware/getGpuFirmwareinfo'];
      const FwVersion = 'FW_' + selectedval;
      gpuFirmwareinfo.forEach((val) => {
        if (FwVersion == val.Id) {
          gpuInfovalue = {
            Id: this.getValidValue(val.Id),
            Name: this.getValidValue(val.Name),
            Version: this.getValidValue(val.Version),
            Updateable: this.getValidValue(val.Updateable),
            HealthRollup: this.getValidValue(val.Status.HealthRollup),
            State: this.getValidValue(val.Status.HealthRollup),
          };
          this.gpgpuinfo.push(gpuInfovalue);
        }
      });
    },
    gpuProcessorInfo(selectedval) {
      var gpuEnvironmentValues = {};
      var getGpuEnvironmentInfo = {};
      this.gpgpuProcessorMemorySummaryInfo = [];
      this.gpuPortInfo = [];
      this.gpuProcessoeDevicseInfo.forEach((val) => {
        if (selectedval == val.Id) {
          this.$store
            .dispatch('gpu/getGpuEnvironmentInfo', val)
            .then(() => {
              getGpuEnvironmentInfo =
                this.$store.getters['gpu/getGpuEnvironmentInfo'] || {};
              if (getGpuEnvironmentInfo?.environmentMetricsResponse) {
                gpuEnvironmentValues = {
                  Name: this.getValidValue(
                    getGpuEnvironmentInfo?.environmentMetricsResponse?.Name,
                  ),
                  EnergyJoules: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse
                      ?.EnergyJoules?.Reading,
                  ),
                  EnergykWhReading: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse
                      ?.EnergyJoules?.Reading,
                  ),
                  PowerLimitWattsControlMode: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse
                      ?.PowerLimitWatts?.ControlMode,
                  ),
                  PowerLimitWattsReading: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse
                      ?.PowerLimitWatts?.Reading,
                  ),
                  PowerLimitWattsSetPoint: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse
                      ?.PowerLimitWatts?.SetPoint,
                  ),
                  PowerWattsReading: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse?.PowerWatts
                      ?.Reading,
                  ),
                  TemperatureCelsiusReading: this.getValidValue(
                    getGpuEnvironmentInfo.environmentMetricsResponse
                      ?.TemperatureCelsius?.Reading,
                  ),
                };

                this.gpgpuProcessorEnvironmentMetricsInfo = [];
                this.gpgpuProcessorEnvironmentMetricsInfo.push(
                  gpuEnvironmentValues,
                );
              }
              //calling the Processor Metrics function
              if (getGpuEnvironmentInfo.ProcessorMetricsResponse) {
                this.gpgpuProcessorMetricsInfoInit(getGpuEnvironmentInfo);
              }
              //calling the Processor Memory Summary function
              if (getGpuEnvironmentInfo.ProcessorMemorySummary) {
                this.gpgpuProcessorMemorySummaryInit(getGpuEnvironmentInfo);
              }
              //calling the Port function
              // if (val.Ports) {
              //   this.gpgpuPortInit(val);
              // }
            })
            .finally(() => {});
        }
      });
    },
    gpgpuProcessorMetricsInfoInit(getGpuEnvironmentInfo) {
      var GpuProcessorMetrics = {};
      GpuProcessorMetrics = {
        Name: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.Name,
        ),
        BandwidthPercent: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.BandwidthPercent,
        ),
        CorrectableECCErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.CacheMetricsTotal
            ?.LifeTime?.CorrectableECCErrorCount,
        ),
        UncorrectableECCErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.CacheMetricsTotal
            ?.LifeTime?.UncorrectableECCErrorCount,
        ),
        CoreVoltage: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.CoreVoltage?.Reading,
        ),
        PCIeRXBytes: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.Oem?.Nvidia
            ?.PCIeRXBytes,
        ),
        PCIeTXBytes: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.Oem?.Nvidia
            ?.PCIeTXBytes,
        ),
        SMUtilizationPercent: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.Oem?.Nvidia
            ?.SMUtilizationPercent,
        ),
        OperatingSpeedMHz: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.OperatingSpeedMHz,
        ),
        CorrectableErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.CorrectableErrorCount,
        ),
        FatalErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.FatalErrorCount,
        ),
        L0ToRecoveryCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.L0ToRecoveryCount,
        ),
        NAKReceivedCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.NAKReceivedCount,
        ),
        NAKSentCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.NAKSentCount,
        ),
        NonFatalErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.NonFatalErrorCount,
        ),
        ReplayCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.ReplayCount,
        ),
        ReplayRolloverCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMetricsResponse?.PCIeErrors
            ?.ReplayRolloverCount,
        ),
      };
      this.gpgpuProcessorMetricsInfo = [];
      this.gpgpuProcessorMetricsInfo.push(GpuProcessorMetrics);
    },
    gpgpuProcessorMemorySummaryInit(getGpuEnvironmentInfo) {
      this.gpgpuProcessorMemorySummaryInfo = [];
      var GpuProcessorMemorySummary = {};
      GpuProcessorMemorySummary = {
        Id: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMemorySummary?.Id,
        ),
        Name: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMemorySummary?.Name,
        ),
        OperatingSpeedMHz: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMemorySummary?.OperatingSpeedMHz,
        ),
        CorrectableECCErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMemorySummary?.LifeTime
            ?.CorrectableECCErrorCount,
        ),
        UncorrectableECCErrorCount: this.getValidValue(
          getGpuEnvironmentInfo.ProcessorMemorySummary?.LifeTime
            ?.UncorrectableECCErrorCount,
        ),
      };
      this.gpgpuProcessorMemorySummaryInfo = [];
      this.gpgpuProcessorMemorySummaryInfo.push(GpuProcessorMemorySummary);
    },
    gpgpuPortInit(selectedval) {
      var gpuProcessorPortData = {};
      this.gpuPortInfo = [];
      this.gpuProcessoeDevicseInfo.forEach((val) => {
        if (selectedval == val.Id) {
          if (val.Ports) {
            this.$store
              .dispatch('gpu/getgpuProcessorPortData', val)
              .then(() => {
                gpuProcessorPortData =
                  this.$store.getters['gpu/setgpuProcessorPortData'] || {};
                var gpuPortData = {};
                this.gpuPortInfo = [];
                gpuProcessorPortData.gpuPortCollection.forEach((val) => {
                  gpuPortData = {
                    Id: val.Id,
                    Name: val.Name,
                    LinkStatus: this.getValidValue(val.LinkStatus),
                    PortProtocol: this.getValidValue(val.PortProtocol),
                    PortType: this.getValidValue(val.PortType),
                    Health: this.getValidValue(val.Status.Health),
                    HealthRollup: this.getValidValue(val.Status.HealthRollup),
                    State: this.getValidValue(val.Status.State),
                  };
                  this.gpuPortInfo.push(gpuPortData);
                });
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
    //Processor Tab END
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
.table_auto {
  margin-bottom: 20px;
}
</style>
