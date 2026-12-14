import IconDashboard from '@carbon/icons-vue/es/dashboard/16';
import IconTextLinkAnalysis from '@carbon/icons-vue/es/text-link--analysis/16';
import IconDataCheck from '@carbon/icons-vue/es/data--check/16';
import IconSettingsAdjust from '@carbon/icons-vue/es/settings--adjust/16';
import IconSettings from '@carbon/icons-vue/es/settings/16';
import IconSecurity from '@carbon/icons-vue/es/security/16';
import IconChevronUp from '@carbon/icons-vue/es/chevron--up/16';
import IconDataBase from '@carbon/icons-vue/es/data--base--alt/16';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';
const roles = {
  administrator: 'Administrator',
  operator: 'Operator',
  readonly: 'ReadOnly',
  noaccess: 'NoAccess',
};

const AppNavigationMixin = {
  components: {
    iconOverview: IconDashboard,
    iconLogs: IconTextLinkAnalysis,
    iconHealth: IconDataCheck,
    iconControl: IconSettingsAdjust,
    iconSettings: IconSettings,
    iconSecurityAndAccess: IconSecurity,
    iconExpand: IconChevronUp,
    iconResourceManagement: IconDataBase,
  },
  data() {
    return {
      navigationItems: [
        ...(isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
          ? [
              {
                id: 'overview',
                label: this.$t('appNavigation.overview'),
                icon: 'iconOverview',
                children: [
                  {
                    id: 'rack-overview',
                    label: this.$t('appNavigation.rackOverview'),
                    route: '/',
                  },
                  {
                    id: 'rack-inventory',
                    label: this.$t('appNavigation.rackInventory'),
                    route: '/rack-manager/rack-inventory',
                  },
                  {
                    id: 'rack-power-control',
                    label: this.$t('appNavigation.rackPowerControl'),
                    route: '/rack-manager/rack-power-control',
                  },
                ],
              },
            ]
          : [
              {
                id: 'overview',
                label: this.$t('appNavigation.overview'),
                route: '/',
                icon: 'iconOverview',
              },
            ]),
        {
          id: 'logs',
          label: this.$t('appNavigation.logs'),
          icon: 'iconLogs',
          children: [
            {
              id: 'event-logs',
              label: this.$t('appNavigation.eventLogs'),
              route: '/logs/event-logs',
            },
            {
              id: 'post-code-logs',
              label: this.$t('appNavigation.postCodeLogs'),
              route: '/logs/post-code-logs',
            },
          ],
        },
        {
          id: 'hardware-status',
          label: this.$t('appNavigation.hardwareStatus'),
          icon: 'iconHealth',
          children: [
            {
              id: 'inventory',
              label: this.$t('appNavigation.inventory'),
              route: '/hardware-status/inventory',
            },
            {
              id: 'sensors',
              label: this.$t('appNavigation.sensors'),
              route: '/hardware-status/sensors',
            },
          ],
        },
        {
          id: 'operations',
          label: this.$t('appNavigation.operations'),
          icon: 'iconControl',
          children: [
            {
              id: 'factory-reset',
              label: this.$t('appNavigation.factoryReset'),
              route: '/operations/factory-reset',
            },
            {
              id: 'kvm',
              label: this.$t('appNavigation.kvm'),
              route: '/operations/kvm',
            },
            // {
            //   id: 'factory-default',
            //   label: this.$t('appNavigation.factoryDefault'),
            //   route: '/operations/factory-default',
            // },
            {
              id: 'key-clear',
              label: this.$t('appNavigation.keyClear'),
              route: '/operations/key-clear',
            },
            {
              id: 'firmware',
              label: this.$t('appNavigation.firmware'),
              route: '/operations/firmware',
            },
            // {
            //   id: 'reboot-bmc',
            //   label: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
            //     ? this.$t('appNavigation.rebootPmc')
            //     : this.$t('appNavigation.rebootBmc'),
            //   route: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
            //     ? '/operations/reboot-pmc'
            //     : '/operations/reboot-bmc',
            // },
            {
              id: 'serial-over-lan',
              label: this.$t('appNavigation.serialOverLan'),
              route: '/operations/serial-over-lan',
            },
            {
              id: 'server-power-operations',
              label: this.$t('appNavigation.serverPowerOperations'),
              route: '/operations/server-power-operations',
            },
            {
              id: 'virtual-media',
              label: this.$t('appNavigation.virtualMedia'),
              route: '/operations/virtual-media',
              exclusiveToRoles: [roles.administrator],
            },
          ],
        },
        {
          id: 'settings',
          label: this.$t('appNavigation.settings'),
          icon: 'iconSettings',
          children: [
            {
              id: 'date-time',
              label: this.$t('appNavigation.dateTime'),
              route: '/settings/date-time',
            },
            {
              id: 'network',
              label: this.$t('pageNetwork.network'),
              route: '/settings/network',
            },
            // VLAN is now a tab inside Network Settings
            // {
            //   id: 'vlan',
            //   label: this.$t('appNavigation.vlan'),
            //   route: '/settings/vlan',
            // },
            {
              id: 'smtp',
              label: this.$t('appNavigation.smtpSettings'),
              route: '/settings/smtp',
            },
            {
              id: 'power-restore-policy',
              label: this.$t('appNavigation.powerRestorePolicy'),
              route: '/settings/power-restore-policy',
            },
          ],
        },
        {
          id: 'platform-event-filter',
          label: this.$t('appNavigation.pef'),
          icon: 'iconLogs',
          children: [
            {
              id: 'event-filter',
              label: this.$t('appNavigation.eventFilter'),
              route: '/pef/eventFilter',
            },
          ],
        },
        {
          id: 'security-and-access',
          label: this.$t('appNavigation.securityAndAccess'),
          icon: 'iconSecurityAndAccess',
          children: [
            {
              id: 'sessions',
              label: this.$t('appNavigation.sessions'),
              route: '/security-and-access/sessions',
            },
            {
              id: 'ldap',
              label: this.$t('appNavigation.ldap'),
              route: '/security-and-access/ldap',
            },
            {
              id: 'user-management',
              label: this.$t('appNavigation.userManagement'),
              route: '/security-and-access/user-management',
            },
            {
              id: 'policies',
              label: this.$t('appNavigation.policies'),
              route: '/security-and-access/policies',
            },
            {
              id: 'certificates',
              label: this.$t('appNavigation.certificates'),
              route: '/security-and-access/certificates',
            },
          ],
        },
        {
          id: 'resource-management',
          label: this.$t('appNavigation.resourceManagement'),
          icon: 'iconResourceManagement',
          children: [
            {
              id: 'power',
              label: this.$t('appNavigation.power'),
              route: '/resource-management/power',
            },
          ],
        },
      ],
    };
  },
};

export default AppNavigationMixin;
