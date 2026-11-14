<template>
  <b-container fluid="xl" data-test-id="postCodeLogs-container-page">
    <!-- Redesigned Header Card -->
    <div
      class="page-header-card post-code-logs-header minimal"
      data-test-id="postCodeLogs-header-page"
    >
      <div class="header-content">
        <div class="header-left">
          <h1 class="mb-1" data-test-id="postCodeLogs-title-page">
            {{ $t('appPageTitle.postCodeLogs') }}
          </h1>
          <div class="page-subtitle" data-test-id="postCodeLogs-text-subtitle">
            {{ $t('pagePostCodeLogs.pageDescription') }}
          </div>
        </div>
        <div class="header-stats" data-test-id="postCodeLogs-container-stats">
          <div
            class="stat-card-mini total"
            data-test-id="postCodeLogs-statCard-total"
          >
            <!-- <div class="stat-icon">
              <icon-checkmark-filled />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="postCodeLogs-value-totalCount"
              >
                {{ allLogs.length }}
              </div>
              <div class="stat-label" data-test-id="postCodeLogs-label-total">
                {{ $t('global.table.total') }}
              </div>
            </div>
          </div>
          <!-- <div class="stat-card-mini filtered">
            <div class="stat-icon">
              <icon-warning />
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ filteredRows }}</div>
              <div class="stat-label">Filtered</div>
            </div>
          </div> -->
          <div
            class="stat-card-mini recent"
            data-test-id="postCodeLogs-statCard-today"
          >
            <!-- <div class="stat-icon">
              <icon-export />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="postCodeLogs-value-todayCount"
              >
                {{ recentLogsCount }}
              </div>
              <div class="stat-label" data-test-id="postCodeLogs-label-today">
                {{ $t('global.table.today') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Post Code Logs List Section -->
    <div class="dumps-main-layout">
      <div class="dumps-content">
        <div
          class="dumps-card"
          data-test-id="postCodeLogs-card-postCodeLogsAvailableOnBmc"
        >
          <div
            class="dumps-card-header"
            data-test-id="postCodeLogs-header-postCodeLogsAvailableOnBmc"
          >
            <div
              class="dumps-card-header-title d-flex align-items-center"
              data-test-id="postCodeLogs-title-postCodeLogsAvailableOnBmc"
            >
              <icon-list data-test-id="postCodeLogs-icon-list" />
              <span
                data-test-id="postCodeLogs-text-postCodeLogsAvailableOnBmc"
                >{{ $t('pagePostCodeLogs.postCodeLogsAvailableOnBmc') }}</span
              >
            </div>
            <div class="header-actions">
              <b-button
                data-test-id="postCodeLogs-button-deleteAllLogs"
                variant="primary"
                size="sm"
                :disabled="allLogs.length === 0 || isButtonDisable"
                @click="deleteAllLogs"
              >
                <icon-delete />
                {{ $t('global.action.deleteAll') }}
              </b-button>
              <b-button
                data-test-id="postCodeLogs-button-export"
                variant="primary"
                size="sm"
                class="ml-2"
                :disabled="allLogs.length === 0 || isButtonDisable"
                :download="exportFileNameByDate()"
                :href="href"
              >
                <icon-export />
                {{ $t('pagePostCodeLogs.button.exportAll') }}
              </b-button>
            </div>
          </div>
          <div class="dumps-card-content">
            <div class="d-flex align-items-center">
              <div class="flex-grow-1">
                <b-row class="align-items-start">
                  <b-col sm="8" xl="6" class="d-sm-flex align-items-end">
                    <search
                      data-test-id="postCodeLogs-input-searchLogs"
                      :placeholder="$t('pagePostCodeLogs.table.searchLogs')"
                      class="mt-4"
                      @change-search="onChangeSearchInput"
                      @clear-search="onClearSearchInput"
                    />
                    <div
                      class="ml-sm-4"
                      data-test-id="postCodeLogs-text-itemsCount"
                    >
                      <table-cell-count
                        :filtered-items-count="filteredRows"
                        :total-number-of-cells="allLogs.length"
                        :is-search-active="!!searchFilter"
                      ></table-cell-count>
                    </div>
                  </b-col>
                  <b-col sm="4" xl="6" class="d-flex justify-content-end">
                    <table-date-filter
                      data-test-id="postCodeLogs-datepicker-tableDateFilter"
                      @change="onChangeDateTimeFilter"
                    />
                  </b-col>
                </b-row>
              </div>
            </div>
            <div
              v-if="selectedRows.length > 0"
              class="selected-actions-bar mb-2"
              data-test-id="postCodeLogs-container-selectedActions"
            >
              <span
                class="selected-count"
                data-test-id="postCodeLogs-text-selectedCount"
                >{{
                  $t('global.table.selectedCount', {
                    count: selectedRows.length,
                  })
                }}</span
              >
              <div class="selected-actions">
                <table-toolbar-export
                  :data="batchExportData"
                  :file-name="exportFileNameByDate('export')"
                  class="export-selected-btn"
                />
                <b-button
                  data-test-id="postCodeLogs-button-clearSelection"
                  variant="outline-secondary"
                  class="icon-action-btn"
                  :title="$t('global.action.cancel')"
                  @click="clearSelectedRows($refs.table)"
                >
                  <icon-close />
                </b-button>
              </div>
            </div>
            <div class="table-container">
              <b-table
                id="table-post-code-logs"
                ref="table"
                data-test-id="postCodeLogs-table-postCodeLogs"
                responsive="md"
                selectable
                no-select-on-click
                sort-icon-left
                hover
                no-sort-reset
                sort-desc
                show-empty
                sort-by="date"
                :fields="fields"
                :items="searchableDisplayLogs"
                :empty-text="$t('global.table.emptyMessage')"
                :empty-filtered-text="$t('global.table.emptySearchMessage')"
                :per-page="perPage"
                :current-page="currentPage"
                :filter="searchFilter"
                :filter-function="customTableFilter"
                :busy="isBusy"
                class="post-code-logs-table"
                @filtered="onFiltered"
                @row-selected="
                  onRowSelected($event, searchableDisplayLogs.length)
                "
              >
                <!-- Checkbox column -->
                <template #head(checkbox)>
                  <b-form-checkbox
                    v-model="tableHeaderCheckboxModel"
                    :disabled="isButtonDisable"
                    data-test-id="postCode-checkbox-selectAll"
                    :indeterminate="tableHeaderCheckboxIndeterminate"
                    @change="onChangeHeaderCheckbox($refs.table)"
                  >
                    <span class="sr-only">
                      {{ $t('global.table.selectAll') }}
                    </span>
                  </b-form-checkbox>
                </template>
                <template #cell(checkbox)="row">
                  <b-form-checkbox
                    v-model="row.rowSelected"
                    :disabled="isButtonDisable"
                    :data-test-id="`postCode-checkbox-selectRow-${row.index}`"
                    @change="toggleSelectRow($refs.table, row.index)"
                  >
                    <span class="sr-only">
                      {{ $t('global.table.selectItem') }}
                    </span>
                  </b-form-checkbox>
                </template>

                <!-- Date column -->
                <template #cell(date)="{ value, index }">
                  <div class="date-cell">
                    <div
                      class="date-value"
                      :data-test-id="`postCodeLogs-text-date-${index}`"
                    >
                      {{ value | formatDate }}
                    </div>
                    <div
                      class="time-value"
                      :data-test-id="`postCodeLogs-text-time-${index}`"
                    >
                      {{ value | formatTime }}
                    </div>
                  </div>
                </template>

                <!-- Post Code column with highlight -->
                <template #cell(postCode)="{ value, index }">
                  <div class="post-code-cell">
                    <span
                      class="post-code-value"
                      :data-test-id="`postCodeLogs-value-postCode-${index}`"
                      >{{ value }}</span
                    >
                  </div>
                </template>

                <!-- Actions column -->
                <template #cell(actions)="row">
                  <div class="actions-cell">
                    <table-row-action
                      v-for="(action, index) in row.item.actions"
                      :key="index"
                      :value="action.value"
                      :title="action.title"
                      :enabled="action.enabled"
                      :row-data="row.item"
                      :btn-icon-only="true"
                      :export-name="exportFileNameByDate(action.value)"
                      :download-location="row.item.uri"
                      :download-in-new-tab="true"
                      :show-button="false"
                      :data-test-id="`postCodeLogs-button-${action.value}Row-${row.index}`"
                      class="action-btn-modern"
                    >
                      <template #icon>
                        <icon-export
                          v-if="action.value === 'export'"
                          :data-test-id="`postCodeLogs-icon-export-${row.index}`"
                        />
                        <icon-download
                          v-if="action.value === 'download'"
                          :data-test-id="`postCodeLogs-icon-download-${row.index}`"
                        />
                      </template>
                    </table-row-action>
                  </div>
                </template>
              </b-table>
            </div>
            <div
              class="dumps-pagination-row d-flex flex-row align-items-center justify-content-between mt-3"
            >
              <div>
                <div class="table-pagination-container">
                  <div class="pagination-controls">
                    <b-pagination
                      v-model="currentPage"
                      data-test-id="postCodeLogs-pagination"
                      first-number
                      last-number
                      :per-page="getPaginationPerPage(filteredRows)"
                      :total-rows="getTotalRowCount(filteredRows)"
                      aria-controls="table-post-code-logs"
                      :limit="limit"
                    >
                      <template #first-text>
                        <span data-test-id="postCodeLogs-pagination-firstPage"
                          >&laquo;</span
                        >
                      </template>
                      <template #prev-text>
                        <span data-test-id="postCodeLogs-pagination-prevPage"
                          >&lsaquo;</span
                        >
                      </template>
                      <template #page="{ page }">
                        <span
                          :data-test-id="`postCodeLogs-pagination-page-${page}`"
                          >{{ page }}</span
                        >
                      </template>
                      <template #ellipsis-text>
                        <span data-test-id="postCodeLogs-pagination-ellipsis"
                          >&hellip;</span
                        >
                      </template>
                      <template #next-text>
                        <span data-test-id="postCodeLogs-pagination-nextPage"
                          >&rsaquo;</span
                        >
                      </template>
                      <template #last-text>
                        <span data-test-id="postCodeLogs-pagination-lastPage"
                          >&raquo;</span
                        >
                      </template>
                    </b-pagination>
                  </div>
                </div>
              </div>
              <div class="d-flex align-items-center">
                <b-form-group
                  data-test-id="postCodeLogs-label-itemsPerPage"
                  class="table-pagination-select mb-0"
                  :label="$t('global.table.itemsPerPage')"
                  label-for="pagination-items-per-page"
                >
                  <b-form-select
                    id="pagination-items-per-page"
                    v-model="perPage"
                    data-test-id="postCodeLogs-select-paginationItemsPerPage"
                    :options="itemsPerPageOptions"
                  />
                </b-form-group>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import IconDelete from '@carbon/icons-vue/es/trash-can/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconExport from '@carbon/icons-vue/es/document--export/20';
import IconList from '@carbon/icons-vue/es/list/20';
import IconClose from '@carbon/icons-vue/es/close/20';
// import IconWarning from '@carbon/icons-vue/es/warning/20';
// import IconCheckmarkFilled from '@carbon/icons-vue/es/checkmark--filled/20';
import { omit } from 'lodash';
// import PageTitle from '@/components/Global/PageTitle';
import Search from '@/components/Global/Search';
import TableDateFilter from '@/components/Global/TableDateFilter';
import TableRowAction from '@/components/Global/TableRowAction';
import TableToolbarExport from '@/components/Global/TableToolbarExport';
import TableCellCount from '@/components/Global/TableCellCount';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import TableFilterMixin from '@/components/Mixins/TableFilterMixin';
import BVPaginationMixin, {
  currentPage,
  perPage,
  limit,
} from '@/components/Mixins/BVPaginationMixin';
import BVTableSelectableMixin, {
  selectedRows,
  tableHeaderCheckboxModel,
  tableHeaderCheckboxIndeterminate,
} from '@/components/Mixins/BVTableSelectableMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: {
    IconDelete,
    IconExport,
    IconDownload,
    IconList,
    IconClose,
    // IconWarning,
    // IconCheckmarkFilled,
    // PageTitle,
    Search,
    TableRowAction,
    TableDateFilter,
    TableToolbarExport,
    TableCellCount,
  },
  mixins: [
    BVPaginationMixin,
    BVTableSelectableMixin,
    BVToastMixin,
    LoadingBarMixin,
    TableFilterMixin,
    TableSortMixin,
    TableRowExpandMixin,
    SearchFilterMixin,
  ],
  beforeRouteLeave(to, from, next) {
    // Hide loader if the user navigates to another page
    // before request is fulfilled.
    this.hideLoader();
    next();
  },
  data() {
    return {
      isBusy: true,
      fields: [
        {
          key: 'checkbox',
          sortable: false,
        },
        {
          key: 'date',
          label: this.$t('pagePostCodeLogs.table.created'),
          sortable: true,
        },
        {
          key: 'timeStampOffset',
          label: this.$t('pagePostCodeLogs.table.timeStampOffset'),
          sortable: true,
        },
        {
          key: 'bootCount',
          label: this.$t('pagePostCodeLogs.table.bootCount'),
          sortable: true,
        },
        {
          key: 'postCode',
          label: this.$t('pagePostCodeLogs.table.postCode'),
          sortable: true,
        },
        {
          key: 'actions',
          label: '',
          tdClass: 'text-right text-nowrap',
        },
      ],
      activeFilters: [],
      currentPage: currentPage,
      filterStartDate: null,
      filterEndDate: null,
      perPage: perPage,
      limit: limit,
      searchFilter: searchFilter,
      searchTotalFilteredRows: null,
      selectedRows: selectedRows,
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
    };
  },
  computed: {
    href() {
      const data = this.exportAllLogsString();
      const blob = new Blob([data], { type: 'application/json' });
      return URL.createObjectURL(blob); // Create a Blob URL for download
    },
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    filteredRows() {
      return this.searchTotalFilteredRows !== null
        ? this.searchTotalFilteredRows
        : this.filteredLogs.length;
    },
    allLogs() {
      return this.$store.getters['postCodeLogs/allPostCodes'].map(
        (postCodes) => {
          return {
            ...postCodes,
            actions: [
              {
                value: 'export',
                title: this.$t('pagePostCodeLogs.action.exportLogs'),
                enabled: !this.isButtonDisable,
              },
              {
                value: 'download',
                title: this.$t('pagePostCodeLogs.action.downloadDetails'),
                enabled: !this.isButtonDisable,
              },
            ],
          };
        },
      );
    },
    batchExportData() {
      return this.selectedRows.map((row) => omit(row, 'actions'));
    },
    filteredLogsByDate() {
      return this.getFilteredTableDataByDate(
        this.allLogs,
        this.filterStartDate,
        this.filterEndDate,
      );
    },
    filteredLogs() {
      return this.getFilteredTableData(
        this.filteredLogsByDate,
        this.activeFilters,
      );
    },
    searchableDisplayLogs() {
      return this.filteredLogs.map((log) => ({
        ...log,
        _searchableText: [
          this.$options.filters.formatDate(log.date),
          this.$options.filters.formatTime(log.date),
          log.timeStampOffset,
          log.bootCount,
          log.postCode,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
      }));
    },
    recentLogsCount() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return this.allLogs.filter((log) => {
        const logDate = new Date(log.date);
        logDate.setHours(0, 0, 0, 0);
        return logDate.getTime() === today.getTime();
      }).length;
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('postCodeLogs/getPostCodesLogData').finally(() => {
      this.endLoader();
      this.isBusy = false;
    });
  },
  methods: {
    deleteAllLogs() {
      this.$bvModal
        .msgBoxConfirm(this.$t('pageEventLogs.modal.deleteAllMessage'), {
          title: this.$t('pageEventLogs.modal.deleteAllTitle'),
          okTitle: this.$t('global.action.delete'),
          okVariant: 'danger',
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.$store
              .dispatch('postCodeLogs/deleteAllPostCodeLogs', this.allLogs)
              .then((message) => this.successToast(message))
              .catch(({ message }) => this.errorToast(message));
          }
        });
    },
    exportAllLogsString() {
      const allPostLogData = this.$store.getters['postCodeLogs/allPostCodes'];
      return JSON.stringify(allPostLogData, null, 2);
    },
    onFilterChange({ activeFilters }) {
      this.activeFilters = activeFilters;
    },
    onChangeDateTimeFilter({ fromDate, toDate }) {
      this.filterStartDate = fromDate;
      this.filterEndDate = toDate;
    },
    onFiltered(filteredItems) {
      if (this.searchFilter) {
        this.searchTotalFilteredRows = filteredItems.length;
      }
    },
    onClearSearchInput() {
      this.searchFilter = null;
      this.searchTotalFilteredRows = null;
    },
    onChangeSearchInput(searchValue) {
      if (!searchValue) {
        this.onClearSearchInput();
        return;
      }
      this.searchFilter = searchValue;
    },
    // Create export file name based on date and action
    exportFileNameByDate(value) {
      let date = new Date();
      date =
        date.toISOString().slice(0, 10) +
        '_' +
        date.toString().split(':').join('-').split(' ')[4];
      let fileName;
      if (value === 'download') {
        fileName = this.$t('pagePostCodeLogs.downloadFilePrefix');
      } else if (value === 'export') {
        fileName = this.$t('pagePostCodeLogs.exportFilePrefix');
      } else {
        fileName = this.$t('pagePostCodeLogs.allExportFilePrefix');
      }
      return fileName + date;
    },
    getTotalRowCount(filteredRows) {
      return filteredRows || 0;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './PostCodeLogs.scss';
</style>
