<template>
  <div class="assembly-container" data-test-id="assembly-container">
    <!-- Assembly Table Card -->
    <div class="assembly-table card" data-test-id="assembly-card-assemblyInfo">
      <div class="table-header" data-test-id="assembly-header-assemblyInfo">
        <div>
          <span class="table-title" data-test-id="assembly-title-assemblyInfo">
            <icon-info />
            {{ $t('pageSystemInventory.memoryAssembly.assemblyInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="assembly-table-assemblyInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="assemblyFields"
          :items="memoryAssemblyInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="assembly-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="assembly-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <!-- Health -->
          <template #cell(health)="{ value, index }">
            <status-icon
              :status="statusIcon(value)"
              :data-test-id="`assembly-status-health-${index}`"
            />
            <span :data-test-id="`assembly-value-health-${index}`">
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
      assemblyFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.memoryAssembly.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.memoryAssembly.name'),
        },
        {
          key: 'binaryDataURI',
          label: this.$t('pageSystemInventory.memoryAssembly.binaryDataURI'),
        },
        {
          key: 'description',
          label: this.$t('pageSystemInventory.memoryAssembly.description'),
        },
        {
          key: 'engineeringChangeLevel',
          label: this.$t(
            'pageSystemInventory.memoryAssembly.engineeringChangeLevel',
          ),
        },
        {
          key: 'model',
          label: this.$t('pageSystemInventory.memoryAssembly.model'),
        },
        {
          key: 'partNumber',
          label: this.$t('pageSystemInventory.memoryAssembly.partNumber'),
        },
        {
          key: 'sku',
          label: this.$t('pageSystemInventory.memoryAssembly.sku'),
        },
        {
          key: 'serialNumber',
          label: this.$t('pageSystemInventory.memoryAssembly.serialNumber'),
        },
        {
          key: 'sparePartNumber',
          label: this.$t('pageSystemInventory.memoryAssembly.sparePartNumber'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.memoryAssembly.health'),
          formatter: this.dataFormatter,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.memoryAssembly.state'),
          formatter: this.convertState,
        },
        {
          key: 'vendor',
          label: this.$t('pageSystemInventory.memoryAssembly.vendor'),
        },
        {
          key: 'version',
          label: this.$t('pageSystemInventory.memoryAssembly.version'),
        },
      ],
    };
  },
  computed: {
    memoryAssemblyInfo() {
      return this.$store.getters['SystemStore/memoryAssembly'];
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
