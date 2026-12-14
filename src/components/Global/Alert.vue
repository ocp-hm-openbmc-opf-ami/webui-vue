<template>
  <b-alert
    :show="show"
    :variant="variant"
    :class="{ small }"
    :dismissible="dismissible"
    :data-test-id="testId(`alert-banner-${variant || 'default'}`)"
  >
    <div
      v-if="
        variant == 'info' ||
        variant == 'success' ||
        variant == 'warning' ||
        variant == 'danger'
      "
      class="alert-icon"
    >
      <status-icon :status="variant" />
    </div>
    <div class="alert-content">
      <div class="alert-msg" :data-test-id="testId('alert-text-message')">
        <slot />
      </div>
    </div>
    <div class="alert-action">
      <slot name="action"></slot>
    </div>
  </b-alert>
</template>

<script>
import StatusIcon from '@/components/Global/StatusIcon';
import { BAlert } from 'bootstrap-vue';
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  name: 'Alert',
  components: {
    BAlert: BAlert,
    StatusIcon: StatusIcon,
  },
  mixins: [DataTestIdMixin],
  props: {
    show: {
      type: Boolean,
      default: true,
    },
    variant: {
      type: String,
      default: '',
    },
    small: Boolean,
    dismissible: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
