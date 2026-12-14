<template>
  <b-container fluid="xl">
    <!-- CUPS Configuration Main Container -->
    <div class="main-container">
      <!-- Main Header -->
      <div
        class="main-header"
        data-test-id="cupsConfiguration-container-header"
      >
        <div class="header-content">
          <div class="header-title-block">
            <div class="header-title-row">
              <h1 data-test-id="cupsConfiguration-text-title">
                {{ $t('appPageTitle.cups') }}
              </h1>
              <b-icon-question-circle
                v-b-tooltip.click
                :title="$t('pageCups.helpToggle')"
                class="help-toggle-icon ml-2"
                font-scale="1"
                data-test-id="cupsConfiguration-icon-helpToggle"
                @click.stop="showHelp = !showHelp"
              />
            </div>
            <div
              class="header-subtitle"
              data-test-id="cupsConfiguration-text-subtitle"
            >
              {{ $t('pageCups.cupsConfigurationSubtitle') }}
            </div>
          </div>
        </div>
      </div>

      <!-- Single Main Card Container - System Information Style -->
      <div
        class="main-configuration-card"
        data-test-id="cupsConfiguration-card-cupsConfiguration"
      >
        <!-- Main Card Header -->
        <div class="main-card-header">
          <h3
            class="main-card-title"
            data-test-id="cupsConfiguration-header-cupsConfiguration"
          >
            {{ $t('pageCups.cupsConfiguration') }}
          </h3>
        </div>

        <!-- Configuration Cards Container -->
        <div class="cards-container">
          <!-- Dynamic Load Factor Configuration Card - First card (4 grids) -->
          <div
            class="info-card dynamic-card"
            data-test-id="cupsConfiguration-card-dynamicLoadFactor"
          >
            <div class="card-header">
              <span
                class="card-title mb-0"
                data-test-id="cupsConfiguration-title-dynamicLoadFactor"
              >
                {{ $t('pageCups.dynamicLoadFactor') }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageCups.dynamicLoadFactorHelp')"
                  class="ml-1"
                  data-test-id="cupsConfiguration-icon-dynamicLoadFactorHelp"
                />
              </span>
            </div>
            <div class="card-body">
              <div class="info-grid">
                <div class="info-row">
                  <span
                    class="info-label"
                    data-test-id="cupsConfiguration-label-dynamicCoreLoadFactor"
                  >
                    {{ $t('pageCups.dynamicLoadFactorCoreLoadFactor') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageCups.dynamicCoreFactorHelp')"
                      class="ml-1"
                      data-test-id="cupsConfiguration-icon-dynamicCoreFactorHelp"
                    />
                  </span>
                  <span
                    class="info-value"
                    data-test-id="cupsConfiguration-value-dynamicCoreLoadFactor"
                    >{{ DynamicCoreLoadFactor }}</span
                  >
                </div>
                <div class="info-row">
                  <span
                    class="info-label"
                    data-test-id="cupsConfiguration-label-dynamicMemoryLoadFactor"
                  >
                    {{ $t('pageCups.dynamicLoadFactorMemoryLoadFactor') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageCups.dynamicMemoryFactorHelp')"
                      class="ml-1"
                      data-test-id="cupsConfiguration-icon-dynamicMemoryFactorHelp"
                    />
                  </span>
                  <span
                    class="info-value"
                    data-test-id="cupsConfiguration-value-dynamicMemoryLoadFactor"
                    >{{ DynamicMemoryLoadFactor }}</span
                  >
                </div>
                <div class="info-row">
                  <span
                    class="info-label"
                    data-test-id="cupsConfiguration-label-dynamicIioLoadFactor"
                  >
                    {{ $t('pageCups.dynamicLoadFactorIioLoadFactor') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageCups.dynamicIioFactorHelp')"
                      class="ml-1"
                      data-test-id="cupsConfiguration-icon-dynamicIioFactorHelp"
                    />
                  </span>
                  <span
                    class="info-value"
                    data-test-id="cupsConfiguration-value-dynamicIioLoadFactor"
                    >{{ DynamicIioLoadFactor }}</span
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- CUPS Service Configuration Card - Second card (4 grids) -->
          <div
            class="info-card service-card"
            data-test-id="cupsConfiguration-card-cupsService"
          >
            <div class="card-header">
              <span
                class="card-title mb-0"
                data-test-id="cupsConfiguration-title-cupsService"
              >
                {{ $t('pageCups.cupsService') }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  :title="$t('pageCups.cupsServiceHelp')"
                  class="ml-1"
                  data-test-id="cupsConfiguration-icon-cupsServiceHelp"
                />
              </span>
            </div>
            <div class="card-body">
              <div class="form-fields">
                <div class="form-row">
                  <label
                    class="field-label"
                    data-test-id="cupsConfiguration-label-cupsServiceCoreInterval"
                  >
                    {{ $t('pageCups.cupsServiceCoreInterval') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageCups.cupsIntervelHelpContent')"
                      class="ml-1"
                      data-test-id="cupsConfiguration-icon-cupsIntervalHelp"
                    />
                  </label>
                  <b-form-input
                    id="cups-service-Interval"
                    v-model="CupsServiceInterval"
                    class="form-input"
                    type="text"
                    data-test-id="cups-service-input-Interval"
                    :state="getValidationState($v.CupsServiceInterval)"
                    @input="$v.CupsServiceInterval.$touch()"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="cupsConfiguration-text-cupsServiceIntervalInvalid"
                  >
                    <template v-if="!$v.CupsServiceInterval.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template v-else-if="!$v.CupsServiceInterval.pattern">
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>

                <div class="form-row">
                  <label
                    class="field-label"
                    data-test-id="cupsConfiguration-label-cupsServiceAveragingPeriod"
                  >
                    {{ $t('pageCups.cupsServiceAveragingPeriod') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageCups.cupsAveragingPeriodContent')"
                      class="ml-1"
                      data-test-id="cupsConfiguration-icon-cupsAveragingPeriodHelp"
                    />
                  </label>
                  <b-form-input
                    id="cups-service-AveragingPeriod"
                    v-model="CupsServiceAveragingPeriod"
                    class="form-input"
                    type="text"
                    data-test-id="cups-service-input-AveragingPeriod"
                    :state="getValidationState($v.CupsServiceAveragingPeriod)"
                    @input="$v.CupsServiceAveragingPeriod.$touch()"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="cupsConfiguration-text-cupsServiceAveragingPeriodInvalid"
                  >
                    <template v-if="!$v.CupsServiceAveragingPeriod.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-else-if="!$v.CupsServiceAveragingPeriod.pattern"
                    >
                      {{ $t('global.form.invalidFormat') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="cards-container">
          <!-- Static Load Factor Configuration Card - Third card (4 grids) -->
          <div
            class="info-card static-card"
            data-test-id="cupsConfiguration-card-staticLoadFactor"
          >
            <div class="card-header">
              <div class="card-header-content">
                <span
                  class="card-title mb-0"
                  data-test-id="cupsConfiguration-title-staticLoadFactor"
                >
                  {{ $t('pageCups.staticLoadFactor') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    :title="$t('pageCups.staticLoadFactorHelp')"
                    class="ml-1"
                    data-test-id="cupsConfiguration-icon-staticLoadFactorHelp"
                  />
                </span>
                <div class="config-group header-config">
                  <label
                    class="field-label config-label"
                    data-test-id="cupsConfiguration-label-loadFactorConfiguration"
                  >
                    {{ $t('pageCups.loadFactorConfiguration') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageCups.loadFactorConfigurationHelp')"
                      class="ml-1"
                      data-test-id="cupsConfiguration-icon-loadFactorConfigurationHelp"
                    />
                  </label>
                  <div class="radio-group">
                    <b-form-radio
                      v-model="LoadFactorConfiguration"
                      name="cups-service-change-static"
                      value="Static"
                      data-test-id="cups-loadFactorConfiguration-static"
                      class="custom-radio"
                      @input="$v.LoadFactorConfiguration.$touch()"
                    >
                      {{ $t('pageCups.static') }}
                    </b-form-radio>
                    <b-form-radio
                      v-model="LoadFactorConfiguration"
                      name="cups-service-change-dynamic"
                      value="Dynamic"
                      data-test-id="cups-loadFactorConfiguration-dynamic"
                      class="custom-radio"
                      @input="$v.LoadFactorConfiguration.$touch()"
                    >
                      {{ $t('pageCups.dynamic') }}
                    </b-form-radio>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body">
              <div
                class="help-info"
                data-test-id="cupsConfiguration-text-staticLoaderFactorSum"
              >
                <info-icon class="info-icon" />
                {{ $t('pageCups.staticLoaderFactorSum') }}
              </div>

              <div class="form-fields">
                <b-row>
                  <!-- Core Load Factor -->
                  <b-col cols="4">
                    <div class="field-group">
                      <label
                        class="field-label"
                        data-test-id="cupsConfiguration-label-staticCoreLoadFactor"
                      >
                        {{ $t('pageCups.staticLoadFactorCoreLoadFactor') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('pageCups.staticCoreFactorHelp')"
                          class="ml-1"
                          data-test-id="cupsConfiguration-icon-staticCoreFactorHelp"
                        />
                      </label>
                      <b-form-input
                        id="cups-service-staticCoreLoadFactor"
                        v-model="StaticCoreLoadFactor"
                        class="form-input"
                        type="text"
                        data-test-id="cups-service-input-staticCoreLoadFactor"
                        :disabled="LoadFactorConfiguration === 'Dynamic'"
                        :state="getValidationState($v.StaticCoreLoadFactor)"
                        @input="$v.StaticCoreLoadFactor.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="cupsConfiguration-text-staticCoreLoadFactorInvalid"
                      >
                        <template v-if="!$v.StaticCoreLoadFactor.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </div>
                  </b-col>

                  <!-- Memory Load Factor -->
                  <b-col cols="4">
                    <div class="field-group">
                      <label
                        class="field-label"
                        data-test-id="cupsConfiguration-label-staticMemoryLoadFactor"
                      >
                        {{ $t('pageCups.staticLoadFactorMemoryLoadFactor') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('pageCups.staticMemoryFactorHelp')"
                          class="ml-1"
                          data-test-id="cupsConfiguration-icon-staticMemoryFactorHelp"
                        />
                      </label>
                      <b-form-input
                        id="cups-service-staticMemoryLoadFactor"
                        v-model="StaticMemoryLoadFactor"
                        class="form-input"
                        type="text"
                        data-test-id="cups-service-input-staticMemoryLoadFactor"
                        :disabled="LoadFactorConfiguration === 'Dynamic'"
                        :state="getValidationState($v.StaticMemoryLoadFactor)"
                        @input="$v.StaticMemoryLoadFactor.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="cupsConfiguration-text-staticMemoryLoadFactorInvalid"
                      >
                        <template v-if="!$v.StaticMemoryLoadFactor.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </div>
                  </b-col>

                  <!-- IIO Load Factor -->
                  <b-col cols="4">
                    <div class="field-group">
                      <label
                        class="field-label"
                        data-test-id="cupsConfiguration-label-staticIioLoadFactor"
                      >
                        {{ $t('pageCups.staticLoadFactorIioLoadFactor') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('pageCups.staticIioFactorHelp')"
                          class="ml-1"
                          data-test-id="cupsConfiguration-icon-staticIioFactorHelp"
                        />
                      </label>
                      <b-form-input
                        id="cups-service-staticIioLoadFactor"
                        v-model="StaticIioLoadFactor"
                        class="form-input"
                        type="text"
                        data-test-id="cups-service-input-staticIioLoadFactor"
                        :disabled="LoadFactorConfiguration === 'Dynamic'"
                        :state="getValidationState($v.StaticIioLoadFactor)"
                        @input="$v.StaticIioLoadFactor.$touch()"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="cupsConfiguration-text-staticIioLoadFactorInvalid"
                      >
                        <template v-if="!$v.StaticIioLoadFactor.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                      </b-form-invalid-feedback>
                    </div>
                  </b-col>
                </b-row>
              </div>
            </div>
          </div>
        </div>
        <!-- Footer Section with Save Button -->
        <div class="main-card-footer">
          <div class="footer-actions">
            <b-btn
              variant="primary"
              type="submit"
              data-test-id="cupsService-button-saveSettings"
              :disabled="isButtonDisable"
              @click="createCupsServices"
            >
              <icon-save class="icon" />
              {{ $t('global.action.save') }}
            </b-btn>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>
<script>
import { required, requiredIf } from 'vuelidate/lib/validators';
import { mapState } from 'vuex';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import InfoIcon from '@carbon/icons-vue/es/information/16';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
export default {
  name: 'Cups',
  components: { IconSave, InfoIcon },
  mixins: [VuelidateMixin, BVToastMixin, LoadingBarMixin],
  data() {
    return {
      showHelp: false,
      StaticCoreLoadFactor: this.$store.getters['cups/staticCoreLoadFactor'],
      StaticMemoryLoadFactor:
        this.$store.getters['cups/staticMemoryLoadFactor'],
      StaticIioLoadFactor: this.$store.getters['cups/staticIioLoadFactor'],
      DynamicCoreLoadFactor: this.$store.getters['cups/dynamicCoreLoadFactor'],
      DynamicMemoryLoadFactor:
        this.$store.getters['cups/dynamicMemoryLoadFactor'],
      DynamicIioLoadFactor: this.$store.getters['cups/dynamicIioLoadFactor'],
      CupsServiceInterval: this.$store.getters['cups/cupsServiceInterval'],
      CupsServiceAveragingPeriod:
        this.$store.getters['cups/cupsServiceAveragingPeriod'],
      LoadFactorConfiguration:
        this.$store.getters['cups/loadFactorConfiguration'],
      cupsService: null,
    };
  },
  computed: {
    ...mapState('cups', [
      'staticCoreLoadFactor',
      'staticMemoryLoadFactor',
      'staticIioLoadFactor',
      'dynamicCoreLoadFactor',
      'dynamicMemoryLoadFactor',
      'dynamicIioLoadFactor',
      'cupsServiceInterval',
      'cupsServiceAveragingPeriod',
      'loadFactorConfiguration',
    ]),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
  },
  watch: {
    staticCoreLoadFactor: function (value) {
      this.StaticCoreLoadFactor = value;
    },
    staticMemoryLoadFactor: function (value) {
      this.StaticMemoryLoadFactor = value;
    },
    staticIioLoadFactor: function (value) {
      this.StaticIioLoadFactor = value;
    },
    dynamicCoreLoadFactor: function (value) {
      this.DynamicCoreLoadFactor = value;
    },
    dynamicMemoryLoadFactor: function (value) {
      this.DynamicMemoryLoadFactor = value;
    },
    dynamicIioLoadFactor: function (value) {
      this.DynamicIioLoadFactor = value;
    },
    cupsServiceInterval: function (value) {
      this.CupsServiceInterval = value;
    },
    cupsServiceAveragingPeriod: function (value) {
      this.CupsServiceAveragingPeriod = value;
    },
    loadFactorConfiguration: function (value) {
      this.LoadFactorConfiguration = value;
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('cups/getCupsService')
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => this.errorToast(message));
  },
  validations() {
    return {
      CupsServiceInterval: {
        required,
        pattern: function (val) {
          return this.timeRangeInterval(val);
        },
      },
      CupsServiceAveragingPeriod: {
        required,
        pattern: function (val) {
          return this.timeRangeAveragingPeriod(val);
        },
      },
      LoadFactorConfiguration: {
        required,
      },
      StaticCoreLoadFactor: {
        required: requiredIf(function () {
          if (this.LoadFactorConfiguration !== 'Dynamic') {
            return true;
          }
        }),
      },
      StaticMemoryLoadFactor: {
        required: requiredIf(function () {
          if (this.LoadFactorConfiguration !== 'Dynamic') {
            return true;
          }
        }),
      },
      StaticIioLoadFactor: {
        required: requiredIf(function () {
          if (this.LoadFactorConfiguration !== 'Dynamic') {
            return true;
          }
        }),
      },
    };
  },
  methods: {
    createCupsServices() {
      let CupsServices = {};
      let staticLoadFactors = {};
      this.$v.$touch();
      if (this.$v.$invalid) return;
      if (this.$v.CupsServiceAveragingPeriod.$dirty) {
        CupsServices.AveragingPeriod = this.CupsServiceAveragingPeriod;
      }
      if (this.$v.CupsServiceInterval.$dirty) {
        CupsServices.Interval = this.CupsServiceInterval;
      }
      if (this.$v.LoadFactorConfiguration.$dirty) {
        CupsServices.LoadFactorConfiguration = this.LoadFactorConfiguration;
      }
      if (this.LoadFactorConfiguration !== 'Dynamic') {
        if (this.$v.StaticCoreLoadFactor.$dirty) {
          staticLoadFactors.CoreLoadFactor = Number(this.StaticCoreLoadFactor);
        }
        if (this.$v.StaticIioLoadFactor.$dirty) {
          staticLoadFactors.IioLoadFactor = Number(this.StaticIioLoadFactor);
        }
        if (this.$v.StaticMemoryLoadFactor.$dirty) {
          staticLoadFactors.MemoryLoadFactor = Number(
            this.StaticMemoryLoadFactor,
          );
        }
      }
      let totalSum =
        Number(this.StaticCoreLoadFactor) +
        Number(this.StaticMemoryLoadFactor) +
        Number(this.StaticIioLoadFactor);
      if (Object.keys(staticLoadFactors).length > 0) {
        if (Math.round(totalSum * 1e8) / 1e8 !== 100) {
          // Handle the error, display a message, or prevent further processing
          this.errorToast(
            this.$t('pageCups.toast.errorAddingStaticLoadFactor'),
          );
          return;
        } else {
          CupsServices.StaticLoadFactors = staticLoadFactors;
        }
      }
      if (Object.entries(CupsServices).length === 1) {
        return;
      }
      this.startLoader();
      this.$store
        .dispatch('cups/updateCupsService', CupsServices)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    timeRangeInterval(value) {
      if (/^(0\.[1-9]\d*|1(\.0{1,2})?)$/gi.test(value.toString())) {
        return true;
      } else {
        return false;
      }
    },
    timeRangeAveragingPeriod(value) {
      if (
        /^(1\.0{1,8}|[1-9](\.\d{1,8})?|10(\.00?)?)$/gi.test(value.toString())
      ) {
        return true;
      } else {
        return false;
      }
    },
  },
};
</script>
<style scoped lang="scss">
@import './CupsConfiguration.scss';
</style>
