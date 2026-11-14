<template>
  <div class="metrics-container" data-test-id="memoryMetrics-container">
    <!-- Memory Metrics Table Card -->
    <div
      class="metrics-table card"
      data-test-id="memoryMetrics-card-memoryMetricsInfo"
    >
      <div
        class="table-header"
        data-test-id="memoryMetrics-header-memoryMetricsInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="memoryMetrics-title-memoryMetricsInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.memoryMetrics.memortMetricsInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="memoryMetrics-table-memoryMetricsInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="MetricsFields"
          :items="memoryMetricsInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="metrics-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="memoryMetrics-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>
        </b-table>
      </div>
    </div>
  </div>
</template>

<script>
import IconInfo from '@carbon/icons-vue/es/information/20';

export default {
  components: {
    IconInfo,
  },
  data() {
    return {
      MetricsFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.memoryMetrics.id'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.memoryMetrics.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'bandwidthPercent',
          label: this.$t('pageSystemInventory.memoryMetrics.bandwidthPercent'),
          class: 'text-center',
        },
        {
          key: 'blockSizeBytes',
          label: this.$t('pageSystemInventory.memoryMetrics.blockSizeBytes'),
          class: 'text-center',
        },
        {
          key: 'blocBlocksWrittenksRead',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.blocBlocksWrittenksRead',
          ),
          class: 'text-center',
        },
        {
          key: 'blocksRead',
          label: this.$t('pageSystemInventory.memoryMetrics.blocksRead'),
          class: 'text-center',
        },
        {
          key: 'addressParityError',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.addressParityError',
          ),
          class: 'text-center',
        },
        {
          key: 'correctableECCError',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.correctableECCError',
          ),
          formatter: this.convertState,
        },
        {
          key: 'temperature',
          label: this.$t('pageSystemInventory.memoryMetrics.temperature'),
          formatter: this.convertState,
        },
        {
          key: 'dataLossDetected',
          label: this.$t('pageSystemInventory.memoryMetrics.dataLossDetected'),
          formatter: this.convertState,
        },
        {
          key: 'lastShutdownSuccess',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.lastShutdownSuccess',
          ),
          formatter: this.convertState,
        },
        {
          key: 'performanceDegraded',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.performanceDegraded',
          ),
        },
        {
          key: 'predictedMediaLifeLeftPercent',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.predictedMediaLifeLeftPercent',
          ),
        },
        {
          key: 'remainingSpareBlockPercentage',
          label: this.$t(
            'pageSystemInventory.memoryMetrics.remainingSpareBlockPercentage',
          ),
        },
        {
          key: 'operatingSpeedMHz',
          label: this.$t('pageSystemInventory.memoryMetrics.operatingSpeedMHz'),
        },
      ],
    };
  },
  computed: {
    memoryMetricsInfo() {
      return this.$store.getters['SystemStore/memoryMetrics'];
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
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
