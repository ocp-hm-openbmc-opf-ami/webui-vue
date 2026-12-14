import api from '@/store/api';
import i18n from '@/i18n';
import store from '@/store';

const VlanStore = {
  namespaced: true,
  state: {
    vlanTableData: [],
    vlanAllData: [],
  },
  getters: {
    vlanTableData: (state) => state.vlanTableData,
    vlanAllData: (state) => state.vlanAllData,
  },
  mutations: {
    setVlanTableData: (state, vlanData) => (state.vlanTableData = vlanData),
    setVlanAllData: (state, vlanData) => (state.vlanAllData = vlanData),
  },
  actions: {
    async getEthernetData({ commit }) {
      return await api
        .get(
          `/redfish/v1/Managers/${store.getters['global/managerInstance']}/EthernetInterfaces`,
        )
        .then((response) =>
          response.data.Members.map(
            (ethernetInterface) => ethernetInterface['@odata.id'],
          ),
        )
        .then((ethernetInterfaceIds) =>
          api.all(
            ethernetInterfaceIds.map((ethernetInterface) =>
              api.get(ethernetInterface),
            ),
          ),
        )
        .then((ethernetInterfaces) => {
          const vlanAllData = ethernetInterfaces
            .filter(function (ethernetInterface) {
              return ethernetInterface.data.InterfaceEnabled; // Only include enabled interfaces
            })
            .map(function (ethernetInterface) {
              return ethernetInterface.data;
            });
          commit('setVlanAllData', vlanAllData);
          const vlanTableData = [];
          ethernetInterfaces.map((ethernetInterface) => {
            if (ethernetInterface.data.VLAN) {
              const vlanData = ethernetInterface.data.VLAN;
              vlanData.Id = ethernetInterface.data['@odata.id'].split('/')[6];
              vlanTableData.push(vlanData);
            }
          });
          commit('setVlanTableData', vlanTableData);
        })
        .catch((error) => {
          console.log(error);
        });
    },
    async addVlan({ dispatch }, { VLANEnable, VLANId, VLANPriority, TabId }) {
      const data = {
        VLAN: {
          VLANEnable: VLANEnable,
          VLANId: VLANId,
          VLANPriority: VLANPriority,
        },
        Links: {
          RelatedInterfaces: [
            {
              '@odata.id': `/redfish/v1/Managers/${store.getters['global/managerInstance']}/EthernetInterfaces/${TabId}`,
            },
          ],
        },
      };
      return await api
        .post(
          `/redfish/v1/Managers/${store.getters['global/managerInstance']}/EthernetInterfaces`,
          data,
        )
        .then(() => dispatch('getEthernetData')) // vlan module
        .then(() => dispatch('network/getEthernetData', null, { root: true })) // Network page (already open)
        .then(() => i18n.tc('pageVlan.toast.successAddedVlan'))
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.tc('pageVlan.toast.errorAddedVlan'));
        });
    },
    async deleteVlan({ dispatch }, { VirtualInterface }) {
      return await api
        .delete(
          `/redfish/v1/Managers/${store.getters['global/managerInstance']}/EthernetInterfaces/${VirtualInterface}`,
        )
        .then(() => dispatch('getEthernetData')) // vlan module
        .then(() => dispatch('network/getEthernetData', null, { root: true })) // Network page (already open)
        .then(() => i18n.t('pageVlan.toast.successDeleteVlan'))
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageVlan.toast.errorDeleteVlan');
          throw new Error(message);
        });
    },
  },
};

export default VlanStore;
