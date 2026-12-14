<template>
  <div class="overview-card" :data-test-id="`overviewCard-card-${cardId}`">
    <div class="overview-card-header">
      <div class="overview-card-header-icon">
        <slot name="icon"></slot>
      </div>
      <div
        class="overview-card-header-title d-flex align-items-center"
        :data-test-id="`overviewCard-text-title-${cardId}`"
      >
        <span>{{ title }}</span>
        <b-icon-question-circle
          v-if="showHelp && help"
          v-b-tooltip.hover
          :title="help"
          :data-test-id="`overviewCard-icon-help-${cardId}`"
          class="ml-1 align-middle"
        />
      </div>
      <div class="overview-card-actions">
        <div>
          <b-badge
            v-b-tooltip.hover
            variant="primary"
            class="overview-card-link"
            :to="to"
            :title="$t('pageOverview.viewMore')"
            :data-test-id="`overviewCard-icon-viewMore-${cardId}`"
          >
            <carbon-icon-arrow-right class="mr-1" />
            <!-- {{ $t('pageOverview.viewMore') }} -->
          </b-badge>
        </div>
        <span class="flex-spacer"></span>
        <span
          v-if="exportButton || downloadButton"
          class="overview-card-divider"
          >|
        </span>
        <b-button
          v-if="exportButton || downloadButton"
          data-test-id="overviewCard-button-exportEvent"
          :disabled="disabled"
          v-bind="downloadButton || exportButton ? { download, href } : {}"
          class="overview-card-btn"
          variant="primary"
          @click="exportEvent"
        >
          <span v-if="downloadButton">{{ $t('global.action.download') }}</span>
          <span v-if="exportButton">{{ $t('global.action.exportAll') }}</span>
        </b-button>
      </div>
    </div>
    <div class="overview-card-content">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import IconArrowRight from '@carbon/icons-vue/es/arrow--right/20';

export default {
  name: 'OverviewCard',
  components: {
    CarbonIconArrowRight: IconArrowRight,
  },
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    disabled: {
      type: Boolean,
      default: true,
    },
    downloadButton: {
      type: Boolean,
      default: false,
    },
    exportButton: {
      type: Boolean,
      default: false,
    },
    fileName: {
      type: String,
      default: 'data',
    },
    title: {
      type: String,
      default: '',
    },
    to: {
      type: String,
      default: '/',
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
    help: {
      type: String,
      default: '',
    },
  },
  computed: {
    cardId() {
      return this.to.split('/').filter(Boolean).pop() || 'home';
    },
    dataForExport() {
      return JSON.stringify(this.data);
    },
    download() {
      return `${this.fileName}.json`;
    },
    href() {
      return `data:text/json;charset=utf-8,${encodeURIComponent(this.dataForExport)}`;
    },
  },
  methods: {
    exportEvent() {
      const link = document.createElement('a');
      link.href = this.href;
      link.download = this.download;
      link.click();
    },
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
