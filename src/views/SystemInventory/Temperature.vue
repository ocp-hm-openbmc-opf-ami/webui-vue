<template>
  <div class="temperature-container" data-test-id="temperature-container">
    <!-- Temperature Table Card -->
    <div
      class="temperature-table card"
      data-test-id="temperature-card-temperatureInfo"
    >
      <div
        class="table-header"
        data-test-id="temperature-header-temperatureInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="temperature-title-temperatureInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.temperature.temperatureInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="temperature-table-temperatureInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="temperatureFields"
          :items="temperatureInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="temperature-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="temperature-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <template #cell(state)="{ value, unformatted, index }">
            <status-icon
              v-if="unformatted && unformatted !== 'NA'"
              :status="getSystemStatus(unformatted)"
              :data-test-id="`temperature-status-state-${index}`"
            />
            <span :data-test-id="`temperature-value-state-${index}`">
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
      temperatureFields: [
        {
          key: 'name',
          label: this.$t('pageSystemInventory.temperature.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'physicalContext',
          label: this.$t('pageSystemInventory.temperature.physicalContext'),
          class: 'text-left',
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.temperature.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'readingUnits',
          label: this.$t('pageSystemInventory.temperature.readingUnits'),
          class: 'text-center',
        },
        {
          key: 'reading',
          label: this.$t('pageSystemInventory.temperature.reading'),
          class: 'text-center',
        },
        {
          key: 'readingRangeMin',
          label: this.$t('pageSystemInventory.temperature.minReadingRange'),
          class: 'text-center',
        },
        {
          key: 'readingRangeMax',
          label: this.$t('pageSystemInventory.temperature.maxReadingRange'),
          class: 'text-center',
        },
        {
          key: 'readingType',
          label: this.$t('pageSystemInventory.temperature.readingType'),
          class: 'text-left',
          formatter: this.convertReadingType,
        },
        {
          key: 'upperThresholdFatal',
          label: this.$t('pageSystemInventory.temperature.upperThresholdFatal'),
          class: 'text-center',
        },
        {
          key: 'upperThresholdCritical',
          label: this.$t(
            'pageSystemInventory.temperature.upperThresholdCritical',
          ),
          class: 'text-center',
        },
        {
          key: 'lowerThresholdCritical',
          label: this.$t(
            'pageSystemInventory.temperature.lowerThresholdCritical',
          ),
          class: 'text-center',
        },
        {
          key: 'lowerThresholdFatal',
          label: this.$t('pageSystemInventory.temperature.lowerThresholdFatal'),
          class: 'text-center',
        },
      ],
    };
  },
  computed: {
    temperatureInfo() {
      return this.$store.getters['SystemStore/temperature'];
    },
  },
  methods: {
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
    convertReadingType(value) {
      if (value === null || value === undefined) return '';
      else
        return this.$t(
          `pageSystemInventory.readingType.${value.toLowerCase()}`,
        );
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
