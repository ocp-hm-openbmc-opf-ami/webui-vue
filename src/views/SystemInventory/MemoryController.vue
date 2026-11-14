<template>
  <div class="memory-container" data-test-id="memoryController-container">
    <!-- Memory Controller Table Card -->
    <div
      class="memory-table card"
      data-test-id="memoryController-card-memoryControllerInfo"
    >
      <div
        class="table-header"
        data-test-id="memoryController-header-memoryControllerInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="memoryController-title-memoryControllerInfo"
          >
            <icon-info />
            {{
              $t('pageSystemInventory.memoryController.memoryControllerInfo')
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="memoryController-table-memoryControllerInfo"
          hover
          show-empty
          :fields="memoryControllerFields"
          :items="memoryControllerInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="memory-info-table"
        >
          <!-- Health -->
          <template #cell(health)="{ value, index }">
            <status-icon
              :status="statusIcon(value)"
              :data-test-id="`memoryController-status-health-${index}`"
            />
            <span :data-test-id="`memoryController-value-health-${index}`">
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
      memoryControllerFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.memoryController.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.memoryController.name'),
        },
        {
          key: 'capacityMiB',
          label: this.$t('pageSystemInventory.memoryController.capacityMiB'),
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.memoryController.manufacturer'),
        },
        {
          key: 'serialNumuber',
          label: this.$t('pageSystemInventory.memoryController.serialNumuber'),
        },
        {
          key: 'partNumuber',
          label: this.$t('pageSystemInventory.memoryController.partNumuber'),
        },
        {
          key: 'sparePartNumber',
          label: this.$t(
            'pageSystemInventory.memoryController.sparePartNumber',
          ),
        },
        {
          key: 'baseModuleType',
          label: this.$t('pageSystemInventory.memoryController.baseModuleType'),
        },
        {
          key: 'busWidthBits',
          label: this.$t('pageSystemInventory.memoryController.busWidthBits'),
        },
        {
          key: 'dataWidthBits',
          label: this.$t('pageSystemInventory.memoryController.dataWidthBits'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.memoryController.health'),
          formatter: this.dataFormatter,
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.memoryController.state'),
          formatter: this.convertState,
        },
        {
          key: 'operatingSpeedMhz',
          label: this.$t(
            'pageSystemInventory.memoryController.operatingSpeedMhz',
          ),
        },
        {
          key: 'memoryType',
          label: this.$t('pageSystemInventory.memoryController.memoryType'),
        },
        {
          key: 'allowedSpeedsMHz',
          label: this.$t(
            'pageSystemInventory.memoryController.allowedSpeedsMHz',
          ),
        },
        {
          key: 'serviceLabel',
          label: this.$t('pageSystemInventory.memoryController.serviceLabel'),
        },
      ],
    };
  },
  computed: {
    memoryControllerInfo() {
      return this.$store.getters['SystemStore/memoryController'];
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
