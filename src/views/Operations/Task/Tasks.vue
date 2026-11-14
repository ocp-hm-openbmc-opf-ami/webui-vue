<template>
  <div class="page-container">
    <page-section data-test-id="tasks-section-tasks">
      <b-container fluid="xl">
        <div class="tasks-header" data-test-id="tasks-header-page">
          <div class="tasks-header-content">
            <h1 data-test-id="tasks-title-page">{{ $t('pageTask.title') }}</h1>
            <p
              class="header-description"
              data-test-id="tasks-text-pageDescription"
            >
              {{ $t('pageTask.description') }}
            </p>
          </div>
        </div>
        <b-row align-h="start">
          <b-col xl="12">
            <div class="tasks-card" data-test-id="tasks-card-tasks">
              <div class="tasks-card-header" data-test-id="tasks-header-table">
                <span data-test-id="tasks-title-table">
                  <icon-tasks class="icon" style="margin-right: 8px" />
                  {{ $t('pageTask.table.title') }}
                </span>
              </div>
              <div class="tasks-card-body">
                <div class="table-responsive">
                  <b-table
                    id="tasks-table"
                    show-empty
                    hover
                    :empty-text="$t('global.table.emptyMessage')"
                    class="mb-0 custom-table"
                    :fields="fields"
                    :items="tableItems"
                    :per-page="perPage"
                    :current-page="currentPage"
                    :sort-desc="true"
                    primary-key="Id"
                    striped
                    data-test-id="tasks-table-tasks"
                    ><!-- style-TargetUri column -->
                    <template #cell(TargetUri)="{ value, index }">
                      <p
                        style="overflow-wrap: anywhere"
                        :data-test-id="`tasks-cell-targetUri-${index}`"
                      >
                        {{ value }}
                      </p>
                    </template>
                    <!-- StartTime column -->
                    <template #cell(StartTime)="{ value, index }">
                      <p
                        class="mb-0"
                        :data-test-id="`tasks-cell-startDate-${index}`"
                      >
                        {{ value | formatDate }}
                      </p>
                      <p
                        class="mb-0"
                        :data-test-id="`tasks-cell-startTime-${index}`"
                      >
                        {{ value | formatTime }}
                      </p>
                    </template>
                    <!-- EndTime column -->
                    <template #cell(EndTime)="{ value, index }">
                      <p
                        v-if="value === 'NA'"
                        :data-test-id="`tasks-cell-endTimeNa-${index}`"
                      >
                        {{ value }}
                      </p>
                      <p
                        v-if="value !== 'NA'"
                        class="mb-0"
                        :data-test-id="`tasks-cell-endDate-${index}`"
                      >
                        {{ value | formatDate }}
                      </p>
                      <p
                        v-if="value !== 'NA'"
                        class="mb-0"
                        :data-test-id="`tasks-cell-endTime-${index}`"
                      >
                        {{ value | formatTime }}
                      </p>
                    </template>
                    <!-- table actions column -->
                    <template #cell(actions)="row">
                      <table-row-action
                        v-for="(action, index) in row.item.actions"
                        :key="index"
                        :value="action.value"
                        :title="action.title"
                        :enabled="action.enabled"
                        :data-test-id="`tasks-button-${action.value}Row-${row.index}`"
                        @click-table-action="onTableRowAction($event, row.item)"
                      >
                        <template #icon>
                          <b-button
                            v-if="action.value === 'cancel'"
                            class="btn-cancel-task"
                            variant="primary"
                            :data-test-id="`task-tableRowAction-cancel-${index}-${row.index}`"
                            :title="$t('pageTask.table.cancel')"
                          >
                            <span class="cancel-text">{{
                              $t('pageTask.table.cancel')
                            }}</span>
                          </b-button>
                          <label
                            v-if="action.value === 'completed'"
                            :data-test-id="`tasks-status-completed-${row.index}`"
                          >
                            <iconSuccess
                              v-if="action.value === 'completed'"
                              class="sucess-icon"
                          /></label>
                        </template>
                      </table-row-action>
                    </template>
                  </b-table>
                </div>
                <div
                  class="d-flex justify-content-between align-items-center table-footer px-3 py-2"
                >
                  <b-pagination
                    v-model="currentPage"
                    :total-rows="totalRows"
                    :per-page="perPage"
                    aria-controls="tasks-table"
                    size="sm"
                    class="mb-0 pagination-sm"
                    data-test-id="tasks-pagination"
                  >
                    <template #first-text>
                      <span data-test-id="tasks-pagination-firstPage"
                        >&laquo;</span
                      >
                    </template>
                    <template #prev-text>
                      <span data-test-id="tasks-pagination-prevPage"
                        >&lsaquo;</span
                      >
                    </template>
                    <template #page="{ page }">
                      <span :data-test-id="`tasks-pagination-page-${page}`">{{
                        page
                      }}</span>
                    </template>
                    <template #ellipsis-text>
                      <span data-test-id="tasks-pagination-ellipsis"
                        >&hellip;</span
                      >
                    </template>
                    <template #next-text>
                      <span data-test-id="tasks-pagination-nextPage"
                        >&rsaquo;</span
                      >
                    </template>
                    <template #last-text>
                      <span data-test-id="tasks-pagination-lastPage"
                        >&raquo;</span
                      >
                    </template>
                  </b-pagination>
                  <b-form-select
                    v-model="perPage"
                    data-test-id="tasks-select-perPage"
                    :options="pageOptions"
                    size="sm"
                    class="w-auto"
                  ></b-form-select>
                </div>
              </div>
            </div>
          </b-col>
        </b-row>
      </b-container>
    </page-section>
  </div>
</template>
<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import TableRowAction from '@/components/Global/TableRowAction';
import IconCheckmark from '@carbon/icons-vue/es/checkmark--filled/20';
import IconList from '@carbon/icons-vue/es/list--checked/20';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
export default {
  name: 'Tasks',
  components: {
    TableRowAction,
    iconSuccess: IconCheckmark,
    iconTasks: IconList,
  },
  mixins: [BVToastMixin, LoadingBarMixin],
  data() {
    return {
      perPage: 10,
      currentPage: 1,
      pageOptions: [5, 10, 15, 20],
      enabled: false,
      selectedRows: [],
      fields: [
        {
          key: 'Name',
          label: this.$t('pageTask.table.taskDescription'),
          sortable: true,
          tdClass: 'task-description-cell',
        },
        {
          key: 'PercentComplete',
          label: this.$t('pageTask.table.percentComplete'),
          sortable: true,
          class: 'text-center',
        },
        {
          key: 'HttpOperation',
          label: this.$t('pageTask.table.httpOperation'),
          sortable: true,
          class: 'text-center',
        },
        {
          key: 'TargetUri',
          label: this.$t('pageTask.table.targetUri'),
          sortable: true,
          tdClass: 'target-uri-cell',
        },
        {
          key: 'StartTime',
          label: this.$t('pageTask.table.startTime'),
          sortable: true,
          class: 'text-center',
        },
        {
          key: 'EndTime',
          label: this.$t('pageTask.table.endTime'),
          sortable: true,
          class: 'text-center',
        },
        {
          key: 'actions',
          label: this.$t('pageTask.table.action'),
          sortable: true,
        },
      ],
      actions: [
        {
          value: 'cancel',
          title: this.$t('global.action.cancel'),
        },
        {
          value: 'completed',
          title: this.$t('global.action.completed'),
        },
      ],
    };
  },
  computed: {
    totalRows() {
      return this.tableItems.length;
    },
    tableItems() {
      const taskData = this.$store.getters['task/taskData'];
      taskData.forEach((task) => {
        task.State = task.TaskState == 'New' ? 'Running' : task.TaskState;
        task.actions = this.tableAction(task.state);
      });
      return taskData;
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('task/getTaskData').finally(() => {
      this.endLoader();
    });
  },
  methods: {
    tableAction(state) {
      let action = [];
      action =
        state == 'New'
          ? [
              {
                value: 'cancel',
                title: this.$t('global.action.cancel'),
                enabled: true,
              },
            ]
          : [
              {
                value: 'completed',
                title: this.$t('pageTask.table.completed'),
                enabled: false,
              },
            ];
      return action;
    },
    onTableRowAction(action, item) {
      if (action === 'cancel')
        this.$bvModal
          .msgBoxConfirm(this.$t('pageTask.modal.cancelConfirmationMsg'), {
            title: this.$t('pageTask.modal.cancelConfirmationTitle'),
            okTitle: this.$t('global.action.yes'),
            cancelTitle: this.$t('global.action.no'),
          })
          .then((deleteConfirmed) => {
            if (deleteConfirmed) {
              this.startLoader();
              this.$store
                .dispatch('task/deleteTask', item.Id)
                .then((success) => this.successToast(success))
                .catch(({ message }) => this.errorToast(message))
                .finally(() => this.endLoader());
            }
          });
    },
  },
};
</script>
<style lang="scss" scoped>
@import './Tasks.scss';
</style>
