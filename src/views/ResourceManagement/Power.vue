<template>
  <b-container
    fluid="xl"
    class="power-page"
    data-test-id="power-container-page"
  >
    <!-- Page Header Banner -->
    <div class="page-header-banner" data-test-id="power-header-page">
      <h1 class="page-header-title" data-test-id="power-title-page">
        {{ $t('appPageTitle.power') }}
      </h1>
      <p class="page-header-description" data-test-id="power-text-description">
        {{ $t('pagePower.description') }}
      </p>
    </div>

    <!-- Content Wrapper -->
    <div class="content-wrapper col-6">
      <div class="content-area">
        <!-- Power Cap Settings Card -->
        <div class="power-cap-card" data-test-id="power-card-powerCapSetting">
          <!-- Card Header -->
          <div
            class="power-cap-header"
            data-test-id="power-header-powerCapSetting"
          >
            <div class="header-content">
              <h3
                class="section-title"
                data-test-id="power-title-powerCapSetting"
              >
                <icon-power />
                {{ $t('pagePower.powerCapSettingLabel') }}
              </h3>
            </div>
          </div>

          <!-- Card Body -->
          <div class="power-settings-form">
            <b-form
              data-test-id="power-form-powerCap"
              @submit.prevent="submitForm"
            >
              <div class="power-input-container">
                <label
                  class="power-label"
                  for="power-cap-input"
                  data-test-id="power-label-powerCap"
                >
                  {{ $t('pagePower.powerCapLabel') }}
                </label>

                <div class="input-wrapper">
                  <b-form-input
                    id="power-cap-input"
                    v-model.number="powerCapValue"
                    data-test-id="power-input-powerCapValue"
                    type="number"
                    min="0"
                    max="1000"
                    aria-describedby="power-help-text"
                    :state="getValidationState($v.powerCapValue)"
                    class="power-input"
                  ></b-form-input>
                  <span class="input-unit" data-test-id="power-text-unit"
                    >W</span
                  >
                </div>

                <!-- Validation Feedback -->
                <b-form-invalid-feedback
                  id="input-live-feedback"
                  role="alert"
                  :state="getValidationState($v.powerCapValue)"
                  data-test-id="power-text-powerCapError"
                >
                  <template v-if="!$v.powerCapValue.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-else-if="!$v.powerCapValue.between">
                    {{ $t('global.form.invalidValue') }}
                  </template>
                </b-form-invalid-feedback>

                <!-- Help Block -->
                <div class="power-help-block">
                  <div class="help-item" data-test-id="power-banner-info">
                    <icon-info />
                    <span data-test-id="power-text-powerCapLabelTextInfo">
                      {{
                        $t('pagePower.powerCapLabelTextInfo', {
                          min: 0,
                          max: 1000,
                        })
                      }}
                    </span>
                  </div>
                  <div
                    class="help-item warning"
                    data-test-id="power-banner-warning"
                  >
                    <icon-warning />
                    <span data-test-id="power-text-powerCapDisablesState">{{
                      $t('pagePower.powerCapDisablesState')
                    }}</span>
                  </div>
                </div>
              </div>
            </b-form>

            <!-- Save Button -->
            <div class="save-button-container">
              <b-button
                variant="primary"
                type="submit"
                :disabled="isButtonDisable || loading"
                data-test-id="power-button-savePowerCapValue"
                @click="submitForm"
              >
                <icon-save />
                {{ $t('global.action.save') }}
              </b-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { requiredIf, between } from 'vuelidate/lib/validators';
import { mapGetters } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconPower from '@carbon/icons-vue/es/power/20';
import IconInfo from '@carbon/icons-vue/es/information/20';
import IconWarning from '@carbon/icons-vue/es/warning/20';
import { privilegesId } from '@/store/modules/GlobalStore';

export default {
  name: 'Power',
  components: { IconSave, IconPower, IconInfo, IconWarning },
  mixins: [VuelidateMixin, BVToastMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      loading,
    };
  },
  computed: {
    ...mapGetters({
      powerConsumptionValue: 'powerControl/powerConsumptionValue',
    }),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },

    powerCapValue: {
      get() {
        let powerCapValue = this.$store.getters['powerControl/powerCapValue'];
        return powerCapValue !== null ? powerCapValue : 0;
      },
      set(value) {
        this.$v.$touch();
        this.$store.dispatch('powerControl/setPowerCapUpdatedValue', value);
      },
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('powerControl/getPowerControl')
      .finally(() => this.endLoader());
  },
  validations: {
    powerCapValue: {
      between: between(0, 1000),
      required: requiredIf(function () {
        return !this.powerCapValue;
      }),
    },
  },
  methods: {
    submitForm() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.startLoader();
      this.$store
        .dispatch('powerControl/setPowerControl', this.powerCapValue)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>
<style scoped lang="scss">
@import './Power.scss';
</style>
