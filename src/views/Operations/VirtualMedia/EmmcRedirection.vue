<!-- EmmcRedirection.vue -->
<template>
  <div
    :class="{ 'virtualmedia-section-card': showHeader }"
    data-test-id="emmcRedirection-section-emmc"
  >
    <div
      v-if="showHeader"
      class="virtualmedia-section-card-header"
      data-test-id="emmcRedirection-header-emmc"
    >
      <icon-chip class="header-icon" />
      <span
        class="virtualmedia-section-card-header-title"
        data-test-id="emmcRedirection-title-emmc"
      >
        {{ $t('pageVirtualMedia.eMMC.title') }}
      </span>
    </div>
    <div class="virtualmedia-section-card-content">
      <b-row class="emmc-row">
        <!-- Memory Usage Table -->
        <b-col sm="6" xl="4" class="d-flex flex-column">
          <div
            class="emmc-panel"
            data-test-id="emmcRedirection-card-memoryUsage"
          >
            <!-- <b-card no-body class="h-100 emmc-memory-card"> -->
            <b-card-header class="emmc-card-header">
              <div class="header-content">
                <icon-chip class="header-icon" />
                <h3
                  class="header-title"
                  data-test-id="emmcRedirection-title-memoryUsage"
                >
                  {{ $t('pageVirtualMedia.eMMC.memoryUsage') }}
                </h3>
              </div>
            </b-card-header>
            <b-card-body class="emmc-card-body">
              <div v-if="loading" class="loading-state">
                <b-spinner
                  small
                  class="loading-spinner"
                  data-test-id="emmcRedirection-spinner-loadingMemoryData"
                ></b-spinner>
                <div
                  class="loading-text"
                  data-test-id="emmcRedirection-text-loadingMemoryData"
                >
                  {{ $t('pageVirtualMedia.eMMC.loadingMemoryData') }}
                </div>
              </div>
              <div v-else-if="memoryData" class="memory-data-container">
                <b-table-simple
                  bordered
                  class="memory-table"
                  data-test-id="emmcRedirection-table-memory"
                >
                  <colgroup>
                    <col class="memory-label-column" />
                    <col class="memory-value-column" />
                  </colgroup>
                  <b-tbody>
                    <b-tr class="memory-row">
                      <b-td
                        class="memory-label"
                        data-test-id="emmcRedirection-label-totalSize"
                        >{{ $t('pageVirtualMedia.eMMC.totalSize') }}</b-td
                      >
                      <b-td
                        class="memory-value"
                        data-test-id="emmcRedirection-value-totalSize"
                        >{{ memoryData.Total }}
                        {{ memoryData.TotalUnit || 'Mb' }}</b-td
                      >
                    </b-tr>
                    <b-tr class="memory-row">
                      <b-td
                        class="memory-label"
                        data-test-id="emmcRedirection-label-usedSize"
                        >{{ $t('pageVirtualMedia.eMMC.usedSize') }}</b-td
                      >
                      <b-td
                        class="memory-value"
                        data-test-id="emmcRedirection-value-usedSize"
                        >{{ memoryData.Used }}
                        {{ memoryData.UsedUnit || 'Mb' }}</b-td
                      >
                    </b-tr>
                    <b-tr class="memory-row">
                      <b-td
                        class="memory-label"
                        data-test-id="emmcRedirection-label-freeSize"
                        >{{ $t('pageVirtualMedia.eMMC.freeSize') }}</b-td
                      >
                      <b-td
                        class="memory-value"
                        data-test-id="emmcRedirection-value-freeSize"
                        >{{ memoryData.Free }}
                        {{ memoryData.FreeUnit || 'Mb' }}</b-td
                      >
                    </b-tr>
                    <b-tr
                      v-if="redirectionImage"
                      class="memory-row active-image-row"
                    >
                      <b-td
                        class="memory-label"
                        data-test-id="emmcRedirection-label-activeRedirectionImage"
                        >{{
                          $t('pageVirtualMedia.eMMC.activeRedirectionImage')
                        }}</b-td
                      >
                      <b-td
                        class="memory-value active-image"
                        data-test-id="emmcRedirection-value-activeRedirectionImage"
                        >{{ redirectionImage }}</b-td
                      >
                    </b-tr>
                  </b-tbody>
                </b-table-simple>
              </div>
              <b-alert
                v-else
                show
                variant="danger"
                class="memory-error"
                data-test-id="emmcRedirection-banner-unableToLoadMemory"
                >{{ $t('pageVirtualMedia.eMMC.unableToLoadMemory') }}</b-alert
              >
            </b-card-body>
          </div>
        </b-col>

        <!-- Image Selection and Actions -->
        <b-col sm="12" xl="8" class="d-flex flex-column">
          <div
            class="emmc-panel"
            data-test-id="emmcRedirection-card-imageManagement"
          >
            <!-- <b-card no-body class="emmc-controls-card"> -->
            <b-card-header class="emmc-card-header">
              <div class="header-content">
                <icon-folder class="header-icon" />
                <h3
                  class="header-title"
                  data-test-id="emmcRedirection-title-imageManagement"
                >
                  {{ $t('pageVirtualMedia.eMMC.imageManagement') }}
                </h3>
              </div>
            </b-card-header>
            <b-card-body class="emmc-card-body">
              <div class="emmc-table-container">
                <div class="table-header">
                  <h5
                    class="table-title"
                    data-test-id="emmcRedirection-title-imageList"
                  >
                    {{ $t('pageVirtualMedia.eMMC.imageList') }}
                    <b-icon-question-circle
                      v-if="showHelp"
                      v-b-tooltip.hover
                      :title="$t('pageVirtualMedia.selectImage')"
                      class="card-header-help-icon"
                      font-scale="0.9"
                      data-test-id="emmcRedirection-icon-imageListHelp"
                    />
                  </h5>
                  <div class="table-upload-controls">
                    <b-form-file
                      v-if="!uploadFile"
                      :key="fileInputKey"
                      v-model="uploadFile"
                      :state="fileValidationState"
                      :placeholder="
                        $t('pageVirtualMedia.eMMC.choosePlaceholder')
                      "
                      :browse-text="$t('global.action.browse')"
                      accept=".iso,.img,.nrg,.ima"
                      :disabled="isUploadInProgress"
                      size="sm"
                      class="emmc-file-input"
                      data-test-id="emmc-input-file"
                      @input="handleFileSelect"
                    ></b-form-file>
                    <div v-else class="selected-file-display">
                      <div class="file-info">
                        <icon-document class="file-icon" />
                        <span
                          class="file-name"
                          data-test-id="emmcRedirection-value-uploadFileName"
                          >{{ uploadFile.name }}</span
                        >
                        <b-button
                          variant="link"
                          class="clear-file-btn"
                          :disabled="isUploadInProgress || isButtonDisabled"
                          :title="$t('global.fileUpload.clearSelectedFile')"
                          data-test-id="emmcRedirection-button-clearUploadFile"
                          @click="clearUploadFile"
                        >
                          <icon-close />
                        </b-button>
                      </div>
                    </div>
                    <b-button
                      v-if="uploadFile"
                      data-test-id="emmcRedirection-button-handleUploadSubmit"
                      variant="primary"
                      size="sm"
                      class="emmc-upload-btn"
                      :disabled="
                        fileError || isUploadInProgress || isButtonDisabled
                      "
                      @click="handleUploadSubmit"
                    >
                      <b-spinner
                        v-if="isUploadInProgress"
                        small
                        class="btn-spinner"
                      ></b-spinner>
                      <icon-upload v-else class="btn-icon" />
                      {{
                        isUploadInProgress
                          ? $t('pageVirtualMedia.eMMC.uploading')
                          : $t('global.action.upload')
                      }}
                    </b-button>
                  </div>
                </div>
                <b-table
                  :items="tableItems"
                  :fields="fields"
                  hover
                  responsive
                  sticky-header="320px"
                  class="emmc-table"
                  data-test-id="emmcRedirection-table-images"
                >
                  <template #head(imageName)="data">
                    <div
                      class="table-header-cell"
                      data-test-id="emmcRedirection-header-imageName"
                    >
                      <!-- <icon-document class="table-header-icon" /> -->
                      {{ data.label }}
                    </div>
                  </template>
                  <template #head(imageSize)="data">
                    <div
                      class="table-header-cell"
                      data-test-id="emmcRedirection-header-imageSize"
                    >
                      <!-- <icon-folder class="table-header-icon" /> -->
                      {{ data.label }}
                    </div>
                  </template>
                  <template #head(status)="data">
                    <div
                      class="table-header-cell"
                      data-test-id="emmcRedirection-header-status"
                    >
                      {{ data.label }}
                    </div>
                  </template>
                  <template #head(actions)="data">
                    <div
                      class="table-header-cell"
                      data-test-id="emmcRedirection-header-actions"
                    >
                      <!-- <icon-settings class="table-header-icon" /> -->
                      {{ data.label }}
                    </div>
                  </template>
                  <template #cell(imageName)="{ item, index }">
                    <div class="image-name-cell">
                      <!-- <icon-document class="cell-icon" /> -->
                      <span
                        class="image-name"
                        :data-test-id="`emmcRedirection-cell-imageName-${index}`"
                        >{{ item.imageName }}</span
                      >
                    </div>
                  </template>
                  <template #cell(imageSize)="{ item, index }">
                    <div class="image-size-cell">
                      <span
                        class="size-value"
                        :data-test-id="`emmcRedirection-cell-imageSize-${index}`"
                        >{{ item.imageSize }}</span
                      >
                    </div>
                  </template>
                  <template #cell(status)="{ item, index }">
                    <span
                      class="status-badge"
                      :class="item.isActive ? 'active-badge' : 'inactive-badge'"
                      :data-test-id="`emmcRedirection-status-image-${index}`"
                    >
                      {{ item.isActive ? 'Active' : 'Inactive' }}
                    </span>
                  </template>
                  <template #cell(actions)="{ item, index }">
                    <div class="action-buttons">
                      <b-button
                        :data-test-id="`emmcRedirection-button-handleStart-${index}`"
                        variant="outline-success"
                        size="sm"
                        class="action-btn start-btn"
                        :disabled="isAnyRedirectionActive || isButtonDisabled"
                        :title="
                          isAnyRedirectionActive
                            ? $t('pageVirtualMedia.eMMC.stopActiveRedirection')
                            : $t('global.action.start')
                        "
                        @click="handleStart(item)"
                      >
                        <icon-start />
                      </b-button>
                      <b-button
                        :data-test-id="`emmcRedirection-button-handleStop-${index}`"
                        variant="outline-warning"
                        size="sm"
                        class="action-btn stop-btn"
                        :disabled="!item.isActive || isButtonDisabled"
                        :title="$t('global.action.stop')"
                        @click="handleStop(item)"
                      >
                        <icon-stop />
                      </b-button>
                      <b-button
                        :data-test-id="`emmcRedirection-button-handleDelete-${index}`"
                        variant="outline-danger"
                        size="sm"
                        class="action-btn delete-btn"
                        :disabled="item.isActive || isButtonDisabled"
                        :title="$t('global.action.delete')"
                        @click="handleDelete(item)"
                      >
                        <icon-delete />
                      </b-button>
                    </div>
                  </template>
                </b-table>
              </div>
            </b-card-body>
          </div>
        </b-col>
      </b-row>
    </div>

    <!-- Redirection Modal -->
    <b-modal
      id="modal-redirect"
      :title="$t('pageVirtualMedia.eMMC.startRedirection')"
      data-test-id="emmcRedirection-modal-redirect"
      @ok="startRedirection"
    >
      <b-form-group
        :label="$t('pageVirtualMedia.eMMC.writeProtected')"
        data-test-id="emmcRedirection-group-writeProtected"
      >
        <b-form-checkbox
          v-model="writeProtected"
          data-test-id="emmc-checkbox-writeProtected"
        >
          {{ $t('pageVirtualMedia.eMMC.enableWriteProtection') }}
        </b-form-checkbox>
      </b-form-group>
    </b-modal>
  </div>
</template>

<script>
// PageSection replaced by virtualmedia-section-card header
// import PageSection from '@/components/Global/PageSection';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconUpload from '@carbon/icons-vue/es/upload/20';
import IconStart from '@carbon/icons-vue/es/run/20';
import IconStop from '@carbon/icons-vue/es/stop/20';
import IconDelete from '@carbon/icons-vue/es/trash-can/20';
import IconChip from '@carbon/icons-vue/es/chip/20';
import IconFolder from '@carbon/icons-vue/es/folder/20';
import IconDocument from '@carbon/icons-vue/es/document/20';
import IconClose from '@carbon/icons-vue/es/close/20';
import {
  BSpinner,
  BTable,
  BTableSimple,
  BTr,
  BTd,
  BTbody,
  BButton,
  // BContainer, // replaced by virtualmedia-section-card div
  BRow,
  BCol,
  // BCard,
  BCardHeader,
  BCardBody,
  BFormGroup,
  BFormFile,
  BFormCheckbox,
  BModal,
  BAlert,
} from 'bootstrap-vue';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

const normalizeImageName = (imageReference) => {
  if (!imageReference) return '';
  const imageName = decodeURIComponent(String(imageReference).split('/').pop());
  return imageName.replace(/\.(iso|img|nrg|ima)$/i, '');
};

export default {
  name: 'EmmcRedirection',
  components: {
    // PageSection,
    BSpinner,
    BTable,
    BTableSimple,
    BTr,
    BTd,
    BTbody,
    BButton,
    // BContainer no longer used as root
    BRow,
    BCol,
    // BCard,
    BCardHeader,
    BCardBody,
    BFormGroup,
    BFormFile,
    BFormCheckbox,
    BModal,
    BAlert,
    IconUpload,
    IconStart,
    IconStop,
    IconDelete,
    IconChip,
    IconFolder,
    IconDocument,
    IconClose,
  },
  mixins: [BVToastMixin],
  props: {
    showHeader: {
      type: Boolean,
      default: true,
    },
    virtualMediaServiceEnabledAccess: {
      required: true,
      type: Boolean,
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      loading: true,
      uploading: false,
      memoryData: null,
      selectedImage: '',
      uploadFile: null,
      fileInputKey: 0,
      fileError: false,
      writeProtected: true,
      fields: [
        {
          key: 'imageName',
          label: this.$t('pageVirtualMedia.eMMC.imageName'),
        },
        {
          key: 'imageSize',
          label: this.$t('pageVirtualMedia.eMMC.imageSize'),
        },
        {
          key: 'status',
          label: this.$t('pageVirtualMedia.eMMC.status'),
        },
        {
          key: 'actions',
          label: this.$t('global.action.actions'),
        },
      ],
      images: [],
      imageOptions: [],
    };
  },
  computed: {
    ...mapGetters('virtualMedia', ['localMediaRedirection']),
    redirectionImage() {
      return this.localMediaRedirection.medium.toLowerCase() === 'emmc'
        ? this.localMediaRedirection.image
        : '';
    },
    tableItems() {
      return this.images.map((image) => ({
        ...image,
        isActive:
          Boolean(this.redirectionImage) &&
          normalizeImageName(image.imageName) ===
            normalizeImageName(this.redirectionImage),
      }));
    },
    isAnyRedirectionActive() {
      return Boolean(this.localMediaRedirection.image);
    },
    isUploadInProgress() {
      return (
        this.uploading ||
        this.$store.getters['virtualMedia/localMediaUploadInProgress']
      );
    },
    fileValidationState() {
      if (!this.uploadFile) return null;
      if (this.fileError) return false;
      const validExtensions = ['.iso', '.img', '.nrg', '.ima'];
      const fileExt = '.' + this.uploadFile.name.split('.').pop().toLowerCase();
      return validExtensions.includes(fileExt);
    },
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisabled() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  async mounted() {
    this.uploading =
      this.$store.getters['virtualMedia/localMediaUploadInProgress'];
    await this.getMemoryData();
    await this.getLocalMediaList();
  },
  methods: {
    async getMemoryData() {
      this.loading = true;
      this.memoryData = null;
      try {
        const response = await this.$store.dispatch(
          'virtualMedia/getEmmcMemoryData',
        );

        if (response) {
          if (response.Memory) {
            this.memoryData = response.Memory;
          }
        } else {
          console.error('Memory data not found in response:', response);
          if (this.virtualMediaServiceEnabledAccess) {
            this.errorToast(
              this.$t('pageVirtualMedia.eMMC.errorLoadingMemory'),
            );
          }
        }
      } catch (error) {
        console.error('Error loading memory data:', error);
        if (this.virtualMediaServiceEnabledAccess) {
          this.errorToast(this.$t('pageVirtualMedia.eMMC.errorLoadingMemory'));
        }
      } finally {
        this.loading = false;
      }
    },
    async getLocalMediaList() {
      try {
        const response = await this.$store.dispatch(
          'virtualMedia/getLocalMediaList',
        );
        const allImageOptions = response.Members.map((member) => {
          const name = member['@odata.id'].split('/').pop();
          return {
            value: member['@odata.id'],
            text: name,
          };
        }).sort((a, b) => a.text.localeCompare(b.text));

        if (allImageOptions.length > 0) {
          const redirectionImageName = normalizeImageName(
            this.redirectionImage,
          );
          const redirectionOption = allImageOptions.find(
            (option) =>
              normalizeImageName(option.text) === redirectionImageName ||
              normalizeImageName(option.value) === redirectionImageName,
          );

          this.imageOptions = allImageOptions;
          this.selectedImage = redirectionOption
            ? redirectionOption.value
            : this.imageOptions[0].value;
          this.images = await Promise.all(
            allImageOptions.map(async (option) => {
              const imageName = option.value.split('/').pop();
              const image = await this.$store.dispatch(
                'virtualMedia/getImageDetails',
                imageName,
              );
              return {
                imageName: image.ImageName,
                imageSize: `${image.Size} ${image.Unit}`,
                odataId: image['@odata.id'],
              };
            }),
          );
        } else {
          this.imageOptions = [];
          this.selectedImage = '';
          this.images = [];
        }
      } catch (error) {
        if (this.virtualMediaServiceEnabledAccess) {
          this.errorToast(this.$t('pageVirtualMedia.eMMC.errorLoadingImages'));
        }
      }
    },
    async handleImageSelect(odataId) {
      if (!odataId) return;
      try {
        const imageName = odataId.split('/').pop();
        const response = await this.$store.dispatch(
          'virtualMedia/getImageDetails',
          imageName,
        );
        this.images = [
          {
            imageName: response.ImageName,
            imageSize: `${response.Size} ${response.Unit}`,
            odataId: response['@odata.id'],
          },
        ];
      } catch (error) {
        this.errorToast(
          this.$t('pageVirtualMedia.eMMC.errorLoadingImageDetails'),
        );
        this.images = [];
      }
    },
    handleFileSelect(file) {
      if (!file) {
        this.fileError = false;
        return;
      }

      const validExtensions = ['.iso', '.img', '.nrg', '.ima'];
      const fileExt = '.' + file.name.split('.').pop().toLowerCase();

      if (!validExtensions.includes(fileExt)) {
        this.errorToast(this.$t('pageVirtualMedia.eMMC.invalidFileType'));
        this.fileError = true;
        return;
      }

      const minSize = 600 * 1024; // 600 KB
      if (file.size < minSize) {
        this.errorToast(this.$t('pageVirtualMedia.eMMC.fileTooSmall'));
        this.fileError = true;
        return;
      }

      this.fileError = false;
    },
    async handleUploadSubmit() {
      if (!this.uploadFile || this.isUploadInProgress || this.fileError) return;
      this.uploading = true;
      try {
        await this.$store.dispatch('virtualMedia/uploadLocalMedia', {
          file: this.uploadFile,
          fileName: this.uploadFile.name,
        });
        this.successToast(this.$t('pageVirtualMedia.eMMC.uploadSuccess'));
        this.$root.$emit('refresh-application');
        await Promise.all([this.getLocalMediaList(), this.getMemoryData()]);
      } catch (error) {
        console.error('Upload error:', error);
        if (error.response && error.response.status === 413) {
          this.errorToast(
            this.$t('pageVirtualMedia.eMMC.imageSizeExceedsMemory'),
          );
          return;
        }
        if (error.response && error.response.status === 400) {
          const responseData = error.response.data.error;
          if (responseData && responseData['@Message.ExtendedInfo']) {
            const messages = responseData['@Message.ExtendedInfo'];
            const duplicateError = messages.find(
              (msg) =>
                msg.Message &&
                msg.Message.includes('FilePath') &&
                msg.Message.toLowerCase().includes('already exists'),
            );
            if (duplicateError) {
              this.errorToast(
                this.$t('pageVirtualMedia.eMMC.imageAlreadyExists'),
              );
              return;
            }
          }
        }
        this.errorToast(this.$t('pageVirtualMedia.eMMC.uploadError'));
      } finally {
        this.uploading =
          this.$store.getters['virtualMedia/localMediaUploadInProgress'];
        this.$bvModal.hide('modal-upload');
        this.clearUploadFile();
      }
    },
    resetForm() {
      this.clearUploadFile();
      this.uploading = false;
    },
    clearUploadFile() {
      this.uploadFile = null;
      this.fileError = false;
      this.fileInputKey += 1;
    },
    handleStart(item) {
      const [sizeValue, sizeUnit = ''] = String(item.imageSize).split(/\s+/);
      const size = Number.parseFloat(sizeValue);
      const minSize = 600;
      if (
        Number.isFinite(size) &&
        sizeUnit.toLowerCase() === 'kb' &&
        size < minSize
      ) {
        this.errorToast(
          this.$t('pageVirtualMedia.toast.virtualMediaErrorFileTooSmall'),
        );
        return;
      }
      this.selectedImage = item.odataId;
      this.$bvModal.show('modal-redirect');
    },
    async startRedirection() {
      try {
        await this.$store.dispatch('virtualMedia/startLocalMediaRedirect', {
          localMedia: this.selectedImage,
          writeProtected: this.writeProtected,
        });
        this.successToast(this.$t('pageVirtualMedia.eMMC.redirectionStarted'));
        await this.getMemoryData();
      } catch (error) {
        this.errorToast(
          this.$t('pageVirtualMedia.eMMC.errorStartingRedirection'),
        );
      }
    },
    async handleStop() {
      try {
        if (
          await this.$bvModal.msgBoxConfirm(
            this.$t('pageVirtualMedia.eMMC.stopConfirmation'),
          )
        ) {
          await this.$store.dispatch('virtualMedia/stopLocalMediaRedirect');
          this.successToast(
            this.$t('pageVirtualMedia.eMMC.redirectionStopped'),
          );
          await this.getMemoryData();
        }
      } catch (error) {
        this.errorToast(
          this.$t('pageVirtualMedia.eMMC.errorStoppingRedirection'),
        );
      }
    },
    async handleDelete(item) {
      try {
        if (
          await this.$bvModal.msgBoxConfirm(
            this.$t('pageVirtualMedia.eMMC.deleteConfirmation'),
          )
        ) {
          await this.$store.dispatch(
            'virtualMedia/deleteLocalMedia',
            item.odataId,
          );
          this.successToast(this.$t('pageVirtualMedia.eMMC.deleteSuccess'));
          await Promise.all([this.getLocalMediaList(), this.getMemoryData()]);
        }
      } catch (error) {
        this.errorToast(this.$t('pageVirtualMedia.eMMC.errorDeletingImage'));
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import '@/assets/styles/_obmc-custom.scss';
@import './VirtualMedia.scss';
</style>
