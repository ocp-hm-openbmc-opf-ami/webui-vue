<template>
  <div id="app">
    <redfish-logger v-if="isRedfishLoggerEnabled" />
    <button
      v-if="showRecorderLauncher"
      type="button"
      class="redfish-recorder-launcher"
      :class="{ active: isLoggingEnabled }"
      :title="recorderLauncherTitle"
      data-test-id="app-button-redfishRecorderLauncher"
      @click="handleRecorderLauncher"
    >
      <span class="recorder-launcher-dot"></span>
      <span class="recorder-handle-label">{{
        $t('appHeader.redfishLogger')
      }}</span>
    </button>
    <router-view />
  </div>
</template>

<script>
import RedfishLogger from '@/components/Global/RedfishLogger.vue';
import { mapActions } from 'vuex';
import store from './store';
import router from './router';
import Cookies from 'js-cookie';
import i18n from '@/i18n';
export default {
  name: 'App',
  components: {
    RedfishLogger,
  },
  data() {
    return {
      F5detect: false,
      isFirmwareLoaderActive: false,
    };
  },
  computed: {
    isRedfishLoggerEnabled() {
      return this.$store.getters['redfishLogger/isFeatureEnabled'];
    },
    isLoggingEnabled() {
      return this.$store.getters['redfishLogger/isLoggingEnabled'];
    },
    isLoggerVisible() {
      return this.$store.getters['redfishLogger/isLoggerVisible'];
    },
    isLoggerMinimized() {
      return this.$store.getters['redfishLogger/isLoggerMinimized'];
    },
    showRecorderLauncher() {
      return this.isRedfishLoggerEnabled && this.$route.path !== '/login';
    },
    recorderLauncherTitle() {
      return this.isLoggingEnabled
        ? this.$t('appHeader.clickToStopRecording')
        : this.$t('appHeader.clickToStartRecording');
    },
  },
  watch: {
    $route: function (to) {
      document.title =
        i18n.t('global.ariaLabel.megaracOneTree') + to.meta.title ||
        'Page is missing title';
    },
  },
  created() {
    localStorage.setItem('pollingEnabled', 'false');
    Cookies.set('loginSessionSuccess', 'true', {
      sameSite: 'Strict',
      secure: true,
    });
    this.$root.$on('loader-start', this.onLoaderStart);
    this.$root.$on('loader-end', this.onLoaderStop);
    this.$root.$on('loader-hide', this.onLoaderStop);
    document.title =
      i18n.t('global.ariaLabel.megaracOneTree') + this.$route.meta.title ||
      'Page is missing title';
    window.addEventListener('beforeunload', this.handleRefresh);
    const currentPath = router.currentRoute.path;
    if (currentPath !== '/login') {
      this.$store.dispatch('global/getManagerinstance');
    }
    window.addEventListener('unload', this.handleRefresh);
    document.addEventListener('keyup', this.handleKeyUp);
    document.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('resize', this.handleWindowResize);
    setTimeout(() => {
      if (
        Cookies.get('XSRF-TOKEN') &&
        Cookies.get('loginSessionSuccess') === 'false' &&
        window.name != 'kvmConsoleWindow' &&
        window.name != 'kvm1ConsoleWindow' &&
        window.location.href.indexOf('serial-over-lan-console') == -1 &&
        window.location.href.indexOf('/redfish/v1') != -1
      ) {
        this.$bvModal.msgBoxOk(
          this.$tc('global.action.same_session_running_information'),
        );
      }
    }, 2000); // wait to read the XSRF-TOKEN
  },
  beforeDestroy() {
    this.$root.$off('loader-start', this.onLoaderStart);
    this.$root.$off('loader-end', this.onLoaderStop);
    this.$root.$off('loader-hide', this.onLoaderStop);
    window.removeEventListener('beforeunload', this.handleRefresh);
    window.removeEventListener('unload', this.handleRefresh);
    window.removeEventListener('resize', this.handleWindowResize);
    document.removeEventListener('keyup', this.handleKeyUp);
    document.removeEventListener('keydown', this.handleKeyDown);
  },
  methods: {
    ...mapActions('redfishLogger', [
      'toggleLogging',
      'showLogger',
      'expandLogger',
    ]),
    onLoaderStart() {
      if (this.$route.path === '/operations/firmware') {
        this.isFirmwareLoaderActive = true;
      }
    },
    onLoaderStop() {
      this.isFirmwareLoaderActive = false;
    },
    // Handle keyup events - reset refresh key flag
    handleKeyUp() {
      this.F5detect = false;
    },
    // Handle keydown events - intercept F5 and Ctrl+R refresh keys
    handleKeyDown(e) {
      const keyCode = e.which || e.keyCode;
      const isF5 = keyCode === 116;
      const isCtrlR = (e.ctrlKey || e.metaKey) && keyCode === 82;

      if ((isF5 || isCtrlR) && this.F5detect === false) {
        /* Disable browser refresh and trigger customized refresh action. */
        this.F5detect = true;
        e.preventDefault();
        this.handleRefresh(e);
      }
    },
    // Perform logout or any other actions needed before unload
    // This function will be called before the page is unloaded or refreshed
    handleRefresh(event) {
      if (
        this.$route.path === '/operations/firmware' &&
        this.isFirmwareLoaderActive &&
        this.F5detect === true
      ) {
        return;
      }
      if (
        window.name != 'kvmConsoleWindow' &&
        window.name != 'kvm1ConsoleWindow' &&
        window.location.href.indexOf('serial-over-lan-console') == -1 &&
        window.location.href.indexOf('/redfish/v1') == -1
      ) {
        const eventUrl =
          (event && event.srcElement && event.srcElement.URL) ||
          window.location.href;
        if (eventUrl.indexOf('login') == -1 && this.F5detect === false) {
          console.log('event:', event);
          store.dispatch('authentication/logoutOnUnload');
        } else {
          this.F5detect = false;
          this.$root.$emit('refresh-application');
        }
      }
    },
    handleRecorderLauncher() {
      if (!this.isLoggingEnabled) {
        this.toggleLogging();
        return;
      }

      if (this.isLoggerMinimized) {
        this.expandLogger();
        return;
      }

      if (!this.isLoggerVisible) {
        this.showLogger();
        return;
      }

      this.toggleLogging();
    },
    handleWindowResize() {
      this.$forceUpdate();
    },
  },
};
</script>

<style lang="scss">
@import '@/assets/styles/_obmc-custom';

.redfish-recorder-launcher {
  position: fixed;
  top: 35%;
  right: 0;
  z-index: 1102;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  height: 40px;
  border: none;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(90deg, #b97b43 0%, #c74d37 55%, #bf1f2c 100%);
  color: #fff;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.45);
  font-family: 'IBM Plex Mono', 'Courier New', monospace;
  cursor: pointer;
  white-space: nowrap;
  transform-origin: bottom right;
  transform: translateX(0) rotate(-90deg);
  transition:
    filter 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    filter: brightness(1.1);
    box-shadow: 0 -6px 28px rgba(0, 0, 0, 0.55);
  }

  &:focus {
    outline: 2px solid rgba(255, 255, 255, 0.9);
    outline-offset: 2px;
  }

  &.active {
    .recorder-launcher-dot {
      background: #fff;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.35);
      animation: recorder-pulse 1.2s ease-in-out infinite;
    }
  }
}

.recorder-launcher-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.55);
  flex-shrink: 0;
  transition: background 0.2s ease;
}

.recorder-handle-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #fff;
}

@keyframes recorder-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.2);
  }

  50% {
    box-shadow: 0 0 0 6px rgba(255, 255, 255, 0);
  }
}
</style>
