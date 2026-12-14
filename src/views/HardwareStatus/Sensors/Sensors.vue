<template>
  <b-container fluid="xl" data-test-id="sensors-container-page">
    <div class="sensors-page-header" data-test-id="sensors-header-page">
      <div class="sensors-page-header-content">
        <h1 data-test-id="sensors-title-page">
          {{ $t('appPageTitle.sensors') }}
        </h1>
        <div class="sensors-page-desc" data-test-id="sensors-text-description">
          {{ $t('pageSensors.description') }}
        </div>
      </div>
      <div class="sensors-status-cards">
        <div
          v-for="card in sensorStatusCards"
          :key="card.key"
          class="sensors-status-card"
          :class="card.key"
          :data-test-id="`sensors-statCard-${card.key}`"
        >
          <div class="sensors-status-content">
            <div
              class="sensors-status-desc"
              :data-test-id="`sensors-value-${card.key}`"
            >
              {{ card.value }}
            </div>
            <div
              class="sensors-status-title"
              :data-test-id="`sensors-label-${card.key}`"
            >
              {{ card.label }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="showSensor">
      <div class="sensors-card" data-test-id="sensors-card-sensorList">
        <div class="sensors-controls sensors-controls-row">
          <div class="sensors-list-title">
            <h2
              class="sensor-graph-title"
              data-test-id="sensors-header-sensorList"
            >
              <icon-list class="mr-2" />
              {{ $t('pageSensors.sensorList') }}
            </h2>
          </div>
          <div class="sensors-list-search">
            <search
              :placeholder="$t('pageSensors.searchForSensors')"
              :disabled="!isSearchFilterReady"
              data-test-id="sensors-input-searchForSensors"
              @change-search="onChangeSearchInput"
              @clear-search="onClearSearchInput"
            />
          </div>
          <div class="sensors-list-count">
            <table-cell-count
              variant="primary"
              :filtered-items-count="filteredRows"
              :total-number-of-cells="allSensors.length"
              data-test-id="sensors-text-cellCount"
            ></table-cell-count>
          </div>
        </div>
        <div class="sensors-table-wrapper">
          <b-col cols="12" md="12" class="sensors-filter text-md-right">
            <table-filter
              class="sensors-filter"
              :filters="tableFilters"
              :disabled="!isSearchFilterReady"
              data-test-id="sensors-filter-tableFilter"
              @filter-change="onFilterChange"
            />
          </b-col>
          <table-toolbar
            ref="toolbar"
            :selected-items-count="selectedRows.length"
            data-test-id="sensors-container-tableToolbar"
            @clear-selected="clearSelectedRows($refs.table)"
          >
            <template #toolbar-buttons>
              <table-toolbar-export
                :data="selectedRows"
                :file-name="exportFileNameByDate()"
                data-test-id="sensors-button-export"
              />
            </template>
          </table-toolbar>
          <div class="sensors-table-scroll">
            <b-table
              ref="table"
              class="sensors-table"
              selectable
              no-select-on-click
              sort-icon-left
              hover
              no-sort-reset
              sort-by="status"
              show-empty
              :no-border-collapse="true"
              :items="filteredSensors"
              :fields="fields"
              :sort-desc="true"
              :sort-compare="sortCompare"
              :filter="searchFilter"
              :filter-function="customTableFilter"
              :empty-text="$t('global.table.emptyMessage')"
              :empty-filtered-text="$t('global.table.emptySearchMessage')"
              :busy="isBusy"
              :tbody-tr-class="rowClass"
              :per-page="perPage"
              :current-page="currentPage"
              data-test-id="sensors-table-sensors"
              @filtered="onFiltered"
              @row-selected="onRowSelected($event, filteredSensors.length)"
              @page-change="onPageChange"
            >
              <!-- Checkbox column -->
              <template #head(checkbox)>
                <b-form-checkbox
                  v-model="tableHeaderCheckboxModel"
                  data-test-id="sensors-checkbox-tableHeaderCheckboxModel"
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
                  :data-test-id="`sensors-checkbox-rowSelected-${row.index}`"
                  :disabled="isButtonDisable"
                  @change="toggleSelectRow($refs.table, row.index)"
                >
                  <span class="sr-only">{{
                    $t('global.table.selectItem')
                  }}</span>
                </b-form-checkbox>
              </template>
              <template #cell(status)="{ value, index }">
                <status-icon
                  v-if="value"
                  :status="statusIcon(value)"
                  :data-test-id="`sensors-status-${index}`"
                />
                <span
                  v-if="value === 'OK'"
                  :data-test-id="`sensors-value-status-${index}`"
                >
                  {{ $t('global.action.ok') }}
                </span>
                <span
                  v-else-if="value === 'Warning'"
                  :data-test-id="`sensors-value-status-${index}`"
                >
                  {{ $t('global.action.warning') }}
                </span>
                <span
                  v-else-if="value === 'Critical'"
                  :data-test-id="`sensors-value-status-${index}`"
                >
                  {{ $t('global.action.critical') }}
                </span>
                <span v-else :data-test-id="`sensors-value-status-${index}`">
                  {{ value }}
                </span>
              </template>
              <!-- Sensor State column -->
              <template #cell(state)="{ value, index }">
                <span
                  v-if="value === 'Enabled'"
                  :data-test-id="`sensors-status-state-${index}`"
                >
                  {{ $t('global.status.enabled') }}
                </span>
                <span
                  v-else-if="value === 'Disabled'"
                  :data-test-id="`sensors-status-state-${index}`"
                >
                  {{ $t('global.status.disabled') }}
                </span>
              </template>
              <template #cell(currentValue)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-currentValueUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(lowerCaution)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-lowerCautionUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(upperCaution)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-upperCautionUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(lowerCritical)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-lowerCriticalUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(upperCritical)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-upperCriticalUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(upperFatal)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-upperFatalUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(lowerFatal)="data">
                {{ data.value }}
                <span
                  v-if="data.value !== '--'"
                  :data-test-id="`sensors-value-lowerFatalUnits-${data.index}`"
                  >{{ data.item.units }}</span
                >
              </template>
              <template #cell(actions)="{ item, index }">
                <div class="allign-icons">
                  <svg
                    v-if="historyViewSensors.includes(item.name) && item.id"
                    data-v-99969f6c=""
                    focusable="false"
                    preserveAspectRatio="xMidYMid meet"
                    xmlns="http://www.w3.org/2000/svg"
                    class="svg_graph m10"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    :data-test-id="`sensors-icon-sensorHistory-${index}`"
                    @click="onRowclick(item)"
                  >
                    <title>
                      {{
                        $t('pageSensors.sensorThreshold.modal.sesnorHistory')
                      }}
                    </title>
                    <path
                      data-v-99969f6c=""
                      d="M8 10H16V12H8zM8 6H20V8H8zM8 2H20V4H8z"
                    ></path>
                    <path
                      data-v-99969f6c=""
                      d="M4.7111,28l5.6312-9.9961,7.4341,6.49A2,2,0,0,0,20.86,23.96l6.9707-10.4034-1.6622-1.1132-7,10.4472-.07.1035-7.4345-6.4907a2.0032,2.0032,0,0,0-3.0806.5308L4,25.1826V2H2V28a2.0023,2.0023,0,0,0,2,2H30V28Z"
                    ></path>
                  </svg>
                  <icon-edit
                    v-if="item.thresholdsId != null"
                    class="svg_graph"
                    :title="
                      $t('pageSensors.sensorThreshold.modal.sensorThresholds')
                    "
                    :enabled="!isButtonDisable"
                    :data-test-id="`sensors-icon-editThresholds-${index}`"
                    @click="initModalSensorThresholdModal(item)"
                  />
                  <span
                    v-if="!item.id && item.thresholdsId == null"
                    style="margin-left: 8px"
                    :data-test-id="`sensors-text-noActions-${index}`"
                    >-</span
                  >
                </div>
              </template>
            </b-table>
          </div>
          <div class="sensors-pagination">
            <div>
              <b-pagination
                v-model="currentPage"
                :total-rows="getTotalRowCount(filteredRows)"
                :per-page="getPaginationPerPage(filteredRows)"
                align="center"
                class="mb-0"
                data-test-id="sensors-pagination"
              >
                <template #first-text>
                  <span data-test-id="sensors-pagination-firstPage"
                    >&laquo;</span
                  >
                </template>
                <template #prev-text>
                  <span data-test-id="sensors-pagination-prevPage"
                    >&lsaquo;</span
                  >
                </template>
                <template #page="{ page }">
                  <span :data-test-id="`sensors-pagination-page-${page}`">{{
                    page
                  }}</span>
                </template>
                <template #ellipsis-text>
                  <span data-test-id="sensors-pagination-ellipsis"
                    >&hellip;</span
                  >
                </template>
                <template #next-text>
                  <span data-test-id="sensors-pagination-nextPage"
                    >&rsaquo;</span
                  >
                </template>
                <template #last-text>
                  <span data-test-id="sensors-pagination-lastPage"
                    >&raquo;</span
                  >
                </template>
              </b-pagination>
            </div>
            <div class="d-flex align-items-center">
              <label
                for="perPageSelect"
                class="mr-2 mb-0"
                data-test-id="sensors-label-perPageSelect"
                >Rows per page:</label
              >
              <b-form-select
                id="perPageSelect"
                v-model="perPage"
                data-test-id="sensors-select-perPageSelect"
                :options="itemsPerPageOptionsByLoad"
                class="w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <sensor-graph
        :sensor-graph-data="itemData"
        :options="options"
        :type="type"
        @backSensorPage="isBackSensorPage"
      />
    </div>
    <modal-sensor-threshold
      :modal-sensor-threshold="modalSensorThresholdValue"
      :modal-success="isModalSuccess"
      @setSensorThresholdOk="isSetSensorThresholdUpdateValue"
      @closeAddModal="iscloseAddModal"
    ></modal-sensor-threshold>
  </b-container>
</template>

<script>
import Search from '@/components/Global/Search';
import StatusIcon from '@/components/Global/StatusIcon';
import TableFilter from '@/components/Global/TableFilter';
import TableToolbar from '@/components/Global/TableToolbar';
import TableToolbarExport from '@/components/Global/TableToolbarExport';
import TableCellCount from '@/components/Global/TableCellCount';
import SensorGraph from './SensorGraph.vue';
import BVTableSelectableMixin, {
  selectedRows,
  tableHeaderCheckboxModel,
  tableHeaderCheckboxIndeterminate,
} from '@/components/Mixins/BVTableSelectableMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import TableFilterMixin from '@/components/Mixins/TableFilterMixin';
import BVPaginationMixin, {
  currentPage,
  perPage,
  limit,
} from '@/components/Mixins/BVPaginationMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import IconList from '@carbon/icons-vue/es/list/20';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import ModalSensorThreshold from './ModalSensorThreshold.vue';
import IconEdit from '@carbon/icons-vue/es/edit/20';

import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'Sensors',
  components: {
    Search,
    StatusIcon,
    TableCellCount,
    TableFilter,
    TableToolbar,
    TableToolbarExport,
    SensorGraph,
    ModalSensorThreshold,
    IconEdit,
    IconList,
  },
  mixins: [
    BVPaginationMixin,
    TableFilterMixin,
    BVTableSelectableMixin,
    LoadingBarMixin,
    DataFormatterMixin,
    TableSortMixin,
    SearchFilterMixin,
    BVToastMixin,
  ],
  beforeRouteLeave(to, from, next) {
    this.stopBackgroundPreloading();
    this.$store.dispatch('sensors/setSensorGraphRefresh', true);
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
          label: '',
          thStyle: { width: '3%' },
        },
        {
          key: 'name',
          sortable: true,
          label: this.$t('pageSensors.table.name'),
          thStyle: { width: '19%' },
          tdClass: 'sensor-name-cell',
        },
        {
          key: 'state',
          sortable: true,
          label: this.$t('pageSensors.table.state'),
          thStyle: { width: '8%' },
          tdClass: 'text-nowrap sensor-state-cell',
        },
        {
          key: 'status',
          sortable: true,
          label: this.$t('pageSensors.table.status'),
          thStyle: { width: '8%' },
          tdClass: 'text-nowrap',
        },
        {
          key: 'lowerCritical',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.lowerCritical'),
          thStyle: { width: '8%' },
          tdClass: 'sensor-value-cell',
        },
        {
          key: 'lowerCaution',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.lowerWarning'),
          thStyle: { width: '8%' },
          tdClass: 'sensor-value-cell',
        },

        {
          key: 'currentValue',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.currentValue'),
          thStyle: { width: '9%' },
          tdClass: 'sensor-value-cell',
        },
        {
          key: 'upperCaution',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.upperWarning'),
          thStyle: { width: '8%' },
          tdClass: 'sensor-value-cell',
        },
        {
          key: 'upperCritical',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.upperCritical'),
          thStyle: { width: '8%' },
          tdClass: 'sensor-value-cell',
        },
        {
          key: 'upperFatal',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.upperFatal'),
          thStyle: { width: '8%' },
          tdClass: 'sensor-value-cell',
        },
        {
          key: 'lowerFatal',
          sortable: true,
          formatter: this.dataFormatter,
          label: this.$t('pageSensors.table.lowerFatal'),
          thStyle: { width: '8%' },
          tdClass: 'sensor-value-cell',
        },
        {
          key: 'actions',
          label: '',
          class: 'text-center sensor-actions-cell',
          tdClass: 'text-nowrap sensor-actions-cell',
          thStyle: { width: '76px' },
        },
      ],
      tableFilters: [
        {
          key: 'filterByStatus',
          label: this.$t('pageSensors.table.status'),
          values: [
            this.$t('global.action.ok'),
            this.$t('global.action.warning'),
            this.$t('global.action.critical'),
          ],
        },
        {
          key: 'filterByState',
          label: this.$t('pageSensors.table.state'),
          values: [
            this.$t('global.status.enabled'),
            this.$t('global.status.disabled'),
          ],
        },
      ],
      activeFilters: [],
      searchFilter: searchFilter,
      searchTotalFilteredRows: 0,
      currentPage: currentPage,
      perPage: perPage,
      limit: limit,
      selectedRows: selectedRows,
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
      options: {
        defaults: {
          borderColor: '#ce3a2f',
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            boxWidth: 25,
            displayColors: false,
            callbacks: {
              title: function (TooltipItem) {
                return TooltipItem[0].label;
              },
              label: function (TooltipItem) {
                return TooltipItem.parsed.y;
              },
            },
            intersect: false,
          },
        },
        responsive: true,
        interaction: {
          intersect: false,
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: 'Timestamp',
            },
            defaults: {
              borderColor: 'red',
            },
          },
          y: {
            display: true,
            title: {
              display: true,
              text: 'Values',
            },
          },
        },
        elements: {
          line: {
            borderColor: '#cf4132',
            borderWidth: 2,
          },
          point: {
            radius: 0,
          },
        },
      },
      type: 'line',
      itemData: {},
      historyViewSensors: [
        'AverageCupsIndex',
        'System Airflow',
        'AverageHostCpuUtilization',
        'AverageHostMemoryBandwidthUtilization',
        'AverageHostPciBandwidthUtilization',
        'CupsIndex',
        'HostCpuUtilization',
        'HostMemoryBandwidthUtilization',
        'HostPciBandwidthUtilization',
        'PSU2 Input Power',
        'PSU2 Output Power',
        'Cpu Power Average CPU2',
        'PSU1 Input Power',
        'PSU1 Output Power',
        'Platform Power Average CPU1',
        'Platform Power Average CPU2',
        'Dimm Power Average CPU1',
        'Dimm Power Average CPU2',
        'Cpu Power Average CPU1',
      ],
      modalSensorThresholdValue: {},
      isModalSuccess: false,
      sensorPollingInterval: null,
      sensorBatchSize: 20,
      backgroundBatchSize: 10,
      isPreloadingAllSensors: false,
      batchLoadPromises: {},
      isPageActive: true,
      preloadSessionId: 0,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    ...mapGetters('sensors', ['totalSensors', 'hasMoreSensors']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    allSensors() {
      return this.$store.getters['sensors/sensors'].map((sensor) => {
        return {
          ...sensor,
          filterByStatus: this.getFilterByStatus(sensor.status),
          filterByState: this.getFilterByState(sensor.state),
          _searchableText: [
            sensor.name,
            sensor.status,
            sensor.state,
            String(sensor.currentValue ?? ''),
            sensor.units ?? '',
          ]
            .join(' ')
            .toLowerCase(),
        };
      });
    },
    showSensor() {
      return this.$store.getters['sensors/sensorGraphRefreshGet'];
    },
    totalSensorsCount() {
      return this.totalSensors || this.allSensors.length;
    },
    itemsPerPageOptionsByLoad() {
      return this.itemsPerPageOptions;
    },
    isSearchFilterReady() {
      return !this.hasMoreSensors && !this.isPreloadingAllSensors;
    },
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.filteredSensors.length;
    },
    filteredSensors() {
      return this.getFilteredTableData(this.allSensors, this.activeFilters);
    },
    sensorStatusCards() {
      const allSensors = this.allSensors;
      const ok = allSensors.filter(
        (sensor) => sensor.status === this.$t('global.action.ok'),
      ).length;
      const warning = allSensors.filter(
        (sensor) => sensor.status === this.$t('global.action.warning'),
      ).length;
      const critical = allSensors.filter(
        (sensor) => sensor.status === this.$t('global.action.critical'),
      ).length;

      return [
        {
          key: 'ok',
          label: this.$t('global.action.ok'),
          value: ok,
        },
        {
          key: 'warning',
          label: this.$t('global.action.warning'),
          value: warning,
        },
        {
          key: 'critical',
          label: this.$t('global.action.critical'),
          value: critical,
        },
      ];
    },
  },
  watch: {
    currentPage() {
      this.ensurePageDataReady();
    },
    perPage(newValue) {
      if (this.currentPage !== 1) {
        this.currentPage = 1;
      }
      if (newValue === 0) {
        this.preloadAllSensorsInBackground();
      } else {
        this.ensurePageDataReady();
      }
    },
  },
  created() {
    if (this.showSensor) {
      this.initSensorLoad();
    }
    if (localStorage.getItem('pollingEnabled') === 'true') {
      this.startSensorPolling();
    }
    this.$root.$on('polling-toggled', this.onPollingToggled);
  },
  beforeDestroy() {
    this.stopSensorPolling();
    this.$root.$off('polling-toggled', this.onPollingToggled);
    this.stopBackgroundPreloading();
  },
  methods: {
    getTotalRowCount(filteredRows) {
      return filteredRows || 0;
    },
    stopBackgroundPreloading() {
      this.isPageActive = false;
      this.preloadSessionId += 1;
      this.isPreloadingAllSensors = false;
    },
    startPreloadSession() {
      this.isPageActive = true;
      this.preloadSessionId += 1;
      return this.preloadSessionId;
    },
    isSessionActive(sessionId) {
      return (
        this.isPageActive &&
        this.showSensor &&
        sessionId === this.preloadSessionId
      );
    },
    async loadSensorsByBatch({
      sessionId = this.preloadSessionId,
      batchSize = this.sensorBatchSize,
      requiredRows = Infinity,
    } = {}) {
      if (!this.isSessionActive(sessionId)) return;

      while (
        this.hasMoreSensors &&
        this.allSensors.length < requiredRows &&
        this.isSessionActive(sessionId)
      ) {
        await this.fetchNextBatch(sessionId, batchSize);
      }
    },
    isHistorySensorRow(item) {
      return (
        this.historyViewSensors.includes(item?.name) && item.id != undefined
      );
    },
    async initSensorLoad() {
      const sessionId = this.startPreloadSession();
      this.startLoader();
      this.isBusy = true;

      await this.$store
        .dispatch('sensors/getAllSensors', { batchSize: this.sensorBatchSize })
        .finally(() => {
          this.endLoader();
          this.isBusy = false;
        });

      if (!this.isSessionActive(sessionId)) return;
      this.preloadAllSensorsInBackground(sessionId);
      await this.$store.dispatch('sensors/pollSensorUpdates');
    },
    async fetchNextBatch(sessionId, count = this.sensorBatchSize) {
      if (!this.isSessionActive(sessionId)) return [];
      const requestKey = String(sessionId);
      if (this.batchLoadPromises[requestKey]) {
        return this.batchLoadPromises[requestKey];
      }
      this.batchLoadPromises[requestKey] = this.$store
        .dispatch('sensors/fetchNextSensorsBatch', {
          count,
        })
        .finally(() => {
          this.$delete(this.batchLoadPromises, requestKey);
        });
      return this.batchLoadPromises[requestKey];
    },
    async preloadAllSensorsInBackground(sessionId = this.preloadSessionId) {
      if (
        this.isPreloadingAllSensors ||
        !this.hasMoreSensors ||
        !this.isSessionActive(sessionId)
      ) {
        return;
      }
      this.isPreloadingAllSensors = true;
      try {
        await this.loadSensorsByBatch({
          sessionId,
          batchSize: this.backgroundBatchSize,
        });
      } finally {
        if (sessionId === this.preloadSessionId) {
          this.isPreloadingAllSensors = false;
        }
      }
    },
    async ensurePageDataReady() {
      if (this.perPage === 0) return;
      const sessionId = this.preloadSessionId;
      await this.loadSensorsByBatch({
        sessionId,
        batchSize: this.sensorBatchSize,
        requiredRows: this.currentPage * this.perPage,
      });
    },
    onPollingToggled(enabled) {
      if (enabled) {
        this.$store.commit('sensors/resetSensorDiscovery');
        this.$store.dispatch('sensors/pollSensorUpdates');
        this.startSensorPolling();
      } else {
        this.stopSensorPolling();
      }
    },
    sortCompare(a, b, key) {
      if (key === 'status') {
        return this.sortStatus(a, b, key);
      }
    },
    onFilterChange({ activeFilters }) {
      if (!this.isSearchFilterReady) return;
      this.activeFilters = activeFilters;
      this.currentPage = 1;
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
    onClearSearchInput() {
      this.searchFilter = null;
      this.searchTotalFilteredRows = 0;
    },
    onChangeSearchInput(event) {
      if (!this.isSearchFilterReady) return;
      this.searchFilter = event;
      this.currentPage = 1;
    },
    exportFileNameByDate() {
      // Create export file name based on date
      let date = new Date();
      date =
        date.toISOString().slice(0, 10) +
        '_' +
        date.toString().split(':').join('-').split(' ')[4];
      return this.$t('pageSensors.exportFilePrefix') + date;
    },
    onRowclick(item) {
      if (!this.isHistorySensorRow(item)) return;
      this.stopBackgroundPreloading();
      this.itemData = item;
      this.$store.dispatch('sensors/setSensorGraphRefresh', false);
    },
    isBackSensorPage() {
      this.$store.dispatch('sensors/setSensorGraphRefresh', true);
      this.searchFilter = null;
      this.isBusy = false;
      this.tableHeaderCheckboxModel = false;
      this.tableHeaderCheckboxIndeterminate = false;
      const sessionId = this.startPreloadSession();
      this.preloadAllSensorsInBackground(sessionId);
    },
    rowClass(item) {
      return this.isHistorySensorRow(item) ? 'row_class' : null;
    },
    initModalSensorThresholdModal(val) {
      this.modalSensorThresholdValue = {};
      this.modalSensorThresholdValue = val;
      this.$bvModal.show('modal-sensor-threshold');
    },
    isSetSensorThresholdUpdateValue(val) {
      const thresholdsUrlId = this.modalSensorThresholdValue.thresholdsId;
      const sensorUri = this.modalSensorThresholdValue.sensorUri;
      this.$store
        .dispatch('sensors/setSensorThresholdValue', {
          val,
          thresholdsUrlId,
        })
        .then((success) => {
          this.successToast(success);
          this.isModalSuccess = true;
          this.$store
            .dispatch('sensors/refreshSingleSensor', sensorUri)
            .catch(() => {});
        })
        .catch(({ message }) => this.errorToast(message));
    },
    iscloseAddModal(val) {
      this.isModalSuccess = val;
    },
    startSensorPolling() {
      this.stopSensorPolling();
      this.sensorPollingInterval = setInterval(() => {
        this.$store.dispatch('sensors/pollSensorUpdates');
      }, 10000);
    },
    stopSensorPolling() {
      if (this.sensorPollingInterval) {
        clearInterval(this.sensorPollingInterval);
        this.sensorPollingInterval = null;
      }
    },
    onPageChange(page) {
      this.currentPage = page;
    },
    getFilterByStatus(status) {
      switch (status) {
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
    getFilterByState(state) {
      switch (state) {
        case 'Enabled':
          return this.$t('global.status.enabled');
        case 'Disabled':
          return this.$t('global.status.disabled');
        default:
          return this.$t('global.action.na');
      }
    },
  },
};
</script>
<style lang="scss" scoped src="./Sensors.scss"></style>
