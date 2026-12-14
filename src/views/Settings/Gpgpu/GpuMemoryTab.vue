<template>
  <div class="component-content" data-test-id="gpuMemoryTab-container">
    <!-- Memory Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuMemoryTab-section-memory"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuMemoryTab-title-memory">
          <icon-memory />
          {{ $t('gpgpu.gpgpuInterfaceMemoryContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuMemoryTab-table-memory"
          :fields="gpgpuMemoryinfofields"
          :items="gpgpuMemoryinfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- Memory Metrics Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuMemoryTab-section-memoryMetrics"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuMemoryTab-title-memoryMetrics">
          <icon-analytics />
          {{ $t('gpgpu.gpgpuInterfaceMemoryMetricsContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuMemoryTab-table-memoryMetrics"
          :fields="gpgpuMemoryMetricsInfofields"
          :items="gpgpuMemoryMetricsInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- Environment Metrics Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuMemoryTab-section-environmentMetrics"
    >
      <div class="table-header">
        <h3
          class="table-title"
          data-test-id="gpuMemoryTab-title-environmentMetrics"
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
          data-test-id="gpuMemoryTab-table-environmentMetrics"
          :fields="gpgpuMemoryEnvironmentMetricsInfofields"
          :items="gpgpuMemoryEnvironmentMetricsInfo"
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
import IconMemory from '@carbon/icons-vue/es/document--configuration/20';
import IconAnalytics from '@carbon/icons-vue/es/analytics/20';
import IconTemperature from '@carbon/icons-vue/es/temperature/20';

export default {
  components: {
    IconMemory,
    IconAnalytics,
    IconTemperature,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  data() {
    return {
      gpgpuMemoryinfofields: [
        'Id',
        'Name',
        'MemoryType',
        'OperatingSpeedMhz',
        'PartNumber',
        'ErrorCorrection',
        'Manufacturer',
        'RowRemappingFailed',
        'RowRemappingPending',
        'Health',
        'State',
      ],
      gpgpuMemoryEnvironmentMetricsInfofields: [
        'Id',
        'Name',
        'EnergyJoules',
        'EnergykWhReading',
        'PowerWattsReading',
        'TemperatureCelsiusReading',
      ],
      gpgpuMemoryMetricsInfofields: [
        'Id',
        'Name',
        'CorrectableECCErrorCount',
        'UncorrectableECCErrorCount',
        'OperatingSpeedMHz',
      ],

      //gpgpu Memory
      gpgpu_memoryinfo: [],
      gpgpuMemoryOptions: [],
      gpgpuMemoryinfo: [],
      gpgpuMemoryEnvironmentMetricsInfo: [],
      gpgpuMemoryMetricsInfo: [],
      selectgpgpuMemoryDevice: '',
      memoryDeviceCollections: '',
      gpgpuOptions: {},
    };
  },
  created() {
    this.gpgpuOptions = this.$store.getters['gpu/getGpuSystemsInfo'];
    this.memoryModuleInt(this.gpgpuOptions);
  },
  methods: {
    // Initialize dropdown options for parent component
    initializeDropdownOptions() {
      // GpuMemoryTab uses memoryModuleInt for initialization
      // This gets the GPU systems info and initializes memory options
      const gpuSystemsInfo = this.$store.getters['gpu/getGpuSystemsInfo'];
      if (gpuSystemsInfo) {
        this.memoryModuleInt(gpuSystemsInfo);
      }
    },

    // Method for parent to call when device changes
    gpgpuMemoryOptionBind() {
      // This method exists for compatibility with parent component calls
      this.initializeDropdownOptions();
    },

    //Memory Tab Start
    memoryModuleInt(getGpuSystemsInfo) {
      this.memoryDeviceCollections = [];
      this.gpgpuMemoryOptions = [];
      this.selectgpgpuMemoryDevice = '';
      let gpgpuMemoryVal = {};
      if (getGpuSystemsInfo.Memory) {
        this.startLoader();
        this.$store
          .dispatch('gpu/gpuMemoryInfo', getGpuSystemsInfo)
          .then(() => {
            this.memoryDeviceCollections =
              this.$store.getters['gpu/getMemoryDeviceCollections'] || {};
            if (this.memoryDeviceCollections.length > 0) {
              this.memoryDeviceCollections.forEach((val) => {
                gpgpuMemoryVal = {
                  value: val.Id,
                  text: val.Id,
                };
                this.gpgpuMemoryOptions.push(gpgpuMemoryVal);
                this.selectgpgpuMemoryDevice = this.gpgpuMemoryOptions[0].value;
              });
              this.gpgpuMemoryInfoChange(this.selectgpgpuMemoryDevice);
            } else {
              this.endLoader();
            }
          })
          .finally(() => {});
      }
    },
    gpgpuMemoryInfoChange(selectedval) {
      this.gpgpuMemoryinfo = [];
      this.gpgpuMemoryEnvironmentMetricsInfo = [];
      this.gpgpuMemoryMetricsInfo = [];
      this.memoryDeviceCollections.forEach((val) => {
        if (selectedval == val.Id) {
          if (this.memoryDeviceCollections.length > 0) {
            this.startLoader();
            let gpgpu_Memory_info = {
              Id: this.getValidValue(val.Id),
              Name: this.getValidValue(val.Name),
              MemoryType: this.getValidValue(val.MemoryDeviceType),
              OperatingSpeedMhz: this.getValidValue(val.OperatingSpeedMhz),
              PartNumber: this.getValidValue(val.PartNumber),
              ErrorCorrection: this.getValidValue(val.ErrorCorrection),
              Manufacturer: this.getValidValue(val.Manufacturer),
              RowRemappingFailed: this.getValidValue(
                val.Oem?.Nvidia?.RowRemappingFailed,
              ),
              RowRemappingPending: this.getValidValue(
                val.Oem?.Nvidia?.RowRemappingPending,
              ),
              Health: this.getValidValue(val?.Status?.Health),
              State: this.getValidValue(val?.Status?.State),
            };
            this.gpgpuMemoryinfo.push(gpgpu_Memory_info);
            if (val?.EnvironmentMetrics) {
              this.gpuMemoryEnvironmentMetricsInfo(
                val.EnvironmentMetrics['@odata.id'],
              );
            }
            if (val?.Metrics) {
              this.gpuMemoryMetricsInfo(val.Metrics['@odata.id']);
            } else {
              this.endLoader();
            }
          }
        }
      });
    },
    gpuMemoryEnvironmentMetricsInfo(url) {
      var memoryEnvironmentCollections = {};
      var gpuMemoryEnvironmentValues = {};
      this.$store
        .dispatch('gpu/gpuMemoryEnvironmentMetricsInfo', url)
        .then(() => {
          memoryEnvironmentCollections =
            this.$store.getters['gpu/getMemoryEnvironmentMetricsData'] || {};
          this.gpgpuMemoryEnvironmentMetricsInfo = [];
          gpuMemoryEnvironmentValues = {
            Id: this.getValidValue(memoryEnvironmentCollections.Id),
            Name: this.getValidValue(memoryEnvironmentCollections.Name),
            EnergyJoules: this.getValidValue(
              memoryEnvironmentCollections.EnergyJoules?.Reading,
            ),
            EnergykWhReading: this.getValidValue(
              memoryEnvironmentCollections.EnergykWh?.Reading,
            ),
            PowerWattsReading: this.getValidValue(
              memoryEnvironmentCollections.PowerWatts?.Reading,
            ),
            TemperatureCelsiusReading: this.getValidValue(
              memoryEnvironmentCollections.TemperatureCelsius?.Reading,
            ),
          };
          this.gpgpuMemoryEnvironmentMetricsInfo.push(
            gpuMemoryEnvironmentValues,
          );
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.endLoader();
        });
    },
    gpuMemoryMetricsInfo(url) {
      var memoryMetricsCollections = {};
      var gpuMemoryMetricsValues = {};
      this.$store
        .dispatch('gpu/gpuMemoryMetricsInfo', url)
        .then(() => {
          memoryMetricsCollections =
            this.$store.getters['gpu/getMemoryMetricsData'] || {};
          this.gpgpuMemoryMetricsInfo = [];
          gpuMemoryMetricsValues = {
            Id: this.getValidValue(memoryMetricsCollections.Id),
            Name: this.getValidValue(memoryMetricsCollections.Name),
            CorrectableECCErrorCount: this.getValidValue(
              memoryMetricsCollections?.LifeTime?.CorrectableECCErrorCount,
            ),
            UncorrectableECCErrorCount: this.getValidValue(
              memoryMetricsCollections?.LifeTime?.UncorrectableECCErrorCount,
            ),
            OperatingSpeedMHz: this.getValidValue(
              memoryMetricsCollections?.OperatingSpeedMHz,
            ),
          };
          this.gpgpuMemoryMetricsInfo.push(gpuMemoryMetricsValues);
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.endLoader();
        });
    },
    //Memory Tab END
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
