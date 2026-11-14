<template>
  <b-container fluid="xl">
    <!-- Modern Header -->
    <div
      class="maintenance-header"
      data-test-id="backupAndRestore-header-page"
      :class="$style['maintenance-header']"
    >
      <div
        class="maintenance-header-content"
        :class="$style['maintenance-header-content']"
      >
        <div
          class="maintenance-header-title"
          :class="$style['maintenance-header-title']"
        >
          <h1 data-test-id="backupAndRestore-title-maintenance">
            {{ $t('appPageTitle.maintenance') }}
          </h1>
        </div>
        <p
          class="maintenance-header-desc"
          data-test-id="backupAndRestore-text-pageDescription"
          :class="$style['maintenance-header-desc']"
        >
          {{
            isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
              ? $t('pageBackupAndRestore.maintenanceDescriptionRack')
              : $t('pageBackupAndRestore.pageDescription')
          }}
        </p>
      </div>
    </div>
    <!-- Modern Tabs with SNMP-style custom buttons -->
    <b-card
      class="maintenance-tabs-row"
      data-test-id="backupAndRestore-tabs-maintenance"
      :class="$style['maintenance-tabs-row']"
    >
      <div
        class="maintenance-tabs-group"
        :class="$style['maintenance-tabs-group']"
      >
        <button
          data-test-id="backupAndRestore-button-tabIndex"
          class="maintenance-tab-btn"
          :class="[
            $style['maintenance-tab-btn'],
            tabIndex === 0 ? $style['active'] : '',
          ]"
          @click="tabIndex = 0"
        >
          <span
            class="maintenance-tab-label"
            data-test-id="backupAndRestore-tab-preserveConfiguration"
            :class="$style['maintenance-tab-label']"
          >
            <icon-settings-adjust />
            {{ $t('appNavigation.preserveConfiguration') }}
          </span>
        </button>
        <button
          data-test-id="backupAndRestore-button-tabFactoryDefault"
          class="maintenance-tab-btn"
          :class="[
            $style['maintenance-tab-btn'],
            tabIndex === 1 ? $style['active'] : '',
          ]"
          @click="tabIndex = 1"
        >
          <span
            class="maintenance-tab-label"
            data-test-id="backupAndRestore-tab-factoryDefault"
            :class="$style['maintenance-tab-label']"
          >
            <icon-settings-adjust />
            {{ $t('appPageTitle.factoryDefault') }}
          </span>
        </button>
        <button
          data-test-id="backupAndRestore-button-tabBackup"
          class="maintenance-tab-btn"
          :class="[
            $style['maintenance-tab-btn'],
            tabIndex === 2 ? $style['active'] : '',
          ]"
          @click="tabIndex = 2"
        >
          <span
            class="maintenance-tab-label"
            data-test-id="backupAndRestore-tab-backup"
            :class="$style['maintenance-tab-label']"
          >
            <icon-download />
            {{ $t('pageBackupAndRestore.backup') }}
          </span>
        </button>
        <button
          data-test-id="backupAndRestore-button-tabRestore"
          class="maintenance-tab-btn"
          :class="[
            $style['maintenance-tab-btn'],
            tabIndex === 3 ? $style['active'] : '',
          ]"
          @click="tabIndex = 3"
        >
          <span
            class="maintenance-tab-label"
            data-test-id="backupAndRestore-tab-restore"
            :class="$style['maintenance-tab-label']"
          >
            <icon-upload />
            {{ $t('pageBackupAndRestore.restore') }}
          </span>
        </button>
        <button
          data-test-id="backupAndRestore-button-tabRebootBmc"
          class="maintenance-tab-btn"
          :class="[
            $style['maintenance-tab-btn'],
            tabIndex === 4 ? $style['active'] : '',
          ]"
          @click="tabIndex = 4"
        >
          <span
            class="maintenance-tab-label"
            data-test-id="backupAndRestore-tab-rebootBmc"
            :class="$style['maintenance-tab-label']"
          >
            <icon-reset />
            {{
              isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
                ? $t('pageBackupAndRestore.reboot')
                : $t('appPageTitle.rebootBmc')
            }}
          </span>
        </button>
      </div>
    </b-card>

    <b-card
      class="maintenance-content-card"
      data-test-id="backupAndRestore-card-content"
      :class="$style['maintenance-content-card']"
    >
      <div
        v-show="tabIndex === 0"
        class="p-0"
        data-test-id="backupAndRestore-container-preserveConfiguration"
      >
        <preserve-configuration />
      </div>
      <div
        v-show="tabIndex === 1"
        class="p-0"
        data-test-id="backupAndRestore-container-factoryDefault"
      >
        <factory-default />
      </div>
      <div
        v-show="tabIndex === 2"
        class="p-0"
        data-test-id="backupAndRestore-container-backup"
      >
        <backup></backup>
      </div>
      <div
        v-show="tabIndex === 3"
        class="p-0"
        data-test-id="backupAndRestore-container-restore"
      >
        <restore></restore>
      </div>
      <div
        v-show="tabIndex === 4"
        class="p-0"
        data-test-id="backupAndRestore-container-rebootBmc"
      >
        <reboot-bmc />
      </div>
    </b-card>
  </b-container>
</template>

<script>
// import PageTitle from '@/components/Global/PageTitle';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconDownload from '@carbon/icons-vue/es/document--download/20';
import IconUpload from '@carbon/icons-vue/es/upload/20';
import IconReset from '@carbon/icons-vue/es/reset/20';
import IconSettingsAdjust from '@carbon/icons-vue/es/settings--adjust/20';
import backup from './Backup.vue';
import restore from './Restore.vue';
import PreserveConfiguration from '../PreserveConfiguration/PreserveConfiguration.vue';
import FactoryDefault from '../FactoryDefault/FactoryDefault.vue';
import RebootBmc from '../RebootBmc/RebootBmc.vue';
import { mapGetters } from 'vuex';
import FeatureMixin from '@/components/Mixins/FeatureMixin';

export default {
  components: {
    // PageTitle,
    IconDownload,
    IconUpload,
    IconReset,
    IconSettingsAdjust,
    backup,
    restore,
    PreserveConfiguration,
    FactoryDefault,
    RebootBmc,
  },
  mixins: [LoadingBarMixin, BVToastMixin, FeatureMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      tabIndex: 0,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
  },
  created() {
    this.startLoader();
    // Load backup config
    this.$store
      .dispatch('backupAndRestore/getBackupConfig')
      .catch(({ message }) => this.errorToast(message))
      .finally(() => this.endLoader());
  },
  methods: {
    // Container methods only - individual component functionality handled by each component
  },
};
</script>

<style lang="scss" module>
@import './BackupAndRestore.module.scss';
</style>
