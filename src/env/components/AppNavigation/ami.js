import IconDashboard from '@carbon/icons-vue/es/dashboard/16';
import IconTextLinkAnalysis from '@carbon/icons-vue/es/text-link--analysis/16';
import IconDataCheck from '@carbon/icons-vue/es/data--check/16';
import IconSettingsAdjust from '@carbon/icons-vue/es/settings--adjust/16';
import IconSettings from '@carbon/icons-vue/es/settings/16';
import IconSecurity from '@carbon/icons-vue/es/security/16';
import IconChevronUp from '@carbon/icons-vue/es/chevron--up/16';
import IconDataBase from '@carbon/icons-vue/es/data--base--alt/16';
import IconNic from '@carbon/icons-vue/es/network--2/16';
import IconObjectStorage from '@carbon/icons-vue/es/object-storage/16';
import IconHostSystemDiagnostics from '@carbon/icons-vue/es/laptop/16';
import IconStorageRequest from '@carbon/icons-vue/es/storage-request/16';
import IconTask from '@carbon/icons-vue/es/task/16';
import Iconchip from '@carbon/icons-vue/es/chip/16';
import IconInformation from '@carbon/icons-vue/es/information/16';
import IconPower from '@carbon/icons-vue/es/power/16';
import IconTemperature from '@carbon/icons-vue/es/temperature/16';
import IconListBulleted from '@carbon/icons-vue/es/list--bulleted/16';
import IconSearchLocate from '@carbon/icons-vue/es/search--locate/16';
import IconFirmware from '@carbon/icons-vue/es/update-now/16';
import RuntimeConfig from '@/utilities/RuntimeConfig';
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
    iconNic: IconNic,
    iconObjectStorage: IconObjectStorage,
    iconHostSystemDiagnostics: IconHostSystemDiagnostics,
    iconStorageRequest: IconStorageRequest,
    iconTask: IconTask,
    iconChip: Iconchip,
    iconInformation: IconInformation,
    iconPower: IconPower,
    iconCdu: IconTemperature,
    iconRackInventory: IconListBulleted,
    iconNodeDiscovery: IconSearchLocate,
    iconFirmware: IconFirmware,
  },
  data() {
    return this.renderNavigationItems();
  },
  methods: {
    renderNavigationItems() {
      let navigationItemsList = {};
      navigationItemsList.navigationItems = [
        {
          id: 'overview',
          label: this.$t('appNavigation.overview'),
          route: '/',
          icon: 'iconOverview',
        },
        {
          id: 'logs',
          label: this.$t('appNavigation.logs'),
          icon: 'iconLogs',
          children: [],
        },
        {
          id: 'hardware-status',
          label: this.$t('appNavigation.hardwareStatus'),
          icon: 'iconHealth',
          children: [],
        },
        {
          id: 'operations',
          label: this.$t('appNavigation.operations'),
          icon: 'iconControl',
          children: [
            // {
            //   id: 'factory-default',
            //   label: this.$t('appNavigation.factoryDefault'),
            //   route: '/operations/factory-default',
            // },
            // {
            //   id: 'preserve-configuration',
            //   label: this.$t('appNavigation.preserveConfiguration'),
            //   route: '/operations/preserve-configuration',
            // },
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
              id: 'task',
              label: this.$t('appNavigation.tasks'),
              icon: 'iconTask',
              route: '/operations/tasks',
            },
            ...(isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
              ? []
              : [
                  {
                    id: 'firmware',
                    label: this.$t(
                      'pageAdapter.modal.firmwareUpdateConfirmationTitle',
                    ),
                    route: '/operations/firmware',
                  },
                ]),
          ],
        },
        {
          id: 'settings',
          label: this.$t('appNavigation.settings'),
          icon: 'iconSettings',
          children: [
            {
              id: 'pam',
              label: this.$t('appNavigation.pam'),
              route: '/settings/pam',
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
            {
              id: 'alert-policy',
              label: this.$t('appNavigation.alertPolicy'),
              route: '/pef/alert-policy',
            },
            {
              id: 'lan-destinations',
              label: this.$t('appNavigation.lanDestinations'),
              route: '/pef/lan-destinations',
            },
          ],
        },
        {
          id: 'security-and-access',
          label: this.$t('appNavigation.securityAndAccess'),
          icon: 'iconSecurityAndAccess',
          children: [
            {
              id: 'certificates',
              label: this.$t('appNavigation.certificates'),
              route: '/security-and-access/certificates',
            },
            {
              id: 'ldap',
              label: this.$t('appNavigation.externalUsers'),
              route: '/security-and-access/ldap',
            },
            {
              id: 'user-management',
              label: this.$t('appNavigation.userManagement'),
              route: '/security-and-access/user-management',
            },
            ...(!isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
            !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
              ? [
                  {
                    id: 'policies',
                    label: this.$t('appNavigation.policies'),
                    route: '/security-and-access/policies',
                  },
                ]
              : []),
          ],
        },
      ];
      if (
        isFeatureEnabled('VUE_APP_ONETREE_INTEL_PFR_ENABLED') ||
        isFeatureEnabled('VUE_APP_ONETREE_AMI_PFR_ENABLED')
      ) {
        navigationItemsList.navigationItems[3].children.push({
          id: 'pfr-information',
          label: this.$t('appNavigation.pfrInformation'),
          route: '/operations/pfr-information',
        });
      }
      if (
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems[4].children.push({
          id: 'advanced-log-settings',
          label: this.$t('appNavigation.advancedLogSettings'),
          route: '/settings/advanced-log',
        });
      }
      if (process.env.VUE_APP_ONETREE_NETWORK_NCSI_SUPPORT_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'ncsi',
          label: this.$t('appNavigation.ncsi'),
          route: '/settings/ncsi',
        });
      }
      if (
        process.env.VUE_APP_ONETREE_NETWORK_SYSTEM_FIREWALL_SUPPORT_ENABLED ===
          'true' &&
        process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true'
      ) {
        navigationItemsList.navigationItems[4].children.push({
          id: 'system_firewall',
          label: this.$t('appNavigation.fireWall'),
          route: '/settings/firewall',
        });
      }
      // Network Link is now a tab inside Network Settings
      // if (
      //   process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
      //   !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
      // ) {
      //   navigationItemsList.navigationItems[4].children.push({
      //     id: 'network-link',
      //     label: this.$t('appNavigation.networkLink'),
      //     route: '/settings/network-link',
      //   });
      // }
      if (process.env.VUE_APP_ONETREE_NETWORK_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'network',
          label: this.$t('appNavigation.network'),
          route: '/settings/network',
        });
      }
      // Network DDNS is now a tab inside Network Settings
      // if (
      //   process.env.VUE_APP_ONETREE_NETWORK_ENABLED === 'true' &&
      //   process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
      //   !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
      // ) {
      //   navigationItemsList.navigationItems[4].children.push({
      //     id: 'network_ddns',
      //     label: this.$t('appNavigation.networkDDNS'),
      //     route: '/settings/network-ddns',
      //   });
      // }
      // VLAN is now a tab inside Network Settings
      // if (
      //   process.env.VUE_APP_ONETREE_NETWORK_ENABLED === 'true' &&
      //   !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
      // ) {
      //   navigationItemsList.navigationItems[4].children.push({
      //     id: 'vlan',
      //     label: this.$t('appNavigation.vlan'),
      //     route: '/settings/vlan',
      //   });
      // }
      // Network Bond is now a tab inside Network Settings
      // if (
      //   process.env.VUE_APP_ONETREE_NETWORK_BONDING_SUPPORT_ENABLED ===
      //     'true' &&
      //   process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true'
      // ) {
      //   navigationItemsList.navigationItems[4].children.push({
      //     id: 'network_bond',
      //     label: this.$t('appNavigation.bond'),
      //     route: '/settings/bond',
      //   });
      // }
      if (process.env.VUE_APP_ONETREE_INTELSIPACK_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'cups',
          label: this.$t('appNavigation.cups'),
          route: '/settings/cups',
        });
      }
      if (process.env.VUE_APP_ONETREE_INTELSIPACK_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'node_manager',
          label: this.$t('appNavigation.nodeManager'),
          route: '/settings/node-manager',
        });
      }
      if (process.env.VUE_APP_ONETREE_SMTP_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'smtp',
          label: this.$t('pageSnmp.modal.smtp'),
          route: '/settings/smtp',
        });
      }
      if (process.env.VUE_APP_ONETREE_SNMP_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'snmp',
          label: this.$t('pagePolicies.snmpProtocol'),
          route: '/settings/snmp',
        });
      }
      if (process.env.VUE_APP_ONETREE_NTP_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'date-time',
          label: this.$t('appNavigation.dateTime'),
          route: '/settings/date-time',
        });
      }
      if (
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        if (!RuntimeConfig.isMultiHostEnabled()) {
          navigationItemsList.navigationItems[1].children.push({
            id: 'video-log',
            label: this.$t('appNavigation.videoLogs'),
            route: '/logs/video-log',
          });
        }
      }
      if (
        process.env.VUE_APP_ONETREE_SEL_ENABLED === 'true' &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems[1].children.push({
          id: 'ipmi-event-log',
          label: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
            ? this.$t('appPageTitle.psuAndPowerShelfSensorsEventLogs')
            : this.$t('appPageTitle.ipmiEventLogs'),
          route: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
            ? '/logs/power-shelf-event-logs'
            : '/logs/ipmi-event-logs',
        });
      }
      if (process.env.VUE_APP_OBMC_DEBUG_COLLECTOR_ENABLED === 'true') {
        navigationItemsList.navigationItems[1].children.push({
          id: 'dumps',
          label: this.$t('appNavigation.dumps'),
          route: '/logs/dumps',
        });
      }
      if (process.env.VUE_APP_ONETREE_SEL_ENABLED === 'true') {
        navigationItemsList.navigationItems[1].children.push({
          id: 'event-logs',
          label: isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
            ? this.$t('appNavigation.rackLog')
            : this.$t('appNavigation.eventLogs'),
          route: '/logs/event-logs',
        });
      }
      if (process.env.VUE_APP_ONETREE_PLDM_ENABLED === 'true') {
        navigationItemsList.navigationItems[1].children.push({
          id: 'pldm-logs',
          label: this.$t('appNavigation.pldmLogs'),
          route: '/logs/pldm-logs',
        });
      }
      if (
        process.env.VUE_APP_ONETREE_POSTCODE_ENABLED === 'true' &&
        process.env.VUE_APP_ONETREE_ARM_SBMR_ENABLED != 'true' &&
        process.env.VUE_APP_ONETREE_NVIDIASIPACK_ENABLED != 'true'
      ) {
        navigationItemsList.navigationItems[1].children.push({
          id: 'post-code-logs',
          label: this.$t('appNavigation.postCodeLogs'),
          route: '/logs/post-code-logs',
        });
      }
      if (RuntimeConfig.isMultiHostEnabled()) {
        navigationItemsList.navigationItems[1].children.push({
          id: 'post-code-logs1',
          label: this.$t('appNavigation.postCodeLogs1'),
          route: '/logs/post-code-logs1',
        });
      }
      if (
        process.env.VUE_APP_ONETREE_ARM_SBMR_ENABLED === 'true' ||
        process.env.VUE_APP_ONETREE_NVIDIASIPACK_ENABLED === 'true'
      ) {
        navigationItemsList.navigationItems[1].children.push({
          id: 'sbmr',
          label: this.$t('appNavigation.sbmr'),
          route: '/logs/sbmr',
        });
      }
      if (
        process.env.VUE_APP_OBMC_LEDS_ENABLED === 'true' &&
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems[2].children.push({
          id: 'inventory',
          label: this.$t('appNavigation.inventory'),
          route: '/hardware-status/inventory',
        });
      }
      if (process.env.VUE_APP_ONETREE_SENSORS_ENABLED === 'true') {
        navigationItemsList.navigationItems[2].children.push({
          id: 'sensors',
          label: this.$t('appNavigation.sensors'),
          route: '/hardware-status/sensors',
        });
      }
      if (process.env.VUE_APP_ONETREE_BACKUP_RESTORE_ENABLED === 'true') {
        navigationItemsList.navigationItems[3].children.push({
          id: 'backup-and-restore',
          label: this.$t('appNavigation.maintenance'),
          route: '/operations/maintainance',
        });
      }
      if (
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        if (process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true') {
          navigationItemsList.navigationItems[3].children.push({
            id: 'kvm',
            label: this.$t('appNavigation.kvm'),
            route: '/operations/kvm',
          });
        }
        if (RuntimeConfig.isMultiHostEnabled()) {
          navigationItemsList.navigationItems[3].children.push({
            id: 'kvm1',
            label: this.$t('appNavigation.kvm1'),
            route: '/operations/kvm1',
          });
        }
        if (process.env.VUE_APP_ONETREE_SOL_ENABLED === 'true') {
          navigationItemsList.navigationItems[3].children.push({
            id: 'serial-over-lan',
            label: this.$t('appNavigation.serialOverLan'),
            route: '/operations/serial-over-lan',
          });
        }
        if (RuntimeConfig.isMultiHostEnabled()) {
          navigationItemsList.navigationItems[3].children.push({
            id: 'serial-over-lan-0',
            label: this.$t('appNavigation.serialOverLan1'),
            route: '/operations/serial-over-lan-1',
            exclusiveToRoles: [roles.administrator],
          });
        }
        if (
          process.env.VUE_APP_ONETREE_POWER_ENABLED === 'true' &&
          process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true'
        ) {
          navigationItemsList.navigationItems[3].children.push({
            id: 'server-power-operations',
            label: this.$t('appNavigation.serverPowerOperations'),
            route: '/operations/server-power-operations',
          });
        }
        if (RuntimeConfig.isMultiHostEnabled()) {
          navigationItemsList.navigationItems[3].children.push({
            id: 'server-power-operations1',
            label: this.$t('appNavigation.serverPowerOperations1'),
            route: '/operations/server-power-operations1',
          });
        }
        if (process.env.VUE_APP_ONETREE_MEDIA_REDIRECT_ENABLED === 'true') {
          navigationItemsList.navigationItems[3].children.push({
            id: 'virtual-media',
            label: this.$t('appNavigation.virtualMedia'),
            route: '/operations/virtual-media',
            exclusiveToRoles: [
              roles.administrator,
              roles.operator,
              roles.readonly,
            ],
          });

          if (RuntimeConfig.isMultiHostEnabled()) {
            navigationItemsList.navigationItems[3].children.push({
              id: 'virtual-media-2',
              label: this.$t('appNavigation.virtualMedia-host-01'),
              route: '/operations/virtual-media-host-01',
              exclusiveToRoles: [
                roles.administrator,
                roles.operator,
                roles.readonly,
              ],
            });
          }
        }
        if (process.env.VUE_APP_ONETREE_KVM_ENABLED === 'true') {
          navigationItemsList.navigationItems[4].children.push({
            id: 'bsod',
            label: this.$t('appNavigation.bsod'),
            route: '/settings/bsod',
          });
          if (RuntimeConfig.isMultiHostEnabled()) {
            navigationItemsList.navigationItems[4].children.push({
              id: 'bsod1',
              label: this.$t('appNavigation.bsod1'),
              route: '/settings/bsod1',
            });
          }
        }
      }

      if (process.env.VUE_APP_ONETREE_GPGPU_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'device-owner-transfership',
          label: this.$t('appNavigation.deviceOwnerTransfership'),
          route: '/settings/device-owner-transfership',
        });
      }
      if (
        process.env.VUE_APP_ONETREE_LICENSE_ENABLED === 'true' &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems[4].children.push({
          id: 'license',
          label: this.$t('appNavigation.license'),
          route: '/settings/license',
        });
      }
      if (
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        if (!RuntimeConfig.isMultiHostEnabled()) {
          navigationItemsList.navigationItems[4].children.push({
            id: 'auto-video-settings',
            label: this.$t('appNavigation.autoVideo'),
            route: '/settings/auto-video',
          });
        }
      }
      if (process.env.VUE_APP_ONETREE_NVIDIASIPACK_ENABLED == 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'power-restore-policy',
          label: this.$t('appNavigation.powerRestorePolicy'),
          route: '/settings/power-restore-policy',
        });
      }
      if (process.env.VUE_APP_ONETREE_GPGPU_ENABLED === 'true') {
        navigationItemsList.navigationItems[4].children.push({
          id: 'spdm',
          label: this.$t('appNavigation.spdm'),
          route: '/settings/spdm',
        });
      }
      if (
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems.push({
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
        });
      }
      if (
        process.env.VUE_APP_ONETREE_MSCCRAID_ENABLED === 'true' ||
        process.env.VUE_APP_ONETREE_BRCMRAID_ENABLED === 'true'
      ) {
        navigationItemsList.navigationItems.push({
          id: 'raid',
          label: this.$t('appNavigation.raidManagement'),
          icon: 'iconStorageRequest',
          children: [
            {
              id: 'adapter',
              label: this.$t('appNavigation.adapter'),
              route: '/raid/adapter',
            },
            {
              id: 'physical-device',
              label: this.$t('appNavigation.physicalDevice'),
              route: '/raid/physical-device',
            },
            {
              id: 'logical-device',
              label: this.$t('appNavigation.logicalDevice'),
              route: '/raid/logical-device',
            },
            {
              id: 'raid-topology',
              label: this.$t('appNavigation.raidTopology'),
              route: '/raid/topology',
            },
            {
              id: 'raid-event-log',
              label: this.$t('appNavigation.raidEventLog'),
              route: '/raid/raid-event-log',
            },
          ],
        });
      }
      if (
        process.env.VUE_APP_ONETREE_FRU_ENABLED === 'true' &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems.push({
          id: 'fru',
          label: this.$t('appNavigation.fru'),
          route: '/fru',
          icon: 'iconInformation',
        });
      }
      if (process.env.VUE_APP_ONETREE_GPGPU_ENABLED === 'true') {
        navigationItemsList.navigationItems.push({
          id: 'gpgpu',
          label: this.$t('appNavigation.gpgpu'),
          route: '/gpgpu',
          icon: 'iconChip',
        });
      }
      if (isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')) {
        // Remove overview and prepend PSM-specific top-level items
        const overviewIdx = navigationItemsList.navigationItems.findIndex(
          (item) => item.id === 'overview',
        );
        if (overviewIdx !== -1)
          navigationItemsList.navigationItems.splice(overviewIdx, 1);
        navigationItemsList.navigationItems.unshift(
          {
            id: 'power-shelf-overview',
            label: this.$t('appNavigation.powerShelfOverview'),
            icon: 'iconOverview',
            route: '/power-shelf/overview',
          },
          {
            id: 'power-management',
            label: this.$t('appNavigation.powerManagement'),
            icon: 'iconChip',
            route: '/power-shelf/power-management',
          },
          {
            id: 'power-supply',
            label: this.$t('appNavigation.powerSupply'),
            icon: 'iconPower',
            route: '/power-shelf/power-supply',
          },
        );
      }
      if (
        process.env.VUE_APP_ONETREE_NVME_ENABLED === 'true' ||
        process.env.VUE_APP_ONETREE_NVMEBASIC_ENABLED === 'true'
      ) {
        navigationItemsList.navigationItems.push({
          id: 'nvmeInformation',
          label: this.$t('appNavigation.nvmeInformation'),
          route: '/nvme-information',
          icon: 'iconObjectStorage',
        });
      }
      if (process.env.VUE_APP_ONETREE_NIC_ENABLED === 'true') {
        navigationItemsList.navigationItems.push({
          id: 'nic',
          label: this.$t('appNavigation.nicInformation'),
          icon: 'iconNic',
          route: '/nic',
        });
      }
      if (process.env.VUE_APP_ONETREE_MRT_ENABLED === 'true') {
        navigationItemsList.navigationItems.push({
          id: 'memory-resilience-technology',
          label: this.$t('appNavigation.memoryResilienceTechnology'),
          route: '/memory-resilience-technology',
          icon: 'iconInformation',
        });
      }
      if (
        process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
        !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
        !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
      ) {
        navigationItemsList.navigationItems.push({
          id: 'system-inventory',
          label: this.$t('appNavigation.systemInventory'),
          route: '/system-inventory',
          icon: 'iconLogs',
        });
      }
      // if (process.env.VUE_APP_ONETREE_RADIUS_CLIENT_ENABLED === 'true') {
      //   navigationItemsList.navigationItems[6].children.push({
      //     id: 'radius',
      //     label: this.$t('appNavigation.radius'),
      //     route: '/security-and-access/radius',
      //   });
      // }
      if (process.env.VUE_APP_ONETREE_SESSION_ENABLED === 'true') {
        // Index shifts when the PSM items replace Overview, so look it up by id.
        const securityIdx = navigationItemsList.navigationItems.findIndex(
          (item) => item.id === 'security-and-access',
        );
        navigationItemsList.navigationItems[securityIdx].children.push({
          id: 'sessions',
          label: this.$t('appNavigation.sessions'),
          route: '/security-and-access/sessions',
        });
      }
      if (
        process.env.VUE_APP_ONETREE_ACD_ENABLED === 'true' ||
        process.env.VUE_APP_ONETREE_ASD_ENABLED === 'true' ||
        process.env.VUE_APP_ONETREE_AMDREMOTEDBG_ENABLED === 'true' ||
        process.env.VUE_APP_ONETREE_AMD_ADDC_ENABLED === 'true'
      ) {
        let hostSystemDiagnosticsChildren = [];

        if (process.env.VUE_APP_ONETREE_AMD_ADDC_ENABLED === 'true') {
          hostSystemDiagnosticsChildren.push({
            id: 'addc',
            label: this.$t('appNavigation.addc'),
            route: '/host-system-diagnostics/addc',
          });
        }

        if (process.env.VUE_APP_ONETREE_ACD_ENABLED === 'true') {
          hostSystemDiagnosticsChildren.push({
            id: 'acd',
            label: this.$t('appNavigation.autonomousCrashDump'),
            route: '/host-system-diagnostics/acd',
          });
        }

        if (process.env.VUE_APP_ONETREE_ASD_ENABLED === 'true') {
          hostSystemDiagnosticsChildren.push({
            id: 'asd',
            label: this.$t('appNavigation.asd'),
            route: '/host-system-diagnostics/asd',
          });
        }

        if (process.env.VUE_APP_ONETREE_AMDREMOTEDBG_ENABLED === 'true') {
          hostSystemDiagnosticsChildren.push({
            id: 'amd-remote-debug',
            label: this.$t('appNavigation.amdRemoteDebug'),
            route: '/host-system-diagnostics/amd-remote-debug',
          });
        }

        navigationItemsList.navigationItems.push({
          id: 'host-system-diagnostics',
          label: this.$t('appNavigation.hostSystemDiagnostics'),
          icon: 'iconLogs',
          children: hostSystemDiagnosticsChildren,
        });
      }

      const powerShelfIndex = navigationItemsList.navigationItems.findIndex(
        (item) => item.id === 'power-shelf',
      );

      if (powerShelfIndex > 1) {
        const [powerShelfItem] = navigationItemsList.navigationItems.splice(
          powerShelfIndex,
          1,
        );
        navigationItemsList.navigationItems.splice(1, 0, powerShelfItem);
      }

      // Added last so the hard-coded child indexes above stay valid.
      if (isFeatureEnabled('VUE_APP_ONETREE_CDU_ENABLED')) {
        navigationItemsList.navigationItems.splice(1, 0, {
          id: 'cdu',
          label: this.$t('appNavigation.cdu'),
          icon: 'iconCdu',
          children: [
            {
              id: 'cdu-equipment',
              label: this.$t('appNavigation.cduEquipment'),
              route: '/cdu/equipment',
            },
            {
              id: 'cdu-health',
              label: this.$t('appNavigation.cduHealth'),
              route: '/cdu/health',
            },
            {
              id: 'cdu-control-manager',
              label: this.$t('appNavigation.cduControlManager'),
              route: '/cdu/control-manager',
            },
          ],
        });
      }

      if (isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')) {
        const pefIndex = navigationItemsList.navigationItems.findIndex(
          (item) => item.id === 'platform-event-filter',
        );
        if (pefIndex !== -1) {
          navigationItemsList.navigationItems.splice(pefIndex, 1);
        }

        // Collapse Logs to a single flat link to the Rack Logs page.
        const logsIndex = navigationItemsList.navigationItems.findIndex(
          (item) => item.id === 'logs',
        );
        if (logsIndex !== -1) {
          navigationItemsList.navigationItems[logsIndex] = {
            id: 'logs',
            label: this.$t('appNavigation.rackLog'),
            route: '/logs/event-logs',
            icon: 'iconLogs',
          };
        }
      }

      if (isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')) {
        const overviewIndex = navigationItemsList.navigationItems.findIndex(
          (item) => item.id === 'overview',
        );
        navigationItemsList.navigationItems.splice(
          overviewIndex + 1,
          0,
          {
            id: 'rack-node-discovery',
            label: this.$t('appNavigation.rackNodeDiscovery'),
            route: '/rack-manager/node-discovery',
            icon: 'iconNodeDiscovery',
          },
          {
            id: 'rack-inventory',
            label: this.$t('appNavigation.rackInventory'),
            route: '/rack-manager/rack-inventory',
            icon: 'iconRackInventory',
          },
          {
            id: 'rack-power-control',
            label: this.$t('appNavigation.rackPowerControl'),
            route: '/rack-manager/rack-power-control',
            icon: 'iconPower',
          },
          {
            id: 'rack-firmware',
            label: this.$t('appNavigation.rackFirmware'),
            route: '/rack-manager/firmware',
            icon: 'iconFirmware',
          },
        );
      }

      return navigationItemsList;
    },
  },
};

export default AppNavigationMixin;
