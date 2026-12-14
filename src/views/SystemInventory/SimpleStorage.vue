<template>
  <div class="storage-container" data-test-id="simpleStorage-container">
    <!-- Simple Storage Table Card -->
    <div
      class="storage-table card"
      data-test-id="simpleStorage-card-simpleStorageInfo"
    >
      <div
        class="table-header"
        data-test-id="simpleStorage-header-simpleStorageInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="simpleStorage-title-simpleStorageInfo"
          >
            <icon-storage />
            {{
              $t('pageSystemInventory.storage.simpleStorageInfo') ||
              'Simple Storage Information'
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="simpleStorage-table-simpleStorageInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="simpleStorageFields"
          :items="simpleStorageInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="storage-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="simpleStorage-text-tableBusy"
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
      simpleStorageFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.simpleStorage.id'),
        },
        {
          key: 'name',
          label: this.$t('pageSystemInventory.simpleStorage.name'),
        },
        {
          key: 'uefiDevicePath',
          label: this.$t('pageSystemInventory.simpleStorage.uefiDevicePath'),
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.simpleStorage.state'),
        },
        {
          key: 'health',
          label: this.$t('pageSystemInventory.simpleStorage.health'),
        },
      ],
    };
  },
  computed: {
    simpleStorageInfo() {
      return this.$store.getters['SystemStore/simpleStorageInfo'];
    },
  },
};
</script>
