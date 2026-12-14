<template>
  <b-container
    fluid="xl"
    class="power-restore-policy"
    data-test-id="powerRestorePolicy-container-page"
  >
    <!-- Page Header with Blue Background -->
    <div
      class="page-header-banner"
      data-test-id="powerRestorePolicy-section-header"
    >
      <h1
        class="page-header-title"
        data-test-id="powerRestorePolicy-header-title"
      >
        {{ $t('appPageTitle.powerRestorePolicy') }}
      </h1>
      <p
        class="page-header-description"
        data-test-id="powerRestorePolicy-text-description"
      >
        {{ $t('pagePowerRestorePolicy.description') }}
      </p>
    </div>

    <!-- Content Area -->
    <div class="content-wrapper">
      <div class="content-area">
        <div
          class="form-section"
          data-test-id="powerRestorePolicy-section-powerPolicies"
        >
          <h3
            class="section-title"
            data-test-id="powerRestorePolicy-title-powerPolicies"
          >
            <icon-policy class="section-title-icon" aria-label="Power Policy" />
            {{ $t('pagePowerRestorePolicy.powerPoliciesLabel') }}
          </h3>

          <div class="radio-options">
            <b-form-radio-group
              v-model="currentPowerRestorePolicy"
              name="power-restore-policy"
              stacked
              class="custom-radio-group"
              data-test-id="powerRestorePolicy-radio-powerPolicy"
            >
              <b-form-radio
                v-for="option in options"
                :key="option.value"
                :value="option.value"
                :data-test-id="`powerRestorePolicy-radio-${option.value}`"
              >
                {{ option.text }}
              </b-form-radio>
            </b-form-radio-group>
          </div>
        </div>

        <!-- Save Button -->
        <div class="save-button-container d-flex justify-content-end">
          <b-button
            data-test-id="powerRestorePolicy-button-submit"
            variant="primary"
            type="submit"
            :disabled="isButtonDisable"
            @click="submitForm"
          >
            <icon-save />
            {{ $t('global.action.save') }}
          </b-button>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
// import PageTitle from '@/components/Global/PageTitle';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconPolicy from '@carbon/icons-vue/es/policy/20';

export default {
  name: 'PowerRestorePolicy',
  components: { IconSave, IconPolicy },
  mixins: [VuelidateMixin, BVToastMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      policyValue: null,
      options: [],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    powerRestorePolicies() {
      return this.$store.getters['powerPolicy/powerRestorePolicies'];
    },
    currentPowerRestorePolicy: {
      get() {
        return this.$store.getters['powerPolicy/powerRestoreCurrentPolicy'];
      },
      set(policy) {
        this.policyValue = policy;
      },
    },
  },
  created() {
    this.startLoader();
    this.renderPowerRestoreSettings();
  },
  methods: {
    renderPowerRestoreSettings() {
      Promise.all([
        this.$store.dispatch('powerPolicy/getPowerRestorePolicies'),
        this.$store.dispatch('powerPolicy/getPowerRestoreCurrentPolicy'),
      ]).finally(() => {
        this.options.length = 0;
        this.powerRestorePolicies.map((item) => {
          this.options.push({
            text: this.$t(`pagePowerRestorePolicy.policiesDesc.${item.state}`),
            value: `${item.state}`,
          });
        });
        this.endLoader();
      });
    },
    submitForm() {
      this.startLoader();
      this.$store
        .dispatch(
          'powerPolicy/setPowerRestorePolicy',
          this.policyValue || this.currentPowerRestorePolicy,
        )
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.renderPowerRestoreSettings();
        });
    },
  },
};
</script>
<style lang="scss" scoped>
@import './PowerRestorePolicy.scss';
</style>
