<template>
  <div>
    <!-- Role Cards Section -->
    <div class="privilege-roles-container">
      <!-- Administrator Card -->
      <div
        class="privilege-role-card administrator"
        data-test-id="tableRoles-card-administrator"
      >
        <div class="privilege-role-header">
          <div class="role-icon-container">
            <user-admin20 class="role-icon" />
          </div>
          <div class="role-title-section">
            <h6
              class="role-title"
              data-test-id="tableRoles-title-administrator"
            >
              {{ $t('pageUserManagement.tableRoles.administrator') }}
            </h6>
            <p
              class="role-description"
              data-test-id="tableRoles-text-administratorDescription"
            >
              Full system access
            </p>
          </div>
        </div>
        <div class="privilege-role-body">
          <ul class="privilege-list">
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-administratorConfigureComponents"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
                )
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-administratorConfigureManager"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t('pageUserManagement.tableRoles.configureManagerResources')
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-administratorUpdatePassword"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
                )
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-administratorConfigureUsers"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
                )
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-administratorLogIn"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
                )
              }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Operator Card -->
      <div
        class="privilege-role-card operator"
        data-test-id="tableRoles-card-operator"
      >
        <div class="privilege-role-header">
          <div class="role-icon-container">
            <settings20 class="role-icon" />
          </div>
          <div class="role-title-section">
            <h6 class="role-title" data-test-id="tableRoles-title-operator">
              {{ $t('pageUserManagement.tableRoles.operator') }}
            </h6>
            <p
              class="role-description"
              data-test-id="tableRoles-text-operatorDescription"
            >
              Operational control
            </p>
          </div>
        </div>
        <div class="privilege-role-body">
          <ul class="privilege-list">
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-operatorConfigureComponents"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
                )
              }}
            </li>
            <li
              class="privilege-item denied"
              data-test-id="tableRoles-text-operatorConfigureManager"
            >
              <close20 class="privilege-icon" />
              {{
                $t('pageUserManagement.tableRoles.configureManagerResources')
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-operatorUpdatePassword"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
                )
              }}
            </li>
            <li
              class="privilege-item denied"
              data-test-id="tableRoles-text-operatorConfigureUsers"
            >
              <close20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
                )
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-operatorLogIn"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
                )
              }}
            </li>
          </ul>
        </div>
      </div>

      <!-- ReadOnly Card -->
      <div
        class="privilege-role-card readonly"
        data-test-id="tableRoles-card-readOnly"
      >
        <div class="privilege-role-header">
          <div class="role-icon-container">
            <view20 class="role-icon" />
          </div>
          <div class="role-title-section">
            <h6 class="role-title" data-test-id="tableRoles-title-readOnly">
              {{ $t('pageUserManagement.tableRoles.readOnly') }}
            </h6>
            <p
              class="role-description"
              data-test-id="tableRoles-text-readOnlyDescription"
            >
              View-only access
            </p>
          </div>
        </div>
        <div class="privilege-role-body">
          <ul class="privilege-list">
            <li
              class="privilege-item denied"
              data-test-id="tableRoles-text-readOnlyConfigureComponents"
            >
              <close20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
                )
              }}
            </li>
            <li
              class="privilege-item denied"
              data-test-id="tableRoles-text-readOnlyConfigureManager"
            >
              <close20 class="privilege-icon" />
              {{
                $t('pageUserManagement.tableRoles.configureManagerResources')
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-readOnlyUpdatePassword"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
                )
              }}
            </li>
            <li
              class="privilege-item denied"
              data-test-id="tableRoles-text-readOnlyConfigureUsers"
            >
              <close20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
                )
              }}
            </li>
            <li
              class="privilege-item allowed"
              data-test-id="tableRoles-text-readOnlyLogIn"
            >
              <checkmark20 class="privilege-icon" />
              {{
                $t(
                  'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
                )
              }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Checkmark20 from '@carbon/icons-vue/es/checkmark/20';
import Close20 from '@carbon/icons-vue/es/close/20';
import UserAdmin20 from '@carbon/icons-vue/es/user--admin/20';
import Settings20 from '@carbon/icons-vue/es/settings/20';
import View20 from '@carbon/icons-vue/es/view/20';

export default {
  components: {
    Checkmark20,
    Close20,
    UserAdmin20,
    Settings20,
    View20,
  },
  data() {
    return {
      items: [
        {
          description: this.$t(
            'pageUserManagement.tableRoles.configureComponentsManagedByThisService',
          ),
          administrator: true,
          operator: true,
          readonly: false,
        },
        {
          description: this.$t(
            'pageUserManagement.tableRoles.configureManagerResources',
          ),
          administrator: true,
          operator: false,
          readonly: false,
        },
        {
          description: this.$t(
            'pageUserManagement.tableRoles.updatePasswordForCurrentUserAccount',
          ),
          administrator: true,
          operator: true,
          readonly: true,
        },
        {
          description: this.$t(
            'pageUserManagement.tableRoles.configureUsersAndTheirAccounts',
          ),
          administrator: true,
          operator: false,
          readonly: false,
        },
        {
          description: this.$t(
            'pageUserManagement.tableRoles.logInToTheServiceAndReadResources',
          ),
          administrator: true,
          operator: true,
          readonly: true,
        },
      ],
      fields: [
        {
          key: 'description',
          label: this.$t('pageUserManagement.tableRoles.privilege'),
        },
        {
          key: 'administrator',
          label: this.$t('pageUserManagement.tableRoles.administrator'),
          class: 'text-center',
        },
        {
          key: 'operator',
          label: this.$t('pageUserManagement.tableRoles.operator'),
          class: 'text-center',
        },
        {
          key: 'readonly',
          label: this.$t('pageUserManagement.tableRoles.readOnly'),
          class: 'text-center',
        },
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
@import './UserManagement.scss';
</style>
