<template>
  <b-container fluid="xl">
    <!-- Page Header -->
    <div class="addc-header" data-test-id="addc-header-page">
      <div class="addc-header-left">
        <h1 data-test-id="addc-title-page">
          {{ $t('appPageTitle.addc') }}
          <b-icon-question-circle
            v-b-tooltip.hover
            :title="$t('pageAddc.helpToggle') || 'Toggle field help tooltips'"
            class="help-toggle-icon ml-2"
            font-scale="0.85"
            data-test-id="addc-icon-helpToggle"
            @click="showHelp = !showHelp"
          />
        </h1>
        <p data-test-id="addc-text-pageDescription">
          {{ $t('pageAddc.pageDescription') }}
        </p>
      </div>
      <div class="addc-header-stats">
        <div
          class="stat-card-mini"
          :class="items.length > 0 ? 'warning' : ''"
          data-test-id="addc-statCard-crashDumpEntries"
        >
          <div class="stat-content">
            <div
              class="stat-value"
              data-test-id="addc-value-crashDumpEntriesCount"
            >
              {{ items.length }}
            </div>
            <div
              class="stat-label"
              data-test-id="addc-label-crashDumpEntriesCount"
            >
              {{ $t('pageAddc.crashDumpEntries') || 'Crash Dumps' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Configuration Card -->
    <div class="addc-card" data-test-id="addc-card-configuration">
      <div class="addc-card-header" data-test-id="addc-header-configuration">
        <icon-settings />
        {{ $t('pageAddc.configurationTitle') || 'ADDC Configuration' }}
      </div>
      <div class="addc-card-body">
        <b-row>
          <b-col md="9">
            <alert
              :show="!hasAddcConfiguration"
              variant="warning"
              class="mb-3"
              data-test-id="addc-alert-serviceUnavailable"
            >
              {{ $t('pageAddc.alert.serviceUnavailable1') }} <br />
              {{ $t('pageAddc.alert.serviceUnavailable2') }}
            </alert>
          </b-col>
        </b-row>
        <!-- Row 1: Error Recovery (col-6) | Harvest (col-4) | Retry (col-2) -->
        <b-row class="polling-grid-row addc-top-row">
          <!-- Error Recovery Mode — col-6 -->
          <b-col cols="12" md="6" class="polling-grid-col">
            <div
              class="polling-card"
              data-test-id="addc-card-errorRecoveryMode"
            >
              <div
                class="polling-card-header"
                data-test-id="addc-header-errorRecoveryMode"
              >
                {{ $t('pageAddc.errorRecoveryMode.errorRecoveryModeTitle') }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageAddc.help.errorRecoveryMode')"
                  class="field-help-icon ml-1"
                  data-test-id="addc-icon-helpErrorRecoveryMode"
                />
              </div>
              <div class="polling-card-body">
                <b-form-radio-group
                  v-model="form.recoveryMode"
                  stacked
                  :disabled="!hasAddcConfiguration"
                  data-test-id="addc-radioGroup-recoveryMode"
                >
                  <b-form-radio
                    value="None"
                    class="mr-3"
                    data-test-id="ncsi-autoFailOverMode"
                  >
                    {{ $t('pageAddc.errorRecoveryMode.none') }}
                  </b-form-radio>
                  <b-form-radio
                    value="WarmReset"
                    class="mr-3"
                    data-test-id="ncsi-manualSwitchMode"
                  >
                    {{ $t('pageAddc.errorRecoveryMode.warmReset') }}
                  </b-form-radio>
                  <b-form-radio
                    value="ColdReset"
                    data-test-id="ncsi-autoFailOverMode-coldReset"
                  >
                    {{ $t('pageAddc.errorRecoveryMode.coldReset') }}
                  </b-form-radio>
                </b-form-radio-group>
              </div>
            </div>
          </b-col>

          <!-- Harvest Options — col-4 -->
          <b-col cols="12" md="4" class="polling-grid-col">
            <div class="polling-card" data-test-id="addc-card-harvestOptions">
              <div
                class="polling-card-header"
                data-test-id="addc-header-harvestOptions"
              >
                {{ $t('pageAddc.harvestOptions') || 'Harvest Options' }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageAddc.help.harvest')"
                  class="field-help-icon ml-1"
                  data-test-id="addc-icon-helpHarvest"
                />
              </div>
              <div class="polling-card-body">
                <div class="harvest-row">
                  <b-form-checkbox
                    v-model="form.harvestUCode"
                    :disabled="!hasAddcConfiguration"
                    data-test-id="addc-checkbox-harvestUCode"
                  >
                    {{ $t('pageAddc.harvestUcode') }}
                  </b-form-checkbox>
                  <b-form-checkbox
                    v-model="form.harvestPPIN"
                    :disabled="!hasAddcConfiguration"
                    data-test-id="addc-checkbox-harvestPPIN"
                  >
                    {{ $t('pageAddc.harvestPpin') }}
                  </b-form-checkbox>
                </div>
              </div>
            </div>
          </b-col>

          <!-- Retry — col-2 -->
          <b-col cols="12" md="2" class="polling-grid-col">
            <div class="polling-card" data-test-id="addc-card-retry">
              <div class="polling-card-header" data-test-id="addc-label-retry">
                {{ $t('pageAddc.retry') }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageAddc.help.retry')"
                  class="field-help-icon ml-1"
                  data-test-id="addc-icon-helpRetry"
                />
              </div>
              <div class="polling-card-body">
                <b-form-input
                  id="retry"
                  v-model="form.retry"
                  type="text"
                  size="sm"
                  :state="getValidationState($v.form.retry)"
                  data-test-id="input-retry"
                />
                <b-form-invalid-feedback
                  role="alert"
                  data-test-id="addc-text-retryInvalidFeedback"
                >
                  <template v-if="!$v.form.retry.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template
                    v-else-if="$v.form.retry.required && !$v.form.retry.pattern"
                  >
                    {{ $t('global.form.invalidFormat') }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </div>
          </b-col>
        </b-row>

        <!-- Polling Configuration — 4|4|4 grid -->
        <div
          class="addc-polling-section"
          data-test-id="addc-section-pollingConfiguration"
        >
          <div
            class="addc-card-header"
            data-test-id="addc-header-pollingConfiguration"
          >
            <icon-settings />
            {{ $t('pageAddc.pollingConfiguration') || 'Polling Configuration' }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageAddc.help.polling')"
              class="field-help-icon ml-2"
              data-test-id="addc-icon-helpPolling"
            />
          </div>

          <b-row class="polling-grid-row">
            <!-- MCA Polling — col-4 -->
            <b-col cols="12" md="4" class="polling-grid-col">
              <div class="polling-card" data-test-id="addc-card-mcaPolling">
                <div class="polling-card-header">
                  <b-form-checkbox
                    v-model="form.mcaPollingEn"
                    :disabled="!hasAddcConfiguration"
                    data-test-id="addc-checkbox-mcaPollingEn"
                    switch
                  >
                    {{ $t('pageAddc.mcaPolling') }}
                  </b-form-checkbox>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageAddc.help.mcaPolling')"
                    class="field-help-icon ml-1"
                    data-test-id="addc-icon-helpMcaPolling"
                  />
                </div>
                <div class="polling-card-body">
                  <div class="polling-period-inline">
                    <label
                      class="period-label"
                      for="mcaPollingPeriod"
                      data-test-id="addc-label-mcaPollingPeriod"
                    >
                      {{ $t('pageAddc.period') }}
                    </label>
                    <b-form-input
                      id="mcaPollingPeriod"
                      v-model="form.mcaPollingPeriod"
                      type="text"
                      size="sm"
                      :disabled="!hasAddcConfiguration || !form.mcaPollingEn"
                      :state="getValidationState($v.form.mcaPollingPeriod)"
                      data-test-id="input-mcaPollingPeriod"
                    />
                  </div>
                  <b-form-invalid-feedback
                    :state="getValidationState($v.form.mcaPollingPeriod)"
                    role="alert"
                    data-test-id="addc-text-mcaPollingPeriodInvalidFeedback"
                  >
                    <template v-if="!$v.form.mcaPollingPeriod.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-else-if="
                        $v.form.mcaPollingPeriod.required &&
                        !$v.form.mcaPollingPeriod.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
              </div>
            </b-col>

            <!-- DRAM CECC Polling — col-4 -->
            <b-col cols="12" md="4" class="polling-grid-col">
              <div
                class="polling-card"
                data-test-id="addc-card-dramCeccPolling"
              >
                <div class="polling-card-header">
                  <b-form-checkbox
                    v-model="form.dramCeccPollingEn"
                    :disabled="!hasAddcConfiguration"
                    data-test-id="addc-checkbox-dramCeccPollingEn"
                    switch
                  >
                    {{ $t('pageAddc.dramCeccPolling') }}
                  </b-form-checkbox>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageAddc.help.dramCeccPolling')"
                    class="field-help-icon ml-1"
                    data-test-id="addc-icon-helpDramCeccPolling"
                  />
                </div>
                <div class="polling-card-body">
                  <div class="polling-period-inline">
                    <label
                      class="period-label"
                      for="dramCeccPollingPeriod"
                      data-test-id="addc-label-dramCeccPollingPeriod"
                    >
                      {{ $t('pageAddc.period') }}
                    </label>
                    <b-form-input
                      id="dramCeccPollingPeriod"
                      v-model="form.dramCeccPollingPeriod"
                      type="text"
                      size="sm"
                      :disabled="
                        !hasAddcConfiguration || !form.dramCeccPollingEn
                      "
                      :state="getValidationState($v.form.dramCeccPollingPeriod)"
                      data-test-id="input-dramCeccPollingPeriod"
                    />
                  </div>
                  <b-form-invalid-feedback
                    :state="getValidationState($v.form.dramCeccPollingPeriod)"
                    role="alert"
                    data-test-id="addc-text-dramCeccPollingPeriodInvalidFeedback"
                  >
                    <template v-if="!$v.form.dramCeccPollingPeriod.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-else-if="
                        $v.form.dramCeccPollingPeriod.required &&
                        !$v.form.dramCeccPollingPeriod.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
              </div>
            </b-col>

            <!-- PCIe AER Polling — col-4 -->
            <b-col cols="12" md="4" class="polling-grid-col">
              <div class="polling-card" data-test-id="addc-card-pcieAerPolling">
                <div class="polling-card-header">
                  <b-form-checkbox
                    v-model="form.pcieAerPollingEn"
                    :disabled="!hasAddcConfiguration"
                    data-test-id="addc-checkbox-pcieAerPollingEn"
                    switch
                  >
                    {{ $t('pageAddc.PCIeAerPolling') }}
                  </b-form-checkbox>
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageAddc.help.pcieAerPolling')"
                    class="field-help-icon ml-1"
                    data-test-id="addc-icon-helpPcieAerPolling"
                  />
                </div>
                <div class="polling-card-body">
                  <div class="polling-period-inline">
                    <label
                      class="period-label"
                      for="pcieAerPollingPeriod"
                      data-test-id="addc-label-pcieAerPollingPeriod"
                    >
                      {{ $t('pageAddc.period') }}
                    </label>
                    <b-form-input
                      id="pcieAerPollingPeriod"
                      v-model="form.pcieAerPollingPeriod"
                      type="text"
                      size="sm"
                      :disabled="
                        !hasAddcConfiguration || !form.pcieAerPollingEn
                      "
                      :state="getValidationState($v.form.pcieAerPollingPeriod)"
                      data-test-id="input-pcieAerPollingPeriod"
                    />
                  </div>
                  <b-form-invalid-feedback
                    :state="getValidationState($v.form.pcieAerPollingPeriod)"
                    role="alert"
                    data-test-id="addc-text-pcieAerPollingPeriodInvalidFeedback"
                  >
                    <template v-if="!$v.form.pcieAerPollingPeriod.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-else-if="
                        $v.form.pcieAerPollingPeriod.required &&
                        !$v.form.pcieAerPollingPeriod.pattern
                      "
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
              </div>
            </b-col>
          </b-row>
        </div>
        <div class="addc-save-row">
          <b-button
            data-test-id="addc-button-onOk"
            variant="primary"
            class="save-btn"
            :disabled="isButtonDisable"
            @click="onOk"
          >
            <icon-save />
            {{ $t('global.action.save') }}
          </b-button>
        </div>
      </div>
    </div>

    <!-- Crash Dump Entries Table -->
    <div class="addc-table-card" data-test-id="addc-card-crashDumpEntries">
      <div
        class="addc-table-header"
        data-test-id="addc-header-crashDumpEntries"
      >
        <div
          class="table-header-left"
          data-test-id="addc-title-crashDumpEntries"
        >
          <icon-download />
          {{ $t('pageAddc.crashDumpEntries') || 'Crash Dump Entries' }}
        </div>
        <div class="table-header-right">
          <search
            :placeholder="$t('pageSessions.table.searchSessions')"
            data-test-id="sessions-input-searchSessions"
            @change-search="onChangeSearchInput"
            @clear-search="onClearSearchInput"
          />
        </div>
      </div>
      <div class="addc-table-body">
        <b-table
          id="table-AutonomousCrashDump"
          responsive="md"
          no-select-on-click
          hover
          :fields="fields"
          :items="items"
          show-empty
          :empty-text="$t('global.table.emptyMessage')"
          :filter="searchFilter"
          :per-page="perPage"
          :current-page="currentPage"
          data-test-id="addc-table-crashDumpEntries"
          @filtered="onFiltered"
        >
          <template #cell(actions)="{ item, index }">
            <icon-download
              :href="item.AdditionalDataURI"
              target="_blank"
              :title="$t('pageAddc.downloadTitle')"
              :data-test-id="`addc-icon-downloadRow-${index}`"
              @click="logEntriesDownload(item)"
            />
          </template>
        </b-table>
      </div>
      <div
        v-if="items.length > 0"
        class="addc-table-footer"
        data-test-id="addc-container-tableFooter"
      >
        <b-form-group
          class="mb-0"
          :label="$t('global.table.itemsPerPage')"
          label-for="pagination-items-per-page"
          data-test-id="addc-group-itemsPerPage"
        >
          <b-form-select
            id="pagination-items-per-page"
            v-model="perPage"
            data-test-id="addc-select-paginationItemsPerPage"
            :options="itemsPerPageOptions"
          />
        </b-form-group>
        <b-pagination
          v-model="currentPage"
          first-number
          last-number
          :per-page="getPaginationPerPage(filteredRows)"
          :total-rows="getTotalRowCount(filteredRows)"
          aria-controls="table-AutonomousCrashDump"
          :limit="limit"
          data-test-id="addc-pagination"
        >
          <template #first-text>
            <span data-test-id="addc-pagination-firstPage">&laquo;</span>
          </template>
          <template #prev-text>
            <span data-test-id="addc-pagination-prevPage">&lsaquo;</span>
          </template>
          <template #page="{ page }">
            <span :data-test-id="`addc-pagination-page-${page}`">{{
              page
            }}</span>
          </template>
          <template #ellipsis-text>
            <span data-test-id="addc-pagination-ellipsis">&hellip;</span>
          </template>
          <template #next-text>
            <span data-test-id="addc-pagination-nextPage">&rsaquo;</span>
          </template>
          <template #last-text>
            <span data-test-id="addc-pagination-lastPage">&raquo;</span>
          </template>
        </b-pagination>
      </div>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { mapState } from 'vuex';
import { required, requiredIf } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconDownload from '@carbon/icons-vue/es/download/20';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import BVPaginationMixin, {
  currentPage,
  perPage,
  limit,
} from '@/components/Mixins/BVPaginationMixin';
import Alert from '@/components/Global/Alert';
import Search from '@/components/Global/Search';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

const getDefaultForm = () => ({
  recoveryMode: '',
  harvestUCode: '',
  harvestPPIN: '',
  mcaPollingEn: '',
  mcaPollingPeriod: '',
  dramCeccPollingEn: '',
  dramCeccPollingPeriod: '',
  pcieAerPollingEn: '',
  pcieAerPollingPeriod: '',
  retry: '',
});

export default {
  components: {
    Alert,
    IconDownload,
    Search,
    IconSave,
    IconSettings,
  },
  mixins: [
    LoadingBarMixin,
    BVToastMixin,
    VuelidateMixin,
    SearchFilterMixin,
    BVPaginationMixin,
  ],
  data() {
    return {
      showHelp: false,
      fields: [
        {
          key: 'Id',
          label: this.$t('pageAddc.table.id'),
          sortable: true,
          class: 'text-center',
        },
        {
          key: 'AdditionalDataURI',
          label: this.$t('pageAddc.table.fileName'),
          sortable: true,
          class: 'text-center',
        },
        {
          key: 'Created',
          label: this.$t('pageAddc.table.fileInformation'),
          class: 'text-center',
        },
        {
          key: 'actions',
          label: '',
          class: 'text-center',
        },
      ],
      form: getDefaultForm(),
      items: [],
      currentPage: currentPage,
      perPage: perPage,
      limit: limit,
      searchTotalFilteredRows: 0,
      searchFilter: searchFilter,
    };
  },
  computed: {
    ...mapState('addc', ['addcData', 'entriesDownload']),
    ...mapGetters('global', ['userPrivilege']),
    // Check if ADDC configuration is available
    hasAddcConfiguration() {
      return Boolean(this.addcData?.Oem?.Ami?.Configuration);
    },
    isButtonDisable() {
      return (
        this.userPrivilege === privilegesId.readOnly ||
        !this.hasAddcConfiguration
      );
    },
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.items.length;
    },
  },
  watch: {
    addcData() {
      this.initADDCConfiguration();
    },
    entriesDownload() {
      this.initADDCDownload();
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('addc/getADDCData').finally(() => {
      this.endLoader();
    });
  },
  validations() {
    return {
      form: {
        mcaPollingPeriod: {
          required: requiredIf(function (form) {
            if (form.mcaPollingEn) {
              return true;
            }
          }),
          pattern: function (val) {
            return this.mcaPollingPeriodValidation(val);
          },
        },
        dramCeccPollingPeriod: {
          required: requiredIf(function (form) {
            if (form.dramCeccPollingEn) {
              return true;
            }
          }),
          pattern: function (val) {
            return this.dramCeccPollingPeriodValidation(val);
          },
        },
        pcieAerPollingPeriod: {
          required: requiredIf(function (form) {
            if (form.pcieAerPollingEn) {
              return true;
            }
          }),
          pattern: function (val) {
            return this.pcieAerPollingPeriodValidation(val);
          },
        },
        retry: {
          required,
          pattern: function (val) {
            return this.retryValidation(val);
          },
        },
      },
    };
  },
  methods: {
    getTotalRowCount(filteredRows) {
      return filteredRows || 0;
    },
    initADDCConfiguration() {
      if (!this.hasAddcConfiguration) {
        this.form = getDefaultForm();
        this.$v.$reset();
        return;
      }

      const config =
        this.$store.getters['addc/getADDCAllData']?.Oem?.Ami?.Configuration ||
        {};
      this.form = {
        recoveryMode: config.RecoverMode,
        harvestUCode: config.HarvestUCode,
        harvestPPIN: config.HarvestPPIN,
        mcaPollingEn: config.McaPollingEn,
        mcaPollingPeriod: config.McaPollingPeriod,
        dramCeccPollingEn: config.DramCeccPollingEn,
        dramCeccPollingPeriod: config.DramCeccPollingPeriod,
        pcieAerPollingEn: config.PcieAerPollingEn,
        pcieAerPollingPeriod: config.PcieAerPollingPeriod,
        retry: config.Retry,
      };
      this.$v.$reset();
    },
    onOk() {
      if (!this.hasAddcConfiguration) {
        this.errorToast(
          this.$t('pageAddc.alert.serviceUnavailable1') +
            '\n' +
            this.$t('pageAddc.alert.serviceUnavailable2'),
        );
        return;
      }
      this.$v.$touch();
      if (this.$v.$invalid) return;
      const addcSetValue = {};

      addcSetValue.HarvestPPIN = this.form.harvestPPIN;
      addcSetValue.HarvestUCode = this.form.harvestUCode;
      addcSetValue.McaPollingEn = this.form.mcaPollingEn;
      addcSetValue.PcieAerPollingEn = this.form.pcieAerPollingEn;
      addcSetValue.DramCeccPollingEn = this.form.dramCeccPollingEn;
      addcSetValue.RecoverMode = this.form.recoveryMode;
      if (this.form.dramCeccPollingEn) {
        addcSetValue.DramCeccPollingPeriod = parseInt(
          this.form.dramCeccPollingPeriod,
        );
      }
      if (this.form.mcaPollingEn) {
        addcSetValue.McaPollingPeriod = parseInt(this.form.mcaPollingPeriod);
      }
      if (this.form.pcieAerPollingEn) {
        addcSetValue.PcieAerPollingPeriod = parseInt(
          this.form.pcieAerPollingPeriod,
        );
      }
      addcSetValue.Retry = parseInt(this.form.retry);
      this.startLoader();
      this.$store
        .dispatch('addc/setADDCConfiguration', addcSetValue)
        .then((success) => {
          this.successToast(success);
          this.$v.$reset();
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.endLoader();
        });
    },
    initADDCDownload() {
      this.getEntriesDownload = '';
      this.items = [];
      this.getEntriesDownload = this.$store.getters['addc/getEntries'];
      this.items = this.getEntriesDownload;
    },
    mcaPollingPeriodValidation(value) {
      return this.validatePollingPeriod(value, this.form.mcaPollingEn);
    },
    dramCeccPollingPeriodValidation(value) {
      return this.validatePollingPeriod(value, this.form.dramCeccPollingEn);
    },
    pcieAerPollingPeriodValidation(value) {
      return this.validatePollingPeriod(value, this.form.pcieAerPollingEn);
    },
    retryValidation(value) {
      if (
        !(parseInt(value) > 0 && parseInt(value) < 100) ||
        !/^[1-9][0-9]*$/.test(value)
      ) {
        return false;
      } else {
        return true;
      }
    },
    logEntriesDownload(val) {
      const uri =
        '/redfish/v1/Systems/system/LogServices/Crashdump/Entries/' +
        val.Id +
        '/' +
        val.AdditionalDataURI;
      this.$store
        .dispatch('addc/logEntriesDownload', uri)
        .catch(({ message }) => {
          this.errorToast(message);
        });
    },
    onClearLog() {
      this.$bvModal
        .msgBoxConfirm(this.$t('pageAddc.clickConfirmDeletion'), {
          title: this.$tc('pageAddc.clearlog'),
          okTitle: this.$tc('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'cancel',
        })
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.startLoader();
            this.$store
              .dispatch('addc/addcClearLog')
              .then((success) => {
                this.successToast(success);
              })
              .catch(({ message }) => {
                this.errorToast(message);
              })
              .finally(() => {
                this.endLoader();
              });
          }
        });
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
    onChangeSearchInput(event) {
      this.searchFilter = event;
    },
    validatePollingPeriod(value, isEnabled) {
      if (
        isEnabled === true &&
        (!(parseInt(value) >= 0 && parseInt(value) <= 100) ||
          !/^(0|[1-9][0-9]*)$/.test(value))
      ) {
        return false;
      } else {
        return true;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
@import './Addc.scss';

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
