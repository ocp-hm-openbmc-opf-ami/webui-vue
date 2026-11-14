<template>
  <div>
    <b-container fluid="xl">
      <div class="bsod-header" data-test-id="bsod1-container-header">
        <div class="bsod-header-content">
          <h1 data-test-id="bsod1-text-title">
            {{ $t('appPageTitle.bsod1') }}
          </h1>
          <p
            class="header-description"
            data-test-id="bsod1-text-pageDescription"
          >
            {{ $t('pageBsod.pageDescription') }}
          </p>
          <p
            class="header-description"
            data-test-id="bsod1-text-pageDescription1"
          >
            {{ $t('pageBsod.pageDescription1') }}
          </p>
        </div>
      </div>

      <div class="bsod-card" data-test-id="bsod1-card-capturedBsod">
        <div class="bsod-card-header">
          <div class="d-flex align-items-center">
            <icon-screen class="mr-2" />
            <span class="card-title" data-test-id="bsod1-text-capturedBsod">
              {{ $t('pageBsod.capturedBsod') }}
            </span>
          </div>
          <div class="header-actions">
            <b-button
              data-test-id="bsod1-button-triggerBsodImage"
              variant="primary"
              class="action-button"
              :disabled="isButtonDisable"
              @click="triggerBsodImage"
            >
              <icon-camera class="mr-1" />
              {{ $t('pageBsod.triggerBsodImage') }}
            </b-button>
            <b-button
              v-if="hasImage"
              data-test-id="bsod1-button-downloadImage"
              variant="primary"
              class="action-button ml-2"
              :disabled="isButtonDisable"
              @click="downloadImage"
            >
              <icon-download class="mr-1" />
              {{ $t('pageBsod.downloadBsodImage') }}
            </b-button>
            <b-button
              v-if="hasImage"
              data-test-id="bsod1-button-deleteBsodImage"
              variant="danger"
              class="action-button ml-2"
              :disabled="isButtonDisable"
              @click="deleteBsodImage"
            >
              <icon-trashcan class="mr-1" />
              {{ $t('pageBsod.deleteBsodImage') }}
            </b-button>
          </div>
        </div>

        <div class="bsod-card-body">
          <div class="status-section" data-test-id="bsod1-section-status">
            <b-alert
              v-if="!hasImage"
              show
              variant="warning"
              class="status-alert"
              data-test-id="bsod1-alert-bsodImageNotAvailable"
            >
              {{ $t('pageBsod.bsodImageNotAvailable') }}
            </b-alert>
            <b-alert
              v-else
              show
              variant="success"
              class="status-alert"
              data-test-id="bsod1-alert-lastBsodCaptured"
            >
              {{ $t('pageBsod.lastBsodCaptured') }}
            </b-alert>
          </div>

          <div
            v-if="hasImage"
            class="image-container"
            data-test-id="bsod1-container-image"
          >
            <img
              :src="'data:image/jpeg;base64,' + base64ImageData"
              alt="BSOD 1 screen capture"
              class="bsod-image"
              data-test-id="bsod1-image-bsodCapture"
            />
          </div>
        </div>
      </div>
    </b-container>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconDownload from '@carbon/icons-vue/es/download/20';
import IconCamera from '@carbon/icons-vue/es/camera--action/20';
import IconScreen from '@carbon/icons-vue/es/screen/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

const IMAGE_NOT_CREATED = 'Image File is not Created';

export default {
  name: 'Bsod1',
  components: { IconTrashcan, IconDownload, IconCamera, IconScreen },
  mixins: [BVToastMixin, LoadingBarMixin],
  computed: {
    base64ImageData() {
      return this.$store.getters['bsod1/bsodImageData'];
    },
    hasImage() {
      return (
        typeof this.base64ImageData === 'string' &&
        this.base64ImageData.length > 0 &&
        this.base64ImageData !== IMAGE_NOT_CREATED
      );
    },
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('bsod1/getBsodImage')
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => this.errorToast(message));
  },
  methods: {
    downloadImage() {
      const linkSource = `data:${'image/jpeg'};base64,${this.base64ImageData}`;
      const downloadLink = document.createElement('a');
      downloadLink.href = linkSource;
      downloadLink.download = 'BSOD_SCREEN_1.jpeg';
      downloadLink.click();
    },
    deleteBsodImage() {
      this.startLoader();
      this.$store
        .dispatch('bsod1/deleteBsodImage')
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    triggerBsodImage() {
      this.startLoader();
      this.$store
        .dispatch('bsod1/triggerBsodImage')
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../Bsod/Bsod.scss';
</style>
