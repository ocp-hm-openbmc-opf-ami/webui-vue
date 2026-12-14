<template>
  <div class="app-container" :class="{ 'banner-active': showBanner }">
    <loading-bar class="loading" @load="loading" />
    <transition name="processing-overlay-fade">
      <div v-if="isloading" class="processing-overlay" aria-hidden="true"></div>
    </transition>
    <app-header
      ref="focusTarget"
      :key="`header-${routerKey}`"
      class="app-header"
      :router-key="routerKey"
      @refresh="refresh"
      @languageChange="languageChange"
    />
    <app-navigation
      v-if="configLoaded"
      :key="`navigation-${routerKey}`"
      class="app-navigation"
    />
    <!-- <button
      v-if="configLoaded"
      class="nav-toggle-btn"
      :class="{ open: isNavigationOpen }"
      @click="$root.$emit('toggle-navigation')"
    >
      &#9776;
    </button> -->
    <page-container
      class="app-content"
      :class="{ 'nav-open': isNavigationOpen }"
    >
      <router-view ref="routerView" :key="routerKey" />
      <!-- Scroll to top button -->
      <button-back-to-top />
    </page-container>

    <!-- Leak Detection Modal Popup -->
    <div v-if="leakModalVisible" class="leak-modal">
      <div class="leak-modal-box">
        <div class="leak-icon">&#x1F4A7;</div>
        <div class="leak-title">
          &#x26A0;&#xFE0F; CRITICAL - RACK LEVEL LEAK DETECTED
        </div>
        <div class="leak-desc">
          The Rack Manager is
          <strong>{{ leakPolicyAction }}</strong> for all Component of the
          rack.<br />
          With following order <strong>{{ leakPolicyOrder }}</strong
          >, to prevent any hardware damage.
        </div>
        <div class="leak-actions">
          <button class="leak-ack-btn" @click="acknowledgeLeakAlert">Ok</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader';
import AppNavigation from '@/components/AppNavigation';
import PageContainer from '@/components/Global/PageContainer';
import ButtonBackToTop from '@/components/Global/ButtonBackToTop';
import JumpLinkMixin from '@/components/Mixins/JumpLinkMixin';
import LoadingBar from '@/components/Global/LoadingBar.vue';
import RuntimeConfig from '@/utilities/RuntimeConfig';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

export default {
  name: 'App',
  components: {
    AppHeader,
    AppNavigation,
    PageContainer,
    ButtonBackToTop,
    LoadingBar,
  },
  mixins: [JumpLinkMixin],
  data() {
    return {
      routerKey: 0,
      isloading: true,
      configLoaded: false,
      isNavigationOpen: true,
      leakModalTimer: null,
    };
  },
  computed: {
    showBanner() {
      return !!this.$store.getters['leakDetection/showBanner'];
    },
    criticalDetectors() {
      return this.$store.getters['leakDetection/criticalDetectors'] || [];
    },
    leakPolicyAction() {
      return this.$store.getters['leakDetection/leakPolicyAction'];
    },
    leakPolicyOrder() {
      return this.$store.getters['leakDetection/leakPolicyOrder'];
    },
    leakModalVisible() {
      return !!this.$store.getters['leakDetection/showModal'];
    },
    leakSensorName() {
      const d = this.criticalDetectors[0];
      return d ? d.name : 'Unknown Sensor';
    },
    leakPhysicalContext() {
      const d = this.criticalDetectors[0];
      return d ? d.physicalContext : '';
    },
  },
  watch: {
    $route: function () {
      this.$nextTick(function () {
        this.setFocus(this.$refs.focusTarget.$el);
      });
    },
    leakModalVisible(visible) {
      if (!visible) {
        this.clearLeakModalTimer();
        return;
      }

      this.clearLeakModalTimer();
      this.leakModalTimer = setTimeout(() => {
        this.acknowledgeLeakAlert();
      }, 5000);
    },
  },
  beforeMount() {
    // Render header/navigation immediately using the build-time multi-host
    // flag instead of blocking on the (potentially slow) dashboard fetch.
    this.configLoaded = true;
    const wasMultiHostEnabled = RuntimeConfig.isMultiHostEnabled();

    // Routes are added dynamically in the DashboardStore action
    this.$store
      .dispatch('dashboard/fetchDashboardData')
      .then(() => {
        // Re-key navigation only if the fetch revealed a different
        // multi-host state than the initial guess.
        if (RuntimeConfig.isMultiHostEnabled() !== wasMultiHostEnabled) {
          this.routerKey += 1;
        }
      })
      .catch(() => {
        // Nav is already shown; nothing else to do.
      });
  },
  mounted() {
    this.$root.$on('refresh-application', () => this.refresh());
    this.$root.$on(
      'change-is-navigation-open',
      (val) => (this.isNavigationOpen = val),
    );
    if (isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')) {
      this.$store.dispatch('leakDetection/startPolling');
    }
  },
  beforeDestroy() {
    if (isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')) {
      this.$store.dispatch('leakDetection/stopPolling');
    }
    this.clearLeakModalTimer();
  },
  methods: {
    async refresh() {
      this.$root.$emit('loader-start');
      // Reset dashboard data to force fresh fetch
      this.$store.commit('dashboard/resetDashboardData');
      // Fetch fresh dashboard data
      try {
        await this.$store.dispatch('dashboard/fetchDashboardData');
      } catch (error) {
        console.error('Failed to refresh dashboard data:', error);
      } finally {
        this.$root.$emit('loader-end');
      }
      // Changing the component :key value will trigger
      // a component re-rendering and 'refresh' the view
      this.routerKey += 1;
    },
    languageChange() {
      // Changing the component :key value will trigger
      // a component re-rendering and 'languageChange' the view
      this.routerKey += 1;
    },
    loading(isLoadingComplete) {
      this.isloading = !isLoadingComplete;
    },
    acknowledgeLeakAlert() {
      this.clearLeakModalTimer();
      this.$store.commit('leakDetection/acknowledge');
      this.$store.commit('rackManager/clearNodeDetailsCache');
      this.$router.push('/').catch(() => {});
    },
    clearLeakModalTimer() {
      if (this.leakModalTimer) {
        clearTimeout(this.leakModalTimer);
        this.leakModalTimer = null;
      }
    },
    clearLeakAlert() {
      this.$store.commit('leakDetection/clearAlert');
    },
  },
};
</script>

<style lang="scss" scoped>
.nav-toggle-btn {
  position: fixed;
  top: 58px;
  left: 5px;
  width: 40px;
  height: 40px;
  background-color: $blue;
  border: none;
  border-radius: 0 4px 4px 0;
  color: white;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: $zindex-fixed + 3;
  transform: translateX(0);
  transition: transform 0.3s ease;

  &.open {
    transform: translateX($navigation-width);
  }

  &:hover,
  &:focus {
    background-color: $blue;
    color: #d99b51;
    // outline: none;
  }
}

.app-container {
  display: grid;
  grid-template-columns: 100%;
  grid-template-rows: auto;
  grid-template-areas:
    'header'
    'content';
}

.app-header {
  grid-area: header;
  position: fixed;
  top: 0;
  z-index: $zindex-fixed + 3;
  width: 100%;
  margin-top: 0;
}

.app-navigation {
  grid-area: navigation;
}

.app-content {
  margin-top: 58px;
  grid-area: content;
  transition:
    margin-left 0.2s ease,
    margin-top 0.2s ease,
    width 0.2s ease;

  &.nav-open {
    margin-left: $navigation-width;
    width: calc(100vw - #{$navigation-width});
  }
}

.processing-overlay {
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: rgba(211, 211, 211, 0.5);
  pointer-events: auto;
  cursor: wait;
}

.processing-overlay-fade-enter-active,
.processing-overlay-fade-leave-active {
  transition: opacity 0.2s ease;
}

.processing-overlay-fade-enter,
.processing-overlay-fade-leave-to {
  opacity: 0;
}

/* ── Leak Modal ── */
.leak-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: $zindex-fixed + 10;
  animation: fadein 0.25s ease;
}

.leak-modal-box {
  background: #150000;
  border: 2px solid #ef4444;
  border-radius: 10px;
  padding: 34px 44px;
  max-width: 520px;
  width: 90%;
  text-align: center;
  animation: leak-pulse 1.1s ease-in-out infinite alternate;
}

.leak-icon {
  font-size: 54px;
  margin-bottom: 10px;
}

.leak-title {
  color: #ef4444;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.leak-desc {
  color: #fca5a5;
  font-size: 13px;
  line-height: 1.7;
  margin-bottom: 22px;
}

.leak-highlight {
  color: #ef4444;
}

.leak-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.leak-ack-btn {
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 10px 30px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: #dc2626;
  }
}

.leak-dismiss-btn {
  background: transparent;
  color: #fca5a5;
  border: 1px solid #7f1d1d;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    background: #7f1d1d;
    color: white;
  }
}

@keyframes fadein {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes leak-pulse {
  from {
    box-shadow: 0 0 40px rgba(239, 68, 68, 0.45);
  }
  to {
    box-shadow: 0 0 90px rgba(239, 68, 68, 0.9);
  }
}

@keyframes led-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.25;
  }
}
</style>

<style lang="scss">
.banner-active .nav-container {
  top: $header-height + 48 !important;
}
.banner-active .app-content {
  margin-top: 96px !important;
}
</style>
