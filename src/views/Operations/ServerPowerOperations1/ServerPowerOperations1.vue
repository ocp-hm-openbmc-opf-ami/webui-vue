<template>
  <b-container fluid="xl">
    <!-- Page Header -->
    <div
      class="server-power-header"
      data-test-id="serverPowerOperations1-header-page"
    >
      <div class="server-power-header-title">
        <h1 data-test-id="serverPowerOperations1-title-page">
          {{ $t('appPageTitle.serverPowerOperations1') }}
        </h1>
        <p
          class="server-power-header-desc"
          data-test-id="serverPowerOperations1-text-pageDescription"
        >
          Monitor and control server power state, manage boot settings, and
          perform power-related operations with comprehensive status tracking
        </p>
      </div>
    </div>

    <div class="server-power-content">
      <div
        class="parent-power-operations-card"
        data-test-id="serverPowerOperations1-card-powerBootOperations"
      >
        <div
          class="sub-card-header"
          data-test-id="serverPowerOperations1-header-powerBootOperations"
        >
          <icon-power class="mr-2" />
          <h3 data-test-id="serverPowerOperations1-title-powerBootOperations">
            Server Power & Boot Operations
          </h3>
        </div>

        <div class="parent-card-content">
          <b-row>
            <!-- Left: Status + Operations -->
            <b-col cols="12" md="6">
              <div class="left-column">
                <!-- Status Sub-Card -->
                <div
                  class="sub-card"
                  data-test-id="serverPowerOperations1-card-currentStatus"
                >
                  <div
                    class="sub-card-header"
                    data-test-id="serverPowerOperations1-header-currentStatus"
                  >
                    <icon-activity class="mr-2" />
                    <h4
                      data-test-id="serverPowerOperations1-title-currentStatus"
                    >
                      {{ $t('pageServerPowerOperations1.currentStatus') }}
                    </h4>
                  </div>
                  <div class="sub-card-content">
                    <div class="status-grid">
                      <div class="status-item">
                        <dt
                          data-test-id="serverPowerOperations1-label-serverStatus"
                        >
                          {{ $t('pageServerPowerOperations1.serverStatus') }}
                        </dt>
                        <dd
                          v-if="serverStatus === 'on'"
                          data-test-id="powerServerOps-text-hostStatus"
                          class="status-value"
                        >
                          <div class="status-indicator">
                            <span
                              class="status-light on"
                              data-test-id="serverPowerOperations1-status-hostOn"
                            ></span>
                            {{ $t('global.status.on') }}
                          </div>
                        </dd>
                        <dd
                          v-else-if="serverStatus === 'off'"
                          data-test-id="powerServerOps-text-hostStatus"
                          class="status-value"
                        >
                          <div class="status-indicator">
                            <span
                              class="status-light off blink"
                              data-test-id="serverPowerOperations1-status-hostOff"
                            ></span>
                            {{ $t('global.status.off') }}
                          </div>
                        </dd>
                        <dd
                          v-else-if="serverStatus === 'diagnosticMode'"
                          data-test-id="powerServerOps-text-hostStatus"
                          class="status-value"
                        >
                          {{ $t('global.status.diagnosticMode') }}
                        </dd>
                        <dd
                          v-else
                          class="status-value"
                          data-test-id="powerServerOps-text-hostStatus"
                        >
                          {{ $t('global.status.notAvailable') }}
                        </dd>
                      </div>

                      <div class="status-item">
                        <dt
                          data-test-id="serverPowerOperations1-label-lastPowerOperation"
                        >
                          {{
                            $t('pageServerPowerOperations1.lastPowerOperation')
                          }}
                        </dt>
                        <dd
                          v-if="lastPowerOperationTime"
                          data-test-id="powerServerOps-text-lastPowerOp"
                          class="timestamp"
                        >
                          {{ lastPowerOperationTime | formatDate }}
                          {{ lastPowerOperationTime | formatTime }}
                        </dd>
                        <dd
                          v-else
                          class="timestamp"
                          data-test-id="powerServerOps-text-lastPowerOp"
                        >
                          --
                        </dd>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Operations Sub-Card -->
                <div
                  class="sub-card"
                  data-test-id="serverPowerOperations1-card-operations"
                >
                  <div
                    class="sub-card-header"
                    data-test-id="serverPowerOperations1-header-operations"
                  >
                    <icon-play class="mr-2" />
                    <h4 data-test-id="serverPowerOperations1-title-operations">
                      {{ $t('pageServerPowerOperations1.operations') }}
                    </h4>
                  </div>
                  <div class="sub-card-content">
                    <alert
                      :show="oneTimeBootEnabled"
                      variant="warning"
                      data-test-id="serverPowerOperations1-alert-oneTimeBootWarning"
                    >
                      {{ $t('pageServerPowerOperations1.oneTimeBootWarning') }}
                    </alert>

                    <template v-if="isOperationInProgress">
                      <alert
                        variant="info"
                        data-test-id="serverPowerOperations1-alert-operationInProgress"
                      >
                        <b-spinner
                          small
                          class="mr-2 align-middle"
                          data-test-id="serverPowerOperations1-spinner-operationInProgress"
                        ></b-spinner>
                        {{
                          $t('pageServerPowerOperations1.operationInProgress')
                        }}
                      </alert>
                    </template>

                    <template v-else-if="serverStatus === 'off'">
                      <div class="power-action-container text-right">
                        <b-button
                          variant="primary"
                          data-test-id="serverPowerOperations-button-powerOn"
                          :disabled="globalPrivilege !== 'Administrator'"
                          @click="powerOn"
                        >
                          <icon-power />
                          {{ $t('pageServerPowerOperations1.powerOn') }}
                        </b-button>
                      </div>
                    </template>

                    <template v-else>
                      <div class="operations-stack">
                        <!-- Reboot -->
                        <div class="operation-group">
                          <b-form
                            novalidate
                            class="mb-0"
                            @submit.prevent="rebootServer"
                          >
                            <b-form-group
                              :label="
                                $t('pageServerPowerOperations1.rebootServer')
                              "
                              class="operation-label"
                              data-test-id="serverPowerOperations1-group-rebootServer"
                            >
                              <div
                                class="radio-group"
                                data-test-id="serverPowerOperations1-radioGroup-rebootOption"
                              >
                                <b-form-radio
                                  v-model="form.rebootOption"
                                  name="reboot-option"
                                  data-test-id="serverPowerOperations-radio-rebootOrderly"
                                  value="orderly"
                                >
                                  {{
                                    $t(
                                      'pageServerPowerOperations1.orderlyReboot',
                                    )
                                  }}
                                </b-form-radio>
                                <b-form-radio
                                  v-model="form.rebootOption"
                                  name="reboot-option"
                                  data-test-id="serverPowerOperations-radio-rebootImmediate"
                                  value="immediate"
                                >
                                  {{
                                    $t(
                                      'pageServerPowerOperations1.immediateReboot',
                                    )
                                  }}
                                </b-form-radio>
                              </div>
                            </b-form-group>
                            <div class="text-right">
                              <b-button
                                variant="primary"
                                type="submit"
                                data-test-id="serverPowerOperations-button-reboot"
                                :disabled="globalPrivilege !== 'Administrator'"
                              >
                                <icon-reset />
                                {{ $t('pageServerPowerOperations1.reboot') }}
                              </b-button>
                            </div>
                          </b-form>
                        </div>

                        <!-- Shutdown -->
                        <div class="operation-group">
                          <b-form novalidate @submit.prevent="shutdownServer">
                            <b-form-group
                              :label="
                                $t('pageServerPowerOperations1.shutdownServer')
                              "
                              class="operation-label"
                              data-test-id="serverPowerOperations1-group-shutdownServer"
                            >
                              <div
                                class="radio-group"
                                data-test-id="serverPowerOperations1-radioGroup-shutdownOption"
                              >
                                <b-form-radio
                                  v-model="form.shutdownOption"
                                  name="shutdown-option"
                                  data-test-id="serverPowerOperations-radio-shutdownOrderly"
                                  value="orderly"
                                >
                                  {{
                                    $t(
                                      'pageServerPowerOperations1.orderlyShutdown',
                                    )
                                  }}
                                </b-form-radio>
                                <b-form-radio
                                  v-model="form.shutdownOption"
                                  name="shutdown-option"
                                  data-test-id="serverPowerOperations-radio-shutdownImmediate"
                                  value="immediate"
                                >
                                  {{
                                    $t(
                                      'pageServerPowerOperations1.immediateShutdown',
                                    )
                                  }}
                                </b-form-radio>
                              </div>
                            </b-form-group>
                            <div class="text-right">
                              <b-button
                                variant="primary"
                                type="submit"
                                data-test-id="serverPowerOperations-button-shutDown"
                                :disabled="globalPrivilege !== 'Administrator'"
                              >
                                <icon-power />
                                {{ $t('pageServerPowerOperations1.shutDown') }}
                              </b-button>
                            </div>
                          </b-form>
                        </div>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </b-col>

            <!-- Right: Boot Settings -->
            <b-col cols="12" md="6">
              <div class="right-column">
                <div
                  v-if="hasBootSourceOptions"
                  class="sub-card"
                  data-test-id="serverPowerOperations1-card-serverBootSettings"
                >
                  <div
                    class="sub-card-header"
                    data-test-id="serverPowerOperations1-header-serverBootSettings"
                  >
                    <icon-settings class="mr-2" />
                    <h4
                      data-test-id="serverPowerOperations1-title-serverBootSettings"
                    >
                      {{ $t('pageServerPowerOperations1.serverBootSettings') }}
                    </h4>
                  </div>
                  <div class="sub-card-content">
                    <boot-settings />
                  </div>
                </div>
              </div>
            </b-col>
          </b-row>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
// import PageTitle from '@/components/Global/PageTitle';
// import PageSection from '@/components/Global/PageSection';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import BootSettings from './BootSettings1';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import Alert from '@/components/Global/Alert';
import IconPower from '@carbon/icons-vue/es/power/20';
import IconReset from '@carbon/icons-vue/es/reset/20';
import IconActivity from '@carbon/icons-vue/es/activity/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconPlay from '@carbon/icons-vue/es/play/20';

export default {
  name: 'ServerPowerOperations',
  components: {
    BootSettings,
    Alert,
    IconPower,
    IconReset,
    IconActivity,
    IconSettings,
    IconPlay,
  },
  mixins: [BVToastMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      form: {
        rebootOption: 'orderly',
        shutdownOption: 'orderly',
      },
      globalPrivilege: this.$store.getters['global/userPrivilege'],
    };
  },
  computed: {
    serverStatus() {
      return this.$store.getters['kvm1Control/serverStatus'];
    },
    isOperationInProgress() {
      return this.$store.getters['kvm1Control/isOperationInProgress'];
    },
    lastPowerOperationTime() {
      return this.$store.getters['kvm1Control/lastPowerOperationTime'];
    },
    oneTimeBootEnabled() {
      return this.$store.getters['serverBootSettings/overrideEnabled'];
    },
    hasBootSourceOptions() {
      const bootOptions =
        this.$store.getters['serverBootSettings/bootSourceOptions'];
      return Array.isArray(bootOptions) && bootOptions.length !== 0;
    },
  },
  watch: {
    isOperationInProgress: {
      immediate: true,
      handler(inProgress) {
        if (inProgress) this.startLoader();
        else this.endLoader();
      },
    },
  },
  created() {
    this.startLoader();
    // const bootSettingsPromise = new Promise((resolve) => {
    //   this.$root.$on('server-power-operations1-boot-settings-complete', () =>
    //     resolve(),
    //   );
    // });
    Promise.all([
      this.$store.dispatch('serverBootSettings/getBootSettings'),
      this.$store.dispatch('kvm1Control/getLastPowerOperationTime'),
    ]).finally(() => {
      if (!this.isOperationInProgress) this.endLoader();
    });
  },
  methods: {
    onPowerActionSuccess(message) {
      this.successToast(message);
      this.$store
        .dispatch('dashboard/fetchDashboardData', { force: true })
        .catch((error) => console.error(error))
        .finally(() => window.events.fire('powerActionServerStatus'));
    },
    powerOn() {
      this.$store
        .dispatch('kvm1Control/serverPowerOn')
        .then(this.onPowerActionSuccess)
        .catch(({ message }) => this.errorToast(message));
    },
    rebootServer() {
      const modalMessage = this.$t(
        'pageServerPowerOperations1.modal.confirmRebootMessage',
      );
      const modalOptions = {
        title: this.$t('pageServerPowerOperations1.modal.confirmRebootTitle'),
        okTitle: this.$t('global.action.confirm'),
        cancelTitle: this.$t('global.action.cancel'),
        autoFocusButton: 'ok',
      };

      if (this.form.rebootOption === 'orderly') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) {
              this.$store
                .dispatch('kvm1Control/serverSoftReboot')
                .then(this.onPowerActionSuccess)
                .catch(({ message }) => this.errorToast(message));
            }
          });
      } else if (this.form.rebootOption === 'immediate') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) {
              this.$store
                .dispatch('kvm1Control/serverHardReboot')
                .then(this.onPowerActionSuccess)
                .catch(({ message }) => this.errorToast(message));
            }
          });
      }
    },
    shutdownServer() {
      const modalMessage = this.$t(
        'pageServerPowerOperations1.modal.confirmShutdownMessage',
      );
      const modalOptions = {
        title: this.$t('pageServerPowerOperations1.modal.confirmShutdownTitle'),
        okTitle: this.$t('global.action.confirm'),
        cancelTitle: this.$t('global.action.cancel'),
        autoFocusButton: 'ok',
      };

      if (this.form.shutdownOption === 'orderly') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) {
              this.$store
                .dispatch('kvm1Control/serverSoftPowerOff')
                .then(this.onPowerActionSuccess)
                .catch(({ message }) => this.errorToast(message));
            }
          });
      }
      if (this.form.shutdownOption === 'immediate') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) {
              this.$store
                .dispatch('kvm1Control/serverHardPowerOff')
                .then(this.onPowerActionSuccess)
                .catch(({ message }) => this.errorToast(message));
            }
          });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import './ServerPowerOperations1.scss';
</style>
