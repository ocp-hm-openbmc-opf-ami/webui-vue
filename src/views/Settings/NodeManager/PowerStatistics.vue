<template>
  <b-container fluid="xl">
    <div class="powerstats-card">
      <div class="powerstats-header">
        <b-row class="align-items-end powerstats-controls">
          <b-col xl="4">
            <search
              :placeholder="$t('pageEventLogs.table.searchLogs')"
              data-test-id="eventLogs-input-searchLogs"
              @change-search="onChangeSearchInput"
              @clear-search="onClearSearchInput"
            />
          </b-col>
          <b-col xl="2">
            <div class="count-i">
              <table-cell-count
                :filtered-items-count="filteredRows"
                :total-number-of-cells="allStatistics.length"
              ></table-cell-count>
            </div>
          </b-col>
          <b-col xl="6" class="text-right">
            <b-button
              variant="primary"
              class="mb-2 powerstats-set-btn"
              data-test-id="alertDestination-button-sendTestTrap"
              :disabled="isButtonDisable"
              @click="initModalSetCapability()"
            >
              <icon-add />
              {{ $t('pageNodeManager.setCapabilityModal.setCapabilityStr') }}
            </b-button>
          </b-col>
        </b-row>
      </div>
      <div class="powerstats-table-wrap">
        <b-table
          id="power_statistics"
          ref="table"
          responsive="md"
          no-select-on-click
          hover
          show-empty
          :fields="fields"
          :items="allStatistics"
          :per-page="perPage"
          :current-page="currentPage"
          :filter="searchFilter"
          :empty-text="$t('global.table.emptyMessage')"
          class="powerstats-table"
          @filtered="onFiltered"
        ></b-table>
      </div>
      <div class="d-flex justify-content-between align-items-center m-3">
        <div>
          <b-pagination
            v-model="currentPage"
            :total-rows="getTotalRowCount(filteredRows)"
            :per-page="getPaginationPerPage(filteredRows)"
            align="center"
            class="mb-0"
            data-test-id="powerStatistics-pagination"
          >
            <template #first-text>
              <span data-test-id="powerStatistics-pagination-firstPage"
                >&laquo;</span
              >
            </template>
            <template #prev-text>
              <span data-test-id="powerStatistics-pagination-prevPage"
                >&lsaquo;</span
              >
            </template>
            <template #page="{ page }">
              <span :data-test-id="`powerStatistics-pagination-page-${page}`">{{
                page
              }}</span>
            </template>
            <template #ellipsis-text>
              <span data-test-id="powerStatistics-pagination-ellipsis"
                >&hellip;</span
              >
            </template>
            <template #next-text>
              <span data-test-id="powerStatistics-pagination-nextPage"
                >&rsaquo;</span
              >
            </template>
            <template #last-text>
              <span data-test-id="powerStatistics-pagination-lastPage"
                >&raquo;</span
              >
            </template>
          </b-pagination>
        </div>
        <div class="d-flex align-items-center">
          <label for="pagination-items-per-page" class="mr-2 mb-0"
            >Rows per page:</label
          >
          <b-form-select
            id="pagination-items-per-page"
            v-model="perPage"
            data-test-id="powerStatistics-select-paginationItemsPerPage"
            :options="[10, 20, 30, 40, 50]"
            class="w-auto"
          />
        </div>
      </div>
    </div>
    <modal-set-capability
      :capabilities="nmCapabilities"
      @ok="saveDomainCapability"
      @hidden="nmCapabilities = null"
    ></modal-set-capability>
  </b-container>
</template>

<script>
import ModalSetCapability from './ModalSetCapability.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import TableFilterMixin from '@/components/Mixins/TableFilterMixin';
import BVPaginationMixin, {
  currentPage,
  perPage,
  limit,
} from '@/components/Mixins/BVPaginationMixin';
import TableCellCount from '@/components/Global/TableCellCount';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import Search from '@/components/Global/Search';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
export default {
  name: 'PowerStatistics',
  components: {
    ModalSetCapability,
    TableCellCount,
    Search,
    IconAdd,
  },
  mixins: [
    LoadingBarMixin,
    BVPaginationMixin,
    TableFilterMixin,
    SearchFilterMixin,
    BVToastMixin,
  ],
  beforeRouteLeave(to, from, next) {
    // Hide loader if the user navigates to another page
    // before request is fulfilled.
    this.hideLoader();
    next();
  },
  data() {
    return {
      fields: [
        {
          key: 'domain',
          label: this.$t('pageNodeManager.powerStatisticsTable.domain'),
        },
        {
          key: 'type',
          label: this.$t('pageNodeManager.powerStatisticsTable.type'),
        },
        {
          key: 'current',
          label: this.$t('pageNodeManager.powerStatisticsTable.current'),
        },
        {
          key: 'average',
          label: this.$t('pageNodeManager.powerStatisticsTable.average'),
        },
        {
          key: 'maximum',
          label: this.$t('pageNodeManager.powerStatisticsTable.maximum'),
        },
        {
          key: 'minimum',
          label: this.$t('pageNodeManager.powerStatisticsTable.minimum'),
        },
      ],
      nmCapabilities: null,
      currentPage: currentPage,
      perPage: perPage,
      limit: limit,
      searchTotalFilteredRows: 0,
      searchFilter: searchFilter,
    };
  },
  computed: {
    allStatistics() {
      return this.$store.getters[
        'nmConfiguration/nodeManagerPowerStatistics'
      ].map((statistics) => {
        return {
          ...statistics,
        };
      });
    },
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.allStatistics.length;
    },
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  methods: {
    getTotalRowCount(filteredRows) {
      return filteredRows || 0;
    },
    initModalSetCapability() {
      this.nmCapabilities =
        this.$store.getters['nmConfiguration/modeManagerCapabilities'];
      this.$bvModal.show('modal-set-capability');
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
    onChangeSearchInput(event) {
      this.searchFilter = event;
    },
    saveDomainCapability({ domainCapabilityData }) {
      this.startLoader();
      this.$store
        .dispatch(
          'nmConfiguration/updateDomainCapability',
          domainCapabilityData,
        )
        .then((success) => this.successToast(success))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import './NodeManager.scss';
</style>
