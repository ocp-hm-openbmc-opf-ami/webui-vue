<template>
  <div class="storage-container" data-test-id="storageDrive-container">
    <!-- Storage Drive Table Card -->
    <div
      class="storage-table card"
      data-test-id="storageDrive-card-storageDriveInfo"
    >
      <div
        class="table-header"
        data-test-id="storageDrive-header-storageDriveInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="storageDrive-title-storageDriveInfo"
          >
            <icon-storage />
            {{
              $t('pageSystemInventory.storage.storageInfo') ||
              'Storage Drive Information'
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="storageDrive-table-storageDriveInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="storageDriveFields"
          :items="storageDrivesInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="storage-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="storageDrive-text-tableBusy"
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
      storageDriveFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.storageDrive.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.storageDrive.name'),
        },
        {
          key: 'manufacturer',
          label: this.$t('pageSystemInventory.storageDrive.manufacturer'),
        },
        {
          key: 'model',
          label: this.$t('pageSystemInventory.storageDrive.model'),
        },
        {
          key: 'mediaType',
          label: this.$t('pageSystemInventory.storageDrive.mediaType'),
        },
        {
          key: 'serialNumber',
          label: this.$t('pageSystemInventory.storageDrive.serialNumber'),
        },
        {
          key: 'protocol',
          label: this.$t('pageSystemInventory.storageDrive.protocol'),
        },
        {
          key: 'blockSizeBytes',
          label: this.$t('pageSystemInventory.storageDrive.blockSizeBytes'),
        },
        {
          key: 'capacityBytes',
          label: this.$t('pageSystemInventory.storageDrive.capacityBytes'),
        },
        {
          key: 'encryptionAbility',
          label: this.$t('pageSystemInventory.storageDrive.encryptionAbility'),
        },
        {
          key: 'revision',
          label: this.$t('pageSystemInventory.storageDrive.revision'),
        },
        {
          key: 'readyToRemove',
          label: this.$t('pageSystemInventory.storageDrive.readyToRemove'),
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.storageDrive.state'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.storageDrive.health'),
        },
      ],
    };
  },
  computed: {
    storageDrivesInfo() {
      return this.$store.getters['SystemStore/storageDrivesInfo'];
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
