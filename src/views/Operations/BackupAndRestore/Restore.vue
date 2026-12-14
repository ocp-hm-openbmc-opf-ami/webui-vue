<template>
  <div class="restore-tab-content" :class="$style['restore-tab-content']">
    <!-- Card Header like Backup Configuration -->
    <div
      class="dumps-card-header"
      data-test-id="restore-header-restoreComponents"
      :class="$style['dumps-card-header']"
    >
      <div
        class="dumps-card-header-title d-flex align-items-center"
        data-test-id="restore-title-restoreComponents"
        :class="$style['dumps-card-header-title']"
      >
        <icon-upload data-test-id="restore-icon-restoreComponents" />
        <span data-test-id="restore-text-restoreComponents">{{
          $t('pageBackupAndRestore.restoreComponents')
        }}</span>
      </div>
    </div>
    <b-card
      class="border-0 shadow-sm"
      data-test-id="restore-card-restoreComponents"
      :class="$style['unified-card']"
    >
      <!-- <b-card-header class="bg-white border-bottom">
        <div class="d-flex align-items-center">
          <b-icon-upload class="mr-2 text-primary" />
          <span class="font-weight-bold">
            {{ $t('pageBackupAndRestore.uploadRestoreFiles') }}
          </span>
        </div>
      </b-card-header> -->
      <b-card-body class="p-3">
        <b-form>
          <div v-if="modules.length">
            <div :class="$style['restore-select-all']">
              <b-form-checkbox
                v-model="allSelected"
                :disabled="isButtonDisable"
                data-test-id="restore-checkbox-checkAll"
              >
                {{ $t('pageBackupAndRestore.checkAll') }}
              </b-form-checkbox>
            </div>
            <div :class="$style['restore-options-grid']">
              <div
                v-for="option in modules"
                :key="option.value"
                :class="$style['restore-option-item']"
              >
                <b-form-checkbox
                  v-model="selectedModules"
                  :value="option.value"
                  :disabled="isButtonDisable"
                  :data-test-id="`restore-checkbox-${option.id}`"
                >
                  {{ option.label }}
                </b-form-checkbox>
              </div>
            </div>
            <b-form-text class="mb-3" data-test-id="restore-text-modulesHelp">
              {{ $t('pageBackupAndRestore.restoreModulesHelp') }}
            </b-form-text>
          </div>
          <b-form-text
            class="file-help-text mb-2"
            data-test-id="restore-text-tarFileOnly"
          >
            {{ $t('pageBackupAndRestore.tarFileOnly') }}
          </b-form-text>
          <div class="d-flex align-items-center" style="gap: 0.75rem">
            <div class="custom-file" style="flex: 1; max-width: 420px">
              <b-form-file
                id="restore-file"
                ref="formFile"
                v-model="file"
                data-test-id="restore-file-restoreFile"
                accept=".tar"
                :disabled="isButtonDisable"
                :state="getValidationState($v.file)"
                class="custom-file-input"
                :placeholder="$t('pageBackupAndRestore.chooseFile')"
                @change="onFileChange($event)"
              ></b-form-file>
              <label
                for="restore-file"
                class="custom-file-label"
                data-test-id="restore-label-restoreFile"
              >
                {{ file ? file.name : $t('pageBackupAndRestore.chooseFile') }}
              </label>
            </div>
            <b-button
              data-test-id="restore-button-onUploadClick"
              variant="primary"
              :disabled="!file || isButtonDisable"
              @click="onUploadClick"
            >
              <icon-upload class="mr-1" />
              {{ $t('global.action.upload') }}
            </b-button>
          </div>
          <b-form-invalid-feedback
            v-if="getValidationState($v.file) === false"
            :state="getValidationState($v.file)"
            role="alert"
            data-test-id="restore-text-fileRequiredFeedback"
          >
            {{ $t('global.form.required') }}
          </b-form-invalid-feedback>
        </b-form>
      </b-card-body>
    </b-card>
  </div>
</template>
<script>
import { required } from 'vuelidate/lib/validators';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconUpload from '@carbon/icons-vue/es/upload/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters, mapState } from 'vuex';

export default {
  name: 'Restore',
  components: {
    IconUpload,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  props: {
    tabIndex: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      file: null,
      selectedModules: [],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    ...mapState('backupAndRestore', ['backupConfigValues']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    // Only the modules advertised by the BMC are shown, as on the Backup tab
    modules() {
      return [
        { id: 'smtp', key: 'SMTP', value: 'SMTP' },
        { id: 'virtualMedia', key: 'VirtualMedia', value: 'Virtual-media' },
        { id: 'network', key: 'Network', value: 'Network' },
        { id: 'ntp', key: 'NTP', value: 'NTP' },
      ]
        .filter(({ key }) => this.backupConfigValues[key] !== undefined)
        .map((option) => ({
          ...option,
          label: this.$t(`pageBackupAndRestore.${option.id}`),
        }));
    },
    allSelected: {
      get() {
        return (
          this.modules.length > 0 &&
          this.selectedModules.length === this.modules.length
        );
      },
      set(checked) {
        this.selectedModules = checked
          ? this.modules.map(({ value }) => value)
          : [];
      },
    },
  },
  validations() {
    return {
      file: {
        required,
      },
    };
  },
  methods: {
    onFileChange(event) {
      const selected = event.target?.files?.[0] || event;
      if (selected) {
        this.file = selected;
        this.$v.file.$touch();
      }
    },
    onUploadClick() {
      if (!this.file) return;
      this.$bvModal
        .msgBoxConfirm(
          this.$tc('pageBackupAndRestore.toast.restoreConfirmation'),
          {
            title: this.$tc('pageBackupAndRestore.toast.confirmTitle'),
            okTitle: this.$t('global.action.ok'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((confirmed) => {
          if (confirmed) {
            this.startLoader();
            this.$store
              .dispatch('backupAndRestore/uploadRestoreFiles', {
                file: this.file,
                restoreFeatures: this.selectedModules,
              })
              .then((message) => {
                this.successToast(message);
                this.clearFile();
              })
              .catch(({ message }) => {
                this.errorToast(message);
                this.clearFile();
              })
              .finally(() => {
                this.endLoader();
              });
          } else {
            this.clearFile();
          }
        });
    },
    clearFile() {
      this.file = null;
      this.$v.file.$reset();
      // Clear the input element
      const fileInput = this.$refs.formFile;
      if (fileInput) {
        fileInput.reset();
      }
    },
  },
};
</script>

<style lang="scss" module>
@import './BackupAndRestore.module.scss';

// Same look as the module checkboxes on the Backup tab
.restore-select-all {
  background: #eaf6fb;
  border: 1px solid #d6edfa;
  border-radius: 8px;
  margin-bottom: 12px;
  padding: 12px 20px;
  color: #2c5e83;
  font-weight: 500;
}

.restore-options-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}

.restore-option-item {
  background: #fff;
  border-radius: 6px;
  padding: 12px 20px;
  box-shadow: 2px 4px 8px 0 rgba(65, 111, 137, 0.5);
  color: #495057;
  font-weight: 500;
}

@media (max-width: 768px) {
  .restore-options-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
