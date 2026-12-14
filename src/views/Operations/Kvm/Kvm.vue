<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div class="Kvm-header" data-test-id="kvm-container-header">
      <div class="Kvm-header-content">
        <div class="d-flex align-items-center">
          <h1 data-test-id="kvm-title-page">{{ $t('appNavigation.kvm') }}</h1>
        </div>
        <p class="header-description" data-test-id="kvm-text-pageDescription">
          {{ $t('pageKvm.pageDescription') }}
        </p>
      </div>
    </div>
    <div v-if="isKvmDisabled">
      <b-alert
        show
        variant="warning"
        data-test-id="kvm-banner-kvmAccessRestricted"
        >{{ $t('pageKvm.kvmAccessRestricted') }}</b-alert
      >
    </div>
    <div v-if="!LicenseState(licenseName)">
      <b-alert show variant="warning" data-test-id="kvm-banner-licenseExpired"
        >{{ $t('license.licenseExpired') }}
        <a href="#/settings/license" data-test-id="kvm-link-licensePage">{{
          $t('license.licensePageLink')
        }}</a></b-alert
      >
    </div>
    <div v-else>
      <license-expiry-alert :license-name="licenseName" />
      <div v-if="!kvmServiceEnabledAccess">
        <b-alert
          show
          variant="warning"
          data-test-id="kvm-banner-disabledKVMService"
          >{{ $t('pageKvm.disabledKVMService') }}</b-alert
        >
      </div>
      <div v-else-if="!isKvmDisabled" class="terminal-container">
        <kvm-console :is-full-window="true" />
      </div>
    </div>
  </b-container>
</template>

<script>
import KvmConsole from './KvmConsole';
import { mapState, mapGetters } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import LicenseExpiryAlert from '@/components/Global/LicenseExpiryAlert';
import LicensecheckMixin from '@/components/Mixins/LicensecheckMixin';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';

export default {
  name: 'Kvm',
  components: { LicenseExpiryAlert, KvmConsole },
  mixins: [LicensecheckMixin, LoadingBarMixin],
  data() {
    return {
      loading,
      licenseName: 'KVM',
    };
  },
  computed: {
    ...mapState('global', ['kvmServiceEnabledAccess']),
    ...mapGetters('global', ['userPrivilege']),
    isKvmDisabled() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('global/getSystemInfo');
    this.$store.dispatch('kvm/getData').finally(() => this.endLoader());
  },
};
</script>

<style lang="scss" scoped>
@import './Kvm.scss';
</style>
