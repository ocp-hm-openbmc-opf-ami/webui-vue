<template>
  <b-alert
    :show="alertDays !== null"
    variant="warning"
    class="mb-3"
    dismissible
    :data-test-id="testId(`licenseExpiryAlert-banner-${licenseName}`)"
    >{{ $t('license.licenseExpiryWarning', { days: alertDays }) }}
    <a
      href="#/settings/license"
      :data-test-id="testId('licenseExpiryAlert-link-license')"
      >{{ $t('license.licensePageLink') }}</a
    ></b-alert
  >
</template>

<script>
import { parseLicenseAlertDays } from '@/utilities/LicenseAlert';
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  name: 'LicenseExpiryAlert',
  mixins: [DataTestIdMixin],
  props: {
    licenseName: {
      type: String,
      required: true,
    },
  },
  computed: {
    // Requires a parent page using LicensecheckMixin to populate
    // license/getLicenseData; alertDays stays null until then, so no banner shows.
    alertDays() {
      const licenseData = this.$store.getters['license/getLicenseData'];
      return parseLicenseAlertDays(
        licenseData?.data?.AlertMessage,
        this.licenseName,
      );
    },
  },
};
</script>
