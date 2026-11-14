<template>
  <div class="video-trigger-container">
    <div
      class="video-trigger-card"
      data-test-id="videoTriggerSettings-card-video"
    >
      <div class="video-trigger-card-header">
        <h3
          class="video-trigger-card-title"
          data-test-id="videoTriggerSettings-text-title"
        >
          <icon-settings />
          {{ $t('pageVideo.video') }}
        </h3>
      </div>
      <div class="video-trigger-card-body">
        <div class="trigger-settings-grid">
          <div class="row">
            <!-- Fan State Changed -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-fanStateChanged"
                >
                  {{ $t('pageVideo.videoTriggerSettings.fanStateChanged') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.fanStateChangedHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-fanStateChangedHelp"
                  />
                </label>
                <b-form-checkbox
                  id="fanStateChanged"
                  v-model="videoTriggerEvent.fanstatechanged"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-fanStateChanged"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.fanstatechanged"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-fanStateChangedEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-fanStateChangedDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Watchdog Timer -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-watchdogTimer"
                >
                  {{ $t('pageVideo.videoTriggerSettings.watchdogTimer') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.watchdogTimerHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-watchdogTimerHelp"
                  />
                </label>
                <b-form-checkbox
                  id="watchdogTimer"
                  v-model="videoTriggerEvent.watchdogTimer"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-watchdogTimer"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.watchdogTimer"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-watchdogTimerEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-watchdogTimerDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Chassis Power On -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-chassisPowerOn"
                >
                  {{ $t('pageVideo.videoTriggerSettings.chassisPowerOn') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.chassisPowerOnHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-chassisPowerOnHelp"
                  />
                </label>
                <b-form-checkbox
                  id="chassisPowerOn"
                  v-model="videoTriggerEvent.chassisPowerOn"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-chassisPowerOn"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.chassisPowerOn"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-chassisPowerOnEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-chassisPowerOnDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Chassis Power Off -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-chassisPowerOff"
                >
                  {{ $t('pageVideo.videoTriggerSettings.chassisPowerOff') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.chassisPowerOffHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-chassisPowerOffHelp"
                  />
                </label>
                <b-form-checkbox
                  id="chassisPowerOff"
                  v-model="videoTriggerEvent.chassisPowerOff"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-chassisPowerOff"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.chassisPowerOff"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-chassisPowerOffEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-chassisPowerOffDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Chassis Reset -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-chassisReset"
                >
                  {{ $t('pageVideo.videoTriggerSettings.chassisReset') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.chassisResetHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-chassisResetHelp"
                  />
                </label>
                <b-form-checkbox
                  id="chassisReset"
                  v-model="videoTriggerEvent.chassisReset"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-chassisReset"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.chassisReset"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-chassisResetEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-chassisResetDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- LPC Reset -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-lpcReset"
                >
                  {{ $t('pageVideo.videoTriggerSettings.LPCReset') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageVideo.videoTriggerSettings.LPCResetHelp')"
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-lpcResetHelp"
                  />
                </label>
                <b-form-checkbox
                  id="lpcReset"
                  v-model="videoTriggerEvent.lPCReset"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-lpcReset"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.lPCReset"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-lpcResetEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-lpcResetDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Date and Time Event -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-dateAndTime"
                >
                  {{ $t('pageVideo.videoTriggerSettings.dateAndTime') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.dateAndTimeHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-dateAndTimeHelp"
                  />
                </label>
                <b-form-checkbox
                  id="dateAndTime"
                  v-model="videoTriggerEvent.dateandTime"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-dateAndTime"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.dateandTime"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-dateAndTimeEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-dateAndTimeDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Critical Events -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-critical"
                >
                  {{ $t('pageVideo.videoTriggerSettings.critical') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageVideo.videoTriggerSettings.criticalHelp')"
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-criticalHelp"
                  />
                </label>
                <b-form-checkbox
                  id="critical"
                  v-model="videoTriggerEvent.criticalTmpVolt"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-critical"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.criticalTmpVolt"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-criticalEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-criticalDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Non-Critical Events -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-nonCritical"
                >
                  {{ $t('pageVideo.videoTriggerSettings.nonCritical') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.nonCriticalHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-nonCriticalHelp"
                  />
                </label>
                <b-form-checkbox
                  id="nonCritical"
                  v-model="videoTriggerEvent.nonCriticalTmpVolt"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-nonCritical"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.nonCriticalTmpVolt"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-nonCriticalEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-nonCriticalDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Pre-Event Video Recordings -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-preEventVideoRecord"
                >
                  {{ $t('pageVideo.preEventVideoRecord') }}
                </label>
                <b-form-checkbox
                  id="preEventVideoRecord"
                  v-model="videoTriggerEvent.preEventVideoRec"
                  data-test-id="videoTriggerSettings-checkbox-preEventVideoRecord"
                  switch
                  class="form-check-switch"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.preEventVideoRec"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-preEventVideoRecordEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-preEventVideoRecordDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>

            <!-- Non-Recoverable Events -->
            <div class="col-lg-4">
              <div class="trigger-setting-item">
                <label
                  class="trigger-label d-flex align-items-center"
                  data-test-id="videoTriggerSettings-label-nonRecoverable"
                >
                  {{ $t('pageVideo.videoTriggerSettings.nonRecoverable') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="
                      $t('pageVideo.videoTriggerSettings.nonRecoverableHelp')
                    "
                    class="help-icon ml-2"
                    data-test-id="videoTriggerSettings-icon-nonRecoverableHelp"
                  />
                </label>
                <b-form-checkbox
                  id="nonRecoverable"
                  v-model="videoTriggerEvent.nonRecovTmpVolt"
                  switch
                  class="form-check-switch"
                  data-test-id="videoTrigger-checkbox-nonRecoverable"
                  :disabled="isButtonDisable"
                >
                  <span
                    v-if="videoTriggerEvent.nonRecovTmpVolt"
                    class="text-success font-weight-bold"
                    data-test-id="videoTriggerSettings-status-nonRecoverableEnabled"
                  >
                    {{ $t('global.status.enabled') }}
                  </span>
                  <span
                    v-else
                    class="text-muted"
                    data-test-id="videoTriggerSettings-status-nonRecoverableDisabled"
                  >
                    {{ $t('global.status.disabled') }}
                  </span>
                </b-form-checkbox>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="videoTriggerEvent.dateandTime"
          class="scheduled-trigger-section"
          data-test-id="videoTriggerSettings-section-scheduledTrigger"
        >
          <h4
            class="scheduled-trigger-title"
            data-test-id="videoTriggerSettings-header-scheduledTrigger"
          >
            <icon-calendar />
            {{ $t('pageVideo.videoTriggerSettings.scheduledTrigger') }}
          </h4>
          <div class="date-time-inputs">
            <div class="row">
              <div class="col-md-4">
                <b-form-group
                  :label="$t('pageVideo.videoTriggerSettings.startDate')"
                  label-for="startDate"
                  data-test-id="videoTriggerSettings-group-startDate"
                >
                  <template #label>
                    <span
                      class="d-flex align-items-center"
                      data-test-id="videoTriggerSettings-label-startDate"
                    >
                      {{ $t('pageVideo.videoTriggerSettings.startDate') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="
                          $t('pageVideo.videoTriggerSettings.startDateHelp')
                        "
                        class="help-icon ml-2"
                        data-test-id="videoTriggerSettings-icon-startDateHelp"
                      />
                    </span>
                  </template>
                  <b-input-group class="box-shadow-0">
                    <b-form-input
                      id="startDate"
                      v-model="videoTriggerEvent.Date"
                      data-test-id="dateTime-input-startDate"
                      class="form-control-with-button"
                      :state="getValidationState($v.videoTriggerEvent.Date)"
                      :disabled="isButtonDisable"
                    />
                    <b-form-invalid-feedback
                      role="alert"
                      data-test-id="videoTriggerSettings-text-startDateInvalid"
                    >
                      <template v-if="!$v.videoTriggerEvent.Date.required">
                        {{ $t('global.form.fieldRequired') }}
                      </template>
                      <template
                        v-if="
                          $v.videoTriggerEvent.Date.required &&
                          !$v.videoTriggerEvent.Date.minDate
                        "
                      >
                        {{
                          $t(
                            'pageVideo.videoTriggerSettings.startDateValidation',
                          )
                        }}
                      </template>
                      <template
                        v-if="
                          $v.videoTriggerEvent.Date.required &&
                          $v.videoTriggerEvent.Date.minDate &&
                          !$v.videoTriggerEvent.Date.pattern
                        "
                      >
                        {{ $t('global.form.invalidFormat') }}
                      </template>
                    </b-form-invalid-feedback>
                    <b-form-datepicker
                      v-model="videoTriggerEvent.Date"
                      class="btn-datepicker btn-icon-only"
                      data-test-id="videoTrigger-datepicker-startDate"
                      button-only
                      right
                      :min="firmwareDateTime"
                      :hide-header="true"
                      :locale="locale"
                      :label-help="
                        $t(
                          'global.calendar.useCursorKeysToNavigateCalendarDates',
                        )
                      "
                      :title="$t('global.calendar.selectDate')"
                      button-variant="link"
                      aria-controls="input-start-date"
                      :disabled="isButtonDisable"
                    >
                      <template #nav-prev-decade>
                        <b-icon-chevron-bar-left
                          shift-v="0.5"
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-prevDecade"
                        />
                      </template>
                      <template #nav-prev-year>
                        <b-icon-chevron-double-left
                          shift-v="0.5"
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-prevYear"
                        />
                      </template>
                      <template #nav-prev-month>
                        <b-icon-chevron-left
                          shift-v="0.5"
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-prevMonth"
                        />
                      </template>
                      <template #nav-this-month>
                        <b-icon-circle-fill
                          shift-v="0.5"
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-currentMonth"
                        />
                      </template>
                      <template #nav-next-month>
                        <b-icon-chevron-left
                          shift-v="0.5"
                          flip-h
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-nextMonth"
                        />
                      </template>
                      <template #nav-next-year>
                        <b-icon-chevron-double-left
                          shift-v="0.5"
                          flip-h
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-nextYear"
                        />
                      </template>
                      <template #nav-next-decade>
                        <b-icon-chevron-bar-left
                          shift-v="0.5"
                          flip-h
                          data-test-id="videoTrigger-datepicker-startDate-calendarNav-nextDecade"
                        />
                      </template>
                      <template #button-content>
                        <span
                          data-test-id="videoTrigger-datepicker-startDate-button-toggle"
                        >
                          <icon-calendar />
                          <span class="sr-only">
                            {{ $t('global.calendar.selectDate') }}
                          </span>
                        </span>
                      </template>
                    </b-form-datepicker>
                  </b-input-group>
                </b-form-group>
              </div>
              <div class="col-md-4">
                <b-form-group
                  :label="$t('pageVideo.videoTriggerSettings.time')"
                  label-for="startTime"
                  data-test-id="videoTriggerSettings-group-startTime"
                >
                  <template #label>
                    <span
                      class="d-flex align-items-center"
                      data-test-id="videoTriggerSettings-label-time"
                    >
                      {{ $t('pageVideo.videoTriggerSettings.time') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="$t('pageVideo.videoTriggerSettings.timeHelp')"
                        class="help-icon ml-2"
                        data-test-id="videoTriggerSettings-icon-timeHelp"
                      />
                    </span>
                  </template>
                  <b-form-input
                    id="startTime"
                    v-model="videoTriggerEvent.Time"
                    data-test-id="dateTime-input-startTime"
                    :state="getValidationState($v.videoTriggerEvent.Time)"
                    :disabled="isButtonDisable"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="videoTriggerSettings-text-startTimeInvalid"
                  >
                    <template v-if="!$v.videoTriggerEvent.Time.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.videoTriggerEvent.Time.required &&
                        !$v.videoTriggerEvent.Time.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                    <template
                      v-if="
                        $v.videoTriggerEvent.Time.required &&
                        $v.videoTriggerEvent.Time.pattern &&
                        !$v.videoTriggerEvent.Time.minTime
                      "
                    >
                      {{
                        $t('pageVideo.videoTriggerSettings.startTimeValidation')
                      }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <b-button
            data-test-id="videoTriggerSettings-button-resetVideoTriggerSettingsForm"
            variant="secondary"
            :disabled="isButtonDisable"
            @click="resetVideoTriggerSettingsForm"
          >
            {{ $t('global.action.cancel') }}
          </b-button>
          <b-button
            variant="primary"
            type="submit"
            :disabled="isButtonDisable"
            data-test-id="videoTrigger-button-saveSettings"
            @click="onOk"
          >
            <icon-save />
            {{ $t('global.action.save') }}
          </b-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconCalendar from '@carbon/icons-vue/es/calendar/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import { requiredIf, helpers } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';

const isoDateRegex = /^([12]\d{3})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const isoTimeRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/;

export default {
  name: 'VideoTriggerSettings',
  components: { IconCalendar, IconSave, IconSettings },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  props: {
    isButtonDisable: {
      required: true,
      type: Boolean,
      default: false,
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      locale: this.$store.getters['global/languagePreference'],
      videoTriggerEvent: {
        criticalTmpVolt: true,
        nonCriticalTmpVolt: true,
        nonRecovTmpVolt: true,
        fanstatechanged: true,
        watchdogTimer: true,
        chassisPowerOn: true,
        chassisPowerOff: true,
        chassisReset: true,
        lPCReset: true,
        preEventVideoRec: true,
        dateandTime: true,
        Date: '',
        Time: '',
      },
    };
  },
  computed: {
    ...mapState('autoVideo', ['autoVideoRecordFeature']),
    firmwareDateTime() {
      return this.$store.getters['firmware/getFirmwareBmcDateTime'];
    },
  },
  watch: {
    autoVideoRecordFeature() {
      this.initVideoTriggerSettings();
    },
  },
  validations() {
    return {
      videoTriggerEvent: {
        Date: {
          required: requiredIf(function () {
            if (this.videoTriggerEvent.dateandTime) {
              return true;
            }
          }),
          minDate: () => {
            let date = this.firmwareDateTime?.slice(0, 10);
            if (
              this.videoTriggerEvent.dateandTime &&
              this.videoTriggerEvent.Date < this.firmwareDateTime?.slice(0, 10)
            ) {
              return date < this.videoTriggerEvent.Date;
            } else {
              return true;
            }
          },
          pattern: helpers.regex('pattern', isoDateRegex),
        },
        Time: {
          required: requiredIf(function () {
            if (this.videoTriggerEvent.dateandTime) {
              return true;
            }
          }),
          minTime: () => {
            let time = this.firmwareDateTime?.slice(11, 19);
            if (
              this.videoTriggerEvent.dateandTime &&
              this.videoTriggerEvent.Date ===
                this.firmwareDateTime?.slice(0, 10)
            ) {
              return time < this.videoTriggerEvent.Time;
            } else {
              return true;
            }
          },
          pattern: helpers.regex('pattern', isoTimeRegex),
        },
      },
    };
  },
  created() {
    this.initVideoTriggerSettings();
  },
  methods: {
    initVideoTriggerSettings() {
      this.startLoader();
      this.$store
        .dispatch('autoVideo/getVideoTriggerSettings')
        .then(() => {
          const config =
            this.$store.getters['autoVideo/getVideoTriggerValues'] || {};
          this.videoTriggerEvent = {
            criticalTmpVolt:
              config.TriggerEvents.criticalTmpVolt == 0 ? false : true,
            nonCriticalTmpVolt:
              config.TriggerEvents.nonCriticalTmpVolt == 0 ? false : true,
            nonRecovTmpVolt:
              config.TriggerEvents.nonRecovTmpVolt == 0 ? false : true,
            fanstatechanged:
              config.TriggerEvents.fanstatechanged == 0 ? false : true,
            watchdogTimer:
              config.TriggerEvents.watchdogTimer == 0 ? false : true,
            chassisPowerOn:
              config.TriggerEvents.chassisPowerOn == 0 ? false : true,
            chassisPowerOff:
              config.TriggerEvents.chassisPowerOff == 0 ? false : true,
            chassisReset: config.TriggerEvents.chassisReset == 0 ? false : true,
            lPCReset: config.TriggerEvents.lPCReset == 0 ? false : true,
            preEventVideoRec:
              config.TriggerEvents.preEventVideoRec == 0 ? false : true,
            dateandTime: config.TriggerEvents.dateandTime == 0 ? false : true,
            Date: config.Date,
            Time: config.Time,
          };
        })
        .finally(() => {
          this.endLoader();
        });
    },
    resetVideoTriggerSettingsForm() {
      this.initVideoTriggerSettings();
    },
    onOk() {
      this.minValidationStatus().then(() => {
        this.$v.$touch();
        if (this.$v.$invalid) return;
        let params = {};
        params = {
          TriggerEvents: {
            criticalTmpVolt: this.videoTriggerEvent.criticalTmpVolt ? 1 : 0,
            nonCriticalTmpVolt: this.videoTriggerEvent.nonCriticalTmpVolt
              ? 1
              : 0,
            nonRecovTmpVolt: this.videoTriggerEvent.nonRecovTmpVolt ? 1 : 0,
            fanstatechanged: this.videoTriggerEvent.fanstatechanged ? 1 : 0,
            watchdogTimer: this.videoTriggerEvent.watchdogTimer ? 1 : 0,
            chassisPowerOn: this.videoTriggerEvent.chassisPowerOn ? 1 : 0,
            chassisPowerOff: this.videoTriggerEvent.chassisPowerOff ? 1 : 0,
            chassisReset: this.videoTriggerEvent.chassisReset ? 1 : 0,
            lPCReset: this.videoTriggerEvent.lPCReset ? 1 : 0,
            preEventVideoRec: this.videoTriggerEvent.preEventVideoRec ? 1 : 0,
            dateandTime: this.videoTriggerEvent.dateandTime ? 1 : 0,
          },
        };

        if (this.videoTriggerEvent.dateandTime) {
          params.Date = this.videoTriggerEvent.Date;
          params.Time = this.videoTriggerEvent.Time;
        }

        this.startLoader();
        this.$store
          .dispatch('autoVideo/setVideoTriggerSettings', params)
          .then((success) => {
            this.successToast(success);
            this.initVideoTriggerSettings();
          })
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      });
    },
    minValidationStatus() {
      return new Promise((resolve, reject) => {
        this.$store
          .dispatch('firmware/getActiveBmcFirmware')
          .then(() => {
            let timeValueBmc = this.firmwareDateTime;
            if (
              this.firmwareDateTime?.slice(0, 10) ===
                this.videoTriggerEvent.Date &&
              timeValueBmc?.slice(11, 19) >= this.videoTriggerEvent.Time
            ) {
              this.$v.$touch();
            }
            resolve();
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
  },
};
</script>

<style lang="scss" scoped>
@import './VideoTriggerSettings.scss';

.box-shadow-0 {
  box-shadow: none;
}
</style>
