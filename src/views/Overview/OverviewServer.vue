<template>
  <overview-card
    :title="$t('pageOverview.serverInformation')"
    :to="`/hardware-status/inventory`"
  >
    <template #icon>
      <chip-20 />
    </template>
    <div class="mt-3">
      <dl class="overview-section-dl">
        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewServer-label-model"
          >
            <icon-server class="mr-1 align-middle" />
            {{ $t('pageOverview.model') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.modelHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewServer-icon-helpModel"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewServer-value-model"
          >
            {{ dataFormatter(serverModel) }}
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewServer-label-serverManufacturer"
          >
            {{ $t('pageOverview.serverManufacturer') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.serverManufacturerHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewServer-icon-helpServerManufacturer"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewServer-value-serverManufacturer"
          >
            {{ dataFormatter(serverManufacturer) }}
          </dd>
        </div>

        <div class="overview-field-row">
          <dt
            class="overview-section-label d-flex align-items-center"
            data-test-id="overviewServer-label-serialNumber"
          >
            {{ $t('pageOverview.serialNumber') }} :
            <b-icon-question-circle
              v-if="showHelp"
              v-b-tooltip.hover
              :title="$t('pageOverview.serialNumberHelp')"
              class="ml-1 align-middle"
              data-test-id="overviewServer-icon-helpSerialNumber"
            />
          </dt>
          <dd
            class="overview-section-value"
            data-test-id="overviewServer-value-serialNumber"
          >
            {{ dataFormatter(serverSerialNumber) }}
          </dd>
        </div>
      </dl>
    </div>
  </overview-card>
</template>

<script>
import OverviewCard from './OverviewCard';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { mapGetters } from 'vuex';
import Chip20 from '@carbon/icons-vue/es/chip/20';

export default {
  name: 'Server',
  components: {
    OverviewCard,
    Chip20,
  },
  mixins: [DataFormatterMixin],
  props: {
    showHelp: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    ...mapGetters('dashboard', ['serverInfo']),
    serverModel() {
      return this.serverInfo?.model;
    },
    serverSerialNumber() {
      return this.serverInfo?.serialNumber;
    },
    serverManufacturer() {
      return this.serverInfo?.manufacturer;
    },
  },
  created() {
    this.$store.dispatch('dashboard/fetchDashboardData').finally(() => {
      this.$root.$emit('overview-server-complete');
    });
  },
};
</script>
