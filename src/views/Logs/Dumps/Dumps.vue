<template>
  <b-container fluid="xl" data-test-id="dumps-container-page">
    <div class="dumps-outer-card dumps-card px-0 py-0 mx-auto mb-3">
      <!-- Modern Header Card -->
      <div class="dumps-header minimal" data-test-id="dumps-header-page">
        <div class="header-content">
          <div class="header-left">
            <h1 data-test-id="dumps-title-page">
              {{ $t('appPageTitle.dumps') }}
            </h1>
            <div class="page-subtitle" data-test-id="dumps-text-subtitle">
              {{ $t('pageDumps.pageDescription') }}
            </div>
          </div>
          <div class="header-right">
            <div
              class="stat-card-mini total"
              data-test-id="dumps-statCard-total"
            >
              <div class="stat-value" data-test-id="dumps-value-totalCount">
                {{ allDumps.length }}
              </div>
              <div class="stat-label" data-test-id="dumps-label-total">
                {{ $t('global.table.total') }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="dumps-main-layout">
        <div class="dumps-content">
          <div
            class="dumps-card mb-4"
            data-test-id="dumps-card-dumpsAvailableOnBmc"
          >
            <div
              class="dumps-card-header"
              data-test-id="dumps-header-dumpsAvailableOnBmc"
            >
              <div
                class="dumps-card-header-title d-flex align-items-center"
                data-test-id="dumps-title-dumpsAvailableOnBmc"
              >
                <icon-folder data-test-id="dumps-icon-folder" />
                <span data-test-id="dumps-text-dumpsAvailableOnBmc">{{
                  $t('pageDumps.dumpsAvailableOnBmc')
                }}</span>
              </div>
              <div>
                <dumps-form data-test-id="dumps-section-dumpsForm" />
              </div>
            </div>
            <div class="dumps-card-content">
              <div class="d-flex align-items-center mb-3">
                <div class="flex-grow-1">
                  <b-row class="align-items-start">
                    <b-col sm="8" xl="6" class="d-sm-flex align-items-end">
                      <search
                        data-test-id="dumps-input-search"
                        :placeholder="$t('pageDumps.table.searchDumps')"
                        class="mt-4"
                        @change-search="onChangeSearchInput"
                        @clear-search="onClearSearchInput"
                      />
                      <div class="ml-sm-4">
                        <table-cell-count
                          :filtered-items-count="filteredRows"
                          :total-number-of-cells="allDumps.length"
                          :is-search-active="!!searchFilter"
                        ></table-cell-count>
                      </div>
                    </b-col>
                    <b-col sm="8" md="7" xl="6">
                      <table-date-filter
                        data-test-id="dumps-datepicker-tableDateFilter"
                        @change="onChangeDateTimeFilter"
                      />
                    </b-col>
                  </b-row>
                </div>
              </div>
              <b-row>
                <b-col class="text-right">
                  <table-filter
                    data-test-id="dumps-dropdown-tableFilter"
                    :filters="tableFilters"
                    @filter-change="onFilterChange"
                  />
                </b-col>
              </b-row>
              <div
                v-if="selectedRows.length > 0"
                class="selected-actions-bar mb-2"
                data-test-id="dumps-container-selectedActions"
              >
                <span
                  class="selected-count"
                  data-test-id="dumps-text-selectedCount"
                  >{{
                    $t('global.table.selectedCount', {
                      count: selectedRows.length,
                    })
                  }}</span
                >
                <div class="selected-actions">
                  <b-button
                    data-test-id="dumps-button-onTableBatchAction"
                    variant="outline-danger"
                    class="icon-action-btn"
                    :title="$t('global.action.delete')"
                    :disabled="isButtonDisable"
                    @click="onTableBatchAction('delete')"
                  >
                    <icon-trashcan />
                  </b-button>
                  <b-button
                    data-test-id="dumps-button-clearSelectedRows"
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
                  ref="table"
                  data-test-id="dumps-table-dumps"
                  show-empty
                  hover
                  sort-icon-left
                  no-sort-reset
                  sort-desc
                  selectable
                  no-select-on-click
                  responsive="md"
                  sort-by="dateTime"
                  :fields="fields"
                  :items="searchedDumps"
                  :empty-text="$t('global.table.emptyMessage')"
                  :empty-filtered-text="$t('global.table.emptySearchMessage')"
                  :per-page="perPage"
                  :busy="isBusy"
                  :current-page="currentPage"
                  @row-selected="onRowSelected($event, searchedDumps.length)"
                >
                  <!-- Checkbox column -->
                  <template #head(checkbox)>
                    <b-form-checkbox
                      v-model="tableHeaderCheckboxModel"
                      data-test-id="dumps-checkbox-tableHeaderCheckboxModel"
                      :indeterminate="tableHeaderCheckboxIndeterminate"
                      :disabled="isButtonDisable"
                      @change="onChangeHeaderCheckbox($refs.table)"
                    >
                      <span class="sr-only">{{
                        $t('global.table.selectAll')
                      }}</span>
                    </b-form-checkbox>
                  </template>
                  <template #cell(checkbox)="row">
                    <b-form-checkbox
                      v-model="row.rowSelected"
                      :data-test-id="`dumps-checkbox-rowSelected-${row.index}`"
                      :disabled="isButtonDisable"
                      @change="toggleSelectRow($refs.table, row.index)"
                    >
                      <span class="sr-only">{{
                        $t('global.table.selectItem')
                      }}</span>
                    </b-form-checkbox>
                  </template>

                  <!-- Date and Time column -->
                  <template #cell(dateTime)="{ value, index }">
                    <p class="mb-0" :data-test-id="`dumps-text-date-${index}`">
                      {{ value | formatDate }}
                    </p>
                    <p class="mb-0" :data-test-id="`dumps-text-time-${index}`">
                      {{ value | formatTime }}
                    </p>
                  </template>

                  <!-- Size column -->
                  <template #cell(size)="{ value }">
                    {{ formatDumpSize(value) }}
                  </template>

                  <!-- Actions column -->
                  <template #cell(actions)="row">
                    <div class="actions-cell">
                      <table-row-action
                        v-for="(action, index) in row.item.actions"
                        :key="index"
                        :data-test-id="`dumps-button-${action.value}-${row.index}`"
                        :value="action.value"
                        :title="action.title"
                        :download-location="downloadFile(row.item.data)"
                        :enabled="action.enabled"
                        :row-data="row.item"
                        class="action-btn-modern"
                        @click-table-action="onTableRowAction($event, row.item)"
                      >
                        <template #icon>
                          <icon-download
                            v-if="action.value === 'download'"
                            :data-test-id="`dumps-icon-download-${row.index}`"
                            @click="onDownloadlick(row.item)"
                          />
                          <icon-trashcan
                            v-if="action.value === 'delete'"
                            :data-test-id="`dumps-icon-delete-${row.index}`"
                            @click="onDeleteclick(row.item)"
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
                        data-test-id="dumps-pagination"
                        first-number
                        last-number
                        :per-page="getPaginationPerPage(filteredRows)"
                        :limit="limit"
                        :total-rows="getTotalRowCount(filteredRows)"
                        aria-controls="table-dump-entries"
                      >
                        <template #first-text>
                          <span data-test-id="dumps-pagination-firstPage"
                            >&laquo;</span
                          >
                        </template>
                        <template #prev-text>
                          <span data-test-id="dumps-pagination-prevPage"
                            >&lsaquo;</span
                          >
                        </template>
                        <template #page="{ page }">
                          <span
                            :data-test-id="`dumps-pagination-page-${page}`"
                            >{{ page }}</span
                          >
                        </template>
                        <template #ellipsis-text>
                          <span data-test-id="dumps-pagination-ellipsis"
                            >&hellip;</span
                          >
                        </template>
                        <template #next-text>
                          <span data-test-id="dumps-pagination-nextPage"
                            >&rsaquo;</span
                          >
                        </template>
                        <template #last-text>
                          <span data-test-id="dumps-pagination-lastPage"
                            >&raquo;</span
                          >
                        </template>
                      </b-pagination>
                    </div>
                  </div>
                </div>
                <div class="d-flex align-items-center">
                  <b-form-group
                    data-test-id="dumps-label-itemsPerPage"
                    class="table-pagination-select mb-0"
                    :label="$t('global.table.itemsPerPage')"
                    label-for="pagination-items-per-page"
                  >
                    <b-form-select
                      id="pagination-items-per-page"
                      v-model="perPage"
                      data-test-id="dumps-select-paginationItemsPerPage"
                      :options="itemsPerPageOptions"
                    />
                  </b-form-group>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
//import IconDelete from '@carbon/icons-vue/es/trash-can/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconClose from '@carbon/icons-vue/es/close/20';
import DumpsForm from './DumpsForm';
import IconFolder from '@carbon/icons-vue/es/list/20';
//import PageSection from '@/components/Global/PageSection';
// import PageTitle from '@/components/Global/PageTitle';
import Search from '@/components/Global/Search';
import TableCellCount from '@/components/Global/TableCellCount';
import TableDateFilter from '@/components/Global/TableDateFilter';
import TableRowAction from '@/components/Global/TableRowAction';
//import TableToolbar from '@/components/Global/TableToolbar';
import BVTableSelectableMixin, {
  selectedRows,
  tableHeaderCheckboxModel,
  tableHeaderCheckboxIndeterminate,
} from '@/components/Mixins/BVTableSelectableMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import BVPaginationMixin, {
  currentPage,
  perPage,
  limit,
} from '@/components/Mixins/BVPaginationMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import TableFilter from '@/components/Global/TableFilter';
import TableFilterMixin from '@/components/Mixins/TableFilterMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: {
    DumpsForm,
    IconDownload,
    IconTrashcan,
    IconClose,
    IconFolder,
    // PageTitle,
    Search,
    TableCellCount,
    TableDateFilter,
    TableRowAction,
    TableFilter,
  },
  mixins: [
    BVTableSelectableMixin,
    BVToastMixin,
    BVPaginationMixin,
    LoadingBarMixin,
    SearchFilterMixin,
    TableFilterMixin,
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
          key: 'dateTime',
          label: this.$t('pageDumps.table.dateAndTime'),
          sortable: true,
        },
        {
          key: 'dumpType',
          label: this.$t('pageDumps.table.dumpType'),
          sortable: true,
        },
        {
          key: 'id',
          label: this.$t('pageDumps.table.id'),
          sortable: true,
        },
        {
          key: 'size',
          label: this.$t('pageDumps.table.size'),
          sortable: true,
        },
        {
          key: 'actions',
          sortable: false,
          label: '',
          tdClass: 'text-right text-nowrap',
        },
      ],
      batchActions: [
        {
          value: 'delete',
          label: this.$t('global.action.delete'),
        },
      ],
      tableFilters: [
        {
          key: 'dumpType',
          label: this.$t('pageDumps.table.dumpType'),
          values: [this.$t('pageDumps.table.bmcDumpEntry')],
        },
      ],
      activeFilters: [],
      currentPage: currentPage,
      filterEndDate: null,
      filterStartDate: null,
      perPage: perPage,
      limit: limit,
      searchFilter: searchFilter,
      selectedRows,
      tableHeaderCheckboxIndeterminate,
      tableHeaderCheckboxModel,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    filteredRows() {
      return this.searchedDumps.length;
    },
    allDumps() {
      const bmcDumpLabel = this.$t('pageDumps.table.bmcDumpEntry');
      return this.$store.getters['dumps/allDumps'].map((item) => {
        const dumpType =
          item.dumpType === 'BMC Dump Entry' ? bmcDumpLabel : item.dumpType;
        return {
          ...item,
          dumpType,
          actions: [
            {
              value: 'download',
              enabled: !this.isButtonDisable,
              title: this.$t('global.action.download'),
            },
            {
              value: 'delete',
              enabled: !this.isButtonDisable,
              title: this.$t('global.action.delete'),
            },
          ],
        };
      });
    },
    filteredDumpsByDate() {
      return this.getFilteredTableDataByDate(
        this.allDumps,
        this.filterStartDate,
        this.filterEndDate,
        'dateTime',
      );
    },
    filteredDumps() {
      return this.getFilteredTableData(
        this.filteredDumpsByDate,
        this.activeFilters,
      );
    },
    searchableDumps() {
      return this.filteredDumps.map((dump) => ({
        ...dump,
        _searchableText: [
          dump.dumpType,
          dump.id,
          this.formatDumpSize(dump.size),
          this.$options.filters.formatDate(dump.dateTime),
          this.$options.filters.formatTime(dump.dateTime),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
      }));
    },
    searchedDumps() {
      const searchTerm = (this.searchFilter || '').trim().toLowerCase();
      if (!searchTerm) return this.searchableDumps;

      return this.searchableDumps.filter((dump) =>
        dump._searchableText.includes(searchTerm),
      );
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('dumps/getAllDumps').finally(() => {
      this.endLoader();
      this.isBusy = false;
    });
  },
  methods: {
    getTotalRowCount(filteredRows) {
      return filteredRows || 0;
    },
    convertBytesToMegabytes(bytes) {
      return Number(bytes) / 1000000;
    },
    formatDumpSize(bytes) {
      return `${this.convertBytesToMegabytes(bytes)} MB`;
    },
    onFilterChange({ activeFilters }) {
      this.activeFilters = activeFilters;
      this.currentPage = 1;
    },
    onClearSearchInput() {
      this.searchFilter = null;
      this.currentPage = 1;
    },
    onChangeSearchInput(event) {
      this.searchFilter = event;
      this.currentPage = 1;
    },
    onChangeDateTimeFilter({ fromDate, toDate }) {
      this.filterStartDate = fromDate;
      this.filterEndDate = toDate;
      this.currentPage = 1;
    },
    deleteAllDumps(uris) {
      uris.forEach((uri, index) => {
        uris[index] =
          '/redfish/v1/Managers/' +
          this.$store.getters['global/managerInstance'] +
          '/LogServices/Dump/Entries/' +
          uri;
      });
      this.$store.dispatch('dumps/deleteAllDumps').then((messages) => {
        messages.forEach(({ type, message }) => {
          if (type === 'success') {
            this.successToast(message);
          } else if (type === 'error') {
            this.errorToast(message);
          }
        });
      });
    },
    deleteDumps(uris) {
      uris.forEach((uri, index) => {
        uris[index] =
          '/redfish/v1/Managers/' +
          this.$store.getters['global/managerInstance'] +
          '/LogServices/Dump/Entries/' +
          uri;
      });
      this.$store.dispatch('dumps/deleteDumps', uris).then((messages) => {
        messages.forEach(({ type, message }) => {
          if (type === 'success') {
            this.successToast(message);
          } else if (type === 'error') {
            this.errorToast(message);
          }
        });
      });
    },
    onTableRowAction(action, { uri }) {
      console.log('action', action);
      if (action === 'delete') {
        console.log('delete uri', uri);
        this.$bvModal
          .msgBoxConfirm(this.$tc('pageDumps.modal.deleteDumpConfirmation'), {
            title: this.$tc('pageDumps.modal.deleteDump'),
            okTitle: this.$tc('pageDumps.modal.deleteDump'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          })
          .then((deleteConfirmed) => {
            if (deleteConfirmed) this.deleteDumps([uri]);
          });
      }
    },
    onTableBatchAction(action) {
      if (action === 'delete') {
        const uris = this.selectedRows.map((row) => row.uri);
        this.$bvModal
          .msgBoxConfirm(
            this.$tc(
              'pageDumps.modal.deleteDumpConfirmation',
              this.selectedRows.length,
            ),
            {
              title: this.$tc(
                'pageDumps.modal.deleteDump',
                this.selectedRows.length,
              ),
              okTitle: this.$tc(
                'pageDumps.modal.deleteDump',
                this.selectedRows.length,
              ),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'ok',
            },
          )
          .then((deleteConfrimed) => {
            if (deleteConfrimed) {
              if (this.selectedRows.length === this.allDumps.length) {
                this.deleteAllDumps(uris);
              } else {
                this.deleteDumps(uris);
              }
            }
          });
      }
    },
    exportFileName(row) {
      let filename = row.item.dumpType + '_' + row.item.id + '.tar.xz';
      filename = filename.replace(RegExp(' ', 'g'), '_');
      return filename;
    },
    downloadFile(data) {
      return (
        '/redfish/v1/Managers/' +
        this.$store.getters['global/managerInstance'] +
        '/LogServices/Dump/Entries/' +
        data +
        '/attachment'
      );
    },
  },
};
</script>

<style lang="scss" scoped>
// Dumps Header - Matching HardwareStatus structure exactly
.dumps-header {
  &.minimal {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: linear-gradient(90deg, #466d89 0%, #3b5d6b 100%);
    border-radius: 16px;
    margin: 1.5rem 0;
    padding: 1rem 1.5rem;
    color: #fff;
    box-shadow: 0 8px 32px rgba(65, 111, 137, 0.22);

    .header-content {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      flex: 1;
      width: 100%;

      @media (max-width: 768px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .header-left {
        h1 {
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0;
          color: #fff;
          line-height: 1.2;
        }

        .page-subtitle {
          font-size: 1rem;
          font-weight: 400;
          opacity: 0.95;
          color: #eaf2fa;
          margin-left: 0;
          line-height: 1.4;
        }
      }

      .header-right {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 1rem;

        @media (max-width: 768px) {
          width: 100%;
          justify-content: flex-start;
        }
        .stat-card-mini {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 66px;
          height: 55px;
          background: #f1e9f1;
          border-radius: 8px;
          box-shadow: 0 2px 8px 0 rgba(60, 60, 60, 0.08);
          border: none;
          padding: 8px 6px;
          transition: box-shadow 0.18s;
          text-align: center;
          position: relative;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          }

          .stat-value {
            // Unique bright mint background (not matching existing colors)
            // .stat-value,
            // .stat-label {
            color: #9b0fa2; // Unique bright mint-green color (not matching existing colors)
            // }
            font-size: 0.8125rem;
            // color: #1db00f;
            line-height: 1.3;
            font-weight: 600;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin: 0 0 2px 0;
            order: 1;
          }

          .stat-label {
            font-size: 0.6875rem;
            font-weight: 500;
            color: #9b0fa2;
            line-height: 1.2;
            margin: 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            order: 2;
          }

          @media (max-width: 768px) {
            width: 90px;
            height: 40px;
            padding: 6px 4px;
            .stat-value {
              font-size: 0.7rem;
            }
            .stat-label {
              font-size: 0.6rem;
            }
          }
        }

        ::v-deep .dumps-form {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 0.5rem;

          .form-group {
            margin-bottom: 0;

            label {
              color: #fff;
              font-size: 0.875rem;
              font-weight: 500;
              margin-bottom: 0.25rem;
              white-space: nowrap;
            }

            .form-control {
              min-width: 150px;
              background: rgba(255, 255, 255, 0.9);
              border: 1px solid rgba(255, 255, 255, 0.3);
              border-radius: 6px;
              color: #333;
              font-size: 0.875rem;
              padding: 0.375rem 0.75rem;

              &:focus {
                background: #fff;
                border-color: rgba(255, 255, 255, 0.8);
                box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.25);
              }
            }
          }

          .btn {
            background: linear-gradient(90deg, #d99b51 0%, #cb2026 100%);
            border: none;
            color: #fff;
            font-weight: 600;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            font-size: 0.875rem;
            white-space: nowrap;
            transition: all 0.2s ease;

            &:hover {
              background: linear-gradient(
                90deg,
                darken(#d99b51, 10%) 0%,
                darken(#cb2026, 10%) 100%
              );
              transform: translateY(-1px);
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
            }

            &:focus {
              outline: none;
              box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.25);
            }
          }
        }
      }
    }

    &:before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border-radius: inherit;
      pointer-events: none;
    }

    // Responsive styles
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
      padding: 1rem;

      .header-content {
        width: 100%;

        .header-right {
          margin-top: 1rem;
          width: 100%;
          justify-content: flex-start;
        }
      }
    }

    @media (max-width: 576px) {
      .header-content .header-left .page-title {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  }
}
// Table row hover and actions
:deep(.table) {
  th {
    background: #f8f9fa;
    border-bottom: 2px solid #e9ecef;
    font-weight: 600;
    color: #495057;
    padding: 1rem;
  }
  td {
    padding: 1rem;
    vertical-align: middle;
    border-bottom: 1px solid #e9ecef;
  }
  tr:hover td {
    background-color: rgba(70, 109, 137, 0.05);
  }
}
.actions-cell {
  display: flex;
  gap: 6px;
  justify-content: flex-end;

  .action-btn-modern {
    ::v-deep .btn,
    ::v-deep .btn-link {
      width: 36px;
      height: 36px;
      border-radius: 6px;
      background: transparent !important;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 !important;
      transition: all 0.2s ease !important;
      outline: none !important;

      svg {
        fill: currentColor !important;
        width: 18px;
        height: 18px;
      }

      &:focus {
        box-shadow: none !important;
        outline: none !important;
      }
    }

    // Download button — blue
    &:first-child ::v-deep .btn,
    &:first-child ::v-deep .btn-link {
      border: 1.5px solid #466d89 !important;
      color: #466d89 !important;

      &:hover:not(:disabled) {
        background: #466d89 !important;
        color: white !important;
      }
    }

    // Delete button — red
    &:last-child ::v-deep .btn,
    &:last-child ::v-deep .btn-link {
      border: 1.5px solid #dc3545 !important;
      color: #dc3545 !important;

      &:hover:not(:disabled) {
        background: #dc3545 !important;
        color: white !important;
      }

      &:disabled {
        opacity: 0.4 !important;
        cursor: not-allowed !important;
      }
    }
  }
}
.table-container {
  padding: 0;
  ::v-deep .table {
    margin-bottom: 0;
    border-collapse: separate;
    border-spacing: 0;
    thead th {
      background: #f8f9fa;
      border-bottom: 2px solid #e9ecef;
      font-weight: 600;
      color: #343a40;
      padding: 1rem;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-top: none;
      vertical-align: middle;
    }
    tbody tr {
      border: none;
      transition: all 0.2s ease;
      &:hover {
        background: linear-gradient(
          135deg,
          rgba(70, 109, 137, 0.02),
          rgba(70, 109, 137, 0.05)
        );
        transform: translateY(-1px);
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
      }
      &.table-active,
      &.b-table-row-selected {
        background: rgba(70, 109, 137, 0.06) !important;
        border-left: 3px solid #466d89;
        position: relative;
      }
    }
    td {
      padding: 0.75rem 1rem;
      border: none;
      vertical-align: middle;
      font-size: 0.875rem;
    }
    .actions-cell {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 6px;
    }
  }
}
.dumps-card {
  background: none;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  margin-bottom: 1.5rem;
}
.dumps-card-header {
  display: flex;
  align-items: center;
  background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
  justify-content: space-between;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.5rem 0.875rem;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  gap: 0.35rem;

  .dumps-card-header-title {
    font-weight: 600;
    font-size: 1.1rem;
    margin: 0;
    display: flex;
    align-items: center;

    svg {
      margin-right: 0.5rem;
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    span {
      line-height: 1.2;
    }
  }

  .header-actions {
    display: flex;
    gap: 0.5rem;

    .header-action-btn {
      font-weight: 500;
      border-radius: 4px;
      padding: 0.375rem 0.75rem;
      font-size: 0.875rem;
      border: 1px solid transparent;
      min-height: 32px;
      display: flex;
      align-items: center;

      &.btn-danger {
        background-color: #e74c3c;
        border-color: #e74c3c;
        color: #fff;

        &:hover:not(:disabled) {
          background-color: #c0392b;
          border-color: #c0392b;
        }

        &:disabled {
          background-color: #e74c3c;
          border-color: #e74c3c;
          opacity: 0.6;
        }
      }

      &.btn-primary {
        background-color: #3498db;
        border-color: #3498db;
        color: #fff;

        &:hover:not(:disabled) {
          background-color: #2980b9;
          border-color: #2980b9;
        }

        &:disabled {
          background-color: #3498db;
          border-color: #3498db;
          opacity: 0.6;
        }
      }

      svg {
        margin-right: 0.375rem;
        width: 16px;
        height: 16px;
        fill: currentColor;
      }
    }
  }
}

.dumps-card-content {
  padding: 0.6rem;
  background: #fff;
  width: 100%;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
}
.selected-actions-bar {
  background: #f5f7fa;
  border-bottom: 1px solid #e9ecef;
  padding: 0.5rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  border-radius: 10px 10px 0 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  animation: slideInDown 0.3s ease-out;
}
.selected-count {
  font-weight: 600;
  color: #466d89;
  font-size: 1rem;
  white-space: nowrap;
  &::before {
    content: '✓';
    font-weight: 700;
    font-size: 1rem;
    margin-right: 8px;
    color: #466d89;
  }
}
.selected-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
.icon-action-btn {
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 10px;
  border-width: 1.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
  }

  &:focus {
    box-shadow: none;
  }
}
.dumps-main-layout {
  width: 100%;
}
::v-deep .page-item.active .page-link {
  background: linear-gradient(90deg, #466d89 0%, #3b5d6b 100%);
  border-color: #466d89;
  color: $white;
}
</style>
