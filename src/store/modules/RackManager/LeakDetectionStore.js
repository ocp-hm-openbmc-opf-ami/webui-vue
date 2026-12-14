// Placeholder: replaced by the Rack Manager product pack.
const LeakDetectionStore = {
  namespaced: true,
  state: {
    detectors: [],
    alertAcknowledged: false,
    leakPolicyAction: '',
    leakPolicyOrder: '',
  },
  getters: {
    criticalDetectors: (state) => state.detectors,
    showBanner: (state, getters) => getters.criticalDetectors.length > 0,
    showModal: (state, getters) =>
      getters.criticalDetectors.length > 0 && !state.alertAcknowledged,
    leakPolicyAction: (state) => state.leakPolicyAction,
    leakPolicyOrder: (state) => state.leakPolicyOrder,
  },
  mutations: {
    acknowledge(state) {
      state.alertAcknowledged = true;
    },
    clearAlert(state) {
      state.detectors = [];
      state.alertAcknowledged = false;
    },
  },
  actions: {
    startPolling() {},
    stopPolling() {},
  },
};

export default LeakDetectionStore;
