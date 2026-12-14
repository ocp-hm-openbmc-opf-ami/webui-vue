import api from '@/store/api';
import i18n from '@/i18n';

const PfrInformationStore = {
  namespaced: true,
  state: {
    pfrInformation: {
      provisioningStatus: null,
      platformState: null,
      platformStateData: null,
      BIOSProvisioned: null,
      BMCProvisioned: null,
      cpldReleaseVersion: null,
      cpldSvn: null,
      pchActiveVersion: null,
      pchActiveSvn: null,
      bmcActiveVersion: null,
      bmcActiveSvn: null,
      pchRecoveryVersion: null,
      pchRecoverySvn: null,
      bmcRecoveryVersion: null,
      bmcRecoverySvn: null,
    },
  },
  getters: {
    pfrInformation: (state) => state.pfrInformation,
  },
  mutations: {
    setPfrInformation: (state, pfrInformation) =>
      (state.pfrInformation = pfrInformation),
  },
  actions: {
    async getPfrInformation({ commit }) {
      return await api
        .get('/redfish/v1/Systems')
        .then(({ data }) => {
          const systemUri = data?.Members?.[0]?.['@odata.id'];
          if (!systemUri) {
            throw new Error('No system instance found');
          }
          return api.get(systemUri);
        })
        .then(({ data }) => {
          const amiProvisioning = data?.Oem?.Ami?.FirmwareProvisioning || {};
          const openBmc = data?.Oem?.OpenBmc || data?.Oem?.OpenBMC || {};
          const openBmcProvisioning = openBmc.FirmwareProvisioning || {};
          const status = openBmcProvisioning.Status || {};
          commit('setPfrInformation', {
            provisioningStatus: openBmcProvisioning.ProvisioningStatus ?? null,
            platformState: status.PlatformState ?? null,
            platformStateData: status.Data ?? null,
            BIOSProvisioned: amiProvisioning.BIOSProvisioned ?? null,
            BMCProvisioned: amiProvisioning.BMCProvisioned ?? null,
            cpldReleaseVersion: amiProvisioning.CpldReleaseVersion ?? null,
            cpldSvn: amiProvisioning.CpldSVN ?? null,
            pchActiveVersion: amiProvisioning.PchActiveVersion ?? null,
            pchActiveSvn: amiProvisioning.PchActiveSVN ?? null,
            bmcActiveVersion: amiProvisioning.BmcActiveVersion ?? null,
            bmcActiveSvn: amiProvisioning.BmcActiveSVN ?? null,
            pchRecoveryVersion: amiProvisioning.PchRecoveryVersion ?? null,
            pchRecoverySvn: amiProvisioning.PchRecoverySVN ?? null,
            bmcRecoveryVersion: amiProvisioning.BmcRecoveryVersion ?? null,
            bmcRecoverySvn: amiProvisioning.BmcRecoverySVN ?? null,
          });
        })
        .catch((error) => {
          console.log('PFR information', error);
          throw new Error(i18n.t('pagePfrInformation.toast.errorLoadingData'));
        });
    },
  },
};

export default PfrInformationStore;
