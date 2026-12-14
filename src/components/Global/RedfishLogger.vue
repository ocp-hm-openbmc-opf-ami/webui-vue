<template>
  <div v-if="isFeatureEnabled">
    <div
      v-if="isLoggerVisible && isLoggerMinimized"
      class="redfish-logger-minimized"
    >
      <div class="minimized-content">
        <span class="minimized-title">{{ $t('pageRedfishLogger.title') }}</span>
        <span class="minimized-count"
          >({{ apiLogs.length }} {{ $t('pageRedfishLogger.entries') }})</span
        >
      </div>
      <div class="minimized-actions">
        <button
          type="button"
          class="action-button"
          :aria-label="$t('pageRedfishLogger.expand')"
          data-test-id="redfishLogger-button-expand"
          @click="expandLogger"
        >
          <icon-maximize />
        </button>
        <button
          type="button"
          class="action-button"
          :aria-label="$t('pageRedfishLogger.close')"
          data-test-id="redfishLogger-button-closeMinimized"
          @click="hideLogger"
        >
          ×
        </button>
      </div>
    </div>

    <div
      v-if="isLoggerVisible && !isLoggerMinimized"
      class="redfish-logger"
      :style="{ width: drawerWidth + 'px' }"
    >
      <div
        class="redfish-logger-resize-handle"
        :aria-label="$t('pageRedfishLogger.resizeDrawer')"
        @mousedown="onResizeMouseDown"
      ></div>
      <div class="redfish-logger-header">
        <div class="redfish-logger-title">
          {{ $t('pageRedfishLogger.title') }}
        </div>
        <div class="redfish-logger-actions">
          <button
            type="button"
            class="action-button"
            :aria-label="$t('pageRedfishLogger.newRequest')"
            data-test-id="redfishLogger-button-newRequest"
            @click="startNewRequest"
          >
            +
          </button>
          <button
            type="button"
            class="action-button action-button--download"
            :aria-label="$t('pageRedfishLogger.downloadLogs')"
            title="Download logs as JSON"
            :disabled="apiLogs.length === 0"
            data-test-id="redfishLogger-button-download"
            @click="downloadLogs"
          >
            &#8595; Download
          </button>
          <label
            class="sensitive-toggle"
            data-test-id="redfishLogger-checkbox-logSensitive"
          >
            <input
              type="checkbox"
              :checked="logSensitiveHeaders"
              :aria-label="$t('pageRedfishLogger.logSensitiveHeadersLabel')"
              @change="toggleLogSensitiveHeaders"
            />
            <span>{{ $t('pageRedfishLogger.logSensitiveHeaders') }}</span>
          </label>
          <button
            type="button"
            class="action-button"
            :aria-label="$t('pageRedfishLogger.clearLogs')"
            data-test-id="redfishLogger-button-clear"
            @click="clearAllLogs"
          >
            {{ $t('pageRedfishLogger.clearLogs') }}
          </button>
          <button
            type="button"
            class="action-button"
            :aria-label="$t('pageRedfishLogger.minimize')"
            data-test-id="redfishLogger-button-minimize"
            @click="minimizeLogger"
          >
            <icon-minimize />
          </button>
          <button
            type="button"
            class="action-button"
            :aria-label="$t('pageRedfishLogger.close')"
            data-test-id="redfishLogger-button-close"
            @click="hideLogger"
          >
            ×
          </button>
        </div>
      </div>

      <div v-if="isNewRequest" class="redfish-logger-new-request">
        <div class="new-request-form">
          <select
            v-model="newRequest.method"
            class="method-select"
            :disabled="newRequestLoading"
            :aria-label="$t('pageRedfishLogger.httpMethod')"
            data-test-id="redfishLogger-select-method"
          >
            <option value="get">GET</option>
            <option value="post">POST</option>
            <option value="patch">PATCH</option>
            <option value="put">PUT</option>
            <option value="delete">DELETE</option>
          </select>
          <input
            v-model="newRequest.url"
            class="url-input"
            :placeholder="$t('pageRedfishLogger.enterUrl')"
            :disabled="newRequestLoading"
            :aria-label="$t('pageRedfishLogger.requestUrl')"
            data-test-id="redfishLogger-input-url"
            @keyup.enter="sendRequest('new')"
            @keyup.esc="cancelNewRequest"
          />
          <div class="edit-actions">
            <button
              type="button"
              class="action-button"
              :disabled="newRequestLoading"
              :aria-label="$t('pageRedfishLogger.send')"
              data-test-id="redfishLogger-button-send"
              @click="sendRequest('new')"
            >
              {{
                newRequestLoading
                  ? $t('pageRedfishLogger.sending')
                  : $t('pageRedfishLogger.send')
              }}
            </button>
            <button
              type="button"
              class="action-button"
              :disabled="newRequestLoading"
              :aria-label="$t('pageRedfishLogger.cancel')"
              data-test-id="redfishLogger-button-cancel"
              @click="cancelNewRequest"
            >
              {{ $t('pageRedfishLogger.cancel') }}
            </button>
          </div>
        </div>

        <div
          v-if="newRequest.method !== 'get' && newRequest.method !== 'delete'"
          class="new-request-body"
        >
          <textarea
            v-model="newRequest.data"
            class="body-input"
            rows="3"
            :disabled="newRequestLoading"
            :placeholder="$t('pageRedfishLogger.requestBodyJson')"
            :aria-label="$t('pageRedfishLogger.requestBody')"
            data-test-id="redfishLogger-textarea-body"
          ></textarea>
        </div>
        <div class="new-request-headers">
          <label class="headers-label">{{
            $t('pageRedfishLogger.customHeaders')
          }}</label>
          <textarea
            v-model="newRequest.headers"
            class="headers-input"
            rows="2"
            :disabled="newRequestLoading"
            :placeholder="$t('pageRedfishLogger.headersPlaceholder')"
            :aria-label="$t('pageRedfishLogger.headers')"
            data-test-id="redfishLogger-textarea-headers"
          ></textarea>
        </div>
        <div v-if="newRequestLoading" class="redfish-logger-loading">
          <div class="loading-bar"></div>
        </div>
      </div>

      <div class="redfish-logger-content">
        <div v-if="groupedLogs.length === 0" class="redfish-logger-empty">
          {{ $t('pageRedfishLogger.noLogs') }}
        </div>
        <div v-else class="redfish-logger-logs">
          <div
            v-for="group in groupedLogs"
            :key="group.id"
            class="redfish-logger-group"
            :class="{
              highlighted: highlightedId && group.id === highlightedId,
            }"
            @click="highlightRequestFamily(group.id)"
          >
            <div
              v-if="group.request"
              class="redfish-logger-log redfish-logger-request"
            >
              <div class="redfish-logger-log-header">
                <span class="log-type">{{
                  $t('pageRedfishLogger.request')
                }}</span>
                <span class="log-method">{{ group.request.method }}</span>
                <div class="log-url-container" @click.stop>
                  <template v-if="editingId !== group.id">
                    <span class="log-url">{{ group.request.url }}</span>
                    <button
                      type="button"
                      class="action-button"
                      :aria-label="$t('pageRedfishLogger.editRequest')"
                      data-test-id="redfishLogger-button-edit"
                      @click="startEdit(group)"
                    >
                      {{ $t('pageRedfishLogger.edit') }}
                    </button>
                  </template>
                  <template v-else>
                    <input
                      v-model="editingUrl"
                      class="url-input"
                      :disabled="isEditLoading(group.id)"
                      :aria-label="$t('pageRedfishLogger.editUrl')"
                      data-test-id="redfishLogger-input-editUrl"
                      @keyup.enter="sendRequest('edit', group.id)"
                      @keyup.esc="cancelEdit"
                    />
                    <select
                      v-model="editingMethod"
                      class="method-select"
                      :disabled="isEditLoading(group.id)"
                      :aria-label="$t('pageRedfishLogger.httpMethod')"
                      data-test-id="redfishLogger-select-editMethod"
                    >
                      <option value="get">GET</option>
                      <option value="post">POST</option>
                      <option value="patch">PATCH</option>
                      <option value="put">PUT</option>
                      <option value="delete">DELETE</option>
                    </select>
                    <div class="edit-actions">
                      <button
                        type="button"
                        class="action-button"
                        :disabled="isEditLoading(group.id)"
                        :aria-label="$t('pageRedfishLogger.send')"
                        data-test-id="redfishLogger-button-sendEdit"
                        @click="sendRequest('edit', group.id)"
                      >
                        {{
                          isEditLoading(group.id)
                            ? $t('pageRedfishLogger.sending')
                            : $t('pageRedfishLogger.send')
                        }}
                      </button>
                      <button
                        type="button"
                        class="action-button"
                        :disabled="isEditLoading(group.id)"
                        :aria-label="$t('pageRedfishLogger.cancel')"
                        data-test-id="redfishLogger-button-cancelEdit"
                        @click="cancelEdit"
                      >
                        {{ $t('pageRedfishLogger.cancel') }}
                      </button>
                    </div>
                  </template>
                </div>
                <span class="log-time">{{
                  formatTime(group.request.timestamp)
                }}</span>
              </div>

              <div class="redfish-logger-tabs">
                <div
                  class="redfish-logger-tab"
                  :class="{
                    active: getActiveTab(group.id, 'request') === 'body',
                  }"
                  @click.stop="setActiveTab(group.id, 'request', 'body')"
                >
                  {{ $t('pageRedfishLogger.body') }}
                </div>
                <div
                  class="redfish-logger-tab"
                  :class="{
                    active: getActiveTab(group.id, 'request') === 'headers',
                  }"
                  @click.stop="setActiveTab(group.id, 'request', 'headers')"
                >
                  {{ $t('pageRedfishLogger.headers') }}
                </div>
              </div>

              <div
                v-if="getActiveTab(group.id, 'request') === 'body'"
                class="redfish-logger-log-body"
              >
                <template
                  v-if="
                    editingId === group.id &&
                    editingMethod !== 'get' &&
                    editingMethod !== 'delete'
                  "
                >
                  <textarea
                    v-model="editingBody"
                    class="edit-body-input"
                    rows="5"
                    :disabled="isEditLoading(group.id)"
                    :aria-label="$t('pageRedfishLogger.requestBody')"
                    data-test-id="redfishLogger-textarea-editBody"
                  ></textarea>
                </template>
                <template v-else>
                  <pre>{{ formatJson(group.request.data) }}</pre>
                </template>
              </div>

              <div
                v-if="getActiveTab(group.id, 'request') === 'headers'"
                class="redfish-logger-log-body"
              >
                <template v-if="editingId === group.id">
                  <textarea
                    v-model="editingHeaders"
                    class="edit-body-input"
                    rows="5"
                    :disabled="isEditLoading(group.id)"
                    :placeholder="$t('pageRedfishLogger.headersPlaceholder')"
                    :aria-label="$t('pageRedfishLogger.headers')"
                    data-test-id="redfishLogger-textarea-editHeaders"
                  ></textarea>
                </template>
                <template v-else>
                  <pre>{{ formatHeaders(group.request.headers) }}</pre>
                </template>
              </div>

              <div
                v-if="isEditLoading(group.id)"
                class="redfish-logger-loading"
              >
                <div class="loading-bar"></div>
              </div>
            </div>

            <div
              v-if="group.response && editingId !== group.id"
              class="redfish-logger-log"
              :class="{
                'redfish-logger-response': group.response.type === 'response',
                'redfish-logger-error': group.response.type === 'error',
              }"
            >
              <div class="redfish-logger-log-header">
                <span class="log-type">{{
                  group.response.type.toUpperCase()
                }}</span>
                <span class="log-status">{{ group.response.status }}</span>
                <span class="log-time">{{
                  formatTime(group.response.timestamp)
                }}</span>
              </div>
              <div class="redfish-logger-tabs">
                <div
                  class="redfish-logger-tab"
                  :class="{
                    active: getActiveTab(group.id, 'response') === 'body',
                  }"
                  @click.stop="setActiveTab(group.id, 'response', 'body')"
                >
                  {{ $t('pageRedfishLogger.body') }}
                </div>
                <div
                  class="redfish-logger-tab"
                  :class="{
                    active: getActiveTab(group.id, 'response') === 'headers',
                  }"
                  @click.stop="setActiveTab(group.id, 'response', 'headers')"
                >
                  {{ $t('pageRedfishLogger.headers') }}
                </div>
              </div>
              <div
                v-if="getActiveTab(group.id, 'response') === 'body'"
                class="redfish-logger-log-body"
              >
                <pre><response-json-tree :data="group.response.data" @url-click="handleUrlNavigation" /></pre>
              </div>
              <div
                v-if="getActiveTab(group.id, 'response') === 'headers'"
                class="redfish-logger-log-body"
              >
                <pre>{{ formatHeaders(group.response.headers) }}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import api from '@/store/api';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import ResponseJsonTree from './ResponseJsonTree.vue';
import IconMinimize from '@carbon/icons-vue/es/minimize/16';
import IconMaximize from '@carbon/icons-vue/es/maximize/16';
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'RedfishLogger',
  components: {
    ResponseJsonTree,
    IconMinimize,
    IconMaximize,
  },
  mixins: [BVToastMixin],
  data() {
    return {
      highlightedId: null,
      editingId: null,
      editingUrl: '',
      editingMethod: 'get',
      editingBody: '{}',
      editingHeaders: '',
      isNewRequest: false,
      newRequest: {
        method: 'get',
        url: '',
        data: '{}',
        headers: '',
      },
      activeTabs: {},
      newRequestLoading: false,
      editLoadingIds: {},
      drawerWidth: 0,
      isResizing: false,
      startX: 0,
      startWidth: 0,
    };
  },
  computed: {
    ...mapGetters('redfishLogger', [
      'isFeatureEnabled',
      'isLoggingEnabled',
      'isLoggerVisible',
      'isLoggerMinimized',
      'logSensitiveHeaders',
      'apiLogs',
      'groupedLogs',
    ]),
  },
  watch: {
    isLoggerVisible(newVal) {
      this.updateAppPadding(newVal && !this.isLoggerMinimized);
    },
    isLoggerMinimized(newVal) {
      this.updateAppPadding(this.isLoggerVisible && !newVal);
    },
    drawerWidth() {
      this.updateAppPadding(this.isLoggerVisible && !this.isLoggerMinimized);
    },
    apiLogs(newLogs) {
      if (newLogs.length === 0) {
        this.activeTabs = {};
        this.editLoadingIds = {};
        return;
      }
      const logIds = new Set(newLogs.map((log) => log.id));
      Object.keys(this.activeTabs).forEach((key) => {
        const logId = key.split('-')[0];
        if (!logIds.has(logId)) delete this.activeTabs[key];
      });
    },
  },
  mounted() {
    // Initialize drawer width to 50% of window width or load from localStorage
    const savedWidth = localStorage.getItem('redfishLoggerWidth');
    if (savedWidth) {
      this.drawerWidth = Math.max(parseInt(savedWidth, 10), 300);
    } else {
      this.drawerWidth = Math.max(window.innerWidth * 0.5, 300);
    }
    if (this.isLoggerVisible && !this.isLoggerMinimized) {
      this.updateAppPadding(true);
    }
    window.addEventListener('resize', this.handleWindowResize);
    window.addEventListener('mousemove', this.onResizeMouseMove);
    window.addEventListener('mouseup', this.onResizeMouseUp);
  },
  beforeDestroy() {
    this.updateAppPadding(false);
    window.removeEventListener('resize', this.handleWindowResize);
    window.removeEventListener('mousemove', this.onResizeMouseMove);
    window.removeEventListener('mouseup', this.onResizeMouseUp);
  },
  methods: {
    ...mapActions('redfishLogger', [
      'showLogger',
      'hideLogger',
      'minimizeLogger',
      'expandLogger',
      'clearAllLogs',
      'toggleLogSensitiveHeaders',
    ]),
    updateAppPadding(shouldAddPadding) {
      const appElement = document.getElementById('app');
      if (!appElement) return;
      if (shouldAddPadding) {
        appElement.classList.add('redfish-logger-open');
        appElement.style.marginRight = this.drawerWidth + 'px';
      } else {
        appElement.classList.remove('redfish-logger-open');
        appElement.style.marginRight = '0';
      }
    },
    handleWindowResize() {
      // Ensure drawer doesn't exceed window width
      if (this.drawerWidth > window.innerWidth * 0.9) {
        this.drawerWidth = Math.max(window.innerWidth * 0.5, 300);
        this.updateAppPadding(this.isLoggerVisible && !this.isLoggerMinimized);
      }
    },
    onResizeMouseDown(event) {
      this.isResizing = true;
      this.startX = event.clientX;
      this.startWidth = this.drawerWidth;
    },
    onResizeMouseMove(event) {
      if (!this.isResizing) return;
      // Calculate new width (dragging left increases width, dragging right decreases)
      const diff = this.startX - event.clientX;
      const newWidth = this.startWidth + diff;
      // Constrain width between 300px and 90% of window width
      const minWidth = 300;
      const maxWidth = window.innerWidth * 0.9;
      this.drawerWidth = Math.max(minWidth, Math.min(newWidth, maxWidth));
      this.updateAppPadding(this.isLoggerVisible && !this.isLoggerMinimized);
    },
    onResizeMouseUp() {
      this.isResizing = false;
      // Persist width preference to localStorage
      localStorage.setItem('redfishLoggerWidth', this.drawerWidth.toString());
    },
    downloadLogs() {
      if (!this.apiLogs.length) return;

      // Build export payload grouped by request/response pairs
      const groups = this.groupedLogs;
      const exportData = {
        exportedAt: new Date().toISOString(),
        totalEntries: this.apiLogs.length,
        groups: Object.values(groups).map((group) => ({
          id: group.id,
          timestamp: group.request ? group.request.timestamp : null,
          request: group.request
            ? {
                method: group.request.method,
                url: group.request.url,
                headers: group.request.headers,
                data: group.request.data,
                timestamp: group.request.timestamp,
              }
            : null,
          response: group.response
            ? {
                type: group.response.type,
                status: group.response.status,
                headers: group.response.headers,
                data: group.response.data,
                timestamp: group.response.timestamp,
              }
            : null,
        })),
      };

      const json = JSON.stringify(exportData, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, '-')
        .slice(0, 19);
      const filename = `redfish-log-${timestamp}.json`;

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      this.successToast(
        this.$t('pageRedfishLogger.toast.downloadSuccess', {
          filename,
        }),
      );
    },
    highlightRequestFamily(id) {
      this.highlightedId = this.highlightedId === id ? null : id;
    },
    formatJson(data) {
      try {
        if (!data) return 'null';
        return JSON.stringify(data, null, 2);
      } catch (error) {
        return 'Error formatting JSON';
      }
    },
    formatTime(timestamp) {
      if (!timestamp) return '';
      return new Date(timestamp).toLocaleTimeString();
    },
    startEdit(group) {
      this.editingId = group.id;
      this.editingUrl = group.request.url;
      this.editingMethod = group.request.method.toLowerCase();
      this.editingBody = this.formatJson(group.request.data);
      this.editingHeaders = this.formatEditableHeaders(group.request.headers);
    },
    cancelEdit() {
      this.editingId = null;
      this.editingUrl = '';
      this.editingMethod = 'get';
      this.editingBody = '{}';
      this.editingHeaders = '';
    },
    formatEditableHeaders(headers) {
      if (!headers) return '';
      const skipHeaders = [
        'accept',
        'x-requested-with',
        'content-type',
        'authorization',
        'x-auth-token',
      ];
      const filtered = {};
      Object.entries(headers).forEach(([key, value]) => {
        if (
          !skipHeaders.includes(key.toLowerCase()) &&
          value !== '[FILTERED]'
        ) {
          filtered[key] = value;
        }
      });
      if (Object.keys(filtered).length === 0) return '';
      return JSON.stringify(filtered, null, 2);
    },
    parseCustomHeaders(headerString) {
      if (!headerString || !headerString.trim()) return {};
      try {
        return JSON.parse(headerString);
      } catch (e) {
        this.warningToast(this.$t('pageRedfishLogger.toast.invalidHeaders'), {
          detailsData: headerString,
        });
        return {};
      }
    },
    isEditLoading(id) {
      return this.editLoadingIds[id] === true;
    },
    async sendRequest(type, groupId = null) {
      const isEdit = type === 'edit';
      const url = isEdit ? this.editingUrl : this.newRequest.url;
      const method = isEdit ? this.editingMethod : this.newRequest.method;
      const bodyStr = isEdit ? this.editingBody : this.newRequest.data;
      const headersStr = isEdit ? this.editingHeaders : this.newRequest.headers;

      if (!url.trim()) return;

      if (isEdit) {
        this.editLoadingIds = { ...this.editLoadingIds, [groupId]: true };
      } else {
        this.newRequestLoading = true;
      }

      try {
        let data = null;
        if (method !== 'get' && method !== 'delete') {
          try {
            data = JSON.parse(bodyStr);
          } catch (e) {
            this.errorToast(this.$t('pageRedfishLogger.toast.invalidJson'));
            return;
          }
        }

        const customHeaders = this.parseCustomHeaders(headersStr);
        const config = Object.keys(customHeaders).length
          ? { headers: customHeaders }
          : undefined;

        if (method === 'get' || method === 'delete') {
          await api[method](url, config);
        } else {
          await api[method](url, data, config);
        }

        if (isEdit) {
          this.cancelEdit();
        } else {
          this.cancelNewRequest();
        }

        this.$nextTick(() => {
          const logContent =
            this.$el && this.$el.querySelector('.redfish-logger-content');
          if (logContent) logContent.scrollTop = 0;
        });
      } catch (error) {
        console.error('Failed to send request:', error);
        this.errorToast(this.$t('pageRedfishLogger.toast.requestFailed'));
      } finally {
        if (isEdit) {
          this.editLoadingIds = { ...this.editLoadingIds, [groupId]: false };
        } else {
          this.newRequestLoading = false;
        }
      }
    },
    startNewRequest() {
      this.isNewRequest = true;
      this.newRequest = {
        method: 'get',
        url: '',
        data: '{}',
        headers: '',
      };
    },
    cancelNewRequest() {
      this.isNewRequest = false;
      this.newRequest = {
        method: 'get',
        url: '',
        data: '{}',
        headers: '',
      };
    },
    handleUrlNavigation(url) {
      this.newRequest.url = url;
      this.isNewRequest = true;
      this.$nextTick(() => {
        const form =
          this.$el && this.$el.querySelector('.redfish-logger-new-request');
        if (form) form.scrollIntoView({ behavior: 'smooth' });
      });
    },
    getActiveTab(id, type) {
      const key = `${id}-${type}`;
      return this.activeTabs[key] || 'body';
    },
    setActiveTab(id, type, tab) {
      const key = `${id}-${type}`;
      this.activeTabs = { ...this.activeTabs, [key]: tab };
    },
    formatHeaders(headers) {
      if (!headers) return 'No headers available';
      try {
        return JSON.stringify(headers, null, 2);
      } catch (error) {
        return 'Error formatting headers';
      }
    },
  },
};
</script>

<style scoped lang="scss">
@import '@/assets/styles/bmc/helpers/_variables.scss';

// ── Palette ─────────────────────────────────────────────────────────────────
$lg-bg: #f4f6f8; // light gray background
$lg-card: #ffffff; // log group card surface
$lg-req: #eef3fb; // request row bg  (blue tint)
$lg-res: #eef8f0; // response row bg (green tint)
$lg-err: #fdeeee; // error row bg    (red tint)
$lg-nav: #4a7091; // matches WebUI navigation bar
$lg-gold: #d99b51; // WebUI nav active start
$lg-red: #da1416; // WebUI nav active end
$lg-blue: #2d60e5; // primary blue
$lg-green: #1a7f25; // status-ok green
$lg-text: #1f2933; // primary text
$lg-muted: #5f6b7a; // muted / secondary text
$lg-border: #d8dee6; // subtle border
$lg-link: #b0611a; // darker gold for readable links on light bg

// ── Drawer shell ─────────────────────────────────────────────────────────────
.redfish-logger,
.redfish-logger-minimized {
  position: fixed;
  right: 0;
  top: 0;
  height: 100vh;
  z-index: $zindex-fixed + 1;
  border-left: 2px solid $lg-gold;
  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.15);
  font-family: 'IBM Plex Mono', 'Courier New', monospace;

  @media (min-width: 992px) {
    top: calc(#{$header-height} + 6px);
    height: calc(100vh - #{$header-height} - 6px);
  }
}

.redfish-logger {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: $lg-bg;
  color: $lg-text;
  width: 50vw;
}

.redfish-logger-minimized {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 14px;
  background: linear-gradient(90deg, $lg-gold 0%, $lg-red 100%);
  color: #fff;
  width: 220px;
  height: auto;
  cursor: pointer;
}

// ── Resize handle ─────────────────────────────────────────────────────────────
.redfish-logger-resize-handle {
  position: absolute;
  left: 0;
  top: 0;
  width: 5px;
  height: 100%;
  cursor: col-resize;
  background: linear-gradient(90deg, $lg-gold 0%, transparent 100%);
  opacity: 0.35;
  transition: opacity 0.2s ease;
  z-index: 1;

  &:hover {
    opacity: 0.9;
  }
}

// ── Minimized bar ─────────────────────────────────────────────────────────────
.minimized-content {
  display: flex;
  gap: 8px;
  align-items: center;
}

.minimized-title {
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.6px;
  text-transform: uppercase;
}

.minimized-count {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.65);
}

// ── Header bar ─────────────────────────────────────────────────────────────────
.redfish-logger-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 12px;
  background-color: $lg-nav;
  border-bottom: 3px solid $lg-gold;
  flex-shrink: 0;
}

.redfish-logger-title {
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.redfish-logger-actions {
  display: flex;
  gap: 5px;
  align-items: center;
  flex-shrink: 0;
}

// ── Buttons ───────────────────────────────────────────────────────────────────
.action-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  padding: 3px 9px;
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 3px;
  color: #fff;
  font-family: inherit;
  transition:
    background 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.24);
    border-color: #fff;
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
}

// Buttons outside the header sit on a light background
.redfish-logger-new-request .action-button,
.redfish-logger-content .action-button {
  background: #fff;
  border-color: $lg-nav;
  color: $lg-nav;

  &:hover {
    background: $lg-nav;
    border-color: $lg-nav;
    color: #fff;
  }
}

.action-button--download {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.38);
  font-weight: 600;
  font-size: 11px;
  padding: 3px 9px;
  color: #fff;
  letter-spacing: 0.3px;

  &:hover {
    background: rgba(255, 255, 255, 0.24);
    border-color: #fff;
  }
}

.sensitive-toggle {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  min-height: 30px;
  margin-bottom: 0;
  padding: 3px 9px;
  font-size: 11px;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 3px;
  color: #fff;

  input {
    margin: 0;
    width: 13px;
    height: 13px;
    accent-color: $lg-gold;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.24);
    border-color: #fff;
  }
}

// ── Toolbar (below header) ────────────────────────────────────────────────────
.redfish-logger-settings {
  display: flex;
  align-items: center;
  padding: 5px 12px;
  background-color: $lg-card;
  border-bottom: 1px solid $lg-border;
  flex-shrink: 0;
}

// ── Scrollable content ────────────────────────────────────────────────────────
.redfish-logger-content {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  background-color: $lg-bg;

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #b8c2cc;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #8a96a3;
  }
}

.redfish-logger-empty {
  padding: 32px 16px;
  color: $lg-muted;
  text-align: center;
  font-style: italic;
  font-size: 12px;
}

.redfish-logger-logs {
  padding: 6px 8px;
}

// ── Log group card ─────────────────────────────────────────────────────────────
.redfish-logger-group {
  margin-bottom: 6px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid $lg-border;
  background-color: $lg-card;

  &.highlighted {
    border-color: $lg-gold;
    box-shadow: 0 0 0 2px rgba(217, 155, 81, 0.35);
  }
}

// ── Request / response / error rows ──────────────────────────────────────────
.redfish-logger-log {
  padding: 8px 12px;

  &.redfish-logger-request {
    background-color: $lg-req;
    border-left: 3px solid $lg-blue;
  }

  &.redfish-logger-response {
    background-color: $lg-res;
    border-left: 3px solid $lg-green;
    border-top: 1px solid $lg-border;
  }

  &.redfish-logger-error {
    background-color: $lg-err;
    border-left: 3px solid $lg-red;
    border-top: 1px solid $lg-border;
  }
}

.redfish-logger-log-header {
  display: flex;
  gap: 7px;
  align-items: center;
  flex-wrap: wrap;
}

// Badge chips
.log-type {
  padding: 2px 7px;
  font-size: 10px;
  font-weight: 700;
  border-radius: 3px;
  letter-spacing: 0.6px;
  text-transform: uppercase;

  .redfish-logger-request & {
    background-color: $lg-blue;
    color: #fff;
  }

  .redfish-logger-response & {
    background-color: $lg-green;
    color: #fff;
  }

  .redfish-logger-error & {
    background-color: $lg-red;
    color: #fff;
  }
}

.log-method {
  color: $lg-blue;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 12px;
}

.log-status {
  color: #fff;
  padding: 2px 7px;
  font-weight: 700;
  font-size: 10px;
  border-radius: 3px;
  background-color: $lg-green;
  letter-spacing: 0.3px;
}

.log-url-container {
  flex: 1;
  display: flex;
  gap: 8px;
  align-items: center;
  min-width: 0;
}

.log-url {
  color: $lg-text;
  word-break: break-all;
  font-size: 12px;
}

.log-time {
  margin-left: auto;
  font-size: 10px;
  color: $lg-muted;
  white-space: nowrap;
}

// ── Tabs ──────────────────────────────────────────────────────────────────────
.redfish-logger-tabs {
  display: flex;
  gap: 4px;
  margin-top: 8px;
  padding-bottom: 4px;
  border-bottom: 1px solid $lg-border;
}

.redfish-logger-tab {
  padding: 2px 10px;
  font-size: 11px;
  cursor: pointer;
  border-radius: 3px;
  color: $lg-muted;
  border: 1px solid transparent;
  transition:
    color 0.15s ease,
    background 0.15s ease;

  &:hover {
    color: $lg-text;
    background: rgba(0, 0, 0, 0.04);
  }

  &.active {
    background: rgba(45, 96, 229, 0.1);
    border-color: rgba(45, 96, 229, 0.4);
    color: $lg-blue;
    font-weight: 700;
  }
}

// ── Body / JSON content ───────────────────────────────────────────────────────
.redfish-logger-log-body {
  margin-top: 6px;

  // Raw text (null, headers, formatted JSON strings) — keeps a subtle box
  pre {
    margin: 0;
    padding: 10px 12px;
    font-size: 12px;
    line-height: 1.6;
    max-height: 300px;
    overflow-y: auto;
    border-radius: 4px;
    white-space: pre-wrap;
    word-break: break-all;
    background-color: $lg-card;
    color: $lg-text;
    border: 1px solid $lg-border;
  }
}

// JSON tree body — renders directly on the row background, no inner box
.json-body {
  padding: 8px 4px 4px;
  font-size: 12px;
  line-height: 1.7;
  max-height: 400px;
  overflow-y: auto;
  color: $lg-text;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #b8c2cc;
    border-radius: 2px;
  }
}

// ── New request form ──────────────────────────────────────────────────────────
.redfish-logger-new-request {
  padding: 10px 12px;
  border-bottom: 1px solid $lg-border;
  background-color: #fdf6ee;
  border-top: 2px solid $lg-gold;
}

.new-request-form {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.new-request-body,
.new-request-headers {
  margin-top: 8px;
}

.headers-label {
  display: block;
  margin-bottom: 4px;
  font-size: 11px;
  color: $lg-muted;
}

.method-select,
.url-input,
.body-input,
.headers-input,
.edit-body-input {
  border: 1px solid $lg-border;
  border-radius: 4px;
  font-size: 12px;
  font-family: 'IBM Plex Mono', 'Courier New', monospace;
  background-color: #fff;
  color: $lg-text;

  &:focus {
    outline: none;
    border-color: $lg-gold;
    box-shadow: 0 0 0 2px rgba(217, 155, 81, 0.2);
  }
}

.method-select,
.url-input {
  padding: 5px 8px;
}

.method-select option {
  background-color: #fff;
  color: $lg-text;
}

.url-input {
  flex: 1;
  min-width: 200px;
}

.body-input,
.headers-input,
.edit-body-input {
  width: 100%;
  padding: 8px;
  resize: vertical;
}

.edit-actions {
  display: flex;
  gap: 4px;
}

// ── Loading bar ───────────────────────────────────────────────────────────────
.redfish-logger-loading {
  padding: 3px 12px;
}

.loading-bar {
  height: 2px;
  border-radius: 1px;
  background: linear-gradient(90deg, $lg-gold 0%, $lg-blue 50%, $lg-gold 100%);
  background-size: 200% 100%;
  animation: lg-loading 1.5s ease-in-out infinite;
}

@keyframes lg-loading {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

// ── JSON tree links ───────────────────────────────────────────────────────────
::v-deep .url-link {
  color: $lg-link;
  text-decoration: none;
  border-bottom: 1px dashed rgba(176, 97, 26, 0.5);
  cursor: pointer;

  &:hover {
    color: $lg-red;
    border-bottom-style: solid;
  }
}
</style>
