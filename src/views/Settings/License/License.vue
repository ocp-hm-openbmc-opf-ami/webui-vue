<template>
  <b-container fluid="xl" data-test-id="license-container-page">
    <div class="license-header" data-test-id="license-section-header">
      <div class="license-header-content">
        <h2 class="heading" data-test-id="license-header-title">
          {{ $t('appPageTitle.License') }}
        </h2>
        <p class="header-description" data-test-id="license-text-description">
          {{ $t('license.description') }}
        </p>
      </div>
    </div>
    <div class="license-section" data-test-id="license-section-manageLicense">
      <div class="license-card" data-test-id="license-card-manageLicense">
        <div class="license-card-header">
          <h2
            class="license-card-title"
            data-test-id="license-title-manageLicense"
          >
            <icon-license class="mr-2" />
            Manage License information
          </h2>
          <div class="license-actions">
            <b-button
              data-test-id="license-button-initAddUserAlertCountLicenseModal"
              variant="primary"
              class="license-btn"
              :disabled="items.length <= 0 || isButtonDisable"
              @click="initAddUserAlertCountLicenseModal()"
            >
              <icon-event />
              {{ $t('license.userAlertCount') }}
            </b-button>
            <b-button
              data-test-id="license-button-initAddLicenseModal"
              variant="primary"
              class="license-btn"
              :disabled="isButtonDisable"
              @click="initAddLicenseModal()"
            >
              <icon-add />
              {{ $t('license.add_license_key') }}
            </b-button>
          </div>
        </div>
        <div class="license-card-content">
          <b-table
            responsive="md"
            hover
            :fields="fields"
            :items="items"
            :empty-text="$t('global.table.emptyMessage')"
            show-empty
            class="license-table"
            data-test-id="license-table-license"
          >
            <template #cell(actions)="{ item, index }">
              <table-row-action
                v-for="(action, actionIndex) in item.actions"
                :key="actionIndex"
                :data-test-id="`license-button-${action.value}Row-${index}`"
                :value="action.value"
                :title="action.title"
                :enabled="action.enabled"
                @click-table-action="onTableRowAction(item)"
              >
              </table-row-action>
            </template>
          </b-table>
        </div>
      </div>
    </div>
    <modal-add-license
      :modal-addlicese-success="isModalAddLicenseSuccess"
      @licenseKeyOk="onModallicenseKeyOk"
      @closeAddLicenseModal="iscloseAddLicenseModal"
    ></modal-add-license>
    <modal-add-user-alert-count-license
      :user-alert-countvalue="userAlertCountValue"
      :modal-addcount-success="isModalAddcountSuccess"
      @alertpercentageOk="onalertpercentageOk"
      @closeAddModal="iscloseAddcountModal"
    ></modal-add-user-alert-count-license>
  </b-container>
</template>
<script>
import TableRowAction from '@/components/Global/TableRowAction';

import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import ModalAddLicense from './ModalAddLicense.vue';
import ModalAddUserAlertCountLicense from './ModalAddUserAlertCountLicense.vue';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { mapState } from 'vuex';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import IconEvent from '@carbon/icons-vue/es/event--schedule/20';
import IconLicense from '@carbon/icons-vue/es/license/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
export default {
  components: {
    TableRowAction,
    ModalAddLicense,
    ModalAddUserAlertCountLicense,
    IconAdd,
    IconEvent,
    IconLicense,
  },
  mixins: [LoadingBarMixin, BVToastMixin, FeatureMixin],
  data() {
    return {
      loading,
      fields: [
        {
          key: 'feature',
          label: this.$t('license.table.feature'),
          class: 'text-center',
        },
        {
          key: 'validity',
          label: this.$t('license.table.validityDays'),
          class: 'text-center',
        },
        {
          key: 'ServicesUpCountDays',
          label: this.$t('license.table.servicesUpCountDays'),
          class: 'text-center',
        },
        {
          key: 'uploadKeyValidity',
          label: this.$t('license.table.userUploadedKeyDays'),
          class: 'text-center',
        },
      ],
      items: [],
      valueAllData: {},
      userAlertCountValue: 0,
      isModalAddLicenseSuccess: false,
      isModalAddcountSuccess: false,
    };
  },
  computed: {
    ...mapState('license', ['licenseData']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  watch: {
    licenseData() {
      this.initprocessdata();
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('license/getUserAlertCount').finally(() => {
      this.endLoader();
    });
  },
  methods: {
    initAddLicenseModal() {
      this.$bvModal.show('modal-add-license');
    },
    initAddUserAlertCountLicenseModal() {
      this.$bvModal.show('modal-add-user-alert-count');
    },
    onalertpercentageOk(percentageval) {
      this.startLoader();
      this.$store
        .dispatch('license/setUserAlertCount', percentageval)
        .then((success) => {
          this.successToast(success);
          this.isModalAddcountSuccess = true;
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    initprocessdata() {
      this.valueAllData = this.$store.getters['license/getLicenseData'];
      const licenseFeature = this.valueAllData.data.LicenseKey.split(';');
      this.items = [];
      licenseFeature?.forEach((val) => {
        const licenseVal = val.split(':');
        if (licenseVal[1] != undefined) {
          var validLicenseDays =
            parseInt(
              licenseVal[1] - this.valueAllData.data.ServicesUpCountDays,
            ) < 0
              ? 0
              : parseInt(
                  licenseVal[1] - this.valueAllData.data.ServicesUpCountDays,
                );
        }
        if (licenseVal[0] != '' && licenseVal[1] != undefined) {
          const featureName = licenseVal[0].toUpperCase().trim();
          if (
            this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED') &&
            (featureName === 'KVM' || featureName === 'MEDIA')
          ) {
            return;
          }
          const itemAdded = {
            feature: licenseVal[0],
            uploadKeyValidity: licenseVal[1],
            validity: parseInt(validLicenseDays),
            userAlertCount: this.valueAllData.data.UserAlertCount,
            ServicesUpCountDays: this.valueAllData.data.ServicesUpCountDays,
            GlobalLicenseValidity: this.valueAllData.data.GlobalLicenseValidity,
          };
          this.items.push(itemAdded);
          this.userAlertCountValue = this.valueAllData.data.UserAlertCount;
        }
      });
    },
    onModallicenseKeyOk(file) {
      this.fileTypeCorrect = this.getIsFileTypeCorrect(file);
      if (this.fileTypeCorrect) {
        this.addCertificate(file);
      } else {
        this.errorToast(
          this.$t('pageCertificates.alert.incorrectCertificateFileType'),
          {
            title: this.$t('pageCertificates.toast.errorAddCertificate'),
          },
        );
      }
    },
    addCertificate(file) {
      this.startLoader();
      this.$store
        .dispatch('license/uploadLicenseKey', file)
        .then((success) => {
          this.successToast(success);
          this.isModalAddLicenseSuccess = true;
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
    getIsFileTypeCorrect(file) {
      const fileTypeExtension = file.name.split('.').pop();
      return fileTypeExtension === 'key';
    },
    iscloseAddcountModal(val) {
      this.isModalAddcountSuccess = val;
    },
    iscloseAddLicenseModal(val) {
      this.isModalAddLicenseSuccess = val;
    },
  },
};
</script>
<style lang="scss" src="./License.scss"></style>
