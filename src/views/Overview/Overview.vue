<template>
  <b-container fluid="xl" data-test-id="overview-container-page">
    <div class="overview-header" data-test-id="overview-header-page">
      <div class="overview-header-content">
        <div class="overview-header-title">
          <h1 data-test-id="overview-title-page">
            {{ $t('appPageTitle.overview') }}
            <b-icon-question-circle
              v-b-tooltip.hover
              :title="$t('pageOverview.helpToggle')"
              class="help-toggle-icon ml-2"
              font-scale="1"
              data-test-id="overview-icon-helpToggle"
              @click="showHelp = !showHelp"
            />
          </h1>
        </div>
        <p
          class="overview-header-desc"
          data-test-id="overview-text-description"
        >
          {{ $t('pageOverview.description') }}
        </p>
      </div>
      <div class="overview-header-actions">
        <overview-quick-links :show-help="showHelp" />
      </div>
    </div>

    <div class="overview-section">
      <!-- System Information -->
      <div
        class="overview-section-card"
        data-test-id="overview-section-systemInformation"
      >
        <div
          class="overview-section-card-header d-flex align-items-center"
          data-test-id="overview-header-systemInformation"
        >
          <span class="overview-section-card-header-icon"></span>
          <span
            class="overview-section-card-header-title d-flex align-items-center"
            data-test-id="overview-title-systemInformation"
          >
            <icon-info-square class="mr-2" />
            {{ $t('pageOverview.systemInformation') }}
          </span>
        </div>
        <div class="overview-section-card-content">
          <div class="overview-card-grid">
            <overview-server :show-help="showHelp" />
            <overview-firmware :show-help="showHelp" />
            <overview-network :show-help="showHelp" />
            <overview-power :show-help="showHelp" />
          </div>
        </div>
      </div>

      <!-- Status Information -->
      <div
        class="overview-section-card"
        data-test-id="overview-section-statusInformation"
      >
        <div
          class="overview-section-card-header d-flex align-items-center"
          data-test-id="overview-header-statusInformation"
        >
          <span class="overview-section-card-header-icon"> </span>
          <span
            class="overview-section-card-header-title d-flex align-items-center"
            data-test-id="overview-title-statusInformation"
          >
            <icon-info-square class="mr-2" />
            {{ $t('pageOverview.statusInformation') }}
          </span>
        </div>
        <div class="overview-section-card-content">
          <div class="overview-card-grid">
            <overview-events :show-help="showHelp" />
            <overview-inventory v-if="showInventory" :show-help="showHelp" />
            <overview-dumps v-if="showDumps" :show-help="showHelp" />
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import OverviewDumps from './OverviewDumps.vue';
import OverviewEvents from './OverviewEvents.vue';
import OverviewFirmware from './OverviewFirmware.vue';
import OverviewInventory from './OverviewInventory.vue';
import OverviewNetwork from './OverviewNetwork';
import OverviewPower from './OverviewPower';
import OverviewQuickLinks from './OverviewQuickLinks';
import OverviewServer from './OverviewServer';
import IconInfoSquare from '@carbon/icons-vue/es/information/20';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
// import PageSection from '@/components/Global/PageSection.vue';

export default {
  name: 'Overview',
  components: {
    OverviewDumps,
    OverviewEvents,
    OverviewFirmware,
    OverviewInventory,
    OverviewNetwork,
    OverviewPower,
    OverviewQuickLinks,
    OverviewServer,
    IconInfoSquare,
  },
  mixins: [LoadingBarMixin, FeatureMixin],
  beforeRouteEnter(to, from, next) {
    // Reset dashboard data to force fresh fetch when entering overview page from another route
    if (from.name && from.name !== 'login') {
      next((vm) => {
        vm.$store.commit('dashboard/resetDashboardData');
        vm.$store.dispatch('dashboard/fetchDashboardData');
      });
    } else {
      next();
    }
  },
  data() {
    return {
      showDumps: process.env.VUE_APP_ENV_NAME === 'intel',
      showInventory: !this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED'),
      showHelp: false,
    };
  },
  created() {
    this.startLoader();
    this.$store.dispatch('global/getManagerinstance');
    const dumpsPromise = new Promise((resolve) => {
      this.$root.$on('overview-dumps-complete', () => resolve());
    });
    const eventsPromise = new Promise((resolve) => {
      this.$root.$on('overview-events-complete', () => resolve());
    });
    const firmwarePromise = new Promise((resolve) => {
      this.$root.$on('overview-firmware-complete', () => resolve());
    });
    const inventoryPromise = new Promise((resolve) => {
      this.$root.$on('overview-inventory-complete', () => resolve());
    });
    const networkPromise = new Promise((resolve) => {
      this.$root.$on('overview-network-complete', () => resolve());
    });
    const powerPromise = new Promise((resolve) => {
      this.$root.$on('overview-power-complete', () => resolve());
    });
    const quicklinksPromise = new Promise((resolve) => {
      this.$root.$on('overview-quicklinks-complete', () => resolve());
    });
    const serverPromise = new Promise((resolve) => {
      this.$root.$on('overview-server-complete', () => resolve());
    });

    const promises = [
      eventsPromise,
      firmwarePromise,
      networkPromise,
      powerPromise,
      quicklinksPromise,
      serverPromise,
    ];
    if (this.showInventory) promises.push(inventoryPromise);
    if (this.showDumps) promises.push(dumpsPromise);
    Promise.all(promises).finally(() => {
      this.endLoader();
      this.$root.$emit('overview-load-complete');
    });
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
