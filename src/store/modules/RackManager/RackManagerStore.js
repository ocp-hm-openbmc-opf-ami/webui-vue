// Placeholder: replaced by the Rack Manager product pack.
const RackManagerStore = {
  namespaced: true,
  state: {
    nodeDetailsCache: {},
  },
  getters: {
    nodeDetailsCache: (state) => state.nodeDetailsCache,
  },
  mutations: {
    clearNodeDetailsCache(state) {
      state.nodeDetailsCache = {};
    },
  },
  actions: {},
};

export default RackManagerStore;
