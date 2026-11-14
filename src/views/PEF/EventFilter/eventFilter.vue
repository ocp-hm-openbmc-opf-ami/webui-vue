<template>
  <b-container fluid="xl">
    <div class="event-filter-header" data-test-id="eventFilter-header-page">
      <div class="event-filter-header-content">
        <div class="d-flex align-items-center">
          <h1 data-test-id="eventFilter-title-page">
            {{ $t('appPageTitle.eventFilter') }}
          </h1>
          <b-icon-question-circle
            v-b-tooltip.click
            data-test-id="eventFilter-icon-helpToggle"
            :title="$t('pageEventFilter.helpToggle')"
            class="help-toggle-icon ml-2"
            :class="{ 'help-active': showHelp }"
            font-scale="1"
            @click="showHelp = !showHelp"
          />
        </div>
        <p
          class="header-description"
          data-test-id="eventFilter-text-pageDescription"
        >
          {{ $t('pageEventFilter.pageDescription') }}
        </p>
      </div>
    </div>
    <div class="event-filter-section">
      <b-form
        novalidate
        data-test-id="eventFilter-container-retrySettingsForm"
        @submit.prevent="handleSubmit"
      >
        <!-- Retry Settings Card -->
        <div
          class="event-filter-card"
          data-test-id="eventFilter-card-retrySettings"
        >
          <div
            class="event-filter-card-header"
            data-test-id="eventFilter-header-retrySettings"
          >
            <div class="header-title">
              <icon-event-filter
                class="mr-2"
                data-test-id="eventFilter-icon-retrySettings"
              />
              <h3 data-test-id="eventFilter-title-retrySettings">
                {{ $t('pageEventFilter.sectionTitle') }}
              </h3>
            </div>
            <div class="d-flex align-items-center ml-auto">
              <span
                class="mr-2 text-white"
                data-test-id="eventFilter-label-enableAllEvents"
                >{{ $t('pageEventFilter.enableAllEvents') }}</span
              >
              <b-form-checkbox
                v-model="retryEventStatus.retryEnableStatus"
                data-test-id="alert-input-enable"
                switch
                :disabled="isButtonDisabled"
              />
            </div>
          </div>
          <div class="event-filter-card-content">
            <b-row v-if="retryEventStatus.retryEnableStatus" class="mt-1">
              <b-col lg="3">
                <b-form-group
                  label-for="alertLimits"
                  data-test-id="eventFilter-label-alertLimits"
                >
                  <template #label>
                    {{ $t('pageEventFilter.alertLimits') }}
                    <b-icon-question-circle
                      v-show="showHelp"
                      v-b-tooltip.hover
                      data-test-id="eventFilter-icon-alertLimitsHelp"
                      :title="$t('pageEventFilter.alertLimitsTooltip')"
                      class="ml-1 align-middle"
                    />
                  </template>
                  <b-form-input
                    id="alertLimits"
                    v-model="retryEventStatus.alertLimits"
                    type="text"
                    data-test-id="userManagement-input-alertLimits"
                    aria-describedby="alertLimits-help-block"
                    :state="getValidationState($v.retryEventStatus.alertLimits)"
                    @blur="$v.retryEventStatus.alertLimits.$touch()"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="eventFilter-text-alertLimitsInvalid"
                  >
                    <template v-if="!$v.retryEventStatus.alertLimits.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.retryEventStatus.alertLimits.required &&
                        !$v.retryEventStatus.alertLimits.range
                      "
                    >
                      {{ $t('pageEventFilter.form.maxAlertLimitRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
              <b-col lg="3">
                <b-form-group
                  label-for="retryCount"
                  data-test-id="eventFilter-label-retryCount"
                >
                  <template #label>
                    {{ $t('pageEventFilter.retryCount') }}
                    <b-icon-question-circle
                      v-show="showHelp"
                      v-b-tooltip.hover
                      data-test-id="eventFilter-icon-retryCountHelp"
                      :title="$t('pageEventFilter.retryCountTooltip')"
                      class="ml-1 align-middle"
                    />
                  </template>
                  <b-form-input
                    id="retryCount"
                    v-model="retryEventStatus.retryCount"
                    type="text"
                    data-test-id="userManagement-input-retryCount"
                    aria-describedby="retryCount-help-block"
                    :state="getValidationState($v.retryEventStatus.retryCount)"
                    @blur="$v.retryEventStatus.retryCount.$touch()"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="eventFilter-text-retryCountInvalid"
                  >
                    <template v-if="!$v.retryEventStatus.retryCount.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.retryEventStatus.retryCount.required &&
                        !$v.retryEventStatus.retryCount.range
                      "
                    >
                      {{ $t('pageEventFilter.form.maxRetryCountRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
              <b-col lg="3">
                <b-form-group
                  label-for="timeInterval"
                  data-test-id="eventFilter-label-timeInterval"
                >
                  <template #label>
                    {{ $t('pageEventFilter.timeInterval') }}
                    <b-icon-question-circle
                      v-show="showHelp"
                      v-b-tooltip.hover
                      data-test-id="eventFilter-icon-timeIntervalHelp"
                      :title="$t('pageEventFilter.timeIntervalTooltip')"
                      class="ml-1 align-middle"
                    />
                  </template>
                  <b-form-input
                    id="timeInterval"
                    v-model="retryEventStatus.timeInterval"
                    type="text"
                    data-test-id="userManagement-input-timeInterval"
                    aria-describedby="timeInterval-help-block"
                    :state="
                      getValidationState($v.retryEventStatus.timeInterval)
                    "
                    @blur="$v.retryEventStatus.timeInterval.$touch()"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="eventFilter-text-timeIntervalInvalid"
                  >
                    <template v-if="!$v.retryEventStatus.timeInterval.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.retryEventStatus.timeInterval.required &&
                        !$v.retryEventStatus.timeInterval.range
                      "
                    >
                      {{ $t('pageEventFilter.form.maxTimeIntervalRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </b-form-group>
              </b-col>
              <b-col lg="2" class="d-flex align-items-center">
                <b-btn
                  variant="primary"
                  type="submit"
                  data-test-id="eventFilter-button-saveSettings"
                  :disabled="loading || isButtonDisabled"
                  class="save-btn w-100"
                >
                  <icon-save />
                  {{ $t('global.action.save') }}
                </b-btn>
              </b-col>
            </b-row>
          </div>
        </div>
      </b-form>
    </div>

    <!-- Table Section -->
    <div class="event-filter-card" data-test-id="eventFilter-card-filtersTable">
      <div
        class="event-filter-card-header"
        data-test-id="eventFilter-header-filtersTable"
      >
        <div class="header-title">
          <icon-destination-type
            class="mr-2"
            data-test-id="eventFilter-icon-filtersTable"
          />
          <h3 data-test-id="eventFilter-title-filtersTable">
            {{ $t('pageEventFilter.sectionTitle') }}
          </h3>
        </div>
      </div>
      <div class="table-container-wrapper">
        <div class="table-scroll-container">
          <b-table
            data-test-id="eventFilter-table-filters"
            responsive="md"
            hover
            show-empty
            :busy="loading"
            :fields="fields"
            :items="filters"
            :per-page="perPage"
            :current-page="currentPage"
            :empty-text="$t('global.table.emptyMessage')"
          >
            <template #table-busy>
              <div
                class="text-center my-2"
                data-test-id="eventFilter-container-tableBusy"
              >
                <b-spinner
                  class="align-middle mr-2"
                  data-test-id="eventFilter-icon-loadingSpinner"
                ></b-spinner>
                <strong data-test-id="eventFilter-text-loading">
                  {{ $t('global.status.loading') }}
                </strong>
              </div>
            </template>

            <template #cell(SensorType)="data">
              <span
                :data-test-id="`eventFilter-value-sensorType-${data.index}`"
              >
                {{ getSensorTypeDisplay(data.item.SensorType) }}
              </span>
            </template>

            <template #cell(SensorName)="data">
              <span
                :data-test-id="`eventFilter-value-sensorName-${data.index}`"
              >
                {{
                  getSensorNameDisplay(
                    data.item.SensorType,
                    data.item.SensorName,
                  )
                }}
              </span>
            </template>

            <template #cell(EvtFilterAction)="data">
              <span
                :data-test-id="`eventFilter-value-evtFilterAction-${data.index}`"
              >
                {{ getEvtFilterActionText(data.item.EvtFilterAction) }}
              </span>
            </template>

            <template #cell(EventSeverity)="{ item, index }">
              <div
                class="severity-cell"
                :data-test-id="`eventFilter-cell-eventSeverity-${index}`"
              >
                <div class="severity-icon">
                  <status-icon
                    v-if="item.EventSeverity"
                    :data-test-id="`eventFilter-icon-eventSeverity-${index}`"
                    :status="statusIcon(item.EventSeverity)"
                  />
                </div>
                <span
                  v-if="item.EventSeverity === 'OK'"
                  class="severity-text severity-ok"
                  :data-test-id="`eventFilter-status-eventSeverity-${index}`"
                  >{{ $t('global.action.ok') }}</span
                >
                <span
                  v-else-if="item.EventSeverity === 'Warning'"
                  class="severity-text severity-warning"
                  :data-test-id="`eventFilter-status-eventSeverity-${index}`"
                  >{{ $t('global.action.warning') }}</span
                >
                <span
                  v-else-if="item.EventSeverity === 'Critical'"
                  class="severity-text severity-critical"
                  :data-test-id="`eventFilter-status-eventSeverity-${index}`"
                  >{{ $t('global.action.critical') }}</span
                >
                <span
                  v-else
                  class="severity-text severity-default"
                  :data-test-id="`eventFilter-status-eventSeverity-${index}`"
                  >{{ item.EventSeverity }}</span
                >
              </div>
            </template>

            <template #cell(actions)="{ item, index }">
              <div
                class="table-row-actions"
                :data-test-id="`eventFilter-container-rowActions-${index}`"
              >
                <button
                  v-if="item.uri"
                  :data-test-id="`eventFilter-button-onEditFilter-${index}`"
                  class="action-btn action-edit"
                  :disabled="isButtonDisabled"
                  :title="$t('pageEventFilter.editEventFilter')"
                  @click="onEditFilter(item)"
                >
                  <icon-edit />
                </button>
                <button
                  v-if="item.uri"
                  :data-test-id="`eventFilter-button-onDeleteFilter-${index}`"
                  class="action-btn action-delete"
                  :disabled="isButtonDisabled"
                  :title="$t('pageEventFilter.deleteEventFilter')"
                  @click="onDeleteFilter(item)"
                >
                  <icon-trashcan />
                </button>
              </div>
            </template>
          </b-table>
        </div>
      </div>
      <b-row v-if="!loading && filters.length" class="px-3 pb-2">
        <b-col>
          <b-pagination
            v-model="currentPage"
            data-test-id="eventFilter-pagination"
            :total-rows="filters.length"
            :per-page="perPage"
            aria-controls="event-filter-table"
            first-number
            last-number
          >
            <template #first-text>
              <span data-test-id="eventFilter-pagination-firstPage"
                >&laquo;</span
              >
            </template>
            <template #prev-text>
              <span data-test-id="eventFilter-pagination-prevPage"
                >&lsaquo;</span
              >
            </template>
            <template #page="{ page }">
              <span :data-test-id="`eventFilter-pagination-page-${page}`">{{
                page
              }}</span>
            </template>
            <template #ellipsis-text>
              <span data-test-id="eventFilter-pagination-ellipsis"
                >&hellip;</span
              >
            </template>
            <template #next-text>
              <span data-test-id="eventFilter-pagination-nextPage"
                >&rsaquo;</span
              >
            </template>
            <template #last-text>
              <span data-test-id="eventFilter-pagination-lastPage"
                >&raquo;</span
              >
            </template>
          </b-pagination>
        </b-col>
      </b-row>
    </div>
    <b-modal
      id="event-filter-modal"
      data-test-id="eventFilter-modal-eventFilter"
      :title="modalTitle"
      size="lg"
      @hidden="resetModal"
      @ok="handleModalOk"
    >
      <b-form data-test-id="eventFilter-container-eventFilterForm">
        <b-row>
          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventFilterTableEntry"
            :label="$t('pageEventFilter.EventFilterTableEntry')"
            label-for="event-filter-entry"
          >
            <b-form-input
              id="event-filter-entry"
              v-model.number="form.EventFilterTableEntry"
              data-test-id="eventFilter-input-eventFilterEntry"
              type="number"
              min="1"
              max="40"
              readonly
              disabled
            ></b-form-input>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-filterConfig"
            :label="$t('pageEventFilter.FilterConfig')"
            label-for="filter-config"
          >
            <b-form-select
              id="filter-config"
              v-model.number="form.FilterConfig"
              data-test-id="eventFilter-select-filterConfig"
              :options="filterConfigOptions"
              :state="getFieldState('FilterConfig')"
              @change="touchField('FilterConfig')"
            ></b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-filterConfigInvalid"
            >
              {{ getFieldError('FilterConfig') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-evtFilterAction"
            :label="$t('pageEventFilter.EvtFilterAction')"
            label-for="evt-filter-action"
          >
            <b-form-select
              id="evt-filter-action"
              v-model.number="form.EvtFilterAction"
              data-test-id="eventFilter-select-evtFilterAction"
              :options="evtFilterActionOptions"
              :state="getFieldState('EvtFilterAction')"
              @change="touchField('EvtFilterAction')"
            ></b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-evtFilterActionInvalid"
            >
              {{ getFieldError('EvtFilterAction') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-alertPolicyNum"
            :label="$t('pageEventFilter.AlertPolicyNum')"
            label-for="alert-policy-num"
          >
            <b-form-input
              id="alert-policy-num"
              v-model.number="form.AlertPolicyNum"
              data-test-id="eventFilter-input-alertPolicyNum"
              type="number"
              min="0"
              max="127"
              :state="getFieldState('AlertPolicyNum')"
              @input="touchField('AlertPolicyNum')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-alertPolicyNumInvalid"
            >
              {{ getFieldError('AlertPolicyNum') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventSeverity"
            :label="$t('pageEventFilter.EventSeverity')"
            label-for="event-severity"
          >
            <b-form-select
              id="event-severity"
              v-model="form.EventSeverity"
              data-test-id="eventFilter-select-eventSeverity"
              :options="eventSeverityOptions"
              :state="getFieldState('EventSeverity')"
              @change="touchField('EventSeverity')"
            ></b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventSeverityInvalid"
            >
              {{ getFieldError('EventSeverity') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-genIdByte1"
            :label="$t('pageEventFilter.GenIDByte1')"
            label-for="gen-id-byte1"
          >
            <b-form-input
              id="gen-id-byte1"
              v-model.number="form.GenIDByte1"
              data-test-id="eventFilter-input-genIdByte1"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('GenIDByte1')"
              @input="touchField('GenIDByte1')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-genIdByte1Invalid"
            >
              {{ getFieldError('GenIDByte1') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-genIdByte2"
            :label="$t('pageEventFilter.GenIDByte2')"
            label-for="gen-id-byte2"
          >
            <b-form-input
              id="gen-id-byte2"
              v-model.number="form.GenIDByte2"
              data-test-id="eventFilter-input-genIdByte2"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('GenIDByte2')"
              @input="touchField('GenIDByte2')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-genIdByte2Invalid"
            >
              {{ getFieldError('GenIDByte2') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-sensorType"
            :label="$t('pageEventFilter.SensorType')"
            label-for="sensor-type"
          >
            <b-form-select
              id="sensor-type"
              v-model="selectedSensorType"
              data-test-id="eventFilter-select-sensorType"
              :options="sensorTypeOptions"
              @change="onSensorTypeChange"
            ></b-form-select>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-sensorName"
            :label="$t('pageEventFilter.SensorName')"
            label-for="sensor-name"
          >
            <b-form-select
              id="sensor-name"
              v-model="selectedSensorName"
              data-test-id="eventFilter-select-sensorName"
              :options="sensorNameOptions"
              @change="onSensorNameChange"
            ></b-form-select>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventTrigger"
            :label="$t('pageEventFilter.EventTrigger')"
            label-for="event-trigger"
          >
            <b-form-input
              id="event-trigger"
              v-model.number="form.EventTrigger"
              data-test-id="eventFilter-input-eventTrigger"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventTrigger')"
              @input="touchField('EventTrigger')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventTriggerInvalid"
            >
              {{ getFieldError('EventTrigger') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData1OffsetMask"
            :label="$t('pageEventFilter.EventData1OffsetMask')"
            label-for="event-data1-offset-mask"
          >
            <b-form-input
              id="event-data1-offset-mask"
              v-model.number="form.EventData1OffsetMask"
              data-test-id="eventFilter-input-eventData1OffsetMask"
              type="number"
              min="0"
              max="65535"
              :state="getFieldState('EventData1OffsetMask')"
              @input="touchField('EventData1OffsetMask')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData1OffsetMaskInvalid"
            >
              {{ getFieldError('EventData1OffsetMask') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData1AndMask"
            :label="$t('pageEventFilter.EventData1ANDMask')"
            label-for="event-data1-and-mask"
          >
            <b-form-input
              id="event-data1-and-mask"
              v-model.number="form.EventData1ANDMask"
              data-test-id="eventFilter-input-eventData1AndMask"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData1ANDMask')"
              @input="touchField('EventData1ANDMask')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData1AndMaskInvalid"
            >
              {{ getFieldError('EventData1ANDMask') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData1Cmp1"
            :label="$t('pageEventFilter.EventData1Cmp1')"
            label-for="event-data1-cmp1"
          >
            <b-form-input
              id="event-data1-cmp1"
              v-model.number="form.EventData1Cmp1"
              data-test-id="eventFilter-input-eventData1Cmp1"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData1Cmp1')"
              @input="touchField('EventData1Cmp1')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData1Cmp1Invalid"
            >
              {{ getFieldError('EventData1Cmp1') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData1Cmp2"
            :label="$t('pageEventFilter.EventData1Cmp2')"
            label-for="event-data1-cmp2"
          >
            <b-form-input
              id="event-data1-cmp2"
              v-model.number="form.EventData1Cmp2"
              data-test-id="eventFilter-input-eventData1Cmp2"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData1Cmp2')"
              @input="touchField('EventData1Cmp2')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData1Cmp2Invalid"
            >
              {{ getFieldError('EventData1Cmp2') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData2AndMask"
            :label="$t('pageEventFilter.EventData2ANDMask')"
            label-for="event-data2-and-mask"
          >
            <b-form-input
              id="event-data2-and-mask"
              v-model.number="form.EventData2ANDMask"
              data-test-id="eventFilter-input-eventData2AndMask"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData2ANDMask')"
              @input="touchField('EventData2ANDMask')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData2AndMaskInvalid"
            >
              {{ getFieldError('EventData2ANDMask') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData2Cmp1"
            :label="$t('pageEventFilter.EventData2Cmp1')"
            label-for="event-data2-cmp1"
          >
            <b-form-input
              id="event-data2-cmp1"
              v-model.number="form.EventData2Cmp1"
              data-test-id="eventFilter-input-eventData2Cmp1"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData2Cmp1')"
              @input="touchField('EventData2Cmp1')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData2Cmp1Invalid"
            >
              {{ getFieldError('EventData2Cmp1') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData2Cmp2"
            :label="$t('pageEventFilter.EventData2Cmp2')"
            label-for="event-data2-cmp2"
          >
            <b-form-input
              id="event-data2-cmp2"
              v-model.number="form.EventData2Cmp2"
              data-test-id="eventFilter-input-eventData2Cmp2"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData2Cmp2')"
              @input="touchField('EventData2Cmp2')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData2Cmp2Invalid"
            >
              {{ getFieldError('EventData2Cmp2') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData3AndMask"
            :label="$t('pageEventFilter.EventData3ANDMask')"
            label-for="event-data3-and-mask"
          >
            <b-form-input
              id="event-data3-and-mask"
              v-model.number="form.EventData3ANDMask"
              data-test-id="eventFilter-input-eventData3AndMask"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData3ANDMask')"
              @input="touchField('EventData3ANDMask')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData3AndMaskInvalid"
            >
              {{ getFieldError('EventData3ANDMask') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData3Cmp1"
            :label="$t('pageEventFilter.EventData3Cmp1')"
            label-for="event-data3-cmp1"
          >
            <b-form-input
              id="event-data3-cmp1"
              v-model.number="form.EventData3Cmp1"
              data-test-id="eventFilter-input-eventData3Cmp1"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData3Cmp1')"
              @input="touchField('EventData3Cmp1')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData3Cmp1Invalid"
            >
              {{ getFieldError('EventData3Cmp1') }}
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="eventFilter-label-eventData3Cmp2"
            :label="$t('pageEventFilter.EventData3Cmp2')"
            label-for="event-data3-cmp2"
          >
            <b-form-input
              id="event-data3-cmp2"
              v-model.number="form.EventData3Cmp2"
              data-test-id="eventFilter-input-eventData3Cmp2"
              type="number"
              min="0"
              max="255"
              :state="getFieldState('EventData3Cmp2')"
              @input="touchField('EventData3Cmp2')"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="eventFilter-text-eventData3Cmp2Invalid"
            >
              {{ getFieldError('EventData3Cmp2') }}
            </b-form-invalid-feedback>
          </b-form-group>
        </b-row>
      </b-form>

      <template #modal-footer="{ ok, cancel }">
        <b-button
          data-test-id="eventFilter-button-cancel"
          variant="secondary"
          @click="cancel()"
        >
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          data-test-id="eventFilter-button-ok"
          variant="primary"
          @click="ok()"
        >
          <icon-save class="mr-1" data-test-id="eventFilter-icon-save" />
          {{ $t('global.action.save') }}
        </b-button>
      </template>
    </b-modal>
  </b-container>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { requiredIf } from 'vuelidate/lib/validators';
import { mapGetters } from 'vuex';

import IconSave from '@carbon/icons-vue/es/save/20';
import IconEventFilter from '@carbon/icons-vue/es/settings--adjust/20';
import IconDestinationType from '@carbon/icons-vue/es/send--alt/20';
import IconEdit from '@carbon/icons-vue/es/edit/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import StatusIcon from '@/components/Global/StatusIcon';
import { privilegesId } from '@/store/modules/GlobalStore';

export default {
  name: 'EventFilterTable',
  components: {
    IconSave,
    IconEventFilter,
    IconDestinationType,
    IconEdit,
    IconTrashcan,
    StatusIcon,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  data() {
    return {
      retryEventStatus: {
        retryEnableStatus: false,
        alertLimits: '',
        retryCount: '',
        timeInterval: '',
      },
      currentPage: 1,
      perPage: 15,
      modalTitle: this.$t('pageEventFilter.editEventFilter'),
      currentItem: null,
      showValidation: false,
      validationErrors: {},
      selectedSensorType: '',
      selectedSensorName: '',
      form: {
        EventFilterTableEntry: 1,
        FilterConfig: 0,
        EvtFilterAction: 0,
        AlertPolicyNum: 0,
        EventSeverity: 'Critical',
        GenIDByte1: 0,
        GenIDByte2: 0,
        SensorType: '',
        SensorName: '',
        EventTrigger: 0,
        EventData1OffsetMask: 0,
        EventData1ANDMask: 0,
        EventData1Cmp1: 0,
        EventData1Cmp2: 0,
        EventData2ANDMask: 0,
        EventData2Cmp1: 0,
        EventData2Cmp2: 0,
        EventData3ANDMask: 0,
        EventData3Cmp1: 0,
        EventData3Cmp2: 0,
      },
      fields: [
        {
          key: 'EventFilterTableEntry',
          label: this.$t('pageEventFilter.EventFilterTableEntry'),
          sortable: true,
        },
        {
          key: 'id',
          label: this.$t('pageEventFilter.Id'),
          sortable: true,
        },
        {
          key: 'FilterConfig',
          label: this.$t('pageEventFilter.FilterConfig'),
          sortable: true,
        },
        {
          key: 'EvtFilterAction',
          label: this.$t('pageEventFilter.EvtFilterAction'),
          sortable: true,
        },
        {
          key: 'AlertPolicyNum',
          label: this.$t('pageEventFilter.AlertPolicyNum'),
          sortable: true,
        },
        {
          key: 'EventSeverity',
          label: this.$t('pageEventFilter.EventSeverity'),
          sortable: true,
        },
        {
          key: 'SensorType',
          label: this.$t('pageEventFilter.SensorType'),
          sortable: true,
        },
        {
          key: 'SensorName',
          label: this.$t('pageEventFilter.SensorName'),
          sortable: true,
        },
        {
          key: 'actions',
          label: this.$t('pageEventFilter.actions'),
          class: 'text-right',
        },
      ],
      eventSeverityOptions: [
        { value: 'Information', text: 'Information' },
        { value: 'OK', text: 'OK' },
        { value: 'Warning', text: 'Warning' },
        { value: 'Critical', text: 'Critical' },
        { value: 'All', text: 'All' },
      ],
      evtFilterActionOptions: [
        { value: 0, text: 'None' },
        { value: 2, text: 'Power Down' },
        { value: 4, text: 'Reset' },
        { value: 8, text: 'Power Cycle' },
        { value: 17, text: 'OEM Action' },
      ],
      filterConfigOptions: [
        { value: 0, text: '0' },
        { value: 64, text: '64' },
        { value: 128, text: '128' },
        { value: 192, text: '192' },
      ],
      showHelp: false,
    };
  },
  computed: {
    ...mapGetters('eventFilter', [
      'filters',
      'sensorTypeOptions',
      'sensorNameOptionsByType',
      'resolveSensorTypeByValue',
      'resolveSensorNameByValue',
      'list4Defaults',
    ]),
    ...mapGetters('global', ['userPrivilege']),
    loading: {
      get() {
        return this.$store.getters['eventFilter/loading'];
      },
      set(value) {
        this.$store.commit('eventFilter/setLoading', value);
      },
    },
    sensorNameOptions() {
      return this.sensorNameOptionsByType(this.selectedSensorType);
    },
    isButtonDisabled() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  async created() {
    this.eventFilterInit();
    await this.loadData();
  },
  validations() {
    return {
      retryEventStatus: {
        alertLimits: {
          required: requiredIf(function () {
            return this.retryEventStatus.retryEnableStatus;
          }),
          range: function (val) {
            return this.retryEventStatus.retryEnableStatus
              ? this.validateRange(val, 0, 100)
              : true;
          },
        },
        retryCount: {
          required: requiredIf(function () {
            return this.retryEventStatus.retryEnableStatus;
          }),
          range: function (val) {
            return this.retryEventStatus.retryEnableStatus
              ? this.validateRange(val, 0, 10)
              : true;
          },
        },
        timeInterval: {
          required: requiredIf(function () {
            return this.retryEventStatus.retryEnableStatus;
          }),
          range: function (val) {
            return this.retryEventStatus.retryEnableStatus
              ? this.validateRange(val, 0, 3600)
              : true;
          },
        },
      },
    };
  },
  methods: {
    // precheck if the value is a number and within the specified range
    validateNumericInput(value, min, max) {
      if (value === null || value === undefined || value === '') {
        return false;
      }

      if (typeof value === 'string') {
        if (/\s/.test(value) || !/^(?:0|[1-9]\d*)$/.test(value)) {
          return false;
        }
        value = Number(value);
      }

      if (typeof value !== 'number' || !Number.isInteger(value)) {
        return false;
      }

      return value >= min && value <= max;
    },
    eventFilterInit() {
      this.$store.dispatch('eventFilter/fetchRetryValues').finally(() => {
        this.retryEventStatus =
          this.$store.getters['eventFilter/getRetryValues'];
      });
    },
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.startLoader();
      const retryEventStatusValue = {};
      retryEventStatusValue.RetryEnable =
        this.retryEventStatus.retryEnableStatus;
      if (this.retryEventStatus.retryCount !== '') {
        retryEventStatusValue.RetryCountLimit = parseInt(
          this.retryEventStatus.retryCount,
        );
      }
      if (this.retryEventStatus.timeInterval !== '') {
        retryEventStatusValue.RetryTimeInterval = parseInt(
          this.retryEventStatus.timeInterval,
        );
      }
      if (this.retryEventStatus.alertLimits !== '') {
        retryEventStatusValue.PendingAlertsLimit = parseInt(
          this.retryEventStatus.alertLimits,
        );
      }
      this.$store
        .dispatch('eventFilter/setRetryValues', {
          retryEventStatusValue,
        })
        .then((success) => {
          this.successToast(success);
          this.eventFilterInit();
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.endLoader();
        });
    },
    async loadData() {
      this.startLoader();
      try {
        await this.$store.dispatch('eventFilter/getAllFilters');
        this.applyList4Defaults();
      } catch (error) {
        this.errorToast(this.$t('pageEventFilter.toast.errorEventFilterMsg'));
      } finally {
        this.endLoader();
      }
    },

    applyList4Defaults() {
      const resolvedSensorType = this.resolveSensorTypeByValue(
        this.list4Defaults.SensorType,
      );
      this.selectedSensorType = this.sensorTypeOptions.some(
        (option) => option.value === resolvedSensorType,
      )
        ? resolvedSensorType
        : this.sensorTypeOptions[0]?.value || '';
      this.selectedSensorName = this.resolveSensorNameByValue(
        this.selectedSensorType,
        this.list4Defaults.SensorName,
      );
      this.form.EventSeverity = this.list4Defaults.EventSeverity;
      this.form.SensorType = this.selectedSensorType;
      this.form.SensorName = this.selectedSensorName;
    },

    getSensorTypeDisplay(sensorType) {
      const value = this.resolveSensorTypeByValue(sensorType);
      return value || 'All Sensor Types';
    },

    getSensorNameDisplay(sensorType, sensorName) {
      const value = this.resolveSensorNameByValue(sensorType, sensorName);
      return value === 'ALL' ? '' : value;
    },

    getEvtFilterActionText(actionValue) {
      const option = this.evtFilterActionOptions.find(
        (item) => item.value === actionValue,
      );
      return option ? option.text : actionValue;
    },

    onSensorTypeChange(value) {
      this.selectedSensorType = value || this.sensorTypeOptions[0]?.value || '';
      this.selectedSensorName = '';
      this.form.SensorType = this.selectedSensorType;
      this.form.SensorName = this.selectedSensorName;
    },

    onSensorNameChange(value) {
      this.selectedSensorName = value && value !== 'ALL' ? value : '';
      this.form.SensorType = this.selectedSensorType;
      this.form.SensorName = this.selectedSensorName;
    },

    onEditFilter(item) {
      this.currentItem = item;
      this.modalTitle = this.$t('pageEventFilter.editEventFilter');

      const resolvedSensorType = this.resolveSensorTypeByValue(item.SensorType);
      const resolvedSensorName = this.resolveSensorNameByValue(
        resolvedSensorType,
        item.SensorName,
      );

      this.selectedSensorType = resolvedSensorType;
      this.selectedSensorName = resolvedSensorName;

      this.form = {
        EventFilterTableEntry: item.EventFilterTableEntry,
        FilterConfig: item.FilterConfig,
        EvtFilterAction: item.EvtFilterAction,
        AlertPolicyNum: item.AlertPolicyNum,
        EventSeverity: item.EventSeverity || this.list4Defaults.EventSeverity,
        GenIDByte1: item.GenIDByte1,
        GenIDByte2: item.GenIDByte2,
        SensorType: resolvedSensorType,
        SensorName: resolvedSensorName,
        EventTrigger: item.EventTrigger,
        EventData1OffsetMask: item.EventData1OffsetMask,
        EventData1ANDMask: item.EventData1ANDMask,
        EventData1Cmp1: item.EventData1Cmp1,
        EventData1Cmp2: item.EventData1Cmp2,
        EventData2ANDMask: item.EventData2ANDMask,
        EventData2Cmp1: item.EventData2Cmp1,
        EventData2Cmp2: item.EventData2Cmp2,
        EventData3ANDMask: item.EventData3ANDMask,
        EventData3Cmp1: item.EventData3Cmp1,
        EventData3Cmp2: item.EventData3Cmp2,
      };
      this.$bvModal.show('event-filter-modal');
    },

    async onDeleteFilter(item) {
      this.$bvModal
        .msgBoxConfirm(
          this.$t('pageEventFilter.modal.deleteConfirmMessage', {
            index: item.id || item.index,
          }),
          {
            title: this.$t('pageEventFilter.modal.deleteConfirmTitle'),
            okTitle: this.$t('global.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            okVariant: 'danger',
          },
        )
        .then(async (confirmed) => {
          if (!confirmed) return;

          this.startLoader();
          try {
            const message = await this.$store.dispatch(
              'eventFilter/deleteFilter',
              item.uri,
            );
            this.successToast(message);
          } catch (error) {
            this.errorToast(error.message);
          } finally {
            this.endLoader();
          }
        });
    },

    async handleModalOk(bvModalEvent) {
      bvModalEvent.preventDefault();

      const isValid = this.validateForm();
      if (!isValid) {
        return;
      }

      this.startLoader();
      try {
        const message = await this.$store.dispatch('eventFilter/updateFilter', {
          uri: this.currentItem.uri,
          data: this.form,
        });
        this.successToast(message);
        this.$bvModal.hide('event-filter-modal');
      } catch (error) {
        this.errorToast(error.message);
      } finally {
        this.endLoader();
      }
    },

    validateRange(value, min, max) {
      return this.validateNumericInput(value, min, max);
    },

    validateAllowedValues(value, allowedValues) {
      return allowedValues.includes(value);
    },

    getValidationChecks() {
      return [
        {
          key: 'FilterConfig',
          valid: this.validateAllowedValues(
            this.form.FilterConfig,
            [0, 64, 128, 192],
          ),
          error: this.$t('pageEventFilter.validation.FilterConfig'),
        },
        {
          key: 'EvtFilterAction',
          valid: this.validateRange(this.form.EvtFilterAction, 0, 127),
          error: this.$t('pageEventFilter.validation.EvtFilterAction'),
        },
        {
          key: 'AlertPolicyNum',
          valid: this.validateRange(this.form.AlertPolicyNum, 0, 127),
          error: this.$t('pageEventFilter.validation.AlertPolicyNum'),
        },
        {
          key: 'EventSeverity',
          valid: this.validateAllowedValues(this.form.EventSeverity, [
            'Information',
            'OK',
            'Warning',
            'Critical',
            'All',
          ]),
          error: this.$t('pageEventFilter.validation.EventSeverity'),
        },
        {
          key: 'GenIDByte1',
          valid: this.validateRange(this.form.GenIDByte1, 0, 255),
          error: this.$t('pageEventFilter.validation.GenIDByte1'),
        },
        {
          key: 'GenIDByte2',
          valid: this.validateRange(this.form.GenIDByte2, 0, 255),
          error: this.$t('pageEventFilter.validation.GenIDByte2'),
        },
        {
          key: 'EventTrigger',
          valid: this.validateRange(this.form.EventTrigger, 0, 255),
          error: this.$t('pageEventFilter.validation.EventTrigger'),
        },
        {
          key: 'EventData1OffsetMask',
          valid: this.validateRange(this.form.EventData1OffsetMask, 0, 65535),
          error: this.$t('pageEventFilter.validation.EventData1OffsetMask'),
        },
        {
          key: 'EventData1ANDMask',
          valid: this.validateRange(this.form.EventData1ANDMask, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData1ANDMask'),
        },
        {
          key: 'EventData1Cmp1',
          valid: this.validateRange(this.form.EventData1Cmp1, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData1Cmp1'),
        },
        {
          key: 'EventData1Cmp2',
          valid: this.validateRange(this.form.EventData1Cmp2, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData1Cmp2'),
        },
        {
          key: 'EventData2ANDMask',
          valid: this.validateRange(this.form.EventData2ANDMask, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData2ANDMask'),
        },
        {
          key: 'EventData2Cmp1',
          valid: this.validateRange(this.form.EventData2Cmp1, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData2Cmp1'),
        },
        {
          key: 'EventData2Cmp2',
          valid: this.validateRange(this.form.EventData2Cmp2, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData2Cmp2'),
        },
        {
          key: 'EventData3ANDMask',
          valid: this.validateRange(this.form.EventData3ANDMask, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData3ANDMask'),
        },
        {
          key: 'EventData3Cmp1',
          valid: this.validateRange(this.form.EventData3Cmp1, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData3Cmp1'),
        },
        {
          key: 'EventData3Cmp2',
          valid: this.validateRange(this.form.EventData3Cmp2, 0, 255),
          error: this.$t('pageEventFilter.validation.EventData3Cmp2'),
        },
      ];
    },

    touchField(field) {
      this.showValidation = true;
      const check = this.getValidationChecks().find(
        (item) => item.key === field,
      );
      if (!check) return;

      if (check.valid) {
        this.$delete(this.validationErrors, field);
      } else {
        this.$set(this.validationErrors, field, check.error);
      }
    },

    getFieldState(field) {
      if (!this.showValidation && !this.validationErrors[field]) {
        return null;
      }
      return this.validationErrors[field] ? false : true;
    },

    getFieldError(field) {
      return this.validationErrors[field] || '';
    },

    validateForm() {
      this.showValidation = true;
      const errors = {};
      this.getValidationChecks().forEach((item) => {
        if (!item.valid) {
          errors[item.key] = item.error;
        }
      });
      this.validationErrors = errors;
      return Object.keys(this.validationErrors).length === 0;
    },

    statusIcon(status) {
      switch (status) {
        case 'OK':
          return 'success';
        case 'Warning':
          return 'warning';
        case 'Critical':
          return 'danger';
        default:
          return '';
      }
    },
    resetModal() {
      this.currentItem = null;
      this.showValidation = false;
      this.validationErrors = {};
      this.form = {
        EventFilterTableEntry: 1,
        FilterConfig: 0,
        EvtFilterAction: 0,
        AlertPolicyNum: 0,
        EventSeverity: this.list4Defaults.EventSeverity,
        GenIDByte1: 0,
        GenIDByte2: 0,
        SensorType: this.resolveSensorTypeByValue(
          this.list4Defaults.SensorType,
        ),
        SensorName: this.resolveSensorNameByValue(
          this.list4Defaults.SensorType,
          this.list4Defaults.SensorName,
        ),
        EventTrigger: 0,
        EventData1OffsetMask: 0,
        EventData1ANDMask: 0,
        EventData1Cmp1: 0,
        EventData1Cmp2: 0,
        EventData2ANDMask: 0,
        EventData2Cmp1: 0,
        EventData2Cmp2: 0,
        EventData3ANDMask: 0,
        EventData3Cmp1: 0,
        EventData3Cmp2: 0,
      };
      this.selectedSensorType = this.form.SensorType;
      this.selectedSensorName = this.form.SensorName;
    },
  },
};
</script>

<style lang="scss" src="./EventFilter.scss"></style>
