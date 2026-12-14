<template>
  <div class="pre-event-video-container">
    <div class="video-settings-grid">
      <div class="row">
        <!-- Video Quality -->
        <div class="col-lg-6">
          <div class="video-setting-item">
            <label
              class="video-setting-label d-flex align-items-center"
              data-test-id="preEventVideoRecord-label-videoQuality"
            >
              {{ $t('pageVideo.preEventVideoRecordSettings.videoQuality') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="
                  $t('pageVideo.preEventVideoRecordSettings.videoQualityHelp')
                "
                class="help-icon ml-2"
                data-test-id="preEventVideoRecord-icon-videoQualityHelp"
              />
            </label>
            <b-form-select
              id="videoQuality"
              v-model="eventvideoRecord.videoQuality"
              :options="videoQualityOptions"
              data-test-id="videoQuality-option"
              :state="getValidationState($v.eventvideoRecord.videoQuality)"
              :disabled="isButtonDisable"
            >
              <template #first>
                <b-form-select-option :value="valueDefault" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="preEventVideoRecord-text-videoQualityInvalid"
            >
              <template v-if="!$v.eventvideoRecord.videoQuality.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </div>
        </div>

        <!-- Compression Mode -->
        <div class="col-lg-6">
          <div class="video-setting-item">
            <label
              class="video-setting-label d-flex align-items-center"
              data-test-id="preEventVideoRecord-label-compressionMode"
            >
              {{ $t('pageVideo.preEventVideoRecordSettings.compressionMode') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="
                  $t(
                    'pageVideo.preEventVideoRecordSettings.compressionModeHelp',
                  )
                "
                class="help-icon ml-2"
                data-test-id="preEventVideoRecord-icon-compressionModeHelp"
              />
            </label>
            <b-form-select
              id="compressionMode"
              v-model="eventvideoRecord.compressionMode"
              :options="compressionModeOptions"
              data-test-id="compressionMode-option"
              :state="getValidationState($v.eventvideoRecord.compressionMode)"
              :disabled="isButtonDisable"
            >
              <template #first>
                <b-form-select-option :value="valueDefault" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="preEventVideoRecord-text-compressionModeInvalid"
            >
              <template v-if="!$v.eventvideoRecord.compressionMode.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </div>
        </div>

        <!-- Frames Per Second -->
        <div class="col-lg-6">
          <div class="video-setting-item">
            <label
              class="video-setting-label d-flex align-items-center"
              data-test-id="preEventVideoRecord-label-framesPerSecond"
            >
              {{ $t('pageVideo.preEventVideoRecordSettings.framesPerSecond') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="
                  $t(
                    'pageVideo.preEventVideoRecordSettings.framesPerSecondHelp',
                  )
                "
                class="help-icon ml-2"
                data-test-id="preEventVideoRecord-icon-framesPerSecondHelp"
              />
            </label>
            <b-form-select
              id="framesPerSecond"
              v-model="eventvideoRecord.framesPerSecond"
              :options="framesPerSecondOptions"
              data-test-id="framesPerSecond-option"
              :state="getValidationState($v.eventvideoRecord.framesPerSecond)"
              :disabled="isButtonDisable"
            >
              <template #first>
                <b-form-select-option :value="valueDefault" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="preEventVideoRecord-text-framesPerSecondInvalid"
            >
              <template v-if="!$v.eventvideoRecord.framesPerSecond.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </div>
        </div>

        <!-- Video Duration -->
        <div class="col-lg-6">
          <div class="video-setting-item">
            <label
              class="video-setting-label d-flex align-items-center"
              data-test-id="preEventVideoRecord-label-videoDuration"
            >
              {{ $t('pageVideo.preEventVideoRecordSettings.videoDuration') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="
                  $t('pageVideo.preEventVideoRecordSettings.videoDurationHelp')
                "
                class="help-icon ml-2"
                data-test-id="preEventVideoRecord-icon-videoDurationHelp"
              />
            </label>
            <b-form-select
              id="videoDuration"
              v-model="eventvideoRecord.videoDuration"
              :options="videoDurationOptions"
              data-test-id="videoDuration-option"
              :state="getValidationState($v.eventvideoRecord.videoDuration)"
              :disabled="isButtonDisable"
            >
              <template #first>
                <b-form-select-option :value="valueDefault" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="preEventVideoRecord-text-videoDurationInvalid"
            >
              <template v-if="!$v.eventvideoRecord.videoDuration.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <b-button
          data-test-id="preEventVideoRecord-button-resetPreEventVideoRecordForm"
          variant="secondary"
          :disabled="isButtonDisable"
          @click="resetPreEventVideoRecordForm"
        >
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          data-test-id="preEventVideoRecord-button-submit"
          variant="primary"
          type="submit"
          :disabled="isButtonDisable"
          @click="onSave"
        >
          <icon-save />
          {{ $t('global.action.save') }}
        </b-button>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { required } from 'vuelidate/lib/validators';
import { mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';

export default {
  name: 'PreEventVideoRecord',
  components: {
    IconSave,
  },
  mixins: [BVToastMixin, DataFormatterMixin, VuelidateMixin, LoadingBarMixin],
  props: {
    isButtonDisable: {
      type: Boolean,
      default: false,
    },
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      valueDefault: '',
      compressionModeOptions: [
        {
          value: '1',
          text: this.$t('pageVideo.preEventVideoRecordSettings.preEventLow'),
        },
        {
          value: '2',
          text: this.$t('pageVideo.preEventVideoRecordSettings.preEventNormal'),
        },
        {
          value: '3',
          text: this.$t('pageVideo.preEventVideoRecordSettings.preEventHigh'),
        },
        {
          value: '0',
          text: this.$t(
            'pageVideo.preEventVideoRecordSettings.compressionModeNo',
          ),
        },
      ],
      videoQualityOptions: [
        {
          value: '5',
          text: this.$t(
            'pageVideo.preEventVideoRecordSettings.videoQualityVeryLow',
          ),
        },
        {
          value: '4',
          text: this.$t('pageVideo.preEventVideoRecordSettings.preEventLow'),
        },
        {
          value: '3',
          text: this.$t(
            'pageVideo.preEventVideoRecordSettings.videoQualityAverage',
          ),
        },
        {
          value: '2',
          text: this.$t('pageVideo.preEventVideoRecordSettings.preEventNormal'),
        },
        {
          value: '1',
          text: this.$t('pageVideo.preEventVideoRecordSettings.preEventHigh'),
        },
      ],
      framesPerSecondOptions: [
        { value: '1', text: '1 FPS' },
        { value: '2', text: '2 FPS' },
        { value: '5', text: '5 FPS' },
        { value: '10', text: '10 FPS' },
        { value: '15', text: '15 FPS' },
        { value: '20', text: '20 FPS' },
        { value: '25', text: '25 FPS' },
        { value: '30', text: '30 FPS' },
      ],
      videoDurationOptions: [
        { value: '30', text: '30 seconds' },
        { value: '60', text: '60 seconds' },
        { value: '120', text: '120 seconds' },
        { value: '180', text: '180 seconds' },
        { value: '240', text: '240 seconds' },
        { value: '300', text: '300 seconds' },
      ],
    };
  },
  computed: {
    ...mapState('videorecord', [
      'eventvideoRecord',
      'videorecordSettings',
      'isOnBoot',
    ]),
  },
  async created() {
    await this.$store.dispatch('videorecord/getPreEventVideoRecordSettings');
  },
  validations() {
    return {
      eventvideoRecord: {
        videoQuality: { required },
        compressionMode: { required },
        framesPerSecond: { required },
        videoDuration: { required },
      },
    };
  },
  methods: {
    onSave() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      this.startLoader();
      this.$store
        .dispatch('videorecord/setPreEventVideoRecordSettings', {
          VideoQuality: this.eventvideoRecord.videoQuality,
          CompressionMode: this.eventvideoRecord.compressionMode,
          FramesPerSecond: this.eventvideoRecord.framesPerSecond,
          VideoDuration: this.eventvideoRecord.videoDuration,
        })
        .then((message) => {
          this.successToast(message);
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.endLoader();
        });
    },
    resetPreEventVideoRecordForm() {
      this.$store.dispatch('videorecord/getPreEventVideoRecordSettings');
      this.$v.$reset();
    },
  },
};
</script>

<style lang="scss" scoped src="./PreEventVideoRecord.scss"></style>
