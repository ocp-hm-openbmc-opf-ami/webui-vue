<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div
      class="server-power-header"
      data-test-id="serverPowerOperations-header-page"
    >
      <div class="server-power-header-content">
        <div class="server-power-header-title">
          <h1 data-test-id="serverPowerOperations-title-page">
            Server Power Operations
          </h1>
        </div>
        <p
          class="server-power-header-desc"
          data-test-id="serverPowerOperations-text-pageDescription"
        >
          Monitor and control server power state, manage boot settings, and
          perform power-related operations with comprehensive status tracking
        </p>
      </div>
    </div>

    <div class="server-power-content">
      <!-- Parent Card Container -->
      <div
        class="parent-power-operations-card"
        data-test-id="serverPowerOperations-card-powerBootOperations"
      >
        <!-- Parent Card Header -->
        <div
          class="sub-card-header"
          data-test-id="serverPowerOperations-header-powerBootOperations"
        >
          <icon-power class="mr-2" />
          <h3 data-test-id="serverPowerOperations-title-powerBootOperations">
            Server Power & Boot Operations
          </h3>
        </div>

        <!-- Parent Card Content -->
        <div class="parent-card-content">
          <b-row>
            <!-- Left Column: Status & Operations (col-6) -->
            <b-col cols="12" md="6">
              <div class="left-column">
                <!-- Status Sub-Card -->
                <div
                  class="sub-card status-sub-card"
                  data-test-id="serverPowerOperations-card-currentStatus"
                >
                  <div
                    class="sub-card-header"
                    data-test-id="serverPowerOperations-header-currentStatus"
                  >
                    <icon-activity class="mr-2" />
                    <h4
                      data-test-id="serverPowerOperations-title-currentStatus"
                    >
                      {{ $t('pageServerPowerOperations.currentStatus') }}
                    </h4>
                  </div>
                  <div class="sub-card-content">
                    <div class="status-grid">
                      <div class="status-item">
                        <dt
                          data-test-id="serverPowerOperations-label-serverStatus"
                        >
                          {{ $t('pageServerPowerOperations.serverStatus') }}
                        </dt>
                        <dd
                          v-if="serverStatus === 'on'"
                          data-test-id="powerServerOps-text-hostStatus"
                          class="status-value"
                        >
                          <div class="status-indicator">
                            <span
                              class="status-light on"
                              data-test-id="serverPowerOperations-status-hostOn"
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
                              data-test-id="serverPowerOperations-status-hostOff"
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
                          data-test-id="serverPowerOperations-label-lastPowerOperation"
                        >
                          {{
                            $t('pageServerPowerOperations.lastPowerOperation')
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
                  class="sub-card operations-sub-card"
                  data-test-id="serverPowerOperations-card-operations"
                >
                  <div
                    class="sub-card-header"
                    data-test-id="serverPowerOperations-header-operations"
                  >
                    <icon-play class="mr-2" />
                    <h4 data-test-id="serverPowerOperations-title-operations">
                      {{ $t('pageServerPowerOperations.operations') }}
                    </h4>
                  </div>
                  <div class="sub-card-content">
                    <alert
                      v-if="oneTimeBootEnabled"
                      variant="warning"
                      data-test-id="serverPowerOperations-alert-oneTimeBootWarning"
                    >
                      {{ $t('pageServerPowerOperations.oneTimeBootWarning') }}
                    </alert>

                    <template v-if="isOperationInProgress">
                      <alert
                        variant="info"
                        data-test-id="serverPowerOperations-alert-operationInProgress"
                      >
                        <b-spinner
                          small
                          class="mr-2 align-middle"
                          data-test-id="serverPowerOperations-spinner-operationInProgress"
                        ></b-spinner>
                        {{
                          $t('pageServerPowerOperations.operationInProgress')
                        }}
                      </alert>
                    </template>

                    <template v-else-if="serverStatus === 'off'">
                      <div class="power-action-container text-right">
                        <b-button
                          variant="primary"
                          size="lg"
                          data-test-id="serverPowerOperations-button-powerOn"
                          :disabled="globalPrivilege !== 'Administrator'"
                          @click="powerOn"
                        >
                          <icon-power />
                          {{ $t('pageServerPowerOperations.powerOn') }}
                        </b-button>
                      </div>
                    </template>

                    <template v-else>
                      <div class="operations-stack">
                        <!-- Reboot server options -->
                        <div class="operation-group">
                          <b-form novalidate @submit.prevent="rebootServer">
                            <b-form-group
                              :label="
                                $t('pageServerPowerOperations.rebootServer')
                              "
                              class="operation-label"
                              data-test-id="serverPowerOperations-group-rebootServer"
                            >
                              <div
                                class="radio-group"
                                data-test-id="serverPowerOperations-radioGroup-rebootOption"
                              >
                                <b-form-radio
                                  v-model="form.rebootOption"
                                  name="reboot-option"
                                  data-test-id="serverPowerOperations-radio-rebootOrderly"
                                  value="orderly"
                                >
                                  {{
                                    $t(
                                      'pageServerPowerOperations.orderlyReboot',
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
                                      'pageServerPowerOperations.immediateReboot',
                                    )
                                  }}
                                </b-form-radio>
                              </div>
                            </b-form-group>
                            <div class="text-right">
                              <b-button
                                variant="primary"
                                size="lg"
                                type="submit"
                                data-test-id="serverPowerOperations-button-reboot"
                                :disabled="globalPrivilege !== 'Administrator'"
                              >
                                <icon-reset />
                                {{ $t('pageServerPowerOperations.reboot') }}
                              </b-button>
                            </div>
                          </b-form>
                        </div>

                        <!-- Shutdown server options -->
                        <div class="operation-group">
                          <b-form novalidate @submit.prevent="shutdownServer">
                            <b-form-group
                              :label="
                                $t('pageServerPowerOperations.shutdownServer')
                              "
                              class="operation-label"
                              data-test-id="serverPowerOperations-group-shutdownServer"
                            >
                              <div
                                class="radio-group"
                                data-test-id="serverPowerOperations-radioGroup-shutdownOption"
                              >
                                <b-form-radio
                                  v-model="form.shutdownOption"
                                  name="shutdown-option"
                                  data-test-id="serverPowerOperations-radio-shutdownOrderly"
                                  value="orderly"
                                >
                                  {{
                                    $t(
                                      'pageServerPowerOperations.orderlyShutdown',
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
                                      'pageServerPowerOperations.immediateShutdown',
                                    )
                                  }}
                                </b-form-radio>
                              </div>
                            </b-form-group>
                            <div class="text-right">
                              <b-button
                                variant="primary"
                                size="lg"
                                type="submit"
                                data-test-id="serverPowerOperations-button-shutDown"
                                :disabled="globalPrivilege !== 'Administrator'"
                              >
                                <icon-power />
                                {{ $t('pageServerPowerOperations.shutDown') }}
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

            <!-- Right Column: Boot Settings (col-6) -->
            <b-col cols="12" md="6">
              <div class="right-column">
                <div
                  v-if="hasBootSourceOptions"
                  class="sub-card boot-settings-sub-card"
                  data-test-id="serverPowerOperations-card-serverBootSettings"
                >
                  <div
                    class="sub-card-header"
                    data-test-id="serverPowerOperations-header-serverBootSettings"
                  >
                    <icon-settings class="mr-2" />
                    <h4
                      data-test-id="serverPowerOperations-title-serverBootSettings"
                    >
                      {{ $t('pageServerPowerOperations.serverBootSettings') }}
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
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import BootSettings from './BootSettings';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import Alert from '@/components/Global/Alert';
import IconPower from '@carbon/icons-vue/es/power/20';
import IconReset from '@carbon/icons-vue/es/reset/20';
import IconActivity from '@carbon/icons-vue/es/activity/20';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconPlay from '@carbon/icons-vue/es/play/20';
import RuntimeConfig from '@/utilities/RuntimeConfig';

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
      isMultiHostEnabled: RuntimeConfig.isMultiHostEnabled(),
    };
  },
  computed: {
    serverStatus() {
      return this.$store.getters['controls/serverStatus'];
    },
    isOperationInProgress() {
      return this.$store.getters['controls/isOperationInProgress'];
    },
    lastPowerOperationTime() {
      return this.$store.getters['controls/lastPowerOperationTime'];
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

    let resolveBoot;
    const bootSettingsPromise = new Promise((resolve) => {
      resolveBoot = resolve;
      this.$root.$once(
        'server-power-operations-boot-settings-complete',
        resolve,
      );
    });

    const bootSettingsDispatch = !this.isMultiHostEnabled
      ? this.$store
          .dispatch('serverBootSettings/getBootSettings')
          .finally(() => resolveBoot())
      : Promise.resolve();

    Promise.all([
      bootSettingsDispatch,
      this.$store.dispatch('controls/getLastPowerOperationTime'),
      !this.isMultiHostEnabled ? bootSettingsPromise : Promise.resolve(),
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
        .dispatch('controls/serverPowerOn')
        .then(this.onPowerActionSuccess)
        .catch(({ message }) => this.errorToast(message));
    },
    rebootServer() {
      const modalMessage = this.$t(
        'pageServerPowerOperations.modal.confirmRebootMessage',
      );
      const modalOptions = {
        title: this.$t('pageServerPowerOperations.modal.confirmRebootTitle'),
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
                .dispatch('controls/serverSoftReboot')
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
                .dispatch('controls/serverHardReboot')
                .then(this.onPowerActionSuccess)
                .catch(({ message }) => this.errorToast(message));
            }
          });
      }
    },
    shutdownServer() {
      const modalMessage = this.$t(
        'pageServerPowerOperations.modal.confirmShutdownMessage',
      );
      const modalOptions = {
        title: this.$t('pageServerPowerOperations.modal.confirmShutdownTitle'),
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
                .dispatch('controls/serverSoftPowerOff')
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
                .dispatch('controls/serverHardPowerOff')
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
.server-power-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(90deg, #466d89 0%, #3b5d6b 100%);
  border-radius: 16px;
  margin: 1.5rem 0;
  padding: 1rem 1.5rem;
  color: #fff;
  box-shadow: 0 8px 32px rgba(65, 111, 137, 0.22);

  .server-power-header-content {
    display: flex;
    flex-direction: column;
    flex: 1;

    .server-power-header-title {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0rem;

      h1 {
        font-size: 1.2rem !important;
        font-weight: 700 !important;
        margin: 0 !important;
        color: #fff !important;
        line-height: 1.2 !important;
      }

      .help-toggle-icon {
        cursor: pointer;
        opacity: 0.8;
        transition: all 0.3s ease;
        color: #fff;

        &:hover {
          opacity: 1;
          transform: scale(1.1);
        }
      }
    }

    .server-power-header-desc {
      font-size: 1rem !important;
      font-weight: 400 !important;
      opacity: 0.95 !important;
      color: #eaf2fa !important;
      margin-left: 0;
      margin-bottom: 0;
      line-height: 1.4;
    }
  }
}

.server-power-content {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}

// Parent Power Operations Card
.parent-power-operations-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(65, 111, 137, 0.22);
  width: 100%;
  max-width: 1200px;
  overflow: hidden;
  animation: cardAppear 0.5s ease-out forwards;

  // Parent Card Header (same style as sub-card headers)
  > .sub-card-header {
    background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
    color: #fff;
    padding: 0.5rem 1rem;
    display: flex;
    align-items: center;

    svg {
      width: 20px;
      height: 20px;
      color: #ffffff;
      flex-shrink: 0;
    }

    h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin: 0;
      color: #ffffff;
    }
  }

  // Content area with padding
  .parent-card-content {
    padding: 0.5rem;
  }

  .left-column {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    height: 100%;
  }

  .right-column {
    height: 100%;
  }

  // Sub Card Styling
  .sub-card {
    background: #f8f9fa;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(65, 111, 137, 0.1);
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(65, 111, 137, 0.15);
    }

    .sub-card-header {
      background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
      color: #fff;
      padding: 0.5rem 1rem;
      display: flex;
      align-items: center;

      svg {
        width: 18px;
        height: 18px;
        color: #ffffff;
        flex-shrink: 0;
      }

      h4 {
        font-size: 1rem;
        font-weight: 600;
        margin: 0;
        color: #ffffff;
      }
    }

    .sub-card-content {
      padding: 1.25rem;
    }
  }

  // Status Sub-Card Specific Styling
  .status-sub-card {
    flex: 0 0 auto;

    .status-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;

      @media (max-width: 992px) {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .status-item {
        text-align: center;

        dt {
          color: #2d3748;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        dd {
          margin: 0;
          color: #4a5568;

          &.status-value {
            font-size: 1.1rem;
            font-weight: 600;
          }

          &.timestamp {
            color: #718096;
            font-size: 0.9rem;
            font-weight: 500;
          }

          .status-indicator {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
          }

          .status-light {
            display: inline-block;
            width: 12px;
            height: 12px;
            border-radius: 50%;

            &.on {
              background-color: #38a169;
              box-shadow: 0 0 10px rgba(56, 161, 105, 0.7);
            }

            &.off {
              background-color: #e53e3e;
              box-shadow: 0 0 10px rgba(229, 62, 62, 0.7);
            }

            &.blink {
              animation: blinkingLight 1.5s infinite;
            }
          }
        }
      }
    }
  }

  // Operations Sub-Card Specific Styling
  .operations-sub-card {
    flex: 1 1 auto;

    .power-action-container {
      display: flex;
      justify-content: flex-end;
      padding: 0.5rem 0;
    }

    .operations-stack {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;

      .operation-group {
        .operation-label {
          margin-bottom: 1rem;

          label {
            color: #2d3748;
            font-weight: 600;
            font-size: 0.95rem;
            margin-bottom: 0.5rem;
          }
        }

        .radio-group {
          margin-bottom: 1rem;

          .custom-radio {
            margin-bottom: 0.4rem;

            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }
    }

    .power-button {
      width: 100%;
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-size: 0.95rem;
      font-weight: 600;
      border-radius: 8px;
      transition: all 0.3s ease;

      svg {
        width: 16px;
        height: 16px;
      }

      &.power-on {
        background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
        border: none;

        &:hover:not(:disabled) {
          background: linear-gradient(135deg, #2f855a 0%, #276749 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(56, 161, 105, 0.3);
        }
      }

      &.reboot-button {
        background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
        border: none;

        &:hover:not(:disabled) {
          background: linear-gradient(135deg, #dd6b20 0%, #c05621 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(237, 137, 54, 0.3);
        }
      }

      &.shutdown-button {
        background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
        border: none;

        &:hover:not(:disabled) {
          background: linear-gradient(135deg, #c53030 0%, #9c2626 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(229, 62, 62, 0.3);
        }
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .alert {
      margin-bottom: 1rem;
      border-radius: 6px;
    }
  }

  // Boot Settings Sub-Card Specific Styling
  .boot-settings-sub-card {
    height: 100%;
    display: flex;
    flex-direction: column;

    .sub-card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .no-boot-options {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 1;
      min-height: 200px;

      p {
        font-style: italic;
        font-size: 0.95rem;
        text-align: center;
        margin: 0;
      }
    }
  }

  // Responsive adjustments
  @media (max-width: 768px) {
    .left-column {
      margin-bottom: 1.5rem;
    }

    .sub-card {
      .sub-card-content {
        padding: 1rem;
      }
    }

    .status-grid {
      grid-template-columns: 1fr !important;
    }

    .operations-stack {
      gap: 1rem;
    }
  }
}

@keyframes cardAppear {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes blinkingLight {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}
</style>
