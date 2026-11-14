import api from '@/store/api';
import i18n from '@/i18n';
import UtcDateTimeMixin from '@/components/Mixins/UtcDateTimeMixin';

const TaskStore = {
  namespaced: true,
  state: {
    taskData: [],
  },
  getters: {
    taskData: (state) => state.taskData,
  },
  mutations: {
    setTaskData: (state, taskData) => {
      state.taskData = taskData;
    },
  },
  actions: {
    async getTaskData({ commit }) {
      try {
        const { data: service } = await api.get('/redfish/v1/TaskService');
        // Tasks may be a single object or an array of collection refs
        const taskCollections = Array.isArray(service.Tasks)
          ? service.Tasks.map((t) => t['@odata.id'])
          : [service.Tasks['@odata.id']];

        const allTaskUris = [];
        await Promise.all(
          taskCollections.map(async (collectionUri) => {
            try {
              const { data } = await api.get(collectionUri);
              const members = data.Members || [];
              members.forEach((m) => allTaskUris.push(m['@odata.id']));
            } catch (e) {
              console.log('Error fetching task collection:', collectionUri, e);
            }
          }),
        );

        const taskResponses = await api.all(
          allTaskUris.map((uri) => api.get(uri)),
        );
        const taskData = taskResponses.map((list) => {
          return {
            Id: list.data.Id,
            Name: list.data.Name,
            StartTime: UtcDateTimeMixin.methods.createDateWithISOString(
              list.data.StartTime,
            ),
            EndTime:
              list.data.TaskState === 'New'
                ? 'NA'
                : UtcDateTimeMixin.methods.createDateWithISOString(
                    list.data.EndTime,
                  ),
            PercentComplete: list.data.PercentComplete,
            HttpOperation: list.data.Payload?.HttpOperation,
            TargetUri: list.data.Payload?.TargetUri,
            state: list.data.TaskState,
          };
        });
        commit('setTaskData', taskData);
      } catch (error) {
        console.log(error);
      }
    },
    async deleteTask({ dispatch }, Id) {
      return await api
        .delete(`/redfish/v1/TaskService/Tasks/${Id}`)
        .then(() => dispatch('getTaskData'))
        .then(() =>
          i18n.t('pageTask.toast.successfullyCancelledTask', {
            Id,
          }),
        )
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageTask.toast.errorCancellingTask', {
            Id,
          });
          throw new Error(message);
        });
    },
  },
};
export default TaskStore;
