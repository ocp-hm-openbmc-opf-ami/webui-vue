<template>
  <div class="page-section">
    <h2 v-if="sectionTitle" :data-test-id="titleTestId">
      {{ sectionTitle }}
    </h2>
    <slot />
  </div>
</template>

<script>
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  name: 'PageSection',
  mixins: [DataTestIdMixin],
  props: {
    sectionTitle: {
      type: String,
      default: '',
    },
  },
  computed: {
    titleTestId() {
      // A parent-supplied data-test-id is already page specific
      const attrId = this.$attrs['data-test-id'];
      return attrId
        ? `${attrId}-text-title`
        : this.testId('pageSection-text-title');
    },
  },
};
</script>

<style lang="scss" scoped>
.page-section {
  margin-bottom: $spacer * 4;
}

h2 {
  @include font-size($h4-font-size);
  margin-bottom: $spacer;
}
</style>
