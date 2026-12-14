<template>
  <b-container fluid="xl" class="advanced-log-settings">
    <!-- Page Header with Blue Background like Node Manager -->
    <div
      class="page-header-banner"
      data-test-id="advancedLogSettings-container-header"
    >
      <h1 data-test-id="advancedLogSettings-text-title">
        {{ $t('appNavigation.advancedLogSettings') }}
        <b-icon-question-circle
          v-b-tooltip.hover
          :title="$t('advancedLogSettings.helpToggle')"
          class="help-toggle-icon ml-2"
          font-scale="1"
          data-test-id="advancedLogSettings-icon-helpToggle"
          @click.stop="showHelp = !showHelp"
        />
      </h1>
      <p
        class="page-header-description"
        data-test-id="advancedLogSettings-text-pageDescription"
      >
        {{ $t('advancedLogSettings.pageDescription') }}
      </p>
    </div>

    <!-- Content Area with Tabs -->
    <b-card class="advl-tabs-row" data-test-id="advancedLogSettings-card-tabs">
      <div class="advl-tabs-group" data-test-id="advancedLogSettings-tabs-log">
        <button
          data-test-id="advancedLogSettings-button-activeTab"
          class="advl-tab-btn"
          :class="{ active: activeTab === 'localLog' }"
          @click="activeTab = 'localLog'"
        >
          <span class="advl-tab-label">
            <icon-document class="tab-icon" />
            {{ $t('advancedLogSettings.localLog') }}
          </span>
        </button>
        <button
          data-test-id="advancedLogSettings-button-tabRemoteLog"
          class="advl-tab-btn"
          :class="{ active: activeTab === 'remoteLog' }"
          @click="activeTab = 'remoteLog'"
        >
          <span class="advl-tab-label">
            <icon-server class="tab-icon" />
            {{ $t('advancedLogSettings.remoteLog') }}
          </span>
        </button>
      </div>
    </b-card>

    <div class="content-wrapper">
      <!-- Content Area -->
      <div class="content-area">
        <b-form id="form-advancedLogSettings" @submit.prevent="onOk">
          <!-- Tab Content -->
          <div class="tab-content-wrapper">
            <!-- Local Log Tab -->
            <div
              v-show="activeTab === 'localLog'"
              class="advanced-log-card-subheader"
              data-test-id="advancedLogSettings-header-localLog"
            >
              <icon-document />
              {{ $t('advancedLogSettings.localLog') }}
            </div>
            <div
              v-show="activeTab === 'remoteLog'"
              class="advanced-log-card-subheader"
              data-test-id="advancedLogSettings-header-remoteLog"
            >
              <icon-server />
              {{ $t('advancedLogSettings.remoteLog') }}
            </div>
            <div
              v-show="activeTab === 'localLog'"
              class="tab-content"
              data-test-id="advancedLogSettings-section-localLog"
            >
              <div class="form-section">
                <b-row>
                  <b-col sm="6">
                    <b-form-group>
                      <label
                        for="fileSize"
                        class="form-label"
                        data-test-id="advancedLogSettings-label-fileSize"
                      >
                        {{ $t('advancedLogSettings.fileSize') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('advancedLogSettings.fileSizeHelp')"
                          class="help-icon"
                          data-test-id="advancedLogSettings-icon-fileSizeHelp"
                        />
                      </label>
                      <b-form-input
                        id="fileSize"
                        v-model="form.fileSize"
                        data-test-id="advancedLogSettings-input-fileSize"
                        :state="getValidationState($v.form.fileSize)"
                        :disabled="userPrivilege !== 'Administrator'"
                        type="text"
                        class="form-control"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="advancedLogSettings-text-fileSizeInvalid"
                      >
                        <template v-if="!$v.form.fileSize.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.form.fileSize.required &&
                            !$v.form.fileSize.pattern
                          "
                        >
                          {{
                            $t('advancedLogSettings.advancedLogValueLimits', {
                              min: fileSizeValues.min,
                              max: fileSizeValues.max,
                            })
                          }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </b-col>
                  <b-col sm="6">
                    <b-form-group>
                      <label
                        for="rotateCount"
                        class="form-label"
                        data-test-id="advancedLogSettings-label-rotateCount"
                      >
                        {{ $t('advancedLogSettings.rotateCount') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('advancedLogSettings.rotateCountHelp')"
                          class="help-icon"
                          data-test-id="advancedLogSettings-icon-rotateCountHelp"
                        />
                      </label>
                      <div class="switch-container">
                        <b-form-checkbox
                          id="rotateCount"
                          v-model="form.rotateCount"
                          data-test-id="advancedLogSettings-checkbox-rotateCount"
                          switch
                          :disabled="userPrivilege !== 'Administrator'"
                          class="custom-switch"
                        >
                          <span
                            v-if="form.rotateCount"
                            data-test-id="advancedLogSettings-status-rotateCountEnabled"
                          >
                            {{ $t('global.status.enabled') }}
                          </span>
                          <span
                            v-else
                            data-test-id="advancedLogSettings-status-rotateCountDisabled"
                          >
                            {{ $t('global.status.disabled') }}
                          </span>
                        </b-form-checkbox>
                      </div>
                    </b-form-group>
                  </b-col>
                </b-row>
              </div>
            </div>

            <!-- Remote Log Tab -->
            <div
              v-show="activeTab === 'remoteLog'"
              class="tab-content"
              data-test-id="advancedLogSettings-section-remoteLog"
            >
              <div class="form-section">
                <b-row>
                  <b-col sm="4">
                    <b-form-group>
                      <label
                        for="remotelogserver"
                        class="form-label"
                        data-test-id="advancedLogSettings-label-remotelogserver"
                      >
                        {{ $t('advancedLogSettings.remotelogserver') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('advancedLogSettings.remoteLogServerHelp')"
                          class="help-icon"
                          data-test-id="advancedLogSettings-icon-remoteLogServerHelp"
                        />
                      </label>
                      <b-form-input
                        id="remotelogserver"
                        v-model="form.remotelogserver"
                        data-test-id="advancedLogSettings-input-remotelogserver"
                        :state="getValidationState($v.form.remotelogserver)"
                        :disabled="userPrivilege !== 'Administrator'"
                        type="text"
                        class="form-control"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="advancedLogSettings-text-remotelogserverInvalid"
                      >
                        <template v-if="!$v.form.remotelogserver.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.form.remotelogserver.required &&
                            !$v.form.remotelogserver.pattern
                          "
                        >
                          {{ $t('advancedLogSettings.invalidIPAddress') }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </b-col>
                  <b-col sm="4">
                    <b-form-group>
                      <label
                        for="remoteserverport"
                        class="form-label"
                        data-test-id="advancedLogSettings-label-remoteserverport"
                      >
                        {{ $t('advancedLogSettings.remoteserverport') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="
                            $t('advancedLogSettings.remoteServerPortHelp')
                          "
                          class="help-icon"
                          data-test-id="advancedLogSettings-icon-remoteServerPortHelp"
                        />
                      </label>
                      <b-form-input
                        id="remoteserverport"
                        v-model="form.remoteserverport"
                        data-test-id="advancedLogSettings-input-remoteserverport"
                        :state="getValidationState($v.form.remoteserverport)"
                        :disabled="userPrivilege !== 'Administrator'"
                        type="text"
                        class="form-control"
                      />
                      <b-form-invalid-feedback
                        role="alert"
                        data-test-id="advancedLogSettings-text-remoteserverportInvalid"
                      >
                        <template v-if="!$v.form.remoteserverport.required">
                          {{ $t('global.form.fieldRequired') }}
                        </template>
                        <template
                          v-if="
                            $v.form.remoteserverport.required &&
                            !$v.form.remoteserverport.pattern
                          "
                        >
                          {{
                            $t('advancedLogSettings.advancedLogValueLimits', {
                              min: fileSizeValues.min,
                              max: fileSizeValues.max,
                            })
                          }}
                        </template>
                      </b-form-invalid-feedback>
                    </b-form-group>
                  </b-col>
                  <b-col sm="4">
                    <b-form-group>
                      <label
                        for="portType"
                        class="form-label"
                        data-test-id="advancedLogSettings-label-portType"
                      >
                        {{ $t('advancedLogSettings.portType') }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('advancedLogSettings.portTypeHelp')"
                          class="help-icon"
                          data-test-id="advancedLogSettings-icon-portTypeHelp"
                        />
                      </label>
                      <b-form-radio-group
                        v-model="form.portType"
                        data-test-id="advancedLogSettings-radioGroup-portType"
                        :disabled="userPrivilege !== 'Administrator'"
                        class="radio-group"
                      >
                        <b-form-radio
                          data-test-id="advancedLogSettings-radio-UDP"
                          value="UDP"
                          class="radio-option"
                        >
                          {{ $t('advancedLogSettings.udp') }}
                        </b-form-radio>
                        <b-form-radio
                          data-test-id="advancedLogSettings-radio-TCP"
                          value="TCP"
                          class="radio-option"
                        >
                          {{ $t('advancedLogSettings.tcp') }}
                        </b-form-radio>
                      </b-form-radio-group>
                    </b-form-group>
                  </b-col>
                </b-row>

                <!-- TLS Certificates Section (Conditional) -->
                <div
                  v-if="form.portType == 'TCP'"
                  class="advanced-log-section advanced-log-certificate-section"
                  data-test-id="advancedLogSettings-section-tlsCertificates"
                >
                  <div
                    class="advanced-log-card-subheader"
                    data-test-id="advancedLogSettings-header-tlsCertificates"
                  >
                    <icon-security />
                    {{ $t('advancedLogSettings.tlsCertificates') }}
                  </div>
                  <div class="advanced-log-row">
                    <b-row class="certificate-row">
                      <b-col cols="12" md="4" class="certificate-col">
                        <label
                          for="certificatecacertPEM-file"
                          class="d-flex align-items-center"
                          data-test-id="advancedLogSettings-label-caCertificateFile"
                        >
                          {{ $t('advancedLogSettings.caCertificateFile') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="
                              $t('advancedLogSettings.caCertificateFileHelp')
                            "
                            class="ml-1 align-middle"
                            data-test-id="advancedLogSettings-icon-caCertificateFileHelp"
                          />
                        </label>
                        <b-form-group
                          label-for="certificatecacertPEM-file"
                          class="mb-0"
                        >
                          <b-form-file
                            id="certificatecacertPEM-file"
                            v-model="form.cacertPEM"
                            data-test-id="advancedLogSettings-file-certificatecacertPEMFile"
                            accept=".pem"
                            :state="getValidationState($v.form.cacertPEM)"
                            :disabled="userPrivilege !== 'Administrator'"
                            :placeholder="$t('advancedLogSettings.chooseFile')"
                            browse-class="custom-browse-btn"
                            @input="onFileUpload($event, 'cacertPEM', 'pem')"
                          />
                          <div
                            v-if="advancedLogCacertModifiedDate"
                            class="text-muted mt-1"
                            data-test-id="advancedLogSettings-value-cacertModifiedDate"
                          >
                            Last Modified Date:
                            {{ advancedLogCacertModifiedDate | formatDate }}
                            {{ advancedLogCacertModifiedDate | formatTime }}
                          </div>
                          <b-form-invalid-feedback role="alert">
                            {{ $t('global.form.required') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </b-col>
                      <b-col cols="12" md="4" class="certificate-col">
                        <label
                          for="certificateserverCRT-file"
                          class="d-flex align-items-center"
                          data-test-id="advancedLogSettings-label-certificatefile"
                        >
                          {{ $t('advancedLogSettings.certificatefile') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="
                              $t('advancedLogSettings.certificateFileHelp')
                            "
                            class="ml-1 align-middle"
                            data-test-id="advancedLogSettings-icon-certificateFileHelp"
                          />
                        </label>
                        <b-form-group
                          label-for="certificateserverCRT-file"
                          class="mb-0"
                        >
                          <b-form-file
                            id="certificateserverCRT-file"
                            v-model="form.serverCRT"
                            data-test-id="advancedLogSettings-file-certificateserverCRTFile"
                            accept=".crt"
                            :state="getValidationState($v.form.serverCRT)"
                            :disabled="userPrivilege !== 'Administrator'"
                            :placeholder="$t('advancedLogSettings.chooseFile')"
                            browse-class="custom-browse-btn"
                            @input="onFileUpload($event, 'serverCRT', 'crt')"
                          />
                          <div
                            v-if="advancedLogServerCRTModifiedDate"
                            class="text-muted mt-1"
                            data-test-id="advancedLogSettings-value-serverCRTModifiedDate"
                          >
                            Last Modified Date:
                            {{ advancedLogServerCRTModifiedDate | formatDate }}
                            {{ advancedLogServerCRTModifiedDate | formatTime }}
                          </div>
                          <b-form-invalid-feedback role="alert">
                            {{ $t('global.form.required') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </b-col>
                      <b-col cols="12" md="4" class="certificate-col">
                        <label
                          for="certificateserverKey-file"
                          class="d-flex align-items-center"
                          data-test-id="advancedLogSettings-label-privateKey"
                        >
                          {{ $t('advancedLogSettings.privateKey') }}
                          <b-icon-question-circle
                            v-if="showHelp"
                            v-b-tooltip.hover
                            :title="$t('advancedLogSettings.privateKeyHelp')"
                            class="ml-1 align-middle"
                            data-test-id="advancedLogSettings-icon-privateKeyHelp"
                          />
                        </label>
                        <b-form-group
                          label-for="certificateserverKey-file"
                          class="mb-0"
                        >
                          <b-form-file
                            id="certificateserverKey-file"
                            v-model="form.serverKey"
                            data-test-id="advancedLogSettings-file-certificateserverKeyFile"
                            accept=".key"
                            :state="getValidationState($v.form.serverKey)"
                            :disabled="userPrivilege !== 'Administrator'"
                            :placeholder="$t('advancedLogSettings.chooseFile')"
                            browse-class="custom-browse-btn"
                            @input="onFileUpload($event, 'serverKey', 'key')"
                          />
                          <div
                            v-if="advancedLogServerKeyModifiedDate"
                            class="text-muted mt-1"
                            data-test-id="advancedLogSettings-value-serverKeyModifiedDate"
                          >
                            Last Modified Date:
                            {{ advancedLogServerKeyModifiedDate | formatDate }}
                            {{ advancedLogServerKeyModifiedDate | formatTime }}
                          </div>
                          <b-form-invalid-feedback role="alert">
                            {{ $t('global.form.required') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </b-col>
                    </b-row>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </b-form>

        <!-- Save Button -->
        <div class="save-button-container">
          <b-button
            data-test-id="advancedLogSettings-button-submit"
            form="form-advancedLogSettings"
            type="submit"
            variant="primary"
            :disabled="userPrivilege !== 'Administrator'"
          >
            <icon-save />
            {{ $t('global.action.save') }}
          </b-button>
        </div>
      </div>
    </div>
  </b-container>
</template>
<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import { mapState, mapGetters } from 'vuex';
import { requiredIf } from 'vuelidate/lib/validators';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconDocument from '@carbon/icons-vue/es/document/20';
import IconServer from '@carbon/icons-vue/es/data--base/20';
import IconSecurity from '@carbon/icons-vue/es/security/20';

export default {
  components: {
    IconSave,
    IconDocument,
    IconServer,
    IconSecurity,
  },
  mixins: [LoadingBarMixin, VuelidateMixin, BVToastMixin],
  data() {
    return {
      loading,
      showHelp: false,
      activeTab: 'localLog',
      form: {
        portType: '',
        fileSize: '',
        rotateCount: '',
        remotelogserver: '',
        remoteserverport: '',
        ServerCRT: '',
        serverCRT: '',
        serverKey: '',
      },
      advancedLogsDataInfo: '',
      advancedLogCacertModifiedDate: '',
      advancedLogServerCRTModifiedDate: '',
      advancedLogServerKeyModifiedDate: '',
      fileUploadTCP: [],
      fileUploaddetails: {},
      fileSizeValues: {
        min: 0,
        max: 65535,
      },
    };
  },
  computed: {
    ...mapState('advancedLog', ['advancedLogsData']),
    ...mapGetters('global', ['userPrivilege']),
  },
  watch: {
    advancedLogsData() {
      this.getadvancedLogsDataInfo();
    },
    activeTab() {
      this.$v.$reset();
    },
  },
  created() {
    this.initAdvancedLogSettings();
  },
  validations() {
    return {
      form: {
        fileSize: {
          required: requiredIf(function () {
            return this.activeTab === 'localLog';
          }),
          pattern: function (val) {
            if (this.activeTab !== 'localLog') return true;
            return this.validateRange(
              val,
              this.fileSizeValues.min,
              this.fileSizeValues.max,
            );
          },
        },
        remotelogserver: {
          required: requiredIf(function () {
            return this.activeTab === 'remoteLog';
          }),
          pattern: function (val) {
            if (this.activeTab !== 'remoteLog') return true;
            return this.ipValidation(val);
          },
        },
        remoteserverport: {
          required: requiredIf(function () {
            return this.activeTab === 'remoteLog';
          }),
          pattern: function (val) {
            if (this.activeTab !== 'remoteLog') return true;
            return this.validateRange(
              val,
              this.fileSizeValues.min,
              this.fileSizeValues.max,
            );
          },
        },
        cacertPEM: {
          required: requiredIf(function () {
            if (this.activeTab !== 'remoteLog') return false;
            if (
              this.form.portType == 'TCP' &&
              !this.advancedLogCacertModifiedDate
            ) {
              return true;
            }
          }),
        },
        serverCRT: {
          required: requiredIf(function () {
            if (this.activeTab !== 'remoteLog') return false;
            if (
              this.form.portType == 'TCP' &&
              !this.advancedLogServerCRTModifiedDate
            ) {
              return true;
            }
          }),
        },
        serverKey: {
          required: requiredIf(function () {
            if (this.activeTab !== 'remoteLog') return false;
            if (
              this.form.portType == 'TCP' &&
              !this.advancedLogServerKeyModifiedDate
            ) {
              return true;
            }
          }),
        },
      },
    };
  },
  methods: {
    initAdvancedLogSettings() {
      this.startLoader();
      this.$store
        .dispatch('advancedLog/getAdvancedLogsSettings')
        .finally(() => {
          this.endLoader();
        });
    },
    getadvancedLogsDataInfo() {
      this.advancedLogsDataInfo =
        this.$store.getters['advancedLog/getAdvancedLogsData']?.Oem?.Ami?.SysLog
          ?.Configuration || {};
      this.form = {
        portType: this.advancedLogsDataInfo.PortType,
        fileSize: this.advancedLogsDataInfo.FileSize,
        rotateCount: this.advancedLogsDataInfo.RotateCount,
        remotelogserver: this.advancedLogsDataInfo.RemoteLogServer,
        remoteserverport: this.advancedLogsDataInfo.RemoteServerPort,
      };
      if (this.advancedLogsDataInfo.IsCACERTExist) {
        this.advancedLogCacertModifiedDate = new Date(
          this.advancedLogsDataInfo.SyslogCACERTModifiedDate,
        );
      }
      if (this.advancedLogsDataInfo.IsServerCRTExist) {
        this.advancedLogServerCRTModifiedDate = new Date(
          this.advancedLogsDataInfo.SyslogserverCRTModifiedDate,
        );
      }
      if (this.advancedLogsDataInfo.IsServerKeyExist) {
        this.advancedLogServerKeyModifiedDate = new Date(
          this.advancedLogsDataInfo.SyslogServerKeyModifiedDate,
        );
      }
      this.$v.$reset();
    },
    onOk() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      this.startLoader();

      if (this.activeTab === 'localLog') {
        // Local Log Settings
        let params = {
          FileSize: parseInt(this.form.fileSize),
          RotateCount: this.form.rotateCount,
        };
        this.$store
          .dispatch('advancedLog/setLocalLogSettings', params)
          .then((success) => {
            this.successToast(success);
            this.initAdvancedLogSettings();
          })
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      } else if (this.activeTab === 'remoteLog') {
        // Remote Log Settings
        let params = {
          PortType: this.form.portType,
          RemoteLogServer: this.form.remotelogserver,
          RemoteServerPort: parseInt(this.form.remoteserverport),
        };
        this.$store
          .dispatch('advancedLog/setRemoteLogSettings', params)
          .then((success) => {
            this.successToast(success);
            if (this.form.portType == 'TCP') {
              this.addCertificate();
            } else {
              this.initAdvancedLogSettings();
            }
          })
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      }
    },
    onFileUpload(file, type, extension) {
      if (file) {
        let fileTypeCorrect = this.getIsFileTypeCorrect(file, extension);
        if (fileTypeCorrect) {
          if (type === 'cacertPEM') {
            this.fileUploadTCP.splice('cacertPEM', 1);
            this.fileUploaddetails.cacertPEM = {
              file: type === 'cacertPEM' ? file : this.form.cacertPEM,
              type: type,
            };
          }
          if (type === 'serverCRT') {
            this.fileUploadTCP.splice('serverCRT', 1);
            this.fileUploaddetails.serverCRT = {
              file: type === 'serverCRT' ? file : this.form.serverCRT,
              type: type,
            };
          }
          if (type === 'serverKey') {
            this.fileUploadTCP.splice('serverKey', 1);
            this.fileUploaddetails.serverKey = {
              file: type === 'serverKey' ? file : this.form.serverKey,
              type: type,
            };
          }
          this.fileUploadTCP.push(this.fileUploaddetails);
        } else {
          this.form[type] = ''; // when wrong file choosen to clear the file from the form
          this.errorToast(
            this.$t('advancedLogSettings.incorrectAdvancedCertificateFileType'),
          );
        }
      }
    },
    addCertificate() {
      this.startLoader();
      if (this.fileUploadTCP.length <= 0) {
        this.initAdvancedLogSettings();
        return;
      }
      this.fileUploadTCP.forEach((obj) => {
        Object.entries(obj).forEach((item, index, array) => {
          var file = item[1];
          var type = file.type;
          this.$store
            .dispatch('advancedLog/addAdvancedLogsCertificate', { file, type })
            .then((success) => {
              if (index === array.length - 1) {
                this.initAdvancedLogSettings();
              }
              this.successToast(success);
            })
            .catch(({ message }) => this.errorToast(message))
            .finally(() => this.endLoader());
        });
      });
    },
    getIsFileTypeCorrect(file, extension) {
      const fileTypeExtension = file.name.split('.').pop();
      return fileTypeExtension === extension;
    },
  },
};
</script>
<style scoped lang="scss">
@import './AdvancedLogSettings.scss';
</style>
