<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div class="S-Lan-header" data-test-id="serialOverLan-container-header">
      <div class="S-Lan-header-content">
        <div class="d-flex align-items-center">
          <h1 data-test-id="serialOverLan-title-page">
            {{ $t('appPageTitle.serialOverLan') }}
          </h1>
        </div>
        <p
          class="header-description"
          data-test-id="serialOverLan-text-subTitle"
        >
          {{ $t('pageSerialOverLan.subTitle') }}
        </p>
      </div>
    </div>

    <b-card class="mb-0" data-test-id="serialOverLan-card-console">
      <serial-over-lan-console :is-full-window="false" />
    </b-card>
  </b-container>
</template>

<script>
import SerialOverLanConsole from './SerialOverLanConsole';

import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';

export default {
  name: 'SerialOverLan',
  components: {
    SerialOverLanConsole,
  },
  mixins: [LoadingBarMixin],
  created() {
    this.startLoader();
    this.$store
      .dispatch('global/getSystemInfo')
      .finally(() => this.endLoader());
  },
};
</script>
<style lang="scss" scoped>
@import './SerialOverLan.scss';
</style>
