<template>
  <b-container fluid="xl">
    <!-- Header Section with Integrated Stats -->
    <div class="sessions-header" data-test-id="sessions-header-page">
      <div class="header-content">
        <div class="header-title-row d-flex align-items-center">
          <h2 class="header-title mb-0" data-test-id="sessions-title-page">
            {{ $t('pageSessions.title') || 'Sessions Management' }}
          </h2>
          <b-icon-question-circle
            v-b-tooltip.click
            data-test-id="sessions-icon-helpToggle"
            :title="$t('pageSessions.helpToggle')"
            class="help-toggle-icon ml-2"
            font-scale="1"
            @click="showHelp = !showHelp"
          />
        </div>
        <h3 class="header-description" data-test-id="sessions-text-subtitle">
          {{
            $t('pageSessions.subtitle') ||
            'Manage active user sessions and connections'
          }}
        </h3>
      </div>
      <div class="header-stats">
        <div
          class="stat-badge total-sessions"
          data-test-id="sessions-statCard-total"
        >
          <div class="stat-info">
            <span class="stat-number" data-test-id="sessions-value-total">{{
              allConnections.length
            }}</span>
            <span
              class="stat-label d-flex align-items-center"
              data-test-id="sessions-label-total"
            >
              {{ $t('pageSessions.stats.total') || 'TOTAL' }}
              <!-- <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageSessions.stats.totalHelp')"
                class="ml-1"
              /> -->
            </span>
          </div>
        </div>
        <!-- <div class="stat-badge secure-sessions">
          <div class="stat-info">
            <span class="stat-number">{{ securePercentage }}%</span>
            <span class="stat-label d-flex align-items-center">
              {{ $t('pageSessions.stats.secure') || 'SECURE' }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageSessions.stats.secureHelp')"
                class="ml-1"
              />
            </span>
          </div>
        </div> -->
      </div>
    </div>

    <!-- Sessions Management Section -->
    <div
      class="sessions-management-section"
      data-test-id="sessions-section-sessionsManagement"
    >
      <div
        class="management-header"
        data-test-id="sessions-header-sessionsManagement"
      >
        <h2
          class="section-title-container"
          data-test-id="sessions-title-sessionsManagement"
        >
          <icon-list class="section-icon" />
          {{ $t('pageSessions.title') || 'Sessions Management' }}
        </h2>
        <div class="management-controls">
          <div class="search-container">
            <search
              :placeholder="$t('pageSessions.table.searchSessions')"
              data-test-id="sessions-input-searchSessions"
              @change-search="onChangeSearchInput"
              @clear-search="onClearSearchInput"
            />
          </div>
          <div class="items-count pb-4">
            <span class="count-text" data-test-id="sessions-text-itemsCount"
              >{{ filteredRows }} {{ $t('pageSessions.status.of') }}
              {{ allConnections.length }}
              {{ $t('pageSessions.status.items') }}</span
            >
          </div>
        </div>
      </div>

      <!-- Selected Actions Bar -->
      <div
        v-if="selectedRows.length > 0"
        class="selected-actions-bar"
        data-test-id="sessions-container-selectedActions"
      >
        <span class="selected-count" data-test-id="sessions-text-selectedCount"
          >{{ selectedRows.length }}
          {{ $t('pageSessions.stats.selected') }}</span
        >
        <b-button
          data-test-id="sessions-button-onBatchAction"
          variant="danger"
          size="sm"
          :disabled="isButtonDisable"
          @click="onBatchAction('delete')"
        >
          <icon-trashcan class="button-icon" />
          {{ $t('pageSessions.action.disconnectSelected') }}
        </b-button>
      </div>

      <!-- Sessions Table-->
      <div class="sessions-table-container">
        <b-table
          id="table-session-logs"
          ref="table"
          data-test-id="sessions-table-sessions"
          responsive="md"
          hover
          show-empty
          sort-icon-left
          no-sort-reset
          sort-desc
          selectable
          sort-by="sessionID"
          no-select-on-click
          :busy="isBusy"
          :fields="fields"
          :items="allConnections"
          :filter="searchFilter"
          :sort-compare="sortCompare"
          :empty-text="$t('global.table.emptyMessage')"
          :per-page="perPage"
          :current-page="currentPage"
          class="sessions-table"
          @filtered="onFiltered"
          @row-selected="onRowSelected($event, allConnections.length)"
        >
          <!-- Checkbox column -->
          <template #head(checkbox)>
            <b-form-checkbox
              v-model="tableHeaderCheckboxModel"
              data-test-id="sessions-checkbox-selectAll"
              :disabled="isButtonDisable"
              :indeterminate="tableHeaderCheckboxIndeterminate"
              @change="onChangeHeaderCheckbox($refs.table)"
            >
              <span class="sr-only">{{ $t('global.table.selectAll') }}</span>
            </b-form-checkbox>
          </template>
          <template #cell(checkbox)="row">
            <b-form-checkbox
              v-model="row.rowSelected"
              :disabled="isButtonDisable"
              :data-test-id="`sessions-checkbox-selectRow-${row.index}`"
              @change="toggleSelectRow($refs.table, row.index)"
            >
              <span class="sr-only">{{ $t('global.table.selectItem') }}</span>
            </b-form-checkbox>
          </template>

          <!-- Session ID  -->
          <template #cell(sessionID)="data">
            <div
              class="session-id-cell"
              :data-test-id="`sessions-cell-sessionId-${data.index}`"
            >
              <div
                class="session-avatar"
                :data-test-id="`sessions-icon-avatar-${data.index}`"
              >
                {{ data.value.substring(0, 2).toUpperCase() }}
              </div>
              <span
                class="session-id"
                :data-test-id="`sessions-value-sessionId-${data.index}`"
                >{{ data.value }}</span
              >
            </div>
          </template>

          <template #cell(sessionType)="{ value, index }">
            <span :data-test-id="`sessions-value-sessionType-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(mountType)="{ value, index }">
            <span :data-test-id="`sessions-value-mountType-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(userID)="{ value, index }">
            <span :data-test-id="`sessions-value-userId-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(username)="{ value, index }">
            <span :data-test-id="`sessions-value-username-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(ipAddress)="{ value, index }">
            <span :data-test-id="`sessions-value-ipAddress-${index}`">
              {{ value }}
            </span>
          </template>

          <template #cell(privilege)="{ value, index }">
            <span :data-test-id="`sessions-value-privilege-${index}`">
              {{ value }}
            </span>
          </template>

          <!-- Actions column  -->
          <template #cell(actions)="row">
            <button
              type="button"
              class="btn-outline-danger"
              :disabled="isButtonDisable"
              :data-test-id="`sessions-button-disconnect-${row.index}`"
              @click="onTableRowAction('delete', row.item)"
            >
              <icon-trashcan class="action-icon" />
            </button>
          </template>
        </b-table>
      </div>

      <!-- Table Pagination -->
      <div class="table-pagination-container">
        <div class="pagination-controls">
          <b-pagination
            v-model="currentPage"
            data-test-id="sessions-pagination"
            first-number
            last-number
            :per-page="getPaginationPerPage(filteredRows)"
            :total-rows="getTotalRowCount(filteredRows)"
            aria-controls="table-session-logs"
            :limit="limit"
            class="sessions-pagination"
          >
            <template #first-text>
              <span data-test-id="sessions-pagination-firstPage">&laquo;</span>
            </template>
            <template #prev-text>
              <span data-test-id="sessions-pagination-prevPage">&lsaquo;</span>
            </template>
            <template #page="{ page }">
              <span :data-test-id="`sessions-pagination-page-${page}`">{{
                page
              }}</span>
            </template>
            <template #ellipsis-text>
              <span data-test-id="sessions-pagination-ellipsis">&hellip;</span>
            </template>
            <template #next-text>
              <span data-test-id="sessions-pagination-nextPage">&rsaquo;</span>
            </template>
            <template #last-text>
              <span data-test-id="sessions-pagination-lastPage">&raquo;</span>
            </template>
          </b-pagination>
          <div class="items-per-page">
            <label
              for="pagination-items-per-page"
              class="pagination-label"
              data-test-id="sessions-label-itemsPerPage"
            >
              {{ $t('pageSessions.table.itemsPerPage') || 'Items per page' }}
            </label>
            <b-form-select
              id="pagination-items-per-page"
              v-model="perPage"
              data-test-id="sessions-select-paginationItemsPerPage"
              :options="itemsPerPageOptions"
              class="pagination-select"
            />
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import Search from '@/components/Global/Search';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconList from '@carbon/icons-vue/es/list/20';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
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
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: {
    Search,
    IconTrashcan,
    IconList,
  },
  mixins: [
    BVPaginationMixin,
    BVTableSelectableMixin,
    BVToastMixin,
    LoadingBarMixin,
    SearchFilterMixin,
  ],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      isBusy: true,
      showHelp: false,
      fields: [
        {
          key: 'checkbox',
          class: 'text-center checkbox-column',
          sortable: false,
        },
        {
          key: 'sessionID',
          label: 'Session ID',
          class: 'session-id-column',
          sortable: true,
        },
        {
          key: 'sessionType',
          label: 'Session Type',
          class: 'protocol-column',
          sortable: true,
        },
        {
          key: 'mountType',
          label: 'Mount Type',
          class: 'text-center',
          sortable: true,
        },
        {
          key: 'userID',
          label: 'User ID',
          class: 'text-center',
          sortable: true,
        },
        {
          key: 'username',
          label: 'User Name',
          class: 'user-column',
          sortable: true,
        },
        {
          key: 'ipAddress',
          label: 'Client IP',
          class: 'ip-column',
          sortable: true,
        },
        {
          key: 'privilege',
          label: 'Privilege',
          class: 'text-center',
          sortable: true,
        },
        {
          key: 'actions',
          label: '',
          class: 'actions-column text-center',
        },
      ],
      currentPage: currentPage,
      perPage: perPage,
      limit: limit,
      selectedRows: selectedRows,
      searchTotalFilteredRows: 0,
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
      searchFilter: searchFilter,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.allConnections.length;
    },
    allConnections() {
      return this.$store.getters['sessions/allConnections'].map((session) => {
        return {
          ...session,
          status: session.status || 'Active',
          actions: [
            {
              value: 'delete',
              title: this.$t('pageSessions.action.delete'),
              enabled: !this.isButtonDisable,
            },
          ],
        };
      });
    },
    activeSessionsCount() {
      return this.allConnections.filter(
        (session) => session.status === 'Active' || !session.status,
      ).length;
    },
    securePercentage() {
      if (this.allConnections.length === 0) return 100;

      const secureConnections = this.allConnections.filter((session) => {
        let securityScore = 0;

        // Protocol security (40% weight)
        const secureProtocols = ['HTTPS', 'SSH', 'SFTP', 'TLS', 'SSL'];
        if (secureProtocols.includes(session.sessionType?.toUpperCase())) {
          securityScore += 40;
        }

        // Encryption status (30% weight)
        if (session.encrypted || session.ssl || session.tls) {
          securityScore += 30;
        }

        // Authentication strength (20% weight)
        if (session.authMethod) {
          const strongAuthMethods = ['certificate', 'mfa', 'oauth2', 'saml'];
          if (strongAuthMethods.includes(session.authMethod.toLowerCase())) {
            securityScore += 20;
          } else if (session.authMethod.toLowerCase() === 'password') {
            securityScore += 10; // Basic auth
          }
        }

        // Session age and timeout (10% weight)
        if (session.sessionTimeout && session.sessionTimeout < 3600) {
          // Less than 1 hour
          securityScore += 10;
        }

        // Consider secure if score >= 50
        return securityScore >= 50;
      }).length;

      return Math.round((secureConnections / this.allConnections.length) * 100);
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('sessions/getSessionsData').finally(() => {
      this.endLoader();
      this.isBusy = false;
    });
  },
  methods: {
    sortCompare(a, b, key) {
      const first = a[key];
      const second = b[key];

      if (first == null && second == null) return 0;
      if (first == null) return -1;
      if (second == null) return 1;

      if (key === 'started') {
        const firstDate = Date.parse(first);
        const secondDate = Date.parse(second);
        if (!Number.isNaN(firstDate) && !Number.isNaN(secondDate)) {
          return firstDate - secondDate;
        }
      }

      return String(first).localeCompare(String(second), undefined, {
        numeric: true,
        sensitivity: 'base',
      });
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
    onChangeSearchInput(event) {
      this.searchFilter = event;
    },
    onClearSearchInput() {
      this.searchFilter = '';
    },
    getTotalRowCount(filteredRows) {
      return filteredRows;
    },
    getStatusBadgeClass(status) {
      switch (status) {
        case 'Active':
          return 'badge-success';
        case 'Idle':
          return 'badge-warning';
        case 'Disconnected':
          return 'badge-secondary';
        default:
          return 'badge-success';
      }
    },
    disconnectSessions(uris) {
      this.$store
        .dispatch('sessions/disconnectSessions', uris)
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
    onTableRowAction(action, { uri }) {
      if (action === 'delete') {
        this.$bvModal
          .msgBoxConfirm(this.$tc('pageSessions.modal.disconnectMessage'), {
            title: this.$tc('pageSessions.modal.disconnectTitle'),
            okTitle: this.$t('pageSessions.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          })
          .then((deleteConfirmed) => {
            if (deleteConfirmed) this.disconnectSessions([uri]);
          });
      }
    },
    onConfirmDelete() {
      this.disconnectSessions(this.pendingUris, this.selectedReason);
      this.showReasonModal = false;
    },
    onBatchAction(action) {
      if (action === 'delete') {
        const uris = this.selectedRows.map((row) => row.uri);
        this.$bvModal
          .msgBoxConfirm(
            this.$tc(
              'pageSessions.modal.disconnectMessage',
              this.selectedRows.length,
            ),
            {
              title: this.$tc(
                'pageSessions.modal.disconnectTitle',
                this.selectedRows.length,
              ),
              okTitle: this.$t('pageSessions.action.delete'),
              cancelTitle: this.$t('global.action.cancel'),
              autoFocusButton: 'ok',
            },
          )
          .then((deleteConfirmed) => {
            if (deleteConfirmed) {
              this.disconnectSessions(uris);
            }
          });
      }
    },
  },
};
</script>

<style lang="scss" src="./Sessions.scss" scoped></style>
