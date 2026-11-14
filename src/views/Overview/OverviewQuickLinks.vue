<template>
  <div
    class="datetime-widget"
    data-test-id="overviewQuickLinks-container-widget"
  >
    <div class="widget-header" data-test-id="overviewQuickLinks-header-bmcTime">
      <span
        class="widget-label"
        data-test-id="overviewQuickLinks-label-bmcTime"
      >
        {{ $t('pageOverview.bmcTime') }}
      </span>
      <b-icon-question-circle
        v-if="showHelp"
        v-b-tooltip.hover
        :title="$t('pageOverview.bmcTimeHelp')"
        class="help-icon ml-1"
        data-test-id="overviewQuickLinks-icon-helpBmcTime"
      />
    </div>
    <div class="widget-body d-flex align-items-center justify-content-between">
      <div class="widget-content">
        <div class="datetime-info">
          <div class="date-time" data-test-id="overviewQuickLinks-text-bmcTime">
            <div
              class="status-badge success"
              data-test-id="overviewQuickLinks-status-bmcTime"
            >
              <b-icon icon="check-circle-fill" class="mr-1"></b-icon>
              <span
                v-if="bmcTime"
                data-test-id="overviewQuickLinks-value-bmcTime"
                >{{ bmcTime | formatDate }} {{ bmcTime | formatTime }}</span
              >
              <span v-else data-test-id="overviewQuickLinks-value-bmcTime"
                >--</span
              >
            </div>
          </div>
        </div>
      </div>
      <div v-if="isSolEnabled" class="sol-console-section">
        <b-button
          to="/operations/serial-over-lan"
          variant="primary"
          data-test-id="overviewQuickLinks-button-solConsole"
        >
          {{ $t('pageOverview.solConsole') }}
          <!-- <icon-arrow-right class="sol-arrow" /> -->
        </b-button>
      </div>
    </div>
  </div>
</template>

<script>
// import ArrowRight16 from '@carbon/icons-vue/es/arrow--right/16';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LocalTimezoneLabelMixin from '@/components/Mixins/LocalTimezoneLabelMixin';
import { mapGetters } from 'vuex';

export default {
  name: 'QuickLinks',
  // components: {
  //   IconArrowRight: ArrowRight16,
  // },
  mixins: [BVToastMixin, LocalTimezoneLabelMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    ...mapGetters('dashboard', ['bmcDateTime']),
    bmcTime() {
      return this.bmcDateTime;
    },
    isSolEnabled() {
      return process.env.VUE_APP_ONETREE_SOL_ENABLED === 'true';
    },
  },
  created() {
    Promise.all([this.$store.dispatch('global/getBmcTime')]).finally(() => {
      this.$root.$emit('overview-quicklinks-complete');
    });
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
