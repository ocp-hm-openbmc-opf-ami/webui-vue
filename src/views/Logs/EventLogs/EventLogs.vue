<template>
  <b-container fluid="xl" data-test-id="eventLogs-container-page">
    <!-- Redesigned Header Card -->
    <div
      class="page-header-card event-logs-header minimal"
      data-test-id="eventLogs-header-page"
    >
      <div class="header-content">
        <div class="header-left">
          <h1 data-test-id="eventLogs-title-page">
            {{
              isRackLog
                ? $t('appNavigation.rackLog')
                : $t('appPageTitle.eventLogs')
            }}
          </h1>
          <div class="page-subtitle" data-test-id="eventLogs-text-subtitle">
            {{
              isRackLog
                ? 'View and manage Rack Logs'
                : 'View and manage Event Logs'
            }}
          </div>
        </div>
        <div class="header-stats" data-test-id="eventLogs-container-stats">
          <div class="stat-card-mini ok" data-test-id="eventLogs-statCard-ok">
            <!-- <div class="stat-icon">
              <icon-checkmark-filled />
            </div> -->
            <div class="stat-content">
              <div class="stat-value" data-test-id="eventLogs-value-okCount">
                {{ okLogsCount }}
              </div>
              <div class="stat-label" data-test-id="eventLogs-label-ok">
                {{ $t('global.action.ok') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini warning"
            data-test-id="eventLogs-statCard-warning"
          >
            <!-- <div class="stat-icon">
              <icon-warning />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="eventLogs-value-warningCount"
              >
                {{ warningLogsCount }}
              </div>
              <div class="stat-label" data-test-id="eventLogs-label-warning">
                {{ $t('global.action.warning') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini critical"
            data-test-id="eventLogs-statCard-critical"
          >
            <!-- <div class="stat-icon">
              <icon-error />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="eventLogs-value-criticalCount"
              >
                {{ criticalLogsCount }}
              </div>
              <div class="stat-label" data-test-id="eventLogs-label-critical">
                {{ $t('global.action.critical') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini resolved"
            data-test-id="eventLogs-statCard-resolved"
          >
            <!-- <div class="stat-icon">
              <icon-checkmark-outline />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="eventLogs-value-resolvedCount"
              >
                {{ resolvedLogsCount }}
              </div>
              <div class="stat-label" data-test-id="eventLogs-label-resolved">
                {{ $t('pageEventLogs.resolved') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini unresolved"
            data-test-id="eventLogs-statCard-unresolved"
          >
            <!-- <div class="stat-icon">
              <icon-close />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="eventLogs-value-unresolvedCount"
              >
                {{ unresolvedLogsCount }}
              </div>
              <div class="stat-label" data-test-id="eventLogs-label-unresolved">
                {{ $t('pageEventLogs.unresolved') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Event Logs List Section -->
    <div class="dumps-main-layout">
      <div class="dumps-content">
        <div
          class="dumps-card mb-4"
          data-test-id="eventLogs-card-eventLogsAvailableOnBmc"
        >
          <div
            class="dumps-card-header"
            data-test-id="eventLogs-header-eventLogsAvailableOnBmc"
          >
            <div
              class="dumps-card-header-title d-flex align-items-center"
              data-test-id="eventLogs-title-eventLogsAvailableOnBmc"
            >
              <icon-list data-test-id="eventLogs-icon-list" />
              <span data-test-id="eventLogs-text-eventLogsAvailableOnBmc">{{
                isRackLog
                  ? 'Rack Logs available'
                  : $t('pageEventLogs.eventLogsAvailableOnBmc')
              }}</span>
            </div>
            <div class="header-actions">
              <b-button
                data-test-id="eventLogs-button-deleteAllLogs"
                variant="primary"
                size="sm"
                :disabled="allLogs.length === 0 || isButtonDisable"
                @click="deleteAllLogs"
              >
                <icon-delete />
                {{ $t('global.action.deleteAll') }}
              </b-button>
              <b-button
                data-test-id="eventLogs-button-export"
                variant="primary"
                size="sm"
                :disabled="allLogs.length === 0 || isButtonDisable"
                :download="exportFileNameByDate()"
                :href="href"
              >
                <icon-export />
                {{ $t('global.action.exportAll') }}
              </b-button>
            </div>
          </div>
          <div class="dumps-card-content">
            <div class="d-flex align-items-center">
              <div class="flex-grow-1">
                <b-row class="align-items-start">
                  <b-col sm="8" xl="6" class="d-sm-flex align-items-end">
                    <search
                      :placeholder="$t('pageEventLogs.table.searchLogs')"
                      class="mt-4"
                      data-test-id="eventLogs-input-searchLogs"
                      @change-search="onChangeSearchInput"
                      @clear-search="onClearSearchInput"
                    />
                    <div class="ml-sm-4">
                      <table-cell-count
                        :filtered-items-count="filteredRows"
                        :total-number-of-cells="allLogs.length"
                        :is-search-active="!!searchFilter"
                      ></table-cell-count>
                    </div>
                  </b-col>
                  <b-col sm="8" md="7" xl="6">
                    <table-date-filter
                      data-test-id="eventLogs-datepicker-tableDateFilter"
                      @change="onChangeDateTimeFilter"
                    />
                  </b-col>
                </b-row>
              </div>
            </div>
            <b-row>
              <b-col class="text-right">
                <table-filter
                  data-test-id="eventLogs-dropdown-tableFilter"
                  :filters="tableFilters"
                  @filter-change="onFilterChange"
                />
              </b-col>
            </b-row>
            <div
              v-if="selectedRows.length > 0"
              class="selected-actions-bar mb-2"
              data-test-id="eventLogs-container-selectedActions"
            >
              <span
                class="selected-count"
                data-test-id="eventLogs-text-selectedCount"
                >{{
                  $t('global.table.selectedCount', {
                    count: selectedRows.length,
                  })
                }}</span
              >
              <div class="selected-actions">
                <!-- Resolve Button -->
                <b-button
                  v-if="!hideToggle && hasUnresolvedSelection"
                  data-test-id="eventLogs-button-resolveLogs"
                  variant="success"
                  size="sm"
                  class="action-btn success-btn"
                  :disabled="isButtonDisable"
                  @click="resolveLogs"
                >
                  <icon-checkmark />
                  {{ $t('pageEventLogs.resolve') }}
                </b-button>

                <!-- Unresolve Button -->
                <b-button
                  v-if="!hideToggle && hasResolvedSelection"
                  data-test-id="eventLogs-button-unresolveLogs"
                  variant="warning"
                  size="sm"
                  class="action-btn warning-btn"
                  :disabled="isButtonDisable"
                  @click="unresolveLogs"
                >
                  <icon-close />
                  {{ $t('pageEventLogs.unresolve') }}
                </b-button>

                <!-- Export Selected Button -->
                <table-toolbar-export
                  :data="batchExportData"
                  :file-name="exportFileNameByDate()"
                  class="export-selected-btn"
                />

                <!-- Delete Button -->
                <b-button
                  v-if="!hideDelete"
                  data-test-id="eventLogs-button-onBatchAction"
                  variant="outline-danger"
                  class="icon-action-btn"
                  :title="$t('global.action.delete')"
                  :disabled="isButtonDisable"
                  @click="onBatchAction('delete')"
                >
                  <icon-trashcan />
                </b-button>
                <b-button
                  data-test-id="eventLogs-button-clearSelection"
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
                id="table-event-logs"
                data-test-id="eventLogs-table-eventLogs"
                responsive="md"
                hover
                show-empty
                sort-icon-left
                no-sort-reset
                sort-desc
                sort-by="id"
                :busy="isBusy"
                :tbody-tr-class="rowSelectedClass"
                :fields="fields"
                :items="searchableDisplayLogs"
                :filter="searchFilter"
                :filter-function="customTableFilter"
                :sort-compare="onSortCompare"
                :empty-text="$t('global.table.emptyMessage')"
                :empty-filtered-text="$t('global.table.emptySearchMessage')"
                :per-page="perPage"
                :current-page="currentPage"
                class="event-logs-table"
                @filtered="onFiltered"
              >
                <!-- Checkbox column -->
                <template #head(checkbox)>
                  <b-form-checkbox
                    :checked="tableHeaderCheckboxModel"
                    :disabled="isButtonDisable"
                    data-test-id="eventLogs-checkbox-selectAll"
                    :indeterminate="tableHeaderCheckboxIndeterminate"
                    @change="onChangeHeaderCheckbox"
                  >
                    <span class="sr-only">{{
                      $t('global.table.selectAll')
                    }}</span>
                  </b-form-checkbox>
                </template>
                <template #cell(checkbox)="row">
                  <b-form-checkbox
                    :checked="isRowSelected(row.item)"
                    :disabled="isButtonDisable"
                    :data-test-id="`eventLogs-checkbox-selectRow-${row.index}`"
                    @change="toggleSelectRow(row.item)"
                  >
                    <span class="sr-only">{{
                      $t('global.table.selectItem')
                    }}</span>
                  </b-form-checkbox>
                </template>

                <!-- Expand chevron icon -->
                <template #cell(expandRow)="row">
                  <b-button
                    :data-test-id="`eventLogs-button-expandRowLabel-${row.index}`"
                    variant="link"
                    :aria-label="expandRowLabel"
                    :title="expandRowLabel"
                    class="btn-icon-only"
                    @click="toggleRowDetails(row)"
                  >
                    <icon-chevron />
                  </b-button>
                </template>

                <!-- Log ID with modern styling -->
                <template #cell(id)="data">
                  <div class="log-id-cell">
                    <span
                      class="log-id"
                      :data-test-id="`eventLogs-text-id-${data.index}`"
                      >{{ data.value }}</span
                    >
                  </div>
                </template>

                <template #row-details="{ item, index }">
                  <div
                    class="log-details-container"
                    :data-test-id="`eventLogs-container-rowDetails-${index}`"
                  >
                    <b-container fluid>
                      <b-row class="align-items-center">
                        <b-col class="d-flex align-items-center">
                          <dl
                            class="detail-item d-inline-flex align-items-center mr-4"
                          >
                            <dt
                              class="mr-1"
                              :data-test-id="`eventLogs-label-name-${index}`"
                            >
                              {{ $t('pageEventLogs.table.name') }}:
                            </dt>
                            <dd
                              class="mb-0"
                              :data-test-id="`eventLogs-value-name-${index}`"
                            >
                              {{ dataFormatter(item.name) }}
                            </dd>
                          </dl>
                          <dl
                            class="detail-item d-inline-flex align-items-center mr-4"
                          >
                            <dt
                              class="mr-1"
                              :data-test-id="`eventLogs-label-type-${index}`"
                            >
                              {{ $t('pageEventLogs.table.type') }}:
                            </dt>
                            <dd
                              class="mb-0"
                              :data-test-id="`eventLogs-value-type-${index}`"
                            >
                              {{ dataFormatter(item.type) }}
                            </dd>
                          </dl>
                          <dl
                            class="detail-item d-inline-flex align-items-center mr-4"
                          >
                            <dt
                              class="mr-1"
                              :data-test-id="`eventLogs-label-modifiedDate-${index}`"
                            >
                              {{ $t('pageEventLogs.table.modifiedDate') }}:
                            </dt>
                            <dd
                              v-if="item.modifiedDate"
                              class="mb-0"
                              :data-test-id="`eventLogs-value-modifiedDate-${index}`"
                            >
                              {{ item.modifiedDate | formatDate }}
                              {{ item.modifiedDate | formatTime }}
                            </dd>
                            <dd
                              v-else
                              class="mb-0"
                              :data-test-id="`eventLogs-value-modifiedDate-${index}`"
                            >
                              --
                            </dd>
                          </dl>
                          <b-button
                            v-if="item.additionalDataUri"
                            :data-test-id="`eventLogs-button-downloadEntry-${index}`"
                            variant="primary"
                            size="sm"
                            @click="downloadEntry(item.additionalDataUri)"
                          >
                            <icon-download />
                            {{ $t('pageEventLogs.additionalDataUri') }}
                          </b-button>
                        </b-col>
                      </b-row>
                    </b-container>
                  </div>
                </template>

                <!-- Severity column with enhanced styling -->
                <template #cell(severity)="{ value, index }">
                  <div
                    class="severity-cell"
                    :data-test-id="`eventLogs-cell-severity-${index}`"
                  >
                    <div class="severity-icon">
                      <status-icon
                        v-if="value"
                        :status="statusIcon(value)"
                        :data-test-id="`eventLogs-status-severity-${index}`"
                      />
                    </div>
                    <span
                      v-if="value === 'OK'"
                      class="severity-text severity-ok"
                      :data-test-id="`eventLogs-text-severity-${index}`"
                    >
                      {{ $t('global.action.ok') }}
                    </span>
                    <span
                      v-else-if="value === 'Warning'"
                      class="severity-text severity-warning"
                      :data-test-id="`eventLogs-text-severity-${index}`"
                    >
                      {{ $t('global.action.warning') }}
                    </span>
                    <span
                      v-else-if="value === 'Critical'"
                      class="severity-text severity-critical"
                      :data-test-id="`eventLogs-text-severity-${index}`"
                    >
                      {{ $t('global.action.critical') }}
                    </span>
                    <span
                      v-else
                      class="severity-text severity-default"
                      :data-test-id="`eventLogs-text-severity-${index}`"
                    >
                      {{ value }}
                    </span>
                  </div>
                </template>

                <!-- Date column with enhanced formatting -->
                <template #cell(date)="{ value, index }">
                  <div class="date-cell">
                    <p
                      class="date-primary mb-0"
                      :data-test-id="`eventLogs-text-date-${index}`"
                    >
                      {{ value | formatDate }}
                    </p>
                    <p
                      class="date-secondary mb-0"
                      :data-test-id="`eventLogs-text-time-${index}`"
                    >
                      {{ value | formatTime }}
                    </p>
                  </div>
                </template>

                <!-- Status column with modern toggle -->
                <template #cell(status)="row">
                  <div class="status-toggle-container">
                    <b-form-checkbox
                      v-model="row.item.status"
                      :data-test-id="`eventLogs-checkbox-status-${row.index}`"
                      name="switch"
                      switch
                      :disabled="isButtonDisable"
                      class="status-switch"
                      @change="changelogStatus(row.item)"
                    >
                      <span
                        v-if="row.item.status"
                        class="status-label resolved"
                        :data-test-id="`eventLogs-status-resolved-${row.index}`"
                      >
                        {{ $t('pageEventLogs.resolved') }}
                      </span>
                      <span
                        v-else
                        class="status-label unresolved"
                        :data-test-id="`eventLogs-status-unresolved-${row.index}`"
                      >
                        {{ $t('pageEventLogs.unresolved') }}
                      </span>
                    </b-form-checkbox>
                  </div>
                </template>

                <template #cell(filterByStatus)="{ value }">
                  {{ value }}
                </template>

                <!-- Actions column with modern styling -->
                <template #cell(actions)="row">
                  <div class="actions-cell">
                    <table-row-action
                      v-for="(action, index) in row.item.actions"
                      :key="index"
                      :value="action.value"
                      :title="action.title"
                      :row-data="row.item"
                      :enabled="action.enabled"
                      :export-name="exportFileNameByDate('export')"
                      :data-test-id="`eventLogs-button-${action.value}Row-${row.index}`"
                      class="action-btn-modern"
                      @click-table-action="onTableRowAction($event, row.item)"
                    >
                      <template #icon>
                        <icon-export
                          v-if="action.value === 'export'"
                          :data-test-id="`eventLogs-icon-export-${row.index}`"
                        />
                        <icon-trashcan
                          v-if="action.value === 'delete'"
                          :data-test-id="`eventLogs-icon-delete-${row.index}`"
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
                      data-test-id="eventLogs-pagination"
                      first-number
                      last-number
                      :per-page="getPaginationPerPage(filteredRows)"
                      :total-rows="getTotalRowCount(filteredRows)"
                      aria-controls="table-event-logs"
                      :limit="limit"
                    >
                      <template #first-text>
                        <span data-test-id="eventLogs-pagination-firstPage"
                          >&laquo;</span
                        >
                      </template>
                      <template #prev-text>
                        <span data-test-id="eventLogs-pagination-prevPage"
                          >&lsaquo;</span
                        >
                      </template>
                      <template #page="{ page }">
                        <span
                          :data-test-id="`eventLogs-pagination-page-${page}`"
                          >{{ page }}</span
                        >
                      </template>
                      <template #ellipsis-text>
                        <span data-test-id="eventLogs-pagination-ellipsis"
                          >&hellip;</span
                        >
                      </template>
                      <template #next-text>
                        <span data-test-id="eventLogs-pagination-nextPage"
                          >&rsaquo;</span
                        >
                      </template>
                      <template #last-text>
                        <span data-test-id="eventLogs-pagination-lastPage"
                          >&raquo;</span
                        >
                      </template>
                    </b-pagination>
                  </div>
                </div>
              </div>
              <div class="d-flex align-items-center">
                <b-form-group
                  data-test-id="eventLogs-label-itemsPerPage"
                  class="table-pagination-select mb-0"
                  :label="$t('global.table.itemsPerPage')"
                  label-for="pagination-items-per-page"
                >
                  <b-form-select
                    id="pagination-items-per-page"
                    v-model="perPage"
                    data-test-id="eventLogs-select-paginationItemsPerPage"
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
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconExport from '@carbon/icons-vue/es/document--export/20';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconList from '@carbon/icons-vue/es/list/20';
import IconCheckmark from '@carbon/icons-vue/es/checkmark/20';
import IconClose from '@carbon/icons-vue/es/close/20';
// import IconError from '@carbon/icons-vue/es/error/20';
import { omit } from 'lodash';

import StatusIcon from '@/components/Global/StatusIcon';
import Search from '@/components/Global/Search';
import TableDateFilter from '@/components/Global/TableDateFilter';
import TableFilter from '@/components/Global/TableFilter';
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
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import i18n from '@/i18n';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

export default {
  components: {
    IconDelete,
    IconExport,
    IconTrashcan,
    IconChevron,
    IconDownload,
    IconList,
    IconCheckmark,
    IconClose,
    Search,
    StatusIcon,
    TableFilter,
    TableRowAction,
    TableToolbarExport,
    TableDateFilter,
    TableCellCount,
  },
  mixins: [
    BVPaginationMixin,
    BVToastMixin,
    LoadingBarMixin,
    TableFilterMixin,
    DataFormatterMixin,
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
          key: 'expandRow',
          label: '',
          tdClass: 'table-row-expand',
        },
        {
          key: 'checkbox',
          sortable: false,
        },
        {
          key: 'id',
          label: this.$t('pageEventLogs.table.id'),
          sortable: true,
        },
        {
          key: 'severity',
          label: this.$t('pageEventLogs.table.severity'),
          sortable: true,
          tdClass: 'text-nowrap',
        },
        {
          key: 'date',
          label: this.$t('pageEventLogs.table.date'),
          sortable: true,
          tdClass: 'text-nowrap',
        },
        {
          key: 'description',
          label: this.$t('pageEventLogs.table.description'),
          tdClass: 'text-break',
        },
        process.env.VUE_APP_EVENT_LOGS_TOGGLE_BUTTON_DISABLED === 'true'
          ? {}
          : {
              key: 'status',
              label: this.$t('pageEventLogs.table.status'),
            },
        {
          key: 'actions',
          sortable: false,
          label: '',
          tdClass: 'text-right text-nowrap',
        },
      ],
      tableFilters:
        process.env.VUE_APP_EVENT_LOGS_TOGGLE_BUTTON_DISABLED === 'true'
          ? [
              {
                key: 'filterBySeverity',
                label: this.$t('pageEventLogs.table.severity'),
                values: [
                  this.$t('global.action.ok'),
                  this.$t('global.action.warning'),
                  this.$t('global.action.critical'),
                  this.$t('global.action.na'),
                ],
              },
            ]
          : [
              {
                key: 'filterBySeverity',
                label: this.$t('pageEventLogs.table.severity'),
                values: [
                  this.$t('global.action.ok'),
                  this.$t('global.action.warning'),
                  this.$t('global.action.critical'),
                  this.$t('global.action.na'),
                ],
              },
              {
                key: 'filterByStatus',
                label: this.$t('pageEventLogs.table.status'),
                values: [
                  this.$t('pageEventLogs.resolved'),
                  this.$t('pageEventLogs.unresolved'),
                ],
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
      selectedUris: [],
      hideToggle:
        process.env.VUE_APP_EVENT_LOGS_TOGGLE_BUTTON_DISABLED === 'true',
      hideDelete:
        process.env.VUE_APP_EVENT_LOGS_DELETE_BUTTON_DISABLED === 'true',
    };
  },
  computed: {
    isRackLog() {
      return isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED');
    },
    href() {
      const data = this.exportAllLogs();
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
      return this.$store.getters['eventLog/allEvents'].map((event) => {
        return {
          ...event,
          filterBySeverity: this.getFilterBySeverity(event.severity),
          filterByStatus: event.status
            ? this.$t('pageEventLogs.resolved')
            : this.$t('pageEventLogs.unresolved'),
          actions: this.hideDelete
            ? [
                {
                  value: 'export',
                  title: this.$t('global.action.export'),
                  enabled: !this.isButtonDisable,
                },
              ]
            : [
                {
                  value: 'export',
                  title: this.$t('global.action.export'),
                  enabled: !this.isButtonDisable,
                },
                {
                  value: 'delete',
                  title: this.$t('global.action.delete'),
                  enabled: !this.isButtonDisable,
                },
              ],
        };
      });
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
    // Statistics for header cards
    okLogsCount() {
      return this.allLogs.filter((log) => log.severity === 'OK').length;
    },
    warningLogsCount() {
      return this.allLogs.filter((log) => log.severity === 'Warning').length;
    },
    criticalLogsCount() {
      return this.allLogs.filter((log) => log.severity === 'Critical').length;
    },
    resolvedLogsCount() {
      return this.allLogs.filter((log) => log.status === true).length;
    },
    unresolvedLogsCount() {
      return this.allLogs.filter((log) => log.status === false).length;
    },
    selectedUriSet() {
      return new Set(this.selectedUris);
    },
    selectedRows() {
      return this.allLogs.filter((log) => this.selectedUriSet.has(log.uri));
    },
    hasUnresolvedSelection() {
      return this.selectedRows.some((log) => !log.status);
    },
    hasResolvedSelection() {
      return this.selectedRows.some((log) => log.status);
    },
    visibleLogs() {
      return this.searchableDisplayLogs.filter((log) =>
        this.customTableFilter(log, this.searchFilter),
      );
    },
    visibleSelectedCount() {
      return this.visibleLogs.filter((log) => this.selectedUriSet.has(log.uri))
        .length;
    },
    tableHeaderCheckboxModel() {
      return this.visibleSelectedCount > 0;
    },
    tableHeaderCheckboxIndeterminate() {
      return (
        this.visibleSelectedCount > 0 &&
        this.visibleSelectedCount < this.visibleLogs.length
      );
    },
    searchableDisplayLogs() {
      return this.filteredLogs.map((log) => ({
        ...log,
        _searchableText: [
          log.id,
          log.severity,
          this.$options.filters.formatDate(log.date),
          this.$options.filters.formatTime(log.date),
          log.description,
          log.status
            ? this.$t('pageEventLogs.resolved')
            : this.$t('pageEventLogs.unresolved'),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
      }));
    },
  },
  watch: {
    allLogs(logs) {
      if (this.selectedUris.length === 0) return;
      const existingUris = new Set(logs.map((log) => log.uri));
      const stillExisting = this.selectedUris.filter((uri) =>
        existingUris.has(uri),
      );
      if (stillExisting.length !== this.selectedUris.length) {
        this.selectedUris = stillExisting;
      }
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('eventLog/getEventLogData').finally(() => {
      this.endLoader();
      this.isBusy = false;
    });
  },
  methods: {
    getFilterBySeverity(severity) {
      switch (severity) {
        case 'OK':
          return this.$t('global.action.ok');
        case 'Warning':
          return this.$t('global.action.warning');
        case 'Critical':
          return this.$t('global.action.critical');
        default:
          return this.$t('global.action.na');
      }
    },
    downloadEntry(uri) {
      let filename = uri?.split('LogServices/')?.[1].concat('.log');
      filename.replace(RegExp('/', 'g'), '_');
      this.$store
        .dispatch('eventLog/downloadEntry', uri)
        .then((blob) => {
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = filename;
          link.click();
          URL.revokeObjectURL(link.href);
        })
        .then(() => {
          this.successToast(
            i18n.t('pageEventLogs.toast.successDownloadEventEntry'),
          );
        })
        .catch(({ message }) => this.errorToast(message));
    },
    changelogStatus(row) {
      this.$store
        .dispatch('eventLog/updateEventLogStatus', {
          uri: row.uri,
          status: row.status,
        })
        .then((success) => {
          this.successToast(success);
        })
        .catch(({ message }) => this.errorToast(message));
    },
    deleteAllLogs() {
      this.$bvModal
        .msgBoxConfirm(this.$t('pageEventLogs.modal.deleteAllMessage'), {
          title: this.$t('pageEventLogs.modal.deleteAllTitle'),
          okTitle: this.$t('global.action.delete'),
          okVariant: 'danger',
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'cancel',
        })
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.$store
              .dispatch('eventLog/deleteAllEventLogs', this.allLogs)
              .then((message) => this.successToast(message))
              .catch(({ message }) => this.errorToast(message));
          }
        });
    },
    deleteLogs(uris) {
      this.$store
        .dispatch('eventLog/deleteEventLogs', uris)
        .then((messages) => {
          messages.forEach(({ type, message }) => {
            if (type === 'success') {
              this.successToast(message);
            } else if (type === 'error') {
              this.errorToast(message);
            }
          });
        });
    },
    exportAllLogs() {
      const allLogsData = this.$store.getters['eventLog/allEvents'];
      return JSON.stringify(allLogsData, null, 2); // Pretty print with indentation
    },
    onFilterChange({ activeFilters }) {
      this.activeFilters = activeFilters;
    },
    onSortCompare(a, b, key) {
      if (key === 'severity') {
        return this.sortStatus(a, b, key);
      }
    },
    onTableRowAction(action, { uri }) {
      if (action === 'delete') {
        this.$bvModal
          .msgBoxConfirm(
            this.$tc('pageEventLogs.modal.deleteMessage', 1, { count: 1 }),
            {
              title: this.$tc('pageEventLogs.modal.deleteTitle', 1, {
                count: 1,
              }),
              okTitle: this.$t('global.action.delete'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'cancel',
            },
          )
          .then((deleteConfirmed) => {
            if (deleteConfirmed) this.deleteLogs([uri]);
          });
      }
    },
    onBatchAction(action) {
      if (action === 'delete') {
        const uris = this.selectedRows.map((row) => row.uri);
        const count = this.selectedRows.length;
        this.$bvModal
          .msgBoxConfirm(
            this.$tc('pageEventLogs.modal.deleteMessage', count, { count }),
            {
              title: this.$tc('pageEventLogs.modal.deleteTitle', count, {
                count,
              }),
              okTitle: this.$t('global.action.delete'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'cancel',
            },
          )
          .then((deleteConfirmed) => {
            if (deleteConfirmed) {
              if (uris.length === this.allLogs.length) {
                this.$store
                  .dispatch('eventLog/deleteAllEventLogs', this.allLogs)
                  .then(() => {
                    this.successToast(
                      this.$tc(
                        'pageEventLogs.toast.successDelete',
                        uris.length,
                      ),
                    );
                  })
                  .catch(({ message }) => this.errorToast(message));
              } else {
                this.deleteLogs(uris);
              }
            }
          });
      }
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
    // Create export file name based on date
    exportFileNameByDate(value) {
      let date = new Date();
      date =
        date.toISOString().slice(0, 10) +
        '_' +
        date.toString().split(':').join('-').split(' ')[4];
      let fileName;
      if (value === 'export') {
        fileName = 'event_log_';
      } else {
        fileName = 'all_event_logs_';
      }
      return fileName + date;
    },
    resolveLogs() {
      this.$store
        .dispatch('eventLog/resolveEventLogs', this.selectedRows)
        .then((messages) => {
          messages.forEach(({ type, message }) => {
            if (type === 'success') {
              this.successToast(message);
            } else if (type === 'error') {
              this.errorToast(message);
            }
          });
        });
    },
    unresolveLogs() {
      this.$store
        .dispatch('eventLog/unresolveEventLogs', this.selectedRows)
        .then((messages) => {
          messages.forEach(({ type, message }) => {
            if (type === 'success') {
              this.successToast(message);
            } else if (type === 'error') {
              this.errorToast(message);
            }
          });
        });
    },
    clearSelection() {
      this.selectedUris = [];
    },
    getTotalRowCount(filteredRows) {
      return filteredRows;
    },
    onChangeSearchInput(event) {
      if (!event) {
        this.onClearSearchInput();
        return;
      }
      this.searchFilter = event;
    },
    isRowSelected(item) {
      return this.selectedUriSet.has(item.uri);
    },
    rowSelectedClass(item, type) {
      if (type !== 'row' || !item) return null;
      return this.isRowSelected(item)
        ? 'b-table-row-selected table-active'
        : null;
    },
    onChangeHeaderCheckbox(checked) {
      const visibleUris = this.visibleLogs.map((log) => log.uri);
      if (checked) {
        this.selectedUris = [
          ...new Set([...this.selectedUris, ...visibleUris]),
        ];
      } else {
        const visibleUriSet = new Set(visibleUris);
        this.selectedUris = this.selectedUris.filter(
          (uri) => !visibleUriSet.has(uri),
        );
      }
    },
    toggleSelectRow(item) {
      this.selectedUris = this.isRowSelected(item)
        ? this.selectedUris.filter((uri) => uri !== item.uri)
        : [...this.selectedUris, item.uri];
    },
    statusIcon(status) {
      switch (status) {
        case 'OK':
          return 'success';
        case 'Warning':
          return 'warning';
        case 'Critical':
          return 'danger';
        default:
          return '';
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import 'EventLogs-styles.scss';
</style>
