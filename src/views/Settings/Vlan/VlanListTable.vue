<template>
  <div class="vlan-table-wrapper">
    <!-- VLAN Table Card -->
    <b-card
      class="vlan-card mb-4"
      :data-test-id="`vlanListTable-card-vlanConfiguration-${tabId}`"
    >
      <div class="vlan-card-header">
        <div
          class="vlan-card-title"
          :data-test-id="`vlanListTable-title-vlanConfiguration-${tabId}`"
        >
          <b-icon-diagram3 class="me-2" />
          {{ $t('pageVlan.vlanConfiguration') || 'VLAN Configuration' }}
        </div>
      </div>
      <div class="vlan-card-content p-0">
        <b-table
          :data-test-id="`vlanListTable-table-vlan-${tabId}`"
          responsive="md"
          hover
          :fields="tableFields"
          :items="form.tableItems"
          class="vlan-data-table mb-0"
          show-empty
          :empty-text="
            $t('pageVlan.noVlansConfigured') || 'No VLANs configured'
          "
          @row-clicked="onRowSelected($event)"
        >
          <template #cell(actions)="{ item, index }">
            <table-row-action
              v-for="(action, actionIndex) in item.actions"
              :key="actionIndex"
              :data-test-id="`vlanListTable-button-${action.value}Row-${tabId}-${index}`"
              :value="action.value"
              :title="action.title"
              :enabled="action.enabled"
              @click-table-action="deleteTableRow(index)"
            >
              <template #icon>
                <icon-trashcan
                  v-if="action.value === 'delete'"
                  :disabled="isButtonDisable"
                />
              </template>
            </table-row-action>
          </template>
        </b-table>
      </div>
    </b-card>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import TableRowAction from '@/components/Global/TableRowAction';
import { mapState } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'VlanListTable',
  components: { IconTrashcan, TableRowAction },
  mixins: [BVToastMixin, LoadingBarMixin],
  props: {
    tabId: {
      type: String,
      default: '',
    },
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      rowSelected: false,
      form: {
        tableItems: [],
      },
      actions: [
        {
          value: 'delete',
          title: this.$t('global.action.delete'),
        },
      ],
      tableFields: [
        {
          key: 'VirtualInterface',
          label: this.$t('pageVlan.table.virtualInterface'),
        },
        {
          key: 'VLANId',
          label: this.$t('pageVlan.table.id'),
        },
        {
          key: 'VLANPriority',
          label: this.$t('pageVlan.table.vlanPriority'),
        },
        { key: 'actions', label: '', tdClass: 'text-right' },
      ],
    };
  },
  computed: {
    ...mapState('vlan', ['vlanTableData']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return (
        this.userPrivilege === privilegesId.readOnly ||
        this.userPrivilege === privilegesId.operator
      );
    },
  },
  watch: {
    vlanTableData() {
      this.setVlanData();
    },
    // Watch for change in tab index
    tabId() {
      this.setVlanData();
    },
  },
  created() {
    this.setVlanData();
  },
  methods: {
    toggleFieldHelp() {
      this.$emit('toggle-help');
    },
    tabIdFn() {
      var tabId = '';
      if (this.tabId == '') {
        tabId = this.$store.getters['vlan/vlanAllData'][0].Id;
      } else {
        tabId = this.tabId;
      }
      return tabId;
    },
    setVlanData() {
      this.form.tableItems = [];
      this.vlanTableData.forEach((rowData) => {
        if (this.tabIdFn() == rowData.Id.split('_')[0]) {
          const tableRow = {
            VLANEnable: rowData.VLANEnable,
            VirtualInterface: rowData.Id,
            VLANId: rowData.VLANId,
            VLANPriority: rowData.VLANPriority,
            actions: [
              {
                value: 'delete',
                title: this.$t('pageVlan.table.deleteVlan'),
                enabled: this.userPrivilege !== privilegesId.readOnly,
              },
            ],
          };
          this.form.tableItems.push(tableRow);
        }
      });
      if (this.form.tableItems.length === 0) {
        this.form.tableItems.push({
          VLANEnable: null,
          VirtualInterface: '~',
          VLANId: '~',
          VLANPriority: '~',
          actions: [
            {
              value: '~',
              title: '~',
              enabled: false,
            },
          ],
        });
      }
      this.endLoader();
    },
    onRowSelected(rowData) {
      this.rowSelected = true;
      // Row selection logic can be added here if needed
      console.log('Selected row:', rowData);
    },
    deleteTableRow(index) {
      this.$bvModal
        .msgBoxConfirm(this.$tc('pageVlan.modal.confirmMessage'), {
          title: this.$tc('pageVlan.modal.confirmTitle'),
          okTitle: this.$t('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((deleteConfirmed) => {
          if (deleteConfirmed) {
            this.startLoader();
            const vlanInputData = {
              TabId: this.tabIdFn(),
              VirtualInterface: this.form.tableItems[index].VirtualInterface,
            };
            this.$store
              .dispatch('vlan/deleteVlan', vlanInputData)
              .then((message) => {
                this.$store.dispatch('vlan/getEthernetData');
                this.successToast(message);
              })
              .catch(({ message }) => {
                this.errorToast(message);
                this.endLoader();
              });
          }
        });
    },
  },
};
</script>
<style lang="scss" scoped>
@import './VlanSettings.scss';
</style>
