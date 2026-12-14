import Axios from 'axios';
import { setupCache, buildWebStorage } from 'axios-cache-interceptor';
//Do not change store import.
//Exact match alias set to support
//dotenv customizations.
import store from '../store';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

Axios.defaults.headers.common['Accept'] = 'application/json';
Axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

const axiosInstance = Axios.create({
  withCredentials: true,
});

const REDFISH_LOGGER_ENABLED =
  process.env.VUE_APP_ENABLE_REDFISH_LOGGER === 'true';

const generateRequestId = () => {
  if (REDFISH_LOGGER_ENABLED) {
    store.commit('redfishLogger/incrementRequestIdCounter');
    const counter = store.state.redfishLogger.requestIdCounter;
    return `req-${Date.now()}-${counter}`;
  }
  return null;
};

const shouldLog = () =>
  REDFISH_LOGGER_ENABLED && store.getters['redfishLogger/shouldLog'];

axiosInstance.interceptors.request.use(
  (config) => {
    if (REDFISH_LOGGER_ENABLED) {
      const requestId = generateRequestId();
      config.requestId = requestId;

      if (shouldLog()) {
        let formattedData = config.data || config.params;
        if (formattedData instanceof FormData) {
          const jsonData = {};
          formattedData.forEach((value, key) => {
            if (value instanceof File) {
              jsonData[key] = {
                name: value.name,
                type: value.type,
                size: value.size,
              };
            } else {
              jsonData[key] = value;
            }
          });
          formattedData = jsonData;
        }

        store.commit('redfishLogger/addLogEntry', {
          type: 'request',
          id: requestId,
          url: config.url,
          method: config.method,
          data: formattedData,
          headers: config.headers,
          timestamp: new Date().toISOString(),
        });
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (shouldLog()) {
      store.commit('redfishLogger/addLogEntry', {
        type: 'response',
        id: response.config && response.config.requestId,
        url: response.config && response.config.url,
        method: response.config && response.config.method,
        status: response.status,
        data: response.data,
        headers: response.headers,
        timestamp: new Date().toISOString(),
      });
    }
    return response;
  },
  (error) => {
    const response = error.response;
    if (response && response.status && shouldLog()) {
      store.commit('redfishLogger/addLogEntry', {
        type: 'error',
        id: response.config && response.config.requestId,
        url: response.config && response.config.url,
        method: response.config && response.config.method,
        status: response.status,
        data: response.data,
        headers: response.headers,
        timestamp: new Date().toISOString(),
      });
    }
    return Promise.reject(error);
  },
);

const api = setupCache(axiosInstance, {
  debug: console.log,
  methods: ['get'],
  interpretHeader: false,
  etag: true,
  modifiedSince: false,
  staleIfError: false,
  ttl: 0,
  storage: buildWebStorage(localStorage, 'webui-vue-cache:'),
});

// RM node URIs carry <uuid>[-<instance>] as the 4th path segment (/redfish/v1/<Resource>/<uuid>...), or the 5th for Oem.
const UUID_SEGMENT = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/i;
const hasNodeUuid = (url = '') => {
  const path = url.split(/[?#]/)[0].replace(/^[a-z]+:\/\/[^/]+/i, '');
  const segments = path.split('/').filter(Boolean);
  // OEM URIs: /redfish/v1/Oem/<Vendor>/<uuid>/...
  const uuidIndex = segments[2] === 'Oem' ? 4 : 3;
  return UUID_SEGMENT.test(segments[uuidIndex] || '');
};

api.interceptors.response.use(undefined, (error) => {
  let response = error.response;

  // TODO: Provide user with a notification and way to keep system active
  const skipLogout =
    isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED') &&
    hasNodeUuid(response.config?.url);
  if (response.status == 401 && !skipLogout) {
    const isConsoleWindow = store.getters['kvm/getIsConsoleWindow'];
    if (isConsoleWindow) {
      isConsoleWindow.isconsolewindowOpen.close();
    }
    const isKvm1ConsoleWindow = store.getters['kvm/getIsKvm1ConsoleWindow'];
    if (isKvm1ConsoleWindow) {
      isKvm1ConsoleWindow.isKvm1consolewindowOpen.close();
    }
    if (response.config.url != '/login') {
      const isConsoleWindow = store.getters['kvm/getIsConsoleWindow'];
      if (isConsoleWindow && isConsoleWindow.isconsolewindowOpen) {
        try {
          isConsoleWindow.isconsolewindowOpen.close();
        } catch (e) {
          console.log('Could not close KVM console window:', e);
        }
      }
      if (window.isConsoleWindow && !window.isConsoleWindow.closed) {
        try {
          window.isConsoleWindow.postMessage(
            { type: 'SOL_LOGOUT' },
            window.location.origin,
          );
          window.isConsoleWindow.close();
        } catch (e) {
          console.log('Could not close SOL console window:', e);
        }
      }
      store.commit('authentication/setConsoleWindow', false);
      store.commit('authentication/logout');
    }
  }

  if (response.status == 403) {
    // Skip unauthorized toast for VirtualMedia slot APIs and CertificateLocations
    const url = response.config?.url || '';
    const suppressedUrls = [
      /\/redfish\/v1\/Systems\/system\d?\/VirtualMedia\/Slot_/,
      /\/redfish\/v1\/CertificateService\/CertificateLocations/,
    ];
    if (!suppressedUrls.some((pattern) => url.match(pattern))) {
      // Check if action is unauthorized.
      // Toast error message will appear on screen
      // when the action is unauthorized.
      store.commit('global/setUnauthorized');
    }
  }

  return Promise.reject(error);
});

export default {
  get(path) {
    return api.get(path, {
      cache: false,
      headers: {
        'Cache-Control': 'no-cache, no-store',
        Pragma: 'no-cache',
      },
    });
  },
  delete(path, payload) {
    return api.delete(path, payload);
  },
  post(path, payload, config) {
    return api.post(path, payload, config);
  },
  patch(path, payload) {
    return api.patch(path, payload);
  },
  put(path, payload) {
    return api.put(path, payload);
  },
  all(promises) {
    return Axios.all(promises);
  },
  spread(callback) {
    return Axios.spread(callback);
  },
  resetApiState() {
    if (REDFISH_LOGGER_ENABLED) {
      store.dispatch('redfishLogger/resetOnLogout');
    }
  },
};

export const getResponseCount = (responses) => {
  let successCount = 0;
  let errorCount = 0;

  responses.forEach((response) => {
    if (response instanceof Error) errorCount++;
    else successCount++;
  });

  return {
    successCount,
    errorCount,
  };
};
