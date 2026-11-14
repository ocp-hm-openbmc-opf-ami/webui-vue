<template>
  <page-section data-test-id="inventoryTableChassis-section-chassis">
    <b-table
      responsive="md"
      hover
      :items="chassis"
      :fields="fields"
      show-empty
      :empty-text="$t('global.table.emptyMessage')"
      :busy="isBusy"
      data-test-id="inventoryTableChassis-table-chassis"
    >
      <!-- Expand chevron icon -->
      <template #cell(expandRow)="row">
        <b-button
          variant="link"
          :data-test-id="`hardwareStatus-button-expandChassis-${row.index}`"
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
          :data-test-id="`inventoryTableChassis-status-health-${index}`"
        />
        <span :data-test-id="`inventoryTableChassis-value-health-${index}`">
          {{ value }}
        </span>
      </template>
      <!-- Toggle identify LED -->
      <template #cell(identifyLed)="row">
        <b-form-checkbox
          v-if="hasIdentifyLed(row.item.identifyLed)"
          v-model="row.item.identifyLed"
          :data-test-id="`inventoryTableChassis-checkbox-identifyLed-${row.index}`"
          :disabled="isButtonDisable"
          name="switch"
          switch
          @change="toggleIdentifyLedValue(row.item)"
        >
          <span v-if="row.item.identifyLed">
            {{ $t('global.status.on') }}
          </span>
          <span v-else> {{ $t('global.status.off') }} </span>
        </b-form-checkbox>
        <div
          v-else
          :data-test-id="`inventoryTableChassis-value-identifyLed-${row.index}`"
        >
          --
        </div>
      </template>
      <template #row-details="{ item, index }">
        <b-container
          fluid
          :data-test-id="`inventoryTableChassis-container-rowDetails-${index}`"
        >
          <b-row>
            <b-col
              v-if="
                item.name || item.partNumber || item.serialNumber || item.model
              "
              class="mt-2"
              sm="6"
              xl="6"
            >
              <dl>
                <!-- Name -->
                <template v-if="item.name">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-name-${index}`"
                  >
                    {{ $t('pageInventory.table.name') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-name-${index}`"
                  >
                    {{ dataFormatter(item.name) }}
                  </dd>
                </template>
                <!-- Part number -->
                <template v-if="item.partNumber">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-partNumber-${index}`"
                  >
                    {{ $t('pageInventory.table.partNumber') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-partNumber-${index}`"
                  >
                    {{ dataFormatter(item.partNumber) }}
                  </dd>
                </template>
                <!-- Serial Number -->
                <template v-if="item.serialNumber">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-serialNumber-${index}`"
                  >
                    {{ $t('pageInventory.table.serialNumber') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-serialNumber-${index}`"
                  >
                    {{ dataFormatter(item.serialNumber) }}
                  </dd>
                </template>
                <!-- Model -->
                <template v-if="item.model">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-model-${index}`"
                  >
                    {{ $t('pageInventory.table.model') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`inventoryTableChassis-value-model-${index}`"
                  >
                    {{ dataFormatter(item.model) }}
                  </dd>
                </template>
              </dl>
            </b-col>
            <b-col
              v-if="item.statusState || item.power || item.assetTag"
              class="mt-2"
              sm="6"
              xl="6"
            >
              <dl>
                <!-- Status state -->
                <template v-if="item.statusState">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-statusState-${index}`"
                  >
                    {{ $t('pageInventory.table.statusState') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-statusState-${index}`"
                  >
                    {{ dataFormatter(item.statusState) }}
                  </dd>
                </template>
                <!-- Power state -->
                <template v-if="item.power">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-power-${index}`"
                  >
                    {{ $t('pageInventory.table.power') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-power-${index}`"
                  >
                    {{ dataFormatter(item.power) }}
                  </dd>
                </template>
                <!-- Asset tag -->
                <template v-if="item.assetTag">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-assetTag-${index}`"
                  >
                    {{ $t('pageInventory.table.assetTag') }}:
                  </dt>
                  <dd
                    class="mb-2"
                    :data-test-id="`inventoryTableChassis-value-assetTag-${index}`"
                  >
                    {{ dataFormatter(item.assetTag) }}
                  </dd>
                </template>
              </dl>
            </b-col>
          </b-row>
          <div class="section-divider mb-3 mt-3"></div>
          <b-row>
            <b-col
              v-if="item.manufacturer || item.chassisType"
              class="mt-2"
              sm="6"
              xl="6"
            >
              <dl>
                <!-- Manufacturer -->
                <template v-if="item.manufacturer">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-manufacturer-${index}`"
                  >
                    {{ $t('pageInventory.table.manufacturer') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-manufacturer-${index}`"
                  >
                    {{ dataFormatter(item.manufacturer) }}
                  </dd>
                </template>
                <!-- Chassis Type -->
                <template v-if="item.chassisType">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-chassisType-${index}`"
                  >
                    {{ $t('pageInventory.table.chassisType') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-chassisType-${index}`"
                  >
                    {{ dataFormatter(item.chassisType) }}
                  </dd>
                </template>
              </dl>
            </b-col>
            <b-col
              v-if="item.minPowerWatts || item.maxPowerWatts"
              class="mt-2"
              sm="6"
              xl="6"
            >
              <dl>
                <!-- Min power -->
                <template v-if="item.minPowerWatts">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-minPowerWatts-${index}`"
                  >
                    {{ $t('pageInventory.table.minPowerWatts') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-minPowerWatts-${index}`"
                  >
                    {{ dataFormatter(item.minPowerWatts) }}
                    {{ $t('unit.W') }}
                  </dd>
                </template>
                <!-- Max power -->
                <template v-if="item.maxPowerWatts">
                  <dt
                    :data-test-id="`inventoryTableChassis-label-maxPowerWatts-${index}`"
                  >
                    {{ $t('pageInventory.table.maxPowerWatts') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableChassis-value-maxPowerWatts-${index}`"
                  >
                    {{ dataFormatter(item.maxPowerWatts) }}
                    {{ $t('unit.W') }}
                  </dd>
                </template>
              </dl>
            </b-col>
          </b-row>
        </b-container>
      </template>
    </b-table>
  </page-section>
</template>

<script>
import PageSection from '@/components/Global/PageSection';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import StatusIcon from '@/components/Global/StatusIcon';

import TableRowExpandMixin from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: { IconChevron, PageSection, StatusIcon },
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
          key: 'identifyLed',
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
    chassis() {
      return this.$store.getters['chassis/chassis'];
    },
  },
  created() {
    this.$store.dispatch('chassis/getChassisInfo').finally(() => {
      // Emit initial data fetch complete to parent component
      this.$root.$emit(
        'hardware-status-chassis-complete',
        this.$store.getters['chassis/chassis'],
      );
      this.isBusy = false;
    });
  },
  methods: {
    toggleIdentifyLedValue(row) {
      this.$store
        .dispatch('chassis/updateIdentifyLedValue', {
          uri: row.uri,
          identifyLed: row.identifyLed,
        })
        .then(() => {
          if (row.identifyLed) {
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
    // TO DO: Remove this method when the LocationIndicatorActive is added from backend.
    hasIdentifyLed(identifyLed) {
      return typeof identifyLed === 'boolean';
    },
  },
};
</script>
