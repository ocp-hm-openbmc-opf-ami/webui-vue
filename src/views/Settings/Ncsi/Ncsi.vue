<template>
  <b-container fluid="xl" data-test-id="ncsi-container-page">
    <div class="main-container">
      <!-- Main Header -->
      <div class="main-header" data-test-id="ncsi-section-header">
        <div class="header-content">
          <div class="header-title-block">
            <h1 data-test-id="ncsi-header-title">
              {{ $t('appPageTitle.ncsi') }}
            </h1>
            <div class="header-subtitle" data-test-id="ncsi-text-description">
              {{ $t('pageNcsi.pageDescription') }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Section -->
    <div class="ncsi-section" data-test-id="ncsi-section-ncsiConfiguration">
      <div class="ncsi-card" data-test-id="ncsi-card-ncsiConfiguration">
        <div class="ncsi-card-header">
          <h2
            class="ncsi-card-title"
            data-test-id="ncsi-title-ncsiConfiguration"
          >
            <icon-network />
            {{ $t('pageNcsi.ncsiConfiguration') }}
          </h2>
        </div>

        <div class="ncsi-card-content">
          <b-row class="ncsi-form-row">
            <b-col class="ncsi-form-label" sm="12" md="3" lg="2">
              <dl>
                <dt data-test-id="ncsi-label-ncsiInterfaceOptions">
                  {{ $t('pageNcsi.ncsiInterfaceOptions') }}
                </dt>
              </dl>
            </b-col>
            <b-col sm="12" md="6" lg="3">
              <b-form-select
                id="ncsi-interface"
                v-model="ncsiInterfaceId"
                :options="ncsiInterfaceOptions"
                data-test-id="ncsi-interface-select"
                :state="getValidationState($v.ncsiInterfaceId)"
                @change="changeInterfaceId"
              >
                <template #first>
                  <b-form-select-option
                    :value="null"
                    disabled
                    data-test-id="ncsi-dropdownItem-ncsiInterfacePlaceholder"
                  >
                    {{ $t('global.form.selectAnOption') }}
                  </b-form-select-option>
                </template>
              </b-form-select>
              <b-form-invalid-feedback
                role="alert"
                data-test-id="ncsi-alert-ncsiInterfaceRequired"
              >
                <template v-if="!$v.ncsiInterfaceId.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </b-col>
          </b-row>
          <b-row class="ncsi-form-row">
            <b-col class="ncsi-form-label" sm="12" md="3" lg="2">
              <dl>
                <dt data-test-id="ncsi-label-ncsiMode">
                  {{ $t('pageNcsi.ncsiMode') }}
                </dt>
              </dl>
            </b-col>
            <b-col sm="12" md="9" lg="6">
              <b-form-radio-group
                v-model="selectedMode"
                data-test-id="ncsi-radio-ncsiMode"
              >
                <b-form-radio
                  v-model="form.enableConfiguration"
                  value="Auto"
                  data-test-id="ncsi-autoFailOverMode"
                  class="mr-2"
                >
                  {{ $t('pageNcsi.autoFailOverMode') }}
                </b-form-radio>
                <b-form-radio
                  v-model="form.enableConfiguration"
                  value="Manual"
                  data-test-id="ncsi-manualSwitchMode"
                >
                  {{ $t('pageNcsi.manualSwitchMode') }}
                </b-form-radio>
              </b-form-radio-group>
            </b-col>
          </b-row>
          <b-row class="ncsi-form-row">
            <b-col class="ncsi-form-label" sm="12" md="3" lg="2">
              <dl>
                <dt data-test-id="ncsi-label-packageId">
                  {{ $t('pageNcsi.packageId') }}
                </dt>
              </dl>
            </b-col>
            <b-col sm="12" md="6" lg="3">
              <b-form-select
                id="ncsi-interface"
                v-model="ncsiPackageId"
                data-test-id="ncsi-select-ncsiInterface"
                :disabled="selectedMode === 'Auto'"
                :options="packageIdOptions"
                :state="getValidationState($v.ncsiPackageId)"
                @input="$v.ncsiPackageId.$touch()"
              >
              </b-form-select>
              <b-form-invalid-feedback
                role="alert"
                data-test-id="ncsi-alert-packageIdRequired"
              >
                <template v-if="!$v.ncsiPackageId.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </b-col>
          </b-row>
          <b-row class="ncsi-form-row">
            <b-col class="ncsi-form-label" sm="12" md="3" lg="2">
              <dl>
                <dt data-test-id="ncsi-label-channelNumber">
                  {{ $t('pageNcsi.channelNumber') }}
                </dt>
              </dl>
            </b-col>
            <b-col sm="12" md="6" lg="3">
              <b-form-select
                id="ncsi-interface"
                v-model="ncsiChannelNumber"
                data-test-id="ncsi-select-channelNumber"
                :disabled="selectedMode === 'Auto'"
                :options="channelNumberOptions"
                :state="getValidationState($v.ncsiChannelNumber)"
                @input="$v.ncsiChannelNumber.$touch()"
              >
              </b-form-select>
              <b-form-invalid-feedback
                role="alert"
                data-test-id="ncsi-alert-channelNumberRequired"
              >
                <template v-if="!$v.ncsiChannelNumber.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </b-col>
          </b-row>
        </div>

        <!-- Action Section -->
        <div class="action-buttons">
          <b-button
            variant="primary"
            type="submit"
            :disabled="isButtonDisable"
            data-test-id="ncsi-button-savencsiMode"
            @click="saveNcsiConfiguration"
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
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { required } from 'vuelidate/lib/validators';
import { mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
export default {
  name: 'Ncsi',
  components: { IconSave, IconNetwork },
  mixins: [LoadingBarMixin, BVToastMixin, VuelidateMixin],
  data() {
    return {
      ncsiChannelNumber: '',
      ncsiInterfaceData: [],
      ncsiInterfaceId: null,
      ncsiPackageId: '',
      selectedMode: '',
      form: {
        enableConfiguration: '',
      },
      ncsiInterfaceOptions: [],
      packageIdOptions: [
        { value: 0, text: this.$t('pageNcsi.options.packageOption') },
      ],
      channelNumberOptions: [],
      ncsiData: [],
    };
  },
  computed: {
    ...mapState('ncsi', ['ncsiInterface']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  watch: {
    ncsiInterface() {
      this.bindNcsiData();
    },
  },
  validations() {
    return {
      ncsiChannelNumber: {
        required,
      },
      selectedMode: {
        required,
      },
      ncsiPackageId: {
        required,
      },
      ncsiInterfaceId: {
        required,
      },
    };
  },
  created() {
    this.startLoader();
    this.$store.dispatch('ncsi/getEthernetInterfaces').finally(() => {
      this.endLoader();
    });
  },
  methods: {
    bindNcsiData() {
      this.ncsiInterfaceData = this.$store.getters['ncsi/ncsiInterface'];
      if (this.ncsiInterfaceData && this.ncsiInterfaceData.length > 0) {
        this.ncsiInterfaceData.forEach((val) => {
          this.ncsiInterfaceOptions.push({
            value: val,
            text: val,
          });
        });
        this.changeInterfaceId(this.ncsiInterfaceOptions[0].value);
      } else {
        this.ncsiInterfaceOptions = [];
      }
    },
    changeInterfaceId(selectedId) {
      this.startLoader();
      this.$store
        .dispatch('ncsi/getNcsiData', selectedId)
        .then(() => {
          this.ncsiData = this.$store.getters['ncsi/ncsiData'];
          if (this.ncsiData) {
            this.ncsiInterfaceId = selectedId;
            this.channelNumberOptions = [];
            this.selectedMode =
              this.ncsiData?.Oem?.Ami?.NCSIConfiguration?.Mode;
            const channelList =
              this.ncsiData?.Oem?.Ami?.NCSIConfiguration?.ChannelList[0];
            channelList.SupportedChannelsId.forEach((channel) => {
              this.channelNumberOptions.push({
                value: channel,
                text: `${channel} (package)`,
              });
            });
            this.ncsiPackageId = channelList.PackageId;

            const currentChannelId =
              this.ncsiData?.Oem?.Ami?.NCSIConfiguration?.ChannelId;
            this.ncsiChannelNumber = channelList.SupportedChannelsId.includes(
              currentChannelId,
            )
              ? currentChannelId
              : 0;
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.endLoader();
        });
    },
    saveNcsiConfiguration() {
      let data = {};
      this.$v.$touch();
      if (this.$v.$invalid) return;
      if (this.selectedMode === 'Auto') {
        data.Mode = this.selectedMode;
        data.interFace = this.ncsiInterfaceId;
      }
      if (this.selectedMode === 'Manual') {
        data.Mode = this.selectedMode;
        data.PackageId = this.ncsiPackageId;
        data.ChannelId = this.ncsiChannelNumber;
        data.interFace = this.ncsiInterfaceId;
      }
      this.startLoader();
      this.$store
        .dispatch('ncsi/saveNcsiConfigurations', data)
        .then((success) => {
          if (success) {
            this.successToast(success);
            this.changeInterfaceId(data.interFace);
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import './Ncsi.scss';
</style>
