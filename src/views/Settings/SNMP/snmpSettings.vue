<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div class="Snmp-header" data-test-id="snmpSettings-container-header">
      <div class="Snmp-header-content">
        <h1 data-test-id="snmpSettings-title-snmp">
          {{ $t('appPageTitle.snmp') }}
        </h1>
        <p
          class="header-description"
          data-test-id="snmpSettings-text-pageDescription"
        >
          {{ $t('pageSnmp.pageDescription') }}
        </p>
      </div>
    </div>
    <div v-if="!LicenseState(licenseName)">
      <b-alert
        show
        variant="warning"
        data-test-id="snmpSettings-alert-licenseExpired"
        >{{ $t('license.licenseExpired') }}
        <a
          href="#/settings/license"
          data-test-id="snmpSettings-link-licensePage"
          >{{ $t('license.licensePageLink') }}</a
        ></b-alert
      >
    </div>
    <div v-else>
      <license-expiry-alert :license-name="licenseName" />
      <b-card data-test-id="snmpSettings-card-snmpCommunity">
        <b-row class="snmp-action-row">
          <h2
            class="title-header"
            data-test-id="snmpSettings-title-snmpCommunity"
          >
            <icon-snmp-community-string class="mr-2 ml-2" />
            {{ $t('pageSnmp.snmpCommunity') }}
          </h2>
          <b-button
            data-test-id="snmpSettings-button-bvModal"
            variant="primary"
            class="ml-auto"
            :disabled="userPrivilege !== 'Administrator'"
            @click="$bvModal.show('modal-community-string')"
          >
            <icon-add />
            {{ $t('pageSnmp.addCommunityString') }}
          </b-button>
        </b-row>
        <snmpCommunityString />
      </b-card>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import LicensecheckMixin from '@/components/Mixins/LicensecheckMixin';
import { mapGetters } from 'vuex';

import BVToastMixin from '@/components/Mixins/BVToastMixin';
import snmpCommunityString from './snmpCommunityString.vue';
import LicenseExpiryAlert from '@/components/Global/LicenseExpiryAlert';
import IconSnmpCommunityString from '@carbon/icons-vue/es/security/20';
export default {
  name: 'SnmpSettings',
  components: {
    snmpCommunityString,
    LicenseExpiryAlert,
    IconSnmpCommunityString,
  },
  mixins: [LoadingBarMixin, LicensecheckMixin, BVToastMixin],
  data() {
    return {
      licenseName: 'SNMP',
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
  },
  created() {
    this.startLoader();
    Promise.all([
      this.$store.dispatch('snmp/getBmcUsers'),
      this.$store.dispatch('snmp/getSNMPProtocolStatus'),
    ]).finally(() => {
      this.endLoader();
    });
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
@import './snmpSettings.scss';
</style>
