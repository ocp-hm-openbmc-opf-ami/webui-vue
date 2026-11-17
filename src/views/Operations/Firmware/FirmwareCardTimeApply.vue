<template>
  <div :class="{ 'multipart-apply-time': isNewMultipart }">
    <page-section>
      <b-card-group deck>
        <b-card data-test-id="firmwareCardTimeApply-card-applyTime">
          <template #header>
            <div
              class="card-header-styled"
              data-test-id="firmwareCardTimeApply-header-applyTime"
            >
              <div class="d-flex align-items-center">
                <icon-time class="mr-2" />
                <span
                  class="card-header-title"
                  data-test-id="firmwareCardTimeApply-title-applyTime"
                >
                  {{ $t('pageFirmware.form.updateFirmware.applyTime') }}
                </span>
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageFirmware.form.updateFirmware.applyTimeHelp')"
                  class="card-header-help-icon ml-2"
                  font-scale="0.9"
                  data-test-id="firmwareCardTimeApply-icon-applyTimeHeaderHelp"
                />
              </div>
            </div>
          </template>
          <b-card-body :class="isNewMultipart ? 'p-0' : 'p-3'">
            <b-row>
              <b-col cols="12">
                <b-form-group
                  label-for="applyTimeMode"
                  :label-cols-sm="isNewMultipart ? 'auto' : null"
                  :class="{ 'mb-0': isNewMultipart }"
                >
                  <template #label>
                    <span
                      class="d-flex align-items-center"
                      data-test-id="firmwareCardTimeApply-label-applyTimeMode"
                    >
                      {{ $t('pageFirmware.form.updateFirmware.applyTime') }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="
                          $t('pageFirmware.form.updateFirmware.applyTimeHelp')
                        "
                        class="ml-1"
                        font-scale="0.9"
                        data-test-id="firmwareCardTimeApply-icon-applyTimeModeHelp"
                      />
                    </span>
                  </template>
                  <b-form-select
                    id="applyTimeMode"
                    v-model="form.applyTimeMode"
                    :options="applyTimeModeOptions"
                    data-test-id="applyTimeMode-option"
                    :state="getValidationState($v.form.applyTimeMode)"
                    @change="applyTimeModeChange"
                  ></b-form-select>
                  <b-form-invalid-feedback role="alert">
                    <template v-if="!$v.form.applyTimeMode.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
            </b-row>
            <b-row
              v-if="
                form.applyTimeMode == 'AtMaintenanceWindowStart' ||
                form.applyTimeMode == 'InMaintenanceWindowOnReset'
              "
            >
              <b-col sm="6">
                <b-form-group label-for="startDate">
                  <template #label>
                    <span
                      class="d-flex align-items-center"
                      data-test-id="firmwareCardTimeApply-label-startDate"
                    >
                      {{
                        $t(
                          'pageFirmware.form.updateFirmware.maintenanceWindowStartDate',
                        )
                      }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="
                          $t(
                            'pageFirmware.form.updateFirmware.maintenanceWindowStartDateHelp',
                          )
                        "
                        class="ml-1"
                        font-scale="0.9"
                        data-test-id="firmwareCardTimeApply-icon-maintenanceWindowStartDateHelp"
                      />
                    </span>
                  </template>
                  <b-input-group class="box-shadow-0">
                    <b-form-input
                      id="startDate"
                      v-model="form.endDate"
                      data-test-id="dateTime-input-endDate"
                      class="form-control-with-button"
                      :state="getValidationState($v.form.endDate)"
                    />
                    <b-form-datepicker
                      v-model="form.endDate"
                      class="btn-datepicker btn-icon-only"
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
                      data-test-id="applyTime-input-endDate"
                    >
                      <template #nav-prev-decade>
                        <b-icon-chevron-bar-left
                          shift-v="0.5"
                          data-test-id="applyTime-input-endDate-calendarNav-prevDecade"
                        />
                      </template>
                      <template #nav-prev-year>
                        <b-icon-chevron-double-left
                          shift-v="0.5"
                          data-test-id="applyTime-input-endDate-calendarNav-prevYear"
                        />
                      </template>
                      <template #nav-prev-month>
                        <b-icon-chevron-left
                          shift-v="0.5"
                          data-test-id="applyTime-input-endDate-calendarNav-prevMonth"
                        />
                      </template>
                      <template #nav-this-month>
                        <b-icon-circle-fill
                          shift-v="0.5"
                          data-test-id="applyTime-input-endDate-calendarNav-currentMonth"
                        />
                      </template>
                      <template #nav-next-month>
                        <b-icon-chevron-left
                          shift-v="0.5"
                          flip-h
                          data-test-id="applyTime-input-endDate-calendarNav-nextMonth"
                        />
                      </template>
                      <template #nav-next-year>
                        <b-icon-chevron-double-left
                          shift-v="0.5"
                          flip-h
                          data-test-id="applyTime-input-endDate-calendarNav-nextYear"
                        />
                      </template>
                      <template #nav-next-decade>
                        <b-icon-chevron-bar-left
                          shift-v="0.5"
                          flip-h
                          data-test-id="applyTime-input-endDate-calendarNav-nextDecade"
                        />
                      </template>
                      <template #button-content>
                        <span
                          data-test-id="applyTime-input-endDate-button-toggle"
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
                    :force-show="getValidationState($v.form.endDate) === false"
                  >
                    <template v-if="!$v.form.endDate.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.form.endDate.required && !$v.form.endDate.minDate
                      "
                    >
                      {{
                        $t('pageFirmware.form.updateFirmware.dateValidation')
                      }}
                    </template>
                    <template
                      v-if="
                        $v.form.endDate.required &&
                        $v.form.endDate.minDate &&
                        !$v.form.endDate.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
              <b-col sm="6">
                <b-form-group label-for="timeSlot">
                  <template #label>
                    <span
                      class="d-flex align-items-center"
                      data-test-id="firmwareCardTimeApply-label-timeSlot"
                    >
                      {{
                        $t(
                          'pageFirmware.form.updateFirmware.maintenanceWindowDurationInSeconds',
                        )
                      }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="
                          $t(
                            'pageFirmware.form.updateFirmware.maintenanceWindowDurationHelp',
                          )
                        "
                        class="ml-1"
                        font-scale="0.9"
                        data-test-id="firmwareCardTimeApply-icon-maintenanceWindowDurationHelp"
                      />
                    </span>
                  </template>
                  <b-form-input
                    id="timeSlot"
                    v-model="form.timeSlot"
                    type="text"
                    data-test-id="applyTime-input-timeSlot"
                    :state="getValidationState($v.form.timeSlot)"
                  />
                  <b-form-invalid-feedback role="alert">
                    <template v-if="!$v.form.timeSlot.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.form.timeSlot.required && !$v.form.timeSlot.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
              <b-col sm="6">
                <b-form-group label-for="endTime">
                  <template #label>
                    <span
                      class="d-flex align-items-center"
                      data-test-id="firmwareCardTimeApply-label-endTime"
                    >
                      {{
                        $t(
                          'pageFirmware.form.updateFirmware.maintenanceWindowStartTime',
                        )
                      }}
                      <b-icon-question-circle
                        v-if="showHelp"
                        v-b-tooltip.hover
                        :title="
                          $t(
                            'pageFirmware.form.updateFirmware.maintenanceWindowStartTimeHelp',
                          )
                        "
                        class="ml-1"
                        font-scale="0.9"
                        data-test-id="firmwareCardTimeApply-icon-maintenanceWindowStartTimeHelp"
                      />
                    </span>
                  </template>
                  <b-form-input
                    id="endTime"
                    v-model="form.endTime"
                    data-test-id="dateTime-input-endTime"
                    :state="getValidationState($v.form.endTime)"
                  />
                  <b-form-invalid-feedback role="alert">
                    <template v-if="!$v.form.endTime.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.form.endTime.required && !$v.form.endTime.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                    <template
                      v-if="
                        $v.form.endTime.required &&
                        $v.form.endTime.pattern &&
                        !$v.form.endTime.minTime
                      "
                    >
                      {{
                        $t('pageFirmware.form.updateFirmware.timeValidation')
                      }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
            </b-row>
          </b-card-body>
        </b-card>
      </b-card-group>
    </page-section>
  </div>
</template>

<script>
import { required, requiredIf, helpers } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';
import PageSection from '@/components/Global/PageSection';
import IconCalendar from '@carbon/icons-vue/es/calendar/20';
import IconTime from '@carbon/icons-vue/es/time/20';

const isoDateRegex = /^([12]\d{3})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const isoTimeRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/;

export default {
  components: { PageSection, IconCalendar, IconTime },
  mixins: [VuelidateMixin],
  props: {
    currentBmcTimeValue: {
      type: String,
      required: true,
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
    setApplyTimeStatus: {
      type: Object,
      default: () => {},
    },
    isMultiPartStatus: {
      type: Boolean,
      default: false,
    },
    triggerValidation: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      locale: this.$store.getters['global/languagePreference'],
      sectionTitle: 'Apply TIme',
      applyTimeModeOptions: this.getFullApplyTimeModeOptions(),
      form: {
        applyTimeMode: '',
        endDate: '',
        endTime: '',
        timeSlot: '',
      },
      applyTimeSetValueStatus: {},
      isPFREnable:
        process.env.VUE_APP_ONETREE_INTEL_PFR_ENABLED === 'true' ? true : false,
    };
  },
  computed: {
    // PFR builds keep the existing apply-time layout; the compact multipart
    // styling applies only to the new multi-target flow (PFR disabled).
    isPfrEnabled() {
      return (
        isFeatureEnabled('VUE_APP_ONETREE_INTEL_PFR_ENABLED') ||
        isFeatureEnabled('VUE_APP_ONETREE_AMI_PFR_ENABLED')
      );
    },
    isNewMultipart() {
      return this.isMultiPartStatus && !this.isPfrEnabled;
    },
    firmwareDateTime() {
      return this.$store.getters['firmware/getFirmwareBmcDateTime'];
    },
  },
  watch: {
    currentBmcTimeValue(val) {
      this.firmwareDateTime;
      if (
        (this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
          this.form.applyTimeMode == 'InMaintenanceWindowOnReset') &&
        this.firmwareDateTime?.slice(0, 10) === this.form.endDate &&
        val?.slice(11, 19) >= this.form.endTime
      ) {
        this.$emit('validationSuccess', true);
      }
    },
    triggerValidation() {
      this.$v.$touch();
    },
    form: {
      handler() {
        this.emitIfValid();
      },
      deep: true,
    },
    setApplyTimeStatus(val) {
      this.applyTimeSetValueStatus = val;
      this.initChanges();
    },
    isMultiPartStatus() {
      this.initChanges();
    },
  },
  created() {
    this.initChanges();
  },
  validations() {
    return {
      form: {
        applyTimeMode: {
          required,
        },
        timeSlot: {
          required: requiredIf(function () {
            if (
              this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
              this.form.applyTimeMode == 'InMaintenanceWindowOnReset'
            ) {
              return true;
            }
          }),
          pattern: function (val) {
            return this.secondsValueValidation(val);
          },
        },
        endDate: {
          required: requiredIf(function () {
            if (
              this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
              this.form.applyTimeMode == 'InMaintenanceWindowOnReset'
            ) {
              return true;
            }
          }),
          minDate: () => {
            let date = this.firmwareDateTime?.slice(0, 10);
            if (this.form.endDate < this.firmwareDateTime?.slice(0, 10)) {
              return date < this.form.endDate;
            } else {
              return true;
            }
          },
          pattern: helpers.regex('pattern', isoDateRegex),
        },
        endTime: {
          required: requiredIf(function () {
            if (
              this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
              this.form.applyTimeMode == 'InMaintenanceWindowOnReset'
            ) {
              return true;
            }
          }),
          minTime: () => {
            let time = this.firmwareDateTime?.slice(11, 19);
            if (this.firmwareDateTime?.slice(0, 10) === this.form.endDate) {
              return time < this.form.endTime;
            } else {
              return true;
            }
          },
          pattern: helpers.regex('pattern', isoTimeRegex),
        },
      },
    };
  },
  methods: {
    getFullApplyTimeModeOptions() {
      return [
        {
          text: this.$t('pageFirmware.form.updateFirmware.immediate'),
          value: 'Immediate',
        },
        {
          text: this.$t('pageFirmware.form.updateFirmware.onReset'),
          value: 'OnReset',
        },
        {
          text: this.$t(
            'pageFirmware.form.updateFirmware.atMaintenanceWindowStart',
          ),
          value: 'AtMaintenanceWindowStart',
        },
        {
          text: this.$t(
            'pageFirmware.form.updateFirmware.inMaintenanceWindowOnReset',
          ),
          value: 'InMaintenanceWindowOnReset',
        },
      ];
    },
    secondsValueValidation(value) {
      if (
        (this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
          this.form.applyTimeMode == 'InMaintenanceWindowOnReset') &&
        (!(parseInt(value) > 0 && parseInt(value) <= 9999) ||
          !/^[1-9][0-9]*$/.test(value))
      ) {
        return false;
      } else {
        return true;
      }
    },
    applyTimeModeChange() {
      if (
        this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
        this.form.applyTimeMode == 'InMaintenanceWindowOnReset'
      ) {
        this.minValidationStatus();
        this.$emit('validationSuccess', true);
        this.$emit('applyTimeForm', this.form);
      } else {
        this.$emit('validationSuccess', false);
        this.$emit('applyTimeForm', this.form);
      }
      this.emitIfValid();
    },
    emitIfValid() {
      if (
        (this.$v.$invalid &&
          this.form.applyTimeMode == 'AtMaintenanceWindowStart') ||
        this.form.applyTimeMode == 'InMaintenanceWindowOnReset'
      ) {
        this.$emit('validationSuccess', this.$v.$invalid);
      } else {
        this.$emit('validationSuccess', false);
        this.$emit('applyTimeForm', this.form);
      }
    },
    minValidationStatus() {
      this.$store.dispatch('firmware/getActiveBmcFirmware').then(() => {
        this.firmwareDateTime;
      });
    },
    initChanges() {
      this.applyTimeSetValueStatus =
        this.$store.getters['firmware/getApplyTimeSetValue'];
      let dateTimeValue = this.applyTimeSetValueStatus.endDateTime;
      let dateElement =
        dateTimeValue != undefined && dateTimeValue != ''
          ? dateTimeValue.split('T')
          : '';
      let timeElement =
        dateElement != '' ? dateElement[1].split('+').shift() : '';
      this.form.endDate = dateElement != '' ? dateElement[0] : '';
      this.form.endTime = timeElement.slice(0, 8);
      this.form.applyTimeMode = this.applyTimeSetValueStatus.applyTimeMode;
      this.form.timeSlot = this.applyTimeSetValueStatus.timeSlot;
      // Set 'Immediate' as default for multipart when applyTimeMode is neither OnReset nor Immediate
      if (
        this.isMultiPartStatus &&
        (this.form.applyTimeMode == 'InMaintenanceWindowOnReset' ||
          this.form.applyTimeMode == 'AtMaintenanceWindowStart' ||
          this.form.applyTimeMode == '' ||
          this.form.applyTimeMode == undefined)
      ) {
        this.form.applyTimeMode = 'Immediate';
      }

      this.$v.$reset();
      this.applyTimeModeChange();
      if (this.isPFREnable || this.isMultiPartStatus) {
        this.applyTimeModeOptions = [
          {
            text: this.$t('pageFirmware.form.updateFirmware.immediate'),
            value: 'Immediate',
          },
          {
            text: this.$t('pageFirmware.form.updateFirmware.onReset'),
            value: 'OnReset',
          },
        ];
      } else {
        this.applyTimeModeOptions = this.getFullApplyTimeModeOptions();
      }
    },
  },
};
</script>
<style scoped lang="scss">
@import './Firmware.scss';

.multipart-apply-time {
  ::v-deep .card-body {
    min-height: 0;
    padding: 0.75rem 1rem;
  }

  .custom-select {
    max-width: 20rem;
    height: 2.5rem;
    padding: 0.375rem 2rem 0.375rem 0.75rem;
    font-size: 0.875rem;
    box-shadow: none;
  }
}
</style>
