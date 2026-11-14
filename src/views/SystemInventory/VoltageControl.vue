<template>
  <div class="voltage-container" data-test-id="voltageControl-container">
    <!-- Voltage Control Table Card -->
    <div
      class="voltage-table card"
      data-test-id="voltageControl-card-voltageControlInfo"
    >
      <div
        class="table-header"
        data-test-id="voltageControl-header-voltageControlInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="voltageControl-title-voltageControlInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.voltage.voltageControlInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="voltageControl-table-voltageControlInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="voltageFields"
          :items="temperatureInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="voltage-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="voltageControl-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <template #cell(state)="{ value, unformatted, index }">
            <status-icon
              v-if="unformatted && unformatted !== 'NA'"
              :status="getSystemStatus(unformatted)"
              :data-test-id="`voltageControl-status-state-${index}`"
            />
            <span :data-test-id="`voltageControl-value-state-${index}`">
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
      voltageFields: [
        {
          key: 'name',
          label: this.$t('pageSystemInventory.voltage.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.voltage.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'readingUnits',
          label: this.$t('pageSystemInventory.voltage.readingUnits'),
          class: 'text-center',
        },
        {
          key: 'reading',
          label: this.$t('pageSystemInventory.voltage.reading'),
          class: 'text-center',
        },
        {
          key: 'readingRangeMin',
          label: this.$t('pageSystemInventory.voltage.minReadingRange'),
          class: 'text-center',
        },
        {
          key: 'readingRangeMax',
          label: this.$t('pageSystemInventory.voltage.maxReadingRange'),
          class: 'text-center',
        },
        {
          key: 'readingType',
          label: this.$t('pageSystemInventory.voltage.readingType'),
          class: 'text-left',
          formatter: this.convertReadingType,
        },
        {
          key: 'upperThresholdFatal',
          label: this.$t('pageSystemInventory.voltage.upperThresholdFatal'),
          class: 'text-center',
        },
        {
          key: 'upperThresholdCritical',
          label: this.$t('pageSystemInventory.voltage.upperThresholdCritical'),
          class: 'text-center',
        },
        {
          key: 'lowerThresholdCritical',
          label: this.$t('pageSystemInventory.voltage.lowerThresholdCritical'),
          class: 'text-center',
        },
        {
          key: 'lowerThresholdFatal',
          label: this.$t('pageSystemInventory.voltage.lowerThresholdFatal'),
          class: 'text-center',
        },
      ],
    };
  },
  computed: {
    temperatureInfo() {
      return this.$store.getters['SystemStore/voltage'];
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
