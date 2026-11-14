<template>
  <b-table
    responsive="md"
    hover
    show-empty
    :items="systems"
    :fields="fields"
    :empty-text="$t('global.table.emptyMessage')"
    :busy="isBusy"
    data-test-id="inventoryTableSystem-table-system"
  >
    <!-- Expand chevron icon -->
    <template #cell(expandRow)="row">
      <b-button
        variant="link"
        :data-test-id="`hardwareStatus-button-expandSystem-${row.index}`"
        :title="expandRowLabel"
        class="btn-icon-only"
        @click="toggleRowDetails(row)"
      >
        <icon-chevron />
        <span class="sr-only">{{ expandRowLabel }}</span>
      </b-button>
    </template>

    <!-- Health -->
    <template #cell(health)="{ value, index }">
      <status-icon
        :status="statusIcon(value)"
        :data-test-id="`inventoryTableSystem-status-health-${index}`"
      />
      <span :data-test-id="`inventoryTableSystem-value-health-${index}`">
        {{ value }}
      </span>
    </template>

    <template #cell(locationIndicatorActive)="{ item, index }">
      <b-form-checkbox
        id="identifyLedSwitchSystem"
        v-model="item.locationIndicatorActive"
        :disabled="isButtonDisable"
        :data-test-id="`inventorySystem-toggle-identifyLed-${index}`"
        switch
        @change="toggleIdentifyLedSwitch"
      >
        <span v-if="item.locationIndicatorActive">
          {{ $t('global.status.on') }}
        </span>
        <span v-else>{{ $t('global.status.off') }}</span>
      </b-form-checkbox>
    </template>

    <template #row-details="{ item, index }">
      <b-container
        fluid
        :data-test-id="`inventoryTableSystem-container-rowDetails-${index}`"
      >
        <b-row>
          <b-col
            v-if="item.serialNumber || item.model || item.assetTag"
            class="mt-2"
            sm="6"
          >
            <dl>
              <!-- Serial number -->
              <template v-if="item.serialNumber">
                <dt
                  :data-test-id="`inventoryTableSystem-label-serialNumber-${index}`"
                >
                  {{ $t('pageInventory.table.serialNumber') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-serialNumber-${index}`"
                >
                  {{ dataFormatter(item.serialNumber) }}
                </dd>
              </template>
              <!-- Model -->
              <template v-if="item.model">
                <dt :data-test-id="`inventoryTableSystem-label-model-${index}`">
                  {{ $t('pageInventory.table.model') }}:
                </dt>
                <dd :data-test-id="`inventoryTableSystem-value-model-${index}`">
                  {{ dataFormatter(item.model) }}
                </dd>
              </template>
              <!-- Asset tag -->
              <template v-if="item.assetTag">
                <dt
                  :data-test-id="`inventoryTableSystem-label-assetTag-${index}`"
                >
                  {{ $t('pageInventory.table.assetTag') }}:
                </dt>
                <dd
                  class="mb-2"
                  :data-test-id="`inventoryTableSystem-value-assetTag-${index}`"
                >
                  {{ dataFormatter(item.assetTag) }}
                </dd>
              </template>
            </dl>
          </b-col>
          <b-col
            v-if="item.statusState || item.powerState || item.healthRollup"
            class="mt-2"
            sm="6"
          >
            <dl>
              <!-- Status state -->
              <template v-if="item.statusState">
                <dt
                  :data-test-id="`inventoryTableSystem-label-statusState-${index}`"
                >
                  {{ $t('pageInventory.table.statusState') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-statusState-${index}`"
                >
                  {{ dataFormatter(item.statusState) }}
                </dd>
              </template>
              <!-- Power state -->
              <template v-if="item.powerState">
                <dt
                  :data-test-id="`inventoryTableSystem-label-powerState-${index}`"
                >
                  {{ $t('pageInventory.table.power') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-powerState-${index}`"
                >
                  {{ dataFormatter(item.powerState) }}
                </dd>
              </template>
              <!-- Health rollup -->
              <template v-if="item.healthRollup">
                <dt
                  :data-test-id="`inventoryTableSystem-label-healthRollup-${index}`"
                >
                  {{ $t('pageInventory.table.healthRollup') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-healthRollup-${index}`"
                >
                  {{ dataFormatter(item.healthRollup) }}
                </dd>
              </template>
            </dl>
          </b-col>
        </b-row>
        <div class="section-divider mb-3 mt-3"></div>
        <b-row>
          <b-col
            v-if="
              item.manufacturer ||
              item.description ||
              item.subModel ||
              item.systemType
            "
            class="mt-1"
            sm="6"
          >
            <dl>
              <!-- Manufacturer -->
              <template v-if="item.manufacturer">
                <dt
                  :data-test-id="`inventoryTableSystem-label-manufacturer-${index}`"
                >
                  {{ $t('pageInventory.table.manufacturer') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-manufacturer-${index}`"
                >
                  {{ dataFormatter(item.manufacturer) }}
                </dd>
              </template>
              <!-- Description -->
              <template v-if="item.description">
                <dt
                  :data-test-id="`inventoryTableSystem-label-description-${index}`"
                >
                  {{ $t('pageInventory.table.description') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-description-${index}`"
                >
                  {{ dataFormatter(item.description) }}
                </dd>
              </template>
              <!-- Sub Model -->
              <template v-if="item.subModel">
                <dt
                  :data-test-id="`inventoryTableSystem-label-subModel-${index}`"
                >
                  {{ $t('pageInventory.table.subModel') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-subModel-${index}`"
                >
                  {{ dataFormatter(item.subModel) }}
                </dd>
              </template>
              <!-- System Type -->
              <template v-if="item.systemType">
                <dt
                  :data-test-id="`inventoryTableSystem-label-systemType-${index}`"
                >
                  {{ $t('pageInventory.table.systemType') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableSystem-value-systemType-${index}`"
                >
                  {{ dataFormatter(item.systemType) }}
                </dd>
              </template>
            </dl>
          </b-col>
          <b-col
            v-if="
              item.memorySummaryState ||
              item.memorySummaryHealth ||
              item.memorySummaryHealthRollup ||
              item.totalSystemMemoryGiB ||
              item.processorSummaryState ||
              item.processorSummaryHealth ||
              item.processorSummaryHealthRoll ||
              item.processorSummaryCount ||
              item.processorSummaryCoreCount
            "
            sm="6"
          >
            <!-- Memory Summary -->
            <template
              v-if="
                item.memorySummaryState ||
                item.memorySummaryHealth ||
                item.memorySummaryHealthRollup ||
                item.totalSystemMemoryGiB
              "
            >
              <p
                class="mt-1 mb-2 h6 float-none m-0"
                :data-test-id="`inventoryTableSystem-header-memorySummary-${index}`"
              >
                {{ $t('pageInventory.table.memorySummary') }}
              </p>
              <dl class="ml-4">
                <!-- Status state -->
                <template v-if="item.memorySummaryState">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-memorySummaryState-${index}`"
                  >
                    {{ $t('pageInventory.table.statusState') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-memorySummaryState-${index}`"
                  >
                    {{ dataFormatter(item.memorySummaryState) }}
                  </dd>
                </template>
                <!-- Health -->
                <template v-if="item.memorySummaryHealth">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-memorySummaryHealth-${index}`"
                  >
                    {{ $t('pageInventory.table.health') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-memorySummaryHealth-${index}`"
                  >
                    {{ dataFormatter(item.memorySummaryHealth) }}
                  </dd>
                </template>
                <!-- Health Roll  -->
                <template v-if="item.memorySummaryHealthRollup">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-memorySummaryHealthRollup-${index}`"
                  >
                    {{ $t('pageInventory.table.healthRollup') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-memorySummaryHealthRollup-${index}`"
                  >
                    {{ dataFormatter(item.memorySummaryHealthRollup) }}
                  </dd>
                </template>
                <!-- Total system memory -->
                <template v-if="item.totalSystemMemoryGiB">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-totalSystemMemoryGiB-${index}`"
                  >
                    {{ $t('pageInventory.table.totalSystemMemoryGiB') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-totalSystemMemoryGiB-${index}`"
                  >
                    {{ dataFormatter(item.totalSystemMemoryGiB) }}
                    {{ $t('unit.GiB') }}
                  </dd>
                </template>
              </dl>
            </template>
            <!-- Processor Summary -->
            <template
              v-if="
                item.processorSummaryState ||
                item.processorSummaryHealth ||
                item.processorSummaryHealthRoll ||
                item.processorSummaryCount ||
                item.processorSummaryCoreCount
              "
            >
              <p
                class="mt-1 mb-2 h6 float-none m-0"
                :data-test-id="`inventoryTableSystem-header-processorSummary-${index}`"
              >
                {{ $t('pageInventory.table.processorSummary') }}
              </p>
              <dl class="ml-4">
                <!-- Status state -->
                <template v-if="item.processorSummaryState">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-processorSummaryState-${index}`"
                  >
                    {{ $t('pageInventory.table.statusState') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-processorSummaryState-${index}`"
                  >
                    {{ dataFormatter(item.processorSummaryState) }}
                  </dd>
                </template>
                <!-- Health -->
                <template v-if="item.processorSummaryHealth">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-processorSummaryHealth-${index}`"
                  >
                    {{ $t('pageInventory.table.health') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-processorSummaryHealth-${index}`"
                  >
                    {{ dataFormatter(item.processorSummaryHealth) }}
                  </dd>
                </template>
                <!-- Health Rollup -->
                <template v-if="item.processorSummaryHealthRoll">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-processorSummaryHealthRollup-${index}`"
                  >
                    {{ $t('pageInventory.table.healthRollup') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-processorSummaryHealthRollup-${index}`"
                  >
                    {{ dataFormatter(item.processorSummaryHealthRoll) }}
                  </dd>
                </template>
                <!-- Count -->
                <template v-if="item.processorSummaryCount">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-processorSummaryCount-${index}`"
                  >
                    {{ $t('pageInventory.table.count') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-processorSummaryCount-${index}`"
                  >
                    {{ dataFormatter(item.processorSummaryCount) }}
                  </dd>
                </template>
                <!-- Core Count -->
                <template v-if="item.processorSummaryCoreCount">
                  <dt
                    :data-test-id="`inventoryTableSystem-label-processorSummaryCoreCount-${index}`"
                  >
                    {{ $t('pageInventory.table.coreCount') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableSystem-value-processorSummaryCoreCount-${index}`"
                  >
                    {{ dataFormatter(item.processorSummaryCoreCount) }}
                  </dd>
                </template>
              </dl>
            </template>
          </b-col>
        </b-row>
      </b-container>
    </template>
  </b-table>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import StatusIcon from '@/components/Global/StatusIcon';

import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: { IconChevron, StatusIcon },
  mixins: [BVToastMixin, TableRowExpandMixin, DataFormatterMixin],
  data() {
    return {
      isBusy: true,
      fields: [
        {
          key: 'expandRow',
          label: '',
          tdClass: 'table-row-expand',
        },
        {
          key: 'id',
          label: this.$t('pageInventory.table.id'),
          formatter: this.dataFormatter,
        },
        {
          key: 'hardwareType',
          label: this.$t('pageInventory.table.hardwareType'),
          formatter: this.dataFormatter,
          tdClass: 'text-nowrap',
        },
        {
          key: 'health',
          label: this.$t('pageInventory.table.health'),
          formatter: this.dataFormatter,
          tdClass: 'text-nowrap',
        },
        {
          key: 'locationIndicatorActive',
          label: this.$t('pageInventory.table.identifyLed'),
          formatter: this.dataFormatter,
        },
      ],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
    systems() {
      return this.$store.getters['system/systems'];
    },
  },
  created() {
    this.$store.dispatch('system/getSystem').finally(() => {
      // Emit initial data fetch complete to parent component
      this.$root.$emit(
        'hardware-status-system-complete',
        this.$store.getters['system/systems'],
      );
      this.isBusy = false;
    });
  },
  methods: {
    toggleIdentifyLedSwitch(state) {
      this.$store
        .dispatch('system/changeIdentifyLedState', state)
        .then(() => {
          if (state) {
            this.successToast(
              this.$t('pageInventory.toast.successEnableIdentifyLed'),
            );
          } else {
            this.successToast(
              this.$t('pageInventory.toast.successDisableIdentifyLed'),
            );
          }
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          this.$store.dispatch('system/getSystem');
          this.$store.dispatch('bmc/getBmcInfo');
          this.$store.dispatch('chassis/getChassisInfo');
        });
    },
  },
};
</script>
