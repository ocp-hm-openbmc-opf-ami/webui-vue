<template>
  <b-container fluid="xl">
    <!-- Header Section -->
    <div class="Kvm-header" data-test-id="kvm1-container-header">
      <div class="Kvm-header-content">
        <div class="d-flex align-items-center">
          <h1 data-test-id="kvm1-title-page">{{ $t('appPageTitle.kvm1') }}</h1>
        </div>
        <p class="header-description" data-test-id="kvm1-text-pageDescription">
          {{ $t('pageKvm1.pageDescription') }}
        </p>
      </div>
    </div>

    <div v-if="isKvmDisabled">
      <b-alert
        show
        variant="warning"
        data-test-id="kvm1-banner-kvmAccessRestricted"
        >{{ $t('pageKvm.kvmAccessRestricted') }}</b-alert
      >
    </div>
    <div v-if="!LicenseState(licenseName)">
      <b-alert show variant="warning" data-test-id="kvm1-banner-licenseExpired">
        {{ $t('license.licenseExpired') }}
        <a href="#/settings/license" data-test-id="kvm1-link-licensePage">{{
          $t('license.licensePageLink')
        }}</a>
      </b-alert>
    </div>
    <div v-else>
      <license-expiry-alert :license-name="licenseName" />
      <div v-if="!kvmServiceEnabledAccess">
        <b-alert
          show
          variant="warning"
          data-test-id="kvm1-banner-disabledKVM1Service"
          >{{ $t('pageKvm1.disabledKVM1Service') }}</b-alert
        >
      </div>
      <div v-else-if="!isKvmDisabled" class="terminal-container">
        <kvm1-console :is-full-window="true" />
      </div>
    </div>
  </b-container>
</template>

<script>
import Kvm1Console from './Kvm1Console';
import { mapState } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import LicenseExpiryAlert from '@/components/Global/LicenseExpiryAlert';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LicensecheckMixin from '@/components/Mixins/LicensecheckMixin';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import { mapGetters } from 'vuex';

export default {
  name: 'Kvm1',
  components: { LicenseExpiryAlert, Kvm1Console },
  mixins: [LicensecheckMixin, LoadingBarMixin, BVToastMixin],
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
    const dualKvmEnabeled = '/redfish/v1/Systems/system1';
    this.$store.dispatch('global/getSystemInfo', dualKvmEnabeled);
    this.$store.dispatch('kvm1/getData').finally(() => this.endLoader());
  },
};
</script>

<style lang="scss" scoped>
@import './Kvm1.scss';
</style>
