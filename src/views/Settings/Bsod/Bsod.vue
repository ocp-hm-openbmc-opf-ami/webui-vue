<template>
  <div>
    <b-container fluid="xl">
      <!-- Header Section -->
      <div class="bsod-header" data-test-id="bsod-container-header">
        <div class="bsod-header-content">
          <h1 data-test-id="bsod-text-title">
            {{ $t('appPageTitle.bsod') }}
          </h1>
          <p
            class="header-description"
            data-test-id="bsod-text-pageDescription"
          >
            {{ $t('pageBsod.pageDescription') }}
          </p>
          <p
            class="header-description"
            data-test-id="bsod-text-pageDescription1"
          >
            {{ $t('pageBsod.pageDescription1') }}
          </p>
        </div>
      </div>

      <!-- Main Content Card -->
      <div class="bsod-card" data-test-id="bsod-card-capturedBsod">
        <div class="bsod-card-header">
          <div class="d-flex align-items-center">
            <icon-screen class="mr-2" />
            <span class="card-title" data-test-id="bsod-text-capturedBsod">{{
              $t('pageBsod.capturedBsod')
            }}</span>
          </div>
          <div class="header-actions">
            <b-button
              data-test-id="bsod-button-triggerBsodImage"
              variant="primary"
              class="action-button"
              :disabled="isButtonDisable"
              @click="triggerBsodImage"
            >
              <icon-camera class="mr-1" />
              {{ $t('pageBsod.triggerBsodImage') }}
            </b-button>
            <b-button
              v-if="base64ImageData !== null"
              data-test-id="bsod-button-downloadImage"
              variant="primary"
              class="action-button ml-2"
              :disabled="isButtonDisable"
              @click="downloadImage"
            >
              <icon-download class="mr-1" />
              {{ $t('pageBsod.downloadBsodImage') }}
            </b-button>
            <b-button
              v-if="base64ImageData !== null"
              data-test-id="bsod-button-deleteBsodImage"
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
          <!-- Status Alert -->
          <div class="status-section" data-test-id="bsod-section-status">
            <b-alert
              v-if="base64ImageData === null"
              show
              variant="warning"
              class="status-alert"
              data-test-id="bsod-alert-bsodImageNotAvailable"
            >
              {{ $t('pageBsod.bsodImageNotAvailable') }}
            </b-alert>
            <b-alert
              v-else-if="base64ImageData !== null"
              show
              variant="success"
              class="status-alert"
              data-test-id="bsod-alert-lastBsodCaptured"
            >
              {{ $t('pageBsod.lastBsodCaptured') }}
            </b-alert>
          </div>

          <!-- Image Display -->
          <div
            v-if="base64ImageData !== null"
            class="image-container"
            data-test-id="bsod-container-image"
          >
            <img
              :src="'data:image/jpeg;base64,' + base64ImageData"
              alt="BSOD Screen Capture"
              class="bsod-image"
              data-test-id="bsod-image-bsodCapture"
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

export default {
  name: 'Bsod',
  components: { IconTrashcan, IconDownload, IconCamera, IconScreen },
  mixins: [BVToastMixin, LoadingBarMixin],
  computed: {
    base64ImageData() {
      return this.$store.getters['bsod/bsodImageData'];
    },
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('bsod/getBsodImage')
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
      downloadLink.download = 'BSOD_SCREEN.jpeg';
      downloadLink.click();
    },
    deleteBsodImage() {
      this.startLoader();
      this.$store
        .dispatch('bsod/deleteBsodImage')
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    triggerBsodImage() {
      this.startLoader();
      this.$store
        .dispatch('bsod/triggerBsodImage')
        .then((message) => this.successToast(message))
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import './Bsod.scss';
</style>
