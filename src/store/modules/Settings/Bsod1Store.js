import api from '@/store/api';
import i18n from '@/i18n';

const Bsod1Store = {
  namespaced: true,
  state: {
    bsodImageData: null,
    bsodImageURI: null,
    managerInstance1: null,
  },
  getters: {
    bsodImageData: (state) => state.bsodImageData,
    bsodImageURI: (state) => state.bsodImageURI,
    managerInstance1: (state) => state.managerInstance1,
  },
  mutations: {
    SetBsodImageData: (state, bsodImageData) =>
      (state.bsodImageData = bsodImageData),
    SetBsodImageURI: (state, bsodImageURI) =>
      (state.bsodImageURI = bsodImageURI),
    SetManagerInstance1: (state, managerInstance1) =>
      (state.managerInstance1 = managerInstance1),
  },
  actions: {
    async getManagerInstance1({ commit, state }) {
      if (state.managerInstance1) return state.managerInstance1;

      return await api
        .get('/redfish/v1/Managers')
        .then((response) => {
          const members = response?.data?.Members || [];
          const managerUri =
            (members[1] && members[1]['@odata.id']) ||
            (members[0] && members[0]['@odata.id']) ||
            '';
          const managerInstance = managerUri ? managerUri.split('/').pop() : '';
          commit('SetManagerInstance1', managerInstance);
          return managerInstance;
        })
        .catch((error) => {
          console.log(error);
          commit('SetManagerInstance1', '');
          return '';
        });
    },
    async getBsodImage({ commit, dispatch }) {
      const managerInstance = await dispatch('getManagerInstance1');
      if (!managerInstance) {
        throw new Error(i18n.t('pageBsod.toast.errorGettingBsodApi'));
      }

      return await api
        .get(`/redfish/v1/Managers/${managerInstance}/Oem/Ami/Jpeg1`)
        .then(async (response) => {
          const imageURIData = response.data.ImageURI;
          const imageURI =
            typeof imageURIData === 'string'
              ? imageURIData
              : imageURIData?.['@odata.id'];
          if (imageURI === undefined || imageURI === null) {
            commit('SetBsodImageData', null);
            commit('SetBsodImageURI', null);
            return;
          }
          if (imageURI === 'Image File is not Created') {
            commit('SetBsodImageData', imageURI);
            commit('SetBsodImageURI', null);
            return;
          }
          if (
            typeof imageURI === 'string' &&
            imageURI.startsWith('/redfish/')
          ) {
            try {
              const imageResponse = await api.get(imageURI);
              commit('SetBsodImageData', imageResponse.data.Image);
              commit('SetBsodImageURI', imageURI);
            } catch (error) {
              console.log('Error fetching image from URI:', imageURI, error);
              commit('SetBsodImageData', 'Image File is not Created');
              commit('SetBsodImageURI', null);
              throw new Error(i18n.t('pageBsod.toast.errorGettingBsodApi'));
            }
          }
        });
    },
    async deleteBsodImage({ dispatch }) {
      const managerInstance = await dispatch('getManagerInstance1');
      if (!managerInstance) {
        throw new Error(i18n.t('pageBsod.toast.errorDeleteBsodImage'));
      }

      return await api
        .delete(`/redfish/v1/Managers/${managerInstance}/Oem/Ami/Jpeg1/Image`)
        .then(() => dispatch('getBsodImage'))
        .then(() => i18n.t('pageBsod.toast.successDeleteBsodImage'))
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageBsod.toast.errorDeleteBsodImage');
          throw new Error(message);
        });
    },
    async triggerBsodImage({ dispatch }) {
      const managerInstance = await dispatch('getManagerInstance1');
      if (!managerInstance) {
        throw new Error(i18n.t('pageBsod.toast.errorTriggerBsodImage'));
      }

      return await api
        .post(`/redfish/v1/Managers/${managerInstance}/Oem/Ami/Jpeg1`)
        .then(() => dispatch('getBsodImage'))
        .then(() => i18n.t('pageBsod.toast.successTriggerBsodImage'))
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageBsod.toast.errorTriggerBsodImage');
          throw new Error(message);
        });
    },
  },
};

export default Bsod1Store;
