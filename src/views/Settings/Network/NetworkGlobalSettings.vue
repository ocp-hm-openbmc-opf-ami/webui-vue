<template>
  <b-card
    v-if="firstInterface"
    class="network-card mb-4"
    data-test-id="networkGlobalSettings-card-generalInformation"
  >
    <div class="network-card-header">
      <h5
        class="network-card-title"
        data-test-id="networkGlobalSettings-title-generalInformation"
      >
        <icon-settings class="mr-2" />
        {{ $t('pageNetwork.generalInformation') }}
      </h5>
    </div>
    <div class="network-card-content">
      <b-row>
        <b-col md="6">
          <dl>
            <dt data-test-id="networkGlobalSettings-label-hostname">
              {{ $t('pageNetwork.hostname') }}
              <b-icon-question-circle
                v-if="showFieldHelp"
                v-b-tooltip.hover
                data-test-id="networkGlobalSettings-icon-hostnameHelp"
                class="ml-1"
                :title="$t('pageNetwork.help.hostnameHelp')"
              />
            </dt>
            <dd style="word-break: break-all" data-test-id="host-name">
              {{ dataFormatter(firstInterface.hostname) }}
            </dd>
          </dl>
        </b-col>
        <b-col md="6">
          <dl>
            <dt data-test-id="networkGlobalSettings-label-enableLAN">
              {{ $t('pageNetwork.enableLAN') }}
              <b-button
                variant="link"
                class="p-1"
                data-test-id="disable-lan-button"
                :disabled="isButtonDisable"
                @click="initEnableLansModal()"
              >
                <icon-edit :title="$t('pageNetwork.enableLAN')" />
              </b-button>
              <b-icon-question-circle
                v-if="showFieldHelp"
                v-b-tooltip.hover
                data-test-id="networkGlobalSettings-icon-enableLanHelp"
                class="ml-1"
                :title="$t('pageNetwork.help.enableLanHelp')"
              />
            </dt>
          </dl>
        </b-col>
      </b-row>
    </div>
  </b-card>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconEdit from '@carbon/icons-vue/es/edit/16';
import IconSettings from '@carbon/icons-vue/es/settings/16';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { mapState } from 'vuex';

export default {
  name: 'GlobalNetworkSettings',
  components: {
    IconEdit,
    IconSettings,
  },
  mixins: [BVToastMixin, DataFormatterMixin],
  props: {
    isButtonDisable: {
      required: true,
      type: Boolean,
      default: false,
    },
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hostname: '',
    };
  },
  computed: {
    ...mapState('network', ['ethernetData']),
    firstInterface() {
      return this.$store.getters['network/globalNetworkSettings'][0];
    },
  },
  methods: {
    initSettingsModal() {
      this.$bvModal.show('modal-hostname');
    },
    initEnableLansModal() {
      this.$bvModal.show('modal-enable-lan');
    },
    getLanEnabledStatus() {
      // Return the LAN status based on the firstInterface data
      return this.firstInterface?.lanEnabled || false;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './NetworkSettings.scss';
</style>
