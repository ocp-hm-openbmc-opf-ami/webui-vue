<template>
  <div class="storage-container" data-test-id="storageController-container">
    <!-- Storage Controller Table Card -->
    <div
      class="storage-table card"
      data-test-id="storageController-card-storageControllerInfo"
    >
      <div
        class="table-header"
        data-test-id="storageController-header-storageControllerInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="storageController-title-storageControllerInfo"
          >
            <icon-storage />
            {{
              $t('pageSystemInventory.storage.storageControllerInfo') ||
              'Storage Controller Information'
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="storageController-table-storageControllerInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="storageControllerFields"
          :items="storageControllersInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="storage-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="storageController-text-tableBusy"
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
import { Chip20 as IconStorage } from '@carbon/icons-vue';

export default {
  components: {
    IconStorage,
  },
  data() {
    return {
      storageControllerFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.storageController.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.storageController.name'),
        },
        {
          key: 'assetTag',
          label: this.$t('pageSystemInventory.storageController.assetTag'),
        },
        {
          key: 'model',
          label: this.$t('pageSystemInventory.storageController.model'),
        },
        {
          key: 'serialNumber',
          label: this.$t('pageSystemInventory.storageController.serialNumber'),
        },
        {
          key: 'firmwareVersion',
          label: this.$t(
            'pageSystemInventory.storageController.firmwareVersion',
          ),
        },
        {
          key: 'speedGbps',
          label: this.$t('pageSystemInventory.storageController.speedGbps'),
        },
        {
          key: 'supportedControllerProtocols',
          label: this.$t(
            'pageSystemInventory.storageController.supportedControllerProtocols',
          ),
        },
        {
          key: 'supportedDeviceProtocols',
          label: this.$t(
            'pageSystemInventory.storageController.supportedDeviceProtocols',
          ),
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.storageController.state'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.storageController.health'),
        },
      ],
    };
  },
  computed: {
    storageControllersInfo() {
      return this.$store.getters['SystemStore/storageControllersInfo'];
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
