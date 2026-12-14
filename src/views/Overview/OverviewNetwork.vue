<template>
  <overview-card
    v-if="network"
    :title="$t('pageOverview.networkInformation')"
    :to="`/settings/network`"
  >
    <template #icon>
      <icon-network />
    </template>
    <div class="mt-3">
      <dl class="overview-section-dl">
        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewNetwork-label-hostName"
          >
            {{ $t('pageOverview.hostName') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.hostNameHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewNetwork-icon-helpHostName"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewNetwork-value-hostName"
          >
            {{ dataFormatter(network.hostname) }}
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewNetwork-label-linkStatus"
          >
            {{ $t('pageOverview.linkStatus') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.linkStatusHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewNetwork-icon-helpLinkStatus"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewNetwork-value-linkStatus"
          >
            {{ dataFormatter(network.linkStatus) }}
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewNetwork-label-ipv4"
          >
            {{ $t('pageOverview.ipv4') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.ipv4Help')"
              class="ml-1 align-middle"
              data-test-id="overviewNetwork-icon-helpIpv4"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewNetwork-value-ipv4"
          >
            {{ dataFormatter(network.staticAddress) }}
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewNetwork-label-dhcp"
          >
            {{ $t('pageOverview.dhcp') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.dhcpHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewNetwork-icon-helpDhcp"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewNetwork-value-dhcp"
          >
            {{
              dataFormatter(
                network.dhcpAddress.length !== 0
                  ? network.dhcpAddress[0].Address
                  : null,
              )
            }}
          </dd>
        </div>
      </dl>
    </div>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';

export default {
  name: 'Network',
  components: {
    OverviewCard,
    IconNetwork,
  },
  mixins: [DataFormatterMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    network() {
      var networkData;
      var globalNetwork = this.$store.getters['network/globalNetworkSettings'];
      if (globalNetwork.length) {
        this.$store.getters['network/globalNetworkSettings'].forEach(
          (network) => {
            if (network.id == 'eth0') {
              networkData = network;
            }
          },
        );
      }
      return networkData;
    },
  },
  created() {
    this.$store.dispatch('network/getEthernetData').finally(() => {
      this.$root.$emit('overview-network-complete');
    });
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
