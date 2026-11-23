<template>
  <b-container fluid="xl" class="auto-video-container">
    <!-- Header Card with Overview -->
    <div
      class="auto-video-header card"
      data-test-id="autoVideo-container-header"
    >
      <div class="header-content">
        <div class="header-title-row">
          <h1 data-test-id="autoVideo-text-title">
            {{ $t('appPageTitle.autoVideo') }}
          </h1>
          <b-icon-question-circle
            v-b-tooltip.hover
            :title="$t('pageVideo.autoVideo.helpToggle')"
            class="help-toggle-icon ml-2"
            font-scale="1"
            data-test-id="autoVideo-icon-helpToggle"
            @click="showHelp = !showHelp"
          />
        </div>
        <div class="page-subtitle" data-test-id="autoVideo-text-autoVideoDesc">
          {{ $t('pageVideo.autoVideo.autoVideoDesc') }}
        </div>
      </div>
    </div>

    <!-- Content Card with autovedio-style Tabs -->
    <div v-show="visibleTabs.length > 0">
      <b-card class="autovedio-tabs-row" data-test-id="autoVideo-card-tabs">
        <div class="autovedio-tabs-group" data-test-id="autoVideo-tabs-video">
          <button
            v-for="(tab, index) in visibleTabs"
            :key="index"
            :data-test-id="`autoVideo-button-onTabChange-${index}`"
            class="autovedio-tab-btn"
            :class="{ active: tabIndex === index }"
            @click="onTabChange(index)"
          >
            <component :is="tab.icon" class="tab-icon" />
            <span
              class="autovedio-tab-label"
              :data-test-id="`autoVideo-label-tab-${index}`"
              >{{ tab.title }}</span
            >
          </button>
        </div>
      </b-card>

      <!-- Tab Content -->
      <div v-if="isSettingsLoaded" class="tab-content-wrapper">
        <!-- Video Trigger Settings Tab -->
        <div
          v-if="tabIndex === 0"
          class="tab-content-pane"
          data-test-id="autoVideo-section-videoTriggerSettings"
        >
          <video-trigger-settings
            :is-button-disable="isButtonDisable"
            :show-help="showHelp"
            class="component-content"
          ></video-trigger-settings>
        </div>

        <!-- Video Remote Storage Tab -->
        <div
          v-if="tabIndex === 1"
          class="tab-content-pane"
          data-test-id="autoVideo-section-videoRemoteStorage"
        >
          <video-remote-storage
            :is-button-disable="isButtonDisable"
            :show-help="showHelp"
            class="component-content"
          ></video-remote-storage>
        </div>

        <!-- Pre-Event Video Record Tab -->
        <div
          v-if="tabIndex === 2"
          class="tab-content-pane"
          data-test-id="autoVideo-section-preEventVideoRecord"
        >
          <pre-event-video-record
            :is-button-disable="isButtonDisable"
            :show-help="showHelp"
            class="component-content"
          ></pre-event-video-record>
        </div>
      </div>
    </div>
  </b-container>
</template>
<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VideoRemoteStorage from './VideoRemoteStorage.vue';
import VideoTriggerSettings from './VideoTriggerSettings.vue';
import PreEventVideoRecord from './PreEventVideoRecord.vue';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconCloud from '@carbon/icons-vue/es/cloud/20';
import IconVideo from '@carbon/icons-vue/es/video/20';

export default {
  name: 'AutoVideo',
  components: {
    VideoRemoteStorage,
    VideoTriggerSettings,
    PreEventVideoRecord,
    // Icons
    IconSettings,
    IconCloud,
    IconVideo,
  },
  mixins: [LoadingBarMixin],
  data() {
    return {
      tabIndex: 0,
      showHelp: false,
      isSettingsLoaded: false,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      if (this.userPrivilege !== privilegesId.admin) {
        return true;
      } else {
        return false;
      }
    },
    videoTabs() {
      return [
        {
          title: this.$t('pageVideo.video'),
          icon: 'IconSettings',
          key: 'videoTrigger',
        },
        {
          title: this.$t('pageVideo.videoRemote'),
          icon: 'IconCloud',
          key: 'videoRemote',
        },
        // {
        //   title: this.$t('pageVideo.preEventVideoRecord'),
        //   icon: 'IconVideo',
        //   key: 'preEventVideo',
        // },
      ];
    },
    visibleTabs() {
      return this.videoTabs;
    },
  },
  created() {
    this.startLoader();
    this.onTabChange(0);
    this.$store.dispatch('autoVideo/getActiveBmcVideoSettings').finally(() => {
      this.endLoader();
      this.isBusy = false;
      this.isSettingsLoaded = true;
    });
  },
  methods: {
    async onTabChange(index) {
      this.tabIndex = index;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './AutoVideo.scss';
</style>
