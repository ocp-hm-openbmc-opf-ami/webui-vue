<template>
  <div
    :class="isFullWindow ? 'full-window-container' : 'terminal-container'"
    data-test-id="serialOverLanConsole-container-console"
  >
    <access-denied-alert
      v-if="accessDenied"
      :page-name="$t('appPageTitle.serialOverLan')"
    />
    <template v-else>
      <div
        class="S-Lan-card-header d-flex justify-content-between"
        data-test-id="serialOverLanConsole-header-console"
      >
        <div class="S-Lan">
          <icon-screen class="mr-2" />
          <span
            class="card-title"
            data-test-id="serialOverLanConsole-title-capturedSerialOverLan"
            >{{ $t('pageSerialOverLan.capturedSerialOverLan') }}</span
          >
        </div>
        <div class="S-Lan">
          <dl class="mb-0 mr-3 S-Lan">
            <dt
              class="S-Lan-Status m-1"
              data-test-id="serialOverLanConsole-label-status"
            >
              {{ $t('pageSerialOverLan.status') }}:
            </dt>
            <dd
              class="S-Lan d-inline mb-0"
              data-test-id="serialOverLanConsole-status-connection"
            >
              <status-icon
                :status="serverStatusIcon"
                data-test-id="serialOverLanConsole-icon-connectionStatus"
              />
              {{
                connection
                  ? $t('pageSerialOverLan.connected')
                  : $t('pageSerialOverLan.disconnected')
              }}
            </dd>
          </dl>
          <div v-if="!isFullWindow" class="S-Lan">
            <b-button
              data-test-id="serialOverLanConsole-button-openConsoleWindow"
              variant="primary"
              type="button"
              :disabled="disable"
              @click="openConsoleWindow()"
            >
              <icon-launch />
              {{ $t('pageSerialOverLan.openNewTab') }}
            </b-button>
          </div>
        </div>
      </div>
      <b-row class="d-flex justify-content-center">
        <b-col sm="12" md="12">
          <alert
            v-if="!connection && !disable"
            variant="warning"
            :small="true"
            class="mt-4"
            data-test-id="serialOverLanConsole-alert-disconnected"
          >
            <p
              class="col-form-label"
              data-test-id="serialOverLanConsole-text-disconnectedAlertMessage"
            >
              {{ $t('pageSerialOverLan.alert.disconnectedAlertMessage') }}
            </p>
          </alert>
        </b-col>
      </b-row>
      <div
        v-show="!disable"
        id="terminal"
        ref="panel"
        data-test-id="serialOverLanConsole-container-terminal"
      ></div>
    </template>
  </div>
</template>

<script>
import Alert from '@/components/Global/Alert';
import AccessDeniedAlert from '@/components/Global/AccessDeniedAlert';
import { AttachAddon } from 'xterm-addon-attach';
import { FitAddon } from 'xterm-addon-fit';
import { Terminal } from 'xterm';
import { throttle } from 'lodash';
import IconLaunch from '@carbon/icons-vue/es/launch/20';
import IconScreen from '@carbon/icons-vue/es/screen/20';
import StatusIcon from '@/components/Global/StatusIcon';
import { mapGetters, mapState } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';

export default {
  name: 'SerialOverLanConsole',
  components: {
    AccessDeniedAlert,
    Alert,
    IconLaunch,
    IconScreen,
    StatusIcon,
  },
  props: {
    isFullWindow: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      resizeConsoleWindow: null,
      disable: false,
      term: null,
      ws: null,
      isWsConnected: false,
      fitAddon: null,
      cols: 80,
      rows: 25,
      intervalId: null,
      storageListener: null,
      messageListener: null,
    };
  },
  computed: {
    ...mapState('authentication', ['consoleWindow']),
    ...mapGetters('global', ['userPrivilege']),
    accessDenied() {
      return this.userPrivilege !== privilegesId.admin;
    },
    serverStatus() {
      return this.$store.getters['global/serverStatus'];
    },
    connection() {
      return this.serverStatus !== 'off' && this.isWsConnected;
    },
    serverStatusIcon() {
      return this.connection ? 'success' : 'danger';
    },
  },
  watch: {
    consoleWindow(newValue) {
      if (newValue === false || newValue === null) {
        if (
          !this.isFullWindow &&
          window.isConsoleWindow &&
          !window.isConsoleWindow.closed
        ) {
          try {
            window.isConsoleWindow.postMessage(
              { type: 'SOL_LOGOUT' },
              window.location.origin,
            );
          } catch (e) {
            console.log('Failed to send message to child:', e);
          }
          window.isConsoleWindow.close();
        }
      }
    },
  },
  created() {
    if (!this.accessDenied) {
      this.$store.dispatch('global/getSystemInfo');
    }
    window.addEventListener('beforeunload', this.handleChildWindowBeforeUnload);
    if (this.isFullWindow && window.opener) {
      this.storageListener = (e) => {
        if (
          (e.key === 'storedUsername' || e.key === 'loginRoleId') &&
          e.newValue === null
        ) {
          console.log('Parent logged out - closing child window');
          window.close();
        }
      };
      window.addEventListener('storage', this.storageListener);
      this.messageListener = (event) => {
        if (
          event.origin === window.location.origin &&
          event.data.type === 'SOL_LOGOUT'
        ) {
          console.log('Received logout message from parent');
          window.close();
        }
      };
      window.addEventListener('message', this.messageListener);
    }
  },
  mounted() {
    this.timeTrack();
    if (this.accessDenied) return;
    if (window.isConsoleWindow) {
      if (window.isConsoleWindow.closed) {
        this.openTerminal();
      } else {
        this.disable = true;
      }
    } else {
      this.openTerminal();
    }
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeConsoleWindow);
    window.removeEventListener(
      'beforeunload',
      this.handleChildWindowBeforeUnload,
    );

    // Remove child window listeners
    if (this.storageListener) {
      window.removeEventListener('storage', this.storageListener);
    }
    if (this.messageListener) {
      window.removeEventListener('message', this.messageListener);
    }

    clearInterval(this.intervalId);
    this.closeTerminal();
  },
  methods: {
    openTerminal() {
      const token = this.$store.getters['authentication/token'];

      this.ws = new WebSocket(`wss://${window.location.host}/console0`, [
        token,
      ]);

      // Refer https://github.com/xtermjs/xterm.js/ for xterm implementation and addons.

      this.term = new Terminal({
        cols: this.cols,
        rows: this.rows,
        fontSize: 15,
        fontFamily:
          'SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace',
      });

      const attachAddon = new AttachAddon(this.ws);
      this.term.loadAddon(attachAddon);

      this.fitAddon = new FitAddon();
      this.term.loadAddon(this.fitAddon);

      const SOL_THEME = {
        background: '#19273c',
        cursor: 'rgba(83, 146, 255, .5)',
        scrollbar: 'rgba(83, 146, 255, .5)',
      };
      this.term.setOption('theme', SOL_THEME);

      this.term.open(this.$refs.panel);
      // Force exact 80x25 dimensions
      this.term.resize(this.cols, this.rows);
      this.term.focus();

      // ONLY call resize/fit on actual window resize events
      this.resizeConsoleWindow = throttle(() => {
        this.handleWindowResize();
      }, 100);
      window.addEventListener('resize', this.resizeConsoleWindow);

      // Define key maps
      this.linuxKeyMap = [
        [8, [0x08]],
        [9, [0x09]],
        [13, [0x0d]],
        [27, [0x1b]],
        [33, [0x1b, 0x5b, 0x35, 0x7e]],
        [34, [0x1b, 0x5b, 0x36, 0x7e]],
        [35, [0x1b, 0x5b, 0x46]],
        [36, [0x1b, 0x5b, 0x48]],
        [37, [0x1b, 0x5b, 0x44]],
        [38, [0x1b, 0x5b, 0x41]],
        [39, [0x1b, 0x5b, 0x43]],
        [40, [0x1b, 0x5b, 0x42]],
        [45, [0x1b, 0x5b, 0x32, 0x7e]],
        [46, [0x1b, 0x5b, 0x33, 0x7e]],
        [112, [0x1b, 0x4f, 0x50]],
        [113, [0x1b, 0x4f, 0x51]],
        [114, [0x1b, 0x4f, 0x52]],
        [115, [0x1b, 0x4f, 0x53]],
        [116, [0x1b, 0x4f, 0x54]],
        [117, [0x1b, 0x4f, 0x55]],
        [118, [0x1b, 0x4f, 0x56]],
        [119, [0x1b, 0x4f, 0x57]],
        [120, [0x1b, 0x4f, 0x58]],
        [121, [0x1b, 0x4f, 0x59]],
        [122, [0x1b, 0x4f, 0x5a]],
        [123, [0x1b, 0x4f, 0x5b]],
      ];

      this.AsciiKeyMap = [
        [50, 0x00],
        [65, 0x01],
        [66, 0x02],
        [67, 0x03],
        [68, 0x04],
        [69, 0x05],
        [70, 0x06],
        [71, 0x07],
        [72, 0x08],
        [73, 0x09],
        [74, 0x0a],
        [75, 0x0b],
        [76, 0x0c],
        [77, 0x0d],
        [78, 0x0e],
        [79, 0x0f],
        [80, 0x10],
        [81, 0x11],
        [82, 0x12],
        [83, 0x13],
        [84, 0x14],
        [85, 0x15],
        [86, 0x16],
        [87, 0x17],
        [88, 0x18],
        [89, 0x19],
        [90, 0x1a],
        [219, 0x1b],
        [220, 0x1c],
        [221, 0x1d],
        [54, 0x1e],
        [189, 0x1f],
        [191, 0x7f],
      ];
      this.term.element.addEventListener(
        'keydown',
        (e) => {
          console.log(
            'Key press event triggered',
            e.keyCode,
            e.key,
            e.key.length,
          );
          e.stopPropagation();

          let currentKey = e.keyCode;

          // Prevent spamming control characters
          if (
            e.key.length > 1 &&
            (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) &&
            e.key !== 'Backspace'
          ) {
            return;
          }

          if (currentKey === 17 || currentKey === 16) {
            return; // Ignore pure Ctrl and Shift key presses
          }

          if (e.ctrlKey && e.shiftKey) {
            for (
              let i = this.AsciiKeyMap.length - 2;
              i < this.AsciiKeyMap.length;
              i++
            ) {
              if (currentKey === this.AsciiKeyMap[i][0]) {
                e.preventDefault();
                let encoder = String.fromCharCode(this.AsciiKeyMap[i][1]);
                this.ws.send(encoder);
                return;
              }
            }
          } else if (e.ctrlKey) {
            for (let i = 0; i < this.AsciiKeyMap.length - 2; i++) {
              if (currentKey === this.AsciiKeyMap[i][0]) {
                e.preventDefault();
                let encoder = String.fromCharCode(this.AsciiKeyMap[i][1]);
                this.ws.send(encoder);
                return;
              }
            }
          } else {
            for (let i = 0; i < this.linuxKeyMap.length; i++) {
              if (currentKey === this.linuxKeyMap[i][0]) {
                e.preventDefault();
                let encoder = '';
                for (let j = 0; j < this.linuxKeyMap[i][1].length; j++) {
                  encoder += String.fromCharCode(this.linuxKeyMap[i][1][j]);
                }
                this.ws.send(encoder);
                return;
              }
            }
            // Avoid displaying the full name of one-character keys like 'Spacebar'
            if (e.key.length !== 1) return;
            if (this.term.buffer.active.cursorX == 0) {
              this.term.write('\r\n'); //newline
            }
          }
        },
        true,
      );
      try {
        this.ws.onopen = () => {
          console.log('websocket console0/ opened');
          this.isWsConnected = true;
        };
        this.ws.onclose = (event) => {
          console.log(
            'websocket console0/ closed. code: ' +
              event.code +
              ' reason: ' +
              event.reason,
          );
          this.isWsConnected = false;
          this.ws = null; // allow a subsequent reconnect attempt to proceed
        };
      } catch (error) {
        console.log(error);
      }
    },
    closeTerminal() {
      if (this.term) {
        this.term.dispose();
        this.term = null;
      }
      if (this.ws) {
        this.ws.close();
        this.ws = null;
      }
      if (this.resizeConsoleWindow) {
        window.removeEventListener('resize', this.resizeConsoleWindow);
        this.resizeConsoleWindow = null;
      }

      this.isWsConnected = false;
      this.fitAddon = null;
    },
    handleWindowResize() {
      // Only handle actual window resize for content fitting
      if (this.term && this.fitAddon) {
        this.fitAddon.fit();
      }
    },
    openConsoleWindow() {
      // If isConsoleWindow is not null
      // Check the newly opened window is closed or not
      if (window.isConsoleWindow) {
        // If window is not closed set focus to new window
        // If window is closed, do open new window
        if (!window.isConsoleWindow.closed) {
          window.isConsoleWindow.focus();
          return;
        } else {
          this.openNewWindow();
        }
      } else {
        // If isConsoleWindow is null, open new window
        this.openNewWindow();
      }
    },
    openNewWindow() {
      if (this.ws != null) {
        this.closeTerminal();
      }
      window.isConsoleWindow = window.open(
        '#/console/serial-over-lan-console',
        '_blank',
        'directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=yes,width=600,height=550',
      );
      if (!window.isConsoleWindow) {
        console.error('Unable to open SOL window: popup blocked by browser.');
        return;
      }
      this.closeTerminal();
      this.timeTrack();
      this.disable = true;
    },
    handleChildWindowBeforeUnload() {
      if (window.isConsoleWindow && !window.isConsoleWindow.closed) {
        window.isConsoleWindow.close();
      }
    },
    timeTrack() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
      }
      this.intervalId = setInterval(() => {
        if (!window.isConsoleWindow) {
          clearInterval(this.intervalId);
          this.intervalId = null;
          return;
        }
        if (window.isConsoleWindow && window.isConsoleWindow.closed) {
          this.disable = false; // Update disable property when window is closed
          if (!this.ws) {
            this.$nextTick(() => this.openTerminal());
          }
          // Clear interval once disable value is false
          clearInterval(this.intervalId);
          this.intervalId = null;
        }
      }, 1000); //To check open new window status every second
    },
  },
};
</script>

<style lang="scss" scoped>
@import '~xterm/css/xterm.css';
@import './SerialOverLan.scss';
</style>
