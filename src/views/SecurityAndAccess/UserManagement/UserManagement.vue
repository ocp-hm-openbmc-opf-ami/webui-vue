<template>
  <b-container fluid="xl">
    <!-- User Management Header with AMI Brand Gradient (Minimal with Stats) -->
    <div
      class="user-management-header minimal main-user-management-container"
      data-test-id="userManagement-header-page"
    >
      <div class="header-content">
        <div class="header-title-block">
          <div class="header-title-row">
            <h1 data-test-id="userManagement-title-page">
              {{ $t('appPageTitle.userManagement') }}
              <b-icon-question-circle
                v-b-tooltip.click
                :title="$t('pageUserManagement.helpToggle')"
                data-test-id="userManagement-icon-helpToggle"
                class="help-toggle-icon ml-2"
                font-scale="1"
                @click.stop="showHelp = !showHelp"
              />
            </h1>
          </div>
          <p
            class="header-subtitle"
            data-test-id="userManagement-text-subtitle"
          >
            {{
              $t('pageUserManagement.subtitle') ||
              'Manage user accounts, roles, and permissions'
            }}
          </p>
        </div>

        <!-- Statistics Cards integrated in header -->
        <div class="header-stats">
          <div
            class="stat-card-mini total-users"
            data-test-id="userManagement-statCard-total"
          >
            <div class="stat-content">
              <div class="stat-value" data-test-id="userManagement-value-total">
                {{ allUsers.length }}
              </div>
              <div
                class="stat-label d-flex align-items-center"
                data-test-id="userManagement-label-total"
              >
                {{ $t('pageUserManagement.total') }}
                <!-- <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageUserManagement.stats.totalHelp')"
                  class="ml-1"
                /> -->
              </div>
            </div>
          </div>

          <div
            class="stat-card-mini active-users"
            data-test-id="userManagement-statCard-active"
          >
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="userManagement-value-active"
              >
                {{ activeUsersCount }}
              </div>
              <div
                class="stat-label d-flex align-items-center"
                data-test-id="userManagement-label-active"
              >
                {{ $t('pageUserManagement.active') }}
                <!-- <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageUserManagement.stats.activeHelp')"
                  class="ml-1"
                /> -->
              </div>
            </div>
          </div>

          <div
            class="stat-card-mini inactive-users"
            data-test-id="userManagement-statCard-inactive"
          >
            <div class="stat-content">
              <div
                class="stat-value"
                data-test-id="userManagement-value-inactive"
              >
                {{ inactiveUsersCount }}
              </div>
              <div
                class="stat-label d-flex align-items-center"
                data-test-id="userManagement-label-inactive"
              >
                {{ $t('pageUserManagement.inactive') }}
                <!-- <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageUserManagement.stats.inactiveHelp')"
                  class="ml-1"
                /> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Users List Section -->
    <div class="users-list-section">
      <!-- Users List Header - Certificates Style -->
      <div class="table-header-section">
        <div class="table-header-left">
          <h2
            class="table-title"
            data-test-id="userManagement-header-usersList"
          >
            <icon-user-multiple class="table-icon" />
            {{ $t('pageUserManagement.usersList') }}
          </h2>
        </div>
        <div class="table-header-right">
          <div class="channel-selector-inline">
            <label for="privilege" data-test-id="userManagement-label-channel"
              >{{ $t('pageUserManagement.channel') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageUserManagement.channelHelp')"
                data-test-id="userManagement-icon-channelHelp"
                class="ml-1"
              /> </label
            >:
            <b-form-select
              id="privilege"
              v-model="filterChannelList"
              data-test-id="userManagement-select-privilege"
              :options="filterChannelListOptions"
              @change="userItemsInit"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
          </div>
          <b-button
            data-test-id="userManagement-button-initModalSettings"
            variant="info"
            class="table-header-btn-secondary"
            :disabled="globalPrivilege !== 'Administrator'"
            @click="initModalSettings"
          >
            <icon-settings />
            {{ $t('pageUserManagement.accountPolicySettings') }}
          </b-button>
          <b-button
            variant="primary"
            class="table-header-btn-primary"
            data-test-id="userManagement-button-addUser"
            :disabled="globalPrivilege !== 'Administrator'"
            @click="initModalUser(null)"
          >
            <icon-add />
            {{ $t('pageUserManagement.addUser') }}
          </b-button>
        </div>
      </div>

      <div class="table-container-wrapper">
        <div v-if="selectedRows.length > 0" class="selected-actions-bar mb-2">
          <span
            class="selected-count"
            data-test-id="userManagement-text-selectedCount"
            >{{ selectedRows.length }} Selected</span
          >
          <div class="selected-actions">
            <b-button
              data-test-id="userManagement-button-deleteSelected"
              variant="outline-danger"
              class="icon-action-btn"
              :title="$t('global.action.delete')"
              :disabled="globalPrivilege !== 'Administrator'"
              aria-label="$t('global.action.delete')"
              @click="onBatchAction('delete')"
            >
              <icon-trashcan />
            </b-button>
            <b-button
              data-test-id="userManagement-button-enableSelected"
              variant="outline-success"
              class="icon-action-btn"
              :title="$t('global.action.enable')"
              :disabled="globalPrivilege !== 'Administrator'"
              aria-label="$t('global.action.enable')"
              @click="onBatchAction('enable')"
            >
              <icon-unlocked />
            </b-button>
            <b-button
              data-test-id="userManagement-button-disableSelected"
              variant="outline-warning"
              class="icon-action-btn"
              :title="$t('global.action.disable')"
              :disabled="globalPrivilege !== 'Administrator'"
              aria-label="$t('global.action.disable')"
              @click="onBatchAction('disable')"
            >
              <icon-block />
            </b-button>
            <b-button
              data-test-id="userManagement-button-clearSelected"
              variant="outline-secondary"
              class="icon-action-btn"
              :title="$t('global.action.cancel')"
              aria-label="$t('global.action.cancel')"
              @click="clearSelectedRows($refs.table)"
            >
              <icon-close />
            </b-button>
          </div>
        </div>
        <div class="table-scroll-container">
          <b-table
            ref="table"
            responsive="md"
            selectable
            show-empty
            no-select-on-click
            hover
            :busy="isBusy"
            :fields="fields"
            :items="tableItems"
            :empty-text="$t('global.table.emptyMessage')"
            data-test-id="userManagement-table-users"
            @row-selected="onRowSelected($event, tableItems.length)"
          >
            <!-- Checkbox column -->
            <template #head(checkbox)>
              <b-form-checkbox
                v-model="tableHeaderCheckboxModel"
                data-test-id="userManagement-checkbox-tableHeaderCheckbox"
                :indeterminate="tableHeaderCheckboxIndeterminate"
                @change="onChangeHeaderCheckbox($refs.table)"
              >
                <span class="sr-only">{{ $t('global.table.selectAll') }}</span>
              </b-form-checkbox>
            </template>
            <template #cell(checkbox)="row">
              <b-form-checkbox
                v-model="row.rowSelected"
                :data-test-id="`userManagement-checkbox-toggleSelectRow-${row.index}`"
                :disabled="isCheckboxDisabled(row.item)"
                @change="toggleSelectRow($refs.table, row.index)"
              >
                <span class="sr-only">{{ $t('global.table.selectItem') }}</span>
              </b-form-checkbox>
            </template>

            <!-- Username column with avatar -->
            <template #cell(username)="{ item, index }">
              <div class="user-info">
                <div
                  class="user-avatar"
                  :class="getUserAvatarClass(item.privilege)"
                  :data-test-id="`userManagement-icon-avatar-${index}`"
                >
                  {{ getUserInitials(item.username) }}
                </div>
                <div class="user-details">
                  <div
                    class="username"
                    :data-test-id="`userManagement-value-username-${index}`"
                  >
                    {{ item.username }}
                  </div>
                  <div
                    class="user-type"
                    :data-test-id="`userManagement-text-userType-${index}`"
                  >
                    {{ $t('pageUserManagement.userAccount') }}
                  </div>
                </div>
              </div>
            </template>

            <!-- Privilege column with badges -->
            <template #cell(privilege)="{ item, index }">
              <span
                class="privilege-badge"
                :class="item.privilege.toLowerCase()"
                :data-test-id="`userManagement-badge-privilege-${index}`"
              >
                {{ item.privilege }}
              </span>
            </template>

            <!-- Status column with indicators -->
            <template #cell(status)="{ item, index }">
              <span
                class="status-indicator"
                :class="item.status.toLowerCase()"
                :data-test-id="`userManagement-status-status-${index}`"
              >
                {{ item.status }}
              </span>
            </template>

            <!-- SNMP status column -->
            <template #cell(snmpUserEnabled)="{ item, index }">
              <span
                class="status-indicator"
                :class="item.snmpUserEnabled.toLowerCase()"
                :data-test-id="`userManagement-status-snmpUserEnabled-${index}`"
              >
                {{ item.snmpUserEnabled }}
              </span>
            </template>

            <!-- Actions column with proper styling -->
            <template #cell(actions)="{ item, index: rowIndex }">
              <div class="table-row-actions">
                <button
                  v-for="(action, index) in item.actions"
                  :key="index"
                  class="action-btn"
                  :class="`action-${action.value}`"
                  :disabled="!action.enabled"
                  :title="
                    !action.enabled && item.username === 'root'
                      ? $t('pageUserManagement.rootUserActionBlocked')
                      : action.title
                  "
                  :data-test-id="
                    action.value === 'edit'
                      ? `userManagement-tableRowAction-edit-${index}-${rowIndex}`
                      : `userManagement-tableRowAction-delete-${index}-${rowIndex}`
                  "
                  @click="onTableRowAction(action.value, item)"
                >
                  <icon-edit v-if="action.value === 'edit'" />
                  <icon-trashcan v-if="action.value === 'delete'" />
                </button>
              </div>
            </template>
          </b-table>
        </div>
      </div>
    </div>

    <!-- User-Friendly Information Sections -->
    <div class="information-sections">
      <!-- View Privilege Role Descriptions Section -->
      <div class="expandable-card privilege-roles-card">
        <div
          class="card-header expandable"
          :class="{ expanded: showPrivilegeRoles }"
          data-test-id="userManagement-button-viewPrivilegeRoleDescriptions"
          @click="togglePrivilegeRoles"
        >
          <div class="header-left d-flex align-items-center">
            <icon-view class="header-icon" />
            <span
              class="header-text"
              data-test-id="userManagement-title-privilegeRoleDescriptions"
              >{{ $t('pageUserManagement.viewPrivilegeRoleDescriptions')
              }}<b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageUserManagement.privilegeRolesHelp')"
                data-test-id="userManagement-icon-privilegeRolesHelp"
                class="ml-1"
            /></span>
          </div>
          <div
            class="header-right d-flex align-items-center justify-content-between"
          >
            <span
              class="subtitle"
              data-test-id="userManagement-text-understandUserRoles"
            >
              {{ $t('pageUserManagement.understandUserRoles') }}
            </span>
            <div
              class="chevron-wrapper ml-2"
              :class="{ rotated: showPrivilegeRoles }"
              data-test-id="userManagement-icon-privilegeRolesChevron"
            >
              <icon-chevron />
            </div>
          </div>
        </div>

        <b-collapse
          v-model="showPrivilegeRoles"
          data-test-id="userManagement-section-privilegeRoles"
        >
          <div class="card-content">
            <!-- Role cards with #416F89 theme -->
            <div class="role-cards-grid">
              <!-- Administrator Card -->
              <div
                class="role-card administrator"
                data-test-id="userManagement-card-administrator"
              >
                <div class="role-header">
                  <icon-admin class="role-icon" />
                  <div class="role-info">
                    <div data-test-id="userManagement-title-administrator">
                      {{ $t('pageUserManagement.tableRoles.administrator') }}
                      <span
                        data-test-id="userManagement-text-administratorDescription"
                        >{{ $t('pageUserManagement.fullSystemAccess') }}</span
                      >
                    </div>
                  </div>
                </div>
                <div class="role-permissions">
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-administratorConfigureComponents"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-administratorConfigureManager"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureManagerResources',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-administratorUpdatePassword"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-administratorConfigureUsers"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-administratorLogIn"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
                      )
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- Operator Card -->
              <div
                class="role-card operator"
                data-test-id="userManagement-card-operator"
              >
                <div class="role-header">
                  <icon-operator class="role-icon" />
                  <div class="role-info">
                    <div data-test-id="userManagement-title-operator">
                      {{ $t('pageUserManagement.tableRoles.operator') }}
                      <span
                        data-test-id="userManagement-text-operatorDescription"
                        >{{
                          $t('pageUserManagement.configurationControl')
                        }}</span
                      >
                    </div>
                  </div>
                </div>
                <div class="role-permissions">
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-operatorConfigureComponents"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item denied"
                    data-test-id="userManagement-text-operatorConfigureManager"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureManagerResources',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-operatorUpdatePassword"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item denied"
                    data-test-id="userManagement-text-operatorConfigureUsers"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-operatorLogIn"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
                      )
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- ReadOnly Card -->
              <div
                class="role-card readonly"
                data-test-id="userManagement-card-readOnly"
              >
                <div class="role-header">
                  <icon-readonly class="role-icon" />
                  <div class="role-info">
                    <div data-test-id="userManagement-title-readOnly">
                      {{ $t('pageUserManagement.tableRoles.readOnly') }}
                      <span
                        data-test-id="userManagement-text-readOnlyDescription"
                        >{{ $t('pageUserManagement.viewOnlyAccess') }}</span
                      >
                    </div>
                  </div>
                </div>
                <div class="role-permissions">
                  <div
                    class="permission-item denied"
                    data-test-id="userManagement-text-readOnlyConfigureComponents"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item denied"
                    data-test-id="userManagement-text-readOnlyConfigureManager"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureManagerResources',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-readOnlyUpdatePassword"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item denied"
                    data-test-id="userManagement-text-readOnlyConfigureUsers"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
                      )
                    }}</span>
                  </div>
                  <div
                    class="permission-item allowed"
                    data-test-id="userManagement-text-readOnlyLogIn"
                  >
                    <span>{{
                      $t(
                        'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
                      )
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </b-collapse>
      </div>

      <!-- Password Complexity Rules Section -->
      <div class="expandable-card password-rules-card">
        <div
          class="card-header expandable"
          :class="{ expanded: showPasswordRules }"
          data-test-id="userManagement-button-passwordComplexityRules"
          @click="togglePasswordRules"
        >
          <div class="header-left d-flex align-items-center">
            <icon-password class="header-icon" />
            <span
              class="header-text"
              data-test-id="userManagement-title-passwordComplexityRules"
              >{{ $t('pageUserManagement.passwordComplexityRules')
              }}<b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageUserManagement.passwordRulesHelp')"
                data-test-id="userManagement-icon-passwordRulesHelp"
                class="ml-1"
            /></span>
          </div>
          <div class="header-right">
            <span
              class="subtitle"
              data-test-id="userManagement-text-securityRequirements"
            >
              {{ $t('pageUserManagement.securityRequirements') }}
            </span>
            <div
              class="chevron-wrapper"
              :class="{ rotated: showPasswordRules }"
              data-test-id="userManagement-icon-passwordRulesChevron"
            >
              <icon-chevron />
            </div>
          </div>
        </div>

        <b-collapse
          v-model="showPasswordRules"
          data-test-id="userManagement-section-passwordRules"
        >
          <div class="card-content">
            <!-- Include the PasswordComplexityRules component -->
            <password-complexity-rules />
          </div>
        </b-collapse>
      </div>
    </div>
    <!-- Modals -->
    <modal-settings :settings="setting" @ok="saveAccountSettings" />
    <modal-user
      :user="activeUser"
      :password-requirements="passwordRequirements"
      @ok="saveUser"
      @hidden="activeUser = null"
    />
  </b-container>
</template>

<script>
import IconClose from '@carbon/icons-vue/es/close/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconUnlocked from '@carbon/icons-vue/es/unlocked/20';
import IconBlock from '@carbon/icons-vue/es/locked/20';
import IconEdit from '@carbon/icons-vue/es/edit/20';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconChevron from '@carbon/icons-vue/es/chevron--up/20';
import IconUserMultiple from '@carbon/icons-vue/es/user--multiple/20';
import IconPassword from '@carbon/icons-vue/es/password/20';
import IconView from '@carbon/icons-vue/es/view/20';
import IconAdmin from '@carbon/icons-vue/es/user--admin/20';
import IconOperator from '@carbon/icons-vue/es/user/20';
import IconReadonly from '@carbon/icons-vue/es/view/20';

import ModalUser from './ModalUser';
import ModalSettings from './ModalSettings';
import PasswordComplexityRules from './PasswordComplexityRules.vue';

import BVTableSelectableMixin, {
  selectedRows,
  tableHeaderCheckboxModel,
  tableHeaderCheckboxIndeterminate,
} from '@/components/Mixins/BVTableSelectableMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import i18n from '@/i18n';

export default {
  name: 'UserManagement',
  components: {
    IconAdd,
    IconChevron,
    IconEdit,
    IconSettings,
    IconTrashcan,
    IconUserMultiple,
    IconClose,
    IconUnlocked,
    IconBlock,
    IconPassword,
    IconView,
    IconAdmin,
    IconOperator,
    IconReadonly,
    ModalSettings,
    ModalUser,
    PasswordComplexityRules,
  },
  mixins: [BVTableSelectableMixin, BVToastMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      isBusy: true,
      activeUser: null,
      setting: {},
      showHelp: false,
      fields: [
        {
          key: 'checkbox',
        },
        {
          key: 'username',
          label: this.$t('pageUserManagement.table.username'),
        },
        {
          key: 'privilege',
          label: this.$t('pageUserManagement.table.privilege'),
          formatter: this.convertPrivilege,
        },
        {
          key: 'status',
          label: this.$t('pageUserManagement.table.status'),
          formatter: this.convertState,
        },
        {
          key: 'email',
          label: this.$t('pageUserManagement.table.email'),
        },
        {
          key: 'snmpUserEnabled',
          label: this.$t('pageUserManagement.table.snmpUserEnable'),
          tdClass: 'text-nowrap',
          formatter: this.convertState,
        },
        {
          key: 'algorithm',
          label: this.$t('pageUserManagement.table.algorithm'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'encryption',
          label: this.$t('pageUserManagement.table.encryption'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'readWritePermission',
          label: this.$t('pageUserManagement.table.readWritePermission'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'UserAccess',
          label: this.$t('pageUserManagement.table.userAccess'),
          tdClass: 'text-nowrap',
          formatter: this.convertState,
        },
        {
          key: 'actions',
          label: this.$t('pageUserManagement.actions'),
          thClass: 'text-center',
          tdClass: 'text-center text-nowrap',
        },
      ],
      tableToolbarActions: [
        {
          value: 'delete',
          label: this.$t('global.action.delete'),
        },
        {
          value: 'enable',
          label: this.$t('global.action.enable'),
        },
        {
          value: 'disable',
          label: this.$t('global.action.disable'),
        },
      ],
      selectedRows: selectedRows,
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
      filterChannelList: null,
      filterChannelListOptions: [],
      tableItems: [],
      showPrivilegeRoles: false,
      showPasswordRules: false,
    };
  },
  computed: {
    globalPrivilege() {
      return this.$store.getters['global/userPrivilege'];
    },
    allUsers() {
      return this.$store.getters['userManagement/allUsers'];
    },
    // Statistics computed properties
    activeUsersCount() {
      return this.allUsers.filter((user) => user.Enabled && !user.Locked)
        .length;
    },
    inactiveUsersCount() {
      return this.allUsers.filter((user) => !user.Enabled || user.Locked)
        .length;
    },
    settings() {
      return this.$store.getters['userManagement/accountSettings'];
    },
    passwordRequirements() {
      return this.$store.getters['userManagement/accountPasswordRequirements'];
    },
  },
  created() {
    this.getUsersInit();
  },
  methods: {
    // Get user initials for avatar
    getUserInitials(username) {
      if (!username) return '??';
      const names = username.split(' ');
      if (names.length >= 2) {
        return (names[0][0] + names[1][0]).toUpperCase();
      }
      return username.substring(0, 2).toUpperCase();
    },
    // Get avatar class based on user privilege
    getUserAvatarClass(privilege) {
      const privilegeLower = privilege.toLowerCase();
      if (privilegeLower === 'administrator') return 'admin';
      if (privilegeLower === 'operator') return 'operator';
      if (privilegeLower === 'readonly') return 'readonly';
      return 'default';
    },
    getUsersInit() {
      this.startLoader();
      this.$store
        .dispatch('userManagement/getUsers')
        .then(() => {
          this.$store.dispatch('policies/getNetworkProtocolStatus').then(() => {
            this.channelInit();
          });
        })
        .finally(() => {
          this.endLoader();
          this.isBusy = false;
        });
      this.$store.dispatch('userManagement/getAccountSettings');
      this.$store.dispatch('userManagement/getAccountRoles');
    },
    editEnable(user) {
      if (
        'root' === this.$store.getters['global/username'] &&
        user.UserName !== 'root' &&
        user.Oem.Ami?.WebRoleId === 'Administrator'
      ) {
        return true;
      } else if (
        this.$store.getters['global/username'] === user.UserName ||
        'root' === this.$store.getters['global/username']
      ) {
        return true;
      } else {
        return user.UserName === 'root' ? false : true;
      }
    },
    initModalUser(user) {
      this.activeUser = user;
      this.$bvModal.show('modal-user');
    },
    initModalDelete(user) {
      this.$bvModal
        .msgBoxConfirm(
          this.$t('pageUserManagement.modal.deleteConfirmMessage', {
            user: user.username,
          }),
          {
            title: this.$tc('pageUserManagement.deleteUser'),
            okTitle: this.$tc('pageUserManagement.deleteUser'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.deleteUser(user);
          }
        });
    },
    initModalSettings() {
      this.setting = this.settings;
      this.$bvModal.show('modal-settings');
    },
    saveUser({ isNewUser, userData }) {
      if (isNewUser) {
        this.startLoader();
        this.$store
          .dispatch('userManagement/createUser', userData)
          .then((success) => {
            this.successToast(success);
            this.getUsersInit();
          })
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      } else {
        const passwordChangeRequired = userData.PasswordChangeRequired;
        const password = userData.password;
        if (
          this.$store.getters['global/username'] === userData.username &&
          (passwordChangeRequired || password)
        ) {
          this.$bvModal
            .msgBoxConfirm(
              this.$t('pageUserManagement.modal.logoutConfirmMessage', {
                user: userData.username,
              }),
              {
                title: this.$tc('pageUserManagement.modal.logoutAlert'),
                okTitle: this.$tc('global.action.ok'),
                cancelTitle: this.$t('global.action.cancel'),
              },
            )
            .then((passwordChangeRequired) => {
              if (passwordChangeRequired) {
                this.startLoader();
                this.$store
                  .dispatch('userManagement/updateUser', userData)
                  .then((success) => {
                    this.successToast(success);
                  })
                  .catch(({ message }) => this.errorToast(message))
                  .finally(() => this.endLoader());
              }
            });
        } else {
          this.startLoader();
          this.$store
            .dispatch('userManagement/updateUser', userData)
            .then((success) => {
              this.successToast(success);
              this.getUsersInit();
            })
            .catch(({ message }) => this.errorToast(message))
            .finally(() => this.endLoader());
        }
      }
    },
    deleteUser({ username }) {
      this.startLoader();
      this.$store
        .dispatch('userManagement/getSessionsData')
        .then((allSessions) => {
          let userDelete = true;
          allSessions.forEach((session) => {
            if (
              session.SessionType == 'WebUI' &&
              session.UserName == username
            ) {
              userDelete = false;
            }
          });
          return userDelete;
        })
        .then((userDelete) => {
          if (userDelete) {
            this.$store
              .dispatch('userManagement/deleteUser', username)
              .then((success) => {
                this.successToast(success);
                this.getUsersInit();
              })
              .catch(({ message }) => this.errorToast(message))
              .finally(() => this.endLoader());
          } else {
            this.endLoader();
            this.errorToast(
              i18n.t('pageUserManagement.toast.errorDeleteLoggedUser', {
                username,
              }),
            );
          }
        });
    },
    onBatchAction(action) {
      switch (action) {
        case 'delete':
          this.$bvModal
            .msgBoxConfirm(
              this.$tc(
                'pageUserManagement.modal.batchDeleteConfirmMessage',
                this.selectedRows.length,
              ),
              {
                title: this.$tc(
                  'pageUserManagement.deleteUser',
                  this.selectedRows.length,
                ),
                okTitle: this.$tc(
                  'pageUserManagement.deleteUser',
                  this.selectedRows.length,
                ),
                cancelTitle: this.$t('global.action.cancel'),
                autoFocusButton: 'ok',
              },
            )
            .then((deleteConfirmed) => {
              if (deleteConfirmed) {
                this.startLoader();
                this.$store
                  .dispatch('userManagement/deleteUsers', this.selectedRows)
                  .then((messages) => {
                    messages.forEach(({ type, message }) => {
                      if (type === 'success') {
                        this.successToast(message);
                        this.getUsersInit();
                      }
                      if (type === 'error') this.errorToast(message);
                    });
                  })
                  .finally(() => this.endLoader());
              }
            });
          break;
        case 'enable': {
          const usersToEnable = this.selectedRows.filter(
            (row) => row.status !== 'Enabled',
          );
          const alreadyEnabledCount =
            this.selectedRows.length - usersToEnable.length;
          if (usersToEnable.length === 0) {
            this.warningToast(
              this.$tc(
                'pageUserManagement.modal.alreadyEnabledMessage',
                this.selectedRows.length,
              ),
            );
            return;
          }
          if (alreadyEnabledCount > 0) {
            this.warningToast(
              this.$tc(
                'pageUserManagement.modal.alreadyEnabledMessage',
                alreadyEnabledCount,
              ),
            );
          }
          this.startLoader();
          this.$store
            .dispatch('userManagement/enableUsers', usersToEnable)
            .then((messages) => {
              messages.forEach(({ type, message }) => {
                if (type === 'success') {
                  this.successToast(message);
                  this.getUsersInit();
                }
                if (type === 'error') this.errorToast(message);
              });
            })
            .finally(() => this.endLoader());
          break;
        }
        case 'disable': {
          const usersToDisable = this.selectedRows.filter(
            (row) => row.status !== 'Disabled',
          );
          const alreadyDisabledCount =
            this.selectedRows.length - usersToDisable.length;
          if (usersToDisable.length === 0) {
            this.warningToast(
              this.$tc(
                'pageUserManagement.modal.alreadyDisabledMessage',
                this.selectedRows.length,
              ),
            );
            return;
          }
          if (alreadyDisabledCount > 0) {
            this.warningToast(
              this.$tc(
                'pageUserManagement.modal.alreadyDisabledMessage',
                alreadyDisabledCount,
              ),
            );
          }
          this.startLoader();
          this.$store
            .dispatch('userManagement/disableUsers', usersToDisable)
            .then((messages) => {
              messages.forEach(({ type, message }) => {
                if (type === 'success') {
                  this.successToast(message);
                  this.getUsersInit();
                }
                if (type === 'error') this.errorToast(message);
              });
            })
            .finally(() => this.endLoader());
          break;
        }
      }
    },
    onTableRowAction(action, row) {
      switch (action) {
        case 'edit':
          this.initModalUser(row);
          break;
        case 'delete':
          this.initModalDelete(row);
          break;
        default:
          break;
      }
    },
    saveAccountSettings(settings) {
      this.startLoader();
      this.$store
        .dispatch('userManagement/saveAccountSettings', settings)
        .then((message) => {
          this.successToast(message);
          this.getUsersInit();
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    isCheckboxDisabled(item) {
      // Disable checkbox if the row belongs to the 'root' user or the current logged-in user
      return (
        item.UserName === 'root' ||
        item.UserName === this.$store.getters['global/username']
      );
    },
    onChangeHeaderCheckbox(tableRef) {
      if (tableRef) {
        if (this.tableHeaderCheckboxModel) {
          // Select all rows except for the root user and the logged-in user
          this.allUsers.forEach((user, index) => {
            if (!this.isCheckboxDisabled(user)) {
              tableRef.selectRow(index);
            }
          });
        } else {
          tableRef.clearSelected();
        }
      }
    },
    togglePrivilegeRoles() {
      this.showPrivilegeRoles = !this.showPrivilegeRoles;
    },
    togglePasswordRules() {
      this.showPasswordRules = !this.showPasswordRules;
    },
    userItemsInit() {
      // transform user data to table data
      this.tableItems = [];
      this.allUsers.map((user) => {
        this.tableItems.push({
          rowSelected: false, // Ensure rowSelected is initialized
          username: user.UserName,
          privilege:
            user?.Oem?.Ami?.ChannelPrivileges?.filter(
              (channel) => channel.ChannelId === this.filterChannelList,
            )?.map((channel) => channel.ChannelPrivilege)[0] ?? 'NA',
          status: user.Locked
            ? 'Locked'
            : user.Enabled
              ? 'Enabled'
              : 'Disabled',
          email: user?.Oem?.Ami?.SMTP?.SMTPMailId || 'NA',
          snmpUserEnabled: user?.Oem?.Ami?.SNMP?.SNMPAccessEnableStatus
            ? 'Enabled'
            : 'Disabled',
          algorithm: user?.Oem?.Ami?.SNMP?.Algorithm
            ? user?.Oem?.Ami?.SNMP?.Algorithm
            : 'NA',
          encryption: user?.Oem?.Ami?.SNMP?.Encryption
            ? user?.Oem?.Ami?.SNMP?.Encryption
            : 'NA',
          readWritePermission: user?.Oem?.Ami?.SNMP?.Access
            ? user?.Oem?.Ami?.SNMP?.Access
            : 'NA',
          UserAccess:
            user?.Oem?.Ami?.ChannelPrivileges?.filter(
              (channel) => channel.ChannelId === this.filterChannelList,
            )?.map((channel) => channel.ChannelAccess)[0] ?? 'NA',
          actions: [
            {
              value: 'edit',
              enabled: this.editEnable(user),
              title: this.$t('pageUserManagement.editUser'),
            },
            {
              value: 'delete',
              enabled:
                user.UserName === this.$store.getters['global/username']
                  ? false
                  : true && user.UserName === 'root'
                    ? false
                    : true,
              title: this.$tc('pageUserManagement.deleteUser'),
            },
          ],
          ...user,
        });
      });
    },
    channelInit() {
      let channelOptionsVal = {};
      let getChannelListValue = [];
      this.filterChannelListOptions = [];
      getChannelListValue = this.$store.getters['policies/getChannelList'];
      if (getChannelListValue.length > 0) {
        getChannelListValue.forEach((val) => {
          channelOptionsVal = {
            value: val.ChannelId,
            text: val.ChannelId,
          };
          this.filterChannelListOptions.push(channelOptionsVal);
          this.filterChannelList = this.filterChannelListOptions[0].value;
        });
        this.userItemsInit();
      }
    },
    convertState(value) {
      if (value === null || value === undefined) return '';
      const valueType = typeof value;
      let status = value;
      switch (valueType) {
        case 'string':
          status = this.$t(`global.status.${value.toLowerCase()}`);
          break;
        case 'boolean':
          status = this.$t(`global.status.${String(value).toLowerCase()}`);
          break;
        default:
          return String(value);
      }
      if (status !== value) return status;
      else return value;
    },
    convertPrivilege(value) {
      if (!value) return '';
      const role = value.toLowerCase();
      if (role.includes('administrator')) {
        return this.$t('pageSessions.table.administrator');
      } else if (role.includes('operator')) {
        return this.$t('pageSessions.table.operator');
      } else if (role.includes('readonly')) {
        return this.$t('pageSessions.table.readOnly');
      }
      return value;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './UserManagement.scss';
</style>
