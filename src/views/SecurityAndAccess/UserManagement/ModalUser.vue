<template>
  <b-modal
    id="modal-user"
    ref="modal"
    size="lg"
    modal-class="user-management-modal redesigned"
    data-test-id="modalUser-modal-user"
    @hidden="resetForm"
  >
    <template #modal-title>
      <div class="modal-title-container d-flex align-items-center">
        <span data-test-id="modalUser-title-modal">{{
          newUser
            ? $t('pageUserManagement.addUser')
            : $t('pageUserManagement.editUser')
        }}</span>
        <b-icon-question-circle
          v-b-tooltip.click
          :title="$t('pageUserManagement.modal.helpToggle')"
          data-test-id="modalUser-icon-helpToggle"
          class="help-toggle-icon ml-2"
          style="cursor: pointer; vertical-align: middle"
          @click.stop="showHelp = !showHelp"
        />
      </div>
    </template>

    <b-form id="form-user" novalidate @submit.prevent="handleSubmit">
      <div class="redesigned-modal-container">
        <!-- Manual unlock alert -->
        <div
          v-if="!newUser && manualUnlockPolicy && user.Locked"
          class="unlock-alert-section"
        >
          <alert
            :show="true"
            variant="warning"
            small
            data-test-id="modalUser-alert-accountLocked"
          >
            {{ $t('pageUserManagement.modal.accountLocked') }}
          </alert>
          <b-button
            variant="primary"
            size="sm"
            data-test-id="userManagement-button-manualUnlock"
            :disabled="$v.form.manualUnlock.$dirty"
            @click="accountUnLock"
          >
            {{ $t('pageUserManagement.modal.unlock') }}
          </b-button>
        </div>

        <!-- Basic Information Section -->
        <div class="modal-section">
          <div class="section-header">
            <icon-information class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalUser-header-basicInformation"
              >{{ $t('pageUserManagement.modal.basicInformation') }}</span
            >
          </div>

          <div class="section-content">
            <!-- First Row: Account Status, Username, Privilege -->
            <div class="three-column-row">
              <!-- Account Status -->
              <div class="form-column">
                <label
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-accountStatus"
                >
                  <span>{{
                    $t('pageUserManagement.modal.accountStatus')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.accountStatusHelp')"
                    data-test-id="modalUser-icon-accountStatusHelp"
                    class="ml-1"
                  />
                </label>
                <div
                  class="radio-group-inline"
                  data-test-id="modalUser-radioGroup-accountStatus"
                >
                  <b-form-radio
                    v-model="form.status"
                    name="user-status"
                    :value="true"
                    class="radio-option-inline"
                    data-test-id="userManagement-radioButton-statusEnabled"
                    @input="$v.form.status.$touch()"
                  >
                    {{ $t('global.status.enabled') }}
                  </b-form-radio>
                  <b-form-radio
                    v-model="form.status"
                    name="user-status"
                    :value="false"
                    class="radio-option-inline"
                    data-test-id="userManagement-radioButton-statusDisabled"
                    :disabled="
                      (!newUser && originalUsername === disabled) ||
                      globalPrivilege !== 'Administrator' ||
                      checkDefaultUser()
                    "
                    @input="$v.form.status.$touch()"
                  >
                    {{ $t('global.status.disabled') }}
                  </b-form-radio>
                </div>
              </div>

              <!-- Username -->
              <div class="form-column">
                <label
                  for="username"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-username"
                >
                  <span>{{ $t('pageUserManagement.modal.username') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.usernameHelp')"
                    data-test-id="modalUser-icon-usernameHelp"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  id="username"
                  v-model="form.username"
                  type="text"
                  size="sm"
                  data-test-id="userManagement-input-username"
                  :state="getValidationState($v.form.username)"
                  :disabled="
                    (!newUser && originalUsername === disabled) ||
                    globalPrivilege !== 'Administrator' ||
                    checkDefaultUser()
                  "
                  autocomplete="new-username"
                  @input="$v.form.username.$touch()"
                />
                <div
                  class="form-help-text"
                  data-test-id="modalUser-text-usernameRules"
                >
                  {{ $t('pageUserManagement.modal.cannotStartWithANumber')
                  }}<br />
                  {{
                    $t(
                      'pageUserManagement.modal.noSpecialCharactersExceptUnderscore',
                    )
                  }}
                </div>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalUser-text-usernameInvalid"
                >
                  <template v-if="!$v.form.username.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-else-if="!$v.form.username.maxLength">
                    {{
                      $t('global.form.lengthMustBeBetween', { min: 1, max: 16 })
                    }}
                  </template>
                  <template v-else-if="!$v.form.username.pattern">
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Password Configuration Section -->
        <div class="modal-section">
          <div class="section-header">
            <icon-password class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalUser-header-passwordConfiguration"
              >{{ $t('pageUserManagement.modal.passwordConfiguration') }}</span
            >
          </div>

          <div class="section-content">
            <!-- Change Password Checkbox (for edit mode) -->
            <div v-if="!newUser" class="checkbox-row">
              <b-form-checkbox
                id="changePassword"
                v-model="form.changePassword"
                data-test-id="modalUser-checkbox-changePassword"
                class="change-password-checkbox"
                :disabled="isCheckboxDisabled(form)"
              >
                {{ $t('pageUserManagement.modal.changePassword') }}
              </b-form-checkbox>
            </div>

            <!-- Password Fields Row -->
            <div class="two-column-row">
              <!-- User Password -->
              <div class="form-column">
                <label
                  for="password"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-userPassword"
                >
                  <span>{{ $t('pageUserManagement.modal.userPassword') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.userPasswordHelp')"
                    data-test-id="modalUser-icon-userPasswordHelp"
                    class="ml-1"
                  />
                </label>
                <div class="password-input-wrapper">
                  <input-password-toggle
                    data-test-id="modalUser-container-password"
                  >
                    <b-form-input
                      id="password"
                      v-model="form.password"
                      type="password"
                      size="sm"
                      data-test-id="userManagement-input-password"
                      :state="getValidationState($v.form.password)"
                      :disabled="!newUser && !form.changePassword"
                      autocomplete="new-password"
                      @input="$v.form.password.$touch()"
                    />
                  </input-password-toggle>
                </div>
                <div
                  class="form-help-text"
                  data-test-id="modalUser-text-passwordLength"
                >
                  {{
                    $t('pageUserManagement.modal.passwordMustBeBetween', {
                      min: passwordRequirements.minLength,
                      max: passwordRequirements.maxLength,
                    })
                  }}
                </div>
                <b-form-invalid-feedback
                  :state="getValidationState($v.form.password)"
                  role="alert"
                  data-test-id="modalUser-text-passwordInvalid"
                >
                  <template v-if="!$v.form.password.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-else-if="
                      !$v.form.password.minLength || !$v.form.password.maxLength
                    "
                  >
                    {{
                      $t('pageUserManagement.modal.passwordMustBeBetween', {
                        min: passwordRequirements.minLength,
                        max: passwordRequirements.maxLength,
                      })
                    }}
                  </template>
                  <template v-else-if="!$v.form.password.pattern">
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- Confirm User Password -->
              <div class="form-column">
                <label
                  for="password-confirmation"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-confirmUserPassword"
                >
                  <span>{{
                    $t('pageUserManagement.modal.confirmUserPassword')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageUserManagement.modal.confirmUserPasswordHelp')
                    "
                    data-test-id="modalUser-icon-confirmUserPasswordHelp"
                    class="ml-1"
                  />
                </label>
                <div class="password-input-wrapper">
                  <input-password-toggle
                    data-test-id="modalUser-container-passwordConfirmation"
                  >
                    <b-form-input
                      id="password-confirmation"
                      v-model="form.passwordConfirmation"
                      type="password"
                      size="sm"
                      data-test-id="userManagement-input-passwordConfirmation"
                      :state="getValidationState($v.form.passwordConfirmation)"
                      :disabled="!newUser && !form.changePassword"
                      autocomplete="new-password"
                      @input="$v.form.passwordConfirmation.$touch()"
                    />
                  </input-password-toggle>
                </div>
                <b-form-invalid-feedback
                  :state="getValidationState($v.form.passwordConfirmation)"
                  role="alert"
                  data-test-id="modalUser-text-passwordConfirmationInvalid"
                >
                  <template v-if="!$v.form.passwordConfirmation.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-else-if="
                      !$v.form.passwordConfirmation.minLength ||
                      !$v.form.passwordConfirmation.maxLength
                    "
                  >
                    {{
                      $t('pageUserManagement.modal.passwordMustBeBetween', {
                        min: passwordRequirements.minLength,
                        max: passwordRequirements.maxLength,
                      })
                    }}
                  </template>
                  <template
                    v-else-if="!$v.form.passwordConfirmation.sameAsPassword"
                  >
                    {{ $t('pageUserManagement.modal.passwordsDoNotMatch') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Email Row -->
            <div class="single-column-row">
              <div class="form-column">
                <label
                  for="email"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-email"
                >
                  <span>{{ $t('pageUserManagement.modal.email') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.emailHelp')"
                    data-test-id="modalUser-icon-emailHelp"
                    class="ml-1"
                  />
                </label>
                <b-form-input
                  id="email"
                  v-model="form.email"
                  type="email"
                  data-test-id="userManagement-input-email"
                  aria-describedby="email-help-block"
                  :state="getValidationState($v.form.email)"
                  autocomplete="email"
                  @input="$v.form.email.$touch()"
                />
                <div
                  class="form-help-text"
                  data-test-id="modalUser-text-emailOptional"
                >
                  {{ $t('pageUserManagement.modal.emailOptional') }}
                </div>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalUser-text-emailInvalid"
                >
                  <template v-if="!$v.form.email.email">
                    {{ $t('pageUserManagement.modal.invalidEmailFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- User Settings Section -->
        <div class="modal-section">
          <div class="section-header">
            <icon-settings class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalUser-header-userSettings"
              >{{ $t('pageUserManagement.modal.userSettings') }}</span
            >
          </div>

          <div class="section-content">
            <!-- Settings Row -->
            <div class="three-column-row settings-row">
              <!-- Password Change Required -->
              <div class="form-column">
                <label
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-passwordChangeRequired"
                >
                  <span>{{
                    $t('pageUserManagement.modal.passwordChangeRequired')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageUserManagement.modal.passwordChangeRequiredHelp')
                    "
                    data-test-id="modalUser-icon-passwordChangeRequiredHelp"
                    class="ml-1"
                  />
                </label>
                <div
                  class="radio-group-inline"
                  data-test-id="modalUser-radioGroup-passwordChangeRequired"
                >
                  <b-form-radio
                    v-model="form.PasswordChangeRequired"
                    name="password-change-status"
                    :value="true"
                    class="radio-option-inline"
                    data-test-id="userManagement-radioButton-passwordChangeRequiredEnabled"
                    :disabled="
                      checkDefaultUser() || globalPrivilege !== 'Administrator'
                    "
                    @input="$v.form.PasswordChangeRequired.$touch()"
                  >
                    {{ $t('global.status.enabled') }}
                  </b-form-radio>
                  <b-form-radio
                    v-model="form.PasswordChangeRequired"
                    name="password-change-status"
                    :value="false"
                    class="radio-option-inline"
                    data-test-id="userManagement-radioButton-passwordChangeRequiredDisabled"
                    :disabled="
                      checkDefaultUser() || globalPrivilege !== 'Administrator'
                    "
                    @input="$v.form.PasswordChangeRequired.$touch()"
                  >
                    {{ $t('global.status.disabled') }}
                  </b-form-radio>
                </div>
              </div>

              <!-- VMedia Access -->
              <div
                v-if="!isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')"
                class="form-column"
              >
                <label
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-vmediaAccess"
                >
                  <span>{{ $t('pageUserManagement.modal.vmediaAccess') }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.vmediaAccessHelp')"
                    data-test-id="modalUser-icon-vmediaAccessHelp"
                    class="ml-1"
                  />
                </label>
                <div
                  class="radio-group-inline"
                  data-test-id="modalUser-radioGroup-vmediaAccess"
                >
                  <b-form-radio
                    v-model="form.vmediaAccess"
                    name="vmedia-access"
                    :value="true"
                    class="radio-option-inline"
                    data-test-id="userManagement-vmediaAccess-statusEnabled"
                    :disabled="
                      checkDefaultUser() || globalPrivilege !== 'Administrator'
                    "
                    @input="$v.form.vmediaAccess.$touch()"
                  >
                    {{ $t('global.status.enabled') }}
                  </b-form-radio>
                  <b-form-radio
                    v-model="form.vmediaAccess"
                    name="vmedia-access"
                    :value="false"
                    class="radio-option-inline"
                    data-test-id="userManagement-vmediaAccess-statusDisabled"
                    :disabled="
                      checkDefaultUser() || globalPrivilege !== 'Administrator'
                    "
                    @input="$v.form.vmediaAccess.$touch()"
                  >
                    {{ $t('global.status.disabled') }}
                  </b-form-radio>
                </div>
              </div>

              <!-- Enable SNMP User -->
              <div class="form-column">
                <label
                  class="form-label d-flex align-items-center"
                  data-test-id="modalUser-label-snmpUserEnable"
                >
                  <span>{{
                    $t('pageUserManagement.modal.snmpUserEnable')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.snmpUserEnableHelp')"
                    data-test-id="modalUser-icon-snmpUserEnableHelp"
                    class="ml-1"
                  />
                </label>
                <div
                  class="radio-group-inline"
                  data-test-id="modalUser-radioGroup-snmpUserEnable"
                >
                  <b-form-radio
                    v-model="form.snmpUserEnable"
                    name="snmp-user-enable"
                    :value="true"
                    class="radio-option-inline"
                    data-test-id="userManagement-radioButton-snmpUserEnable"
                    :disabled="
                      checkDefaultUser() || globalPrivilege !== 'Administrator'
                    "
                    @input="$v.form.snmpUserEnable.$touch()"
                  >
                    {{ $t('global.status.enabled') }}
                  </b-form-radio>
                  <b-form-radio
                    v-model="form.snmpUserEnable"
                    name="snmp-user-enable"
                    :value="false"
                    class="radio-option-inline"
                    data-test-id="userManagement-radioButton-snmpUserDisable"
                    :disabled="
                      checkDefaultUser() || globalPrivilege !== 'Administrator'
                    "
                    @input="$v.form.snmpUserEnable.$touch()"
                  >
                    {{ $t('global.status.disabled') }}
                  </b-form-radio>
                </div>
              </div>
            </div>

            <!-- SNMP Configuration (conditional) -->
            <div v-if="form.snmpUserEnable" class="snmp-config-section">
              <div class="three-column-row">
                <!-- Encryption -->
                <div class="form-column">
                  <label
                    for="encryption"
                    class="form-label d-flex align-items-center"
                    data-test-id="modalUser-label-encryption"
                  >
                    <span>{{ $t('pageUserManagement.modal.encryption') }}</span>
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageUserManagement.modal.encryptionHelp')"
                      data-test-id="modalUser-icon-encryptionHelp"
                      class="ml-1"
                    />
                  </label>
                  <b-form-select
                    id="encryption"
                    v-model="form.encryption"
                    :options="encryptionType"
                    size="sm"
                    data-test-id="userManagement-input-encryption"
                    :state="getValidationState($v.form.encryption)"
                    :disabled="globalPrivilege !== 'Administrator'"
                    @input="$v.form.encryption.$touch()"
                  >
                    <template #first>
                      <b-form-select-option :value="null" disabled>
                        {{ $t('global.form.selectAnOption') }}
                      </b-form-select-option>
                    </template>
                  </b-form-select>
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="modalUser-text-encryptionInvalid"
                  >
                    <template v-if="!$v.form.encryption.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>

                <!-- Algorithm -->
                <div class="form-column">
                  <label
                    for="algorithm"
                    class="form-label d-flex align-items-center"
                    data-test-id="modalUser-label-algorithm"
                  >
                    <span>{{ $t('pageUserManagement.modal.algorithm') }}</span>
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageUserManagement.modal.algorithmHelp')"
                      data-test-id="modalUser-icon-algorithmHelp"
                      class="ml-1"
                    />
                  </label>
                  <b-form-select
                    id="algorithm"
                    v-model="form.algorithm"
                    :options="algorithmType"
                    size="sm"
                    data-test-id="userManagement-input-algorithm"
                    :state="getValidationState($v.form.algorithm)"
                    :disabled="globalPrivilege !== 'Administrator'"
                    @input="$v.form.algorithm.$touch()"
                  >
                    <template #first>
                      <b-form-select-option :value="null" disabled>
                        {{ $t('global.form.selectAnOption') }}
                      </b-form-select-option>
                    </template>
                  </b-form-select>
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="modalUser-text-algorithmInvalid"
                  >
                    <template v-if="!$v.form.algorithm.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>

                <!-- Read/Write Permission -->
                <div class="form-column">
                  <label
                    for="readWritePermission"
                    class="form-label d-flex align-items-center"
                    data-test-id="modalUser-label-readWritePermission"
                  >
                    <span>{{
                      $t('pageUserManagement.modal.readWritePermission')
                    }}</span>
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="
                        $t('pageUserManagement.modal.readWritePermissionHelp')
                      "
                      data-test-id="modalUser-icon-readWritePermissionHelp"
                      class="ml-1"
                    />
                  </label>
                  <b-form-select
                    id="readWritePermission"
                    v-model="form.readWritePermission"
                    :options="readWritePermissionType"
                    size="sm"
                    data-test-id="userManagement-input-readWritePermission"
                    :state="getValidationState($v.form.readWritePermission)"
                    :disabled="globalPrivilege !== 'Administrator'"
                    @input="$v.form.readWritePermission.$touch()"
                  >
                  </b-form-select>
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="modalUser-text-readWritePermissionInvalid"
                  >
                    <template v-if="!$v.form.readWritePermission.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Channel Privileges Section -->
        <div
          v-if="networkChannelList && networkChannelList.length"
          class="modal-section"
        >
          <div class="section-header">
            <icon-lock class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalUser-header-channelPrivileges"
              >{{ $t('pageUserManagement.modal.channelPrivileges') }}</span
            >
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageUserManagement.modal.channelPrivilegesHelp')"
              data-test-id="modalUser-icon-channelPrivilegesHelp"
              class="ml-1"
            />
          </div>

          <div class="section-content">
            <div class="channel-privileges-grid">
              <div
                v-for="(channelListAccess, index) in networkChannelList"
                :key="index"
                class="channel-privilege-item"
              >
                <div class="d-flex align-items-center mb-2">
                  <b-form-checkbox
                    :id="'channelAccess' + index"
                    v-model="form.channelAccess[index]"
                    :data-test-id="`modalUser-checkbox-index-${index}`"
                    :disabled="
                      (!newUser && checkDefaultUser()) ||
                      globalPrivilege !== 'Administrator'
                    "
                    class="channel-checkbox"
                  >
                    {{ $t('pageUserManagement.modal.privilege') }}
                    ({{ $t('pageUserManagement.modal.channel') }}
                    {{ channelListAccess.ChannelId }})
                  </b-form-checkbox>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageUserManagement.modal.channelPrivilegeHelp')"
                    :data-test-id="`modalUser-icon-channelPrivilegeHelp-${index}`"
                    class="ml-1"
                  />
                </div>
                <b-form-select
                  :id="'channelList_' + index"
                  v-model="form.channelList[index]"
                  :options="privilegeTypes"
                  size="sm"
                  :state="
                    $v.form.channelList.$each &&
                    $v.form.channelList.$each[index]
                      ? getValidationState($v.form.channelList.$each[index])
                      : null
                  "
                  :data-test-id="`userManagement-select-channelList-${index}`"
                  :disabled="
                    (!newUser && checkDefaultUser()) ||
                    globalPrivilege !== 'Administrator'
                  "
                  class="channel-privilege-select"
                  @input="
                    $v.form.channelList.$each &&
                    $v.form.channelList.$each[index]
                      ? $v.form.channelList.$each[index].$touch()
                      : ''
                  "
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>
                      {{ $t('global.form.selectAnOption') }}
                    </b-form-select-option>
                  </template>
                </b-form-select>
                <b-form-invalid-feedback
                  role="alert"
                  :data-test-id="`modalUser-text-channelListInvalid-${index}`"
                >
                  <template
                    v-if="
                      $v.form.channelList.$each &&
                      $v.form.channelList.$each[index] &&
                      !$v.form.channelList.$each[index].required
                    "
                  >
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>
      </div>
    </b-form>

    <template #modal-footer="{ cancel }">
      <div class="redesigned-modal-footer">
        <b-button
          variant="secondary"
          data-test-id="userManagement-button-cancel"
          @click="cancel()"
        >
          <icon-cancel />
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          form="form-user"
          data-test-id="userManagement-button-submit"
          type="submit"
          variant="primary"
          :disabled="isSubmitDisabled"
          @click="onOk"
        >
          <template v-if="newUser">
            <icon-add />
            {{ $t('pageUserManagement.addUser') }}
          </template>
          <template v-else>
            <icon-save />
            {{ $t('global.action.save') }}
          </template>
        </b-button>
      </div>
    </template>
  </b-modal>
</template>

<script>
import { BIconQuestionCircle } from 'bootstrap-vue';
import {
  required,
  maxLength,
  minLength,
  sameAs,
  email,
  helpers,
  requiredIf,
} from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import Alert from '@/components/Global/Alert';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
import IconInformation from '@carbon/icons-vue/es/information/20';
import IconPassword from '@carbon/icons-vue/es/password/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconLock from '@carbon/icons-vue/es/locked/20';

export default {
  components: {
    Alert,
    InputPasswordToggle,
    IconSave,
    IconCancel,
    IconAdd,
    IconInformation,
    IconPassword,
    IconSettings,
    IconLock,
    BIconQuestionCircle,
  },
  mixins: [VuelidateMixin, BVToastMixin, FeatureMixin],
  props: {
    user: {
      type: Object,
      default: null,
    },
    passwordRequirements: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      showHelp: false,
      originalUsername: '',
      form: {
        status: true,
        username: '',
        privilege: null,
        password: '',
        passwordConfirmation: '',
        email: '',
        manualUnlock: false,
        PasswordChangeRequired: false,
        vmediaAccess: true,
        changePassword: false,
        snmpUserEnable: false,
        encryption: null,
        algorithm: null,
        readWritePermission: 'ReadOnly',
        channelList: [],
        channelAccess: [],
      },
      disabled: this.$store.getters['global/username'],
      globalPrivilege: this.$store.getters['global/userPrivilege'],
      encryptionType: [{ value: 'AES', text: 'AES' }],
      algorithmType: [
        {
          value: 'SHA-384',
          text: this.$tc('pageUserManagement.modal.authProtocolsha384'),
        },
        {
          value: 'SHA-512',
          text: this.$tc('pageUserManagement.modal.authProtocolsha512'),
        },
      ],
      readWritePermissionType: [
        {
          value: 'ReadOnly',
          text: this.$t('pageUserManagement.modal.readOnly'),
        },
        {
          value: 'ReadWrite',
          text: this.$t('pageUserManagement.modal.readWrite'),
        },
      ],
      channelPrivilegesList: [],
      accountTypes: [
        'HostConsole',
        'IPMI',
        'VirtualMedia',
        'Redfish',
        'WebUI',
        'ManagerConsole',
        'SNMP',
      ],
    };
  },
  computed: {
    newUser() {
      return this.user ? false : true;
    },
    isSubmitDisabled() {
      if (this.globalPrivilege === 'Administrator') return false;
      const currentUser = this.$store.getters['global/username'];
      if (this.newUser || this.originalUsername !== currentUser) return true;
      const originalEmail = this.user.Oem?.Ami?.SMTP?.SMTPMailId || '';
      return (
        this.form.email === originalEmail &&
        !(this.form.changePassword && this.form.password)
      );
    },
    accountSettings() {
      return this.$store.getters['userManagement/accountSettings'];
    },
    manualUnlockPolicy() {
      return !this.accountSettings.accountLockoutDuration;
    },
    privilegeTypes() {
      return this.$store.getters['userManagement/accountRoles'];
    },
    changePasswordFieldStyle() {
      return !this.newUser ? { transform: 'translateY(-4px)' } : {};
    },
    passwordInputFieldStyle() {
      return this.newUser ? { marginTop: '29px' } : {};
    },
    networkChannelList() {
      return this.$store.getters['policies/getChannelList'];
    },
    defaultChannelList() {
      return this.$store.getters['policies/getDefaultChannelList'];
    },
    dynamicAccountTypes() {
      const baseTypes = [
        'HostConsole',
        'IPMI',
        'Redfish',
        'WebUI',
        'ManagerConsole',
        'SNMP',
      ];
      if (this.form.vmediaAccess) {
        return [...baseTypes, 'VirtualMedia'];
      } else {
        return baseTypes;
      }
    },
  },
  watch: {
    user: function (value) {
      if (value === null) return;
      this.originalUsername = value.username;
      this.form.username = value.username;
      this.form.status = value.Enabled;
      this.form.privilege = value.privilege;
      this.form.PasswordChangeRequired = value.PasswordChangeRequired;
      this.form.vmediaAccess = value.AccountTypes
        ? value.AccountTypes.includes('VirtualMedia')
        : true;
      this.form.snmpUserEnable = value.Oem.Ami.SNMP.SNMPAccessEnableStatus;
      this.form.algorithm = value.Oem.Ami.SNMP.Algorithm
        ? value.Oem.Ami.SNMP.Algorithm
        : null;
      this.form.encryption = value.Oem.Ami.SNMP.Encryption
        ? value.Oem.Ami.SNMP.Encryption
        : null;
      this.form.readWritePermission = value.Oem.Ami.SNMP.Access
        ? value.Oem.Ami.SNMP.Access
        : null;
      this.form.channelAccess = [];
      this.form.channelList = [];
      this.form.email = value.Oem?.Ami?.SMTP?.SMTPMailId || '';
      value?.Oem?.Ami?.ChannelPrivileges?.forEach((channelPrivilege) => {
        this.form.channelList.push(channelPrivilege.ChannelPrivilege);
        this.form.channelAccess.push(channelPrivilege.ChannelAccess);
      });
    },
    'form.snmpUserEnable': function (newValue) {
      this.form.changePassword =
        !this.newUser &&
        this.user.snmpUserEnabled == 'Disabled' &&
        newValue === true;
    },
    networkChannelList: {
      immediate: true,
      handler() {
        // Initialize arrays with the correct length when channel list changes
        this.form.channelAccess = new Array(
          this.networkChannelList.length,
        ).fill(false);
        this.form.channelList = new Array(this.networkChannelList.length).fill(
          'ReadOnly',
        );
      },
    },
  },
  validations() {
    return {
      form: {
        status: {
          required,
        },
        vmediaAccess: {
          required,
        },
        username: {
          required,
          maxLength: maxLength(16),
          pattern: helpers.regex('pattern', /^[a-zA-Z_][a-zA-Z_0-9]*$/),
        },
        privilege: {},
        password: {
          required: requiredIf(function () {
            return (
              (this.requirePassword() && this.form.changePassword) ||
              this.newUser
            );
          }),
          minLength: minLength(8),
          maxLength: maxLength(20),
          pattern: function (pw) {
            return this.form.changePassword
              ? this.passwordValidation(pw)
              : true;
          },
        },
        passwordConfirmation: {
          required: requiredIf(function () {
            return (
              (this.requirePassword() && this.form.changePassword) ||
              this.newUser
            );
          }),
          minLength: minLength(8),
          maxLength: maxLength(20),
          sameAsPassword: sameAs('password'),
        },
        email: {
          email: email,
        },
        manualUnlock: {},
        PasswordChangeRequired: {
          required,
        },
        snmpUserEnable: {
          required,
        },
        encryption: {
          required: requiredIf(function () {
            return this.form.snmpUserEnable;
          }),
        },
        algorithm: {
          required: requiredIf(function () {
            return this.form.snmpUserEnable;
          }),
        },
        readWritePermission: {
          required: requiredIf(function () {
            return this.form.snmpUserEnable;
          }),
        },
        channelList: {
          $each: {
            required,
          },
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      if (this.isSubmitDisabled) return;
      let userData = {};

      // Validate channel list only if channels are enabled
      this.channelPrivilegesList = [];
      this.dynamicAccountTypes.indexOf('HostConsole') == -1
        ? this.dynamicAccountTypes.push('HostConsole')
        : this.dynamicAccountTypes;
      this.dynamicAccountTypes.indexOf('ManagerConsole') == -1
        ? this.dynamicAccountTypes.push('ManagerConsole')
        : this.dynamicAccountTypes;
      for (let i = 0; i < this.form.channelList.length; i++) {
        const channelAccessValue = this.form.channelAccess[i] || false; // Default to false if value not avaiable
        const privilegeValue = this.form.channelList[i];
        const networkChannelNumber = this.networkChannelList[i];
        let channelPrivilegesAccess = {
          ChannelId: networkChannelNumber,
          ChannelPrivilege: privilegeValue,
          ChannelAccess: channelAccessValue,
        };
        if (
          this.defaultChannelList.ChannelId === networkChannelNumber.ChannelId
        ) {
          userData.RoleId = privilegeValue;
        }

        if (
          this.defaultChannelList.ChannelId ===
            networkChannelNumber.ChannelId &&
          privilegeValue !== 'Administrator'
        ) {
          const hostConsoleIndex =
            this.dynamicAccountTypes.indexOf('HostConsole');
          if (hostConsoleIndex > -1) {
            this.dynamicAccountTypes.splice(hostConsoleIndex, 1);
          }
          const managerConsoleIndex =
            this.dynamicAccountTypes.indexOf('ManagerConsole');
          if (managerConsoleIndex > -1) {
            this.dynamicAccountTypes.splice(managerConsoleIndex, 1);
          }
        }
        this.channelPrivilegesList.push(channelPrivilegesAccess);
        userData.channelPrivileges = this.channelPrivilegesList;
      }

      if (this.newUser) {
        this.$v.$touch();
        if (this.$v.$invalid || this.privilegeValidation()) return;
        userData.username = this.form.username;
        userData.status = this.form.status;
        userData.privilege = this.form.privilege;
        userData.PasswordChangeRequired = this.form.PasswordChangeRequired;
        userData.accountTypes = this.dynamicAccountTypes;
        userData.password = this.form.password;
        userData.email = this.form.email;
        userData.snmpUserEnable = this.form.snmpUserEnable;
        userData.encryption = this.form.encryption ? this.form.encryption : '';
        userData.algorithm = this.form.algorithm ? this.form.algorithm : '';
        userData.readWritePermission = this.form.readWritePermission
          ? this.form.readWritePermission
          : '';
      } else {
        this.$v.$touch();
        if (this.$v.$invalid || this.privilegeValidation()) return;
        userData.originalUsername = this.originalUsername;
        if (this.$v.form.status.$dirty) {
          userData.status = this.form.status;
        }
        if (this.$v.form.username.$dirty) {
          userData.username = this.form.username;
        }
        if (this.$v.form.privilege.$dirty) {
          userData.privilege = this.form.privilege;
        }
        if (this.$v.form.PasswordChangeRequired.$dirty) {
          userData.PasswordChangeRequired = this.form.PasswordChangeRequired;
        }
        if (this.$v.form.vmediaAccess.$dirty) {
          userData.accountTypes = this.dynamicAccountTypes;
        }
        if (this.form.changePassword && this.$v.form.password.$dirty) {
          userData.password = this.form.password;
        }
        if (this.form.email || this.form.email === '') {
          userData.email = this.form.email;
        }
        if (this.$v.form.snmpUserEnable.$dirty) {
          userData.snmpUserEnable = this.form.snmpUserEnable;
        }
        if (this.form.snmpUserEnable === false) {
          userData.encryption = '';
          userData.algorithm = '';
          userData.readWritePermission = '';
        } else {
          if (this.$v.form.encryption.$dirty) {
            userData.encryption = this.form.encryption
              ? this.form.encryption
              : '';
          }
          if (this.$v.form.algorithm.$dirty) {
            userData.algorithm = this.form.algorithm ? this.form.algorithm : '';
          }
          if (this.$v.form.readWritePermission.$dirty) {
            userData.readWritePermission = this.form.readWritePermission
              ? this.form.readWritePermission
              : '';
          }
        }
        if (Object.entries(userData).length === 1) {
          this.closeModal();
          return;
        }
      }
      this.$emit('ok', { isNewUser: this.newUser, userData });
      this.closeModal();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    checkDefaultUser() {
      return this.form.username === 'root' || this.form.username === 'admin';
    },
    resetForm() {
      this.form.originalUsername = '';
      this.form.status = true;
      this.form.username = '';
      this.form.privilege = null;
      this.form.PasswordChangeRequired = false;
      this.form.vmediaAccess = true;
      this.form.password = '';
      this.form.passwordConfirmation = '';
      this.form.email = '';
      this.form.changePassword = false;
      this.form.snmpUserEnable = false;
      this.form.encryption = null;
      this.form.algorithm = null;
      this.form.readWritePermission = 'ReadOnly';
      const channelCount = this.networkChannelList?.length || 0;
      this.form.channelList = new Array(channelCount).fill('ReadOnly');
      this.form.channelAccess = new Array(channelCount).fill(false);
      this.$v.$reset();
      this.$emit('hidden');
    },
    requirePassword() {
      if (this.newUser) return true;
      if (this.$v.form.password.$dirty) return true;
      if (this.$v.form.passwordConfirmation.$dirty) return true;
      return false;
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
    passwordValidation(val) {
      if (!/^(?=.*[\w\d]).+/gi.test(val)) {
        return false;
      }
      return true;
    },
    accountUnLock() {
      let userData = {};
      userData.originalUsername = this.originalUsername;
      userData.locked = false;
      this.$store
        .dispatch('userManagement/updateUser', userData)
        .then((success) => this.successToast(success))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.closeModal());
    },
    isCheckboxDisabled(form) {
      const snmpFields = ['encryption', 'algorithm', 'readWritePermission'];
      return (
        !this.newUser &&
        this.user.snmpUserEnabled === 'Disabled' &&
        form.snmpUserEnable === true &&
        snmpFields.some((field) => this.user[field] === 'NA')
      );
    },
    privilegeValidation() {
      var flag = false;
      this.networkChannelList.forEach((access, index) => {
        if (
          access &&
          this.$v.form.channelList.$each &&
          this.$v.form.channelList.$each[index]
        ) {
          this.$v.form.channelList.$each[index].$touch();
          if (this.$v.form.channelList.$each[index].$invalid) {
            flag = true;
            return flag;
          }
        }
      });

      if (flag) {
        return flag;
      }
      return flag;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './UserManagement.scss';
</style>
