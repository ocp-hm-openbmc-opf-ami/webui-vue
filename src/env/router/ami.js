import AppLayout from '@/layouts/AppLayout.vue';
import { isFeatureEnabled } from '@/components/Mixins/FeatureMixin';
import ChangePassword from '@/views/ChangePassword';
import TwoFactorAuthentication from '@/views/TwoFactorAuthentication';
import Sessions from '@/views/SecurityAndAccess/Sessions';
import ConsoleLayout from '@/layouts/ConsoleLayout.vue';
import Bsod from '@/views/Settings/Bsod';
import DateTime from '@/views/Settings/DateTime';
import EventLogs from '@/views/Logs/EventLogs';
import Firmware from '@/views/Operations/Firmware';
import PreserveConfiguration from '@/views/Operations/PreserveConfiguration';
import Inventory from '@/views/HardwareStatus/Inventory';
import Ldap from '@/views/SecurityAndAccess/Ldap';
import Kvm from '@/views/Operations/Kvm';
import FactoryDefault from '@/views/Operations/FactoryDefault';
import KvmConsole from '@/views/Operations/Kvm/KvmConsole';
import UserManagement from '@/views/SecurityAndAccess/UserManagement';
import Login from '@/views/Login';
import LoginLayout from '@/layouts/LoginLayout';
import SmtpSettings from '@/views/Settings/SMTP';
import EventFilter from '@/views/PEF/EventFilter';
import LanDestinations from '@/views/PEF/LanDestinations';
import AlertPolicy from '@/views/PEF/AlertPolicy';
import Network from '@/views/Settings/Network';
import Vlan from '@/views/Settings/Vlan';
import Overview from '@/views/Overview';
import PostCodeLogs from '@/views/Logs/PostCodeLogs';
import Sbmr from '@/views/Logs/SbmrLogs';
import PldmLogs from '@/views/Logs/PldmLogs';
import PowerRestorePolicy from '@/views/Settings/PowerRestorePolicy';
import ProfileSettings from '@/views/ProfileSettings';
import RebootBmc from '@/views/Operations/RebootBmc';
import Policies from '@/views/SecurityAndAccess/Policies';
import Sensors from '@/views/HardwareStatus/Sensors';
import SerialOverLan from '@/views/Operations/SerialOverLan';
import SerialOverLanConsole from '@/views/Operations/SerialOverLan/SerialOverLanConsole';
import ServerPowerOperations from '@/views/Operations/ServerPowerOperations';
import Certificates from '@/views/SecurityAndAccess/Certificates';
import VirtualMedia from '@/views/Operations/VirtualMedia';
import i18n from '@/i18n';
import { POWER_SHELF_LANDING_ROUTE } from '@/utilities/DefaultRoute';
import Dumps from '@/views/Logs/Dumps';
import SnmpSettings from '@/views/Settings/SNMP';
import Tasks from '@/views/Operations/Task/Tasks.vue';
import PfrInformation from '@/views/Operations/PfrInformation';
import License from '@/views/Settings/License';
import systemInventory from '@/views/SystemInventory/SystemInventory';
import DDNS from '../../views/Settings/NetworkDDNS';
import PAM from '../../views/Settings/PamOrder/PamOrder';
import IPMIEventLog from '@/views/Logs/IPMIEventLogs';
import AdvancedLogSettings from '@/views/Settings/AdvancedLogSettings/AdvancedLogSettings.vue';
import Gpgpu from '@/views/Settings/Gpgpu';
import Addc from '@/views/HostSystemDiagnostics/Addc';
import ACD from '@/views/HostSystemDiagnostics/ACD';
import Asd from '@/views/HostSystemDiagnostics/Asd';
import AmdRemoteDebug from '@/views/HostSystemDiagnostics/AmdRemoteDebug/AmdRemoteDebug.vue';
import Adapter from '@/views/RAID/Adapter';
import PhysicalStorage from '@/views/RAID/PhysicalStorage';
import LogicalStorage from '@/views/RAID/LogicalStorage/LogicalStorage.vue';
import BrcmCreateLogicalStorage from '@/views/RAID/LogicalStorage/BrcmCreateLogicalStorage.vue';
import BrcmSl8CreateLogicalStorage from '@/views/RAID/LogicalStorage/BrcmSl8CreateLogicalStorage.vue';
import MsccCreateLogicalStorage from '@/views/RAID/LogicalStorage/MsccCreateLogicalStorage.vue';
import ForeignLogicalStorage from '@/views/RAID/LogicalStorage/ForeignLogicalStorage.vue';
import Topology from '@/views/RAID/Topology/Topology.vue';
import RaidEventLog from '@/views/RAID/EventLog/RaidEventLog.vue';
import ArrayDrives from '@/views/RAID/ArrayDrives/ArrayDrives.vue';
import NvmeInformation from '@/views/NvmeInformation';
import Nic from '@/views/Nic';
import MemoryResilienceTechnology from '@/views/MemoryResilienceTechnology';
import Radius from '@/views/SecurityAndAccess/Radius';
import Power from '@/views/ResourceManagement/Power';
import RackOverview from '@/views/RackManager/RackOverview.vue';
import RackPowerControl from '@/views/RackManager/RackPowerControl.vue';
import RackInventory from '@/views/RackManager/RackInventory.vue';
import RackNodeDiscovery from '@/views/RackManager/RackNodeDiscovery.vue';
import RackFirmware from '@/views/RackManager/RackFirmware.vue';
import CUPS from '@/views/Settings/CUPS';
import NodeManager from '@/views/Settings/NodeManager';
import BackupAndRestore from '@/views/Operations/BackupAndRestore';
import Ncsi from '@/views/Settings/Ncsi';
import FireWall from '@/views/Settings/FireWall';
import NetworkLink from '@/views/Settings/NetworkLink/NetworkLink';
import Bond from '@/views/Settings/Bond';
import FruInformation from '@/views/Fru';
import DeviceOwnerTransfership from '@/views/Settings/DeviceOwnerTransfership/DeviceOwnerTransfership.vue';
import SPDM from '@/views/Settings/SPDM/SPDM.vue';
import CduOverview from '@/views/Cdu/CduOverview';
import CduEquipment from '@/views/Cdu/CduEquipment';
import CduControlManager from '@/views/Cdu/CduControlManager';
import CduHealth from '@/views/Cdu/CduHealth';
import PowerManagement from '@/views/Powershelf/PowerManagement';
import PowerShelfOverview from '@/views/Powershelf/PowerShelfOverview';
import PowerSupply from '@/views/Powershelf/PowerSupply';

const isCduEnabled = isFeatureEnabled('VUE_APP_ONETREE_CDU_ENABLED');

const roles = {
  administrator: 'Administrator',
  operator: 'Operator',
  readonly: 'ReadOnly',
  noaccess: 'NoAccess',
};

const routes = [
  {
    path: '/login',
    component: LoginLayout,
    children: [
      {
        path: '',
        name: 'login',
        component: Login,
        meta: {
          title: i18n.t('appPageTitle.login'),
        },
      },
      {
        path: '/change-password',
        name: 'change-password',
        component: ChangePassword,
        meta: {
          title: i18n.t('appPageTitle.changePassword'),
          requiresAuth: true,
        },
      },
      {
        path: '/two-factor-authentication',
        name: 'tfa',
        component: TwoFactorAuthentication,
        meta: {
          title: i18n.t('appPageTitle.tfa'),
          requiresAuth: true,
        },
      },
    ],
  },
  {
    path: '/console',
    name: 'console-layout',
    component: ConsoleLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: 'serial-over-lan-console',
        name: 'serial-over-lan-console',
        component: SerialOverLanConsole,
        meta: {
          title: i18n.t('appPageTitle.serialOverLan'),
        },
      },
      {
        path: 'kvm',
        name: 'kvm-console',
        component: KvmConsole,
        meta: {
          title: i18n.t('appPageTitle.kvm'),
        },
      },
    ],
  },
  {
    path: '/',
    name: 'app-layout',
    meta: {
      requiresAuth: true,
    },
    component: AppLayout,
    children: [
      ...(isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
        ? [{ path: '', redirect: POWER_SHELF_LANDING_ROUTE }]
        : [
            {
              path: '',
              name: 'overview',
              component: isCduEnabled
                ? CduOverview
                : isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
                  ? RackOverview
                  : Overview,
              meta: {
                title: isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
                  ? i18n.t('appPageTitle.rackOverview')
                  : i18n.t('appPageTitle.overview'),
              },
            },
          ]),
      {
        path: '/profile-settings',
        name: 'profile-settings',
        component: ProfileSettings,
        meta: {
          title: i18n.t('appPageTitle.profileSettings'),
        },
      },
      {
        path: '/security-and-access/user-management',
        name: 'user-management',
        component: UserManagement,
        meta: {
          title: i18n.t('appPageTitle.userManagement'),
        },
      },
      {
        path: '/security-and-access/ldap',
        name: 'ldap',
        component: Ldap,
        meta: {
          title: i18n.t('appPageTitle.ldap'),
        },
      },
      {
        path: '/security-and-access/certificates',
        name: 'certificates',
        component: Certificates,
        meta: {
          title: i18n.t('appPageTitle.certificates'),
        },
      },
      {
        path: '/operations/factory-default',
        name: 'factory-default',
        component: FactoryDefault,
        meta: {
          title: i18n.t('appPageTitle.FactoryDefault'),
        },
      },
      {
        path: '/operations/preserve-configuration',
        name: 'preserve',
        component: PreserveConfiguration,
        meta: {
          title: i18n.t('appPageTitle.preserve'),
        },
      },
      {
        path: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
          ? '/operations/reboot-pmc'
          : '/operations/reboot-bmc',
        name: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
          ? 'reboot-pmc'
          : 'reboot-bmc',
        component: RebootBmc,
        meta: {
          title: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
            ? i18n.t('appPageTitle.rebootPmc')
            : i18n.t('appPageTitle.rebootBmc'),
        },
      },
      {
        path: '/operations/tasks',
        name: 'tasks',
        component: Tasks,
        meta: {
          title: i18n.t('appPageTitle.tasks'),
        },
      },
      {
        path: '/operations/firmware',
        name: 'firmware',
        component: Firmware,
        meta: {
          title: i18n.t('appPageTitle.firmware'),
        },
      },
      {
        path: '/settings/pam',
        name: 'pam',
        component: PAM,
        meta: {
          title: i18n.t('appPageTitle.pam'),
        },
      },
    ],
  },
];
if (
  isFeatureEnabled('VUE_APP_ONETREE_INTEL_PFR_ENABLED') ||
  isFeatureEnabled('VUE_APP_ONETREE_AMI_PFR_ENABLED')
) {
  routes[2].children.push({
    path: '/operations/pfr-information',
    name: 'pfr-information',
    component: PfrInformation,
    meta: {
      title: i18n.t('appPageTitle.pfrInformation'),
    },
  });
}
if (
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
  !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
) {
  routes[2].children.push({
    path: '/security-and-access/policies',
    name: 'policies',
    component: Policies,
    meta: {
      title: i18n.t('appPageTitle.policies'),
    },
  });
}
if (!isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')) {
  routes[2].children.push(
    {
      path: '/pef/eventFilter',
      name: 'eventFilter',
      component: EventFilter,
      meta: {
        title: i18n.t('appPageTitle.eventFilter'),
      },
    },
    {
      path: '/pef/lan-destinations',
      name: 'lan-destinations',
      component: LanDestinations,
      meta: {
        title: i18n.t('appPageTitle.lanDestinations'),
      },
    },
    {
      path: '/pef/alert-policy',
      name: 'alert-policy',
      component: AlertPolicy,
      meta: {
        title: i18n.t('appPageTitle.alertPolicy'),
      },
    },
  );
}
if (!isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')) {
  routes[2].children.push({
    path: '/settings/advanced-log',
    name: 'advanced-log-settings',
    component: AdvancedLogSettings,
    meta: {
      title: i18n.t('appPageTitle.advancedLogSettings'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_FRU_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
) {
  routes[2].children.push({
    path: '/fru',
    name: 'fru',
    component: FruInformation,
    meta: {
      title: i18n.t('appPageTitle.fru'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_GPGPU_ENABLED == 'true') {
  routes[2].children.push({
    path: '/gpgpu',
    name: 'gpgpu',
    component: Gpgpu,
    meta: {
      title: i18n.t('appPageTitle.gpgpu'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_AMD_ADDC_ENABLED == 'true') {
  routes[2].children.push({
    path: '/host-system-diagnostics/addc',
    name: 'addc',
    component: Addc,
    meta: {
      title: i18n.t('appPageTitle.addc'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_ACD_ENABLED == 'true') {
  routes[2].children.push({
    path: '/host-system-diagnostics/acd',
    name: 'autonomous-crash-dump',
    component: ACD,
    meta: {
      title: i18n.t('appPageTitle.autonomousCrashDump'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_ASD_ENABLED == 'true') {
  routes[2].children.push({
    path: '/host-system-diagnostics/asd',
    name: 'asd',
    component: Asd,
    meta: {
      title: i18n.t('appPageTitle.asd'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_AMDREMOTEDBG_ENABLED == 'true') {
  routes[2].children.push({
    path: '/host-system-diagnostics/amd-remote-debug',
    name: 'amd-remote-debug',
    component: AmdRemoteDebug,
    meta: {
      title: i18n.t('appPageTitle.amdRemoteDebug'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_MSCCRAID_ENABLED == 'true' ||
  process.env.VUE_APP_ONETREE_BRCMRAID_ENABLED == 'true'
) {
  routes[2].children.push(
    {
      path: '/raid/adapter',
      name: 'adapter',
      component: Adapter,
      meta: {
        title: i18n.t('appPageTitle.adapter'),
      },
    },
    {
      path: '/raid/physical-device',
      name: 'physical-device',
      component: PhysicalStorage,
      meta: {
        title: i18n.t('appPageTitle.physicalDevice'),
      },
    },
    {
      path: '/raid/logical-device',
      name: 'logical-device',
      component: LogicalStorage,
      meta: {
        title: i18n.t('appPageTitle.logicalDevice'),
      },
    },
    {
      path: '/raid/array-drives',
      name: 'array-drives',
      component: ArrayDrives,
      meta: {
        title: i18n.t('appPageTitle.arrayDrives'),
      },
    },
    {
      path: '/raid/brcm-create-logical-device',
      name: 'create-logical-device',
      component: BrcmCreateLogicalStorage,
      meta: {
        title: i18n.t('appPageTitle.createLogicalDevice'),
      },
    },
    {
      path: '/raid/brcm-sl8-create-logical-device',
      name: 'create-logical-device',
      component: BrcmSl8CreateLogicalStorage,
      meta: {
        title: i18n.t('appPageTitle.createLogicalDevice'),
      },
    },
    {
      path: '/raid/mscc-create-logical-device',
      name: 'create-logical-device',
      component: MsccCreateLogicalStorage,
      meta: {
        title: i18n.t('appPageTitle.createLogicalDevice'),
      },
    },
    {
      path: '/raid/foreign-logical-device',
      name: 'foreign-logical-device',
      component: ForeignLogicalStorage,
      meta: {
        title: i18n.t('appPageTitle.foreignLogicalDevice'),
      },
    },
    {
      path: '/raid/topology',
      name: 'raid-topology',
      component: Topology,
      meta: {
        title: i18n.t('appPageTitle.raidTopology'),
      },
    },
    {
      path: '/raid/raid-event-log',
      name: 'raid-event-log',
      component: RaidEventLog,
      meta: {
        title: i18n.t('appPageTitle.raidEventLog'),
      },
    },
  );
}
if (
  process.env.VUE_APP_ONETREE_NVME_ENABLED == 'true' ||
  process.env.VUE_APP_ONETREE_NVMEBASIC_ENABLED == 'true'
) {
  routes[2].children.push({
    path: '/nvme-information',
    name: 'nvme-information',
    component: NvmeInformation,
    meta: {
      title: i18n.t('appPageTitle.nvmeInformation'),
    },
  });
}

if (process.env.VUE_APP_ONETREE_NIC_ENABLED == 'true') {
  routes[2].children.push({
    path: '/nic',
    name: 'nic-information',
    component: Nic,
    meta: {
      title: i18n.t('appPageTitle.nicInformation'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_MRT_ENABLED == 'true') {
  routes[2].children.push({
    path: '/memory-resilience-technology',
    name: 'memory-resilience-technology',
    component: MemoryResilienceTechnology,
    meta: {
      title: i18n.t('appPageTitle.memoryResilienceTechnology'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/system-inventory',
    name: 'system-inventory',
    component: systemInventory,
    meta: {
      title: i18n.t('appPageTitle.systemInventory'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_RADIUS_CLIENT_ENABLED == 'true') {
  routes[2].children.push({
    path: '/security-and-access/radius',
    name: 'radius',
    component: Radius,
    meta: {
      title: i18n.t('appPageTitle.radius'),
    },
  });
}
if (!isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')) {
  routes[2].children.push({
    path: '/resource-management/power',
    name: 'power',
    component: Power,
    meta: {
      title: i18n.t('appPageTitle.power'),
    },
  });
}

if (isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')) {
  routes[2].children.push({
    path: '/rack-manager/node-discovery',
    name: 'rack-node-discovery',
    component: RackNodeDiscovery,
    meta: {
      title: i18n.t('appPageTitle.rackNodeDiscovery'),
    },
  });
  routes[2].children.push({
    path: '/rack-manager/rack-power-control',
    name: 'rack-power-control',
    component: RackPowerControl,
    meta: {
      title: i18n.t('appPageTitle.rackPowerControl'),
    },
  });
  routes[2].children.push({
    path: '/rack-manager/rack-inventory',
    name: 'rack-inventory',
    component: RackInventory,
    meta: {
      title: 'Rack Inventory',
    },
  });
  routes[2].children.push({
    path: '/rack-manager/firmware',
    name: 'rack-firmware',
    component: RackFirmware,
    meta: {
      title: i18n.t('appPageTitle.rackFirmware'),
    },
  });
}

if (process.env.VUE_APP_ONETREE_INTELSIPACK_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/cups',
    name: 'cups',
    component: CUPS,
    meta: {
      title: i18n.t('appPageTitle.cups'),
    },
  });
}

if (process.env.VUE_APP_ONETREE_INTELSIPACK_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/node-manager',
    name: 'nodeManager',
    component: NodeManager,
    meta: {
      title: i18n.t('appPageTitle.nodeManager'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_BACKUP_RESTORE_ENABLED == 'true') {
  routes[2].children.push({
    path: '/operations/maintainance',
    name: 'backup-and-restore',
    component: BackupAndRestore,
    meta: {
      title: i18n.t('appPageTitle.maintenance'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_NETWORK_NCSI_SUPPORT_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/ncsi',
    name: 'ncsi',
    component: Ncsi,
    meta: {
      title: i18n.t('appPageTitle.ncsi'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_NETWORK_SYSTEM_FIREWALL_SUPPORT_ENABLED ==
    'true' &&
  process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true'
) {
  routes[2].children.push({
    path: '/settings/firewall',
    name: 'FireWall',
    component: FireWall,
    meta: {
      title: i18n.t('appPageTitle.systemFirewall'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_RTP_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/settings/network-link',
    name: 'networkLink',
    component: NetworkLink,
    meta: {
      title: i18n.t('appPageTitle.networkLink'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_NETWORK_BONDING_SUPPORT_ENABLED == 'true' &&
  process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/settings/bond',
    name: 'Bond',
    component: Bond,
    meta: {
      title: i18n.t('appPageTitle.bond'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_GPGPU_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/device-owner-transfership',
    name: 'device-owner-transfership',
    component: DeviceOwnerTransfership,
    meta: {
      title: i18n.t('appPageTitle.deviceOwnerTransfership'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_SMTP_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/smtp',
    name: 'smtpSettings',
    component: SmtpSettings,
    meta: {
      title: i18n.t('appPageTitle.smtpSettings'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_NVIDIASIPACK_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/power-restore-policy',
    name: 'power-restore-policy',
    component: PowerRestorePolicy,
    meta: {
      title: i18n.t('appPageTitle.powerRestorePolicy'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_SNMP_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/snmp',
    name: 'snmp',
    component: SnmpSettings,
    meta: {
      title: i18n.t('appPageTitle.snmpSettings'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_KVM_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/settings/bsod',
    name: 'bsod',
    component: Bsod,
    meta: {
      title: i18n.t('appPageTitle.bsod'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_KVM_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/operations/kvm',
    name: 'kvm',
    component: Kvm,
    meta: {
      title: i18n.t('appPageTitle.kvm'),
    },
  });
}
if (process.env.VUE_APP_OBMC_DEBUG_COLLECTOR_ENABLED == 'true') {
  routes[2].children.push({
    path: '/logs/dumps',
    name: 'dumps',
    component: Dumps,
    meta: {
      title: i18n.t('appPageTitle.dumps'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_SEL_ENABLED == 'true') {
  routes[2].children.push({
    path: '/logs/event-logs',
    name: 'event-logs',
    component: EventLogs,
    meta: {
      title: isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
        ? i18n.t('appNavigation.rackLog')
        : i18n.t('appPageTitle.eventLogs'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_PLDM_ENABLED == 'true') {
  routes[2].children.push({
    path: '/logs/pldm-logs',
    name: 'pldm-logs',
    component: PldmLogs,
    meta: {
      title: i18n.t('appPageTitle.pldmLogs'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_SEL_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
) {
  routes[2].children.push({
    path: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
      ? '/logs/power-shelf-event-logs'
      : '/logs/ipmi-event-logs',
    name: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
      ? 'power-shelf-event-logs'
      : 'ipmi-event-logs',
    component: IPMIEventLog,
    meta: {
      title: isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
        ? i18n.t('appPageTitle.psuAndPowerShelfSensorsEventLogs')
        : i18n.t('appPageTitle.ipmiEventLogs'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_POSTCODE_ENABLED == 'true' &&
  process.env.VUE_APP_ONETREE_ARM_SBMR_ENABLED != 'true' &&
  process.env.VUE_APP_ONETREE_NVIDIASIPACK_ENABLED != 'true'
) {
  routes[2].children.push({
    path: '/logs/post-code-logs',
    name: 'post-code-logs',
    component: PostCodeLogs,
    meta: {
      title: i18n.t('appPageTitle.postCodeLogs'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_ARM_SBMR_ENABLED == 'true' ||
  process.env.VUE_APP_ONETREE_NVIDIASIPACK_ENABLED == 'true'
) {
  routes[2].children.push({
    path: '/logs/sbmr',
    name: 'sbmr',
    component: Sbmr,
    meta: {
      title: i18n.t('appPageTitle.sbmr'),
    },
  });
}
if (
  process.env.VUE_APP_OBMC_LEDS_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/hardware-status/inventory',
    name: 'inventory',
    component: Inventory,
    meta: {
      title: i18n.t('appPageTitle.inventory'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_SENSORS_ENABLED == 'true') {
  routes[2].children.push({
    path: '/hardware-status/sensors',
    name: 'sensors',
    component: Sensors,
    meta: {
      title: i18n.t('appPageTitle.sensors'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_SOL_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/operations/serial-over-lan',
    name: 'serial-over-lan',
    component: SerialOverLan,
    meta: {
      title: i18n.t('appPageTitle.serialOverLan'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_POWER_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/operations/server-power-operations',
    name: 'server-power-operations',
    component: ServerPowerOperations,
    meta: {
      title: i18n.t('appPageTitle.serverPowerOperations'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_MEDIA_REDIRECT_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/operations/virtual-media',
    name: 'virtual-media',
    component: VirtualMedia,
    meta: {
      title: i18n.t('appPageTitle.virtualMedia'),
      exclusiveToRoles: [roles.administrator, roles.operator, roles.readonly],
    },
  });
}
if (process.env.VUE_APP_ONETREE_NTP_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/date-time',
    name: 'date-time',
    component: DateTime,
    meta: {
      title: i18n.t('appPageTitle.dateTime'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_NETWORK_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/network',
    name: 'network',
    component: Network,
    meta: {
      title: i18n.t('appPageTitle.network'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_NETWORK_ENABLED == 'true' &&
  process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/settings/network-ddns',
    name: 'network-DDNS',
    component: DDNS,
    meta: {
      title: i18n.t('appPageTitle.networkDDNS'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_NETWORK_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
) {
  routes[2].children.push({
    path: '/settings/vlan',
    name: 'vlan',
    component: Vlan,
    meta: {
      title: i18n.t('appPageTitle.vlan'),
    },
  });
}
if (
  process.env.VUE_APP_ONETREE_LICENSE_ENABLED == 'true' &&
  !isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
) {
  routes[2].children.push({
    path: '/settings/license',
    name: 'License',
    component: License,
    meta: {
      title: i18n.t('appPageTitle.License'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_SESSION_ENABLED == 'true') {
  routes[2].children.push({
    path: '/security-and-access/sessions',
    name: 'sessions',
    component: Sessions,
    meta: {
      title: i18n.t('appPageTitle.sessions'),
    },
  });
}
if (process.env.VUE_APP_ONETREE_GPGPU_ENABLED == 'true') {
  routes[2].children.push({
    path: '/settings/spdm',
    name: 'spdm',
    component: SPDM,
    meta: {
      title: i18n.t('appPageTitle.spdm'),
    },
  });
}
if (isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')) {
  routes[2].children.push({
    path: '/power-shelf/overview',
    name: 'power-shelf-overview',
    component: PowerShelfOverview,
    meta: {
      title: i18n.t('appPageTitle.powerShelfOverview'),
    },
  });
  routes[2].children.push({
    path: '/power-shelf/power-management',
    name: 'power-management',
    component: PowerManagement,
    meta: {
      title: i18n.t('appPageTitle.powerManagement'),
    },
  });
  routes[2].children.push({
    path: '/power-shelf/power-supply',
    name: 'power-supply',
    component: PowerSupply,
    meta: {
      title: i18n.t('appPageTitle.powerSupply'),
    },
  });
  routes[2].children.push({
    path: '/power-shelf/psu-detail/:psuId',
    name: 'power-supply-detail',
    component: PowerSupply,
    meta: {
      title: i18n.t('appPageTitle.powerSupply'),
    },
  });
}
if (isCduEnabled) {
  routes[2].children.push({
    path: '/cdu/equipment',
    name: 'cdu-equipment',
    component: CduEquipment,
    meta: {
      title: i18n.t('appPageTitle.cduEquipment'),
    },
  });
  routes[2].children.push({
    path: '/cdu/control-manager',
    name: 'cdu-control-manager',
    component: CduControlManager,
    meta: {
      title: i18n.t('appPageTitle.cduControlManager'),
    },
  });
  routes[2].children.push({
    path: '/cdu/health',
    name: 'cdu-health',
    component: CduHealth,
    meta: {
      title: i18n.t('appPageTitle.cduHealth'),
    },
  });
}

export default routes;
