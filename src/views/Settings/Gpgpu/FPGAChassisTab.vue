<template>
  <div class="component-content" data-test-id="fPGAChassisTab-container">
    <!-- Chassis Info Section -->
    <div
      class="gpgpu-table-container"
      data-test-id="fPGAChassisTab-section-chassis"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="fPGAChassisTab-title-chassis">
          <icon-chassis />
          {{ $t('gpgpu.fpga.fpgaInterfaceChassisContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="fPGAChassisTab-table-chassis"
          :fields="fpgaChassisinfofields"
          :items="fpgaChassisinfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
        ></b-table>
      </div>
    </div>

    <!-- Sensors Info Section -->
    <div
      v-if="fpgaDeviceBasedChecking"
      class="gpgpu-table-container"
      data-test-id="fPGAChassisTab-section-sensors"
    >
      <div class="table-header">
        <h3 class="table-title" data-test-id="fPGAChassisTab-title-sensors">
          <icon-sensors />
          {{ $t('gpgpu.fpga.fpgaInterfaceSensorsInfoContentTitle') }}
        </h3>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          responsive="md"
          hover
          data-test-id="fPGAChassisTab-table-sensors"
          :fields="fpgaChassisSensorInfofields"
          :items="fpgaChassisSensorInfo"
          :empty-text="$t('global.table.emptyMessage')"
          show-empty
          class="gpgpu-info-table auto_scroll"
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
import IconChassis from '@carbon/icons-vue/es/wifi--controller/20';
import IconSensors from '@carbon/icons-vue/es/temperature/20';

export default {
  components: {
    IconChassis,
    IconSensors,
  },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  props: {
    deviceInfo: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      fpgaChassisinfofields: [
        'Id',
        'Name',
        'Manufacturer',
        'ChassisType',
        'ProcessorType',
        'Health',
        'HealthRollup',
        'State',
        'LocationIndicatorActive',
        'Manufacturer',
        'SKU',
      ],
      fpgaChassisSensorInfofields: [
        'id',
        'name',
        'physicalContext',
        'health',
        'state',
        'currentValue',
        'lowerCaution',
        'upperCaution',
        'lowerCritical',
        'upperCritical',
        'units',
      ],
      //fpga Chassis
      fpgaChassisOptions: [],
      fpgaChassisinfo: [],
      fpgaChassisSensorInfo: [],
      selectfpgaChassisDevice: '',
      fpgaOptions: [],
      fpgaProcessoeDevicseInfo: [],
    };
  },
  computed: {
    fpgaDeviceBasedChecking() {
      return this.$store.getters['gpu/getFpgaModelStatusInfo'];
    },
  },
  created() {
    this.chassisInfo = this.$store.getters['gpu/getGpgpuChassisData'];
    this.chassisInfo.length > 0 &&
      this.chassisInfo.forEach((val) => {
        var deviceName = val['@odata.id'].split('/').pop();
        if (
          deviceName.includes('FPGA') &&
          !deviceName.includes('ERoT') &&
          !deviceName.includes('IRoT')
        ) {
          this.fpgaOptions.push(val);
          //Chassis Tab
        }
      });
    this.fpgaChassisOptionBind();
  },
  methods: {
    // Initialize dropdown options for parent component
    initializeDropdownOptions() {
      this.fpgaChassisOptionBind();
    },

    //DropDown Change action
    gpgpuChassisInfoChange(selectedval) {
      this.fpgaChassisInfoChange(selectedval);
    },
    //fpga Info
    fpgaChassisOptionBind() {
      if (this.fpgaOptions.length > 0) {
        this.fpgaOptions.forEach((val) => {
          let fpgaOptionsVal = {
            value: val,
            text: val['@odata.id'].split('/').pop(),
          };
          this.fpgaChassisOptions.push(fpgaOptionsVal);
          this.selectfpgaChassisDevice = this.fpgaChassisOptions[0].value;
        });
        this.fpgaChassisInfoChange(this.selectfpgaChassisDevice);
      }
    },
    //Chassis Tab Start
    fpgaChassisInfoChange(selectedval) {
      var fpgaChassisData = {};
      this.fpgaChassisSensorInfo = [];
      this.fpgaChassisinfo = [];
      this.startLoader();
      this.$store
        .dispatch('gpu/getFpgaInfo', selectedval['@odata.id'])
        .then(() => {
          const fpgaVal = this.$store.getters['gpu/getFpgaInfoData'];
          fpgaChassisData = {
            Id: this.getValidValue(fpgaVal.Id),
            Name: this.getValidValue(fpgaVal.Name),
            ChassisType: this.getValidValue(fpgaVal.ChassisType),
            ProcessorType: this.getValidValue(fpgaVal.ProcessorType),
            Health: this.getValidValue(fpgaVal.Status.Health),
            State: this.getValidValue(fpgaVal.Status.State),
            HealthRollup: this.getValidValue(fpgaVal.Status.HealthRollup),
            SKU: this.getValidValue(fpgaVal.SKU),
            LocationIndicatorActive: this.getValidValue(
              fpgaVal.LocationIndicatorActive,
            ),
            Manufacturer: this.getValidValue(fpgaVal.Manufacturer),
          };
          this.fpgaChassisinfo = [];
          this.fpgaChassisinfo.push(fpgaChassisData);
          if (fpgaVal.Sensors) {
            this.fpgaSensorInfoChange(fpgaVal.Sensors);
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

    fpgaSensorInfoChange(sensorUrl) {
      this.fpgaChassisSensorInfo = [];
      this.$store
        .dispatch('gpu/getFpgaSensors', sensorUrl)
        .then(() => {
          const fpgaSensorData = this.$store.getters['gpu/getFpgaSensorData'];
          this.fpgaChassisSensorInfo = fpgaSensorData;
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.endLoader();
        });
    },
    //Chassis Tab End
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
