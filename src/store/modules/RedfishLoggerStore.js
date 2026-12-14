/**
 * RedfishLoggerStore - Vuex module for Redfish API logging
 */

const MAX_LOG_ENTRIES = 500;

const SENSITIVE_HEADERS = [
  'authorization',
  'x-auth-token',
  'x-xsrf-token',
  'xsrf-token',
  'cookie',
  'set-cookie',
  'x-csrf-token',
  'csrf-token',
];

const SENSITIVE_KEY_RE =
  /pass(word|phrase|wd)|token|secret|private_?key|^certificate(string)?$|^csr(string)?$|^(auth|encryption|api)_?key$|^user_?name$|^session(id|key)?$|^cookie$|^authorization$/i;

const FILTERED = '[FILTERED]';

const isPlainObject = (value) =>
  Object.prototype.toString.call(value) === '[object Object]';

// Booleans/numbers under sensitive keys (e.g. MinPasswordLength) are settings, not secrets.
const isMaskableValue = (value) =>
  value !== null &&
  value !== undefined &&
  typeof value !== 'boolean' &&
  typeof value !== 'number';

const maskDeep = (value) => {
  if (Array.isArray(value)) return value.map(maskDeep);
  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, val]) => [
        key,
        SENSITIVE_KEY_RE.test(key) && isMaskableValue(val)
          ? FILTERED
          : maskDeep(val),
      ]),
    );
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        return JSON.stringify(maskDeep(JSON.parse(trimmed)));
      } catch (e) {
        return value;
      }
    }
  }
  return value;
};

const filterSensitiveHeaders = (headers, logSensitive = false) => {
  if (!headers) return headers;
  if (logSensitive) return headers;

  const filtered = {};
  for (const [key, value] of Object.entries(headers)) {
    if (SENSITIVE_HEADERS.includes(key.toLowerCase())) {
      filtered[key] = '[FILTERED]';
    } else {
      filtered[key] = value;
    }
  }
  return filtered;
};

const filterSensitiveBody = (data, logSensitive = false) => {
  if (!data || logSensitive) return data;
  return maskDeep(data);
};

const RedfishLoggerStore = {
  namespaced: true,
  state: {
    featureEnabled: process.env.VUE_APP_ENABLE_REDFISH_LOGGER === 'true',
    loggingEnabled: false,
    loggerVisible: false,
    loggerMinimized: false,
    logSensitiveHeaders: false,
    apiLogs: [],
    requestCount: 0,
    responseCount: 0,
    requestIdCounter: 0,
  },
  getters: {
    isFeatureEnabled: (state) => state.featureEnabled,
    isLoggingEnabled: (state) => state.loggingEnabled,
    isLoggerVisible: (state) => state.loggerVisible,
    isLoggerMinimized: (state) => state.loggerMinimized,
    logSensitiveHeaders: (state) => state.logSensitiveHeaders,
    apiLogs: (state) => state.apiLogs,
    requestCount: (state) => state.requestCount,
    responseCount: (state) => state.responseCount,
    shouldLog: (state) => state.featureEnabled && state.loggingEnabled,
    groupedLogs: (state) => {
      const groups = {};
      for (const log of state.apiLogs) {
        if (!log.id) continue;
        if (!groups[log.id]) {
          groups[log.id] = {
            id: log.id,
            request: null,
            response: null,
            timestamp: log.timestamp,
          };
        }
        if (log.type === 'request') {
          groups[log.id].request = log;
          groups[log.id].timestamp = log.timestamp;
        } else if (log.type === 'response' || log.type === 'error') {
          groups[log.id].response = log;
        }
      }
      return Object.values(groups).sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp),
      );
    },
  },
  mutations: {
    setLoggingEnabled(state, enabled) {
      state.loggingEnabled = enabled;
    },
    setLoggerVisible(state, visible) {
      state.loggerVisible = visible;
    },
    setLoggerMinimized(state, minimized) {
      state.loggerMinimized = minimized;
    },
    setLogSensitiveHeaders(state, log) {
      state.logSensitiveHeaders = log;
    },
    addLogEntry(state, logEntry) {
      if (logEntry.headers) {
        logEntry.headers = filterSensitiveHeaders(
          logEntry.headers,
          state.logSensitiveHeaders,
        );
      }
      if (logEntry.data) {
        logEntry.data = filterSensitiveBody(
          logEntry.data,
          state.logSensitiveHeaders,
        );
      }

      state.apiLogs.push(logEntry);
      if (state.apiLogs.length > MAX_LOG_ENTRIES) {
        state.apiLogs = state.apiLogs.slice(-MAX_LOG_ENTRIES);
      }

      if (logEntry.type === 'request') {
        state.requestCount++;
      } else {
        state.responseCount++;
      }
    },
    clearLogs(state) {
      state.apiLogs = [];
      state.requestCount = 0;
      state.responseCount = 0;
    },
    incrementRequestIdCounter(state) {
      state.requestIdCounter++;
    },
    resetState(state) {
      state.loggingEnabled = false;
      state.loggerVisible = false;
      state.loggerMinimized = false;
      state.logSensitiveHeaders = false;
      state.apiLogs = [];
      state.requestCount = 0;
      state.responseCount = 0;
      state.requestIdCounter = 0;
    },
  },
  actions: {
    enableLogging({ commit, state }) {
      commit('setLoggingEnabled', true);
      if (!state.loggerVisible) {
        commit('setLoggerVisible', true);
      }
    },
    disableLogging({ commit }) {
      commit('setLoggingEnabled', false);
      commit('setLoggerVisible', false);
    },
    toggleLogging({ dispatch, state }) {
      if (state.loggingEnabled) {
        dispatch('disableLogging');
      } else {
        dispatch('enableLogging');
      }
    },
    showLogger({ commit }) {
      commit('setLoggerVisible', true);
      commit('setLoggerMinimized', false);
    },
    hideLogger({ commit }) {
      commit('setLoggerVisible', false);
    },
    minimizeLogger({ commit }) {
      commit('setLoggerMinimized', true);
    },
    expandLogger({ commit }) {
      commit('setLoggerMinimized', false);
    },
    toggleMinimized({ commit, state }) {
      commit('setLoggerMinimized', !state.loggerMinimized);
    },
    toggleLogSensitiveHeaders({ commit, state }) {
      commit('setLogSensitiveHeaders', !state.logSensitiveHeaders);
    },
    clearAllLogs({ commit }) {
      commit('clearLogs');
    },
    resetOnLogout({ commit }) {
      commit('resetState');
    },
  },
};

export default RedfishLoggerStore;
