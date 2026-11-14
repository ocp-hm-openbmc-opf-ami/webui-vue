<template>
  <b-container fluid="xl" data-test-id="postCodeLogs1-container-page">
    <!-- Modern Header Card -->
    <div
      class="page-header-card post-code-logs-header minimal"
      data-test-id="postCodeLogs1-header-page"
    >
      <div class="header-content">
        <div class="header-left">
          <h1 class="mb-1" data-test-id="postCodeLogs1-title-page">
            {{ $t('appPageTitle.postCodeLogs1') || 'POST Code Logs 1' }}
          </h1>
          <div class="page-subtitle" data-test-id="postCodeLogs1-text-subtitle">
            {{ $t('pagePostCodeLogs1.pageDescription') }}
          </div>
        </div>
        <div class="header-stats" data-test-id="postCodeLogs1-container-stats">
          <div
            class="stat-card-mini total"
            data-test-id="postCodeLogs1-statCard-total"
          >
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="postCodeLogs1-value-totalCount"
              >
                {{ allLogs.length }}
              </div>
              <div class="stat-label" data-test-id="postCodeLogs1-label-total">
                {{ $t('global.table.total') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini recent"
            data-test-id="postCodeLogs1-statCard-today"
          >
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="postCodeLogs1-value-todayCount"
              >
                {{ recentLogsCount }}
              </div>
              <div class="stat-label" data-test-id="postCodeLogs1-label-today">
                {{ $t('global.table.today') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Card -->
    <div class="dumps-main-layout">
      <div class="dumps-content">
        <div
          class="dumps-card"
          data-test-id="postCodeLogs1-card-postCodeLogsAvailableOnBmc"
        >
          <div
            class="dumps-card-header"
            data-test-id="postCodeLogs1-header-postCodeLogsAvailableOnBmc"
          >
            <div
              class="dumps-card-header-title d-flex align-items-center"
              data-test-id="postCodeLogs1-title-postCodeLogsAvailableOnBmc"
            >
              <icon-list data-test-id="postCodeLogs1-icon-list" />
              <span
                data-test-id="postCodeLogs1-text-postCodeLogsAvailableOnBmc"
                >{{ $t('pagePostCodeLogs1.postCodeLogsAvailableOnBmc') }}</span
              >
            </div>
            <div class="header-actions" style="gap: 0.6rem">
              <b-button
                data-test-id="postCodeLogs1-button-deleteAllLogs"
                class="pr-1"
                variant="primary"
                size="sm"
                :disabled="allLogs.length === 0 || isButtonDisable"
                @click="deleteAllLogs"
              >
                <icon-delete />
                {{ $t('global.action.deleteAll') }}
              </b-button>
              <b-button
                data-test-id="postCodeLogs1-button-export"
                variant="primary"
                size="sm"
                class="ml-2"
                :disabled="allLogs.length === 0 || isButtonDisable"
                :download="exportFileNameByDate()"
                :href="href"
              >
                <icon-export />
                {{ $t('pagePostCodeLogs1.button.exportAll') }}
              </b-button>
            </div>
          </div>

          <div class="dumps-card-content">
            <div class="d-flex align-items-center">
              <div class="flex-grow-1">
                <b-row class="align-items-start">
                  <b-col sm="8" xl="6" class="d-sm-flex align-items-end">
                    <search
                      data-test-id="postCodeLogs1-input-searchLogs"
                      :placeholder="$t('pagePostCodeLogs1.table.searchLogs')"
                      class="mt-4"
                      @change-search="onChangeSearchInput"
                      @clear-search="onClearSearchInput"
                    />
                    <div
                      class="ml-sm-4"
                      data-test-id="postCodeLogs1-text-itemsCount"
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
                      data-test-id="postCodeLogs1-datepicker-tableDateFilter"
                      @change="onChangeDateTimeFilter"
                    />
                  </b-col>
                </b-row>
              </div>
            </div>

            <div
              v-if="selectedRows.length > 0"
              class="selected-actions-bar mb-2"
              data-test-id="postCodeLogs1-container-selectedActions"
            >
              <span
                class="selected-count"
                data-test-id="postCodeLogs1-text-selectedCount"
              >
                &#10003;
                {{
                  $t('global.table.selectedCount', {
                    count: selectedRows.length,
                  })
                }}
              </span>
              <div class="selected-actions">
                <b-button
                  data-test-id="postCodeLogs1-button-deleteSelectedLogs"
                  variant="outline-danger"
                  class="icon-action-btn"
                  :title="$t('global.action.delete')"
                  :disabled="isButtonDisable"
                  @click="deleteSelectedLogs"
                >
                  <icon-delete />
                </b-button>
                <b-button
                  data-test-id="postCodeLogs1-button-clearSelection"
                  variant="outline-secondary"
                  class="icon-action-btn"
                  :title="$t('global.action.cancel')"
                  @click="clearSelection"
                >
                  <icon-close />
                </b-button>
              </div>
            </div>
            <div class="table-container">
              <b-table
                id="table-post-code-logs1"
                ref="table"
                data-test-id="postCodeLogs1-table-postCodeLogs"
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
                    data-test-id="postCode1-checkbox-selectAll"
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
                    :data-test-id="`postCode1-checkbox-selectRow-${row.index}`"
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
                      :data-test-id="`postCodeLogs1-text-date-${index}`"
                    >
                      {{ value | formatDate }}
                    </div>
                    <div
                      class="time-value"
                      :data-test-id="`postCodeLogs1-text-time-${index}`"
                    >
                      {{ value | formatTime }}
                    </div>
                  </div>
                </template>

                <!-- Post Code column -->
                <template #cell(postCode)="{ value, index }">
                  <div class="post-code-cell">
                    <span
                      class="post-code-value"
                      :data-test-id="`postCodeLogs1-value-postCode-${index}`"
                      >{{ value }}</span
                    >
                  </div>
                </template>

                <!-- Actions column: outlined download/export buttons -->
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
                      :data-test-id="`postCodeLogs1-button-${action.value}Row-${row.index}`"
                      :class="
                        action.value === 'download'
                          ? 'action-btn-download'
                          : 'action-btn-export'
                      "
                    >
                      <template #icon>
                        <icon-export
                          v-if="action.value === 'export'"
                          :data-test-id="`postCodeLogs1-icon-export-${row.index}`"
                        />
                        <icon-download
                          v-if="action.value === 'download'"
                          :data-test-id="`postCodeLogs1-icon-download-${row.index}`"
                        />
                      </template>
                    </table-row-action>
                  </div>
                </template>
              </b-table>
            </div>

            <!-- Pagination -->
            <div
              class="dumps-pagination-row d-flex flex-row align-items-center justify-content-between mt-3"
            >
              <div class="table-pagination-container">
                <div class="pagination-controls">
                  <b-pagination
                    v-model="currentPage"
                    data-test-id="postCodeLogs1-pagination"
                    first-number
                    last-number
                    :per-page="getPaginationPerPage(filteredRows)"
                    :total-rows="getTotalRowCount(filteredRows)"
                    aria-controls="table-post-code-logs1"
                    :limit="limit"
                  >
                    <template #first-text>
                      <span data-test-id="postCodeLogs1-pagination-firstPage"
                        >&laquo;</span
                      >
                    </template>
                    <template #prev-text>
                      <span data-test-id="postCodeLogs1-pagination-prevPage"
                        >&lsaquo;</span
                      >
                    </template>
                    <template #page="{ page }">
                      <span
                        :data-test-id="`postCodeLogs1-pagination-page-${page}`"
                        >{{ page }}</span
                      >
                    </template>
                    <template #ellipsis-text>
                      <span data-test-id="postCodeLogs1-pagination-ellipsis"
                        >&hellip;</span
                      >
                    </template>
                    <template #next-text>
                      <span data-test-id="postCodeLogs1-pagination-nextPage"
                        >&rsaquo;</span
                      >
                    </template>
                    <template #last-text>
                      <span data-test-id="postCodeLogs1-pagination-lastPage"
                        >&raquo;</span
                      >
                    </template>
                  </b-pagination>
                </div>
              </div>
              <div class="d-flex align-items-center">
                <b-form-group
                  data-test-id="postCodeLogs1-label-itemsPerPage"
                  class="table-pagination-select mb-0"
                  :label="$t('global.table.itemsPerPage')"
                  label-for="pagination-items-per-page1"
                >
                  <b-form-select
                    id="pagination-items-per-page1"
                    v-model="perPage"
                    data-test-id="postCodeLogs1-select-paginationItemsPerPage1"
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
import { omit } from 'lodash';
import Search from '@/components/Global/Search';
import TableDateFilter from '@/components/Global/TableDateFilter';
import TableRowAction from '@/components/Global/TableRowAction';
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
    Search,
    TableRowAction,
    TableDateFilter,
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
    this.hideLoader();
    next();
  },
  data() {
    return {
      isBusy: true,
      fields: [
        { key: 'checkbox', sortable: false },
        {
          key: 'date',
          label: this.$t('pagePostCodeLogs1.table.created'),
          sortable: true,
        },
        {
          key: 'timeStampOffset',
          label: this.$t('pagePostCodeLogs1.table.timeStampOffset'),
          sortable: true,
        },
        {
          key: 'bootCount',
          label: this.$t('pagePostCodeLogs1.table.bootCount'),
          sortable: true,
        },
        {
          key: 'postCode',
          label: this.$t('pagePostCodeLogs1.table.postCode'),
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
      return URL.createObjectURL(blob);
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
      return this.$store.getters['postCodeLogs1/allPostCodes'].map(
        (postCodes) => ({
          ...postCodes,
          actions: [
            {
              value: 'export',
              title: this.$t('pagePostCodeLogs1.action.exportLogs'),
              enabled: !this.isButtonDisable,
            },
            {
              value: 'download',
              title: this.$t('pagePostCodeLogs1.action.downloadDetails'),
              enabled: !this.isButtonDisable,
            },
          ],
        }),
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
    this.$store.dispatch('postCodeLogs1/getPostCodesLogData').finally(() => {
      this.endLoader();
      this.isBusy = false;
    });
  },
  methods: {
    clearSelection() {
      this.$refs.table.clearSelected();
    },
    deleteSelectedLogs() {
      const count = this.selectedRows.length;
      this.$bvModal
        .msgBoxConfirm(
          this.$tc('pagePostCodeLogs1.modal.deleteMessage', count, { count }),
          {
            title: this.$tc('pagePostCodeLogs1.modal.deleteTitle', count),
            okTitle: this.$t('global.action.delete'),
            okVariant: 'danger',
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((confirmed) => {
          if (confirmed) {
            this.$store
              .dispatch(
                'postCodeLogs1/deleteAllPostCodeLogs',
                this.selectedRows,
              )
              .then((message) => this.successToast(message))
              .catch(({ message }) => this.errorToast(message))
              .finally(() => this.clearSelection());
          }
        });
    },
    deleteAllLogs() {
      this.$bvModal
        .msgBoxConfirm(this.$t('pagePostCodeLogs1.modal.deleteAllMessage'), {
          title: this.$t('pagePostCodeLogs1.modal.deleteAllTitle'),
          okTitle: this.$t('global.action.delete'),
          okVariant: 'danger',
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.$store
              .dispatch('postCodeLogs1/deleteAllPostCodeLogs', this.allLogs)
              .then((message) => this.successToast(message))
              .catch(({ message }) => this.errorToast(message));
          }
        });
    },
    exportAllLogsString() {
      const allPostLogData = this.$store.getters['postCodeLogs1/allPostCodes'];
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
    customTableFilter(row, filter) {
      if (!filter) return true;
      return row._searchableText
        ? row._searchableText.includes(filter.toLowerCase())
        : false;
    },
    exportFileNameByDate(value) {
      let date = new Date();
      date =
        date.toISOString().slice(0, 10) +
        '_' +
        date.toString().split(':').join('-').split(' ')[4];
      let fileName;
      if (value === 'download') {
        fileName = this.$t('pagePostCodeLogs1.downloadFilePrefix');
      } else if (value === 'export') {
        fileName = this.$t('pagePostCodeLogs1.exportFilePrefix');
      } else {
        fileName = this.$t('pagePostCodeLogs1.allExportFilePrefix');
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
@import '../PostCodeLogs/PostCodeLogs.scss';

.selected-actions-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: #f0f4f8;
  border-radius: 6px;
  border: 1px solid #d0dce8;

  .selected-count {
    font-weight: 600;
    color: #416f89;
    font-size: 0.9rem;
  }

  .selected-actions {
    display: flex;
    gap: 0.5rem;
  }
}

.icon-action-btn {
  width: 36px;
  height: 36px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
}

/* Outlined download button (dark teal border) */
::v-deep .action-btn-download .btn-link {
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: 6px;
  border: 1.5px solid #416f89 !important;
  color: #416f89 !important;
  background: transparent !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    background: #416f89 !important;
    color: #fff !important;
  }
}

/* Outlined export button (slightly lighter) */
::v-deep .action-btn-export .btn-link {
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: 6px;
  border: 1.5px solid #5a8fa8 !important;
  color: #5a8fa8 !important;
  background: transparent !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    background: #5a8fa8 !important;
    color: #fff !important;
  }
}
</style>
