<template>
  <b-container fluid="xl" data-test-id="iPMIEventLogs-container-page">
    <!-- Redesigned Header Card -->
    <div
      class="page-header-card event-logs-header minimal"
      data-test-id="iPMIEventLogs-header-page"
    >
      <div class="header-content">
        <div class="header-left">
          <h1 data-test-id="iPMIEventLogs-title-page">
            {{ $t('appPageTitle.ipmiEventLogs') }}
          </h1>
          <div class="page-subtitle" data-test-id="iPMIEventLogs-text-subtitle">
            {{ $t('pageIpmiEventLogs.pageDescription') }}
          </div>
        </div>
        <div class="header-stats" data-test-id="iPMIEventLogs-container-stats">
          <div
            class="stat-card-mini ok"
            data-test-id="iPMIEventLogs-statCard-ok"
          >
            <!-- <div class="stat-icon">
              <icon-checkmark-filled />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="iPMIEventLogs-value-okCount"
              >
                {{ okLogsCount }}
              </div>
              <div class="stat-label" data-test-id="iPMIEventLogs-label-ok">
                {{ $t('global.action.ok') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini warning"
            data-test-id="iPMIEventLogs-statCard-warning"
          >
            <!-- <div class="stat-icon">
              <icon-warning />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="iPMIEventLogs-value-warningCount"
              >
                {{ warningLogsCount }}
              </div>
              <div
                class="stat-label"
                data-test-id="iPMIEventLogs-label-warning"
              >
                {{ $t('global.action.warning') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini critical"
            data-test-id="iPMIEventLogs-statCard-critical"
          >
            <!-- <div class="stat-icon">
              <icon-error />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="iPMIEventLogs-value-criticalCount"
              >
                {{ criticalLogsCount }}
              </div>
              <div
                class="stat-label"
                data-test-id="iPMIEventLogs-label-critical"
              >
                {{ $t('global.action.critical') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini resolved"
            data-test-id="iPMIEventLogs-statCard-resolved"
          >
            <!-- <div class="stat-icon">
              <icon-checkmark-outline />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="iPMIEventLogs-value-resolvedCount"
              >
                {{ resolvedLogsCount }}
              </div>
              <div
                class="stat-label"
                data-test-id="iPMIEventLogs-label-resolved"
              >
                {{ $t('pageIpmiEventLogs.resolved') }}
              </div>
            </div>
          </div>
          <div
            class="stat-card-mini unresolved"
            data-test-id="iPMIEventLogs-statCard-unresolved"
          >
            <!-- <div class="stat-icon">
              <icon-close />
            </div> -->
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="iPMIEventLogs-value-unresolvedCount"
              >
                {{ unresolvedLogsCount }}
              </div>
              <div
                class="stat-label"
                data-test-id="iPMIEventLogs-label-unresolved"
              >
                {{ $t('pageIpmiEventLogs.unresolved') }}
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
          data-test-id="iPMIEventLogs-card-eventLogsAvailableOnBmc"
        >
          <div
            class="dumps-card-header"
            data-test-id="iPMIEventLogs-header-eventLogsAvailableOnBmc"
          >
            <div
              class="dumps-card-header-title d-flex align-items-center"
              data-test-id="iPMIEventLogs-title-eventLogsAvailableOnBmc"
            >
              <icon-list data-test-id="iPMIEventLogs-icon-list" />
              <span data-test-id="iPMIEventLogs-text-eventLogsAvailableOnBmc">{{
                $t('pageIpmiEventLogs.eventLogsAvailableOnBmc')
              }}</span>
            </div>
            <div class="header-actions">
              <b-button
                data-test-id="iPMIEventLogs-button-deleteAllLogs"
                variant="primary"
                size="sm"
                :disabled="allLogs.length === 0 || isButtonDisable"
                @click="deleteAllLogs"
              >
                <icon-trashcan />
                {{ $t('global.action.deleteAll') }}
              </b-button>
              <b-button
                data-test-id="iPMIEventLogs-button-export"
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
                      :placeholder="$t('pageIpmiEventLogs.table.searchLogs')"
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
                      data-test-id="iPMIEventLogs-datepicker-tableDateFilter"
                      @change="onChangeDateTimeFilter"
                    />
                  </b-col>
                </b-row>
              </div>
            </div>
            <b-row>
              <b-col class="text-right pr-3">
                <table-filter
                  data-test-id="iPMIEventLogs-dropdown-tableFilter"
                  :filters="tableFilters"
                  @filter-change="onFilterChange"
                />
              </b-col>
            </b-row>
            <div
              v-if="selectedRows.length > 0"
              class="selected-actions-bar mb-2"
              data-test-id="iPMIEventLogs-container-selectedActions"
            >
              <span
                class="selected-count"
                data-test-id="iPMIEventLogs-text-selectedCount"
                >{{
                  $t('global.table.selectedCount', {
                    count: selectedRows.length,
                  })
                }}</span
              >
              <div class="selected-actions">
                <!-- Resolve Button -->
                <b-button
                  v-if="!hideToggle"
                  data-test-id="iPMIEventLogs-button-resolveLogs"
                  variant="success"
                  size="sm"
                  class="action-btn success-btn"
                  :disabled="isButtonDisable"
                  @click="resolveLogs"
                >
                  <icon-checkmark />
                  {{ $t('pageIpmiEventLogs.resolve') }}
                </b-button>

                <!-- Unresolve Button -->
                <b-button
                  v-if="!hideToggle"
                  data-test-id="iPMIEventLogs-button-unresolveLogs"
                  variant="warning"
                  size="sm"
                  class="action-btn warning-btn"
                  :disabled="isButtonDisable"
                  @click="unresolveLogs"
                >
                  <icon-close />
                  {{ $t('pageIpmiEventLogs.unresolve') }}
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
                  data-test-id="iPMIEventLogs-button-onTableBatchAction"
                  variant="outline-danger"
                  class="icon-action-btn"
                  :title="$t('global.action.delete')"
                  :disabled="isButtonDisable"
                  @click="onTableBatchAction('delete')"
                >
                  <icon-trashcan />
                </b-button>
                <b-button
                  data-test-id="iPMIEventLogs-button-clearSelectedRows"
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
                id="table-event-logs"
                ref="table"
                data-test-id="iPMIEventLogs-table-eventLogs"
                show-empty
                hover
                sort-icon-left
                no-sort-reset
                sort-desc
                selectable
                no-select-on-click
                responsive="md"
                sort-by="id"
                :busy="isBusy"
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
                @row-selected="
                  onRowSelected($event, searchableDisplayLogs.length)
                "
              >
                <!-- Checkbox column -->
                <template #head(checkbox)>
                  <b-form-checkbox
                    v-model="tableHeaderCheckboxModel"
                    data-test-id="iPMIEventLogs-checkbox-tableHeaderCheckboxModel"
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
                    :data-test-id="`iPMIEventLogs-checkbox-rowSelected-${row.index}`"
                    :disabled="isButtonDisable"
                    @change="toggleSelectRow($refs.table, row.index)"
                  >
                    <span class="sr-only">{{
                      $t('global.table.selectItem')
                    }}</span>
                  </b-form-checkbox>
                </template>

                <!-- Expand chevron icon -->
                <template #cell(expandRow)="row">
                  <b-button
                    :data-test-id="`iPMIEventLogs-button-expandRowLabel-${row.index}`"
                    variant="link"
                    :aria-label="expandRowLabel"
                    :title="expandRowLabel"
                    class="btn-icon-only expand-btn"
                    @click="toggleRowDetails(row)"
                  >
                    <icon-chevron :class="{ rotated: row.detailsShowing }" />
                  </b-button>
                </template>

                <!-- Log ID with modern styling -->
                <template #cell(id)="data">
                  <div class="log-id-cell">
                    <div
                      class="log-avatar"
                      :data-test-id="`iPMIEventLogs-text-id-${data.index}`"
                    >
                      {{ data.value.toString().slice(-2) }}
                    </div>
                  </div>
                </template>

                <template #row-details="{ item, index }">
                  <div
                    class="log-details-container"
                    :data-test-id="`iPMIEventLogs-container-rowDetails-${index}`"
                  >
                    <b-container fluid>
                      <b-row>
                        <b-col>
                          <dl class="detail-item">
                            <!-- Name -->
                            <dt
                              :data-test-id="`iPMIEventLogs-label-name-${index}`"
                            >
                              {{ $t('pageIpmiEventLogs.table.name') }}:
                            </dt>
                            <dd
                              :data-test-id="`iPMIEventLogs-value-name-${index}`"
                            >
                              {{ dataFormatter(item.name) }}
                            </dd>
                          </dl>
                          <dl class="detail-item">
                            <!-- Type -->
                            <dt
                              :data-test-id="`iPMIEventLogs-label-type-${index}`"
                            >
                              {{ $t('pageIpmiEventLogs.table.type') }}:
                            </dt>
                            <dd
                              :data-test-id="`iPMIEventLogs-value-type-${index}`"
                            >
                              {{ dataFormatter(item.type) }}
                            </dd>
                          </dl>
                        </b-col>
                        <b-col>
                          <dl class="detail-item">
                            <!-- Modified date -->
                            <dt
                              :data-test-id="`iPMIEventLogs-label-modifiedDate-${index}`"
                            >
                              {{ $t('pageIpmiEventLogs.table.modifiedDate') }}:
                            </dt>
                            <dd
                              v-if="item.modifiedDate"
                              :data-test-id="`iPMIEventLogs-value-modifiedDate-${index}`"
                            >
                              {{ item.modifiedDate | formatDate }}
                              {{ item.modifiedDate | formatTime }}
                            </dd>
                            <dd
                              v-else
                              :data-test-id="`iPMIEventLogs-value-modifiedDate-${index}`"
                            >
                              --
                            </dd>
                          </dl>
                        </b-col>
                        <div class="d-flex align-items-end">
                          <b-button
                            v-if="item.additionalDataUri"
                            :data-test-id="`iPMIEventLogs-button-downloadEntry-${index}`"
                            variant="primary"
                            size="sm"
                            style="margin-left: 2rem"
                            @click="downloadEntry(item.additionalDataUri)"
                          >
                            <icon-download />
                            {{ $t('pageIpmiEventLogs.additionalDataUri') }}
                          </b-button>
                        </div>
                      </b-row>
                    </b-container>
                  </div>
                </template>

                <!-- Severity column with enhanced styling -->
                <template #cell(severity)="{ value, index }">
                  <div
                    class="severity-cell"
                    :data-test-id="`iPMIEventLogs-cell-severity-${index}`"
                  >
                    <status-icon
                      v-if="value"
                      :status="statusIcon(value)"
                      class="severity-icon"
                      :data-test-id="`iPMIEventLogs-status-severity-${index}`"
                    />
                    <span
                      :class="['severity-text', getSeverityClass(value)]"
                      :data-test-id="`iPMIEventLogs-text-severity-${index}`"
                    >
                      <span v-if="value === 'OK'">
                        {{ $t('global.action.ok') }}
                      </span>
                      <span v-else-if="value === 'Warning'">
                        {{ $t('global.action.warning') }}
                      </span>
                      <span v-else-if="value === 'Critical'">
                        {{ $t('global.action.critical') }}
                      </span>
                      <span v-else>
                        {{ value }}
                      </span>
                    </span>
                  </div>
                </template>

                <!-- Date column with enhanced formatting -->
                <template #cell(date)="{ value, index }">
                  <div class="date-cell">
                    <p
                      class="mb-0"
                      :data-test-id="`iPMIEventLogs-text-date-${index}`"
                    >
                      {{ value | formatDate }}
                    </p>
                    <p
                      class="mb-0"
                      :data-test-id="`iPMIEventLogs-text-time-${index}`"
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
                      :data-test-id="`iPMIEventLogs-checkbox-status-${row.index}`"
                      name="switch"
                      switch
                      :disabled="isButtonDisable"
                      class="status-switch"
                      @change="changelogStatus(row.item)"
                    >
                      <span
                        :class="[
                          'status-label',
                          row.item.status ? 'resolved' : 'unresolved',
                        ]"
                        :data-test-id="`iPMIEventLogs-status-label-${row.index}`"
                      >
                        <span
                          v-if="row.item.status"
                          :data-test-id="`iPMIEventLogs-status-resolved-${row.index}`"
                        >
                          {{ $t('pageIpmiEventLogs.resolved') }}
                        </span>
                        <span
                          v-else
                          :data-test-id="`iPMIEventLogs-status-unresolved-${row.index}`"
                        >
                          {{ $t('pageIpmiEventLogs.unresolved') }}
                        </span>
                      </span>
                    </b-form-checkbox>
                  </div>
                </template>

                <template #cell(filterByStatus)="{ value, index }">
                  <span
                    class="filter-status"
                    :data-test-id="`iPMIEventLogs-text-filterByStatus-${index}`"
                    >{{ value }}</span
                  >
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
                          :data-test-id="`iPMIEventLogs-icon-export-${row.index}`"
                        />
                        <icon-trashcan
                          v-if="action.value === 'delete'"
                          :data-test-id="`iPMIEventLogs-icon-delete-${row.index}`"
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
                <!-- <div class="table-pagination-container"> -->
                <div class="pagination-controls">
                  <b-pagination
                    v-model="currentPage"
                    data-test-id="iPMIEventLogs-pagination"
                    first-number
                    last-number
                    :per-page="getPaginationPerPage(filteredRows)"
                    :limit="limit"
                    :total-rows="getTotalRowCount(filteredRows)"
                    aria-controls="table-event-logs"
                  >
                    <template #first-text>
                      <span data-test-id="iPMIEventLogs-pagination-firstPage"
                        >&laquo;</span
                      >
                    </template>
                    <template #prev-text>
                      <span data-test-id="iPMIEventLogs-pagination-prevPage"
                        >&lsaquo;</span
                      >
                    </template>
                    <template #page="{ page }">
                      <span
                        :data-test-id="`iPMIEventLogs-pagination-page-${page}`"
                        >{{ page }}</span
                      >
                    </template>
                    <template #ellipsis-text>
                      <span data-test-id="iPMIEventLogs-pagination-ellipsis"
                        >&hellip;</span
                      >
                    </template>
                    <template #next-text>
                      <span data-test-id="iPMIEventLogs-pagination-nextPage"
                        >&rsaquo;</span
                      >
                    </template>
                    <template #last-text>
                      <span data-test-id="iPMIEventLogs-pagination-lastPage"
                        >&raquo;</span
                      >
                    </template>
                  </b-pagination>
                </div>
                <!-- </div> -->
              </div>
              <div class="d-flex align-items-center">
                <b-form-group
                  data-test-id="iPMIEventLogs-label-itemsPerPage"
                  class="table-pagination-select mb-0"
                  :label="$t('global.table.itemsPerPage')"
                  label-for="pagination-items-per-page"
                >
                  <b-form-select
                    id="pagination-items-per-page"
                    v-model="perPage"
                    data-test-id="iPMIEventLogs-select-paginationItemsPerPage"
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
import IconExport from '@carbon/icons-vue/es/document--export/20';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconList from '@carbon/icons-vue/es/list/20';
// import IconWarning from '@carbon/icons-vue/es/warning/20';
// import IconCheckmarkFilled from '@carbon/icons-vue/es/checkmark--filled/20';
// import IconCheckmarkOutline from '@carbon/icons-vue/es/checkmark--outline/20';
import IconCheckmark from '@carbon/icons-vue/es/checkmark/20';
import IconClose from '@carbon/icons-vue/es/close/20';
// import IconError from '@carbon/icons-vue/es/error/20';
import { omit } from 'lodash';

import StatusIcon from '@/components/Global/StatusIcon';
import Search from '@/components/Global/Search';
import TableFilter from '@/components/Global/TableFilter';
import TableRowAction from '@/components/Global/TableRowAction';
import TableToolbarExport from '@/components/Global/TableToolbarExport';
import TableDateFilter from '@/components/Global/TableDateFilter';
import TableCellCount from '@/components/Global/TableCellCount';
// import PageTitle from '@/components/Global/PageTitle';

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
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import i18n from '@/i18n';
import { privilegesId } from '@/store/modules/GlobalStore';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
import { mapGetters } from 'vuex';

export default {
  components: {
    IconExport,
    IconTrashcan,
    IconChevron,
    IconDownload,
    IconList,
    // IconWarning,
    // IconCheckmarkFilled,
    // IconCheckmarkOutline,
    IconCheckmark,
    IconClose,
    // IconError,
    StatusIcon,
    Search,
    TableFilter,
    TableRowAction,
    TableToolbarExport,
    TableDateFilter,
    TableCellCount,
    // PageTitle,
  },
  mixins: [
    BVPaginationMixin,
    BVTableSelectableMixin,
    BVToastMixin,
    LoadingBarMixin,
    TableFilterMixin,
    DataFormatterMixin,
    TableSortMixin,
    TableRowExpandMixin,
    SearchFilterMixin,
    FeatureMixin,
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
          label: this.$t('pageIpmiEventLogs.table.id'),
          sortable: true,
        },
        {
          key: 'severity',
          label: this.$t('pageIpmiEventLogs.table.severity'),
          sortable: true,
          tdClass: 'text-nowrap',
        },
        {
          key: 'date',
          label: this.$t('pageIpmiEventLogs.table.date'),
          sortable: true,
          tdClass: 'text-nowrap',
        },
        {
          key: 'description',
          label: this.$t('pageIpmiEventLogs.table.description'),
          tdClass: 'text-break',
        },
        process.env.VUE_APP_EVENT_LOGS_TOGGLE_BUTTON_DISABLED === 'true'
          ? {}
          : {
              key: 'status',
              label: this.$t('pageIpmiEventLogs.table.status'),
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
                label: this.$t('pageIpmiEventLogs.table.severity'),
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
                label: this.$t('pageIpmiEventLogs.table.severity'),
                values: [
                  this.$t('global.action.ok'),
                  this.$t('global.action.warning'),
                  this.$t('global.action.critical'),
                  this.$t('global.action.na'),
                ],
              },
              {
                key: 'filterByStatus',
                label: this.$t('pageIpmiEventLogs.table.status'),
                values: [
                  this.$t('pageIpmiEventLogs.resolved'),
                  this.$t('pageIpmiEventLogs.unresolved'),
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
      selectedRows: selectedRows,
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
      allSelectedRows: [],
      hideToggle:
        process.env.VUE_APP_EVENT_LOGS_TOGGLE_BUTTON_DISABLED === 'true',
      hideDelete:
        process.env.VUE_APP_EVENT_LOGS_DELETE_BUTTON_DISABLED === 'true',
    };
  },
  computed: {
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
      return this.$store.getters['ipmiEventLog/allEvents'].map((event) => {
        return {
          ...event,
          filterBySeverity: this.getFilterBySeverity(event.severity),
          filterByStatus: event.status
            ? this.$t('pageIpmiEventLogs.resolved')
            : this.$t('pageIpmiEventLogs.unresolved'),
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
            ? this.$t('pageIpmiEventLogs.resolved')
            : this.$t('pageIpmiEventLogs.unresolved'),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
      }));
    },
    criticalLogsCount() {
      return this.allLogs.filter((log) => log.severity === 'Critical').length;
    },
    okLogsCount() {
      return this.allLogs.filter((log) => log.severity === 'OK').length;
    },
    warningLogsCount() {
      return this.allLogs.filter((log) => log.severity === 'Warning').length;
    },
    resolvedLogsCount() {
      return this.allLogs.filter((log) => log.status === true).length;
    },
    unresolvedLogsCount() {
      return this.allLogs.filter((log) => log.status !== true).length;
    },
    resolvedPercentage() {
      if (this.allLogs.length === 0) return 100;
      const resolvedCount = this.allLogs.filter(
        (log) => log.status === true,
      ).length;
      return Math.round((resolvedCount / this.allLogs.length) * 100);
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('ipmiEventLog/getEventLogData').finally(() => {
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
        .dispatch('ipmiEventLog/downloadEntry', uri)
        .then((blob) => {
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = filename;
          link.click();
          URL.revokeObjectURL(link.href);
        })
        .then(() => {
          this.successToast(
            i18n.t('pageIpmiEventLogs.toast.successDownloadEventEntry'),
          );
        })
        .catch(({ message }) => this.errorToast(message));
    },
    changelogStatus(row) {
      this.$store
        .dispatch('ipmiEventLog/updateEventLogStatus', {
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
        .msgBoxConfirm(this.$t('pageIpmiEventLogs.modal.deleteAllMessage'), {
          title: this.$t('pageIpmiEventLogs.modal.deleteAllTitle'),
          okTitle: this.$t('global.action.delete'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
          modalClass: 'delete-confirmation-modal',
          okClass: 'btn-delete-rectangular',
          cancelClass: 'btn-cancel-rectangular',
        })
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.$store
              .dispatch('ipmiEventLog/deleteAllEventLogs', this.allLogs)
              .then((message) => this.successToast(message))
              .catch(({ message }) => this.errorToast(message));
          }
        });
    },
    deleteLogs(uris) {
      this.$store
        .dispatch('ipmiEventLog/deleteEventLogs', uris)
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
      const allLogsData = this.$store.getters['ipmiEventLog/allEvents'];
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
            this.$tc('pageIpmiEventLogs.modal.deleteMessage', 1, { count: 1 }),
            {
              title: this.$tc('pageIpmiEventLogs.modal.deleteTitle', 1, {
                count: 1,
              }),
              okTitle: this.$t('global.action.delete'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'ok',
              modalClass: 'delete-confirmation-modal',
              okClass: 'btn-delete-rectangular',
              cancelClass: 'btn-cancel-rectangular',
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
            this.$tc('pageIpmiEventLogs.modal.deleteMessage', count, { count }),
            {
              title: this.$tc('pageIpmiEventLogs.modal.deleteTitle', count, {
                count,
              }),
              okTitle: this.$t('global.action.delete'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'ok',
              modalClass: 'delete-confirmation-modal',
              okClass: 'btn-delete-rectangular',
              cancelClass: 'btn-cancel-rectangular',
            },
          )
          .then((deleteConfirmed) => {
            if (deleteConfirmed) {
              if (this.selectedRows.length === this.allLogs.length) {
                this.$store
                  .dispatch(
                    'ipmiEventLog/deleteAllEventLogs',
                    this.selectedRows.length,
                  )
                  .then(() => {
                    this.successToast(
                      this.$tc(
                        'pageIpmiEventLogs.toast.successDelete',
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
        .dispatch('ipmiEventLog/resolveEventLogs', this.selectedRows)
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
        .dispatch('ipmiEventLog/unresolveEventLogs', this.selectedRows)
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
    getSeverityClass(severity) {
      switch (severity) {
        case 'Critical':
          return 'severity-critical';
        case 'Warning':
          return 'severity-warning';
        case 'OK':
          return 'severity-ok';
        default:
          return 'severity-default';
      }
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
    clearAllFilters() {
      // Clear active filters
      this.activeFilters = [];
      // Clear search filter
      this.searchFilter = '';
      // Clear date filters
      this.filterStartDate = null;
      this.filterEndDate = null;
      // Reset pagination to first page
      this.currentPage = 1;

      // Show success message
      this.successToast('All filters have been cleared');
    },
    clearSelection() {
      // Clear all selected rows
      this.clearSelectedRows(this.$refs.table);
      // Reset table header checkbox state
      this.tableHeaderCheckboxModel = false;
      this.tableHeaderCheckboxIndeterminate = false;
    },
    onTableBatchAction(action) {
      this.onBatchAction(action);
    },
    // Override mixin: select all items across all pages, not just current page
    onChangeHeaderCheckbox(tableRef) {
      if (tableRef) {
        if (this.tableHeaderCheckboxModel) {
          this.allSelectedRows = [...this.searchableDisplayLogs];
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
    // Override mixin: if all-select is active, keep full set regardless of b-table's pagination event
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
    toggleSelectRow(tableRef, rowIndex) {
      this.allSelectedRows = [];
      if (tableRef && rowIndex !== undefined) {
        tableRef.isRowSelected(rowIndex)
          ? tableRef.unselectRow(rowIndex)
          : tableRef.selectRow(rowIndex);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import './IPMIEventLogs-styles';
</style>
