<template>
  <div class="processor-container" data-test-id="processor-container">
    <!-- Processor Table Card -->
    <div
      class="processor-table card"
      data-test-id="processor-card-processorInfo"
    >
      <div class="table-header" data-test-id="processor-header-processorInfo">
        <div>
          <span
            class="table-title"
            data-test-id="processor-title-processorInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.processor.processorInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="processor-table-processorInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="processorFields"
          :items="processorInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="processor-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="processor-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <!-- Health -->
          <template #cell(health)="{ value, index }">
            <status-icon
              :status="statusIcon(value)"
              :data-test-id="`processor-status-health-${index}`"
            />
            <span :data-test-id="`processor-value-health-${index}`">
              {{ value }}
            </span>
          </template>

          <!-- State -->
          <template #cell(state)="{ value, index }">
            <status-icon
              :status="statusIcon(value)"
              :data-test-id="`processor-status-state-${index}`"
            />
            <span :data-test-id="`processor-value-state-${index}`">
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
      processorFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.processor.id'),
          class: 'text-left',
          sortable: true,
          formatter: this.dataFormatter,
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.processor.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.processor.manufacturer'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'model',
          label: this.$t('pageSystemInventory.processor.model'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'processorArchitecture',
          label: this.$t('pageSystemInventory.processor.processorArchitecture'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'processorType',
          label: this.$t('pageSystemInventory.processor.processorType'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'instructionSet',
          label: this.$t('pageSystemInventory.processor.instructionSet'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'maxSpeedMHz',
          label: this.$t('pageSystemInventory.processor.maxSpeedMHz'),
          class: 'text-center',
          sortable: true,
          formatter: this.dataFormatter,
        },
        {
          key: 'OperatingSpeedMHz',
          label: this.$t('pageSystemInventory.processor.operatingSpeedMHz'),
          class: 'text-center',
          formatter: this.dataFormatter,
        },
        {
          key: 'totalCores',
          label: this.$t('pageSystemInventory.processor.totalCores'),
          class: 'text-center',
          sortable: true,
        },
        {
          key: 'totalEnabledCores',
          label: this.$t('pageSystemInventory.processor.totalEnabledCores'),
          class: 'text-center',
          formatter: this.dataFormatter,
        },
        {
          key: 'totalThreads',
          label: this.$t('pageSystemInventory.processor.totalThreads'),
          class: 'text-center',
          sortable: true,
        },
        {
          key: 'socket',
          label: this.$t('pageSystemInventory.processor.socket'),
          class: 'text-center',
          formatter: this.dataFormatter,
        },
        {
          key: 'serialNumber',
          label: this.$t('pageSystemInventory.processor.serialNumuber'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'partNumber',
          label: this.$t('pageSystemInventory.processor.partNumuber'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'version',
          label: this.$t('pageSystemInventory.processor.version'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'assetTag',
          label: this.$t('pageSystemInventory.processor.assetTag'),
          class: 'text-left',
          formatter: this.dataFormatter,
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.processor.health'),
          class: 'text-center',
          formatter: this.dataFormatter,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.processor.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
      ],
    };
  },
  computed: {
    processorInfo() {
      return this.$store.getters['SystemStore/processors'];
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
