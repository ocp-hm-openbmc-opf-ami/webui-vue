<template>
  <b-modal
    id="modal-add-firewall"
    ref="modal"
    size="lg"
    modal-class="firewall-modal redesigned"
    no-close-on-backdrop
    data-test-id="modalAddFirewallRules-modal"
    @ok="onOk"
    @hidden="resetForm"
  >
    <template #modal-title>
      <div
        class="modal-title-container d-flex align-items-center"
        data-test-id="modalAddFirewallRules-header-modal"
      >
        <icon-add class="modal-title-icon mr-2" />
        <span data-test-id="modalAddFirewallRules-title-addFirewallSettings">{{
          $t('pageFireWall.firewallSettings.modal.addFirewallSettings')
        }}</span>
        <b-icon-question-circle
          v-b-tooltip.click
          data-test-id="modalAddFirewallRules-icon-helpToggle"
          :title="
            $t('pageFireWall.firewallSettings.modal.helpToggle') ||
            'Configure firewall rule settings'
          "
          class="help-toggle-icon ml-2"
          style="cursor: pointer; vertical-align: middle"
          @click.stop="showHelp = !showHelp"
        />
      </div>
    </template>

    <b-form
      id="form-addFirewallRules"
      data-test-id="modalAddFirewallRules-form"
      :class="{ 'show-validation': isSaveAttempted }"
      @submit.prevent="handleSubmit"
    >
      <div class="redesigned-modal-container">
        <!-- Basic Settings Section -->
        <div
          class="modal-section"
          data-test-id="modalAddFirewallRules-section-basicSettings"
        >
          <div
            class="section-header"
            data-test-id="modalAddFirewallRules-header-basicSettings"
          >
            <icon-settings class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalAddFirewallRules-title-basicSettings"
              >Basic Settings</span
            >
          </div>

          <div class="section-content">
            <!-- Protocol and Target Row -->
            <div class="two-column-row">
              <!-- Protocol -->
              <div class="form-column">
                <label
                  for="protocol"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-protocol"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.protocol')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-protocolHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.protocolHelp') ||
                      'Select the network protocol for this rule'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-network />
                    </b-input-group-text>
                  </template>
                  <b-form-select
                    id="protocol"
                    v-model="form.protocol"
                    :options="protocolOptions"
                    :class="{ 'placeholder-select': !form.protocol }"
                    data-test-id="protocol-option"
                    :state="getValidationState($v.form.protocol)"
                  >
                    <template #first>
                      <b-form-select-option
                        :value="valuedefault"
                        disabled
                        data-test-id="modalAddFirewallRules-option-protocolDefault"
                      >
                        {{ $t('global.form.selectAnOption') }}
                      </b-form-select-option>
                    </template>
                  </b-form-select>
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-protocolInvalid"
                >
                  <template v-if="!$v.form.protocol.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- Target -->
              <div class="form-column">
                <label
                  for="target"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-target"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.target')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-targetHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.targetHelp') ||
                      'Choose the action to take when this rule matches'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-target />
                    </b-input-group-text>
                  </template>
                  <b-form-select
                    id="target"
                    v-model="form.target"
                    :options="targetOptions"
                    :class="{ 'placeholder-select': !form.target }"
                    data-test-id="target-option"
                    :state="getValidationState($v.form.target)"
                  >
                    <template #first>
                      <b-form-select-option
                        :value="valuedefault"
                        disabled
                        data-test-id="modalAddFirewallRules-option-targetDefault"
                      >
                        {{ $t('global.form.selectAnOption') }}
                      </b-form-select-option>
                    </template>
                  </b-form-select>
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-targetInvalid"
                >
                  <template v-if="!$v.form.target.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- Port Range Row -->
            <div class="two-column-row">
              <!-- Port Start -->
              <div class="form-column">
                <label
                  for="portStart"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-portStart"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.portStart')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-portStartHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.portStartHelp') ||
                      'Starting port number (1-65535)'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-port />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="portStart"
                    v-model="form.portStart"
                    type="text"
                    placeholder="e.g. 80"
                    data-test-id="port-input-portStart"
                    :state="getValidationState($v.form.portStart)"
                    :disabled="
                      form.protocol == 'ALL' || form.protocol == 'ICMP'
                    "
                    @input="$v.form.portStart.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-portStartInvalid"
                >
                  <template v-if="!$v.form.portStart.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-if="!$v.form.portStart.pattern">
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- Port End -->
              <div class="form-column">
                <label
                  for="portEnd"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-portEnd"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.portEnd')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-portEndHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.portEndHelp') ||
                      'Ending port number (optional, for range)'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-port />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="portEnd"
                    v-model="form.portEnd"
                    type="text"
                    placeholder="e.g. 8080"
                    data-test-id="port-input-portEnd"
                    :state="getValidationState($v.form.portEnd)"
                    :disabled="
                      form.protocol == 'ALL' || form.protocol == 'ICMP'
                    "
                    @input="$v.form.portEnd.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-portEndInvalid"
                >
                  <template v-if="!$v.form.portEnd.pattern">
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Network Configuration Section -->
        <div
          class="modal-section"
          data-test-id="modalAddFirewallRules-section-networkConfiguration"
        >
          <div
            class="section-header"
            data-test-id="modalAddFirewallRules-header-networkConfiguration"
          >
            <icon-network-interface class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalAddFirewallRules-title-networkConfiguration"
              >Network Configuration</span
            >
          </div>

          <div class="section-content">
            <!-- IP Version and MAC Address Row -->
            <div class="two-column-row">
              <!-- IP Version -->
              <div class="form-column">
                <label
                  for="ipVersion"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-ipVersion"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.ipVersion')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-ipVersionHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.ipVersionHelp') ||
                      'Select IP version for this rule'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-ip />
                    </b-input-group-text>
                  </template>
                  <b-form-select
                    id="ipVersion"
                    v-model="form.ipVersion"
                    :options="ipVersionOptions"
                    :class="{ 'placeholder-select': !form.ipVersion }"
                    data-test-id="ipVersion-option"
                    :state="getValidationState($v.form.ipVersion)"
                  >
                    <template #first>
                      <b-form-select-option
                        :value="valuedefault"
                        disabled
                        data-test-id="modalAddFirewallRules-option-ipVersionDefault"
                      >
                        {{ $t('global.form.selectAnOption') }}
                      </b-form-select-option>
                    </template>
                  </b-form-select>
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-ipVersionInvalid"
                >
                  <template v-if="!$v.form.ipVersion.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- MAC Address -->
              <div class="form-column">
                <label
                  for="sourceMacAddress"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-sourceMacAddress"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.sourceMacAddress')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-macAddressHelp"
                    :title="
                      $t(
                        'pageFireWall.firewallSettings.modal.macAddressHelp',
                      ) || 'Source MAC address (optional)'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-network-card />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="sourceMacAddress"
                    v-model="form.sourceMacAddress"
                    type="text"
                    placeholder="e.g. 00:11:22:33:44:55"
                    data-test-id="mac-input-sourceMacAddress"
                    :state="getValidationState($v.form.sourceMacAddress)"
                    @input="$v.form.sourceMacAddress.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-sourceMacAddressInvalid"
                >
                  <template v-if="!$v.form.sourceMacAddress.pattern">
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- IP Range Row -->
            <div class="two-column-row">
              <!-- IP Start -->
              <div class="form-column">
                <label
                  for="ipStart"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-ipStart"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.ipStart')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-ipStartHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.ipStartHelp') ||
                      'Starting IP address'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-ip />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="ipStart"
                    v-model="form.ipStart"
                    type="text"
                    placeholder="e.g. 192.168.1.1"
                    data-test-id="ip-input-ipStart"
                    :state="getValidationState($v.form.ipStart)"
                    :disabled="form.ipVersion != '' && form.ipVersion == 'BOTH'"
                    @input="$v.form.ipStart.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-ipStartInvalid"
                >
                  <template v-if="!$v.form.ipStart.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="$v.form.ipStart.required && !$v.form.ipStart.pattern"
                  >
                    {{
                      $t('pageFireWall.firewallSettings.modal.invalidIPAddress')
                    }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- IP End -->
              <div class="form-column">
                <label
                  for="ipEnd"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-ipEnd"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.ipEnd')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-ipEndHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.ipEndHelp') ||
                      'Ending IP address (optional, for range)'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-ip />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="ipEnd"
                    v-model="form.ipEnd"
                    type="text"
                    placeholder="e.g. 192.168.1.100"
                    data-test-id="ip-input-ipEnd"
                    :state="getValidationState($v.form.ipEnd)"
                    :disabled="form.ipVersion != '' && form.ipVersion == 'BOTH'"
                    @input="$v.form.ipEnd.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-ipEndInvalid"
                >
                  <template v-if="!$v.form.ipEnd.pattern">
                    {{
                      $t('pageFireWall.firewallSettings.modal.invalidIPAddress')
                    }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>

        <!-- Time Schedule Section -->
        <div
          class="modal-section time-schedule-section"
          data-test-id="modalAddFirewallRules-section-timeSchedule"
        >
          <div
            class="section-header"
            data-test-id="modalAddFirewallRules-header-timeSchedule"
          >
            <icon-time class="section-icon" />
            <span
              class="section-title"
              data-test-id="modalAddFirewallRules-title-timeSchedule"
              >Time Schedule</span
            >
          </div>

          <div class="section-content">
            <!-- Start Date and Time Row -->
            <div class="two-column-row">
              <!-- Start Date -->
              <div class="form-column">
                <label
                  for="startDate"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-startDate"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.startDate')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-startDateHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.startDateHelp') ||
                      'Rule activation start date'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm" class="date-picker-group">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-calendar />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="startDate"
                    v-model="form.startDate"
                    :state="getValidationState($v.form.startDate)"
                    data-test-id="dateTime-input-startDate"
                    @blur="$v.form.startDate.$touch()"
                  />
                  <b-form-datepicker
                    v-model="form.startDate"
                    class="btn-datepicker"
                    data-test-id="modalAddFirewallRules-datepicker-startDate"
                    button-only
                    right
                    :min="minStartDate"
                    :max="form.endDate"
                    :hide-header="true"
                    :locale="locale"
                    :label-help="
                      $t('global.calendar.useCursorKeysToNavigateCalendarDates')
                    "
                    :title="$t('global.calendar.selectDate')"
                    button-variant="link"
                    aria-controls="startDate"
                  >
                    <template #nav-prev-decade>
                      <b-icon-chevron-bar-left
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-prevDecade"
                      />
                    </template>
                    <template #nav-prev-year>
                      <b-icon-chevron-double-left
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-prevYear"
                      />
                    </template>
                    <template #nav-prev-month>
                      <b-icon-chevron-left
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-prevMonth"
                      />
                    </template>
                    <template #nav-this-month>
                      <b-icon-circle-fill
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-currentMonth"
                      />
                    </template>
                    <template #nav-next-month>
                      <b-icon-chevron-left
                        shift-v="0.5"
                        flip-h
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-nextMonth"
                      />
                    </template>
                    <template #nav-next-year>
                      <b-icon-chevron-double-left
                        shift-v="0.5"
                        flip-h
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-nextYear"
                      />
                    </template>
                    <template #nav-next-decade>
                      <b-icon-chevron-bar-left
                        shift-v="0.5"
                        flip-h
                        data-test-id="modalAddFirewallRules-datepicker-startDate-calendarNav-nextDecade"
                      />
                    </template>
                    <template #button-content>
                      <span
                        data-test-id="modalAddFirewallRules-datepicker-startDate-button-toggle"
                      >
                        <icon-calendar />
                        <span class="sr-only">
                          {{ $t('global.calendar.selectDate') }}
                        </span>
                      </span>
                    </template>
                  </b-form-datepicker>
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-startDateInvalid"
                >
                  <template v-if="!$v.form.startDate.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.form.startDate.required && !$v.form.startDate.minDate
                    "
                  >
                    {{
                      $t(
                        'pageFireWall.firewallSettings.modal.firewallStartDateValidation',
                      )
                    }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- Start Time -->
              <div class="form-column">
                <label
                  for="startTime"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-startTime"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.startTime')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-startTimeHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.startTimeHelp') ||
                      'Rule activation start time (24-hour format)'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-time />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="startTime"
                    v-model="form.startTime"
                    placeholder="HH:MM"
                    :state="getValidationState($v.form.startTime)"
                    data-test-id="dateTime-input-startTime"
                    @blur="$v.form.startTime.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-startTimeInvalid"
                >
                  <template v-if="!$v.form.startTime.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="
                      $v.form.startTime.required && !$v.form.startTime.minTime
                    "
                  >
                    {{
                      $t(
                        'pageFireWall.firewallSettings.modal.firewallStartTimeValidation',
                      )
                    }}
                  </template>
                  <template
                    v-if="
                      $v.form.startTime.required &&
                      $v.form.startTime.minTime &&
                      !$v.form.startTime.pattern
                    "
                  >
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>

            <!-- End Date and Time Row -->
            <div class="two-column-row">
              <!-- End Date -->
              <div class="form-column">
                <label
                  for="endDate"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-endDate"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.endDate')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-endDateHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.endDateHelp') ||
                      'Rule deactivation end date'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm" class="date-picker-group">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-calendar />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="endDate"
                    v-model="form.endDate"
                    :state="getValidationState($v.form.endDate)"
                    data-test-id="dateTime-input-endDate"
                    @blur="$v.form.endDate.$touch()"
                  />
                  <b-form-datepicker
                    v-model="form.endDate"
                    class="btn-datepicker"
                    data-test-id="modalAddFirewallRules-datepicker-endDate"
                    button-only
                    right
                    :min="minEndDate"
                    :hide-header="true"
                    :locale="locale"
                    :label-help="
                      $t('global.calendar.useCursorKeysToNavigateCalendarDates')
                    "
                    :title="$t('global.calendar.selectDate')"
                    button-variant="link"
                    aria-controls="endDate"
                  >
                    <template #nav-prev-decade>
                      <b-icon-chevron-bar-left
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-prevDecade"
                      />
                    </template>
                    <template #nav-prev-year>
                      <b-icon-chevron-double-left
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-prevYear"
                      />
                    </template>
                    <template #nav-prev-month>
                      <b-icon-chevron-left
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-prevMonth"
                      />
                    </template>
                    <template #nav-this-month>
                      <b-icon-circle-fill
                        shift-v="0.5"
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-currentMonth"
                      />
                    </template>
                    <template #nav-next-month>
                      <b-icon-chevron-left
                        shift-v="0.5"
                        flip-h
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-nextMonth"
                      />
                    </template>
                    <template #nav-next-year>
                      <b-icon-chevron-double-left
                        shift-v="0.5"
                        flip-h
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-nextYear"
                      />
                    </template>
                    <template #nav-next-decade>
                      <b-icon-chevron-bar-left
                        shift-v="0.5"
                        flip-h
                        data-test-id="modalAddFirewallRules-datepicker-endDate-calendarNav-nextDecade"
                      />
                    </template>
                    <template #button-content>
                      <span
                        data-test-id="modalAddFirewallRules-datepicker-endDate-button-toggle"
                      >
                        <icon-calendar />
                        <span class="sr-only">
                          {{ $t('global.calendar.selectDate') }}
                        </span>
                      </span>
                    </template>
                  </b-form-datepicker>
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-endDateInvalid"
                >
                  <template v-if="!$v.form.endDate.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="$v.form.endDate.required && !$v.form.endDate.minDate"
                  >
                    {{
                      $t(
                        'pageFireWall.firewallSettings.modal.endDateCanNotBeLessThanStartDate',
                      )
                    }}
                  </template>
                </b-form-invalid-feedback>
              </div>

              <!-- End Time -->
              <div class="form-column">
                <label
                  for="endTime"
                  class="form-label d-flex align-items-center"
                  data-test-id="modalAddFirewallRules-label-endTime"
                >
                  <span>{{
                    $t('pageFireWall.firewallSettings.modal.endTime')
                  }}</span>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddFirewallRules-icon-endTimeHelp"
                    :title="
                      $t('pageFireWall.firewallSettings.modal.endTimeHelp') ||
                      'Rule deactivation end time (24-hour format)'
                    "
                    class="ml-1"
                  />
                </label>
                <b-input-group size="sm">
                  <template #prepend>
                    <b-input-group-text>
                      <icon-time />
                    </b-input-group-text>
                  </template>
                  <b-form-input
                    id="endTime"
                    v-model="form.endTime"
                    placeholder="HH:MM"
                    :state="getValidationState($v.form.endTime)"
                    data-test-id="dateTime-input-endTime"
                    @blur="$v.form.endTime.$touch()"
                  />
                </b-input-group>
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="modalAddFirewallRules-text-endTimeInvalid"
                >
                  <template v-if="!$v.form.endTime.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-if="$v.form.endTime.required && !$v.form.endTime.minTime"
                  >
                    {{
                      $t(
                        'pageFireWall.firewallSettings.modal.endTimeCanNotBeEqualToStartTime',
                      )
                    }}
                  </template>
                  <template
                    v-if="
                      $v.form.endTime.required &&
                      $v.form.endTime.minTime &&
                      !$v.form.endTime.pattern
                    "
                  >
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </div>
        </div>
      </div>
    </b-form>

    <template #modal-footer="{ cancel }">
      <div
        class="modal-footer-enhanced"
        data-test-id="modalAddFirewallRules-container-footer"
      >
        <b-button
          data-test-id="modalAddFirewallRules-button-cancel"
          variant="secondary"
          class="cancel-btn"
          @click="cancel()"
        >
          <icon-cancel class="btn-icon" />
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          data-test-id="modalAddFirewallRules-button-submit"
          form="form-addFirewallRules"
          type="submit"
          variant="primary"
          class="save-btn"
          @click="onOk"
        >
          <icon-add class="btn-icon" />
          {{ $t('global.action.add') }}
        </b-button>
      </div>
    </template>
  </b-modal>
</template>

<script>
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconCalendar from '@carbon/icons-vue/es/calendar/20';
import { required, requiredIf, helpers } from 'vuelidate/lib/validators';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconNetwork from '@carbon/icons-vue/es/wifi/20';
import IconTarget from '@carbon/icons-vue/es/filter/20';
import IconPort from '@carbon/icons-vue/es/network--2/20';
import IconNetworkInterface from '@carbon/icons-vue/es/network--1/20';
import IconIp from '@carbon/icons-vue/es/network--3/20';
import IconNetworkCard from '@carbon/icons-vue/es/network--4/20';
import IconTime from '@carbon/icons-vue/es/time/20';

const isoTimeRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;

export default {
  components: {
    IconCalendar,
    IconAdd,
    IconCancel,
    IconSettings,
    IconNetwork,
    IconTarget,
    IconPort,
    IconNetworkInterface,
    IconIp,
    IconNetworkCard,
    IconTime,
  },
  mixins: [VuelidateMixin],
  props: {
    modalSuccess: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      locale: this.$store.getters['global/languagePreference'],
      showHelp: false,
      valuedefault: '',
      form: {
        ipEnd: '',
        ipStart: '',
        portEnd: '',
        portStart: '',
        sourceMacAddress: '',
        protocol: '',
        startTime: '',
        startDate: '',
        endTime: '',
        endDate: '',
        target: '',
        ipVersion: '',
      },
      protocolOptions: [
        {
          text: this.$t('pageFireWall.firewallSettings.modal.tcp'),
          value: 'TCP',
        },
        {
          text: this.$t('pageFireWall.firewallSettings.modal.udp'),
          value: 'UDP',
        },
        {
          text: this.$t('pageFireWall.firewallSettings.modal.ICMP'),
          value: 'ICMP',
        },
        {
          text: this.$t('pageFireWall.firewallSettings.modal.all'),
          value: 'ALL',
        },
      ],
      targetOptions: [
        {
          text: this.$t('pageFireWall.firewallSettings.modal.accept'),
          value: 'ACCEPT',
        },
        {
          text: this.$t('pageFireWall.firewallSettings.modal.drop'),
          value: 'DROP',
        },
      ],
      ipVersionOptions: [
        {
          text: this.$t('pageFireWall.firewallSettings.modal.ipv4'),
          value: 'IPv4',
        },
        {
          text: this.$t('pageFireWall.firewallSettings.modal.ipv6'),
          value: 'IPv6',
        },
        {
          text: this.$t('pageFireWall.firewallSettings.modal.both'),
          value: 'BOTH',
        },
      ],
      value: '',
      context: null,
      isSaveAttempted: false,
    };
  },
  computed: {
    bmcDateTime() {
      return this.$store.getters['global/bmcDateTime'];
    },
    minStartDate() {
      const today = new Date().toISOString().slice(0, 10);
      const bmcDate = this.bmcDateTime ? this.bmcDateTime.slice(0, 10) : today;
      return bmcDate > today ? bmcDate : today;
    },
    minEndDate() {
      return this.form.startDate ? this.form.startDate : this.minStartDate;
    },
  },
  watch: {
    modalSuccess: function (value) {
      if (value === true) {
        this.closeModal();
      }
    },
  },
  validations() {
    return {
      form: {
        target: {
          required,
        },
        protocol: {
          required,
        },
        ipStart: {
          required: requiredIf(function (form) {
            if (form.ipEnd != '') {
              return true;
            }
          }),
          pattern: function (val) {
            return this.ipStartValidation(val);
          },
        },
        ipEnd: {
          pattern: function (val) {
            return this.ipEndValidation(val);
          },
        },
        portStart: {
          required: requiredIf(function (form) {
            if (form.portEnd != '') {
              return true;
            }
          }),
          pattern: function (val) {
            return this.portStartValidation(val);
          },
        },
        portEnd: {
          pattern: function (val) {
            return this.portEndValidation(val);
          },
        },
        sourceMacAddress: {
          pattern: function (val) {
            return this.sourceMacAddressValidation(val);
          },
        },
        startTime: {
          required: requiredIf(function (form) {
            if (form.endTime != '' || form.startDate != '') {
              return true;
            }
          }),
          minTime: () => {
            const time = this.bmcDateTime?.slice(11, 16);
            if (this.bmcDateTime?.slice(0, 10) === this.form.startDate) {
              return time < this.form.startTime;
            } else {
              return true;
            }
          },
          pattern: helpers.regex('pattern', isoTimeRegex),
        },
        endTime: {
          required: requiredIf(function (form) {
            if (form.startTime != '') {
              return true;
            }
          }),
          minTime: () => {
            if (
              this.form.startTime != '' &&
              this.form.endTime != '' &&
              this.form.startTime >= this.form.endTime &&
              this.form.endDate == this.form.startDate
            ) {
              return this.form.endTime > this.form.startTime;
            } else {
              return true;
            }
          },
          pattern: helpers.regex('pattern', isoTimeRegex),
        },
        startDate: {
          required: requiredIf(function (form) {
            if (form.endDate != '' || form.startTime != '') {
              return true;
            }
          }),
          minDate: () => {
            if (!this.form.startDate) return true;

            const dateObj = new Date(this.form.startDate);
            if (isNaN(dateObj.getTime())) return false;

            const formattedDate = dateObj.toISOString().slice(0, 10);
            if (formattedDate !== this.form.startDate) return false;

            let date = this.bmcDateTime?.slice(0, 10);
            if (this.form.startDate < this.bmcDateTime?.slice(0, 10)) {
              return date < this.form.startDate;
            } else {
              return true;
            }
          },
        },
        endDate: {
          required: requiredIf(function (form) {
            if (form.startDate != '') {
              return true;
            }
          }),
          minDate: () => {
            if (this.form.startDate != '' && this.form.endDate != '') {
              return (
                new Date(this.form.endDate) >= new Date(this.form.startDate)
              );
            } else {
              return true;
            }
          },
        },
        ipVersion: {
          required,
        },
      },
    };
  },
  methods: {
    getValidationState(model) {
      if (!this.isSaveAttempted) return null;
      const { $dirty, $error } = model;
      return $dirty ? !$error : null;
    },
    resetForm() {
      this.$emit('closeAddModal', false);
      this.form.ipEnd = '';
      this.form.ipStart = '';
      this.form.portEnd = '';
      this.form.portStart = '';
      this.form.sourceMacAddress = '';
      this.form.protocol = '';
      this.form.startTime = '';
      this.form.startDate = '';
      this.form.endTime = '';
      this.form.endDate = '';
      this.form.target = '';
      this.form.ipVersion = '';
      this.isSaveAttempted = false;
      this.$v.$reset();
    },
    onOk() {
      if (this.form.startDate || this.form.endDate) {
        this.$store
          .dispatch('global/getBmcTime')
          .then(() => {
            this.addNewFirewallRules();
          })
          .catch(({ message }) => this.errorToast(message));
      } else {
        this.addNewFirewallRules();
      }
    },
    addNewFirewallRules() {
      this.isSaveAttempted = true;
      this.$v.$touch();
      if (this.$v.$invalid) return;
      let startdateval = '',
        enddateval = '';
      let addallrules = {};
      let addrules = {};
      if (this.form.startDate != '') {
        startdateval = this.getUtcDate(
          this.form.startDate,
          this.form.startTime,
        );
        enddateval = this.getUtcDate(this.form.endDate, this.form.endTime);
      }
      if (
        this.form.portStart != '' &&
        (this.form.protocol === 'TCP' || this.form.protocol === 'UDP')
      ) {
        if (this.form.portStart != '') {
          addrules.StartPort = parseInt(this.form.portStart);
        }
        if (this.form.portEnd != '') {
          addrules.EndPort = parseInt(this.form.portEnd);
        }
      }

      if (this.form.protocol != '') {
        addrules.Protocol = this.form.protocol;
      }
      if (this.form.target != '') {
        addrules.Target = this.form.target;
      }
      if (
        this.form.ipVersion != '' &&
        this.form.ipVersion != 'BOTH' &&
        this.form.ipStart != ''
      ) {
        addrules.StartSourceIPAddress = this.form.ipStart;
      }
      if (
        this.form.ipVersion != '' &&
        this.form.ipVersion != 'BOTH' &&
        this.form.ipEnd != ''
      ) {
        addrules.EndSourceIPAddress = this.form.ipEnd;
      }
      if (this.form.sourceMacAddress != '') {
        addrules.SourceMACAddress = this.form.sourceMacAddress;
      }
      if (startdateval != '') {
        addrules.StartTime =
          startdateval != '' ? startdateval.toISOString().substring(0, 19) : '';
      }
      if (enddateval != '') {
        addrules.EndTime =
          enddateval != '' ? enddateval.toISOString().substring(0, 19) : '';
      }
      if (this.form.ipVersion != '') {
        addrules.IPVersion = this.form.ipVersion;
      }

      Object.assign(addallrules, addrules);
      this.$emit('addNewRulesOk', addallrules);
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
        this.resetForm();
      });
    },
    ipStartValidation(value) {
      if (!value || value.length === 0) {
        return true; // Return true for empty input (not invalid)
      }
      const isIPv4 = this.ipv4Regex(value);
      const isIPv6 = this.ipv6Regex(value);

      if (!isIPv4 && !isIPv6) {
        return false;
      } else if (
        this.form.ipVersion != '' &&
        this.form.ipVersion == 'IPv6' &&
        !isIPv6
      ) {
        return false;
      } else if (
        this.form.ipVersion != '' &&
        this.form.ipVersion == 'IPv4' &&
        !isIPv4
      ) {
        return false;
      }
      if (
        (!/((^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$)|(^((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?$))/.test(
          value,
        ) ||
          /^localhost$|^127(?:\.[0-9]+){0,2}\.[0-9]+$|^(?:0*\\:)*?:?0*1$/.test(
            value,
          ) ||
          String(value).charAt(0) == '0' ||
          '#255.255.255.0#0.24.56.4#255.255.255.255#'.indexOf(
            '#' + value + '#',
          ) > -1 ||
          value.trim() == '::') &&
        !/^(?=.{1,254}$)((?=[a-z0-9-]{1 ,63}\.)(xn--+)?[a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,63}$/i.test(
          value,
        ) &&
        this.form.ipVersion != '' &&
        this.form.ipVersion != 'BOTH'
      ) {
        return false;
      } else {
        return true;
      }
    },
    ipEndValidation(value) {
      // Only validate if there's input (length > 0)
      if (!value || value.length === 0) {
        return true; // Return true for empty input (not invalid)
      }

      const isIPv4 = this.ipv4Regex(value);
      const isIPv6 = this.ipv6Regex(value);

      if (!isIPv4 && !isIPv6) {
        return false;
      } else if (
        this.form.ipVersion != '' &&
        this.form.ipVersion == 'IPv6' &&
        !isIPv6
      ) {
        return false;
      } else if (
        this.form.ipVersion != '' &&
        this.form.ipVersion == 'IPv4' &&
        !isIPv4
      ) {
        return false;
      }

      // Only compare if start IP exists and is valid
      if (this.form.ipStart && this.form.ipStart.length > 0) {
        try {
          const startIPNum = this.ipToNumber(this.form.ipStart);
          const endIPNum = this.ipToNumber(value);

          // Additional check for same IP version
          if (
            (isIPv4 && this.form.ipStart.includes(':')) ||
            (isIPv6 && this.form.ipStart.includes('.'))
          ) {
            return false;
          }

          return this.compareIPArrays(startIPNum, endIPNum);
        } catch (error) {
          return false;
        }
      }

      return true; // If no start IP to compare against, just validate format
    },

    ipToNumber(ip) {
      if (ip.includes('.')) {
        return ip.split('.').map(Number);
      } else {
        let parts = ip.split(':');
        let missingSections = 8 - parts.filter(Boolean).length;
        let expanded = [];
        for (let part of parts) {
          if (part === '') {
            for (let i = 0; i <= missingSections; i++) expanded.push('0000');
          } else {
            expanded.push(part.padStart(4, '0'));
          }
        }

        let bytes = expanded
          .map((hex) => parseInt(hex, 16))
          .reduce(
            (acc, part) => acc.concat([(part >> 8) & 0xff, part & 0xff]),
            [],
          );

        return bytes;
      }
    },

    compareIPArrays(ip1, ip2) {
      for (let i = 0; i < Math.max(ip1.length, ip2.length); i++) {
        const byte1 = ip1[i] || 0;
        const byte2 = ip2[i] || 0;
        if (byte1 !== byte2) {
          return byte1 < byte2;
        }
      }
      return true;
    },
    portStartValidation(value) {
      if (
        (value.length != '' &&
          !(parseInt(value) > 0 && parseInt(value) <= 65535)) ||
        parseInt(value) == 80 ||
        !/^[0-9]*$/.test(value)
      ) {
        return false;
      } else {
        return true;
      }
    },
    portEndValidation(value) {
      if (
        value.length != '' &&
        (!(parseInt(value) > 0 && parseInt(value) <= 65535) ||
          parseInt(value) < parseInt(this.form.portStart) ||
          value == 80 ||
          !/^[0-9]*$/.test(value))
      ) {
        return false;
      } else {
        return true;
      }
    },
    sourceMacAddressValidation(value) {
      if (
        value.length != '' &&
        !/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})*$/.test(value)
      ) {
        return false;
      } else {
        return true;
      }
    },
    getUtcDate(date, time) {
      // Split user input string values to create
      // a UTC Date object
      const datesArray = date.split('-');
      const timeArray = time.split(':');
      let utcDate = Date.UTC(
        datesArray[0], // User input year
        //UTC expects zero-index month value 0-11 (January-December)
        //for reference https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC#Parameters
        parseInt(datesArray[1]) - 1, // User input month
        datesArray[2], // User input day
        timeArray[0], // User input hour
        timeArray[1], // User input minute
      );
      return new Date(utcDate);
    },
  },
};
</script>
<style lang="scss" scoped>
// Firewall Modal Redesigned Styles
.firewall-modal {
  .modal-dialog {
    border: none;
    border-radius: 12px;
    overflow: visible;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);

    .modal-content {
      border-radius: 12px;
      border: none;

      .modal-header {
        background: linear-gradient(135deg, #416f89 0%, #3b5d6b 100%);
        color: white;
        border-bottom: none;
        padding: 1.5rem 2rem;
        border-radius: 12px 12px 0 0;

        .modal-title-container {
          font-size: 1.25rem;
          font-weight: 600;

          .modal-title-icon {
            width: 24px;
            height: 24px;
            flex-shrink: 0;
          }

          .help-toggle-icon {
            color: rgba(255, 255, 255, 0.8);
            font-size: 1.1rem;
            transition: color 0.2s ease;

            &:hover {
              color: white;
            }
          }
        }

        .close {
          color: white;
          opacity: 0.8;
          text-shadow: none;
          font-size: 1.5rem;

          &:hover {
            opacity: 1;
          }
        }
      }

      .modal-body {
        padding: 1rem;
        background: #f8f9fa;
        min-height: 400px;

        .redesigned-modal-container {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
      }

      .modal-footer {
        border-top: 1px solid #e0e7ec;
        background: white;
        padding: 1rem 2rem;
        border-radius: 0 0 12px 12px;

        .modal-footer-enhanced {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          width: 100%;

          .btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 0.5rem 1.5rem;
            font-weight: 500;
            border-radius: 8px;
            transition: all 0.2s ease;

            .btn-icon {
              width: 16px;
              height: 16px;
            }
          }

          .cancel-btn {
            background-color: #6c757d;
            border-color: #6c757d;
            color: white;

            &:hover {
              background-color: #5a6268;
              border-color: #5a6268;
            }
          }

          .save-btn {
            background: linear-gradient(135deg, #416f89 0%, #3b5d6b 100%);
            border: none;
            color: white;

            &:hover {
              background: linear-gradient(135deg, #365a6f 0%, #325058 100%);
            }
          }
        }
      }
    }
  }

  // Section Styling
  .modal-section {
    background: white;
    border-bottom: 1px solid #e0e7ec;
    border-radius: 8px;
    margin-bottom: 8px;
    overflow: hidden;

    &:last-child {
      border-bottom: none;
      margin-bottom: 0;
    }

    .section-header {
      display: flex;
      align-items: center;
      padding: 1rem 1.5rem 0.75rem;
      background: linear-gradient(135deg, #416f89 0%, #3b5d6b 100%);
      color: white;
      font-weight: 600;
      font-size: 1rem;
      border-radius: 8px 8px 0 0;

      .section-icon {
        width: 18px;
        height: 18px;
        margin-right: 10px;
        flex-shrink: 0;
      }

      .section-title {
        font-size: 1rem;
        font-weight: 600;
      }
    }

    .section-content {
      padding: 1.25rem 1.5rem;
      background: white;
      border-radius: 0 0 8px 8px;
    }
  }

  .modal-section.time-schedule-section {
    overflow: visible;

    .section-content {
      overflow: visible;
    }
  }

  // Form Layout
  .two-column-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    margin-bottom: 1.5rem;

    &:last-child {
      margin-bottom: 0;
    }

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }

  .form-column {
    display: flex;
    flex-direction: column;
  }

  // Form Elements
  .form-label {
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 4px;

    .fa-question-circle {
      color: #6c757d;
      font-size: 0.85rem;
      cursor: help;
    }
  }

  .input-group {
    border-radius: 6px;
    overflow: hidden;

    .input-group-text {
      background: linear-gradient(135deg, #416f89 0%, #3b5d6b 100%);
      border-color: #416f89;
      color: white;
      border-right: none;
      padding: 0.5rem 0.75rem;
      border-radius: 6px 0 0 6px;

      svg {
        width: 16px;
        height: 16px;
      }
    }

    .form-control {
      border-color: #d1d7dc;
      border-left: none;
      padding: 0.5rem 0.75rem;
      font-size: 0.9rem;
      transition: all 0.2s ease;
      border-radius: 0 6px 6px 0;

      &:focus {
        border-color: #416f89;
        box-shadow: 0 0 0 0.2rem rgba(65, 111, 137, 0.25);
      }

      &.is-valid {
        border-color: #28a745;

        &:focus {
          border-color: #28a745;
          box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
        }
      }

      &.is-invalid {
        border-color: #dc3545;

        &:focus {
          border-color: #dc3545;
          box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
        }
      }
    }

    .custom-select {
      border-color: #d1d7dc;
      border-left: none;
      height: calc(2.25rem + 2px);
      min-height: calc(2.25rem + 2px);
      line-height: 1.5;
      padding: 0.5rem 2rem 0.5rem 0.75rem;
      background-position: right 0.75rem center;
      font-size: 0.9rem;
      color: #212529;
      transition: all 0.2s ease;
      border-radius: 0 6px 6px 0;

      &.placeholder-select {
        color: #8a8f98;
      }

      option {
        color: #212529;
      }

      &:focus {
        border-color: #416f89;
        box-shadow: 0 0 0 0.2rem rgba(65, 111, 137, 0.25);
      }

      &.is-valid {
        border-color: #28a745;

        &:focus {
          border-color: #28a745;
          box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
        }
      }

      &.is-invalid {
        border-color: #dc3545;

        &:focus {
          border-color: #dc3545;
          box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
        }
      }
    }
  }

  .date-picker-group {
    overflow: visible;
    position: relative;

    .btn-datepicker {
      position: relative;
      z-index: 3;
    }

    :deep(.dropdown-menu) {
      z-index: 1100;
    }
  }

  // Date picker styling
  .btn-datepicker {
    .btn {
      background: linear-gradient(135deg, #416f89 0%, #3b5d6b 100%);
      border-color: #416f89;
      color: white;
      padding: 0.5rem 0.75rem;
      border-left: none;
      border-radius: 0 6px 6px 0;

      &:hover {
        background: linear-gradient(135deg, #365a6f 0%, #325058 100%);
        border-color: #365a6f;
      }

      svg {
        width: 16px;
        height: 16px;
      }
    }
  }

  // Validation feedback
  .invalid-feedback {
    display: none;
    font-size: 0.8rem;
    color: #dc3545;
    margin-top: 0.25rem;
  }

  .show-validation {
    .invalid-feedback {
      display: block;
    }
  }

  // Responsive adjustments
  @media (max-width: 992px) {
    .modal-dialog {
      margin: 1rem;
      max-width: calc(100% - 2rem);
    }
  }

  @media (max-width: 768px) {
    .modal-header .modal-title-container {
      font-size: 1.1rem;

      .modal-title-icon {
        width: 20px;
        height: 20px;
      }
    }

    .section-header {
      padding: 1rem 1.5rem 0.75rem;
      font-size: 1rem;

      .section-icon {
        width: 18px;
        height: 18px;
        margin-right: 10px;
      }
    }

    .section-content {
      padding: 1rem 1.5rem;
    }

    .modal-footer .modal-footer-enhanced {
      flex-direction: column;

      .btn {
        width: 100%;
        justify-content: center;
      }
    }
  }

  @media (max-width: 576px) {
    .modal-header,
    .section-content,
    .modal-footer {
      padding-left: 1rem;
      padding-right: 1rem;
    }

    .section-header {
      padding: 0.75rem 1rem 0.5rem;
      font-size: 0.95rem;
    }

    .form-label {
      font-size: 0.85rem;
    }

    .input-group {
      .input-group-text,
      .form-control,
      .custom-select {
        padding: 0.4rem 0.6rem;
        font-size: 0.85rem;
      }
    }

    .form-row {
      .form-column {
        margin-bottom: 1rem;
      }
    }

    .input-group-text svg {
      width: 16px;
      height: 16px;
    }

    .form-label {
      font-size: 0.9rem;
      margin-bottom: 0.375rem !important;
    }
  }
}
</style>
