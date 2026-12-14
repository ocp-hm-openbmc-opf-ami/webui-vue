<template>
  <div
    class="gpgpu-component-container"
    data-test-id="baseBoard-container-root"
  >
    <!-- SNMP Style Tab Navigation - Outside content card -->
    <div
      class="baseboard-tabs-container"
      data-test-id="baseBoard-tabs-activeTab"
    >
      <div class="baseboard-tabs-wrapper">
        <div class="baseboard-tabs-group">
          <button
            v-if="fpgaDeviceBasedChecking"
            data-test-id="baseBoard-button-activeTab"
            :class="[
              'baseboard-tab-btn',
              { active: activeTab === 'assemblyTab' },
            ]"
            @click="activeTab = 'assemblyTab'"
          >
            <div
              class="baseboard-tab-label"
              data-test-id="baseBoard-label-assemblyTab"
            >
              <icon-assembly class="tab-icon" />
              <span>{{
                $t('gpgpu.baseboard.baseBoardInterfaceAssemblyTab') ||
                'Assembly'
              }}</span>
            </div>
          </button>
          <button
            data-test-id="baseBoard-button-activeTabSensors"
            :class="[
              'baseboard-tab-btn',
              { active: activeTab === 'sensorsTab' },
            ]"
            @click="activeTab = 'sensorsTab'"
          >
            <div
              class="baseboard-tab-label"
              data-test-id="baseBoard-label-sensorsTab"
            >
              <icon-sensors class="tab-icon" />
              <span>{{
                $t('gpgpu.baseboard.baseBoardInterfaceSensorsTab') || 'Sensors'
              }}</span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Content Card -->
    <div class="component-content card" data-test-id="baseBoard-card-content">
      <!-- Tab Content -->
      <div class="tab-content">
        <!-- BaseBoard Assembly Information Tab -->
        <div
          v-if="activeTab === 'assemblyTab' && fpgaDeviceBasedChecking"
          class="tab-pane active"
          data-test-id="baseBoard-section-assemblyTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="baseBoard-title-assemblyInformation"
              >
                <icon-assembly />
                {{
                  $t(
                    'gpgpu.baseboard.baseBoardInterfaceBaseBoardAssemblyContentTitle',
                  ) || 'BaseBoard Assembly Information'
                }}
              </h3>
            </div>
            <div class="table-scroll-wrapper">
              <b-table
                responsive="md"
                hover
                :fields="baseboard_infofields"
                :items="baseboard_info"
                :empty-text="$t('global.table.emptyMessage')"
                show-empty
                class="gpgpu-info-table auto_scroll"
                data-test-id="baseBoard-table-assembly"
              />
            </div>
          </div>
        </div>

        <!-- Chassis Sensors Information Tab -->
        <div
          v-if="activeTab === 'sensorsTab'"
          class="tab-pane active"
          data-test-id="baseBoard-section-sensorsTab"
        >
          <div class="gpgpu-table-container">
            <div class="table-header">
              <h3
                class="table-title"
                data-test-id="baseBoard-title-sensorsInformation"
              >
                <icon-sensors />
                {{
                  $t(
                    'gpgpu.baseboard.baseBoardInterfaceChassisSensorsInfoContentTitle',
                  ) || 'Chassis Sensors Information'
                }}
              </h3>
            </div>
            <div class="table-scroll-wrapper">
              <b-table
                responsive="md"
                hover
                :fields="baseboard_sensorfields"
                :items="baseboard_sensor"
                :empty-text="$t('global.table.emptyMessage')"
                show-empty
                class="gpgpu-info-table auto_scroll"
                data-test-id="baseBoard-table-sensors"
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

// Carbon Icons
import IconAssembly from '@carbon/icons-vue/es/data--1/20';
import IconSensors from '@carbon/icons-vue/es/temperature/20';

export default {
  components: {
    IconAssembly,
    IconSensors,
  },
  mixins: [BVToastMixin, LoadingBarMixin],
  props: {
    deviceInfo: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      activeTab: 'sensorsTab',
      baseboard_infofields: [
        'MemberId',
        'Name',
        'SerialNumber',
        'PartNumber',
        'ProductionDate',
        'Vendor',
        'Model',
        'PhysicalContext',
      ],
      baseboard_sensorfields: [
        'Name',
        'ReadingType',
        'ReadingUnits',
        'Reading',
      ],
      baseboard_info: [],
      baseboard_sensor: [],
      selectbaseboardAssemblyDevice: '',
      baseboardAssemblyOptions: [],
      //baseboard Chassis
      baseboardChassisOptions: [],
      baseboardChassisinfo: [],
      baseboardChassisSensorInfo: [],
      selectBaseBoardProcessorDevice: '',
      baseboardOptions: [],
      baseBoardAssemblyInfo: [],
    };
  },
  computed: {
    fpgaDeviceBasedChecking() {
      return this.$store.getters['gpu/getFpgaModelStatusInfo'];
    },
  },
  created() {
    // Set the default active tab based on device availability
    this.activeTab = this.fpgaDeviceBasedChecking
      ? 'assemblyTab'
      : 'sensorsTab';

    this.chassisInfo = this.$store.getters['gpu/getGpgpuChassisData'];
    this.chassisInfo.length > 0 &&
      this.chassisInfo.forEach((val) => {
        var deviceName = val['@odata.id'].split('/').pop();
        let baseboardDeviceName = this.fpgaDeviceBasedChecking
          ? 'Baseboard'
          : 'Chassis'; // adding the condition for checking the HGX or MGX
        if (
          deviceName.includes(baseboardDeviceName) &&
          !deviceName.includes('ERoT') &&
          !deviceName.includes('IRoT')
        ) {
          this.baseboardChassisOptions.push(val);
        }
      });
    this.baseBoardOptionBind();
  },
  methods: {
    baseBoardOptionBind() {
      if (this.baseboardChassisOptions.length > 0) {
        this.baseboardChassisOptions.forEach((val) => {
          let baseBoardOptionsVal = {
            value: val,
            text: val['@odata.id'].split('/').pop(),
          };
          this.baseboardOptions.push(baseBoardOptionsVal);
          this.selectBaseBoardProcessorDevice = this.baseboardOptions[0].value;
        });
        this.baseBoardInfoChange(this.selectBaseBoardProcessorDevice);
      }
    },
    baseBoardInfoChange(selectedval) {
      this.startLoader();
      this.$store
        .dispatch('gpu/getBaseBoardInfo', selectedval['@odata.id'])
        .then(() => {
          this.baseBoardInfo = this.$store.getters['gpu/getBaseBoardInfo'];
          if (this.baseBoardInfo?.Assembly) {
            this.$store
              .dispatch(
                'gpu/getBaseBoardAssembly',
                this.baseBoardInfo.Assembly['@odata.id'],
              )
              .then(() => {
                const baseBoardAssembly =
                  this.$store.getters['gpu/getBaseBoardAssemblyInfo'];
                this.baseboard_info = baseBoardAssembly;
              })
              .finally(() => {});
          }
          if (this.baseBoardInfo?.Sensors) {
            this.$store
              .dispatch(
                'gpu/getBaseBoardSensor',
                this.baseBoardInfo.Sensors['@odata.id'],
              )
              .then(() => {
                const baseBoardSesors =
                  this.$store.getters['gpu/getBaseBoardSensorData'];
                this.baseboard_sensor = baseBoardSesors;
              })
              .catch(({ message }) => this.errorToast(message))
              .finally(() => {
                this.endLoader();
              });
          } else {
            this.endLoader();
          }
        })
        .catch(({ message }) => {
          this.endLoader();
          this.errorToast(message);
        });
    },
  },
};
</script>
<style src="./Gpgpu.scss" lang="scss" scoped></style>
