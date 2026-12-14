import api from '@/store/api';
import i18n from '@/i18n';
import store from '@/store/';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';

const isHardwareFirmwareTarget = (data) => data?.Status?.State === 'Enabled';

const FirmwareStore = {
  namespaced: true,
  state: {
    bmcFirmware: [],
    hostFirmware: [],
    bmcActiveFirmwareId: null,
    hostActiveFirmwareId: null,
    applyTime: null,
    httpPushUri: null,
    tftpAvailable: false,
    clearConfig: false,
    bmcBackupEnabled: false,
    bmcActiveEnabled: true,
    backupHttpBusyStatus: false,
    backupHttpPushUriTargetsValue: [],
    bmcDateTime: '',
    applyTimeSetValue: {},
    bmcActiveFeatureEnabled: true,
    imageName: '',
    httpPushUriOptions: {},
    gpuFirmwareinfo: [],
    fpgaFirmwareinfo: [],
    bmcRecoveryEnabled: false,
    inventryFirmwareData: [],
    firmwareInventory: [],
  },
  getters: {
    isTftpUploadAvailable: (state) => state.tftpAvailable,
    isSingleFileUploadEnabled: (state) => state.hostFirmware.length === 0,
    clearConfigState: (state) => state.clearConfig,
    activeBmcFirmware: (state) => {
      return state.bmcFirmware.find(
        (firmware) =>
          firmware.id === state.bmcActiveFirmwareId ||
          (isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
            firmware.id === 'bmc_active'),
      );
    },
    activeHostFirmware: (state) => {
      return state.hostFirmware.find(
        (firmware) => firmware.id === state.hostActiveFirmwareId,
      );
    },
    backupBmcFirmware: (state) => {
      return state.bmcFirmware.find((firmware) => firmware.id === 'bmc_bkup');
    },
    backupHostFirmware: (state) => {
      return state.hostFirmware.find(
        (firmware) => firmware.id !== state.hostActiveFirmwareId,
      );
    },
    bmcBackupEnabledStatus: (state) => state.bmcBackupEnabled,
    bmcActiveEnabledStatus: (state) => state.bmcActiveEnabled,
    httpBusyStatus: (state) => state.backupHttpBusyStatus,
    httpPushUriTargetsValue: (state) => state.backupHttpPushUriTargetsValue,
    getFirmwareBmcDateTime: (state) => state.bmcDateTime,
    getApplyTimeSetValue: (state) => state.applyTimeSetValue,
    getActiveFeatureEnabledStatus: (state) => state.bmcActiveFeatureEnabled,
    getImageName: (state) => state.imageName,
    getBmcActiveFirmwareId: (state) => state.bmcActiveFirmwareId,
    httpPushUriOptions: (state) => state.httpPushUriOptions,
    getGpuFirmwareinfo: (state) => state.gpuFirmwareinfo,
    getFpgaFirmwareinfo: (state) => state.fpgaFirmwareinfo,
    getBmcRecoveryEnabledStatus: (state) => state.bmcRecoveryEnabled,
    getInventryFirmwareData: (state) => state.inventryFirmwareData,
    firmwareInventory: (state) => state.firmwareInventory,
  },
  mutations: {
    setActiveBmcFirmwareId: (state, id) => (state.bmcActiveFirmwareId = id),
    setActiveHostFirmwareId: (state, id) => (state.hostActiveFirmwareId = id),
    setBmcFirmware: (state, firmware) => (state.bmcFirmware = firmware),
    setHostFirmware: (state, firmware) => (state.hostFirmware = firmware),
    setApplyTime: (state, applyTime) => (state.applyTime = applyTime),
    setHttpPushUri: (state, httpPushUri) => (state.httpPushUri = httpPushUri),
    setTftpUploadAvailable: (state, tftpAvailable) =>
      (state.tftpAvailable = tftpAvailable),
    setClearConfigState: (state, clearConfig) =>
      (state.clearConfig = clearConfig),
    setBmcBackupEnabled: (state, bmcBackupEnabled) =>
      (state.bmcBackupEnabled = bmcBackupEnabled),
    setActiveEnabled: (state, bmcActiveEnabled) =>
      (state.bmcActiveEnabled = bmcActiveEnabled),
    setHttpPushUriTargetsBusyStatus: (state, backupHttpBusyStatus) =>
      (state.backupHttpBusyStatus = backupHttpBusyStatus),
    setHttpPushUriTargetsValue: (state, backupHttpPushUriTargetsValue) =>
      (state.backupHttpPushUriTargetsValue = backupHttpPushUriTargetsValue),
    setFirmwareBmcDateTime: (state, bmcDateTime) =>
      (state.bmcDateTime = bmcDateTime),
    setApplyTimeSetValue: (state, applyTimeSetValue) =>
      (state.applyTimeSetValue = applyTimeSetValue),
    setBmcActiveFeatureEnabled: (state, bmcActiveFeatureEnabled) =>
      (state.bmcActiveFeatureEnabled = bmcActiveFeatureEnabled),
    setImageName: (state, imageName) => (state.imageName = imageName),
    setHttpPushUriOptions: (state, httpPushUriOptions) =>
      (state.httpPushUriOptions = httpPushUriOptions),
    setGpuFirmwareinfo: (state, gpuFirmwareinfo) =>
      (state.gpuFirmwareinfo = gpuFirmwareinfo),
    setFPGAFirmwareinfo: (state, fpgaFirmwareinfo) =>
      (state.fpgaFirmwareinfo = fpgaFirmwareinfo),
    setBmcRecoveryFeatureEnabled: (state, bmcRecoveryEnabled) =>
      (state.bmcRecoveryEnabled = bmcRecoveryEnabled),
    setInventryFirmwareData: (state, inventryFirmwareData) =>
      (state.inventryFirmwareData = inventryFirmwareData),
    setFirmwareInventory: (state, firmwareInventory) =>
      (state.firmwareInventory = firmwareInventory),
  },
  actions: {
    async getFirmwareInformation({ dispatch }) {
      dispatch('getActiveHostFirmware');
      dispatch('getActiveBmcFirmware');
      return await dispatch('getFirmwareInventory');
    },
    async getActiveBmcFirmware({ commit, dispatch }) {
      let managerInstance = store.getters['global/managerInstance'];
      if (!managerInstance) {
        await dispatch('global/getManagerinstance', null, {
          root: true,
        });
        managerInstance = store.getters['global/managerInstance'];
      }
      if (!managerInstance) {
        return;
      }
      return api
        .get('/redfish/v1/Managers/' + managerInstance)
        .then(({ data: { Links, DateTime } }) => {
          const id = Links?.ActiveSoftwareImage?.['@odata.id']
            ?.split('/')
            ?.pop();
          commit('setFirmwareBmcDateTime', DateTime);
          commit('setActiveBmcFirmwareId', id);
        })
        .catch((error) => console.log(error));
    },
    getActiveHostFirmware({ commit }) {
      return api
        .get('/redfish/v1/Systems/system/Bios')
        .then(({ data: { Links } }) => {
          const id = Links?.ActiveSoftwareImage?.['@odata.id']
            ?.split('/')
            ?.pop();
          commit('setActiveHostFirmwareId', id);
        })
        .catch((error) => console.log(error));
    },
    async getFirmwareInventory({ commit }) {
      const inventoryList = await api
        .get('/redfish/v1/UpdateService/FirmwareInventory')
        .then(({ data: { Members = [] } = {} }) =>
          Members.map((item) => api.get(item['@odata.id'])),
        )
        .catch((error) => console.log(error));
      let bmcBackupEnabled = false;
      let bmcActiveFeatureEnabled = false;
      let bmcRecoveryFeatureEnabled = false;
      await api
        .all(inventoryList)
        .then((response) => {
          const bmcFirmware = [];
          const hostFirmware = [];
          const fpgaFirmware = [];
          const gpgpuFirmware = [];
          const firmwareInventoryValues = [];
          const firmwareInventory = [];
          response.forEach(({ data }) => {
            if (isHardwareFirmwareTarget(data)) {
              firmwareInventoryValues.push(
                data?.['@odata.id']?.split('/')?.pop(),
              );
              commit('setInventryFirmwareData', firmwareInventoryValues);
            }
            const firmwareType = data?.RelatedItem?.[0]?.['@odata.id']
              ?.split('/')
              ?.pop();
            const item = {
              version: data?.Version,
              id: data?.Id,
              location: data?.['@odata.id'],
              status: data?.Status?.Health,
            };
            firmwareInventory.push({
              ...item,
              status: data?.Status?.HealthRollup || data?.Status?.Health,
              updateable: data?.Updateable,
            });
            // Check if bmc_active is available
            var fwDeviceName = data?.['@odata.id']?.split('/')?.pop();
            if (
              fwDeviceName === 'bmc_active' ||
              fwDeviceName === 'bios_active'
            ) {
              bmcActiveFeatureEnabled = true;
            }
            commit('setBmcActiveFeatureEnabled', bmcActiveFeatureEnabled);
            // Check if bmc_bkup is available
            if (
              data?.['@odata.id'] ===
              '/redfish/v1/UpdateService/FirmwareInventory/bmc_bkup'
            ) {
              bmcBackupEnabled = true;
            }
            commit('setBmcBackupEnabled', bmcBackupEnabled);

            if (
              fwDeviceName === 'bmc_recovery' ||
              fwDeviceName === 'bios_recovery'
            ) {
              bmcRecoveryFeatureEnabled = true;
            }
            commit('setBmcRecoveryFeatureEnabled', bmcRecoveryFeatureEnabled);
            if (firmwareType === 'bmc' || firmwareType === 'ps-scm') {
              bmcFirmware.push(item);
            } else if (firmwareType === 'Bios') {
              hostFirmware.push(item);
            }
            var deviceName = data?.['@odata.id'].split('/').pop();
            if (deviceName.includes('FW_GPU')) {
              gpgpuFirmware.push(data);
            }
            if (deviceName.includes('FW_FPGA')) {
              fpgaFirmware.push(data);
            }
          });
          commit('setGpuFirmwareinfo', gpgpuFirmware);
          commit('setFirmwareInventory', firmwareInventory);
          commit('setFPGAFirmwareinfo', fpgaFirmware);
          commit('setBmcFirmware', bmcFirmware);
          commit('setHostFirmware', hostFirmware);
        })
        .catch((error) => {
          console.log(error);
        });
    },
    async getBmcFirmwareInventory({ commit, dispatch }) {
      if (isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')) {
        return dispatch('getFirmwareInventory');
      }
      const members = await api
        .get('/redfish/v1/UpdateService/FirmwareInventory')
        .then(({ data: { Members = [] } = {} }) => Members)
        .catch((error) => console.log(error));
      if (!members) return;
      const bmcMembers = members.filter((item) =>
        item['@odata.id']?.split('/')?.pop()?.startsWith('bmc'),
      );
      if (!bmcMembers.length) return dispatch('getFirmwareInventory');
      return api
        .all(bmcMembers.map((item) => api.get(item['@odata.id'])))
        .then((responses) => {
          const bmcFirmware = responses
            .map(({ data }) => data)
            .filter((data) => {
              const type = data?.RelatedItem?.[0]?.['@odata.id']
                ?.split('/')
                ?.pop();
              return type === 'bmc' || type === 'ps-scm';
            })
            .map((data) => ({
              version: data?.Version,
              id: data?.Id,
              location: data?.['@odata.id'],
              status: data?.Status?.Health,
            }));
          commit('setBmcFirmware', bmcFirmware);
        })
        .catch((error) => console.log(error));
    },
    async getUpdateServiceSettings({ commit }) {
      return await api
        .get('/redfish/v1/UpdateService')
        .then(({ data }) => {
          const httpPushUriOption = data?.HttpPushUriOptions;
          const applyTime =
            data.HttpPushUriOptions?.HttpPushUriApplyTime?.ApplyTime;
          const allowableActions =
            data?.Actions?.['#UpdateService.SimpleUpdate']?.[
              'TransferProtocol@Redfish.AllowableValues'
            ];
          commit('setHttpPushUriOptions', httpPushUriOption);
          commit('setApplyTime', applyTime);
          commit('setClearConfigState', data.Oem.ApplyOptions.ClearConfig);
          const httpPushUri = data.HttpPushUri;
          commit('setHttpPushUri', httpPushUri);
          if (allowableActions?.includes('TFTP')) {
            commit('setTftpUploadAvailable', true);
          }
          let activeEnabledValue = true;
          if (
            data?.HttpPushUriTargets?.includes('bmc_active') ||
            data?.HttpPushUriTargets?.length <= 0
          ) {
            activeEnabledValue = false;
          }
          commit('setActiveEnabled', activeEnabledValue);
          commit(
            'setHttpPushUriTargetsBusyStatus',
            data?.HttpPushUriTargetsBusy,
          );
          commit('setHttpPushUriTargetsValue', data?.HttpPushUriTargets);

          const applyTimeFirmwareValue = {
            applyTimeMode:
              data.HttpPushUriOptions?.HttpPushUriApplyTime?.ApplyTime,
            endDateTime:
              data.HttpPushUriOptions?.HttpPushUriApplyTime
                ?.MaintenanceWindowStartTime,
            timeSlot:
              data.HttpPushUriOptions?.HttpPushUriApplyTime
                ?.MaintenanceWindowDurationInSeconds,
          };
          commit('setApplyTimeSetValue', applyTimeFirmwareValue);
        })
        .catch((error) => console.log(error));
    },
    async uploadFirmware({ state, commit }, { image, multiPartValue }) {
      const updateUri = multiPartValue
        ? '/redfish/v1/UpdateService/update-multipart'
        : state.httpPushUri;

      return await api
        .post(updateUri, image, {
          headers: multiPartValue
            ? { 'Content-Type': 'multipart/form-data' }
            : { 'Content-Type': 'application/octet-stream' },
        })
        .then((response) => {
          commit('setImageName', response?.data?.Oem?.ImageName);
          return response;
        })
        .catch((error) => {
          console.log(error);
          if (
            error.response &&
            error.response.data &&
            error.response.data.error[
              '@Message.ExtendedInfo'
            ][0].MessageId.includes('PropertyValueFormatError')
          ) {
            throw new Error(
              i18n.t('pageFirmware.toast.errorUpdateFirmwareMultipart'),
            );
          } else if (
            error.response &&
            error.response.data &&
            error.response.data.error[
              '@Message.ExtendedInfo'
            ][0].MessageId.includes('ResourceNotFound')
          ) {
            throw new Error(
              i18n.t(
                error.response.data.error['@Message.ExtendedInfo'][0].Message,
              ),
            );
          } else {
            throw new Error(i18n.t('pageFirmware.toast.errorUpdateFirmware'));
          }
        });
    },
    async uploadFirmwareTFTP(_, fileAddress) {
      const data = {
        TransferProtocol: 'TFTP',
        ImageURI: fileAddress,
      };
      return await api
        .post(
          '/redfish/v1/UpdateService/Actions/UpdateService.SimpleUpdate',
          data,
        )
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageFirmware.toast.errorUpdateFirmware'));
        });
    },
    async switchBmcFirmwareAndReboot({ getters }) {
      const backupLocation = getters.backupBmcFirmware.location;
      const data = {
        Links: {
          ActiveSoftwareImage: {
            '@odata.id': backupLocation,
          },
        },
      };
      return await api
        .patch(
          '/redfish/v1/Managers/' + store.getters['global/managerInstance'],
          data,
        )
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageFirmware.toast.errorSwitchImages'));
        });
    },
    async checkStatus(_, uri) {
      return await api
        .get(uri)
        .then((response) => {
          return response.data;
        })
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageFirmware.toast.errorUpdateFirmware'));
        });
    },
    async setFirmwarUpdateActive(_, data) {
      return await api
        .patch('/redfish/v1/UpdateService', data)
        .catch((error) => {
          console.log(error);
          if (
            (error.response &&
              error.response.data &&
              error.response.data.error[
                '@Message.ExtendedInfo'
              ][0].Message.includes("'HttpPushUriTargets' is invalid")) ||
            error.response.data.error[
              '@Message.ExtendedInfo'
            ][1].Message.includes("'HttpPushUriTargets' is invalid")
          ) {
            throw new Error(
              i18n.t('pageFirmware.toast.errorHttpPushUriTargets'),
            );
          } else {
            throw new Error(i18n.t('pageFirmware.toast.errorSwitchImages'));
          }
        });
    },
    async saveClearConfig({ commit }, clearStatus) {
      commit('setClearConfigState', clearStatus);
      const clearConfigStatus = {
        Oem: {
          ApplyOptions: {
            ClearConfig: clearStatus,
          },
        },
      };
      return await api
        .patch('/redfish/v1/UpdateService', clearConfigStatus)
        .then(() => {
          if (clearStatus) {
            return i18n.t('pageFirmware.toast.successEnabledClearConfig');
          } else {
            return i18n.t('pageFirmware.toast.successDisabledClearConfig');
          }
        })
        .catch((error) => {
          console.log(error);
          commit('setClearConfigState', !clearStatus);
          if (clearStatus) {
            throw new Error(
              i18n.t('pageFirmware.toast.errorEnabledClearConfig'),
            );
          } else {
            throw new Error(
              i18n.t('pageFirmware.toast.errorDisabledClearConfig'),
            );
          }
        });
    },
  },
};

export default FirmwareStore;
