<template>
  <div class="datetime-container">
    <b-container fluid="xl">
      <!-- Header Section -->
      <div class="datetime-header" data-test-id="dateTime-container-header">
        <div class="header-left">
          <div class="datetime-title">
            <h1 data-test-id="dateTime-text-title">
              {{ $t('appPageTitle.dateTime') }}
            </h1>
            <b-icon-question-circle
              v-b-tooltip.click
              :title="$t('pageDateTime.helpToggle')"
              class="help-toggle-icon ml-2"
              font-scale="1"
              data-test-id="dateTime-icon-helpToggle"
              @click="showHelp = !showHelp"
            />
          </div>
          <p class="datetime-subtitle" data-test-id="dateTime-text-subtitle">
            {{ $t('pageDateTime.subtitle') }}
          </p>
        </div>

        <!-- Current Date/Time Display in Header -->
        <div class="header-right">
          <div
            class="current-time-display-header"
            data-test-id="dateTime-card-currentDateTime"
          >
            <div class="current-time-header-title">
              <icon-calendar class="header-icon" />
              <span
                class="header-title-text"
                data-test-id="dateTime-title-currentDateTime"
                >{{ $t('pageDateTime.currentDateTime') }}</span
              >
            </div>
            <div class="current-time-grid-header">
              <div class="time-item-header">
                <span
                  class="time-label-header"
                  data-test-id="dateTime-label-currentDate"
                  >{{ $t('pageDateTime.form.date') }}</span
                >
                <div
                  class="time-value-header"
                  data-test-id="dateTime-value-currentDate"
                >
                  {{ bmcTime ? $options.filters.formatDate(bmcTime) : '--' }}
                </div>
              </div>
              <div class="time-item-header">
                <span
                  class="time-label-header"
                  data-test-id="dateTime-label-currentTime"
                  >{{ $t('pageDateTime.form.time.label') }}</span
                >
                <div
                  class="time-value-header"
                  data-test-id="dateTime-value-currentTime"
                >
                  {{ bmcTime ? $options.filters.formatTime(bmcTime) : '--' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Information Alert -->
      <b-row class="d-flex justify-content-center">
        <b-col sm="12" md="12">
          <alert
            variant="warning"
            :small="true"
            data-test-id="dateTime-alert-timezoneInfo"
          >
            <p class="col-form-label" data-test-id="dateTime-text-alertMessage">
              {{ $t('pageDateTime.alert.message', { timeZoneName }) }}
              <b-link
                to="/profile-settings"
                class="font-weight-bold"
                data-test-id="dateTime-link-profileSettings"
              >
                <strong>{{ $t('pageDateTime.alert.link') }}</strong>
              </b-link>
            </p>
          </alert>
        </b-col>
      </b-row>

      <!-- Configuration Card -->
      <div
        class="datetime-configuration-card"
        data-test-id="dateTime-card-configureSettings"
      >
        <div class="card-header">
          <div class="header-content">
            <div class="header-left">
              <icon-settings
                class="header-icon"
                data-test-id="dateTime-icon-configureSettings"
              />
              <h3
                class="header-title"
                data-test-id="dateTime-header-configureSettings"
              >
                {{ $t('pageDateTime.configureSettings') }}
              </h3>
            </div>
          </div>
          <div class="header-content">
            <div class="header-right">
              <div class="timezone-selector">
                <label
                  class="timezone-label"
                  data-test-id="dateTime-label-timezone"
                >
                  {{ $t('pageDateTime.form.timezone') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageDateTime.help.timezoneHelp')"
                    class="help-icon ml-1"
                    data-test-id="dateTime-icon-timezoneHelp"
                  />
                </label>
                <v-select
                  v-model="form.ntp.timeZoneName"
                  :options="timeZoneOptions"
                  class="select-timeZone"
                  :placeholder="$t('global.form.selectAnOption')"
                  :disabled="isButtonDisable"
                  data-test-id="dateTime-select-timeZone"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="card-body">
          <b-form
            novalidate
            data-test-id="dateTime-form-configureSettings"
            @submit.prevent="submitForm"
          >
            <!-- Configuration Options -->
            <div class="configuration-section">
              <!-- Manual Configuration Option -->
              <div class="config-option" data-test-id="dateTime-section-manual">
                <div
                  class="option-header"
                  data-test-id="dateTime-container-manualOptionHeader"
                  @click="selectManualOption"
                >
                  <b-form-radio
                    v-model="form.configurationSelected"
                    value="manual"
                    :disabled="isButtonDisable"
                    class="radio-button"
                    data-test-id="dateTime-radio-configureManual"
                  />
                  <icon-manual
                    class="option-icon"
                    data-test-id="dateTime-icon-editManual"
                  />
                  <h5 class="option-title" data-test-id="dateTime-title-manual">
                    {{ $t('pageDateTime.form.manual') }}
                  </h5>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageDateTime.manualOptionDescription')"
                    class="help-icon ml-2"
                    data-test-id="dateTime-icon-manualOptionHelp"
                  />
                </div>

                <transition name="slide-down">
                  <div
                    class="option-content"
                    :class="{
                      disabled:
                        ntpOptionSelected ||
                        secureNtpOptionSelected ||
                        isButtonDisable,
                    }"
                  >
                    <div class="field-row">
                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-manualDate"
                        >
                          {{ $t('pageDateTime.form.date') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.manualDateHelp')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-manualDateHelp"
                          />
                        </label>
                        <div
                          class="field-help-text"
                          data-test-id="dateTime-text-dateFormatHelp"
                        >
                          {{ $t('pageDateTime.dateFormatHelp') }}
                        </div>
                        <div class="input-with-button">
                          <b-form-input
                            id="input-manual-date"
                            v-model="form.manual.date"
                            :state="getValidationState($v.form.manual.date)"
                            :disabled="
                              ntpOptionSelected ||
                              secureNtpOptionSelected ||
                              isButtonDisable
                            "
                            data-test-id="dateTime-input-manualDate"
                            @blur="$v.form.manual.date.$touch()"
                          />
                          <b-form-datepicker
                            v-model="form.manual.date"
                            class="input-button"
                            button-only
                            right
                            :hide-header="true"
                            :locale="locale"
                            :min="dateMin"
                            :max="dateMax"
                            :label-help="
                              $t(
                                'global.calendar.useCursorKeysToNavigateCalendarDates',
                              )
                            "
                            :title="$t('global.calendar.selectDate')"
                            :disabled="
                              ntpOptionSelected ||
                              secureNtpOptionSelected ||
                              isButtonDisable
                            "
                            button-variant="link"
                            aria-controls="input-manual-date"
                            data-test-id="dateTime-datepicker-manualDate"
                          >
                            <template #nav-prev-decade>
                              <b-icon-chevron-bar-left
                                shift-v="0.5"
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-prevDecade"
                              />
                            </template>
                            <template #nav-prev-year>
                              <b-icon-chevron-double-left
                                shift-v="0.5"
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-prevYear"
                              />
                            </template>
                            <template #nav-prev-month>
                              <b-icon-chevron-left
                                shift-v="0.5"
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-prevMonth"
                              />
                            </template>
                            <template #nav-this-month>
                              <b-icon-circle-fill
                                shift-v="0.5"
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-currentMonth"
                              />
                            </template>
                            <template #nav-next-month>
                              <b-icon-chevron-left
                                shift-v="0.5"
                                flip-h
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-nextMonth"
                              />
                            </template>
                            <template #nav-next-year>
                              <b-icon-chevron-double-left
                                shift-v="0.5"
                                flip-h
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-nextYear"
                              />
                            </template>
                            <template #nav-next-decade>
                              <b-icon-chevron-bar-left
                                shift-v="0.5"
                                flip-h
                                data-test-id="dateTime-datepicker-manualDate-calendarNav-nextDecade"
                              />
                            </template>
                            <template #button-content>
                              <span
                                data-test-id="dateTime-datepicker-manualDate-button-toggle"
                              >
                                <icon-calendar />
                              </span>
                            </template>
                          </b-form-datepicker>
                        </div>
                        <b-form-invalid-feedback
                          :state="getValidationState($v.form.manual.date)"
                          role="alert"
                          data-test-id="dateTime-text-manualDateInvalid"
                        >
                          <div v-if="!$v.form.manual.date.pattern">
                            {{ $t('global.form.invalidFormat') }}
                          </div>
                          <div v-if="!$v.form.manual.date.required">
                            {{ $t('global.form.fieldRequired') }}
                          </div>
                        </b-form-invalid-feedback>
                      </div>

                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-manualTime"
                        >
                          {{
                            $t('pageDateTime.form.time.timezone', { timezone })
                          }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.manualTimeHelp')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-manualTimeHelp"
                          />
                        </label>
                        <div
                          class="field-help-text"
                          data-test-id="dateTime-text-timeFormatHelp"
                        >
                          {{ $t('pageDateTime.timeFormatHelp') }}
                        </div>
                        <b-form-input
                          id="input-manual-time"
                          v-model="form.manual.time"
                          :state="getValidationState($v.form.manual.time)"
                          :disabled="
                            ntpOptionSelected ||
                            secureNtpOptionSelected ||
                            isButtonDisable
                          "
                          data-test-id="dateTime-input-manualTime"
                          @blur="$v.form.manual.time.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-manualTimeInvalid"
                        >
                          <div v-if="!$v.form.manual.time.pattern">
                            {{ $t('global.form.invalidFormat') }}
                          </div>
                          <div v-if="!$v.form.manual.time.required">
                            {{ $t('global.form.fieldRequired') }}
                          </div>
                        </b-form-invalid-feedback>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>

              <!-- NTP Configuration Option -->
              <div class="config-option" data-test-id="dateTime-section-ntp">
                <div
                  class="option-header"
                  data-test-id="dateTime-container-ntpOptionHeader"
                  @click="selectNtpOption"
                >
                  <b-form-radio
                    v-model="form.configurationSelected"
                    value="ntp"
                    class="radio-button"
                    data-test-id="dateTime-radio-configureNTP"
                  />
                  <icon-network
                    class="option-icon"
                    data-test-id="dateTime-icon-ntp"
                  />
                  <h5 class="option-title" data-test-id="dateTime-title-ntp">
                    NTP (Network Time Protocol)
                  </h5>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageDateTime.ntpOptionDescription')"
                    class="help-icon ml-2"
                    data-test-id="dateTime-icon-ntpOptionHelp"
                  />
                </div>

                <transition name="slide-down">
                  <div
                    class="option-content"
                    :class="{
                      disabled:
                        !ntpOptionSelected ||
                        secureNtpOptionSelected ||
                        isButtonDisable,
                    }"
                  >
                    <div class="field-row">
                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-ntpServer1"
                        >
                          {{ $t('pageDateTime.form.ntpServers.server1') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.ntpServer1Help')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-ntpServer1Help"
                          />
                        </label>
                        <b-form-input
                          id="input-ntp-1"
                          v-model="form.ntp.firstAddress"
                          :state="getValidationState($v.form.ntp.firstAddress)"
                          :disabled="!ntpOptionSelected || isButtonDisable"
                          :placeholder="
                            $t('pageDateTime.form.ntpServers.placeholder')
                          "
                          data-test-id="dateTime-input-ntpServer1"
                          @input="$v.form.ntp.firstAddress.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-ntpServer1Invalid"
                        >
                          <template v-if="!$v.form.ntp.firstAddress.required">
                            {{ $t('global.form.fieldRequired') }}
                          </template>
                          <template v-if="!$v.form.ntp.firstAddress.pattern">
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </div>

                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-ntpServer2"
                        >
                          {{ $t('pageDateTime.form.ntpServers.server2') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.ntpServer2Help')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-ntpServer2Help"
                          />
                        </label>
                        <b-form-input
                          id="input-ntp-2"
                          v-model="form.ntp.secondAddress"
                          :state="getValidationState($v.form.ntp.secondAddress)"
                          :disabled="!ntpOptionSelected || isButtonDisable"
                          :placeholder="
                            $t('pageDateTime.form.ntpServers.placeholder')
                          "
                          data-test-id="dateTime-input-ntpServer2"
                          @input="$v.form.ntp.secondAddress.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-ntpServer2Invalid"
                        >
                          <template v-if="!$v.form.ntp.secondAddress.required">
                            {{ $t('global.form.fieldRequired') }}
                          </template>
                          <template v-if="!$v.form.ntp.secondAddress.pattern">
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </div>

                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-ntpServer3"
                        >
                          {{ $t('pageDateTime.form.ntpServers.server3') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.ntpServer3Help')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-ntpServer3Help"
                          />
                        </label>
                        <b-form-input
                          id="input-ntp-3"
                          v-model="form.ntp.thirdAddress"
                          :state="getValidationState($v.form.ntp.thirdAddress)"
                          :disabled="!ntpOptionSelected || isButtonDisable"
                          :placeholder="
                            $t('pageDateTime.form.ntpServers.placeholder')
                          "
                          data-test-id="dateTime-input-ntpServer3"
                          @input="
                            $v.form.ntp.thirdAddress.$touch();
                            $v.form.ntp.secondAddress.$touch();
                          "
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-ntpServer3Invalid"
                        >
                          <template v-if="!$v.form.ntp.thirdAddress.pattern">
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>
              <!-- Secure NTP Configuration Option -->
              <div
                v-if="isOnetreeRtpEnabled"
                class="config-option"
                data-test-id="dateTime-section-ntpSec"
              >
                <div
                  class="option-header"
                  data-test-id="dateTime-container-ntpSecOptionHeader"
                  @click="selectSecureNtpOption"
                >
                  <b-form-radio
                    v-model="form.configurationSelected"
                    value="ntpsec"
                    :disabled="isButtonDisable"
                    class="radio-button"
                    data-test-id="dateTime-radio-configureNTPsec"
                  />
                  <icon-network
                    class="option-icon"
                    data-test-id="dateTime-icon-ntpSec"
                  />
                  <h5 class="option-title" data-test-id="dateTime-title-ntpSec">
                    {{ $t('pageDateTime.form.ntpSec') }}
                  </h5>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageDateTime.secureNtpOptionDescription')"
                    class="help-icon ml-2"
                    data-test-id="dateTime-icon-secureNtpOptionHelp"
                  />
                </div>

                <transition name="slide-down">
                  <div
                    class="option-content"
                    :class="{
                      disabled:
                        !secureNtpOptionSelected ||
                        ntpOptionSelected ||
                        isButtonDisable,
                    }"
                  >
                    <div class="field-row">
                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-ntpsecServer1"
                        >
                          {{ $t('pageDateTime.form.ntpServers.server1') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.secureNtpServerHelp')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-ntpsecServer1Help"
                          />
                        </label>
                        <b-form-input
                          id="input-ntpsec-1"
                          v-model="form.secureNtp.firstAddress"
                          :state="
                            getValidationState($v.form.secureNtp.firstAddress)
                          "
                          :disabled="
                            !secureNtpOptionSelected || isButtonDisable
                          "
                          :placeholder="
                            $t('pageDateTime.form.ntpServers.securePlaceholder')
                          "
                          data-test-id="dateTime-input-ntpsecServer1"
                          @input="$v.form.secureNtp.firstAddress.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-ntpsecServer1Invalid"
                        >
                          <template
                            v-if="!$v.form.secureNtp.firstAddress.required"
                          >
                            {{ $t('global.form.fieldRequired') }}
                          </template>
                          <template
                            v-if="!$v.form.secureNtp.firstAddress.pattern"
                          >
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </div>

                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-ntpsecServer2"
                        >
                          {{ $t('pageDateTime.form.ntpServers.server2') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.secureNtpServerHelp')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-ntpsecServer2Help"
                          />
                        </label>
                        <b-form-input
                          id="input-ntpsec-2"
                          v-model="form.secureNtp.secondAddress"
                          :state="
                            getValidationState($v.form.secureNtp.secondAddress)
                          "
                          :disabled="
                            !secureNtpOptionSelected || isButtonDisable
                          "
                          :placeholder="
                            $t('pageDateTime.form.ntpServers.securePlaceholder')
                          "
                          data-test-id="dateTime-input-ntpsecServer2"
                          @input="$v.form.secureNtp.secondAddress.$touch()"
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-ntpsecServer2Invalid"
                        >
                          <template
                            v-if="!$v.form.secureNtp.secondAddress.required"
                          >
                            {{ $t('global.form.fieldRequired') }}
                          </template>
                          <template
                            v-if="!$v.form.secureNtp.secondAddress.pattern"
                          >
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </div>

                      <div class="field-group">
                        <label
                          class="field-label"
                          data-test-id="dateTime-label-ntpsecServer3"
                        >
                          {{ $t('pageDateTime.form.ntpServers.server3') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('pageDateTime.help.secureNtpServerHelp')"
                            class="help-icon ml-1"
                            data-test-id="dateTime-icon-ntpsecServer3Help"
                          />
                        </label>
                        <b-form-input
                          id="input-ntpsec-3"
                          v-model="form.secureNtp.thirdAddress"
                          :state="
                            getValidationState($v.form.secureNtp.thirdAddress)
                          "
                          :disabled="
                            !secureNtpOptionSelected || isButtonDisable
                          "
                          :placeholder="
                            $t('pageDateTime.form.ntpServers.securePlaceholder')
                          "
                          data-test-id="dateTime-input-ntpsecServer3"
                          @input="
                            $v.form.secureNtp.thirdAddress.$touch();
                            $v.form.secureNtp.secondAddress.$touch();
                          "
                        />
                        <b-form-invalid-feedback
                          role="alert"
                          data-test-id="dateTime-text-ntpsecServer3Invalid"
                        >
                          <template
                            v-if="!$v.form.secureNtp.thirdAddress.pattern"
                          >
                            {{ $t('global.form.invalidFormat') }}
                          </template>
                        </b-form-invalid-feedback>
                      </div>
                    </div>
                  </div>
                </transition>
              </div>
            </div>

            <!-- Action Section -->
            <div class="action-buttons">
              <b-button
                variant="primary"
                type="submit"
                :disabled="isButtonDisable"
                data-test-id="dateTime-button-saveSettings"
              >
                <icon-save />
                {{ $t('global.action.save') }}
              </b-button>
            </div>
          </b-form>
        </div>
      </div>
    </b-container>
  </div>
</template>

<script>
import IconCalendar from '@carbon/icons-vue/es/calendar/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconManual from '@carbon/icons-vue/es/edit/20';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';
import IconSave from '@carbon/icons-vue/es/save/20';

import Alert from '@/components/Global/Alert';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import LocalTimezoneLabelMixin from '@/components/Mixins/LocalTimezoneLabelMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import timezone from '@/locales/time-zone.json';
import { mapState } from 'vuex';
import { requiredIf, helpers } from 'vuelidate/lib/validators';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

const isoDateRegex = /([12]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]))/;
const isoTimeRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;

export default {
  name: 'DateTime',
  components: {
    IconCalendar,
    IconSettings,
    IconManual,
    IconNetwork,
    IconSave,
    Alert,
  },
  mixins: [
    BVToastMixin,
    LoadingBarMixin,
    LocalTimezoneLabelMixin,
    VuelidateMixin,
  ],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      locale: this.$store.getters['global/languagePreference'],
      showHelp: false,
      form: {
        configurationSelected: 'manual',
        manual: {
          date: '',
          time: '',
        },
        ntp: {
          firstAddress: '',
          secondAddress: '',
          thirdAddress: '',
          timeZoneName: this.$store.getters['global/timeZone'],
        },
        secureNtp: {
          firstAddress: '',
          secondAddress: '',
          thirdAddress: '',
        },
      },
      loading,
      timeZoneOptions: this.combinedUniqueTimeZoneOptions(),
      dateMin: '1970-01-02',
      dateMax: '2038-01-18',
    };
  },
  validations() {
    return {
      form: {
        manual: {
          date: {
            required: requiredIf(function () {
              return this.form.configurationSelected === 'manual';
            }),
            pattern: helpers.regex('pattern', isoDateRegex),
          },
          time: {
            required: requiredIf(function () {
              return this.form.configurationSelected === 'manual';
            }),
            pattern: helpers.regex('pattern', isoTimeRegex),
          },
        },
        ntp: {
          firstAddress: {
            required: requiredIf(function () {
              return this.form.configurationSelected === 'ntp';
            }),
            pattern: function (val) {
              return this.ntpServerValidation(val);
            },
          },
          secondAddress: {
            required: requiredIf(function () {
              return (
                this.form.configurationSelected === 'ntp' &&
                !this.form.ntp.secondAddress &&
                this.form.ntp.thirdAddress
              );
            }),
            pattern: function (val) {
              return this.ntpServerValidation(val);
            },
          },
          thirdAddress: {
            pattern: function (val) {
              return this.ntpServerValidation(val);
            },
          },
        },
        secureNtp: {
          firstAddress: {
            required: requiredIf(function () {
              return this.form.configurationSelected === 'ntpsec';
            }),
            pattern: function (val) {
              return this.ntpServerValidation(val);
            },
          },
          secondAddress: {
            required: requiredIf(function () {
              return (
                this.form.configurationSelected === 'ntpsec' &&
                !this.form.secureNtp.secondAddress &&
                this.form.secureNtp.thirdAddress
              );
            }),
            pattern: function (val) {
              return this.ntpServerValidation(val);
            },
          },
          thirdAddress: {
            pattern: function (val) {
              return this.ntpServerValidation(val);
            },
          },
        },
      },
    };
  },
  computed: {
    ...mapState('dateTime', [
      'ntpServers',
      'isNtpProtocolEnabled',
      'secureNtpServers',
      'isSecureNtpEnabled',
    ]),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    bmcTime() {
      return this.$store.getters['global/bmcTime'];
    },
    timeZoneOffset() {
      return this.$store.getters['global/timeZone'];
    },
    ntpOptionSelected() {
      return this.form.configurationSelected === 'ntp';
    },
    secureNtpOptionSelected() {
      return (
        this.isOnetreeRtpEnabled && this.form.configurationSelected === 'ntpsec'
      );
    },
    manualOptionSelected() {
      return this.form.configurationSelected === 'manual';
    },
    isUtcDisplay() {
      return this.$store.getters['global/isUtcDisplay'];
    },
    timezone() {
      if (this.isUtcDisplay) {
        return this.$options.filters.shortTzOffset(this.timeZoneName);
      }
      return this.localOffset();
    },
    timeZoneName() {
      return this.$store.getters['global/timeZone'];
    },
    serverStatus() {
      return this.$store.getters['global/serverStatus'];
    },
    connection() {
      return this.serverStatus === 'off' ? false : true;
    },
    isOnetreeRtpEnabled() {
      return process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true';
    },
  },
  watch: {
    ntpServers() {
      this.setNtpValues();
    },
    secureNtpServers() {
      this.setSecureNtpValues();
    },
    'form.manual.date'() {
      this.emitChange();
    },
    bmcTime() {
      this.form.manual.date = this.$options.filters.formatDate(
        this.$store.getters['global/bmcTime'],
      );
      this.form.manual.time = this.$options.filters
        .formatTime(this.$store.getters['global/bmcTime'])
        .slice(0, 5);
    },
    timeZoneOffset(newVal) {
      this.form.ntp.timeZoneName = newVal;
    },
  },
  created() {
    this.startLoader();
    this.setNtpValues();
    this.setSecureNtpValues();
    Promise.all([
      this.$store.dispatch('global/getBmcTime'),
      this.$store.dispatch('dateTime/getNtpData'),
    ]).finally(() => this.endLoader());
  },
  methods: {
    selectManualOption() {
      if (!this.isButtonDisable) {
        this.form.configurationSelected = 'manual';
      }
    },
    selectNtpOption() {
      if (!this.isButtonDisable) {
        this.form.configurationSelected = 'ntp';
      }
    },
    selectSecureNtpOption() {
      if (!this.isButtonDisable) {
        this.form.configurationSelected = 'ntpsec';
      }
    },
    combinedUniqueTimeZoneOptions() {
      const combinedUniqueTimeZone = [
        ...new Set([
          ...Intl.supportedValuesOf('timeZone'),
          ...timezone.missingTimeZones,
        ]),
      ].sort();
      return combinedUniqueTimeZone;
    },
    emitChange() {
      if (this.$v.$invalid) return;
      this.$v.$reset(); //reset to re-validate on blur
      this.$emit('change', {
        manualDate: this.form.manual.date
          ? new Date(this.form.manual.date)
          : null,
      });
    },
    setNtpValues() {
      this.form.configurationSelected = this.isNtpProtocolEnabled
        ? 'ntp'
        : this.form.configurationSelected;
      [
        this.form.ntp.firstAddress = '',
        this.form.ntp.secondAddress = '',
        this.form.ntp.thirdAddress = '',
      ] = [this.ntpServers[0], this.ntpServers[1], this.ntpServers[2]];
    },
    setSecureNtpValues() {
      if (!this.isOnetreeRtpEnabled) return;
      this.form.configurationSelected = this.isSecureNtpEnabled
        ? 'ntpsec'
        : this.form.configurationSelected;
      [
        this.form.secureNtp.firstAddress = '',
        this.form.secureNtp.secondAddress = '',
        this.form.secureNtp.thirdAddress = '',
      ] = [
        this.secureNtpServers[0],
        this.secureNtpServers[1],
        this.secureNtpServers[2],
      ];
    },
    submitForm() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.startLoader();

      let dateTimeForm = {};
      let isNTPEnabled = this.form.configurationSelected === 'ntp';
      let isSecureNTPEnabled = this.form.configurationSelected === 'ntpsec';
      let isManual = this.form.configurationSelected === 'manual';
      dateTimeForm.TimeZoneName = this.form.ntp.timeZoneName;
      dateTimeForm.ntpProtocolEnabled = isNTPEnabled;
      dateTimeForm.secureNtpProtocolEnabled = isSecureNTPEnabled;

      const ntpArray = [
        this.form.ntp.firstAddress,
        this.form.ntp.secondAddress,
        this.form.ntp.thirdAddress,
      ];
      const secureNtpArray = [
        this.form.secureNtp.firstAddress,
        this.form.secureNtp.secondAddress,
        this.form.secureNtp.thirdAddress,
      ];
      // Filter arrays to remove empty strings
      dateTimeForm.ntpServersArray = ntpArray.filter((x) => x);
      dateTimeForm.secureNtpServersArray = secureNtpArray.filter((x) => x);

      if (isManual) {
        const isUtcDisplay = this.$store.getters['global/isUtcDisplay'];
        let date;
        if (isUtcDisplay) {
          // Create UTC Date
          date = this.getUtcDate(this.form.manual.date, this.form.manual.time);
          dateTimeForm.updatedDateTime = date.toISOString().split('.')[0];
        } else {
          // Create local Date
          date = new Date(`${this.form.manual.date} ${this.form.manual.time}`);
          let options = {
            timeZone: this.form.ntp.timeZoneName,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          };
          dateTimeForm.updatedDateTime = new Intl.DateTimeFormat(
            'en-CA',
            options,
          )
            .format(date)
            .replace(', ', 'T');
        }
      }
      // Update local state for both NTP and Secure NTP
      if (isNTPEnabled) {
        [this.ntpServers[0], this.ntpServers[1], this.ntpServers[2]] = [
          ...dateTimeForm.ntpServersArray,
        ];
        this.setNtpValues();
      }
      if (isSecureNTPEnabled) {
        [
          this.secureNtpServers[0],
          this.secureNtpServers[1],
          this.secureNtpServers[2],
        ] = [...dateTimeForm.secureNtpServersArray];
        this.setSecureNtpValues();
      }
      this.$store
        .dispatch('dateTime/updateDateTime', dateTimeForm)
        .then((success) => {
          // Update BMC time immediately for manual date/time changes
          if (isManual) {
            this.$store.dispatch('global/getBmcTime');
          }
          // Shift address up if second address is empty
          // to avoid refreshing after delay when updating NTP
          if (
            isNTPEnabled &&
            !this.form.ntp.secondAddress &&
            this.form.ntp.thirdAddress
          ) {
            this.form.ntp.secondAddress = this.form.ntp.thirdAddress;
            this.form.ntp.thirdAddress = '';
          }
          return success;
        })
        .then((success) => {
          // For NTP or Secure NTP changes, wait before refreshing to allow server time sync
          if (isNTPEnabled || isSecureNTPEnabled) {
            setTimeout(() => {
              this.$store.dispatch('global/getBmcTime');
              this.$store.dispatch('dateTime/getNtpData');
              this.successToast(success);
              this.endLoader();
            }, 5000);
          } else {
            // For manual changes, also refresh NTP data immediately
            this.$store.dispatch('dateTime/getNtpData');
            this.successToast(success);
            this.endLoader();
          }
        })
        .catch(({ message }) => {
          this.errorToast(message);
          this.endLoader();
        })
        .finally(() => {
          this.$v.form.$reset();
        });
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
    ntpServerValidation(value) {
      if (
        !/^$/gi.test(value) &&
        (!(
          /^(([a-zA-Z]{1})|([a-zA-Z]{1}[a-zA-Z]{1})|([a-zA-Z]{1}[0-9]{1})|([0-9]{1}[a-zA-Z]{1})|([a-zA-Z0-9][a-zA-Z0-9-_]{1,61}[a-zA-Z0-9]))(.*\.)?.*\.([a-zA-Z]{2,6}|[a-zA-Z0-9-]{2,30}\.[a-zA-Z]{2,3})$/gi.test(
            value,
          ) ||
          /((^\s*((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))\s*$)|(^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$))/gi.test(
            value,
          )
        ) ||
          String(value).charAt(0) == '0' ||
          '#255.255.255.0#0.24.56.4#255.255.255.255#'.indexOf(
            '#' + value + '#',
          ) > -1 ||
          !/^([a-z0-9\\S\\_\\-\\.\\:]+)$/.test(value))
      ) {
        return false;
      } else {
        return true;
      }
    },
  },
};
</script>

<style scoped lang="scss">
@import './DateTime.styles.scss';

.b-form-datepicker {
  z-index: auto;
}
</style>
