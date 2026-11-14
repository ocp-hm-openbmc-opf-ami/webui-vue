<template>
  <b-container fluid="xl">
    <!-- Page Header -->
    <div class="amd-header" data-test-id="amdRemoteDebug-header-page">
      <div class="amd-header-left">
        <h1 data-test-id="amdRemoteDebug-title-page">
          {{ $t('appPageTitle.amdRemoteDebug') }}
          <b-icon-question-circle
            v-b-tooltip.hover
            :title="$t('pageAmdRemoteDebug.helpToggle')"
            class="help-toggle-icon"
            font-scale="0.85"
            data-test-id="amdRemoteDebug-icon-helpToggle"
            @click="showHelp = !showHelp"
          />
        </h1>
        <p data-test-id="amdRemoteDebug-text-pageDescription">
          {{ $t('pageAmdRemoteDebug.pageDescription') }}
        </p>
      </div>
    </div>

    <!-- Configuration Card -->
    <div class="amd-card" data-test-id="amdRemoteDebug-card-configuration">
      <div
        class="amd-card-header"
        data-test-id="amdRemoteDebug-header-configuration"
      >
        <icon-settings />
        {{ $t('appPageTitle.amdRemoteDebug') }}
      </div>
      <div class="amd-card-body">
        <!-- YAAP Server toggle -->
        <div class="amd-field-group">
          <div class="amd-field-info">
            <div
              class="amd-field-label"
              data-test-id="amdRemoteDebug-label-yaapServer"
            >
              {{ $t('pageAmdRemoteDebug.yaapServer') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageAmdRemoteDebug.help.yaapServer')"
                class="field-help-icon"
                data-test-id="amdRemoteDebug-icon-helpYaapServer"
              />
            </div>
            <div
              class="amd-field-desc"
              data-test-id="amdRemoteDebug-text-yaapServerDescription"
            >
              {{ $t('pageAmdRemoteDebug.pageDescription') }}
            </div>
          </div>
          <div class="amd-field-control">
            <b-form-checkbox
              id="amdRemoteDebugServer"
              v-model="amdRemoteDebugServer"
              data-test-id="amdRemoteDebug-checkbox-amdRemoteDebugServer"
              switch
              :disabled="isButtonDisable"
              @change="changeAmdRemoteDebugServer"
            />
            <span
              :class="[
                'status-text',
                amdRemoteDebugServer ? 'enabled' : 'disabled',
              ]"
              data-test-id="amdRemoteDebug-status-amdRemoteDebugServer"
            >
              {{
                amdRemoteDebugServer
                  ? $t('global.status.enabled')
                  : $t('global.status.disabled')
              }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'AmdRemoteDebug',
  components: {
    IconSettings,
  },
  mixins: [LoadingBarMixin, BVToastMixin],
  data() {
    return {
      showHelp: false,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    amdRemoteDebugServer: {
      get() {
        return this.$store.getters[
          'amdRemoteDebug/amdRemoteDebugServerEnabled'
        ];
      },
      set(newValue) {
        return newValue;
      },
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('amdRemoteDebug/getAmdRemoteDebugServerStatus')
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => {
        this.errorToast(message);
      });
  },
  methods: {
    changeAmdRemoteDebugServer(state) {
      this.startLoader();
      this.$store
        .dispatch(
          'amdRemoteDebug/saveAmdRemoteDebugServerStatus',
          state ? true : false,
        )
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import './AmdRemoteDebug.scss';
</style>
