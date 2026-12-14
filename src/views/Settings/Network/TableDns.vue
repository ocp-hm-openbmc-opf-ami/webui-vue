<template>
  <div>
    <!-- DNS Configuration Actions -->
    <b-row class="mb-3">
      <b-col class="text-right">
        <b-button
          data-test-id="tableDns-button-initDnsModal"
          :disabled="interfaceId === 'hostusb0' || isButtonDisable"
          variant="primary"
          @click="initDnsModal()"
        >
          <icon-add />
          {{ $t('pageNetwork.table.addDnsAddress') }}
        </b-button>
        <b-icon-question-circle
          v-if="showFieldHelp"
          v-b-tooltip.hover.bottom
          data-test-id="tableDns-icon-staticDnsHelp"
          class="static-dns-help-icon ml-1 align-middle"
          :title="staticDnsHelp"
        />
      </b-col>
    </b-row>

    <!-- DNS Table -->
    <b-row>
      <b-col>
        <b-table
          data-test-id="tableDns-table-dnsStatic"
          responsive="md"
          hover
          :fields="dnsTableFields"
          :items="form.dnsStaticTableItems"
          :empty-text="$t('global.table.emptyMessage')"
          class="mb-0"
          show-empty
        >
          <template #cell(actions)="{ item, index }">
            <table-row-action
              v-for="(action, actionIndex) in item.actions"
              :key="actionIndex"
              :data-test-id="`tableDns-button-${action.value}Row-${index}`"
              :value="action.value"
              :title="action.title"
              :enabled="action.enabled"
              @click-table-action="onDnsTableAction(action, $event, index)"
            >
              <template #icon>
                <icon-edit v-if="action.value === 'edit'" />
                <icon-trashcan v-if="action.value === 'delete'" />
              </template>
            </table-row-action>
          </template>
        </b-table>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconEdit from '@carbon/icons-vue/es/edit/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import TableRowAction from '@/components/Global/TableRowAction';
import { mapState } from 'vuex';

export default {
  name: 'DNSTable',
  components: {
    IconAdd,
    IconEdit,
    IconTrashcan,
    TableRowAction,
  },
  mixins: [BVToastMixin],
  props: {
    tabIndex: {
      type: Number,
      default: 0,
    },
    isButtonDisable: {
      required: true,
      type: Boolean,
      default: false,
    },
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        dnsStaticTableItems: [],
      },
      actions: [
        {
          value: 'edit',
          title: this.$t('global.action.edit'),
        },
        {
          value: 'delete',
          title: this.$t('global.action.delete'),
        },
      ],
      dnsTableFields: [
        {
          key: 'address',
          label: this.$t('pageNetwork.table.ipAddress'),
        },
        { key: 'actions', label: '', tdClass: 'text-right' },
      ],
      interfaceId: this.$store.getters['network/selectedInterfaceId'],
    };
  },
  computed: {
    ...mapState('network', ['ethernetData', 'selectedInterfaceId']),
    staticDnsHelp() {
      return `${this.$t('pageNetwork.help.staticDnsHelp1')} ${this.$t(
        'pageNetwork.help.staticDnsHelp2',
      )}`;
    },
  },
  watch: {
    // Watch for change in tab index
    tabIndex() {
      this.getStaticDnsItems();
    },
    ethernetData() {
      this.getStaticDnsItems();
    },
    selectedInterfaceId: function (value) {
      this.interfaceId = value;
    },
  },
  created() {
    this.getStaticDnsItems();
  },
  methods: {
    getStaticDnsItems() {
      const index = this.tabIndex;
      const dns = this.ethernetData[index].StaticNameServers || [];
      this.form.dnsStaticTableItems = dns.map((server) => {
        return {
          address: server,
          actions: [
            {
              value: 'delete',
              title: this.$t('pageNetwork.table.deleteDns'),
            },
          ],
        };
      });
    },
    onDnsTableAction(action, $event, index) {
      if ($event === 'delete') {
        this.deleteDnsTableRow(index);
      }
    },
    deleteDnsTableRow(index) {
      this.form.dnsStaticTableItems.splice(index, 1);
      const newDnsArray = this.form.dnsStaticTableItems.map((dns) => {
        return dns.address;
      });
      this.$store
        .dispatch('network/editDnsAddress', newDnsArray)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message));
    },
    initDnsModal() {
      return this.$store
        .dispatch('network/refreshSelectedEthernetData')
        .then(() => {
          this.$bvModal.show('modal-dns');
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.static-dns-help-icon {
  color: #2d5c88;
}
</style>
