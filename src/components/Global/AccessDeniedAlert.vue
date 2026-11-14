<template>
  <b-alert
    show
    variant="warning"
    class="mt-4"
    :data-test-id="testId('global-alert-accessDenied')"
  >
    {{ $t('global.accessDeniedAlert.message', { pageName }) }}
  </b-alert>
</template>

<script>
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  name: 'AccessDeniedAlert',
  mixins: [DataTestIdMixin],
  props: {
    pageName: {
      type: String,
      default: '',
    },
  },
};
</script>
