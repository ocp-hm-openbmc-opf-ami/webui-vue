<template>
  <div class="component-content" data-test-id="gpuChassisTab-container">
    <!-- Chassis Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuChassisTab-section-chassis"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuChassisTab-title-chassis">
          <icon-chassis />
          {{ $t('gpgpu.gpgpuInterfaceMemoryChassisContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuChassisTab-table-chassis"
          :fields="gpgpuChassisinfofields"
          :items="gpgpuChassisinfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- PCIe Devices Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuChassisTab-section-pcieDevices"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuChassisTab-title-pcieDevices">
          <icon-device />
          {{ $t('gpgpu.gpgpuInterfaceMemoryPcieDevicesContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuChassisTab-table-pcieDevices"
          :fields="gpgpuProcessorSystemInterfaceInfofields"
          :items="gpgpuProcessorSystemInterfaceInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- PCIe Functions Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuChassisTab-section-pcieFunctions"
    >
      <div class="table-header">
        <h3
          class="table-title"
          data-test-id="gpuChassisTab-title-pcieFunctions"
        >
          <icon-function />
          {{ $t('gpgpu.gpgpuInterfaceProcessorPcieFunctionContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuChassisTab-table-pcieFunctions"
          :fields="gpgpuChassisPCIeInfofields"
          :items="gpgpuChassisPCIeInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- Sensors Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="gpuChassisTab-section-sensors"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="gpuChassisTab-title-sensors">
          <icon-sensors />
          {{ $t('gpgpu.gpgpuInterfaceMemorySensorsInfoContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="gpuChassisTab-table-sensors"
          :fields="gpgpuChassisSensorInfofields"
          :items="gpgpuChassisSensorInfo"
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
import IconChassis from '@carbon/icons-vue/es/wifi--controller/20';
import IconDevice from '@carbon/icons-vue/es/devices/20';
import IconFunction from '@carbon/icons-vue/es/function/20';
import IconSensors from '@carbon/icons-vue/es/temperature/20';

export default {
  components: {
    IconChassis,
    IconDevice,
    IconFunction,
    IconSensors,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  data() {
    return {
      gpgpuChassisinfofields: [
        'Id',
        'Name',
        'ChassisType',
        'HeightMm',
        'DepthMm',
        'WidthMm',
        'PowerState',
        'LocationIndicatorActive',
        'Manufacturer',
        'SKU',
        'SerialNumber',
        'Health',
        'HealthRollup',
        'State',
        'UUID',
        'Model',
        'PartNumber',
      ],
      gpgpuChassisPCIeInfofields: [
        'Id',
        'Name',
        'DeviceId',
        'FunctionId',
        'SubsystemId',
        'SubsystemVendorId',
        'VendorId',
      ],
      gpgpuChassisSensorInfofields: [
        'Id',
        'Name',
        'Reading',
        'ReadingRangeMax',
        'ReadingType',
        'ReadingUnits',
        'health',
        'state',
      ],
      gpgpuProcessorSystemInterfaceInfofields: [
        'Id',
        'Name',
        'LanesInUse',
        'MaxLanes',
        'MaxPCIeType',
        'PCIeType',
        'PartNumber',
        'SerialNumber',
        'UUID',
        'Model',
        'Manufacturer',
      ],
      //gpgpu Chassis
      gpgpu_chassic_info: [],
      gpgpuChassisOptions: [],
      gpgpuChassisinfo: [],
      gpgpuChassisPCIeInfo: [],
      gpgpuChassisSensorInfo: [],
      gpgpuProcessorSystemInterfaceInfo: [],
      selectgpgpuChassisDevice: '',
      gpgpuOptions: [],
      chassisInfo: [],
    };
  },
  created() {
    this.chassisInfo = this.$store.getters['gpu/getGpgpuChassisData'];
    this.chassisInfo.forEach((val) => {
      var deviceName = val['@odata.id'].split('/').pop();
      if (
        deviceName.includes('GPU') &&
        !deviceName.includes('ERoT') &&
        !deviceName.includes('IRoT')
      ) {
        this.gpgpuOptions.push(val);
      }
    });
    // Call the bind method only once after all options are collected
    if (this.gpgpuOptions.length > 0) {
      this.gpgpuChassisOptionBind();
    }
  },
  methods: {
    // Initialize dropdown options for parent component
    initializeDropdownOptions() {
      this.gpgpuChassisOptionBind();
    },

    //GPGPU Chassis
    gpgpuChassisOptionBind() {
      this.gpgpuChassisOptions = [];
      this.selectgpgpuChassisDevice = [];
      let gpgpuOptionsVal = {};
      if (this.gpgpuOptions.length > 0) {
        this.gpgpuOptions.forEach((val) => {
          gpgpuOptionsVal = {
            value: val,
            text: val['@odata.id'].split('/').pop(),
          };
          this.gpgpuChassisOptions.push(gpgpuOptionsVal);
          this.selectgpgpuChassisDevice = this.gpgpuChassisOptions[0].value;
        });
        this.gpgpuChassisInfoChange(this.selectgpgpuChassisDevice);
      }
    },
    gpgpuChassisInfoChange(selectedval) {
      this.gpgpuProcessorSystemInterfaceInfo = [];
      this.gpgpuChassisPCIeInfo = [];
      var gpuChassisInfo = {};
      this.startLoader();
      this.$store
        .dispatch('gpu/gpgpuChassisInfoSelected', selectedval['@odata.id'])
        .then(() => {
          gpuChassisInfo =
            this.$store.getters['gpu/getgpuChassisSelectedInfo'] || {};
          let gpgpu_Chassis_info = {
            Id: this.getValidValue(gpuChassisInfo?.Id),
            Name: this.getValidValue(gpuChassisInfo?.Name),
            ChassisType: this.getValidValue(gpuChassisInfo?.ChassisType),
            HeightMm: this.getValidValue(gpuChassisInfo?.HeightMm),
            DepthMm: this.getValidValue(gpuChassisInfo?.DepthMm),
            WidthMm: this.getValidValue(gpuChassisInfo?.WidthMm),
            PowerState: this.getValidValue(gpuChassisInfo?.PowerState),
            LocationIndicatorActive: this.getValidValue(
              gpuChassisInfo?.LocationIndicatorActive,
            ),
            Manufacturer: this.getValidValue(gpuChassisInfo?.Manufacturer),
            SKU: this.getValidValue(gpuChassisInfo?.SKU),
            SerialNumber: this.getValidValue(gpuChassisInfo?.SerialNumber),
            Health: this.getValidValue(gpuChassisInfo?.Status.Health),
            HealthRollup: this.getValidValue(
              gpuChassisInfo?.Status.HealthRollup,
            ),
            State: this.getValidValue(gpuChassisInfo?.Status.State),
            UUID: this.getValidValue(gpuChassisInfo?.UUID),
            Model: this.getValidValue(gpuChassisInfo?.Model),
            PartNumber: this.getValidValue(gpuChassisInfo?.PartNumber),
          };
          this.gpgpuChassisinfo = [];
          this.gpgpuChassisinfo.push(gpgpu_Chassis_info);
          if (gpuChassisInfo?.PCIeDevices) {
            this.gpgpuPCIeDevicesInit(gpuChassisInfo?.PCIeDevices);
          }
          if (gpuChassisInfo?.Sensors) {
            this.gpuChassisSensorsInfo(gpuChassisInfo?.Sensors);
          } else {
            this.endLoader();
          }
        })
        .catch(({ message }) => {
          this.endLoader();
          this.errorToast(message);
        })
        .finally(() => {});
    },
    gpgpuPCIeDevicesInit(uri) {
      var getGpuPCIeInfo = {};
      this.$store
        .dispatch('gpu/getGPUPCIeData', uri)
        .then(() => {
          getGpuPCIeInfo = this.$store.getters['gpu/getGpuPCIeData'] || {};

          //Gpu Tab System Interface Tabel
          getGpuPCIeInfo.gpufPCIeFunctionCollection.forEach((val) => {
            const gpufPCIeFunctionValues = {
              Id: this.getValidValue(val.Id),
              Name: this.getValidValue(val.Name),
              LanesInUse: this.getValidValue(val.PCIeInterface?.LanesInUse),
              MaxLanes: this.getValidValue(val.PCIeInterface?.MaxLanes),
              MaxPCIeType: this.getValidValue(val.PCIeInterface?.MaxPCIeType),
              PCIeType: this.getValidValue(val.PCIeInterface?.PCIeType),
              PartNumber: this.getValidValue(val.PartNumber),
              SerialNumber: this.getValidValue(val.SerialNumber),
              UUID: this.getValidValue(val.UUID),
              Model: this.getValidValue(val.Model),
              Manufacturer: this.getValidValue(val.Manufacturer),
            };
            this.gpgpuProcessorSystemInterfaceInfo = [];
            this.gpgpuChassisPCIeInfo = [];
            this.gpgpuProcessorSystemInterfaceInfo.push(gpufPCIeFunctionValues);
          });
          //Chasis Tab PCIe Device Tabel
          getGpuPCIeInfo.pcieFunctionsDevicesValues.forEach((val) => {
            const gpufPCIeDeviceValues = {
              Id: this.getValidValue(val.Id),
              Name: this.getValidValue(val.Name),
              DeviceId: this.getValidValue(val.DeviceId),
              FunctionId: this.getValidValue(val.FunctionId),
              SubsystemId: this.getValidValue(val.SubsystemId),
              SubsystemVendorId: this.getValidValue(val.SubsystemVendorId),
              VendorId: this.getValidValue(val.VendorId),
            };
            this.gpgpuChassisPCIeInfo.push(gpufPCIeDeviceValues);
          });
        })
        .finally(() => {});
    },
    gpuChassisSensorsInfo(uri) {
      this.gpgpuChassisSensorInfo = [];
      var gpuSensorData = {};
      this.$store
        .dispatch('gpu/getgpuChassisSensors', uri)
        .then(() => {
          gpuSensorData = this.$store.getters['gpu/getGpuChassisSensorData'];
          this.gpgpuChassisSensorInfo = gpuSensorData;
        })
        .finally(() => {
          this.endLoader();
        });
    },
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
