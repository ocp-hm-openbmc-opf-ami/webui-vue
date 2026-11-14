<template>
  <div class="system-container" data-test-id="system-container">
    <!-- System Table Card -->
    <div class="system-table card" data-test-id="system-card-systemInfo">
      <div class="table-header" data-test-id="system-header-systemInfo">
        <div>
          <span class="table-title" data-test-id="system-title-systemInfo">
            <icon-info></icon-info>
            {{ $t('pageSystemInventory.system.systemInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="system-table-systemInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="systemFields"
          :items="systemInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="system-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="system-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <template #cell(indicatorLED)="{ value, index }">
            <status-icon
              :status="getIndicatorStatus(value)"
              :data-test-id="`system-status-indicatorLED-${index}`"
            />
            <span :data-test-id="`system-value-indicatorLED-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(powerState)="{ value, index }">
            <span
              :class="getPowerStateClass(value)"
              :data-test-id="`system-value-powerState-${index}`"
            >
              {{ value }}
            </span>
          </template>

          <template #cell(state)="{ value, unformatted, index }">
            <status-icon
              v-if="unformatted && unformatted !== 'NA'"
              :status="getSystemStatus(unformatted)"
              :data-test-id="`system-status-state-${index}`"
            />
            <span :data-test-id="`system-value-state-${index}`">
              {{ value }}
            </span>
          </template>
        </b-table>
      </div>
    </div>
  </div>
</template>
<script>
import StatusIcon from '@/components/Global/StatusIcon';
import IconInfo from '@carbon/icons-vue/es/information/20';

export default {
  components: {
    StatusIcon,
    IconInfo,
  },
  data() {
    return {
      systemFields: [
        {
          key: 'name',
          label: this.$t('pageSystemInventory.system.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'description',
          label: this.$t('pageSystemInventory.system.description'),
          class: 'text-left',
        },
        {
          key: 'locationIndicatorActive',
          label: this.$t('pageSystemInventory.system.locationIndicatorActive'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.system.manufacturer'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'powerState',
          label: this.$t('pageSystemInventory.system.powerState'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'serialNumber',
          label: this.$t('pageSystemInventory.system.serialNumber'),
          class: 'text-left',
          formatter: this.naFormatter,
        },
        {
          key: 'partNumber',
          label: this.$t('pageSystemInventory.system.partNumber'),
          class: 'text-left',
          formatter: this.naFormatter,
        },
        {
          key: 'systemType',
          label: this.$t('pageSystemInventory.system.systemType'),
          class: 'text-left',
          sortable: true,
          formatter: this.convertSystemType,
        },
        {
          key: 'assetTag',
          label: this.$t('pageSystemInventory.system.assetTag'),
          class: 'text-left',
          formatter: this.naFormatter,
        },
        {
          key: 'biosVersion',
          label: this.$t('pageSystemInventory.system.biosVersion'),
          class: 'text-left',
          formatter: this.naFormatter,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.system.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.system.health'),
          class: 'text-center',
          formatter: this.naFormatter,
        },
      ],
    };
  },
  computed: {
    systemInfo() {
      return this.$store.getters['SystemStore/systems'];
    },
  },
  methods: {
    getIndicatorStatus(value) {
      if (value === true) return 'warning';
      if (value === false) return 'success';
      return 'info';
    },
    getSystemStatus(value) {
      if (!value || value === 'NA') return 'info';
      const v = value.toLowerCase();
      if (v === 'enabled') return 'success';
      if (v === 'unavailableoffline') return 'danger';
      if (
        [
          'disabled',
          'standbyoffline',
          'standbyspare',
          'absent',
          'quiesced',
        ].includes(v)
      )
        return 'warning';
      return 'info';
    },
    getPowerStateClass(value) {
      if (!value) return '';
      switch (value) {
        case 'On':
          return 'text-success font-weight-bold';
        case 'Off':
          return 'text-danger';
        case 'PoweringOn':
        case 'PoweringOff':
          return 'text-warning';
        default:
          return '';
      }
    },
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
    convertSystemType(value) {
      // Enum values : Physical and Composed
      if (value === null || value === undefined)
        return this.$t(global.action.na);
      const key = String(value).toLowerCase();
      const translated = this.$t(`pageSystemInventory.system.${key}`);
      return translated || String(value);
    },
    naFormatter(value) {
      if (value === null || value === undefined || value === '') return 'NA';
      return value;
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
