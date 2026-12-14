<template>
  <overview-card
    :data="dumps"
    :disabled="dumps.length === 0"
    :download-button="true"
    :file-name="exportFileNameByDate()"
    :title="$t('pageOverview.dumps')"
    :to="`/logs/dumps`"
    :show-help="showHelp"
  >
    <template #icon>
      <icon-folder />
    </template>
    <b-row class="mt-3">
      <b-col sm="6">
        <dl class="overview-section-dl">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewDumps-label-total"
          >
            {{ $t('pageOverview.total') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.dumpsTotalHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewDumps-icon-helpTotal"
            />
          </dt>
          <dd
            class="overview-section-value h3"
            data-test-id="overviewDumps-value-total"
          >
            {{ dataFormatter(dumps.length) }}
          </dd>
        </dl>
      </b-col>
    </b-row>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import IconFolder from '@carbon/icons-vue/es/folder/20';

export default {
  name: 'Dumps',
  components: {
    OverviewCard,
    IconFolder,
  },
  mixins: [DataFormatterMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    dumps() {
      return this.$store.getters['dumps/allDumps'];
    },
  },
  created() {
    this.$root.$emit('overview-dumps-complete');
  },
  methods: {
    exportFileNameByDate() {
      // Create export file name based on date
      let date = new Date();
      date =
        date.toISOString().slice(0, 10) +
        '_' +
        date.toString().split(':').join('-').split(' ')[4];
      let fileName = 'all_dumps_';
      return fileName + date;
    },
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
