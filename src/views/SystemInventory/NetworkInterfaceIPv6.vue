<template>
  <div class="network-container" data-test-id="networkInterfaceIPv6-container">
    <!-- Network IPv6 Interfaces Table Card -->
    <div
      class="network-table card"
      data-test-id="networkInterfaceIPv6-card-networkInterfaceIPv6Info"
    >
      <div
        class="table-header"
        data-test-id="networkInterfaceIPv6-header-networkInterfaceIPv6Info"
      >
        <div>
          <span
            class="table-title"
            data-test-id="networkInterfaceIPv6-title-networkInterfaceIPv6Info"
          >
            <icon-info />
            {{
              $t(
                'pageSystemInventory.networkInterfaceIPv6.networkInterfaceIPv6Info',
              )
            }}
          </span>
        </div>
      </div>
      <div class="table-scroll-wrapper">
        <b-table
          data-test-id="networkInterfaceIPv6-table-networkInterfaceIPv6Info"
          hover
          show-empty
          :busy="$store.getters['global/isLoadingCompleted']"
          :fields="networkInterfacesIpv6Fields"
          :items="networkinterfacesIpv6Info"
          :empty-text="$t('global.table.emptyMessage')"
          class="network-info-table"
        >
          <template #table-busy>
            <div
              class="text-center text-secondary my-2"
              data-test-id="networkInterfaceIPv6-text-tableBusy"
            >
              <b-spinner class="align-middle"></b-spinner>
              <strong>{{ $t('global.status.loading') }}</strong>
            </div>
          </template>
        </b-table>
      </div>
    </div>
  </div>
</template>

<script>
import IconInfo from '@carbon/icons-vue/es/information/20';

export default {
  components: {
    IconInfo,
  },
  data() {
    return {
      networkInterfacesIpv6Fields: [
        {
          key: 'id',
          label: this.$t('pageSystemInventory.networkInterfaceIPv6.id'),
        },
        {
          key: 'address',
          label: this.$t('pageSystemInventory.networkInterfaceIPv6.address'),
        },
        {
          key: 'prefixLength',
          label: this.$t(
            'pageSystemInventory.networkInterfaceIPv6.prefixLength',
          ),
        },
        {
          key: 'scope',
          label: this.$t(
            'pageSystemInventory.networkInterfaceIPv6.addressOrigin',
          ),
        },
      ],
    };
  },
  computed: {
    networkinterfacesIpv6Info() {
      return this.$store.getters[
        'SystemStore/basebordInfoNetworkInterfacesIpv6'
      ];
    },
  },
};
</script>

<style lang="scss" src="./SystemInventory.scss"></style>
