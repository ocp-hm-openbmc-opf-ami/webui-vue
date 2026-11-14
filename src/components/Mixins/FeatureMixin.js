// Shared utility for non-component JS files (router, navigation, etc.)
// Pass one or more VUE_APP_* env variable names - returns true only if ALL are enabled.
// Usage: isFeatureEnabled('VUE_APP_ONETREE_KVM_ENABLED', 'VUE_APP_ONETREE_POWER_ENABLED')
export const isFeatureEnabled = (...features) => {
  return features.every((feature) => process.env[feature] === 'true');
};

// Device name shown in the UI: 'CDU' when CDU is enabled, 'RACK' when RM is enabled, otherwise 'BMC'.
export const deviceName = isFeatureEnabled('VUE_APP_ONETREE_CDU_ENABLED')
  ? 'CDU'
  : isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
    ? 'RACK'
    : 'BMC';

// Mixin for Vue components - exposes isFeatureEnabled() as a method.
// Usage in template: v-if="isFeatureEnabled('VUE_APP_ONETREE_KVM_ENABLED', 'VUE_APP_ONETREE_POWER_ENABLED')"
const FeatureMixin = {
  computed: {
    deviceName() {
      return deviceName;
    },
  },
  methods: {
    isFeatureEnabled(...features) {
      return isFeatureEnabled(...features);
    },
  },
};

export default FeatureMixin;
