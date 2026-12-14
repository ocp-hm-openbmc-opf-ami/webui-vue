<template>
  <b-card :class="marginClass" data-test-id="kvm1Console-card-console">
    <div
      ref="toolbar"
      class="kvm-toolbar"
      data-test-id="kvm1Console-container-toolbar"
    >
      <div class="kvm-cl">
        <icon-screen class="mr-2" />
        <span
          class="card-title"
          data-test-id="kvm1Console-title-capturedKvm1"
          >{{ $t('pageKvm1.capturedKvm1') }}</span
        >
      </div>
      <div class="kvm-cl">
        <div class="right-m">
          <span class="kvm-cl m-1" data-test-id="kvm1Console-label-status"
            >{{ $t('pageKvm1.status') }}:</span
          >
          <span
            class="kvm-cl d-inline"
            data-test-id="kvm1Console-status-connection"
          >
            <status-icon
              :status="serverStatusIcon"
              data-test-id="kvm1Console-icon-connectionStatus"
            />
            {{ serverStatus }}
          </span>
        </div>
        <div class="kvm-cl toolbar-primary-actions">
          <b-button
            v-if="isFullWindow && !isPopup && !isConsoleWindowOpen"
            data-test-id="kvm1Console-button-openConsoleWindow"
            variant="primary"
            type="button"
            :disabled="isButtonDisable"
            @click="openConsoleWindow()"
          >
            <icon-launch />
            {{ $t('pageKvm1.openNewTab') }}
          </b-button>

          <!-- <b-button
            data-test-id="kvm1Console-button-openBootModal"
            variant="link"
            :disabled="buttonStatus"
            @click="openBootModal"
          >
            <icon-settings />
            {{ $t('pageKvm.bootSettings.buttonBootSettings') }}</b-button 
          >-->
          <!-- <b-button
            data-test-id="kvm1Console-button-openBootModalPrimary"
            variant="primary"
            type="button"
            :disabled="isButtonDisable"
            @click="openBootModal"
          >
            <icon-settings />
            {{ $t('pageKvm.bootSettings.buttonBootSettings') }}
          </b-button> -->
          <div
            v-if="isBootModalOpen"
            class="kvm-modal-overlay"
            data-test-id="kvm1Console-container-bootModalOverlay"
            @click.self="closeBootModal"
          >
            <div
              class="kvm-modal"
              data-test-id="kvm1Console-modal-bootSettings"
            >
              <div
                class="kvm-modal-header"
                data-test-id="kvm1Console-header-bootSettings"
              >
                <div
                  class="kvm-modal-title"
                  data-test-id="kvm1Console-title-bootSettingsHdr"
                >
                  <icon-settings class="mr-2" />
                  {{ $t('pageKvm.bootSettings.bootSettingsHdr') }}
                </div>
                <button
                  data-test-id="kvm1Console-button-closeBootModal"
                  class="kvm-modal-close"
                  @click="closeBootModal"
                >
                  &times;
                </button>
              </div>
              <div class="kvm-modal-body">
                <b-form
                  novalidate
                  data-test-id="kvm1Console-form-bootSettings"
                  @submit.prevent="handleSubmit"
                >
                  <b-form-group
                    :label="$t('pageKvm.bootSettings.bootSettingsOverride')"
                    label-for="boot-option"
                    class="mb-3"
                    data-test-id="kvm1Console-group-bootSettingsOverride"
                  >
                    <b-form-select
                      id="boot-option"
                      v-model="form.bootOption"
                      data-test-id="kvm1Console-select-bootOption"
                      :disabled="bootSourceOptions.length === 0"
                      :options="bootSourceOptions"
                      @change="onChangeSelect"
                    />
                    <b-tooltip target="boot-option" placement="right">
                      {{ $t('pageKvm.bootSettings.bootOptionsToolTips') }}
                    </b-tooltip>
                  </b-form-group>
                  <b-form-checkbox
                    v-model="form.oneTimeBoot"
                    data-test-id="kvm1Console-checkbox-oneTimeBoot"
                    class="mb-4"
                    :disabled="
                      form.bootOption === 'None' ||
                      isForcedOneTimeBootTarget ||
                      bootSourceOptions.length === 0
                    "
                    @change="$v.form.oneTimeBoot.$touch()"
                  >
                    {{ $t('pageKvm.bootSettings.enableOneTimeBoot') }}
                  </b-form-checkbox>
                  <div class="kvm-modal-footer">
                    <b-button
                      data-test-id="kvm1Console-button-handleCancel"
                      variant="secondary"
                      type="button"
                      @click="handleCancel"
                    >
                      {{ $t('global.action.cancel') }}
                    </b-button>
                    <b-button
                      data-test-id="kvm1Console-button-submit"
                      variant="primary"
                      type="submit"
                    >
                      {{ $t('global.action.save') }}
                    </b-button>
                  </div>
                </b-form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="kvm-action-toolbar d-flex justify-content-between align-items-start m-2"
      data-test-id="kvm1Console-container-actionToolbar"
    >
      <div
        v-if="isSoftkeyboardSupported"
        class="soft-keyboard-section d-flex align-items-start"
      >
        <draggable-div-vue
          data-test-id="kvm1Console-container-draggableKeyboard"
        >
          <template slot="header">
            <softKeyBoard
              ref="softkeyboard"
              data-test-id="kvm1Console-container-softKeyboard"
              @onKeyPress="onKeyPress"
            />
          </template>
        </draggable-div-vue>
      </div>
      <div class="power-actions d-flex align-items-center justify-content-end">
        <div class="ctrlAltDelBtn">
          <b-button
            v-if="isConnected"
            data-test-id="kvm1Console-button-sendCtrlAltDel"
            variant="primary"
            type="button"
            class="mr-2"
            @click="sendCtrlAltDel"
          >
            <icon-arrow-down />
            {{ $t('pageKvm.buttonCtrlAltDelete') }}
          </b-button>
        </div>
        <div class="serverPowerBtn">
          <b-dropdown
            data-test-id="kvm1Console-dropdown-dropdown1"
            variant="link"
            :disabled="isButtonDisable || buttonStatus"
            class="power-dropdown"
          >
            <template #button-content>
              <span
                class="responsive-text d-flex align-items-center"
                data-test-id="kvm1Console-text-power"
              >
                <b-icon icon="power" class="mr-1"></b-icon>
                {{ $t('pageKvm1.power') }}
              </span>
            </template>
            <b-dropdown-item
              v-for="(option, index) in powerDropdownOptions"
              :key="index"
              v-b-tooltip.hover.rightbottom="{
                title: getTooltipText(option),
                html: true,
              }"
              :value="option"
              :disabled="isDropdownItemDisabled(option)"
              :data-test-id="`kvm1Console-dropdownItem-powerOption-${index}`"
              @click="handleNewDropdownClick(option)"
            >
              {{ option }}
            </b-dropdown-item>
          </b-dropdown>
        </div>
      </div>
    </div>
    <div
      v-show="isTerminalVisible"
      id="terminal-kvm"
      ref="panel"
      :class="terminalClass"
      data-test-id="kvm1Console-container-terminal"
    ></div>
  </b-card>
</template>

<script>
import AMI_RFB from './lib/amirfb';
import Keys from '@novnc/novnc/core/input/keysym';
// Not in novnc's keysym table; must match keysym_ami.hpp's values exactly.
Keys.XK_Ro_backslash = 0x10004db;
Keys.XK_Ro_underscore = 0x100005f;
Keys.XK_Yen_sign = 0x1000a5;
Keys.XK_Yen_bar = 0x100007c;
import StatusIcon from '@/components/Global/StatusIcon';
import IconLaunch from '@carbon/icons-vue/es/launch/20';
import IconArrowDown from '@carbon/icons-vue/es/arrow--down/16';
import IconScreen from '@carbon/icons-vue/es/screen/20';
import IconSettings from '@carbon/icons-vue/es/settings--adjust/20';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import softKeyBoard from '@/components/SoftKeyboard/softKeyboard';
import DraggableDivVue from '@/components/SoftKeyboard/draggableDiv';
import '@/components/SoftKeyboard/softKeyboard.css';
import { throttle } from 'lodash';
import { mapState, mapGetters } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';

const Connecting = 0;
const Connected = 1;
const Disconnected = 2;
const forcedOneTimeBootTargets = ['BiosSetup', 'UefiBootNext', 'UefiTarget'];

export default {
  name: 'KvmConsole',
  components: {
    StatusIcon,
    IconLaunch,
    IconArrowDown,
    IconScreen,
    IconSettings,
    softKeyBoard,
    DraggableDivVue,
  },
  mixins: [BVToastMixin, LoadingBarMixin],
  props: {
    isFullWindow: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      isConsoleWindow: null,
      isConsoleWindowOpen: false, // Flag to track if the console window is open
      checkConsoleWindowInterval: null, // Interval ID for checking window status
      isSoftkeyboardSupported:
        process.env.VUE_APP_KVM_SOFT_KEYBOARD_SUPPORT === 'true' ? true : false,
      rfb: null,
      connectionTimeout: null,
      isConnected: false,
      terminalClass: this.isFullWindow ? 'full-window' : '',
      marginClass: this.isFullWindow ? 'margin-left-full-window' : '',
      status: Connecting,
      convasRef: null,
      resizeKvmWindow: null,
      powerDropdownStatus: false,
      powerStatusPollInterval: null,
      powerDropdownOptions: [
        this.$t('pageKvm.powerOperation.powerOn'),
        this.$t('pageKvm.powerOperation.gracefulShutdown'),
        this.$t('pageKvm.powerOperation.gracefulRestart'),
        this.$t('pageKvm.powerOperation.forcedShutdown'),
        this.$t('pageKvm.powerOperation.forcedRestart'),
      ],
      MaxkvmSession: false,
      AlreadykvmLaunched: false,
      buttonStatus: true,
      isBootModalOpen: false,
      form: {
        bootOption: this.$store.getters['serverBootSettings/bootSource'],
        oneTimeBoot: this.$store.getters['serverBootSettings/overrideEnabled'],
      },
    };
  },
  computed: {
    isTerminalVisible() {
      return this.status !== Disconnected && !this.isConsoleWindowOpen;
    },
    ...mapState('authentication', ['consoleWindow']),
    ...mapGetters('global', ['userPrivilege', 'sessionId']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    isPopup() {
      return this.$route.query.popup === 'true';
    },
    ...mapState('serverBootSettings', [
      'bootSourceOptions',
      'bootSource',
      'overrideEnabled',
      'tpmEnabled',
    ]),
    isForcedOneTimeBootTarget() {
      return forcedOneTimeBootTargets.includes(this.form.bootOption);
    },
    serverStatusIcon() {
      if (this.AlreadykvmLaunched == true || this.MaxkvmSession == true) {
        return 'secondary';
      }
      if (this.status === Connected) {
        return 'success';
      } else if (this.status === Disconnected) {
        this.$root.$emit('disable-softkeyboard-btn');
        return 'danger';
      }
      return 'secondary';
    },
    powerStatus() {
      return this.$store.getters['kvm1Control/serverStatus'];
    },
    serverStatus() {
      if (this.AlreadykvmLaunched == true) {
        this.errorToast(this.$t('pageKvm.alreadyKVMSession'));
        return this.$t('pageKvm.alreadyKVMSessionactive');
      }
      if (this.MaxkvmSession == true) {
        this.errorToast(this.$t('pageKvm.maximumkvmSessionReached'));
        return this.$t('pageKvm.maximumSessionReached');
      }
      if (this.status === Connected) {
        if (this.rfb._fbName.indexOf('(View Only)') == -1) {
          this.$root.$emit('enable-softkeyboard-btn');
          this.$root.$emit('enable-button');
          this.updatePowerActionDropDown(this.powerStatus);
          return this.$t('pageKvm.connected');
        }
        this.$root.$emit('disable-softkeyboard-btn');
        this.$root.$emit('disable-button');
        return this.$t('pageKvm.connected') + ' ' + this.$t('pageKvm.viewonly');
      } else if (this.status === Disconnected) {
        this.$root.$emit('disable-softkeyboard-btn');
        this.$root.$emit('disable-button');
        this.updatePowerActionDropDown(this.powerStatus);
        return this.$t('pageKvm.disconnected');
      }
      this.$root.$emit('disable-softkeyboard-btn');
      this.$root.$emit('disable-button');
      return this.$t('pageKvm.connecting');
    },
  },
  watch: {
    consoleWindow() {
      if (this.consoleWindow == false) this.isConsoleWindow.close();
    },
    bootSource: function (value) {
      this.form.bootOption = value;
      if (forcedOneTimeBootTargets.includes(value)) {
        this.form.oneTimeBoot = true;
      }
    },
    overrideEnabled: function (value) {
      this.form.oneTimeBoot = this.isForcedOneTimeBootTarget || value;
    },
  },
  validations: {
    // Empty validations to leverage vuelidate form states
    // to check for changed values
    form: {
      bootOption: {},
      oneTimeBoot: {},
    },
  },
  created() {
    this.startLoader();
    const dualKvmEnabeled = '/redfish/v1/Systems/system1';
    // const bootSettingsPromise = new Promise((resolve) => {
    //   this.$root.$on('server-power-operations-boot-settings-complete', () =>
    //     resolve(),
    //   );
    // });
    Promise.all([
      this.$store.dispatch(
        'kvm1Control/getLastPowerOperationTime',
        dualKvmEnabeled,
      ),
    ]).finally(() => this.endLoader());
    this.$store.dispatch(
      'kvm1Control/getLastPowerOperationTime',
      dualKvmEnabeled,
    );
    this.$store.dispatch('global/getSystemInfo', dualKvmEnabeled);
    window.addEventListener('beforeunload', this.handleChildWindowBeforeUnload);
    window.addEventListener('blur', this.handleSoftKeyboardSyncedClose);
  },
  mounted() {
    // Start periodic check when component is mounted
    this.checkConsoleWindowInterval = setInterval(() => {
      if (this.isConsoleWindow) {
        if (this.isConsoleWindow.closed && this.isConsoleWindowOpen) {
          this.isConsoleWindowOpen = false; // Update flag if window is closed
          this.$nextTick(() => this.openTerminal());
        }
      }
    }, 1000); // Check every second
    this.openTerminal();

    this.$root.$on('enable-button', () => this.handleButtonStatus(false));
    this.$root.$on('disable-button', () => this.handleButtonStatus(true));
  },
  beforeDestroy() {
    // Clear interval to prevent memory leaks
    if (this.checkConsoleWindowInterval) {
      clearInterval(this.checkConsoleWindowInterval);
    }
    clearInterval(this.powerStatusPollInterval);
    this.handleSoftKeyboardSyncedClose();
    window.removeEventListener('resize', this.resizeKvmWindow);
    window.removeEventListener(
      'beforeunload',
      this.handleChildWindowBeforeUnload,
    );
    window.removeEventListener('blur', this.handleSoftKeyboardSyncedClose);
    this.closeTerminal();
  },
  methods: {
    sendCtrlAltDel() {
      this.rfb.sendCtrlAltDel();
    },
    closeTerminal() {
      clearTimeout(this.connectionTimeout);
      this.connectionTimeout = null;
      window.removeEventListener('resize', this.resizeKvmWindow);
      this.resizeKvmWindow = null;
      if (this.rfb) {
        this.rfb.disconnect();
        this.rfb = null;
      }
    },
    openTerminal() {
      clearTimeout(this.connectionTimeout);
      this.connectionTimeout = setTimeout(() => {
        this.connectionTimeout = null;
        const token = this.$store.getters['authentication/token'];
        let sessionId = this.sessionId;
        if (this.$route && this.$route.query && this.$route.query.sessionId) {
          sessionId = this.$route.query.sessionId;
        }
        this.rfb = new AMI_RFB(
          this.$refs.panel,
          `wss://${window.location.host}/kvm/1`,
          { wsProtocols: [token] },
        );

        this.rfb.scaleViewport = true;
        this.rfb.clipViewport = true;
        const that = this;

        this.resizeKvmWindow = throttle(() => {
          setTimeout(that.setWidthToolbar, 0);
        }, 1000);
        window.addEventListener('resize', this.resizeKvmWindow);

        this.rfb.addEventListener('connect', () => {
          that.isConnected = true;
          that.status = Connected;
          that.setWidthToolbar();
          setTimeout(() => {
            console.log('Waited 1 millisecond');
          }, 1);
          that.rfb.ivtpSendSessionInfo(String(sessionId));
        });

        this.rfb.addEventListener('disconnect', (event) => {
          this.isConnected = false;
          that.status = Disconnected;
          this.MaxkvmSession =
            event.detail.clean === 'Max session' ? true : false;
          this.AlreadykvmLaunched =
            event.detail.clean === 'AlreadyKVMLaunched' ? true : false;
        });
      }, 5000);
    },
    setWidthToolbar() {
      if (
        this.$refs.panel.children &&
        this.$refs.panel.children.length > 0 &&
        this.$refs.panel.children[0].children.length > 0
      ) {
        this.$refs.toolbar.style.width = 100 + '%';
      }
    },
    openConsoleWindow() {
      if (this.isConsoleWindow && !this.isConsoleWindow.closed) {
        this.isConsoleWindow.focus();
        return;
      }
      this.openNewWindow();
    },
    openNewWindow() {
      if (this.rfb != null) {
        this.handleSoftKeyboardSyncedClose();
        this.closeTerminal();
      }
      const sessionId = this.sessionId;
      this.isConsoleWindow = window.open(
        `#/console/kvm1?popup=true&sessionId=${encodeURIComponent(sessionId)}`,
        'kvm1ConsoleWindow',
        'directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=yes,width=700,height=550',
      );
      if (!this.isConsoleWindow) {
        console.error('Unable to open KVM 1 window: popup blocked by browser.');
        return;
      }
      this.handleSoftKeyboardSyncedClose();
      this.closeTerminal();
      this.isConsoleWindowOpen = true; // Set flag to true when the window opens
      this.$store.commit('kvm1/setIsKvm1ConsoleWindow', {
        isKvm1consolewindowOpen: this.isConsoleWindow,
      });
    },
    handleChildWindowBeforeUnload() {
      this.handleSoftKeyboardSyncedClose();
      if (this.isConsoleWindow && !this.isConsoleWindow.closed) {
        this.isConsoleWindow.close();
        this.isConsoleWindowOpen = false; // Reset the flag when window closes
      }
    },
    onKeyPress(keyId, keyValue, status) {
      if (this.rfb) {
        this.rfb.sendKey(Keys[keyId], keyValue, status);
      }
    },

    // Handle dropdown keys for enable and disable dropdown items
    isDropdownItemDisabled(option) {
      let isDisabled = this.powerDropdownStatus !== 'on';

      // If the dropdown status is 'on', enable all options except 'Power ON'
      if (this.powerDropdownStatus === 'on') {
        isDisabled = option === this.$t('pageKvm.powerOperation.powerOn');
      }
      // If the dropdown status is 'off', disable all options except 'Power ON'
      else if (this.powerDropdownStatus === 'off') {
        isDisabled = option !== this.$t('pageKvm.powerOperation.powerOn');
      }
      return isDisabled;
    },

    handleButtonStatus(status) {
      this.buttonStatus = status;
    },

    openBootModal() {
      this.$store
        .dispatch(
          'serverBootSettings/getBootSettings',
          '/redfish/v1/Systems/system1',
        )
        .then(() => {
          this.form.bootOption =
            this.$store.getters['serverBootSettings/bootSource'];
          this.form.oneTimeBoot =
            this.isForcedOneTimeBootTarget ||
            this.$store.getters['serverBootSettings/overrideEnabled'];
          this.isBootModalOpen = true;
        })
        .catch(({ message }) => this.errorToast(message));
    },

    closeBootModal() {
      this.isBootModalOpen = false;
    },

    handleSubmit() {
      this.startLoader();
      //const tpmPolicyChanged = this.$v.form.tpmPolicyOn.$dirty;
      let settings;
      let bootSource = this.form.bootOption;
      let overrideEnabled = this.form.oneTimeBoot;
      /* Currently TPM support is not enabled from KVM boot Setttings
        modal hence providing null for the request message */
      let tpmEnabled = null;

      settings = { bootSource, overrideEnabled, tpmEnabled };

      this.$store
        .dispatch('serverBootSettings/saveSettings', settings)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.$v.form.$reset();
          this.closeBootModal();
          this.endLoader();
        });
    },

    onChangeSelect(selectedOption) {
      this.$v.form.bootOption.$touch();
      // Disable one time boot if selected boot option is 'None'
      if (selectedOption === 'None') this.form.oneTimeBoot = false;
      if (forcedOneTimeBootTargets.includes(selectedOption)) {
        this.form.oneTimeBoot = true;
      }
    },

    handleCancel() {
      this.closeBootModal();
    },

    handleNewDropdownClick(value) {
      switch (value) {
        case this.$t('pageKvm.powerOperation.powerOn'):
          this.powerOn();
          break;

        case this.$t('pageKvm.powerOperation.gracefulShutdown'):
          this.gracefulShutdown();
          break;

        case this.$t('pageKvm.powerOperation.gracefulRestart'):
          this.gracefulRestart();
          break;

        case this.$t('pageKvm.powerOperation.forcedShutdown'):
          this.forcedShutdown();
          break;

        case this.$t('pageKvm.powerOperation.forcedRestart'):
          this.forcedRestart();
          break;

        default:
          // Handle default case
          break;
      }
    },

    powerOn() {
      this.dispatchPowerAction('kvm1Control/serverPowerOn', 'on');
    },

    gracefulRestart() {
      this.dispatchPowerAction('kvm1Control/serverSoftReboot', 'on');
    },

    forcedRestart() {
      this.dispatchPowerAction('kvm1Control/serverHardReboot', 'on');
    },

    gracefulShutdown() {
      this.dispatchPowerAction('kvm1Control/serverSoftPowerOff', 'on');
    },

    forcedShutdown() {
      this.dispatchPowerAction('kvm1Control/serverHardPowerOff', 'off');
    },

    dispatchPowerAction(action, dropdownValue) {
      this.$store
        .dispatch(action, 'kvm')
        .then((message) => {
          this.updatePowerActionDropDown(dropdownValue);
          this.successToast(message);
          window.events.fire('powerActionServerStatus');
          this.startPowerStatusPolling(
            action.endsWith('PowerOff') ? 'off' : 'on',
          );
        })
        .catch(({ message }) => this.errorToast(message));
    },

    // Host may reach the target state long after the action's 10s status wait.
    startPowerStatusPolling(expectedStatus) {
      clearInterval(this.powerStatusPollInterval);
      const startTime = Date.now();
      const intervalId = setInterval(async () => {
        await this.$store.dispatch('kvm1Control/getLastPowerOperationTime');
        if (
          this.powerStatus === expectedStatus ||
          Date.now() - startTime > 15 * 60 * 1000
        ) {
          this.updatePowerActionDropDown(this.powerStatus);
          clearInterval(intervalId);
        }
      }, 10000);
      this.powerStatusPollInterval = intervalId;
    },

    updatePowerActionDropDown(value) {
      if (value === 'on') {
        this.powerDropdownStatus = 'on';
      } else if (value === 'off') {
        this.powerDropdownStatus = 'off';
      } else if (value === 'disable') {
        this.powerDropdownStatus = 'disable';
      }
    },

    //tooltip for dropdown items
    getTooltipText(option) {
      // Check if the option is disabled
      const isDisabled = this.isDropdownItemDisabled(option);

      // If the option is disabled, return a generic tooltip
      if (isDisabled) {
        return '';
      }
      // If the option is enabled, return the specific tooltip text
      switch (option) {
        case this.$t('pageKvm.powerOperation.powerOn'):
          return this.$t('pageKvm.powerOnTooltip');
        case this.$t('pageKvm.powerOperation.gracefulShutdown'):
          return this.$t('pageKvm.gracefulShutdownTooltip');
        case this.$t('pageKvm.powerOperation.gracefulRestart'):
          return this.$t('pageKvm.gracefulRestartTooltip');
        case this.$t('pageKvm.powerOperation.forcedShutdown'):
          return this.$t('pageKvm.forcedShutdownTooltip');
        case this.$t('pageKvm.powerOperation.forcedRestart'):
          return this.$t('pageKvm.forcedRestartTooltip');
        default:
          return '';
      }
    },
    handleSoftKeyboardSyncedClose() {
      const softkeyboardComponent = this.$refs.softkeyboard;
      if (softkeyboardComponent) {
        try {
          softkeyboardComponent.resetSoftKeyboardCapsState();
          softkeyboardComponent.closeSoftKeyboard();
        } catch {
          // draggableDiv child may already be unmounted during teardown
        }
      }
    },
  },
};
</script>

<style scoped lang="scss">
@import '../Kvm/Kvm.scss';

.button-ctrl-alt-delete {
  float: right;
}

.kvm-status {
  padding-top: $spacer / 2;
  padding-left: $spacer / 4;
  display: inline-block;
}

.margin-left-full-window {
  margin-left: 5px;
}

.serverPowerBtn:hover {
  background-color: #e6e6e6;
}

.kvm-modal-overlay {
  display: flex;
  position: fixed;
  z-index: 9999;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.55);
  align-items: center;
  justify-content: center;
}

.kvm-modal {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.28);
  width: 440px;
  max-width: 95vw;
  overflow: hidden;
  animation: kvm-modal-in 0.18s ease;
}

@keyframes kvm-modal-in {
  from {
    opacity: 0;
    transform: translateY(-16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.kvm-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
  color: #fff;
  padding: 0.75rem 1.25rem;

  .kvm-modal-title {
    font-size: 1rem;
    font-weight: 600;
    display: flex;
    align-items: center;

    svg {
      fill: currentColor;
    }
  }

  .kvm-modal-close {
    background: transparent;
    border: none;
    color: #fff;
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
    padding: 0 0.25rem;
    opacity: 0.8;
    transition: opacity 0.15s;

    &:hover {
      opacity: 1;
    }
  }
}

.kvm-modal-body {
  padding: 1.5rem;
}

.kvm-modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #e9ecef;
  margin-top: 0.5rem;
}
</style>
