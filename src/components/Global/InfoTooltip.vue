<template>
  <span class="info-tooltip-wrapper">
    <span
      :id="tooltipId"
      class="btn-tooltip btn-icon-only"
      :aria-label="ariaLabel"
      :data-test-id="testId('infoTooltip-icon-toggle')"
      role="button"
      tabindex="0"
      @mousedown.prevent
      @click.prevent="toggleTooltip($event)"
      @keydown.enter.prevent="toggleTooltip($event)"
      @keydown.space.prevent="toggleTooltip($event)"
    >
      <component :is="iconComponent" />
      <span class="sr-only">{{ ariaLabel }}</span>
    </span>
    <b-tooltip
      :target="tooltipId"
      :show.sync="isTooltipVisible"
      triggers="manual"
      placement="bottom-start"
      boundary="viewport"
      custom-class="info-tooltip-popover"
    >
      {{ title }}
    </b-tooltip>
  </span>
</template>

<script>
import IconTooltip from '@carbon/icons-vue/es/information/16';
import IconQuestion from '@carbon/icons-vue/es/help/16';
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  components: { IconTooltip },
  mixins: [DataTestIdMixin],
  props: {
    title: {
      type: String,
      default: '',
    },
    variant: {
      type: String,
      default: 'info',
      validator(value) {
        return ['info', 'question'].includes(value);
      },
    },
  },
  data() {
    return {
      isTooltipVisible: false,
    };
  },
  computed: {
    tooltipId() {
      return `info-tooltip-${this._uid}`;
    },
    ariaLabel() {
      return this.$t('global.ariaLabel.tooltip');
    },
    iconComponent() {
      return this.variant === 'question' ? IconQuestion : IconTooltip;
    },
  },
  mounted() {
    document.addEventListener('click', this.handleOutsideClick, true);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleOutsideClick, true);
  },
  methods: {
    toggleTooltip(event) {
      this.isTooltipVisible = !this.isTooltipVisible;
      this.$emit('click', event);
    },
    handleOutsideClick(event) {
      if (!this.$el.contains(event.target)) {
        this.isTooltipVisible = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.info-tooltip-wrapper {
  display: inline-flex;
  align-items: center;
}

.btn-tooltip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: inherit;
  svg {
    vertical-align: baseline;
  }
}
</style>

<style lang="scss">
.info-tooltip-popover {
  padding: 0;

  .tooltip-inner {
    background-color: #ffffff;
    color: #111111;
    border: 1px solid #8f98a3;
    border-radius: 0;
    box-shadow: none;
    padding: 0.35rem 0.6rem;
    font-size: 0.78rem;
    line-height: 1.2;
    white-space: normal;
    max-width: 420px;
    text-align: left;
    word-break: break-word;
  }

  .arrow {
    display: none;
  }

  .arrow::before {
    border-top-color: #ffffff;
  }
}
</style>
