import api, { getResponseCount } from '@/store/api';
import i18n from '@/i18n';
import UtcDateTimeMixin from '@/components/Mixins/UtcDateTimeMixin';

const PldmLogStore = {
  namespaced: true,
  state: {
    allLogs: [],
  },
  getters: {
    allLogs: (state) => state.allLogs,
  },
  mutations: {
    setAllLogs: (state, allLogs) => (state.allLogs = allLogs),
  },
  actions: {
    async getPldmLogData({ commit }) {
      return await api
        .get('/redfish/v1/Systems/system/LogServices/Pldm/Entries')
        .then(({ data: { Members = [] } = {} }) => {
          const pldmLogs = Members.map((log) => {
            const {
              Id,
              Severity,
              Created,
              EntryType,
              Message,
              Name,
              Modified,
              Resolved,
              AdditionalDataURI,
            } = log;
            const dateObj =
              UtcDateTimeMixin.methods.createDateWithISOString(Created);
            const modifiedDateObj =
              UtcDateTimeMixin.methods.createDateWithISOString(Modified);
            return {
              id: Id,
              severity:
                !Severity || Severity === 'NotApplicable' ? 'NA' : Severity,
              date: dateObj,
              type: EntryType,
              description: Message,
              name: Name,
              modifiedDate: modifiedDateObj,
              uri: log['@odata.id'],
              filterByStatus: Resolved ? 'Resolved' : 'Unresolved',
              status: Resolved, //true or false
              additionalDataUri: AdditionalDataURI,
            };
          });
          commit('setAllLogs', pldmLogs);
        })
        .catch((error) => {
          console.log('PLDM Log Data:', error);
        });
    },
    async deleteAllPldmLogs({ dispatch }, data) {
      return await api
        .post(
          '/redfish/v1/Systems/system/LogServices/Pldm/Actions/LogService.ClearLog',
        )
        .then(() => dispatch('getPldmLogData'))
        .then(() => i18n.tc('pagePldmLogs.toast.successDelete', data.length))
        .catch((error) => {
          console.log(error);
          throw new Error(
            i18n.tc('pagePldmLogs.toast.errorDelete', data.length),
          );
        });
    },
    async deletePldmLogs({ dispatch }, uris = []) {
      const promises = uris.map((uri) =>
        api.delete(uri).catch((error) => {
          console.log(error);
          return error;
        }),
      );
      return await api
        .all(promises)
        .then((response) => {
          dispatch('getPldmLogData');
          return response;
        })
        .then(
          api.spread((...responses) => {
            const { successCount, errorCount } = getResponseCount(responses);
            const toastMessages = [];

            if (successCount) {
              const message = i18n.tc(
                'pagePldmLogs.toast.successDelete',
                successCount,
              );
              toastMessages.push({ type: 'success', message });
            }

            if (errorCount) {
              const message = i18n.tc(
                'pagePldmLogs.toast.errorDelete',
                errorCount,
              );
              toastMessages.push({ type: 'error', message });
            }

            return toastMessages;
          }),
        );
    },
    async resolvePldmLogs({ dispatch }, logs) {
      const promises = logs.map((log) =>
        api.patch(log.uri, { Resolved: true }).catch((error) => {
          console.log(error);
          return error;
        }),
      );
      return await api
        .all(promises)
        .then((response) => {
          dispatch('getPldmLogData');
          return response;
        })
        .then(
          api.spread((...responses) => {
            const { successCount, errorCount } = getResponseCount(responses);
            const toastMessages = [];
            if (successCount) {
              const message = i18n.tc(
                'pagePldmLogs.toast.successResolveLogs',
                successCount,
              );
              toastMessages.push({ type: 'success', message });
            }
            if (errorCount) {
              const message = i18n.tc(
                'pagePldmLogs.toast.errorResolveLogs',
                errorCount,
              );
              toastMessages.push({ type: 'error', message });
            }
            return toastMessages;
          }),
        );
    },
    async unresolvePldmLogs({ dispatch }, logs) {
      const promises = logs.map((log) =>
        api.patch(log.uri, { Resolved: false }).catch((error) => {
          console.log(error);
          return error;
        }),
      );
      return await api
        .all(promises)
        .then((response) => {
          dispatch('getPldmLogData');
          return response;
        })
        .then(
          api.spread((...responses) => {
            const { successCount, errorCount } = getResponseCount(responses);
            const toastMessages = [];
            if (successCount) {
              const message = i18n.tc(
                'pagePldmLogs.toast.successUnresolveLogs',
                successCount,
              );
              toastMessages.push({ type: 'success', message });
            }
            if (errorCount) {
              const message = i18n.tc(
                'pagePldmLogs.toast.errorUnresolveLogs',
                errorCount,
              );
              toastMessages.push({ type: 'error', message });
            }
            return toastMessages;
          }),
        );
    },
    // Single log entry
    async updatePldmLogStatus({ dispatch }, log) {
      const updatedPldmLogStatus = log.status;
      return await api
        .patch(log.uri, { Resolved: updatedPldmLogStatus })
        .then(() => {
          dispatch('getPldmLogData');
        })
        .then(() => {
          if (log.status) {
            return i18n.tc('pagePldmLogs.toast.successResolveLogs', 1);
          } else {
            return i18n.tc('pagePldmLogs.toast.successUnresolveLogs', 1);
          }
        })
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pagePldmLogs.toast.errorLogStatusUpdate'));
        });
    },
    async downloadEntry(_, uri) {
      return await api
        .get(uri)
        .then((response) => {
          const blob = new Blob([JSON.stringify(response.data, null, 2)], {
            type: response.headers['content-type'],
          });
          return blob;
        })
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pagePldmLogs.toast.errorDownloadEventEntry'));
        });
    },
  },
};

export default PldmLogStore;
