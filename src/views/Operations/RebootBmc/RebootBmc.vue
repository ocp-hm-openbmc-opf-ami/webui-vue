<template>
  <div>
    <div v-if="rebootBmcOverlay">
      <b-overlay :show="true" opacity="0.6" no-wrap fixed class="full-overlay">
        <template #overlay>
          <div></div>
        </template>
      </b-overlay>
    </div>
    <!-- <div class="reboot-bmc-container" :class="$style['reboot-bmc-container']"> -->
    <!-- <div class="reboot-bmc-card" :class="$style['reboot-bmc-card']"> -->
    <!-- <div
        class="reboot-bmc-card-header"
        :class="$style['reboot-bmc-card-header']"
      >
        <div class="reboot-title" :class="$style['reboot-title']">
          <h1>{{ $t('appPageTitle.rebootBmc') }}</h1>
          <p class="reboot-header-desc" :class="$style['reboot-header-desc']">
            {{ $t('pageRebootBmc.pageDescription') }}
          </p>
        </div>
      </div> -->

    <!-- Information Message -->
    <div
      class="reboot-info"
      data-test-id="rebootBmc-banner-rebootInformation"
      :class="$style['reboot-info']"
    >
      <b-icon
        icon="info-circle-fill"
        variant="info"
        data-test-id="rebootBmc-icon-rebootInformation"
      ></b-icon>
      {{
        isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
          ? $t('pageRebootBmc.rebootRackInformation')
          : isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
            ? $t('pageRebootBmc.rebootPmcInformation')
            : $t('pageRebootBmc.rebootInformation')
      }}
    </div>

    <!-- Card Header like Backup Configuration -->
    <div
      class="dumps-card-header mt-4"
      data-test-id="rebootBmc-header-rebootBmc"
      :class="$style['dumps-card-header']"
    >
      <div
        class="dumps-card-header-title d-flex align-items-center"
        :class="$style['dumps-card-header-title']"
      >
        <icon-reset data-test-id="rebootBmc-icon-rebootBmc" />
        <span data-test-id="rebootBmc-title-rebootBmc">{{
          isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
            ? $t('pageRebootBmc.rebootRack')
            : $t('appPageTitle.rebootBmc')
        }}</span>
      </div>
    </div>
    <!-- Last Reboot Information -->
    <div
      class="reboot-content"
      data-test-id="rebootBmc-section-lastReboot"
      :class="$style['reboot-content']"
    >
      <div class="last-reboot-section" :class="$style['last-reboot-section']">
        <div class="d-flex align-items-center mb-2">
          <icon-time class="mr-2" data-test-id="rebootBmc-icon-lastReboot" />
          <span
            class="reboot-label"
            data-test-id="rebootBmc-label-lastReboot"
            :class="$style['reboot-label']"
          >
            {{
              isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
                ? $t('pageRebootBmc.lastRebootRack')
                : isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
                  ? $t('pageRebootBmc.lastRebootPmc')
                  : $t('pageRebootBmc.lastReboot')
            }}
          </span>
        </div>
        <div class="reboot-time" :class="$style['reboot-time']">
          <span
            v-if="lastBmcRebootTime"
            data-test-id="rebootBmc-value-lastReboot"
          >
            {{ lastBmcRebootTime | formatDate }}
            {{ lastBmcRebootTime | formatTime }}
          </span>
          <span
            v-else
            class="text-muted"
            data-test-id="rebootBmc-value-lastRebootEmpty"
            >--</span
          >
        </div>
      </div>
    </div>

    <!-- Reboot Button -->
    <div class="d-flex justify-content-end">
      <b-button
        variant="primary"
        class="sm m-2"
        data-test-id="rebootBmc-button-reboot"
        :disabled="isButtonDisable"
        @click="onClick"
      >
        <icon-reset />
        {{
          isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
            ? $t('pageRebootBmc.rebootRack')
            : isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
              ? $t('pageRebootBmc.rebootPmc')
              : $t('pageRebootBmc.rebootBmc')
        }}
      </b-button>
    </div>
    <!-- </div> -->
    <!-- </div> -->
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
// import PageTitle from '@/components/Global/PageTitle';
import FeatureMixin from '@/components/Mixins/FeatureMixin';
import IconReset from '@carbon/icons-vue/es/reset/20';
import IconTime from '@carbon/icons-vue/es/time/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'RebootBmc',
  components: { IconReset, IconTime },
  mixins: [BVToastMixin, LoadingBarMixin, FeatureMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      rebootBmcOverlay: false,
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    lastBmcRebootTime() {
      return this.$store.getters['controls/lastBmcRebootTime'];
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('controls/getLastBmcRebootTime')
      .finally(() => this.endLoader());
  },
  methods: {
    onClick() {
      this.$bvModal
        .msgBoxConfirm(
          this.isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
            ? this.$t('pageRebootBmc.modalRack.confirmMessage')
            : this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
              ? this.$t('pageRebootBmc.modalPmc.confirmMessage')
              : this.$t('pageRebootBmc.modal.confirmMessage'),
          {
            title: this.isFeatureEnabled('VUE_APP_ONETREE_RM_ENABLED')
              ? this.$t('pageRebootBmc.modalRack.confirmTitle')
              : this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
                ? this.$t('pageRebootBmc.modalPmc.confirmTitle')
                : this.$t('pageRebootBmc.modal.confirmTitle'),
            okTitle: this.$t('global.action.confirm'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          },
        )
        .then((confirmed) => {
          if (confirmed) this.rebootBmc();
        });
    },
    rebootBmc() {
      this.startLoader();
      this.$store
        .dispatch('controls/rebootBmc')
        .then((message) => {
          this.rebootBmcOverlay = true;
          this.successToast(message);
          setTimeout(() => {
            this.$store.dispatch('authentication/clearCookie');
          }, 10000); // wait to load the session
        })
        .catch(({ message }) => {
          this.errorToast(message);
          this.endLoader();
        });
    },
  },
};
</script>

<style lang="scss" module>
@import './RebootBmc.module.scss';
</style>
