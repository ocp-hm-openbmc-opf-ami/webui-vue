<template>
  <div class="pcie-container" data-test-id="pcieDevice-container">
    <!-- PCIe Device Table Card -->
    <div class="pcie-table card" data-test-id="pcieDevice-card-pcieDeviceInfo">
      <div class="table-header" data-test-id="pcieDevice-header-pcieDeviceInfo">
        <div>
          <span
            class="table-title"
            data-test-id="pcieDevice-title-pcieDeviceInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.pcieDevice.pcieDeviceInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="pcieDevice-table-pcieDeviceInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="pcieDeviceFields"
          :items="pcieDeviceInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="pcie-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="pcieDevice-text-tableBusy"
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
      pcieDeviceFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.pcieDevice.id'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.pcieDevice.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.pcieDevice.manufacturer'),
          class: 'text-left',
        },
        {
          key: 'assetTag',
          label: this.$t('pageSystemInventory.pcieDevice.assetTag'),
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.pcieDevice.state'),
          formatter: this.convertState,
        },
      ],
    };
  },
  computed: {
    pcieDeviceInfo() {
      return this.$store.getters['SystemStore/pcieDevice'];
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
