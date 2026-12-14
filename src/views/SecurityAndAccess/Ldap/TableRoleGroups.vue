<template>
  <div>
    <b-row>
      <b-col md="12">
        <alert
          :show="isServiceEnabled === false"
          variant="info"
          data-test-id="tableRoleGroups-alert-serviceDisabled"
        >
          {{ $t('pageLdap.tableRoleGroups.alertContent') }}
        </alert>
      </b-col>
    </b-row>
    <div
      v-if="selectedRows.length > 0"
      class="ldap-table-batch-actions d-flex align-items-center justify-content-between mb-3 px-3 py-2"
      data-test-id="tableRoleGroups-container-batchActions"
    >
      <div class="d-flex align-items-center">
        <b-button
          data-test-id="tableRoleGroups-button-onBatchAction"
          variant="primary"
          :disabled="isButtonDisable"
          @mouseover="event.target.classList.add('hover')"
          @mouseleave="event.target.classList.remove('hover')"
          @click="onBatchAction"
        >
          <icon-trashcan style="margin-right: 6px" />
          {{ $t('global.action.delete') }}
        </b-button>
        <button
          data-test-id="tableRoleGroups-button-onBatchCancel"
          class="ldap-modal-btn ldap-modal-btn-cancel d-flex align-items-center ml-2"
          @mouseover="event.target.classList.add('hover')"
          @mouseleave="event.target.classList.remove('hover')"
          @click="onBatchCancel"
        >
          {{ $t('global.action.cancel') }}
        </button>
      </div>
      <span
        class="ldap-table-batch-count"
        data-test-id="tableRoleGroups-text-selectedCount"
      >
        {{ selectedRows.length }} {{ $t('global.action.selected') }}
      </span>
    </div>
    <b-table
      ref="table"
      data-test-id="tableRoleGroups-table-roleGroups"
      :items="tableItems"
      :fields="fields"
      :busy="isBusy"
      selectable
      show-empty
      no-select-on-click
      hover
      no-sort-reset
      sort-icon-left
      :empty-text="$t('global.table.emptyMessage')"
      class="ldap-table"
      @row-selected="onRowSelected($event, tableItems.length)"
    >
      <!-- Checkbox column -->
      <template #head(checkbox)>
        <b-form-checkbox
          v-model="tableHeaderCheckboxModel"
          data-test-id="tableRoleGroups-checkbox-tableHeaderCheckboxModel"
          :indeterminate="tableHeaderCheckboxIndeterminate"
          :disabled="!isServiceEnabled"
          @change="onChangeHeaderCheckbox($refs.table)"
        >
          <span class="sr-only">{{ $t('global.table.selectAll') }}</span>
        </b-form-checkbox>
      </template>
      <template #cell(checkbox)="row">
        <b-form-checkbox
          v-model="row.rowSelected"
          :data-test-id="`tableRoleGroups-checkbox-rowSelected-${row.index}`"
          :disabled="!isServiceEnabled"
          @change="toggleSelectRow($refs.table, row.index)"
        >
          <span class="sr-only">{{ $t('global.table.selectItem') }}</span>
        </b-form-checkbox>
      </template>

      <!-- Username column with avatar -->
      <template #cell(groupName)="{ item, index }">
        <div
          class="ldap-table-username"
          :data-test-id="`tableRoleGroups-cell-groupName-${index}`"
        >
          <span
            class="ldap-avatar"
            :class="getUserAvatarClass(item.groupPrivilege)"
            :data-test-id="`tableRoleGroups-icon-avatar-${index}`"
            >{{ getInitials(item.groupName) }}</span
          >
          <span
            class="ldap-username-text"
            :data-test-id="`tableRoleGroups-value-groupName-${index}`"
            >{{ item.groupName }}</span
          >
        </div>
      </template>

      <!-- Privilege column with badge -->
      <template #cell(groupPrivilege)="{ item, index }">
        <span
          class="privilege-badge"
          :class="item.groupPrivilege.toLowerCase()"
          :data-test-id="`tableRoleGroups-badge-groupPrivilege-${index}`"
        >
          {{ item.groupPrivilege }}
        </span>
      </template>
      <!-- Actions column with iconized buttons -->
      <template #cell(actions)="{ item, index: rowIndex }">
        <div
          class="table-row-actions"
          :data-test-id="`tableRoleGroups-container-rowActions-${rowIndex}`"
        >
          <button
            v-for="(action, index) in item.actions"
            :key="index"
            :data-test-id="`tableRoleGroups-button-onTableRowAction-${action.value}-${rowIndex}`"
            class="action-btn"
            :class="`action-${action.value}`"
            :disabled="!action.enabled"
            :title="action.title"
            @click="onTableRowAction(action.value, item)"
          >
            <icon-edit v-if="action.value === 'edit'" />
            <icon-trashcan v-if="action.value === 'delete'" />
          </button>
        </div>
      </template>
    </b-table>
    <modal-add-role-group
      :role-group="activeRoleGroup"
      @ok="saveRoleGroup"
      @hidden="activeRoleGroup = null"
    />
  </div>
</template>

<script>
import IconEdit from '@carbon/icons-vue/es/edit/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import { mapGetters } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';

import Alert from '@/components/Global/Alert';
import BVTableSelectableMixin, {
  selectedRows,
  tableHeaderCheckboxModel,
  tableHeaderCheckboxIndeterminate,
} from '@/components/Mixins/BVTableSelectableMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import ModalAddRoleGroup from './ModalAddRoleGroup';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';

export default {
  components: {
    Alert,
    IconEdit,
    IconTrashcan,
    ModalAddRoleGroup,
  },
  mixins: [BVTableSelectableMixin, BVToastMixin, LoadingBarMixin],
  data() {
    return {
      isBusy: true,
      activeRoleGroup: null,
      fields: [
        {
          key: 'checkbox',
          sortable: false,
        },
        {
          key: 'groupName',
          sortable: true,
          label: this.$t('pageLdap.tableRoleGroups.groupName'),
        },
        {
          key: 'groupPrivilege',
          sortable: true,
          label: this.$t('pageLdap.tableRoleGroups.groupPrivilege'),
        },
        {
          key: 'actions',
          sortable: false,
          label: '',
          tdClass: 'text-right',
        },
      ],
      batchActions: [
        {
          value: 'delete',
          label: this.$t('global.action.delete'),
        },
      ],
      selectedRows: selectedRows,
      tableHeaderCheckboxModel: tableHeaderCheckboxModel,
      tableHeaderCheckboxIndeterminate: tableHeaderCheckboxIndeterminate,
    };
  },
  computed: {
    ...mapGetters('ldap', ['isServiceEnabled', 'enabledRoleGroups']),
    ...mapGetters('authentication', ['isExternalUser']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    tableItems() {
      return this.enabledRoleGroups.map(({ LocalRole, RemoteGroup }) => {
        return {
          groupName: RemoteGroup,
          groupPrivilege: LocalRole,
          actions: [
            {
              value: 'edit',
              title: this.$t('global.action.edit'),
              enabled: this.isServiceEnabled && !this.isButtonDisable,
            },
            {
              value: 'delete',
              title: this.$t('global.action.delete'),
              enabled: this.isServiceEnabled && !this.isButtonDisable,
            },
          ],
        };
      });
    },
  },
  created() {
    this.$store.dispatch('userManagement/getAccountRoles').finally(() => {
      this.isBusy = false;
    });
  },
  methods: {
    onBatchCancel() {
      // Use b-table's clearSelected() to unselect all rows and sync UI
      if (
        this.$refs.table &&
        typeof this.$refs.table.clearSelected === 'function'
      ) {
        this.$refs.table.clearSelected();
      }
      // Clear all selected rows
      this.selectedRows.splice(0, this.selectedRows.length);
      // Also clear header checkbox if needed
      this.tableHeaderCheckboxModel = false;
      this.tableHeaderCheckboxIndeterminate = false;
    },
    // Get avatar class based on user privilege
    getUserAvatarClass(privilege) {
      const privilegeLower = privilege.toLowerCase();
      if (privilegeLower === 'administrator') return 'admin';
      if (privilegeLower === 'operator') return 'operator';
      if (privilegeLower === 'readonly') return 'readonly';
      return 'default';
    },
    // Get initials from the group name
    getInitials(name) {
      if (!name) return '';
      const parts = name.trim().split(/\s+/);
      if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    },
    onBatchAction() {
      this.$bvModal
        .msgBoxConfirm(
          this.$tc(
            'pageLdap.modal.deleteRoleGroupBatchConfirmMessage',
            this.selectedRows.length,
          ),
          {
            title: this.$t('pageLdap.modal.deleteRoleGroup'),
            okTitle: this.$t('global.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.startLoader();
            this.$store
              .dispatch('ldap/deleteRoleGroup', {
                roleGroups: this.selectedRows,
              })
              .then((success) => this.successToast(success))
              .catch(({ message }) => this.errorToast(message))
              .finally(() => this.endLoader());
          }
        });
    },
    onTableRowAction(action, row) {
      switch (action) {
        case 'edit':
          this.initRoleGroupModal(row);
          break;
        case 'delete':
          this.$bvModal
            .msgBoxConfirm(
              this.$t('pageLdap.modal.deleteRoleGroupConfirmMessage', {
                groupName: row.groupName,
              }),
              {
                title: this.$t('pageLdap.modal.deleteRoleGroup'),
                okTitle: this.$t('global.action.delete'),
                cancelTitle: this.$t('global.action.cancel'),
                autoFocusButton: 'ok',
              },
            )
            .then((deleteConfirmed) => {
              if (deleteConfirmed) {
                this.startLoader();
                this.$store
                  .dispatch('ldap/deleteRoleGroup', { roleGroups: [row] })
                  .then((success) => this.successToast(success))
                  .catch(({ message }) => this.errorToast(message))
                  .finally(() => this.endLoader());
              }
            });
          break;
      }
    },
    initRoleGroupModal(roleGroup) {
      this.activeRoleGroup = roleGroup;
      this.$bvModal.show('modal-role-group');
    },
    saveRoleGroup({ addNew, groupName, groupPrivilege }) {
      this.activeRoleGroup = null;
      const data = { groupName, groupPrivilege };
      this.startLoader();
      if (addNew) {
        this.$store
          .dispatch('ldap/addNewRoleGroup', data)
          .then((success) => this.successToast(success))
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      } else {
        this.$store
          .dispatch('ldap/saveRoleGroup', data)
          .then((success) => this.successToast(success))
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      }
    },
  },
};
</script>

<style lang="scss" src="./Ldap.scss"></style>
