<template>
  <div class="thermal-container" data-test-id="thermal-container">
    <!-- Thermal Table Card -->
    <div class="thermal-table card" data-test-id="thermal-card-fanInfo">
      <div class="table-header" data-test-id="thermal-header-fanInfo">
        <div>
          <span class="table-title" data-test-id="thermal-title-fanInfo">
            <icon-info />
            {{ $t('pageSystemInventory.thermal.fanInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="thermal-table-fanInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="thermalFields"
          :items="thermalFanInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="thermal-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="thermal-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <!-- Health -->
          <template #cell(health)="{ value, index }">
            <status-icon
              :status="statusIcon(value)"
              :data-test-id="`thermal-status-health-${index}`"
            />
            <span :data-test-id="`thermal-value-health-${index}`">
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
      thermalFields: [
        {
          key: 'name',
          label: this.$t('pageSystemInventory.thermal.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.thermal.health'),
          class: 'text-center',
          formatter: this.dataFormatter,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.thermal.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
        {
          key: 'readingRPM',
          label: this.$t('pageSystemInventory.thermal.readingRPM'),
          class: 'text-center',
        },
        {
          key: 'minReadingRange',
          label: this.$t('pageSystemInventory.thermal.minReadingRange'),
          class: 'text-center',
        },
        {
          key: 'maxReadingRange',
          label: this.$t('pageSystemInventory.thermal.maxReadingRange'),
          class: 'text-center',
        },
      ],
    };
  },
  computed: {
    thermalFanInfo() {
      return this.$store.getters['SystemStore/fans'];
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
