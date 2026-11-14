<template>
  <b-container fluid="xl" class="asd-container">
    <!-- Header Card -->
    <div class="asd-header card" data-test-id="asd-header-page">
      <div class="header-content">
        <div class="header-title-row">
          <page-title :description="$t('pageAsd.pageDescription')" />
          <b-icon-question-circle
            v-b-tooltip.click
            :title="$t('pageAsd.helpToggle')"
            class="help-toggle-icon ml-2"
            font-scale="1"
            data-test-id="asd-icon-helpToggle"
            @click="showHelp = !showHelp"
          />
        </div>
      </div>
    </div>

    <!-- ASD Configuration Card -->
    <div class="asd-config card" data-test-id="asd-card-asdConfiguration">
      <div class="config-header" data-test-id="asd-header-asdConfiguration">
        <div class="config-title" data-test-id="asd-title-asdConfiguration">
          <icon-settings />
          {{ $t('pageAsd.asdConfiguration') }}
          <b-icon-question-circle
            v-if="showHelp"
            v-b-tooltip.hover
            :title="$t('pageAsd.help.asdConfigurationInfo')"
            class="ml-1"
            data-test-id="asd-icon-helpAsdConfiguration"
          />
        </div>
        <div class="config-actions">
          <!-- ASD Server Toggle -->
          <b-form-checkbox
            id="asdServerToggle"
            v-model="asdServer"
            data-test-id="asd-checkbox-asdServerToggle"
            class="asd-switch custom-control custom-switch"
            switch
            :disabled="isButtonDisable"
            @change="changeAsdServer"
          >
            <span
              class="asd-switch-label"
              data-test-id="asd-label-asdServerToggle"
            >
              {{ $t('pageAsd.asdServer') }}
            </span>
          </b-form-checkbox>
        </div>
      </div>

      <!-- Configuration Content -->
      <div v-if="asdServer" class="config-content">
        <!-- TLS Certificate Section -->
        <div class="config-row" data-test-id="asd-section-tlsCertificate">
          <dl>
            <dt
              class="d-flex align-items-center"
              data-test-id="asd-label-tlsCertificate"
            >
              {{ $t('pageAsd.TLSCertificate') }}:
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageAsd.help.tlsCertificateInfo')"
                class="ml-1"
                data-test-id="asd-icon-helpTlsCertificate"
              />
            </dt>
            <dd data-test-id="asd-value-tlsCertificate">
              <div class="certificate-info">
                <span
                  v-if="certInformation !== 'N/A'"
                  class="cert-value"
                  data-test-id="asd-text-certInformation"
                >
                  {{ certInformation }}
                </span>
                <a
                  href="#/security-and-access/certificates"
                  class="upload-link"
                  data-test-id="asd-link-uploadCertificate"
                >
                  <icon-upload />
                  {{ $t('pageAsd.uploadCertificate') }}
                </a>
              </div>
            </dd>
          </dl>
        </div>

        <!-- TLS Authentication Section -->
        <div class="config-row" data-test-id="asd-section-tlsAuthentication">
          <dl>
            <dt
              class="d-flex align-items-center"
              data-test-id="asd-label-tlsAuthentication"
            >
              {{ $t('pageAsd.TLSAuthentication') }}:
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageAsd.help.tlsAuthenticationInfo')"
                class="ml-1"
                data-test-id="asd-icon-helpTlsAuthentication"
              />
            </dt>
            <dd>
              <span
                class="auth-value"
                data-test-id="asd-value-tlsAuthentication"
                >{{ TLSAuthentication }}</span
              >
            </dd>
          </dl>
        </div>

        <!-- JTAG Information Section -->
        <div class="config-row" data-test-id="asd-section-jtagInfo">
          <dl>
            <dt
              class="d-flex align-items-center"
              data-test-id="asd-label-jtagInfo"
            >
              {{ $t('pageAsd.JTAGInfo') }}:
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                :title="$t('pageAsd.help.jtagInfoDetails')"
                class="ml-1"
                data-test-id="asd-icon-helpJtagInfo"
              />
            </dt>
            <dd>
              <span class="jtag-value" data-test-id="asd-value-jtagInfo">{{
                JTagInformation
              }}</span>
            </dd>
          </dl>
        </div>
      </div>

      <!-- Disabled State Message -->
      <div
        v-else
        class="config-disabled"
        data-test-id="asd-banner-asdServerDisabled"
      >
        <icon-information />
        <span data-test-id="asd-text-asdServerDisabledMessage">{{
          $t('pageAsd.asdServerDisabledMessage')
        }}</span>
      </div>
    </div>
  </b-container>
</template>

<script>
import PageTitle from '@/components/Global/PageTitle';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconUpload from '@carbon/icons-vue/es/upload/20';
import IconInformation from '@carbon/icons-vue/es/information/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: {
    PageTitle,
    IconSettings,
    IconUpload,
    IconInformation,
  },
  mixins: [LoadingBarMixin, BVToastMixin, DataFormatterMixin],
  data() {
    return {
      showHelp: false,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    asdServer: {
      get() {
        return this.$store.getters['asd/asdServerEnabled'];
      },
      set(newValue) {
        return newValue;
      },
    },
    TLSAuthentication() {
      return this.$store.getters['asd/TLSAuthentication'];
    },
    JTagInformation() {
      return this.$store.getters['asd/JTagInformation'];
    },
    certInformation() {
      return this.$store.getters['asd/certValidationUpto'];
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('asd/getAsdServerStatus')
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => {
        if (this.asdServer) {
          this.errorToast(message);
        }
      });
    this.startLoader();
    this.$store
      .dispatch('asd/getAsdCertificateStatus')
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => {
        if (this.asdServer) {
          this.errorToast(message);
        }
      });
  },
  methods: {
    changeAsdServer(state) {
      this.$store
        .dispatch('asd/saveAsdServerStatus', state)
        .then((message) => {
          this.successToast(message);
          if (this.asdServer) {
            this.$store
              .dispatch('asd/getAsdServerStatus')
              .finally(() => {
                this.endLoader();
              })
              .catch(({ message }) => {
                if (this.asdServer) {
                  this.errorToast(message);
                }
              });
            this.startLoader();
            this.$store
              .dispatch('asd/getAsdCertificateStatus')
              .finally(() => {
                this.endLoader();
              })
              .catch(({ message }) => {
                if (this.asdServer) {
                  this.errorToast(message);
                }
              });
          }
        })
        .catch(({ message }) => {
          this.errorToast(message);
        });
    },
  },
};
</script>
<style lang="scss" scoped>
@import './asd.scss';
</style>
