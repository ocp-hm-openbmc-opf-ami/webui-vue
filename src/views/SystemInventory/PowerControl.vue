<template>
  <div class="power-container" data-test-id="powerControl-container">
    <!-- Power Control Table Card -->
    <div class="power-table card" data-test-id="powerControl-card-powerInfo">
      <div class="table-header" data-test-id="powerControl-header-powerInfo">
        <div>
          <span class="table-title" data-test-id="powerControl-title-powerInfo">
            <icon-info />
            {{ $t('pageSystemInventory.power.powerInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="powerControl-table-powerInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="powerControlFields"
          :items="powerInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="power-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="powerControl-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <!-- Health -->
          <template #cell(health)="{ value, index }">
            <status-icon
              :status="statusIcon(value)"
              :data-test-id="`powerControl-status-health-${index}`"
            />
            <span :data-test-id="`powerControl-value-health-${index}`">
              {{ value }}
            </span>
          </template>
        </b-table>
      </div>
    </div>
  </div>
</template>

<script>
import IconInfo from '@carbon/icons-vue/es/information/20';
import StatusIcon from '@/components/Global/StatusIcon';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';

export default {
  components: {
    IconInfo,
    StatusIcon,
  },
  mixins: [DataFormatterMixin],
  data() {
    return {
      powerControlFields: [
        {
          key: 'name',
          label: this.$t('pageSystemInventory.power.name'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.power.manufacturer'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'model',
          label: this.$t('pageSystemInventory.power.model'),
        },
        {
          key: 'efficiencyPercent',
          label: this.$t('pageSystemInventory.power.efficiencyPercent'),
        },
        {
          key: 'firmwareVersion',
          label: this.$t('pageSystemInventory.power.firmwareVersion'),
        },
        {
          key: 'powerCapacityWatts',
          label: this.$t('pageSystemInventory.power.powerCapacityWatts'),
        },
        {
          key: 'PowerSupplyType',
          label: this.$t('pageSystemInventory.power.PowerSupplyType'),
        },
        {
          key: 'SerialNumber',
          label: this.$t('pageSystemInventory.power.SerialNumber'),
          formatter: this.naFormatter,
        },
        {
          key: 'partNumber',
          label: this.$t('pageSystemInventory.power.partNumber'),
          formatter: this.naFormatter,
        },
        {
          key: 'sparePartNumber',
          label: this.$t('pageSystemInventory.power.sparePartNumber'),
          formatter: this.naFormatter,
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.power.health'),
          formatter: this.dataFormatter,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.power.state'),
          formatter: this.convertState,
        },
      ],
    };
  },
  computed: {
    powerInfo() {
      return this.$store.getters['SystemStore/power'];
    },
  },
  methods: {
    convertState(value) {
      if (value === null || value === undefined) return '';
      const valueType = typeof value;
      let status = value;
      switch (valueType) {
        case 'string':
          status = this.$t(`global.status.${value.toLowerCase()}`);
          break;
        case 'boolean':
          status = this.$t(`global.status.${String(value).toLowerCase()}`);
          break;
        default:
          return String(value);
      }
      if (status !== value) return status;
      else return value;
    },
    naFormatter(value) {
      if (value === null || value === undefined || value === '') return 'NA';
      return value;
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
