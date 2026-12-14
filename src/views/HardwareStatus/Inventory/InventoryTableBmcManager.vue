<template>
  <b-table
    responsive="md"
    hover
    :items="items"
    :fields="fields"
    show-empty
    :empty-text="$t('global.table.emptyMessage')"
    :busy="isBusy"
    data-test-id="inventoryTableBmcManager-table-bmcManager"
  >
    <!-- Expand chevron icon -->
    <template #cell(expandRow)="row">
      <b-button
        variant="link"
        :data-test-id="`hardwareStatus-button-expandBmc-${row.index}`"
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
        :data-test-id="`inventoryTableBmcManager-status-health-${index}`"
      />
      <span :data-test-id="`inventoryTableBmcManager-value-health-${index}`">
        {{ value }}
      </span>
    </template>

    <!-- Toggle identify LED -->
    <template #cell(identifyLed)="row">
      <b-form-checkbox
        v-if="hasIdentifyLed(row.item.identifyLed)"
        v-model="row.item.identifyLed"
        :data-test-id="`inventoryTableBmcManager-checkbox-identifyLed-${row.index}`"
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
        :data-test-id="`inventoryTableBmcManager-value-identifyLed-${row.index}`"
      >
        --
      </div>
    </template>

    <template #row-details="{ item, index }">
      <b-container
        fluid
        :data-test-id="`inventoryTableBmcManager-container-rowDetails-${index}`"
      >
        <b-row>
          <b-col
            v-if="
              item.name ||
              item.partNumber ||
              item.serialNumber ||
              item.sparePartNumber ||
              item.model ||
              item.uuid ||
              item.serviceEntryPointUuid
            "
            class="mt-2"
            sm="6"
            xl="6"
          >
            <dl>
              <!-- Name -->
              <template v-if="item.name">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-name-${index}`"
                >
                  {{ $t('pageInventory.table.name') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-name-${index}`"
                >
                  {{ dataFormatter(item.name) }}
                </dd>
              </template>
              <!-- Part number -->
              <template v-if="item.partNumber">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-partNumber-${index}`"
                >
                  {{ $t('pageInventory.table.partNumber') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-partNumber-${index}`"
                >
                  {{ dataFormatter(item.partNumber) }}
                </dd>
              </template>
              <!-- Serial number -->
              <template v-if="item.serialNumber">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-serialNumber-${index}`"
                >
                  {{ $t('pageInventory.table.serialNumber') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-serialNumber-${index}`"
                >
                  {{ dataFormatter(item.serialNumber) }}
                </dd>
              </template>
              <!-- Spare part number -->
              <template v-if="item.sparePartNumber">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-sparePartNumber-${index}`"
                >
                  {{ $t('pageInventory.table.sparePartNumber') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-sparePartNumber-${index}`"
                >
                  {{ dataFormatter(item.sparePartNumber) }}
                </dd>
              </template>
              <!-- Model -->
              <template v-if="item.model">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-model-${index}`"
                >
                  {{ $t('pageInventory.table.model') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-model-${index}`"
                >
                  {{ dataFormatter(item.model) }}
                </dd>
              </template>
              <!-- UUID -->
              <template v-if="item.uuid">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-uuid-${index}`"
                >
                  {{ $t('pageInventory.table.uuid') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-uuid-${index}`"
                >
                  {{ dataFormatter(item.uuid) }}
                </dd>
              </template>
              <!-- Service entry point UUID -->
              <template v-if="item.serviceEntryPointUuid">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-serviceEntryPointUuid-${index}`"
                >
                  {{ $t('pageInventory.table.serviceEntryPointUuid') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-serviceEntryPointUuid-${index}`"
                >
                  {{ dataFormatter(item.serviceEntryPointUuid) }}
                </dd>
              </template>
            </dl>
          </b-col>
          <b-col
            v-if="
              item.statusState ||
              item.powerState ||
              item.healthRollup ||
              item.dateTime ||
              item.lastResetTime
            "
            class="mt-2"
            sm="6"
            xl="6"
          >
            <dl>
              <!-- Status state -->
              <template v-if="item.statusState">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-statusState-${index}`"
                >
                  {{ $t('pageInventory.table.statusState') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-statusState-${index}`"
                >
                  {{ dataFormatter(item.statusState) }}
                </dd>
              </template>
              <!-- Power state -->
              <template v-if="item.powerState">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-powerState-${index}`"
                >
                  {{ $t('pageInventory.table.power') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-powerState-${index}`"
                >
                  {{ dataFormatter(item.powerState) }}
                </dd>
              </template>
              <!-- Health rollup -->
              <template v-if="item.healthRollup">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-healthRollup-${index}`"
                >
                  {{ $t('pageInventory.table.healthRollup') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-healthRollup-${index}`"
                >
                  {{ dataFormatter(item.healthRollup) }}
                </dd>
              </template>
              <!-- BMC date and time -->
              <template v-if="item.dateTime">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-bmcDateTime-${index}`"
                >
                  {{ $t('pageInventory.table.bmcDateTime') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-bmcDateTime-${index}`"
                >
                  {{ item.dateTime | formatDate }}
                  {{ item.dateTime | formatTime }}
                </dd>
              </template>
              <!-- Reset date and time -->
              <template v-if="item.lastResetTime">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-lastResetTime-${index}`"
                >
                  {{ $t('pageInventory.table.lastResetTime') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-lastResetTime-${index}`"
                >
                  {{ item.lastResetTime | formatDate }}
                  {{ item.lastResetTime | formatTime }}
                </dd>
              </template>
            </dl>
          </b-col>
        </b-row>
        <div class="section-divider mb-3 mt-3"></div>
        <b-row>
          <b-col
            v-if="item.manufacturer || item.description || item.managerType"
            class="mt-2"
            sm="6"
            xl="6"
          >
            <dl>
              <!-- Manufacturer -->
              <template v-if="item.manufacturer">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-manufacturer-${index}`"
                >
                  {{ $t('pageInventory.table.manufacturer') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-manufacturer-${index}`"
                >
                  {{ dataFormatter(item.manufacturer) }}
                </dd>
              </template>
              <!-- Description -->
              <template v-if="item.description">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-description-${index}`"
                >
                  {{ $t('pageInventory.table.description') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-description-${index}`"
                >
                  {{ dataFormatter(item.description) }}
                </dd>
              </template>
              <!-- Manager type -->
              <template v-if="item.managerType">
                <dt
                  :data-test-id="`inventoryTableBmcManager-label-managerType-${index}`"
                >
                  {{ $t('pageInventory.table.managerType') }}:
                </dt>
                <dd
                  :data-test-id="`inventoryTableBmcManager-value-managerType-${index}`"
                >
                  {{ dataFormatter(item.managerType) }}
                </dd>
              </template>
            </dl>
          </b-col>
          <b-col
            v-if="
              item.firmwareVersion ||
              item.commandShellConnectTypes ||
              item.commandShellMaxSessions ||
              item.commandShellEnabled
            "
            class="mt-2"
            sm="6"
            xl="6"
          >
            <!-- Firmware Version  -->
            <dl v-if="item.firmwareVersion">
              <dt
                :data-test-id="`inventoryTableBmcManager-label-firmwareVersion-${index}`"
              >
                {{ $t('pageInventory.table.firmwareVersion') }}:
              </dt>
              <dd
                :data-test-id="`inventoryTableBmcManager-value-firmwareVersion-${index}`"
              >
                {{ item.firmwareVersion }}
              </dd>
            </dl>
            <!-- Command Shell -->
            <template
              v-if="
                item.commandShellConnectTypes ||
                item.commandShellMaxSessions ||
                item.commandShellEnabled
              "
            >
              <p
                class="mt-1 mb-2 h6 float-none m-0"
                :data-test-id="`inventoryTableBmcManager-header-commandShell-${index}`"
              >
                {{ $t('pageInventory.table.commandShell') }}
              </p>
              <dl class="ml-4">
                <template v-if="item.commandShellConnectTypes">
                  <dt
                    :data-test-id="`inventoryTableBmcManager-label-connectTypesSupported-${index}`"
                  >
                    {{ $t('pageInventory.table.connectTypesSupported') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableBmcManager-value-connectTypesSupported-${index}`"
                  >
                    {{ dataFormatterArray(item.commandShellConnectTypes) }}
                  </dd>
                </template>
                <template v-if="item.commandShellMaxSessions">
                  <dt
                    :data-test-id="`inventoryTableBmcManager-label-maxConcurrentSessions-${index}`"
                  >
                    {{ $t('pageInventory.table.maxConcurrentSessions') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableBmcManager-value-maxConcurrentSessions-${index}`"
                  >
                    {{ dataFormatter(item.commandShellMaxSessions) }}
                  </dd>
                </template>
                <template v-if="item.commandShellEnabled">
                  <dt
                    :data-test-id="`inventoryTableBmcManager-label-serviceEnabled-${index}`"
                  >
                    {{ $t('pageInventory.table.serviceEnabled') }}:
                  </dt>
                  <dd
                    :data-test-id="`inventoryTableBmcManager-value-serviceEnabled-${index}`"
                  >
                    {{ dataFormatter(item.commandShellEnabled) }}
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
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import StatusIcon from '@/components/Global/StatusIcon';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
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
          key: 'health',
          label: this.$t('pageInventory.table.health'),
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
      return this.userPrivilege !== privilegesId.admin;
    },
    bmc() {
      return this.$store.getters['bmc/bmc'];
    },
    items() {
      if (this.bmc) {
        return [this.bmc];
      } else {
        return [];
      }
    },
  },
  created() {
    this.$store.dispatch('bmc/getBmcInfo').finally(() => {
      // Emit initial data fetch complete to parent component
      this.$root.$emit('hardware-status-bmc-manager-complete');
      this.isBusy = false;
    });
  },
  methods: {
    toggleIdentifyLedValue(row) {
      this.$store
        .dispatch('bmc/updateIdentifyLedValue', {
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
    // TO DO: remove hasIdentifyLed method once the following story is merged:
    // https://gerrit.openbmc-project.xyz/c/openbmc/bmcweb/+/43179
    hasIdentifyLed(identifyLed) {
      return typeof identifyLed === 'boolean';
    },
  },
};
</script>
