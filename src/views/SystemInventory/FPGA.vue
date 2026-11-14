<template>
  <div class="fpga-container" data-test-id="fpga-container">
    <!-- FPGA Table Card -->
    <div class="fpga-table card" data-test-id="fpga-card-fpgaInfo">
      <div class="table-header" data-test-id="fpga-header-fpgaInfo">
        <div>
          <span class="table-title" data-test-id="fpga-title-fpgaInfo">
            <icon-info />
            {{ $t('pageSystemInventory.processorFPGA.info') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="fpga-table-fpgaInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="processorFpgaFields"
          :items="processorFpgaInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="fpga-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="fpga-text-tableBusy"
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
      processorFpgaFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.processorFPGA.id'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.processorFPGA.name'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'firmwareId',
          label: this.$t('pageSystemInventory.processorFPGA.firmwareId'),
          class: 'text-left',
        },
        {
          key: 'firmwareManufacturer',
          label: this.$t(
            'pageSystemInventory.processorFPGA.firmwareManufacturer',
          ),
          class: 'text-left',
        },
        {
          key: 'fpgaType',
          label: this.$t('pageSystemInventory.processorFPGA.fpgaType'),
          class: 'text-left',
        },
        {
          key: 'interfaceType',
          label: this.$t('pageSystemInventory.processorFPGA.interfaceType'),
          class: 'text-left',
        },
        {
          key: 'fpgaModel',
          label: this.$t('pageSystemInventory.processorFPGA.model'),
          class: 'text-left',
        },
        {
          key: 'pcieVirtualFunctions',
          label: this.$t(
            'pageSystemInventory.processorFPGA.pcieVirtualFunctions',
          ),
          class: 'text-center',
        },
        {
          key: 'programmableFromHost',
          label: this.$t(
            'pageSystemInventory.processorFPGA.programmableFromHost',
          ),
          class: 'text-center',
          formatter: this.convertState,
        },
      ],
    };
  },
  computed: {
    processorFpgaInfo() {
      return this.$store.getters['SystemStore/fpga'];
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
