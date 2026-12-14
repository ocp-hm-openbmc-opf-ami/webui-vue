<template>
  <div class="page-title" :data-test-id="testId('pageTitle-container-header')">
    <h1 :data-test-id="testId('pageTitle-text-title')">{{ title }}</h1>
    <p v-if="description" :data-test-id="testId('pageTitle-text-description')">
      {{ description }}
    </p>
  </div>
</template>

<script>
import i18n from '@/i18n';
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  name: 'PageTitle',
  mixins: [DataTestIdMixin],
  props: {
    description: {
      type: String,
      default: '',
    },
    customTitle: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      title: this.customTitle || this.$route.meta.title,
    };
  },
  created() {
    if (!this.customTitle) {
      let title = this.$route.name;
      let i = 1;
      if (title) {
        while (i < this.$route.name.split('-').length) {
          let index = title.search('-');
          title = title.replace(
            '-' + title.charAt(index + 1),
            title.charAt(index + 1).toUpperCase(),
          );
          i++;
        }
        this.title = i18n.t('appPageTitle.' + title);
      }
    } else {
      this.title = this.customTitle;
    }
    document.title = i18n.t('global.ariaLabel.megaracOneTree') + this.title;
  },
};
</script>

<style lang="scss" scoped>
// .page-title {
//   margin-bottom: $spacer * 2;
// }
p {
  max-width: 72ch;
}
</style>
