<template>
  <b-container fluid="xl" data-test-id="videoLogs-container-page">
    <!-- Modern Header Card -->
    <div class="video-logs-header minimal" data-test-id="videoLogs-header-page">
      <div class="header-content">
        <div class="header-left">
          <h1 data-test-id="videoLogs-title-page">
            {{ $t('appPageTitle.videoLogs') }}
          </h1>
          <div class="page-subtitle" data-test-id="videoLogs-text-subtitle">
            {{ $t('videoLog.pageDescription') }}
          </div>
        </div>
        <div class="header-stats" data-test-id="videoLogs-container-stats">
          <div
            class="stat-card-mini total"
            data-test-id="videoLogs-statCard-total"
          >
            <div class="stat-value" data-test-id="videoLogs-value-totalCount">
              {{ allLogs.length }}
            </div>
            <div class="stat-label" data-test-id="videoLogs-label-total">
              {{ $t('global.table.total') }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Video Logs List Section -->
    <div class="dumps-main-layout">
      <div class="dumps-content">
        <div
          class="dumps-card mb-4"
          data-test-id="videoLogs-card-videoLogsAvailableOnBmc"
        >
          <div
            class="dumps-card-header"
            data-test-id="videoLogs-header-videoLogsAvailableOnBmc"
          >
            <div
              class="dumps-card-header-title d-flex align-items-center"
              data-test-id="videoLogs-title-videoLogsAvailableOnBmc"
            >
              <icon-list
                style="margin-right: 0.5rem"
                data-test-id="videoLogs-icon-list"
              />
              <span data-test-id="videoLogs-text-videoLogsAvailableOnBmc">{{
                $t('videoLog.videoLogsAvailableOnBmc') ||
                'Video Logs Available on BMC'
              }}</span>
            </div>
            <div class="header-actions"></div>
          </div>
          <div class="dumps-card-content">
            <div class="d-flex align-items-center mb-3">
              <div class="flex-grow-1">
                <b-row class="align-items-start">
                  <b-col sm="8" xl="6" class="d-sm-flex align-items-end">
                    <search
                      :placeholder="$t('videoLog.table.searchLogs')"
                      class="mt-4"
                      data-test-id="videoLog-input-searchLogs"
                      @change-search="onChangeSearchInput"
                      @clear-search="onClearSearchInput"
                    />
                    <div class="ml-sm-4">
                      <table-cell-count
                        :filtered-items-count="filteredRows"
                        :total-number-of-cells="allLogs.length"
                      ></table-cell-count>
                    </div>
                  </b-col>
                </b-row>
              </div>
            </div>

            <div
              v-if="selectedRows.length > 0"
              class="selected-actions-bar mb-2"
              data-test-id="videoLogs-container-selectedActions"
            >
              <span
                class="selected-count"
                data-test-id="videoLogs-text-selectedCount"
                >{{
                  $t('global.table.selectedCount', {
                    count: selectedRows.length,
                  })
                }}</span
              >
              <div class="selected-actions">
                <!-- Delete Selected Button -->
                <b-button
                  data-test-id="videoLogs-button-onBatchAction"
                  variant="outline-danger"
                  class="icon-action-btn"
                  :title="$t('global.action.delete')"
                  :disabled="isButtonDisable"
                  @click="onBatchAction"
                >
                  <icon-trashcan />
                </b-button>
                <!-- Cancel Button -->
                <b-button
                  data-test-id="videoLogs-button-clearSelectedRows"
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
                id="table-video-logs"
                ref="table"
                data-test-id="videoLogs-table-videoLogs"
                responsive="md"
                selectable
                no-select-on-click
                sort-icon-left
                hover
                no-sort-reset
                show-empty
                :fields="fields"
                :items="filteredLogs"
                :empty-text="$t('global.table.emptyMessage')"
                :empty-filtered-text="$t('global.table.emptySearchMessage')"
                :per-page="perPage"
                :current-page="currentPage"
                :filter="searchFilter"
                :busy="isBusy"
                class="video-logs-table"
                @filtered="onFiltered"
                @row-selected="onRowSelected($event, filteredLogs.length)"
              >
                <!-- Checkbox column -->
                <template #head(checkbox)>
                  <b-form-checkbox
                    v-model="tableHeaderCheckboxModel"
                    data-test-id="videoLog-checkbox-selectAll"
                    :disabled="isButtonDisable"
                    :indeterminate="tableHeaderCheckboxIndeterminate"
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
                    :disabled="isButtonDisable"
                    :data-test-id="`videoLog-checkbox-selectRow-${row.index}`"
                    @change="toggleSelectRow($refs.table, row.index)"
                  >
                    <span class="sr-only">{{
                      $t('global.table.selectItem')
                    }}</span>
                  </b-form-checkbox>
                </template>

                <!-- Actions column -->
                <template #cell(actions)="{ item, index: rowIndex }">
                  <div class="actions-cell">
                    <table-row-action
                      v-for="(action, index) in item.actions"
                      :key="index"
                      :data-test-id="`videoLogs-button-${action.value}Row-${rowIndex}`"
                      :value="action.value"
                      :title="action.title"
                      :enabled="action.enabled"
                      :row-data="item"
                      class="action-btn-modern"
                      @click-table-action="onTableRowAction($event, item)"
                    >
                      <template #icon>
                        <icon-download
                          v-if="action.value === 'download'"
                          :data-test-id="`videoLogs-icon-download-${rowIndex}`"
                          @click="onDownloadlick(item)"
                        />
                        <icon-trashcan
                          v-if="action.value === 'delete'"
                          :data-test-id="`videoLogs-icon-delete-${rowIndex}`"
                          @click="onDeleteclick(item)"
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
                      data-test-id="videoLogs-pagination"
                      first-number
                      last-number
                      :per-page="getPaginationPerPage(filteredRows)"
                      :limit="limit"
                      :total-rows="getTotalRowCount(filteredRows)"
                      aria-controls="table-video-logs"
                      class="video-logs-pagination"
                    >
                      <template #first-text>
                        <span data-test-id="videoLogs-pagination-firstPage"
                          >&laquo;</span
                        >
                      </template>
                      <template #prev-text>
                        <span data-test-id="videoLogs-pagination-prevPage"
                          >&lsaquo;</span
                        >
                      </template>
                      <template #page="{ page }">
                        <span
                          :data-test-id="`videoLogs-pagination-page-${page}`"
                          >{{ page }}</span
                        >
                      </template>
                      <template #ellipsis-text>
                        <span data-test-id="videoLogs-pagination-ellipsis"
                          >&hellip;</span
                        >
                      </template>
                      <template #next-text>
                        <span data-test-id="videoLogs-pagination-nextPage"
                          >&rsaquo;</span
                        >
                      </template>
                      <template #last-text>
                        <span data-test-id="videoLogs-pagination-lastPage"
                          >&raquo;</span
                        >
                      </template>
                    </b-pagination>
                  </div>
                </div>
              </div>
              <div class="d-flex align-items-center">
                <b-form-group
                  data-test-id="videoLogs-label-itemsPerPage"
                  class="table-pagination-select mb-0"
                  :label="$t('global.table.itemsPerPage')"
                  label-for="pagination-items-per-page"
                >
                  <b-form-select
                    id="pagination-items-per-page"
                    v-model="perPage"
                    data-test-id="videoLogs-select-paginationItemsPerPage"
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
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconList from '@carbon/icons-vue/es/list/20';
import IconClose from '@carbon/icons-vue/es/close/20';
// import IconVideo from '@carbon/icons-vue/es/video/20';

// import PageTitle from '@/components/Global/PageTitle';
import Search from '@/components/Global/Search';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import TableRowAction from '@/components/Global/TableRowAction';
import TableCellCount from '@/components/Global/TableCellCount';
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
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import { mapState } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: {
    IconTrashcan,
    IconDownload,
    IconList,
    IconClose,
    // IconVideo,
    // PageTitle,
    Search,
    TableRowAction,
    TableCellCount,
  },
  mixins: [
    BVPaginationMixin,
    BVTableSelectableMixin,
    BVToastMixin,
    LoadingBarMixin,
    TableFilterMixin,
    DataFormatterMixin,
    SearchFilterMixin,
  ],
  data() {
    return {
      isBusy: true,
      fields: [
        {
          key: 'checkbox',
          sortable: false,
        },
        {
          key: 'file',
          label: this.$t('videoLog.table.fileName'),
          tdClass: 'text-break',
        },
        {
          key: 'actions',
          sortable: false,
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
      searchTotalFilteredRows: 0,
      selectedRows: selectedRows,
      allSelectedRows: [],
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
    };
  },
  computed: {
    ...mapState('videoLog', ['allVideoLogs']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.filteredLogs.length;
    },
    allLogs() {
      return this.$store.getters['videoLog/getAllVideoLogs'].map((event) => {
        return {
          ...event,
          actions: [
            {
              value: 'download',
              title: this.$t('videoLog.table.downloadTitle'),
            },
            {
              value: 'delete',
              enabled: !this.isButtonDisable,
              title: this.$tc('pageNodeManager.table.delete'),
            },
          ],
        };
      });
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
  },
  watch: {
    allVideoLogs() {
      this.allLogs;
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('videoLog/getVideoLogData')
      .finally(() => {
        this.endLoader();
        this.isBusy = false;
      })
      .catch(({ message }) => {
        this.errorToast(message);
      });
  },
  methods: {
    getTotalRowCount(filteredRows) {
      return filteredRows || 0;
    },
    onTableRowAction(action) {
      switch (action) {
        case 'download':
          break;
        case 'delete':
          break;
        default:
          break;
      }
    },
    onDeleteclick(val) {
      const count = 1;
      this.$bvModal
        .msgBoxConfirm(
          this.$tc('videoLog.modal.deleteMessage', count, { count }),
          {
            title: this.$tc('videoLog.modal.deleteTitle', count, { count }),
            okTitle: this.$t('global.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'cancel',
          },
        )
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.startLoader();
            this.deleteVideoLogs([val.file]);
          }
        });
    },

    onChangeDateTimeFilter({ fromDate, toDate }) {
      this.filterStartDate = fromDate;
      this.filterEndDate = toDate;
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
    onDownloadlick(val) {
      this.startLoader();
      const uri =
        '/redfish/v1/Managers/' +
        this.$store.getters['global/managerInstance'] +
        '/Oem/Ami/AutoVideoSettings/VideoLogs/' +
        val.file;
      this.$store
        .dispatch('videoLog/videoLogDownload', uri)
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.endLoader();
        });
    },
    //multiple video log delete
    onBatchAction() {
      const uris = this.selectedRows.map((row) => row.file);
      const count = this.selectedRows.length;
      this.$bvModal
        .msgBoxConfirm(
          this.$tc('videoLog.modal.deleteMessage', count, { count }),
          {
            title: this.$tc('videoLog.modal.deleteTitle', count, { count }),
            okTitle: this.$t('global.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'cancel',
          },
        )
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.startLoader();
            this.deleteVideoLogs(uris);
          }
        });
    },
    onChangeHeaderCheckbox(tableRef) {
      if (tableRef) {
        if (this.tableHeaderCheckboxModel) {
          this.allSelectedRows = [...this.filteredLogs];
          tableRef.selectAllRows();
        } else {
          this.allSelectedRows = [];
          tableRef.clearSelected();
          this.selectedRows = [];
          this.tableHeaderCheckboxIndeterminate = false;
          this.tableHeaderCheckboxModel = false;
        }
      }
    },
    onRowSelected(rows, totalRowsCount) {
      if (this.allSelectedRows.length > 0 && rows.length > 0) {
        this.selectedRows = this.allSelectedRows;
        this.tableHeaderCheckboxModel = true;
        this.tableHeaderCheckboxIndeterminate = false;
      } else {
        this.selectedRows = rows;
        if (rows.length === 0) {
          this.allSelectedRows = [];
          this.tableHeaderCheckboxIndeterminate = false;
          this.tableHeaderCheckboxModel = false;
        } else if (rows.length === totalRowsCount) {
          this.tableHeaderCheckboxIndeterminate = false;
          this.tableHeaderCheckboxModel = true;
        } else {
          this.tableHeaderCheckboxIndeterminate = true;
          this.tableHeaderCheckboxModel = true;
        }
      }
    },
    deleteVideoLogs(uris) {
      this.startLoader();
      uris.forEach((uri, index) => {
        uris[index] =
          '/redfish/v1/Managers/' +
          this.$store.getters['global/managerInstance'] +
          '/Oem/Ami/AutoVideoSettings/VideoLogs/' +
          uri;
      });
      this.$store
        .dispatch('videoLog/deletevideoLog', uris)
        .then(() => {
          this.successToast(
            this.$tc('videoLog.toast.successVideoLogCleared', uris),
          );
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.endLoader();
        });
    },
  },
};
</script>
<style lang="scss" scoped>
// Import Bootstrap variables and functions for consistency
@import '~bootstrap/scss/functions';
@import '~bootstrap/scss/variables';

// Define custom variables based on AMI color scheme
$radius-xl: 1rem;
$radius-lg: 0.75rem;
$radius-md: 0.5rem;
$radius-sm: 0.25rem;

$space-xs: $spacer * 0.25; // 0.25rem
$space-sm: $spacer * 0.5; // 0.5rem
$space-md: $spacer; // 1rem
$space-lg: $spacer * 1.5; // 1.5rem
$space-xl: $spacer * 2; // 2rem

$shadow-sm: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
$shadow-md: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.15);
$shadow-lg: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);

$transition-base: all 0.2s ease-in-out;

// Video Logs Color Theme - Darker blue tone
$primary-color: #466d89;
$primary-light: lighten($primary-color, 10%);
$primary-dark: darken($primary-color, 10%);
$primary-alpha: rgba(70, 109, 137, 0.1);
$primary-border: rgba(70, 109, 137, 0.2);

// Original header style preservation - KEEP ORIGINAL GRADIENT
.video-logs-header {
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
      flex: 1;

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
    }

    .header-stats {
      display: flex;
      flex-direction: row;
      gap: 6px;
      align-items: center;
      flex-wrap: nowrap;
      justify-content: flex-end;
      margin: 0;
      padding: 0;

      .stat-card-mini {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 66px;
        height: 55px;
        // background: #e8faea;
        border-radius: 8px;
        box-shadow: 0 2px 8px 0 rgba(60, 60, 60, 0.08);
        border: none;
        padding: 8px 6px;
        transition: box-shadow 0.18s;
        text-align: center;
        position: relative;
        background: #f1e9f1; // Unique bright mint background (not matching existing colors)
        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .stat-value {
          font-size: 0.8125rem;
          color: #9b0fa2;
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
      }
    }

    // Responsive styles
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;

      .header-stats {
        width: 100%;
        justify-content: space-between;
        margin-top: 1rem;
      }
    }
  }
}

// Dumps Main Layout
.dumps-main-layout {
  .dumps-content {
    max-width: 100%;
  }

  .dumps-card {
    background: #fff;
    border-radius: $radius-lg;
    box-shadow: $shadow-md;
    overflow: hidden;

    .dumps-card-header {
      display: flex;
      align-items: center;
      background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
      justify-content: space-between;
      color: #fff;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.5rem 0.875rem;
      border-top-left-radius: 6px;
      border-top-right-radius: 6px;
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
      padding: 0.5rem;
    }
  }
}

// Selected Actions Bar
.selected-actions-bar {
  background: linear-gradient(
    135deg,
    $primary-alpha 0%,
    rgba(255, 255, 255, 0.8) 100%
  );
  border: 1px solid $primary-border;
  border-radius: $radius-md;
  padding: $space-sm $space-md;
  margin-bottom: $space-md;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: $space-sm;

  .selected-count {
    font-weight: 600;
    color: $primary-color;
    white-space: nowrap;
  }

  .selected-actions {
    display: flex;
    flex-wrap: wrap;
    gap: $space-sm;
    align-items: center;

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
  }
}

// Table Styling
.table-container {
  .table {
    margin-bottom: 0;

    th {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-color: #dee2e6;
      font-weight: 600;
      color: #495057;
      padding: $space-md;
      vertical-align: middle;

      &.sortable {
        cursor: pointer;
        user-select: none;

        &:hover {
          background: linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%);
        }
      }
    }

    td {
      padding: $space-md;
      vertical-align: middle;
      border-color: #dee2e6;

      &.text-break {
        word-break: break-word;
        max-width: 200px;
      }
    }

    tbody tr {
      transition: $transition-base;

      &:hover {
        background: $primary-alpha;
      }

      &.table-active,
      &.b-table-row-selected {
        background: rgba(70, 109, 137, 0.05);
        border-left: 3px solid $primary-color;
      }
    }
  }

  .actions-cell {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;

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
      &:first-child ::v-deep .btn {
        border: 1.5px solid $primary-color !important;
        color: $primary-color !important;

        &:hover:not(:disabled) {
          background: $primary-color !important;
          color: white !important;
        }
      }

      // Delete button — red
      &:last-child ::v-deep .btn {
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
}

// Pagination
.dumps-pagination-row {
  background: #f8f9fa;
  border-top: 1px solid #dee2e6;
  padding: $space-lg;

  .table-pagination-container {
    display: flex;
    align-items: center;
    justify-content: center;

    .pagination-controls {
      .video-logs-pagination {
        margin-bottom: 0;

        .page-item {
          .page-link {
            color: $primary-color;
            border-color: #dee2e6;
            transition: $transition-base;

            &:hover {
              color: white;
              background: $primary-color;
              border-color: $primary-color;
            }
          }

          &.active .page-link {
            background: $primary-color;
            border-color: $primary-color;
          }
        }
      }
    }
  }

  .table-pagination-select {
    .form-label {
      font-weight: 500;
      color: #6c757d;
      margin-bottom: 0.25rem;
      margin-right: $space-sm;
    }

    .form-select {
      border-radius: $radius-sm;
      border-color: #ced4da;
      padding: 0.375rem 2rem 0.375rem 0.75rem;
      font-size: 0.875rem;
      min-width: 80px;

      &:focus {
        border-color: $primary-color;
        box-shadow: 0 0 0 0.2rem rgba(70, 109, 137, 0.25);
      }
    }
  }
}

// Responsive Design
@media (max-width: 768px) {
  .dumps-main-layout {
    padding: $space-md;

    .dumps-card .dumps-card-header {
      padding: $space-md;
      flex-direction: column;
      align-items: stretch;
      gap: $space-sm;

      .dumps-card-header-title {
        justify-content: center;
        text-align: center;
      }

      .header-actions {
        justify-content: center;
      }
    }

    .dumps-pagination-row {
      padding: $space-md;
      flex-direction: column;
      gap: $space-sm;

      .table-pagination-select {
        .form-label {
          margin-right: 0;
          margin-bottom: 0.25rem;
        }
      }
    }
  }
}

// Focus States
.btn:focus,
.form-control:focus,
.form-select:focus {
  box-shadow: 0 0 0 0.2rem rgba(70, 109, 137, 0.25);
}
</style>
