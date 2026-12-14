<template>
  <div class="pcie-container" data-test-id="pcieFunction-container">
    <!-- PCIe Function Table Card -->
    <div
      class="pcie-table card"
      data-test-id="pcieFunction-card-pcieFunctionInfo"
    >
      <div
        class="table-header"
        data-test-id="pcieFunction-header-pcieFunctionInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="pcieFunction-title-pcieFunctionInfo"
          >
            <icon-info />
            {{ $t('pageSystemInventory.pcieFunction.pcieFunctionInfo') }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="pcieFunction-table-pcieFunctionInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="pcieFunctionFields"
          :items="pcieFunctionInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="pcie-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="pcieFunction-text-tableBusy"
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
      pcieFunctionFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.pcieFunction.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.pcieFunction.name'),
        },
        {
          key: 'deviceClass',
          label: this.$t('pageSystemInventory.pcieFunction.deviceClass'),
        },
        {
          key: 'classCode',
          label: this.$t('pageSystemInventory.pcieFunction.classCode'),
        },
        {
          key: 'deviceId',
          label: this.$t('pageSystemInventory.pcieFunction.deviceId'),
        },
        {
          key: 'vendorId',
          label: this.$t('pageSystemInventory.pcieFunction.vendorId'),
        },
        {
          key: 'functionId',
          label: this.$t('pageSystemInventory.pcieFunction.functionId'),
        },
        {
          key: 'functionType',
          label: this.$t('pageSystemInventory.pcieFunction.functionType'),
        },
        {
          key: 'revisionId',
          label: this.$t('pageSystemInventory.pcieFunction.revisionId'),
        },
        {
          key: 'subSystemVendorId',
          label: this.$t('pageSystemInventory.pcieFunction.subSystemVendorId'),
        },
      ],
    };
  },
  computed: {
    pcieFunctionInfo() {
      return this.$store.getters['SystemStore/pcieFunction'];
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
