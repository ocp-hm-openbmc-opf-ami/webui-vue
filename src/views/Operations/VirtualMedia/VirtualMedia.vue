<template>
  <b-container fluid="xl">
    <!-- Header Section matching Firmware -->
    <div
      class="virtualmedia-header"
      data-test-id="virtualmedia-container-header"
    >
      <div class="virtualmedia-header-content">
        <div class="virtualmedia-header-title">
          <h1 data-test-id="virtualmedia-title-page">
            {{ $t('appPageTitle.virtualMedia') }}
            <b-icon-question-circle
              v-b-tooltip.hover
              :title="$t('pageVirtualMedia.helpToggle')"
              class="help-toggle-icon ml-2"
              font-scale="1"
              data-test-id="virtualmedia-icon-helpToggle"
              @click="showHelp = !showHelp"
            />
          </h1>
        </div>
        <p
          class="virtualmedia-header-desc"
          data-test-id="virtualmedia-text-description"
        >
          {{ $t('pageVirtualMedia.description') }}
        </p>
      </div>
    </div>

    <!-- License Warning -->
    <div v-if="!LicenseState(licenseName)">
      <b-alert
        show
        variant="warning"
        class="license-alert"
        data-test-id="virtualmedia-banner-licenseExpired"
      >
        {{ $t('license.licenseExpired') }}
        <a
          href="#/settings/license"
          data-test-id="virtualmedia-link-licensePage"
        >
          {{ $t('license.licensePageLink') }}
        </a>
      </b-alert>
    </div>

    <div v-else>
      <license-expiry-alert :license-name="licenseName" />
      <!-- Permission Alerts -->
      <div v-if="!virtualMediaAccess">
        <b-alert
          show
          variant="danger"
          class="permission-alert"
          data-test-id="virtualmedia-banner-permissionRestricted"
          >{{ $t('pageVirtualMedia.permissionRestricted') }}</b-alert
        >
      </div>

      <div v-if="virtualMediaAccess">
        <div v-if="!virtualMediaServiceEnabledAccess">
          <b-alert
            show
            variant="warning"
            class="service-alert"
            data-test-id="virtualmedia-banner-disabledVirtualMediaService"
            >{{ $t('pageVirtualMedia.disabledVirtualMediaService') }}</b-alert
          >
        </div>

        <div v-else class="virtualmedia-section">
          <!-- Load Image from Web Browser Section -->
          <div
            class="virtualmedia-section-card"
            data-test-id="virtualmedia-section-virtualMediaSubTitleFirst"
          >
            <div
              class="virtualmedia-section-card-header"
              data-test-id="virtualmedia-header-virtualMediaSubTitleFirst"
            >
              <icon-upload class="header-icon" />
              <span
                class="virtualmedia-section-card-header-title"
                data-test-id="virtualmedia-title-virtualMediaSubTitleFirst"
              >
                {{ $t('pageVirtualMedia.virtualMediaSubTitleFirst') }}
              </span>
            </div>
            <div class="virtualmedia-section-card-content">
              <!-- Media Already Redirected Alert -->
              <div v-if="mediaAlreadyRedirected.length" class="mb-3">
                <b-alert
                  show
                  variant="warning"
                  class="redirect-alert"
                  data-test-id="virtualmedia-banner-mediaAlreadyRedirected"
                >
                  {{
                    $t('pageVirtualMedia.mediaAlreadyRedirected', {
                      Slot: slotString(),
                    })
                  }}
                </b-alert>
              </div>

              <b-row>
                <b-col
                  v-for="(dev, $index) in proxyDevices"
                  :key="$index"
                  md="6"
                  class="mb-4"
                >
                  <div
                    class="device-card"
                    :data-test-id="`virtualmedia-card-proxyDevice-${$index}`"
                  >
                    <div class="device-card-header">
                      <h5
                        class="device-card-title"
                        :data-test-id="`virtualmedia-title-proxyDevice-${$index}`"
                      >
                        {{ dev.id }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('pageVirtualMedia.selectImage')"
                          class="card-header-help-icon"
                          font-scale="0.9"
                          :data-test-id="`virtualmedia-icon-proxyDeviceHelp-${$index}`"
                        />
                      </h5>
                      <div
                        class="device-status"
                        :class="{ active: dev.isActive }"
                        :data-test-id="`virtualmedia-status-proxyDevice-${$index}`"
                      >
                        {{ dev.isActive ? 'Active' : 'Inactive' }}
                      </div>
                    </div>
                    <div class="device-card-body">
                      <b-alert
                        v-if="isEmmcRedirected(dev)"
                        show
                        variant="warning"
                        class="redirect-alert"
                        :data-test-id="`virtualmedia-banner-emmcSlotInUse-${$index}`"
                      >
                        {{
                          $t('pageVirtualMedia.emmcSlotInUse', {
                            Slot: dev.id,
                          })
                        }}
                      </b-alert>

                      <!-- File Upload Section -->
                      <div v-if="!dev.isActive" class="file-upload-section">
                        <b-form-group class="file-upload-group">
                          <div v-if="!dev.file" class="custom-file">
                            <b-form-file
                              :id="concatId(dev.id)"
                              v-model="dev.file"
                              :disabled="isNotAdmin"
                              accept=".iso, .img, .ima, .nrg"
                              :data-test-id="`virtualmedia-input-${concatId(dev.id)}`"
                              class="custom-file-input"
                              @input="validateFile(dev)"
                            />
                            <label
                              :for="concatId(dev.id)"
                              class="custom-file-label"
                              :data-test-id="`virtualmedia-label-chooseFile-${$index}`"
                            >
                              {{ $t('pageBackupAndRestore.chooseFile') }}
                            </label>
                          </div>

                          <!-- Selected File Display -->
                          <div
                            v-if="dev.file && !dev.isActive"
                            class="selected-file-display"
                          >
                            <div class="file-info">
                              <icon-document class="file-icon" />
                              <span
                                class="file-name"
                                :data-test-id="`virtualmedia-value-selectedFileName-${$index}`"
                                >{{ dev.file.name }}</span
                              >
                              <b-button
                                variant="link"
                                class="clear-file-btn"
                                :disabled="isButtonDisabled"
                                :title="
                                  $t('global.fileUpload.clearSelectedFile')
                                "
                                :data-test-id="`virtualmedia-button-clearFile-${$index}`"
                                @click="clearFile(dev)"
                              >
                                <icon-close />
                              </b-button>
                            </div>
                          </div>

                          <b-form-invalid-feedback
                            v-if="!dev.file"
                            role="alert"
                          >
                            {{ $t('global.form.required') }}
                          </b-form-invalid-feedback>
                        </b-form-group>
                      </div>

                      <!-- Active File Display -->
                      <div v-if="dev.isActive" class="active-file-display">
                        <div class="file-info">
                          <icon-document class="file-icon" />
                          <span
                            class="file-name"
                            :data-test-id="`virtualmedia-value-activeFileName-${$index}`"
                          >
                            {{
                              dev.file
                                ? dev.file.name
                                : dev.data && dev.data.Image
                            }}
                          </span>
                        </div>
                      </div>

                      <!-- Action Buttons -->
                      <div class="action-buttons">
                        <b-button
                          v-if="!dev.isActive"
                          variant="primary"
                          :disabled="!dev.file || isButtonDisabled"
                          :data-test-id="`virtualmedia-button-start-${concatId(dev.id)}`"
                          @click="handleActionClick(startVM, dev)"
                        >
                          <icon-start class="btn-icon" />
                          {{ $t('pageVirtualMedia.start') }}
                        </b-button>

                        <b-button
                          v-if="dev.isActive"
                          variant="primary"
                          :disabled="
                            isButtonDisabled ||
                            (dev.id == 'Slot_0'
                              ? !slot0Started
                              : dev.id == 'Slot_1'
                                ? !slot1Started
                                : !dev.file)
                          "
                          :data-test-id="`virtualmedia-button-stop-${concatId(dev.id)}`"
                          @click="handleActionClick(stopVM, dev)"
                        >
                          <icon-stop class="btn-icon" />
                          {{ $t('pageVirtualMedia.stop') }}
                        </b-button>
                      </div>
                    </div>
                  </div>
                </b-col>
              </b-row>
            </div>
          </div>

          <!-- Load Image from External Server Section -->
          <div
            v-if="loadImageFromExternalServer"
            class="virtualmedia-section-card"
            data-test-id="virtualmedia-section-virtualMediaSubTitleSecond"
          >
            <div
              class="virtualmedia-section-card-header"
              data-test-id="virtualmedia-header-virtualMediaSubTitleSecond"
            >
              <icon-connection class="header-icon" />
              <span
                class="virtualmedia-section-card-header-title"
                data-test-id="virtualmedia-title-virtualMediaSubTitleSecond"
              >
                {{ $t('pageVirtualMedia.virtualMediaSubTitleSecond') }}
              </span>
            </div>
            <div class="virtualmedia-section-card-content">
              <b-row>
                <b-col
                  v-for="(device, $index) in legacyDevices"
                  :key="$index"
                  md="6"
                  class="mb-4"
                >
                  <div
                    class="device-card legacy-device"
                    :data-test-id="`virtualmedia-card-legacyDevice-${$index}`"
                  >
                    <div class="device-card-header">
                      <h5
                        class="device-card-title"
                        :data-test-id="`virtualmedia-title-legacyDevice-${$index}`"
                      >
                        {{ device.id }}
                        <b-icon-question-circle
                          v-if="showHelp"
                          v-b-tooltip.hover
                          :title="$t('pageVirtualMedia.selectImage')"
                          class="card-header-help-icon"
                          font-scale="0.9"
                          :data-test-id="`virtualmedia-icon-legacyDeviceHelp-${$index}`"
                        />
                      </h5>
                      <div
                        class="device-status"
                        :class="{ active: device.isActive }"
                        :data-test-id="`virtualmedia-status-legacyDevice-${$index}`"
                      >
                        {{ device.isActive ? 'Active' : 'Inactive' }}
                      </div>
                    </div>
                    <div class="device-card-body">
                      <!-- eMMC Redirection Alert -->
                      <div
                        v-if="
                          (device.id === 'Slot_2' || device.id === 'Slot_3') &&
                          device.image &&
                          device.image.startsWith('/tmp/lmedia/')
                        "
                        class="mb-3"
                      >
                        <b-alert
                          show
                          variant="warning"
                          class="redirect-alert"
                          :data-test-id="`virtualmedia-banner-emmcRedirected-${$index}`"
                        >
                          {{
                            device.id === 'Slot_2'
                              ? 'Slot2 redirected with eMMC image.'
                              : 'Slot3 redirected with eMMC image.'
                          }}
                        </b-alert>
                      </div>

                      <!-- Action Buttons -->
                      <div
                        v-if="
                          !(
                            (device.id === 'Slot_2' ||
                              device.id === 'Slot_3') &&
                            device.image &&
                            device.image.startsWith('/tmp/lmedia/')
                          )
                        "
                        class="action-buttons legacy-actions"
                      >
                        <b-button
                          variant="primary"
                          :disabled="device.isActive || isNotAdmin"
                          :data-test-id="`virtualmedia-button-configure-${device.id.toLowerCase()}`"
                          @click="configureConnection(device)"
                        >
                          <icon-connection class="btn-icon" />
                          {{ $t('pageVirtualMedia.configureConnection') }}
                        </b-button>

                        <b-button
                          v-if="!device.isActive"
                          variant="primary"
                          :disabled="
                            !device.serverUri ||
                            isButtonDisabled ||
                            isPasswordRequired(device)
                          "
                          :data-test-id="`virtualmedia-button-start-legacy-${device.id.toLowerCase()}`"
                          @click="handleActionClick(startLegacy, device)"
                        >
                          <icon-start class="btn-icon" />
                          {{ $t('pageVirtualMedia.start') }}
                        </b-button>
                        <b-button
                          v-if="device.isActive"
                          variant="primary"
                          :disabled="isButtonDisabled"
                          :data-test-id="`virtualmedia-button-stop-legacy-${device.id.toLowerCase()}`"
                          @click="handleActionClick(stopLegacy, device)"
                        >
                          <icon-stop class="btn-icon" />
                          {{ $t('pageVirtualMedia.stop') }}
                        </b-button>
                      </div>
                    </div>
                  </div>
                </b-col>
              </b-row>
            </div>
          </div>

          <modal-configure-connection
            :connection="modalConfigureConnection"
            @ok="saveConnection"
          />
          <div
            v-if="
              systemInfoLoaded &&
              virtualMediaServiceEnabledAccess &&
              availableLocalMedia.length
            "
            :show-help="showHelp"
            :virtual-media-service-enabled-access="
              virtualMediaServiceEnabledAccess
            "
            class="virtualmedia-section-card"
            data-test-id="virtualmedia-tabs-localMedia"
          >
            <div class="virtualmedia-section-card-header">
              <div
                class="virtualmedia-section-card-header-title local-media-tabs"
              >
                <button
                  v-for="medium in availableLocalMedia"
                  :key="medium"
                  type="button"
                  class="local-media-tab"
                  :class="{ active: selectedLocalMedia === medium }"
                  :aria-pressed="selectedLocalMedia === medium"
                  :data-test-id="`virtualmedia-button-tab-${medium}`"
                  @click="selectedLocalMedia = medium"
                >
                  <icon-chip class="tab-icon" />
                  <span class="tab-label">
                    {{
                      $t(
                        medium === 'emmc'
                          ? 'pageVirtualMedia.eMMC.title'
                          : 'pageVirtualMedia.SD.title',
                      )
                    }}
                  </span>
                </button>
              </div>
            </div>
            <div>
              <emmc-redirection
                v-if="selectedLocalMedia === 'emmc'"
                :show-header="false"
                :show-help="showHelp"
                :virtual-media-service-enabled-access="
                  virtualMediaServiceEnabledAccess
                "
              />
              <sd-redirection
                v-else-if="selectedLocalMedia === 'sd'"
                :show-header="false"
                :show-help="showHelp"
                :virtual-media-service-enabled-access="
                  virtualMediaServiceEnabledAccess
                "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
// import PageTitle from '@/components/Global/PageTitle';
// import PageSection from '@/components/Global/PageSection';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import LicenseExpiryAlert from '@/components/Global/LicenseExpiryAlert';
import ModalConfigureConnection from './ModalConfigureConnection';
import NbdServer from '@/utilities/NBDServer';
// import FormFile from '@/components/Global/FormFile';
import { mapState, mapMutations } from 'vuex';
import IconStop from '@carbon/icons-vue/es/stop/20';
import IconStart from '@carbon/icons-vue/es/run/20';
import IconConnection from '@carbon/icons-vue/es/connection--send/20';
import IconUpload from '@carbon/icons-vue/es/upload/20';
import IconDocument from '@carbon/icons-vue/es/document/20';
import IconClose from '@carbon/icons-vue/es/close/20';
import IconChip from '@carbon/icons-vue/es/chip/20';
import EmmcRedirection from './EmmcRedirection.vue';
import SDRedirection from './SDRedirection.vue';

//license checking
import LicensecheckMixin from '@/components/Mixins/LicensecheckMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import RuntimeConfig from '@/utilities/RuntimeConfig';

export default {
  name: 'VirtualMedia',
  components: {
    LicenseExpiryAlert,
    // PageTitle,
    // PageSection,
    ModalConfigureConnection,
    // FormFile,
    IconStop,
    IconStart,
    IconConnection,
    IconUpload,
    IconDocument,
    IconClose,
    IconChip,
    EmmcRedirection,
    'sd-redirection': SDRedirection,
  },
  mixins: [BVToastMixin, LoadingBarMixin, LicensecheckMixin],
  data() {
    return {
      availableLocalMedia: [],
      selectedLocalMedia: null,
      showHelp: false,
      isButtonDisabled: false,
      modalConfigureConnection: null,
      loadImageFromExternalServer:
        process.env.VUE_APP_VIRTUAL_MEDIA_LIST_ENABLED === 'true'
          ? true
          : false,
      licenseName: 'MEDIA',
      systemInfoLoaded: false,
      isMultiHostSupportEnabled: RuntimeConfig.isMultiHostEnabled(),
    };
  },
  computed: {
    ...mapState('global', ['virtualMediaServiceEnabledAccess']),
    ...mapState('virtualMedia', ['slot0File', 'slot1File']),
    ...mapGetters('global', ['userPrivilege']),
    isNotAdmin() {
      return this.userPrivilege !== privilegesId.admin;
    },
    proxyDevices() {
      return this.$store.getters['virtualMedia/proxyDevices'];
    },
    virtualMediaAccess() {
      return this.$store.getters['virtualMedia/virtualMediaAccess'];
    },
    mediaAlreadyRedirected() {
      return this.$store.getters['virtualMedia/mediaAlreadyRedirected'];
    },
    legacyDevices() {
      return this.$store.getters['virtualMedia/legacyDevices'];
    },
    vmStarted: {
      get() {
        return this.$store.getters['virtualMedia/vmStarted'];
      },
      set(newValue) {
        return newValue;
      },
    },
    slot0Started: {
      get() {
        return this.$store.getters['virtualMedia/slot0Started'];
      },
      set(newValue) {
        return newValue;
      },
    },
    slot1Started: {
      get() {
        return this.$store.getters['virtualMedia/slot1Started'];
      },
      set(newValue) {
        return newValue;
      },
    },
    legacyStarted: {
      get() {
        return this.$store.getters['virtualMedia/legacyStarted'];
      },
      set(newValue) {
        return newValue;
      },
    },
  },
  created() {
    this.$store.dispatch('global/getSystemInfo').then(() => {
      this.systemInfoLoaded = true;
      this.resetSlotArray();
      this.getVirtualMedia();
      if (
        !this.isMultiHostSupportEnabled &&
        this.virtualMediaServiceEnabledAccess &&
        this.virtualMediaAccess
      ) {
        this.getAvailableLocalMedia();
      }
      this.$root.$on('stop-vmedia', () => {
        this.proxyDevices.forEach((dev) => this.stopVM(dev));
      });
    });
  },
  methods: {
    ...mapMutations('virtualMedia', [
      'setSlot0File',
      'setSlot1File',
      'resetSlotArray',
    ]),
    async getAvailableLocalMedia() {
      this.availableLocalMedia = [];
      this.selectedLocalMedia = null;
      try {
        this.availableLocalMedia = await this.$store.dispatch(
          'virtualMedia/getAvailableLocalMedia',
        );
        this.selectedLocalMedia = this.availableLocalMedia[0] || null;
      } catch ({ message }) {
        this.errorToast(message);
      }
    },
    getVirtualMedia() {
      this.startLoader();
      this.$store
        .dispatch('virtualMedia/getData')
        .then(() => {
          this.proxyDevices.forEach((dev) => {
            if (dev.nbd && !dev.isActive) {
              this.stopVM(dev);
            }
          });
        })
        .catch(({ message }) => {
          if (this.virtualMediaServiceEnabledAccess) {
            this.errorToast(message);
          }
        })
        .finally(() => this.endLoader());
    },
    slotString() {
      if (this.mediaAlreadyRedirected.length == 1) {
        return this.mediaAlreadyRedirected[0];
      } else return 'Slot_0 and Slot_1';
    },
    startVM(device) {
      const token = this.$store.getters['authentication/token'];
      device.nbd = new NbdServer(
        `wss://${window.location.host}${device.websocket}`,
        device.file,
        device.id,
        token,
      );
      device.nbd.socketStarted = () => {
        this.successToast(this.$t('pageVirtualMedia.toast.serverRunning'));
        if (device.id == 'Slot_0') {
          this.$store.state.virtualMedia.slot0Started = true;
          this.$store.state.virtualMedia.slot0Nbd = device.nbd;
        } else if (device.id == 'Slot_1') {
          this.$store.state.virtualMedia.slot1Started = true;
          this.$store.state.virtualMedia.slot1Nbd = device.nbd;
        }
      };
      device.nbd.errorReadingFile = () => {
        this.errorToast(this.$t('pageVirtualMedia.toast.errorReadingFile'));
        if (device.id == 'Slot_0') {
          this.$store.state.virtualMedia.slot0Started = false;
          this.$store.state.virtualMedia.slot0Nbd = null;
        } else if (device.id == 'Slot_1') {
          this.$store.state.virtualMedia.slot1Started = false;
          this.$store.state.virtualMedia.slot1Nbd = null;
        }
      };
      device.nbd.socketClosed = (code) => {
        if (code === 1000)
          this.successToast(
            this.$t('pageVirtualMedia.toast.serverClosedSuccessfully'),
          );
        else
          this.errorToast(
            this.$t('pageVirtualMedia.toast.serverClosedWithErrors'),
          );
        if (device.id == 'Slot_0') {
          this.$store.state.virtualMedia.slot0Started = false;
          this.$store.state.virtualMedia.slot0Nbd = null;
        } else if (device.id == 'Slot_1') {
          this.$store.state.virtualMedia.slot1Started = false;
          this.$store.state.virtualMedia.slot1Nbd = null;
        }
        this.getVirtualMedia();
        device.file = null;
        device.isActive = false;
        this.$store.state.virtualMedia.vmStarted = --this.vmStarted;
      };
      this.$store.state.virtualMedia.vmStarted = ++this.vmStarted;
      device.nbd.start();
      device.isActive = true;
    },
    stopVM(device) {
      if (device.nbd) {
        device.nbd.stop();
      }

      // Clear the stored file name when stopping redirection
      if (device.id === 'Slot_0') {
        this.setSlot0File(null);
      } else if (device.id === 'Slot_1') {
        this.setSlot1File(null);
      }
    },
    startLegacy(connectionData) {
      var data = {};
      switch (connectionData.transferProtocolType) {
        case 'NFS':
          data.Image =
            'nfs://' +
            connectionData.serverUri +
            ':' +
            connectionData.imagePath;
          break;
        case 'CIFS':
          data.Image =
            'smb://' +
            connectionData.serverUri +
            ':' +
            connectionData.imagePath;
          break;
        case 'HTTPS':
          data.Image =
            'https://' +
            connectionData.serverUri +
            ':' +
            connectionData.imagePath;
          break;
      }
      if (connectionData.transferProtocolType !== 'NFS') {
        data.UserName = connectionData.username;
        data.Password = connectionData.password;
      }
      data.WriteProtected = !connectionData.isRW;
      data.TransferProtocolType = connectionData.transferProtocolType;
      data.Inserted = true;
      this.startLoader();
      this.$store
        .dispatch('virtualMedia/mountImage', {
          id: connectionData.id,
          data: data,
        })
        .then(() => {
          this.$store.state.virtualMedia.legacyStarted = ++this.legacyStarted;
          this.successToast(
            this.$t('pageVirtualMedia.toast.serverConnectionEstablished'),
          );
          connectionData.isActive = true;
        })
        .catch(({ message }) => {
          this.errorToast(message);
          this.isActive = false;
        })
        .finally(() => {
          this.getVirtualMedia();
          this.endLoader();
        });
    },
    stopLegacy(connectionData) {
      this.$store
        .dispatch('virtualMedia/unmountImage', connectionData.id)
        .then(() => {
          this.$store.state.virtualMedia.legacyStarted = --this.legacyStarted;
          this.successToast(
            this.$t('pageVirtualMedia.toast.serverClosedSuccessfully'),
          );
          connectionData.isActive = false;
          connectionData.password = '';
          connectionData.username = '';
          if (
            connectionData.transferProtocolType === 'CIFS' ||
            connectionData.transferProtocolType === 'HTTPS'
          ) {
            if (connectionData.password === '') {
              this.infoToast(this.$t('pageVirtualMedia.toast.infoMessage'), {
                title: this.$t('pageVirtualMedia.toast.infoTitle'),
              });
            }
          }
        })
        .catch(() => {
          this.errorToast(this.$t('pageVirtualMedia.toast.errorUnmounting'));
          connectionData.password = '';
          connectionData.username = '';
        })
        .finally(() => {
          this.getVirtualMedia();
          this.endLoader();
        });
    },
    saveConnection(connectionData) {
      this.modalConfigureConnection.serverUri = connectionData.serverUri;
      this.modalConfigureConnection.imagePath = connectionData.imagePath;
      this.modalConfigureConnection.username = connectionData.username;
      this.modalConfigureConnection.password = connectionData.password;
      this.modalConfigureConnection.isRW = connectionData.isRW;
      this.modalConfigureConnection.transferProtocolType =
        connectionData.transferProtocolType;
    },
    configureConnection(connectionData) {
      const storeData = this.$store.getters['virtualMedia/slotData'];
      const matchedElement = storeData.find(
        (element) => element.data.id === connectionData.id,
      );
      if (matchedElement) {
        connectionData.username = matchedElement.data.username || '';
        connectionData.password = matchedElement.data.password || '';
        connectionData.isRW =
          matchedElement.data.isRW !== undefined
            ? matchedElement.data.isRW
            : false;
      }
      connectionData.password = '';
      this.modalConfigureConnection = connectionData;
      this.$bvModal.show('configure-connection');
    },
    concatId(val) {
      return val.split(' ').join('_').toLowerCase();
    },
    clearFile(dev) {
      dev.file = null;
      if (dev.id === 'Slot_0') {
        this.setSlot0File(null);
      } else if (dev.id === 'Slot_1') {
        this.setSlot1File(null);
      }
    },
    handleActionClick(action, param) {
      this.disableButtonsforTime(5000);
      action(param);
    },
    disableButtonsforTime(delay) {
      this.isButtonDisabled = true;
      setTimeout(() => {
        this.isButtonDisabled = false;
      }, delay);
    },
    validateFile(dev) {
      const validExtensions = ['iso', 'img', 'ima', 'nrg'];
      const file = dev.file;
      if (file) {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        if (!validExtensions.includes(fileExtension)) {
          dev.file = null;
          this.errorToast(this.$t('pageVirtualMedia.toast.invalidFileType'));
          return;
        }
        // Check file size - must be at least 600 KB for .iso and .nrg files only
        const extensionsRequiringMinSize = ['iso', 'nrg'];
        if (extensionsRequiringMinSize.includes(fileExtension)) {
          const minFileSize = 600 * 1024; // 600 KB in bytes
          if (file.size < minFileSize) {
            dev.file = null;
            this.errorToast(
              this.$t('pageVirtualMedia.toast.virtualMediaErrorFileTooSmall'),
            );
            return;
          }
        }
      }
      if (dev.id === 'Slot_0') {
        this.setSlot0File(file);
      } else if (dev.id === 'Slot_1') {
        this.setSlot1File(file);
      }
    },
    isPasswordRequired(device) {
      // Check if password is required for CIFS or HTTPS
      const needsPassword =
        ['CIFS', 'HTTPS'].includes(device.transferProtocolType) &&
        (!device.password || device.password.trim() === '');
      return needsPassword;
    },
    isEmmcRedirected(device) {
      return Boolean(
        device.data &&
          device.data.Image &&
          device.data.Image.startsWith('/tmp/lmedia/'),
      );
    },
  },
};
</script>

<style lang="scss" scoped>
@import './VirtualMedia.scss';
.clear-selected-file {
  display: flex;
  align-items: center;
  background-color: theme-color('light');
  word-break: break-word; // break long file name into multiple lines
  .btn {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;

    &:focus {
      box-shadow: inset 0 0 0 2px theme-color('primary');
    }
  }
}
</style>
