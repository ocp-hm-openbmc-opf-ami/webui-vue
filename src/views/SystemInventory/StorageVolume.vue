<template>
  <div class="storage-container" data-test-id="storageVolume-container">
    <!-- Storage Volume Table Card -->
    <div
      class="storage-table card"
      data-test-id="storageVolume-card-storageVolumeInfo"
    >
      <div
        class="table-header"
        data-test-id="storageVolume-header-storageVolumeInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="storageVolume-title-storageVolumeInfo"
          >
            <icon-storage />
            {{
              $t('pageSystemInventory.storage.storageVolumeInfo') ||
              'Storage Volume Information'
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="storageVolume-table-storageVolumeInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="storageVolumeFields"
          :items="storageVolumesInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="storage-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="storageVolume-text-tableBusy"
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
      storageVolumeFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.storageVolume.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.storageVolume.name'),
        },
        {
          key: 'blockSizeBytes',
          label: this.$t('pageSystemInventory.storageVolume.blockSizeBytes'),
        },
        {
          key: 'capacityBytes',
          label: this.$t('pageSystemInventory.storageVolume.capacityBytes'),
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.storageVolume.state'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.storageVolume.health'),
        },
      ],
    };
  },
  computed: {
    storageVolumesInfo() {
      return this.$store.getters['SystemStore/storageVolumesInfo'];
    },
  },
};
</script>
