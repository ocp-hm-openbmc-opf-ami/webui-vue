<template>
  <overview-card
    v-if="isAmdPlatform"
    :title="$t('pageOverview.powerInformation')"
    :to="`/resource-management/power`"
  >
    <template #icon>
      <icon-power />
    </template>
    <b-row class="mt-3">
      <b-col sm="6">
        <dl class="overview-section-dl">
          <!--
          <dt class="overview-section-label d-flex align-items-center">
            {{ $t('pageOverview.powerConsumption') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.powerConsumptionHelp')"
              class="ml-1 align-middle"
            />
          </dt>
          <dd class="overview-section-value" v-if="powerConsumptionValue == null">
            {{ $t('global.status.notAvailable') }}
          </dd>
          <dd class="overview-section-value" v-else>{{ powerConsumptionValue }} W</dd>
          -->
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewPower-label-powerCap"
          >
            {{ $t('pageOverview.powerCap') }}
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.powerCapHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewPower-icon-helpPowerCap"
            />
          </dt>
          <dd
            v-if="powerCapValue == null"
            class="overview-section-value"
            data-test-id="overviewPower-value-powerCap"
          >
            {{ $t('global.status.disabled') }}
          </dd>
          <dd
            v-else
            class="overview-section-value"
            data-test-id="overviewPower-value-powerCap"
          >
            {{ powerCapValue }} W
          </dd>
        </dl>
      </b-col>
    </b-row>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { mapGetters } from 'vuex';
import IconPower from '@carbon/icons-vue/es/power/20';

export default {
  name: 'Power',
  components: {
    OverviewCard,
    IconPower,
  },
  mixins: [DataFormatterMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isAmdPlatform: null,
    };
  },
  computed: {
    ...mapGetters({
      powerCapValue: 'powerControl/powerCapValue',
      powerConsumptionValue: 'powerControl/powerConsumptionValue',
    }),
  },
  created() {
    this.$store.dispatch('powerControl/getPowerControl').finally(() => {
      this.$root.$emit('overview-power-complete');
      this.checkIsAmdPlatform();
    });
  },
  methods: {
    checkIsAmdPlatform() {
      this.isAmdPlatform = this.$store.getters['global/isAmdPlatform'];
    },
  },
};
</script>

<style lang="scss" src="./Overview.scss"></style>
