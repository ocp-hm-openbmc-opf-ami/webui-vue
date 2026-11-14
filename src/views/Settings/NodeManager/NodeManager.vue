<template>
  <b-container fluid="xl">
    <div class="main-container">
      <!-- Main Header -->
      <div class="main-header" data-test-id="nodeManager-container-header">
        <div class="header-content">
          <div class="header-title-block">
            <h1 data-test-id="nodeManager-title-nodeManager">
              {{ $t('appPageTitle.nodeManager') }}
            </h1>
            <div
              class="header-subtitle"
              data-test-id="nodeManager-text-pageDescription"
            >
              {{ $t('pageNodeManager.pageDescription') }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <div> -->
    <b-card class="nodemgr-tabs-row" data-test-id="nodeManager-tabs-main">
      <div class="nodemgr-tabs-group">
        <button
          data-test-id="nodeManager-button-tabIndex"
          class="nodemgr-tab-btn"
          :class="{ active: tabIndex === 0 }"
          @click="tabIndex = 0"
        >
          <!-- Example icon: <i class="icon-home"></i> -->
          <span class="nodemgr-tab-label">
            <icon-power-statistics />
            {{ $t('pageNodeManager.powerStatistics') }}</span
          >
        </button>
        <button
          data-test-id="nodeManager-button-tabIndexNmConfiguration"
          class="nodemgr-tab-btn"
          :class="{ active: tabIndex === 1 }"
          @click="tabIndex = 1"
        >
          <!-- Example icon: <i class="icon-settings"></i> -->
          <span class="nodemgr-tab-label">
            <icon-configuration />
            {{ $t('pageNodeManager.nmConfiguration') }}</span
          >
        </button>
      </div>
    </b-card>
    <div
      v-show="tabIndex === 0"
      data-test-id="nodeManager-section-powerStatistics"
    >
      <power-statistics></power-statistics>
    </div>
    <div
      v-show="tabIndex === 1"
      data-test-id="nodeManager-section-nmConfiguration"
    >
      <n-m-configuration></n-m-configuration>
    </div>
    <!-- </div> -->
  </b-container>
</template>

<script>
import NMConfiguration from './NMConfiguration.vue';
import PowerStatistics from './PowerStatistics.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconPowerStatistics from '@carbon/icons-vue/es/chart--line/20';
import IconConfiguration from '@carbon/icons-vue/es/settings/20';
export default {
  name: 'NodeManager',
  components: {
    NMConfiguration,
    PowerStatistics,
    IconPowerStatistics,
    IconConfiguration,
  },
  mixins: [LoadingBarMixin, BVToastMixin],
  data() {
    return {
      tabIndex: 0,
    };
  },
  created() {
    this.startLoader();
    Promise.all([
      this.$store.dispatch('nmConfiguration/getNodeManagerPolicies'),
      this.$store.dispatch('nmConfiguration/getPowerStatistics'),
    ])
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => this.errorToast(message));
  },
};
</script>

<style lang="scss" scoped src="./NodeManager.scss"></style>
