import api from '@/store/api';
import i18n from '@/i18n';

const memoryCollectionEndpoint = '/redfish/v1/Systems/system/Memory';

const getValidValue = (value) => {
  return value === 0 || value === false ? value : value || '--';
};

const getMetricsUri = (memoryData) => {
  return (
    memoryData?.MemoryMetrics?.['@odata.id'] ||
    memoryData?.Metrics?.['@odata.id'] ||
    memoryData?.Oem?.Ami?.MemoryMetrics?.['@odata.id'] ||
    memoryData?.Oem?.AMI?.MemoryMetrics?.['@odata.id'] ||
    null
  );
};

const getDimmScore = (metricsData) => {
  return (
    metricsData?.Oem?.Ami?.MRT?.DimmScore ??
    metricsData?.Oem?.AMI?.MRT?.DimmScore ??
    '--'
  );
};

const mapMemoryModule = (memoryData, metricsData) => {
  const memoryLocation = memoryData?.MemoryLocation || {};

  return {
    id: getValidValue(memoryData?.Id),
    manufacturer: getValidValue(memoryData?.Manufacturer),
    deviceLocator: getValidValue(
      memoryData?.Location?.PartLocation?.ServiceLabel,
    ),
    socket: getValidValue(memoryLocation?.Socket),
    memoryController: getValidValue(memoryLocation?.MemoryController),
    channel: getValidValue(memoryLocation?.Channel),
    slot: getValidValue(memoryLocation?.Slot),
    dimmScore: getValidValue(getDimmScore(metricsData)),
  };
};

const MemoryResilienceTechnologyStore = {
  namespaced: true,
  state: {
    rows: [],
    isLoading: false,
  },
  getters: {
    getMemoryResilienceRows: (state) => state.rows,
    getIsMemoryResilienceLoading: (state) => state.isLoading,
  },
  mutations: {
    setMemoryResilienceRows: (state, rows) => (state.rows = rows),
    setMemoryResilienceLoading: (state, isLoading) =>
      (state.isLoading = isLoading),
  },
  actions: {
    async fetchMemoryResilienceData({ commit }) {
      const endpoint =
        process.env.VUE_APP_ONETREE_MRT_ENDPOINT || memoryCollectionEndpoint;

      commit('setMemoryResilienceLoading', true);

      try {
        const { data } = await api.get(endpoint);
        const members = data?.Members || [];

        if (!members.length) {
          commit('setMemoryResilienceRows', []);
          return [];
        }

        const memoryResults = await Promise.allSettled(
          members.map((member) => api.get(member['@odata.id'])),
        );

        // An empty table with no error would hide a total failure.
        if (memoryResults.every(({ status }) => status === 'rejected')) {
          throw memoryResults[0].reason;
        }

        const enabledMemoryModules = memoryResults
          .filter(({ status }) => status === 'fulfilled')
          .map(({ value }) => value.data)
          .filter((memoryData) => memoryData?.Status?.State === 'Enabled');

        const rows = await Promise.all(
          enabledMemoryModules.map(async (memoryData) => {
            const metricsUri = getMetricsUri(memoryData);
            let metricsData = null;

            if (metricsUri) {
              try {
                const { data } = await api.get(metricsUri);
                metricsData = data;
              } catch (error) {
                console.warn(
                  `Failed to load DIMM metrics from ${metricsUri}:`,
                  error,
                );
                metricsData = null;
              }
            }

            return mapMemoryModule(memoryData, metricsData);
          }),
        );

        commit('setMemoryResilienceRows', rows);
        return rows;
      } catch (error) {
        commit('setMemoryResilienceRows', []);
        console.error(
          'Failed to load Memory Resilience Technology data:',
          error,
        );
        throw new Error(
          i18n.t('pageMemoryResilienceTechnology.toast.errorLoad'),
        );
      } finally {
        commit('setMemoryResilienceLoading', false);
      }
    },
  },
};

export default MemoryResilienceTechnologyStore;
