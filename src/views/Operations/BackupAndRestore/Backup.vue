<template>
  <div
    data-test-id="backup-card-backupComponents"
    style="border-radius: 10px; overflow: hidden; border: 1px solid #e0eaf0"
  >
    <div
      data-test-id="backup-header-backupComponents"
      style="
        display: flex;
        align-items: center;
        background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
        color: #fff;
        font-weight: 600;
        padding: 0.5rem 0.875rem;
        gap: 0.5rem;
      "
    >
      <icon-settings
        data-test-id="backup-icon-backupComponents"
        style="width: 18px; height: 18px; fill: #fff"
      />
      <span
        data-test-id="backup-text-backupComponents"
        style="font-size: 1.1rem"
        >{{ $t('pageBackupAndRestore.backupComponents') }}</span
      >
    </div>
    <div style="padding: 0.25rem; background: #fff">
      <div
        style="
          background: #eaf6fb;
          border: 1px solid #d6edfa;
          border-radius: 8px;
          margin: 12px 8px;
          padding: 12px 20px;
        "
      >
        <b-form-checkbox
          v-model="checkAll"
          data-test-id="checkAllBackup"
          @change="toggleAllButtons"
        >
          <span
            data-test-id="backup-label-checkAll"
            style="font-size: 1rem; color: #2c5e83; font-weight: 500"
            >{{ $t('pageBackupAndRestore.checkAll') }}</span
          >
        </b-form-checkbox>
      </div>
      <div
        style="
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          padding: 8px;
          margin-bottom: 16px;
        "
      >
        <div
          v-if="togglebuttons.SMTP != undefined"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="smtp"
            v-model="togglebuttons.SMTP"
            data-test-id="backup-checkbox-smtp"
            ><span
              data-test-id="backup-label-smtp"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.smtp') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="togglebuttons.VirtualMedia != undefined"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="virtualMedia"
            v-model="togglebuttons.VirtualMedia"
            data-test-id="backup-checkbox-virtualMedia"
            ><span
              data-test-id="backup-label-virtualMedia"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.virtualMedia') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="togglebuttons.Network != undefined"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="network"
            v-model="togglebuttons.Network"
            data-test-id="backup-checkbox-network"
            ><span
              data-test-id="backup-label-network"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.network') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="togglebuttons.NTP != undefined"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="ntp"
            v-model="togglebuttons.NTP"
            data-test-id="backup-checkbox-ntp"
            ><span
              data-test-id="backup-label-ntp"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.ntp') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="hide"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="Authentication"
            v-model="togglebuttons.Authentication"
            data-test-id="backup-checkbox-Authentication"
            ><span
              data-test-id="backup-label-authentication"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.authentication') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="hide"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="ipmi"
            v-model="togglebuttons.IPMI"
            data-test-id="backup-checkbox-ipmi"
            ><span
              data-test-id="backup-label-ipmi"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.ipmi') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="hide"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="snmp"
            v-model="togglebuttons.SNMP"
            data-test-id="backup-checkbox-snmp"
            ><span
              data-test-id="backup-label-snmp"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.snmp') }}</span
            ></b-form-checkbox
          >
        </div>
        <div
          v-if="hide"
          style="
            background: #fff;
            border-radius: 6px;
            padding: 12px 20px;
            box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
          "
        >
          <b-form-checkbox
            id="sysLog"
            v-model="togglebuttons.SysLog"
            data-test-id="backup-checkbox-sysLog"
            ><span
              data-test-id="backup-label-sysLog"
              style="font-size: 0.9rem; color: #495057; font-weight: 500"
              >{{ $t('pageBackupAndRestore.sysLog') }}</span
            ></b-form-checkbox
          >
        </div>
      </div>
      <div
        style="
          display: flex;
          justify-content: flex-end;
          padding: 0.5rem 0.25rem;
        "
      >
        <b-button
          data-test-id="backup-button-handleDownload"
          variant="primary"
          :disabled="isButtonDisable"
          @click="handleDownload"
          >{{ $t('global.action.download') }}</b-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
// import IconDownload from '@carbon/icons-vue/es/document--download/20';
import IconSettings from '@carbon/icons-vue/es/document--download/20';
// import IconData from '@carbon/icons-vue/es/data--base/20';
// import IconEmail from '@carbon/icons-vue/es/email/20';
// import IconSecurity from '@carbon/icons-vue/es/security/20';
// import IconMedia from '@carbon/icons-vue/es/folder/20';
// import IconChip from '@carbon/icons-vue/es/chip/20';
// import IconNetwork from '@carbon/icons-vue/es/network--3/20';
// import IconTime from '@carbon/icons-vue/es/time/20';
// import IconAnalytics from '@carbon/icons-vue/es/analytics/20';
// import IconDocument from '@carbon/icons-vue/es/document/20';
import { mapState } from 'vuex';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'Backup',
  components: {
    // IconDownload,
    IconSettings,
    // IconData,
    // IconEmail,
    // IconSecurity,
    // IconMedia,
    // IconChip,
    // IconNetwork,
    // IconTime,
    // IconAnalytics,
    // IconDocument,
  },
  mixins: [BVToastMixin, LoadingBarMixin],
  props: {
    tabIndex: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      hide: false,
      checkAll: '',
      togglebuttons: {},
    };
  },
  computed: {
    ...mapState('backupAndRestore', ['backupConfigValues']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    isAllToggleButtonsDisabled() {
      return Object.values(this.togglebuttons).every((value) => !value);
    },
  },
  watch: {
    backupConfigValues() {
      this.initbackupConfigValues();
    },
    togglebuttons: {
      handler(val) {
        this.checkAll = Object.values(val).every((checked) => checked);
      },
      deep: true,
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('backupAndRestore/getBackupConfig')
      .catch(({ message }) => this.errorToast(message))
      .finally(() => this.endLoader());
  },
  methods: {
    initbackupConfigValues() {
      const config =
        this.$store.getters['backupAndRestore/getBackupConfigValues'];
      this.togglebuttons = config;
    },
    handleDownload() {
      let data = [];
      if (this.togglebuttons.Network) {
        data.push('Network');
      }
      if (this.togglebuttons.NTP) {
        data.push('NTP');
      }
      if (this.togglebuttons.SMTP) {
        data.push('SMTP');
      }
      if (this.togglebuttons.VirtualMedia) {
        data.push('Virtual-media');
      }
      this.startLoader();
      this.$store
        .dispatch('backupAndRestore/updateBackup', data)
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    toggleAllButtons() {
      Object.keys(this.togglebuttons).forEach((key) => {
        this.togglebuttons[key] = this.checkAll;
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.backup-config-card {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e0eaf0;
  background: #fff;
}

.dumps-card-header {
  display: flex;
  align-items: center;
  background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
  justify-content: space-between;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.5rem 0.875rem;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  gap: 0.35rem;
}

.dumps-card-header-title {
  color: #fff;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
  display: flex;
  align-items: center;

  svg {
    margin-right: 0.5rem;
    width: 18px;
    height: 18px;
    fill: currentColor;
  }
}

.dumps-card-content {
  padding: 0.25rem;
}

.preserve-select-all {
  background: #eaf6fb;
  border: 1px solid #d6edfa;
  border-radius: 8px;
  margin-bottom: 20px;
  margin-left: 0;
  padding: 16px 20px;
  box-shadow: 0 2px 8px rgba(65, 111, 137, 0.15);
  transition: all 0.3s ease;

  &:hover {
    background: #d6edfa;
    box-shadow: 0 4px 12px rgba(65, 111, 137, 0.25);
  }
}

.preserve-options-grid {
  display: grid;
  grid-template-columns: repeat(4, 2fr);
  gap: 8px;
  margin-bottom: 32px;
}

.preserve-option-item {
  background: #fff;
  border-radius: 6px;
  padding: 12px 20px;
  transition: all 0.3s ease;
  box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
  border: none;

  &:hover {
    box-shadow: 4px 6px 12px 0 rgba(65, 111, 137, 0.6);
    transform: translateY(-1px);
  }
}

.preserve-checkbox-label {
  margin-left: 4px;
  font-size: 0.9rem;
  color: #495057;
  font-weight: 500;
}
</style>
