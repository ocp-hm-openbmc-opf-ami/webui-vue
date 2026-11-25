<template>
  <overview-card
    :data="eventLogData"
    :disabled="eventLogData.length === 0"
    :export-button="true"
    :file-name="exportFileNameByDate()"
    :title="$t('pageOverview.eventLogs')"
    :to="`/logs/event-logs`"
  >
    <template #icon>
      <icon-document />
    </template>
    <b-row class="mt-3">
      <b-col sm="6">
        <dl class="overview-section-dl">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewEvents-label-critical"
          >
            {{ $t('pageOverview.criticalEvents') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.criticalEventsHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewEvents-icon-helpCritical"
            />
          </dt>
          <dd
            class="overview-section-value h3"
            data-test-id="overviewEvents-value-critical"
          >
            {{ dataFormatter(criticalEvents.length) }}
            <status-icon
              status="danger"
              class="status-icon"
              data-test-id="overviewEvents-status-critical"
            />
          </dd>
        </dl>
      </b-col>
      <b-col sm="6">
        <dl class="overview-section-dl">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewEvents-label-warning"
          >
            {{ $t('pageOverview.warningEvents') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.warningEventsHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewEvents-icon-helpWarning"
            />
          </dt>
          <dd
            class="overview-section-value h3"
            data-test-id="overviewEvents-value-warning"
          >
            {{ dataFormatter(warningEvents.length) }}
            <status-icon
              status="warning"
              class="status-icon"
              data-test-id="overviewEvents-status-warning"
            />
          </dd>
        </dl>
      </b-col>
    </b-row>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import StatusIcon from '@/components/Global/StatusIcon';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { mapGetters } from 'vuex';
import IconDocument from '@carbon/icons-vue/es/document/20';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';

export default {
  name: 'Events',
  components: { OverviewCard, StatusIcon, IconDocument },
  mixins: [DataFormatterMixin, LoadingBarMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {};
  },
  computed: {
    ...mapGetters('dashboard', ['eventLogCounts']),
    ...mapGetters('eventLog', { allEventLogs: 'allEvents' }),
    eventLogData() {
      return this.allEventLogs;
    },
    criticalEvents() {
      // Return mock array with length for display
      return new Array(this.eventLogCounts.critical);
    },
    warningEvents() {
      // Return mock array with length for display
      return new Array(this.eventLogCounts.warning);
    },
  },
  created() {
    this.$store.dispatch('dashboard/fetchDashboardData').finally(() => {
      this.$root.$emit('overview-events-complete');
    });
    this.$root.$once('overview-load-complete', this.loadEventLogs);
  },
  beforeDestroy() {
    this.$root.$off('overview-load-complete', this.loadEventLogs);
  },
  methods: {
    loadEventLogs() {
      this.$store.dispatch('eventLog/getEventLogData');
    },
    exportFileNameByDate() {
      // Create export file name based on date
      let date = new Date();
      date =
        date.toISOString().slice(0, 10) +
        '_' +
        date.toString().split(':').join('-').split(' ')[4];
      let fileName = 'all_event_logs_';
      return fileName + date;
    },
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
