import api, { getResponseCount } from '@/store/api';
import i18n from '@/i18n';
import store from '../GlobalStore';
import authentication from '@/store';

const UserManagementStore = {
  namespaced: true,
  state: {
    allUsers: [],
    accountRoles: [],
    accountLockoutDuration: null,
    accountLockoutThreshold: null,
    accountMinPasswordLength: null,
    accountMaxPasswordLength: null,
  },
  getters: {
    allUsers(state) {
      return state.allUsers;
    },
    accountRoles(state) {
      return state.accountRoles;
    },
    accountSettings(state) {
      return {
        lockoutDuration: state.accountLockoutDuration,
        lockoutThreshold: state.accountLockoutThreshold,
      };
    },
    accountPasswordRequirements(state) {
      return {
        minLength: state.accountMinPasswordLength,
        maxLength: state.accountMaxPasswordLength,
      };
    },
  },
  mutations: {
    setUsers(state, allUsers) {
      state.allUsers = allUsers;
    },
    setAccountRoles(state, accountRoles) {
      state.accountRoles = accountRoles;
    },
    setLockoutDuration(state, lockoutDuration) {
      state.accountLockoutDuration = lockoutDuration;
    },
    setLockoutThreshold(state, lockoutThreshold) {
      state.accountLockoutThreshold = lockoutThreshold;
    },
    setAccountMinPasswordLength(state, minPasswordLength) {
      state.accountMinPasswordLength = minPasswordLength;
    },
    setAccountMaxPasswordLength(state, maxPasswordLength) {
      state.accountMaxPasswordLength = maxPasswordLength;
    },
  },
  actions: {
    async getSessionsData() {
      return await api
        .get('/redfish/v1/SessionService/Sessions')
        .then((response) =>
          response.data.Members.map((sessionLogs) => sessionLogs['@odata.id']),
        )
        .then((sessionUris) =>
          api.all(sessionUris.map((sessionUri) => api.get(sessionUri))),
        )
        .then((sessionUris) => {
          const allSessionsData = sessionUris.map((sessionUri) => {
            return sessionUri.data;
          });
          return allSessionsData;
        })
        .catch((error) => {
          console.log('Client Session Data:', error);
        });
    },
    async terminateUserSessions({ dispatch }, username) {
      const allSessions = (await dispatch('getSessionsData')) || [];
      const sessionUris = allSessions
        .filter(
          (session) =>
            session?.UserName === username && Boolean(session?.['@odata.id']),
        )
        .map((session) => session['@odata.id']);

      if (!sessionUris.length) return;

      await api.all(
        sessionUris.map((sessionUri) =>
          api.delete(sessionUri).catch((error) => {
            console.log(`Failed to delete session ${sessionUri}:`, error);
            return error;
          }),
        ),
      );
    },
    async getUsers({ commit }) {
      return await api
        .get('/redfish/v1/AccountService/Accounts')
        .then((response) =>
          response.data.Members.map((user) => user['@odata.id']),
        )
        .then((userIds) => {
          // Only fetch rack-level accounts, skip node-scoped ones
          const users = userIds.filter(
            (uri) =>
              uri.startsWith('/redfish/v1/AccountService/Accounts/') ||
              uri.startsWith('/redfish/v1/AccountService/Accounts?'),
          );
          const userRequests = users.map((user) => {
            return api.get(user).catch((error) => {
              console.log(`Failed to fetch user ${user}: ${error}`);
              return null;
            });
          });
          return Promise.all(userRequests);
        })
        .then((users) => {
          const userData = users
            .filter((user) => user !== null)
            .map((user) => user.data);
          commit('setUsers', userData);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageUserManagement.toast.errorLoadUsers');
          throw new Error(message);
        });
    },
    getAccountSettings({ commit }) {
      api
        .get('/redfish/v1/AccountService')
        .then(({ data }) => {
          commit('setLockoutDuration', data.AccountLockoutDuration);
          commit('setLockoutThreshold', data.AccountLockoutThreshold);
          commit('setAccountMinPasswordLength', data.MinPasswordLength);
          commit('setAccountMaxPasswordLength', data.MaxPasswordLength);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t(
            'pageUserManagement.toast.errorLoadAccountSettings',
          );
          throw new Error(message);
        });
    },
    getAccountRoles({ commit }) {
      api
        .get('/redfish/v1/AccountService/Roles')
        .then(({ data: { Members = [] } = {} }) => {
          const roles = Members.map((role) => {
            return role['@odata.id'].split('/').pop();
          });
          commit('setAccountRoles', roles);
        })
        .catch((error) => console.log(error));
    },
    async createUser(
      { dispatch },
      {
        username,
        password,
        RoleId,
        status,
        PasswordChangeRequired,
        accountTypes,
        email,
        snmpUserEnable,
        encryption,
        algorithm,
        readWritePermission,
        channelPrivileges = [],
      },
    ) {
      const data = {
        UserName: username,
        Password: password,
        RoleId: RoleId,
        Enabled: status,
        PasswordChangeRequired: PasswordChangeRequired,
        AccountTypes: accountTypes || [],
        Oem: {
          Ami: {},
        },
      };

      // Add email if provided and not empty
      if (email && email.trim() !== '') {
        data.Oem.Ami.SMTP = {
          SMTPMailId: email,
        };
      }

      // Add SNMP settings
      if (snmpUserEnable === true) {
        data.Oem.Ami.SNMP = {
          Algorithm: algorithm,
          Encryption: encryption,
          Access: readWritePermission,
          SNMPAccessEnableStatus: snmpUserEnable,
        };
      } else if (snmpUserEnable === false) {
        data.Oem.Ami.SNMP = {
          SNMPAccessEnableStatus: snmpUserEnable,
        };
      }

      // Add channel privileges
      data.Oem.Ami.ChannelPrivileges = channelPrivileges.map(
        (channelPrivilege) => {
          return {
            ChannelId: channelPrivilege.ChannelId.ChannelId,
            ChannelPrivilege: channelPrivilege.ChannelPrivilege,
            ChannelAccess: channelPrivilege.ChannelAccess,
          };
        },
      );

      // Remove empty Oem if no extensions are used
      if (
        !email &&
        snmpUserEnable === undefined &&
        channelPrivileges.length === 0
      ) {
        delete data.Oem;
      }

      return await api
        .post('/redfish/v1/AccountService/Accounts', data)
        .then(() =>
          i18n.t('pageUserManagement.toast.successCreateUser', {
            username,
          }),
        )
        .catch(async (error) => {
          console.log(error);
          let temp = await dispatch('handleError', { error, username });
          throw new Error(temp);
        });
    },
    async updateUser(
      { dispatch },
      {
        originalUsername,
        username,
        password,
        RoleId,
        status,
        locked,
        PasswordChangeRequired,
        routerPath,
        accountTypes,
        email,
        snmpUserEnable,
        encryption,
        algorithm,
        readWritePermission,
        channelPrivileges = [],
        delayLogout = false,
      },
    ) {
      const data = {};
      const globalPrivilege = store.getters.userPrivilege(store.state);
      if (globalPrivilege === 'Administrator') {
        if (originalUsername === 'root' || originalUsername === 'admin') {
          if (password) {
            data.Password = password;
          }
          if (username) data.UserName = username;

          // Build Oem structure for root user
          const oemData = { Ami: {} };

          // Add email if provided and not empty
          if (email && email.trim() !== '') {
            oemData.Ami.SMTP = {
              SMTPMailId: email,
            };
          }

          // Add SNMP settings if provided
          if (snmpUserEnable === true) {
            if (
              snmpUserEnable !== undefined ||
              encryption !== undefined ||
              algorithm !== undefined ||
              readWritePermission !== undefined
            ) {
              oemData.Ami.SNMP = {
                Algorithm: algorithm,
                Encryption: encryption,
                Access: readWritePermission,
                SNMPAccessEnableStatus: snmpUserEnable,
              };
            }
          } else if (
            snmpUserEnable === false &&
            username !== 'root' &&
            username !== 'admin'
          ) {
            oemData.Ami.SNMP = {
              SNMPAccessEnableStatus: snmpUserEnable,
            };
          }

          // Only add Oem if there are extensions
          if (Object.keys(oemData.Ami).length > 0) {
            data.Oem = oemData;
          }
        } else {
          if (username) data.UserName = username;
          if (password) data.Password = password;
          if (RoleId) data.RoleId = RoleId;
          if (accountTypes !== undefined) data.AccountTypes = accountTypes;
          if (status !== undefined) data.Enabled = status;
          if (locked !== undefined) data.Locked = locked;
          if (PasswordChangeRequired !== undefined)
            data.PasswordChangeRequired = PasswordChangeRequired;

          // Build Oem structure for extensions
          const oemData = { Ami: {} };

          // Add email if provided and not empty
          if (email && email.trim() !== '') {
            oemData.Ami.SMTP = {
              SMTPMailId: email,
            };
          }

          // Add SNMP settings if provided
          if (snmpUserEnable === true) {
            if (
              snmpUserEnable !== undefined ||
              encryption !== undefined ||
              algorithm !== undefined ||
              readWritePermission !== undefined
            ) {
              oemData.Ami.SNMP = {
                Algorithm: algorithm,
                Encryption: encryption,
                Access: readWritePermission,
                SNMPAccessEnableStatus: snmpUserEnable,
              };
            }
          } else if (snmpUserEnable === false) {
            oemData.Ami.SNMP = {
              SNMPAccessEnableStatus: snmpUserEnable,
            };
          }

          // Add channel privileges if provided
          if (channelPrivileges.length > 0 && originalUsername !== 'root') {
            oemData.Ami.ChannelPrivileges = channelPrivileges.map(
              (channelPrivilege) => {
                return {
                  ChannelId: channelPrivilege.ChannelId.ChannelId,
                  ChannelPrivilege: channelPrivilege.ChannelPrivilege,
                  ChannelAccess: channelPrivilege.ChannelAccess,
                };
              },
            );
          }

          // Only add Oem if there are extensions
          if (Object.keys(oemData.Ami).length > 0) {
            data.Oem = oemData;
          }
        }
      } else if (
        globalPrivilege === 'Operator' ||
        globalPrivilege === 'ReadOnly'
      ) {
        if (password) data.Password = password;
      }
      return await api
        .patch(`/redfish/v1/AccountService/Accounts/${originalUsername}`, data)
        .then((response) => {
          const body = response?.data;
          const extendedInfo =
            body?.error?.['@Message.ExtendedInfo'] ??
            body?.['@Message.ExtendedInfo'];
          if (Array.isArray(extendedInfo) && extendedInfo.length > 0) {
            const syntheticError = { response: { data: body } };
            throw syntheticError;
          }
          const passwordChangeRequired = data.PasswordChangeRequired;
          const password = data.Password;
          if (
            originalUsername === store.getters.username(store.state) &&
            (passwordChangeRequired || password) &&
            !delayLogout
          ) {
            setTimeout(() => {
              authentication.dispatch('authentication/logout');
            }, 2000);
          } else {
            dispatch('getUsers');
          }
        })
        .then(() => {
          if (routerPath === '/change-password') {
            return i18n.t('pageUserManagement.toast.successPasswordChanged');
          } else {
            return i18n.t('pageUserManagement.toast.successUpdateUser', {
              username: originalUsername,
            });
          }
        })
        .catch(async (error) => {
          console.log(error);
          let temp = await dispatch('handleError', {
            error,
            originalUsername,
            routerPath,
          });
          throw new Error(temp);
        });
    },
    async deleteUser({ dispatch }, username) {
      return await dispatch('terminateUserSessions', username)
        .then(() =>
          api.delete(`/redfish/v1/AccountService/Accounts/${username}`),
        )
        .then(() => dispatch('getUsers'))
        .then(() =>
          i18n.t('pageUserManagement.toast.successDeleteUser', {
            username,
          }),
        )
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageUserManagement.toast.errorDeleteUser', {
            username,
          });
          throw new Error(message);
        });
    },
    async deleteUsers({ dispatch }, users) {
      const usernames = new Set(users.map(({ username }) => username));
      const allSessions = (await dispatch('getSessionsData')) || [];
      const sessionDeletePromises = allSessions
        .filter(
          (session) =>
            usernames.has(session?.UserName) && Boolean(session?.['@odata.id']),
        )
        .map((session) => {
          const sessionUri = session['@odata.id'];
          return api.delete(sessionUri).catch((error) => {
            console.log(`Failed to delete session ${sessionUri}:`, error);
            return error;
          });
        });

      if (sessionDeletePromises.length > 0) {
        await api.all(sessionDeletePromises);
      }

      const promises = users.map(({ username }) => {
        return api
          .delete(`/redfish/v1/AccountService/Accounts/${username}`)
          .catch((error) => {
            console.log(error);
            return error;
          });
      });
      return await api
        .all(promises)
        .then((response) => {
          dispatch('getUsers');
          return response;
        })
        .then(
          api.spread((...responses) => {
            const { successCount, errorCount } = getResponseCount(responses);
            let toastMessages = [];

            if (successCount) {
              const message = i18n.tc(
                'pageUserManagement.toast.successBatchDelete',
                successCount,
              );
              toastMessages.push({ type: 'success', message });
            }

            if (errorCount) {
              const message = i18n.tc(
                'pageUserManagement.toast.errorBatchDelete',
                errorCount,
              );
              toastMessages.push({ type: 'error', message });
            }

            return toastMessages;
          }),
        );
    },
    async enableUsers({ dispatch }, users) {
      const data = {
        Enabled: true,
      };
      const promises = users.map(({ username }) => {
        return api
          .patch(`/redfish/v1/AccountService/Accounts/${username}`, data)
          .catch((error) => {
            console.log(error);
            return error;
          });
      });
      return await api
        .all(promises)
        .then((response) => {
          dispatch('getUsers');
          return response;
        })
        .then(
          api.spread((...responses) => {
            const { successCount, errorCount } = getResponseCount(responses);
            let toastMessages = [];

            if (successCount) {
              const message = i18n.tc(
                'pageUserManagement.toast.successBatchEnable',
                successCount,
              );
              toastMessages.push({ type: 'success', message });
            }

            if (errorCount) {
              const message = i18n.tc(
                'pageUserManagement.toast.errorBatchEnable',
                errorCount,
              );
              toastMessages.push({ type: 'error', message });
            }

            return toastMessages;
          }),
        );
    },
    async disableUsers({ dispatch }, users) {
      const data = {
        Enabled: false,
      };
      const promises = users.map(({ username }) => {
        return api
          .patch(`/redfish/v1/AccountService/Accounts/${username}`, data)
          .catch((error) => {
            console.log(error);
            return error;
          });
      });
      return await api
        .all(promises)
        .then((response) => {
          dispatch('getUsers');
          return response;
        })
        .then(
          api.spread((...responses) => {
            const { successCount, errorCount } = getResponseCount(responses);
            let toastMessages = [];

            if (successCount) {
              const message = i18n.tc(
                'pageUserManagement.toast.successBatchDisable',
                successCount,
              );
              toastMessages.push({ type: 'success', message });
            }

            if (errorCount) {
              const message = i18n.tc(
                'pageUserManagement.toast.errorBatchDisable',
                errorCount,
              );
              toastMessages.push({ type: 'error', message });
            }

            return toastMessages;
          }),
        );
    },
    async saveAccountSettings(
      { dispatch },
      { lockoutThreshold, lockoutDuration },
    ) {
      const data = {};
      if (lockoutThreshold !== undefined) {
        data.AccountLockoutThreshold = lockoutThreshold;
      }
      if (lockoutDuration !== undefined) {
        data.AccountLockoutDuration = lockoutDuration;
      }

      return await api
        .patch('/redfish/v1/AccountService', data)
        //GET new settings to update view
        .then(() => dispatch('getAccountSettings'))
        .then(() => i18n.t('pageUserManagement.toast.successSaveSettings'))
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageUserManagement.toast.errorSaveSettings');
          throw new Error(message);
        });
    },
    async handleError(_, { error, username, originalUsername, routerPath }) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.error['@Message.ExtendedInfo']
      ) {
        const extendedInfo = error.response.data.error['@Message.ExtendedInfo'];
        if (Array.isArray(extendedInfo) && extendedInfo.length > 0) {
          const message = extendedInfo[0].Message;
          if (
            message &&
            message.replace(/'/g, '').includes('Password is not a format')
          ) {
            const errorMessage = i18n.t(
              'pageUserManagement.toast.errorInvalidPassword',
              {
                username,
                originalUsername,
              },
            );
            return errorMessage;
          }
          if (message && message.indexOf('Last password') !== -1) {
            const errorMessage = i18n.t(
              'pageUserManagement.toast.errorPasswordHistory',
              {
                username,
              },
            );
            return errorMessage;
          }
          if (message && message.indexOf('token corruption') !== -1) {
            const errorMessage = i18n.t(
              'pageUserManagement.toast.errorPasswordCorruption',
              {
                username,
              },
            );
            return errorMessage;
          }
        }
      }
      if (username && username !== undefined) {
        let errorMessage;

        if (
          error.response &&
          error.response.data &&
          error.response.data.error['@Message.ExtendedInfo']
        ) {
          const extendedInfo =
            error.response.data.error['@Message.ExtendedInfo'];
          for (let key in extendedInfo) {
            if (
              extendedInfo[key].Message &&
              extendedInfo[key].Message.includes('already exists')
            ) {
              errorMessage = i18n.t(
                'pageUserManagement.toast.errorAlreadyExistUser',
                {
                  username,
                },
              );
              break; // Stop the loop once the message is found
            }
          }
        }

        // If errorMessage is not set by the above logic, use the default errorCreateUser message.
        if (!errorMessage) {
          errorMessage = i18n.t('pageUserManagement.toast.errorCreateUser', {
            username,
          });
        }

        return errorMessage;
      }

      if (originalUsername && originalUsername != undefined) {
        if (routerPath === '/change-password') {
          const messageInfo =
            error.response?.data?.error['@Message.ExtendedInfo'];
          // Check if messageInfo is an array and has elements
          if (Array.isArray(messageInfo) && messageInfo.length > 0) {
            for (const info of messageInfo) {
              const message = info.Message;
              if (message && message.includes('Last password cannot be used')) {
                const errorMessage = i18n.t(
                  'pageUserManagement.toast.errorLastPasswordUsed',
                );
                return errorMessage;
              }
            }
          }
        } else {
          const errorMessage = i18n.t(
            'pageUserManagement.toast.errorUpdateUser',
            {
              username: originalUsername,
            },
          );
          return errorMessage;
        }
      }
    },
  },
};

export default UserManagementStore;
