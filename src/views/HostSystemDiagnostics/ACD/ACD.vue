<template>
  <b-container fluid="xl" class="acd-container">
    <!-- Header Card -->
    <div class="acd-header card" data-test-id="aCD-header-page">
      <div class="header-content">
        <div class="header-title-row">
          <page-title
            :description="$t('pageAutonomousCrashDump.pageDescription')"
          />
          <b-icon-question-circle
            v-b-tooltip.click
            :title="$t('pageAutonomousCrashDump.helpToggle')"
            class="help-toggle-icon ml-2"
            font-scale="1"
            data-test-id="aCD-icon-helpToggle"
            @click="showHelp = !showHelp"
          />
        </div>
      </div>
    </div>

    <!-- Crash Dump Files Table Card -->
    <div class="acd-table card" data-test-id="aCD-card-crashDumpFiles">
      <div class="table-header" data-test-id="aCD-header-crashDumpFiles">
        <div>
          <span class="table-title" data-test-id="aCD-title-crashDumpFiles">
            <icon-document />
            {{ $t('pageAutonomousCrashDump.crashDumpFiles') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageAutonomousCrashDump.help.crashDumpFilesInfo')"
              class="ml-1"
              data-test-id="aCD-icon-crashDumpFilesInfo"
            />
          </span>
        </div>
        <div class="header-actions">
          <!-- ACD Server Toggle -->
          <b-form-checkbox
            id="Acdswitch"
            v-model="Acdstate"
            data-test-id="aCD-checkbox-Acdswitch"
            class="acd-switch custom-control custom-switch"
            switch
            :disabled="polling === 'Running' || isButtonDisable"
            @change="changeAcdServer"
          >
            <span class="acd-switch-label" data-test-id="aCD-label-Acdswitch">
              {{ $t('pageAutonomousCrashDump.acd') }}
            </span>
          </b-form-checkbox>

          <b-button
            id="downloadlog"
            data-test-id="aCD-button-downloadlog"
            variant="secondary"
            class="header-btn secondary"
            :disabled="allConnections.length === 0"
            @click="downloadZipFile"
          >
            <icon-download />
            {{ $t('pageAutonomousCrashDump.action.download') }}
          </b-button>
          <b-button
            v-if="Hidebuttons && polling != 'Running'"
            id="toolbtn"
            data-test-id="aCD-button-toolbtn"
            variant="primary"
            class="header-btn primary"
            :disabled="isButtonDisable"
            @click="createCrashDump"
          >
            <icon-add />
            {{ $t('pageAutonomousCrashDump.action.generate') }}
          </b-button>
        </div>
      </div>

      <!-- Configuration Content -->
      <div class="config-content">
        <!-- Generation Status -->
        <div
          v-if="polling === 'Running' || Hidebuttons === false"
          class="config-row"
          data-test-id="aCD-section-generationStatus"
        >
          <dl>
            <dt
              class="d-flex align-items-center"
              data-test-id="aCD-label-generationStatus"
            >
              {{ $t('pageAutonomousCrashDump.generationStatus') }}:
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageAutonomousCrashDump.help.generationStatusInfo')"
                class="ml-1"
                data-test-id="aCD-icon-generationStatusInfo"
              />
            </dt>
            <dd data-test-id="aCD-value-generationStatus">
              <div class="d-flex align-items-center">
                <loader></loader>
              </div>
            </dd>
          </dl>
        </div>
      </div>

      <b-table
        id="table-AutonomousCrashDump"
        ref="table"
        responsive="md"
        no-select-on-click
        hover
        show-empty
        :busy="isBusy"
        :fields="fields"
        :items="allConnections"
        :empty-text="emptyTableText"
        class="acd-files-table"
        data-test-id="aCD-table-crashDumpFiles"
        @row-selected="onRowSelected($event, allConnections.length)"
      >
        <template #cell(date)="{ value, index }">
          <span class="mb-0" :data-test-id="`aCD-cell-date-${index}`">{{
            value | formatDate
          }}</span>
          <span class="mb-0 pl-1" :data-test-id="`aCD-cell-time-${index}`">{{
            value | formatTime
          }}</span>
        </template>
        <template #cell(actions)="row">
          <div class="ml-3">
            <table-row-action
              v-for="(action, index) in row.item.actions"
              :key="index"
              :value="action.value"
              :title="action.title"
              :row-data="row.item"
              :data-test-id="`aCD-button-${action.value}Row-${row.index}`"
              @click-table-action="onTableRowAction($event, row.item)"
              ><template #icon>
                <icon-view
                  v-if="action.value === 'view'"
                  :data-test-id="`AutonomousCrashDump-tableRowAction-view-${index}-${row.index}`"
                  @click="onClickView(row.item)"
                />
              </template>
            </table-row-action>
          </div>
        </template>
      </b-table>
    </div>

    <modal-view :title="filename" :data="data"></modal-view>
  </b-container>
</template>

<script>
import PageTitle from '@/components/Global/PageTitle';
import TableRowAction from '@/components/Global/TableRowAction';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconView from '@carbon/icons-vue/es/view/20';
import IconDocument from '@carbon/icons-vue/es/document/20';
import ModalView from './AcdModalview.vue';
import Loader from '@/components/Global/Loader';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';
import { mapState } from 'vuex';
import IconDownload from '@carbon/icons-vue/es/document--download/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
export default {
  components: {
    PageTitle,
    TableRowAction,
    IconView,
    IconAdd,
    IconDocument,
    ModalView,
    Loader,
    IconDownload,
  },
  mixins: [LoadingBarMixin, BVToastMixin],
  beforeRouteLeave(to, from, next) {
    // Hide loader if the user navigates to another page
    // before request is fulfilled.
    this.hideLoader();
    next();
  },
  data() {
    return {
      isBusy: true,
      filename: '',
      polling: null,
      Hidebuttons: true,
      showHelp: false,
      emptyTableText: this.$t('global.table.emptyMessage'),
      data: {},
      allCrashDumpFiles: [],
      fields: [
        {
          key: 'Sino',
          label: this.$t('pageAutonomousCrashDump.table.sino'),
        },
        {
          key: 'filename',
          label: this.$t('pageAutonomousCrashDump.table.fileName'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'date',
          label: this.$t('pageAutonomousCrashDump.table.fileInformation'),
          tdClass: 'text-nowrap',
        },
        {
          key: 'actions',
          label: '',
          tdClass: 'text-right text-nowrap',
        },
      ],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    allConnections() {
      return this.$store.getters['acd/allCrashDump'].map((log) => {
        return {
          ...log,
          actions: [
            {
              value: 'view',
              title: this.$t('pageAutonomousCrashDump.action.view'),
            },
          ],
        };
      });
    },
    ...mapState('acd', ['allCrashDump', 'TaskState']),
    Acdstate: {
      get() {
        return this.$store.getters['acd/ACDEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
  },
  watch: {
    allCrashDump: function (value) {
      if (value.length !== 0) {
        this.allCrashDumpFiles = value;
      }
    },
    TaskState: function (value) {
      this.polling = value;
    },
    polling(newPolling) {
      if (newPolling === 'Running') {
        this.emptyTableText = this.$t(
          'pageAutonomousCrashDump.action.logInProgress',
        );
      } else {
        this.emptyTableText = this.$t('global.table.emptyMessage');
      }
    },
  },
  created() {
    this.startLoader();
    this.polling = this.TaskState;
    Promise.all([this.$store.dispatch('acd/getAcdServerStatus')]).finally(() =>
      this.endLoader(),
    );
    this.isBusy = false;
    const pollingFromLocalStorage = localStorage.getItem('polling');
    if (pollingFromLocalStorage !== null) {
      this.$store.dispatch('acd/checkStatus', pollingFromLocalStorage);
      this.checkStatus(pollingFromLocalStorage);
    }
  },
  methods: {
    createCrashDump() {
      this.$bvModal
        .msgBoxConfirm(
          this.$tc('pageAutonomousCrashDump.modal.confirmMessage'),
          {
            title: this.$tc('pageAutonomousCrashDump.modal.confirmTitle'),
            okTitle: this.$t('global.action.ok'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'cancel',
          },
        )
        .then((createCrashDump) => {
          if (createCrashDump) {
            this.Hidebuttons = false;
            this.$store
              .dispatch('acd/createCrashDump')
              .then((data) => {
                this.checkStatus(data);
              })
              .catch(({ message }) => {
                this.errorToast(message);
                if (message) {
                  this.Hidebuttons = true;
                  localStorage.removeItem('polling');
                }
              });
          }
        });
    },
    onTableRowAction(action) {
      switch (action) {
        case 'view':
          break;
        default:
          break;
      }
    },
    async downloadZipFile() {
      this.startLoader();
      let zip = new JSZip();
      let promises = [];
      for (let i = 0; i < this.allCrashDumpFiles.length; i++) {
        let filename = this.allCrashDumpFiles[i].filename;
        let url = this.allCrashDumpFiles[i].urls;
        let promise = this.$store
          .dispatch('acd/getRawJsonData', url)
          .then((rawData) => {
            zip.file(filename, rawData);
          })
          .catch((error) => {
            console.error(`Error downloading ${filename}:`, error);
            zip.file(
              filename,
              JSON.stringify({ error: error.message }, null, 2),
            );
          });
        promises.push(promise);
      }
      await Promise.all(promises);
      this.endLoader();
      let blob = await zip.generateAsync({ type: 'blob' });
      const filename = 'allCrashDumpFiles.zip';
      saveAs(blob, filename);
    },
    changeAcdServer(state) {
      this.startLoader();
      this.$store
        .dispatch('acd/saveAcdServerStatus', state ? true : false)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    checkStatus(data) {
      var interval = setInterval(() => {
        this.Hidebuttons = false;
        this.$store.dispatch('acd/checkStatus', data).then((success) => {
          if (success) {
            this.successToast(success);
            this.Hidebuttons = true;
            localStorage.removeItem('polling');
            clearInterval(interval);
          }
        });
      }, 10000);
    },
    initModalView() {
      this.$bvModal.show('modal-view');
    },
    onClickView(row) {
      this.startLoader();
      this.$store
        .dispatch('acd/getJsonData', row.urls)
        .then((response) => {
          this.filename = row.filename;
          this.data = response;
        })
        .finally(() => {
          this.initModalView(row);
          this.endLoader();
        });
    },
  },
};
</script>

<style lang="scss" src="./acd.scss"></style>
