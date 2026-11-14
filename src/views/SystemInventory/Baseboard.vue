<template>
  <div class="baseboard-container" data-test-id="baseboard-container">
    <!-- Baseboard Table Card -->
    <div
      class="baseboard-table card"
      data-test-id="baseboard-card-baseBoardInfo"
    >
      <div class="table-header" data-test-id="baseboard-header-baseBoardInfo">
        <div>
          <span
            class="table-title"
            data-test-id="baseboard-title-baseBoardInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.baseBoard.baseBoardInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="baseboard-table-baseBoardInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="baseBoardFields"
          :items="baseBoardInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="baseboard-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="baseboard-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <!-- Status or LED indicators can be added here if needed -->
          <template #cell(indicatorLED)="{ value, index }">
            <status-icon
              :status="getIndicatorStatus(value)"
              :data-test-id="`baseboard-status-indicatorLED-${index}`"
            />
            <span :data-test-id="`baseboard-value-indicatorLED-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(powerState)="{ value, index }">
            <span
              :class="getPowerStateClass(value)"
              :data-test-id="`baseboard-value-powerState-${index}`"
            >
              {{ value }}
            </span>
          </template>

          <template #cell(state)="{ value, unformatted, index }">
            <status-icon
              v-if="unformatted && unformatted !== 'NA'"
              :status="getSystemStatus(unformatted)"
              :data-test-id="`baseboard-status-state-${index}`"
            />
            <span :data-test-id="`baseboard-value-state-${index}`">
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

export default {
  components: {
    IconInfo,
    StatusIcon,
  },
  data() {
    return {
      baseBoardFields: [
        {
          key: 'name',
          label: this.$t('pageSystemInventory.baseBoard.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'locationIndicatorActive',
          label: this.$t(
            'pageSystemInventory.baseBoard.locationIndicatorActive',
          ),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'model',
          label: this.$t('pageSystemInventory.baseBoard.model'),
          class: 'text-left',
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.baseBoard.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'powerState',
          label: this.$t('pageSystemInventory.baseBoard.powerState'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'assetTag',
          label: this.$t('pageSystemInventory.baseBoard.assetTag'),
          class: 'text-left',
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.baseBoard.manufacturer'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'partNumber',
          label: this.$t('pageSystemInventory.baseBoard.partNumber'),
          class: 'text-left',
        },
        {
          key: 'serialNumber',
          label: this.$t('pageSystemInventory.baseBoard.serialNumber'),
          class: 'text-left',
        },
      ],
    };
  },
  computed: {
    baseBoardInfo() {
      return this.$store.getters['SystemStore/baseBoard'];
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
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
