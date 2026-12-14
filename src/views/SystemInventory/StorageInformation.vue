<template>
  <div class="storage-container" data-test-id="storageInformation-container">
    <!-- Storage Information Table Card -->
    <div
      class="storage-table card"
      data-test-id="storageInformation-card-storageInfo"
    >
      <div
        class="table-header"
        data-test-id="storageInformation-header-storageInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="storageInformation-title-storageInfo"
          >
            <icon-storage />
            {{
              $t('pageSystemInventory.storage.storageInfo') ||
              'Storage Information'
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="storageInformation-table-storageInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="storageInfoFields"
          :items="storageInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="storage-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="storageInformation-text-tableBusy"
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
      storageInfoFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.storageInfo.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.storageInfo.name'),
        },
        {
          key: 'description',
          label: this.$t('pageSystemInventory.storageInfo.description'),
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.storageInfo.state'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.storageInfo.health'),
        },
      ],
    };
  },
  computed: {
    storageInfo() {
      return this.$store.getters['SystemStore/storageInfo'];
    },
  },
};
</script>
