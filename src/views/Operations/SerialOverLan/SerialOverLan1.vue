<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div class="S-Lan-header" data-test-id="serialOverLan1-container-header">
      <div class="S-Lan-header-content">
        <div class="d-flex align-items-center">
          <h1 data-test-id="serialOverLan1-title-page">
            {{ $t('appPageTitle.serialOverLan') }} 1
          </h1>
        </div>
        <p
          class="header-description"
          data-test-id="serialOverLan1-text-subTitle"
        >
          {{ $t('pageSerialOverLan.subTitle') }}
        </p>
      </div>
    </div>

    <b-card class="mb-0" data-test-id="serialOverLan1-card-console">
      <serial-over-lan-console1 :is-full-window="false" />
    </b-card>
  </b-container>
</template>

<script>
import SerialOverLanConsole1 from './SerialOverLanConsole1';

import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';

export default {
  name: 'SerialOverLan1',
  components: {
    SerialOverLanConsole1,
  },
  mixins: [LoadingBarMixin],
  created() {
    this.startLoader();
    this.$store
      .dispatch('global/getSystemInfo1')
      .finally(() => this.endLoader());
  },
};
</script>

<style lang="scss" scoped>
@import './SerialOverLan.scss';
</style>
