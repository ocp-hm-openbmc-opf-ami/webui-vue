<template>
  <b-container fluid="xl">
    <!-- Header Section (Network style) -->
    <!-- <div class="network-header">
      <div class="network-header-content">
        <div class="d-flex align-items-center">
          <h1>{{ $t('appPageTitle.networkDDNS') }}</h1>
          <b-icon-question-circle
            v-b-tooltip.hover
            class="ml-2"
            :title="$t('pageDDNSNetwork.helpToggleMessage')"
            @click="toggleFieldHelp"
          />
        </div>
        <p class="header-description">
          {{ $t('pageDDNSNetwork.pageDescription') }}
        </p>
      </div>
    </div> -->

    <!-- DDNS Settings Card -->
    <ddns-settings
      :is-button-disable="isButtonDisable"
      :show-field-help="showFieldHelp"
    />

    <!-- Interface tabs with Network styling -->
    <div v-show="ddnsEthernetData">
      <b-card class="network-tabs-row" data-test-id="dDNS-tabs-interfaceTabs">
        <div class="network-tabs-group">
          <button
            v-for="(data, index) in ddnsEthernetData"
            :key="data.Id"
            :data-test-id="`dDNS-button-getTabIndex-${index}`"
            class="network-tab-btn"
            :class="{ active: tabIndex === index }"
            @click="getTabIndex(data.Id, index)"
          >
            <span class="network-tab-label">{{ data.Id }}</span>
          </button>
        </div>
      </b-card>

      <!-- <b-card> -->
      <div
        v-for="(data, index) in ddnsEthernetData"
        v-show="tabIndex === index"
        :key="data.Id"
        :data-test-id="`dDNS-section-ddnsConfiguration-${index}`"
      >
        <ddns-configuration
          :is-button-disable="isButtonDisable"
          :tab-index="tabIndex"
          :show-field-help="showFieldHelp"
        />
      </div>
      <!-- </b-card> -->
    </div>
    <div class="donsupdatediv">
      <b-card class="network-card" data-test-id="dDNS-card-nsUpdate">
        <div class="network-card-content">
          <b-row>
            <b-col class="text-right">
              <b-button
                variant="primary"
                data-test-id="do-nsupdate-button"
                :disabled="isButtonDisable"
                @click="doNSUpdate"
              >
                <icon-update />
                {{ $t('pageDDNSNetwork.ddnsConfiguration.doNsupdate') }}
              </b-button>
            </b-col>
          </b-row>
        </div>
      </b-card>
    </div>
  </b-container>
</template>

<script>
import DdnsConfiguration from './ddnsConfiguration.vue';
import DdnsSettings from './ddnsSettings.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { mapState } from 'vuex';
import IconUpdate from '@carbon/icons-vue/es/update-now/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'DDNSConfiguration',
  components: {
    DdnsConfiguration,
    DdnsSettings,
    IconUpdate,
  },
  mixins: [LoadingBarMixin, BVToastMixin],
  props: {
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      tabIndex: 0,
      tabId: '',
    };
  },
  computed: {
    ...mapState('ddnsNetwork', ['ddnsEthernetData']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  created() {
    this.startLoader();
    Promise.all([
      this.$store.dispatch('ddnsNetwork/getDDNSEthernetData'),
    ]).finally(() => {
      this.endLoader();
      if (this.ddnsEthernetData && this.ddnsEthernetData.length > 0) {
        this.getTabIndex(this.ddnsEthernetData[0].Id, 0);
      }
    });
  },
  methods: {
    getTabIndex(id, selectedIndex) {
      this.tabIndex = selectedIndex;
      this.$store.dispatch('ddnsNetwork/setddnsSelectedTabId', id);
    },
    doNSUpdate() {
      this.startLoader();
      this.$store
        .dispatch('ddnsNetwork/nsUpdate')
        .then((success) => {
          if (success) {
            this.successToast(success);
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => this.endLoader());
    },
  },
};
</script>

<style lang="scss" scoped>
@import './NetworkDDNSSettings.scss';
</style>
