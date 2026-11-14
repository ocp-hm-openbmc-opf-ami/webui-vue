<template>
  <div class="network-container" data-test-id="networkInterfaces-container">
    <!-- Network Interfaces Table Card -->
    <div
      class="network-table card"
      data-test-id="networkInterfaces-card-networkInterfacesInfo"
    >
      <div
        class="table-header"
        data-test-id="networkInterfaces-header-networkInterfacesInfo"
      >
        <div>
          <span
            class="table-title"
            data-test-id="networkInterfaces-title-networkInterfacesInfo"
          >
            <icon-info />
            {{
              $t('pageSystemInventory.networkInterfaces.networkInterfacesInfo')
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="networkInterfaces-table-networkInterfacesInfo"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="networkInterfacesFields"
          :items="networkInterfacesInfo"
          :empty-text="$t('global.table.emptyMessage')"
          class="network-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="networkInterfaces-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>

          <template #cell(interfaceEnabled)="{ item, index }">
            <status-icon
              :status="item.interfaceEnabled ? 'success' : 'secondary'"
              :data-test-id="`networkInterfaces-status-interfaceEnabled-${index}`"
            />
            <span
              :data-test-id="`networkInterfaces-value-interfaceEnabled-${index}`"
            >
              {{ formatBoolean(item.interfaceEnabled) }}
            </span>
          </template>

          <template #cell(state)="{ value, unformatted, index }">
            <status-icon
              v-if="unformatted && unformatted !== 'NA'"
              :status="getSystemStatus(unformatted)"
              :data-test-id="`networkInterfaces-status-state-${index}`"
            />
            <span :data-test-id="`networkInterfaces-value-state-${index}`">
              {{ value }}
            </span>
          </template>
        </b-table>
      </div>
    </div>
  </div>
</template>

<script>
import IconInfo from '@carbon/icons-vue/es/information/20';
import StatusIcon from '@/components/Global/StatusIcon';

export default {
  components: {
    IconInfo,
    StatusIcon,
  },
  data() {
    return {
      networkInterfacesFields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.networkInterfaces.id'),
          class: 'text-left',
          sortable: true,
        },
        {
          key: 'mACAddress',
          label: this.$t('pageSystemInventory.networkInterfaces.mACAddress'),
          class: 'text-left',
        },
        {
          key: 'interfaceEnabled',
          label: this.$t(
            'pageSystemInventory.networkInterfaces.interfaceEnabled',
          ),
          class: 'text-center',
        },
        {
          key: 'iPv4Addresses',
          label: this.$t('pageSystemInventory.networkInterfaces.iPv4Addresses'),
          class: 'text-left',
        },
        {
          key: 'hostName',
          label: this.$t('pageSystemInventory.networkInterfaces.hostName'),
          class: 'text-left',
        },
        {
          key: 'state',
          label: this.$t('pageSystemInventory.networkInterfaces.state'),
          class: 'text-center',
          formatter: this.convertState,
        },
      ],
    };
  },
  computed: {
    networkInterfacesInfo() {
      return this.$store.getters['SystemStore/basebordInfoNetworkinterfaces'];
    },
  },
  methods: {
    getSystemStatus(value) {
      if (!value || value === 'NA') return 'info';
      const v = value.toLowerCase();
      if (v === 'enabled') return 'success';
      if (v === 'unavailableoffline') return 'danger';
      if (
        [
          'disabled',
          'standbyoffline',
          'standbyspare',
          'absent',
          'quiesced',
        ].includes(v)
      )
        return 'warning';
      return 'info';
    },
    convertState(value) {
      if (value === null || value === undefined) return '';
      const valueType = typeof value;
      let status = value;
      switch (valueType) {
        case 'string':
          status = this.$t(`global.status.${value.toLowerCase()}`);
          break;
        case 'boolean':
          status = this.$t(`global.status.${String(value).toLowerCase()}`);
          break;
        default:
          return String(value);
      }
      if (status !== value) return status;
      else return value;
    },
    formatBoolean(value) {
      // Show Redfish boolean value as-is (true / false), NA otherwise
      if (value === true) return 'true';
      if (value === false) return 'false';
      return 'NA';
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
