<template>
  <b-container fluid="xl">
    <!-- Page Header -->
    <div
      class="lan-destinations-header"
      data-test-id="lanDestinations-header-page"
    >
      <h1 data-test-id="lanDestinations-title-page">
        {{ $t('appPageTitle.lanDestinations') }}
      </h1>
      <p
        class="header-description"
        data-test-id="lanDestinations-text-pageDescription"
      >
        {{ $t('pageLanDestinations.pageDescription') }}
      </p>
    </div>

    <!-- Table Card -->
    <div
      class="lan-destinations-card"
      data-test-id="lanDestinations-card-activeSlots"
    >
      <div
        class="lan-destinations-card-header"
        data-test-id="lanDestinations-header-activeSlots"
      >
        <div class="header-title">
          <icon-network data-test-id="lanDestinations-icon-activeSlots" />
          <h3 data-test-id="lanDestinations-title-activeSlots">
            {{ $t('pageLanDestinations.activeSlots') }}
          </h3>
        </div>
        <div class="interface-selector">
          <label
            for="interface-select"
            data-test-id="lanDestinations-label-ethernetInterface"
            >{{ $t('pageLanDestinations.ethernetInterface') }}:</label
          >
          <b-form-select
            id="interface-select"
            v-model="selectedInterface"
            data-test-id="lanDestinations-select-interfaceSelect"
            :options="interfaceOptions"
            size="sm"
            @change="handleInterfaceChange"
          />
        </div>
      </div>
      <div class="table-container-wrapper">
        <div class="table-scroll-container">
          <b-table
            data-test-id="lanDestinations-table-subscriptions"
            responsive="md"
            hover
            show-empty
            :busy="loading"
            :fields="fields"
            :items="subscriptions"
            :per-page="perPage"
            :current-page="currentPage"
            :empty-text="$t('global.table.emptyMessage')"
          >
            <template #table-busy>
              <div
                class="text-center my-2"
                data-test-id="lanDestinations-container-tableBusy"
              >
                <b-spinner
                  class="align-middle mr-2"
                  data-test-id="lanDestinations-icon-loadingSpinner"
                ></b-spinner>
                <strong data-test-id="lanDestinations-text-loading">
                  {{ $t('global.status.loading') }}
                </strong>
              </div>
            </template>

            <template #cell(index)="{ item, index }">
              <span :data-test-id="`lanDestinations-value-slotNumber-${index}`">
                {{ item.slotNumber }}
              </span>
            </template>

            <template #cell(ID)="{ item, index }">
              <span :data-test-id="`lanDestinations-value-id-${index}`">
                {{ item.id }}
              </span>
            </template>

            <template #cell(status)="{ item, index }">
              <span
                class="status-badge"
                :class="
                  getStatus(item.protocol, item.destination)
                    ? 'badge-configured'
                    : 'badge-not-configured'
                "
                :data-test-id="`lanDestinations-status-status-${index}`"
              >
                <span :data-test-id="`lanDestinations-icon-statusDot-${index}`"
                  >●</span
                >
                {{
                  getStatus(item.protocol, item.destination)
                    ? $t('pageLanDestinations.active')
                    : $t('pageLanDestinations.available')
                }}
              </span>
            </template>

            <template #cell(protocol)="{ item, index }">
              <span :data-test-id="`lanDestinations-value-protocol-${index}`">
                {{ item.protocol }}
              </span>
            </template>

            <template #cell(destination)="{ item, index }">
              <span
                v-if="item.configured"
                class="destination-url"
                :data-test-id="`lanDestinations-value-destination-${index}`"
                >{{ item.destination }}</span
              >
              <span
                v-else
                class="text-muted"
                :data-test-id="`lanDestinations-value-destination-${index}`"
                >--</span
              >
            </template>

            <template #cell(username)="{ item, index }">
              <span
                v-if="item.configured"
                :data-test-id="`lanDestinations-value-username-${index}`"
                >{{ item.username }}</span
              >
              <span
                v-else
                class="text-muted"
                :data-test-id="`lanDestinations-value-username-${index}`"
                >--</span
              >
            </template>

            <template #cell(actions)="{ item, index }">
              <div
                class="table-row-actions"
                :data-test-id="`lanDestinations-container-rowActions-${index}`"
              >
                <button
                  v-if="item.configured"
                  :data-test-id="`lanDestinations-button-onSendTestAlert-${index}`"
                  class="action-btn action-test"
                  :disabled="
                    isButtonDisabled ||
                    !getStatus(item.protocol, item.destination)
                  "
                  :title="$t('pageLanDestinations.sendTestAlert')"
                  @click="onSendTestAlert(item)"
                >
                  <icon-email />
                </button>
                <button
                  v-if="item.configured"
                  :data-test-id="`lanDestinations-button-onEditSubscription-${index}`"
                  class="action-btn action-edit"
                  :disabled="isButtonDisabled"
                  :title="$t('pageLanDestinations.editSubscription')"
                  @click="onEditSubscription(item)"
                >
                  <icon-edit />
                </button>
                <button
                  v-if="item.configured"
                  :data-test-id="`lanDestinations-button-onDeleteSubscription-${index}`"
                  class="action-btn action-delete"
                  :disabled="
                    isButtonDisabled ||
                    !getStatus(item.protocol, item.destination)
                  "
                  :title="$t('pageLanDestinations.deleteSubscription')"
                  @click="onDeleteSubscription(item)"
                >
                  <icon-trashcan />
                </button>
                <button
                  v-if="!item.configured"
                  :data-test-id="`lanDestinations-button-onAddSubscription-${index}`"
                  class="action-btn action-add"
                  :disabled="isButtonDisabled"
                  :title="$t('pageLanDestinations.addSubscription')"
                  @click="onAddSubscription(item)"
                >
                  <icon-add />
                </button>
              </div>
            </template>
          </b-table>
        </div>
      </div>
      <b-row v-if="!loading && subscriptions.length" class="px-3 pb-2">
        <b-col>
          <b-pagination
            v-model="currentPage"
            data-test-id="lanDestinations-pagination"
            :total-rows="subscriptions.length"
            :per-page="perPage"
            aria-controls="subscriptions-table"
            first-number
            last-number
          >
            <template #first-text>
              <span data-test-id="lanDestinations-pagination-firstPage"
                >&laquo;</span
              >
            </template>
            <template #prev-text>
              <span data-test-id="lanDestinations-pagination-prevPage"
                >&lsaquo;</span
              >
            </template>
            <template #page="{ page }">
              <span :data-test-id="`lanDestinations-pagination-page-${page}`">{{
                page
              }}</span>
            </template>
            <template #ellipsis-text>
              <span data-test-id="lanDestinations-pagination-ellipsis"
                >&hellip;</span
              >
            </template>
            <template #next-text>
              <span data-test-id="lanDestinations-pagination-nextPage"
                >&rsaquo;</span
              >
            </template>
            <template #last-text>
              <span data-test-id="lanDestinations-pagination-lastPage"
                >&raquo;</span
              >
            </template>
          </b-pagination>
        </b-col>
      </b-row>
    </div>

    <!-- Add/Edit Subscription Modal -->
    <b-modal
      id="subscription-modal"
      data-test-id="lanDestinations-modal-subscription"
      :title="modalTitle"
      size="lg"
      @hidden="resetModal"
      @ok="handleModalOk"
    >
      <b-form data-test-id="lanDestinations-container-subscriptionForm">
        <b-row>
          <b-form-group
            class="col-12 col-md-6"
            data-test-id="lanDestinations-label-protocol"
            :label="$t('pageLanDestinations.protocol')"
            label-for="protocol"
          >
            <b-form-select
              id="protocol"
              v-model="form.protocol"
              data-test-id="lanDestinations-select-protocol"
              :options="protocolOptions"
              required
            ></b-form-select>
          </b-form-group>

          <b-form-group
            v-if="!isSmtpProtocol"
            class="col-12 col-md-6"
            data-test-id="lanDestinations-label-destinationUrl"
            :label="$t('pageLanDestinations.destinationUrl')"
            label-for="destination"
          >
            <b-form-input
              id="destination"
              v-model="form.destination"
              data-test-id="lanDestinations-input-destination"
              required
            ></b-form-input>
          </b-form-group>

          <b-form-group
            v-if="isSnmpV1OrV2Protocol"
            class="col-12 col-md-6"
            data-test-id="lanDestinations-label-communityString"
            :label="$t('pageLanDestinations.communityString')"
            label-for="communityString"
          >
            <b-form-select
              id="communityString"
              v-model="form.communityString"
              :options="communityStringOptions"
              data-test-id="subscription-select-communityString"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
          </b-form-group>

          <b-form-group
            v-if="isSmtpProtocol || isSnmpV3Protocol"
            class="col-12 col-md-6"
            data-test-id="lanDestinations-label-username"
            :label="$t('pageLanDestinations.username')"
            label-for="username"
          >
            <b-form-select
              id="username"
              v-model="form.username"
              data-test-id="lanDestinations-select-username"
              :options="usernameOptions"
              required
            ></b-form-select>
          </b-form-group>
        </b-row>
      </b-form>

      <template #modal-footer="{ ok, cancel }">
        <b-button
          data-test-id="lanDestinations-button-cancel"
          variant="secondary"
          @click="cancel()"
        >
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          data-test-id="lanDestinations-button-ok"
          variant="primary"
          @click="ok()"
        >
          <icon-save class="mr-1" data-test-id="lanDestinations-icon-save" />
          {{ $t('global.action.save') }}
        </b-button>
      </template>
    </b-modal>
  </b-container>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin';
import { mapGetters, mapState } from 'vuex';
import IconEdit from '@carbon/icons-vue/es/edit/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconAdd from '@carbon/icons-vue/es/add/20';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconEmail from '@carbon/icons-vue/es/email/20';
import IconNetwork from '@carbon/icons-vue/es/network--3/20';
import { privilegesId } from '@/store/modules/GlobalStore';

export default {
  name: 'LanDestinations',
  components: {
    IconEdit,
    IconTrashcan,
    IconAdd,
    IconSave,
    IconEmail,
    IconNetwork,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  data() {
    return {
      currentPage: 1,
      perPage: 15,
      showPassword: false,
      isEditing: false,
      modalTitle: '',
      form: {
        name: '',
        destination: '',
        username: '',
        context: '',
        deliveryRetryPolicy: 'SuspendRetries',
        sendHeartbeat: false,
        heartbeatInterval: 30,
        communityString: '',
        protocol: 'SNMPv2c',
        ethernetInterface: '',
        destinationIndex: 0,
      },
      currentItem: null,
      retryPolicyOptions: [
        { value: 'SuspendRetries', text: 'Suspend Retries' },
        { value: 'RetryForever', text: 'Retry Forever' },
        {
          value: 'RetryForeverWithBackoff',
          text: 'Retry Forever With Backoff',
        },
      ],
      protocolOptions: [
        { value: 'SMTP', text: 'SMTP' },
        { value: 'SNMPv1', text: 'SNMPv1' },
        { value: 'SNMPv2c', text: 'SNMPv2c' },
        { value: 'SNMPv3', text: 'SNMPv3' },
      ],
      fields: [
        {
          key: 'index',
          label: this.$t('pageLanDestinations.index'),
          sortable: true,
        },
        {
          key: 'ID',
          label: this.$t('pageLanDestinations.Id'),
          sortable: true,
        },
        {
          key: 'status',
          label: this.$t('pageLanDestinations.status'),
          sortable: true,
        },
        {
          key: 'protocol',
          label: this.$t('pageLanDestinations.protocol'),
          sortable: true,
        },
        {
          key: 'destination',
          label: this.$t('pageLanDestinations.destination'),
        },
        {
          key: 'username',
          label: this.$t('pageLanDestinations.username'),
        },
        {
          key: 'actions',
          label: this.$t('pageLanDestinations.actions'),
          class: 'text-right',
        },
      ],
    };
  },
  computed: {
    ...mapState('lanDestinations', ['interfaces']),
    ...mapGetters('lanDestinations', [
      'subscriptions',
      'activeSlots',
      'totalSlots',
    ]),
    ...mapGetters('global', ['userPrivilege']),
    selectedInterface: {
      get() {
        return this.$store.getters['lanDestinations/selectedInterface'];
      },
      set(value) {
        this.$store.commit('lanDestinations/setSelectedInterface', value);
      },
    },
    loading: {
      get() {
        return this.$store.state.lanDestinations.loading;
      },
      set(value) {
        this.$store.commit('lanDestinations/setLoading', value);
      },
    },
    interfaceOptions() {
      return this.interfaces.map((iface, index) => ({
        value: iface,
        text:
          iface.toUpperCase() +
          (index === 0
            ? ' (' + this.$t('pageLanDestinations.active') + ')'
            : ''),
      }));
    },
    availableSlots() {
      return this.totalSlots - this.activeSlots;
    },
    interfaceStatus() {
      return this.$t('pageLanDestinations.linkUp');
    },
    isSmtpProtocol() {
      return this.form.protocol === 'SMTP';
    },
    isSnmpV3Protocol() {
      return this.form.protocol === 'SNMPv3';
    },
    isSnmpV1OrV2Protocol() {
      return (
        this.form.protocol === 'SNMPv1' || this.form.protocol === 'SNMPv2c'
      );
    },
    communityStringOptions() {
      return this.$store.getters['snmp/communityStrings'] || [];
    },
    usernameOptions() {
      if (this.form.protocol === 'SNMPv3') {
        return this.$store.getters['snmp/Snmpusers'] || [];
      } else if (this.form.protocol === 'SMTP') {
        return this.$store.getters['snmp/Smtpusers'] || [];
      }
      return [];
    },
    isButtonDisabled() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  async created() {
    await this.loadData();
  },
  methods: {
    async loadData() {
      this.startLoader();
      try {
        await this.$store.dispatch('lanDestinations/getAllSubscriptions');
        await this.$store.dispatch('lanDestinations/getInterfaceSubscriptions');
        await this.$store.dispatch('snmp/getSNMPProtocolStatus');
        await this.$store.dispatch('snmp/getUsers');
      } catch (error) {
        this.errorToast(this.$t('pageLanDestinations.toast.errorLoadingData'));
      } finally {
        this.endLoader();
      }
    },
    async handleInterfaceChange() {
      this.startLoader();
      try {
        await this.$store.dispatch(
          'lanDestinations/changeInterface',
          this.selectedInterface,
        );
        this.currentPage = 1;
      } catch (error) {
        this.errorToast(this.$t('pageLanDestinations.toast.errorLoadingData'));
      } finally {
        this.endLoader();
      }
    },
    onAddSubscription(item) {
      this.isEditing = false;
      this.currentItem = item;
      this.modalTitle = this.$t('pageLanDestinations.addSubscription');
      this.form = {
        name: `SNMP Trap Destination ${item.slotNumber}`,
        destination: '',
        username: '',
        context: '',
        deliveryRetryPolicy: 'SuspendRetries',
        sendHeartbeat: false,
        heartbeatInterval: 30,
        communityString: '',
        protocol: 'SNMPv2c',
        ethernetInterface: this.selectedInterface,
        destinationIndex: item.index,
      };
      this.$bvModal.show('subscription-modal');
    },
    onEditSubscription(item) {
      this.isEditing = true;
      this.currentItem = item;
      this.modalTitle = this.$t('pageLanDestinations.editSubscription');
      this.form = {
        name: item.name,
        destination: this.extractIpAddress(item.destination),
        username: item.username,
        context: item.context,
        deliveryRetryPolicy: item.deliveryRetryPolicy,
        sendHeartbeat: item.sendHeartbeat,
        heartbeatInterval: item.heartbeatInterval,
        communityString: item.communityString,
        protocol: item.protocol,
        ethernetInterface: item.ethernetInterface,
        destinationIndex: item.destinationIndex,
      };
      this.$bvModal.show('subscription-modal');
    },
    async onDeleteSubscription(item) {
      this.$bvModal
        .msgBoxConfirm(
          this.$t('pageLanDestinations.modal.deleteConfirmMessage', {
            destination: item.destination,
          }),
          {
            title: this.$t('pageLanDestinations.modal.deleteConfirmTitle'),
            okTitle: this.$t('global.action.delete'),
            cancelTitle: this.$t('global.action.cancel'),
            okVariant: 'danger',
          },
        )
        .then(async (confirmed) => {
          if (confirmed) {
            this.startLoader();
            try {
              const message = await this.$store.dispatch(
                'lanDestinations/deleteSubscription',
                item.uri,
              );
              this.successToast(message);
            } catch (error) {
              this.errorToast(error.message);
            } finally {
              this.endLoader();
            }
          }
        });
    },
    async onSendTestAlert(item) {
      this.startLoader();
      try {
        await this.$store.dispatch(
          'lanDestinations/sendSubscriptionMail',
          item.uri,
        );
        this.successToast(
          this.$t('pageLanDestinations.toast.sendTestAlertSuccess'),
        );
      } catch (error) {
        this.errorToast(
          this.$t('pageLanDestinations.toast.sendTestAlertError'),
        );
      } finally {
        this.endLoader();
      }
    },
    async handleModalOk(bvModalEvent) {
      bvModalEvent.preventDefault();

      const snmpv1Enabled = this.$store.getters['snmp/snmpv1Enabled'];
      const snmpv2cEnabled = this.$store.getters['snmp/snmpv2cEnabled'];
      const snmpv3Enabled = this.$store.getters['snmp/snmpv3Enabled'];
      const snmpProtocolEnabled = this.$store.getters['snmp/snmpProtocol'];

      if (
        this.form.protocol === 'SNMPv1' &&
        !snmpProtocolEnabled &&
        !snmpv1Enabled
      ) {
        this.errorToast(
          this.$t('pageLanDestinations.toast.errorSNMPv1Disabled'),
        );
        return;
      }
      if (
        this.form.protocol === 'SNMPv2c' &&
        !snmpProtocolEnabled &&
        !snmpv2cEnabled
      ) {
        this.errorToast(
          this.$t('pageLanDestinations.toast.errorSNMPv2cDisabled'),
        );
        return;
      }
      if (
        this.form.protocol === 'SNMPv3' &&
        !snmpProtocolEnabled &&
        !snmpv3Enabled
      ) {
        this.errorToast(
          this.$t('pageLanDestinations.toast.errorSNMPv3Disabled'),
        );
        return;
      }

      // Validation
      if (!this.isSmtpProtocol && !this.form.destination) {
        this.errorToast(
          this.$t('pageLanDestinations.toast.errorEmptyDestination'),
        );
        return;
      }
      if (
        !this.isSmtpProtocol &&
        !this.validateDestinationAddress(this.form.destination)
      ) {
        this.errorToast(
          `${this.$t('pageLanDestinations.destinationUrl')}: ${this.$t(
            'global.form.invalidFormat',
          )}`,
        );
        return;
      }
      if (this.isSnmpV1OrV2Protocol && !this.form.communityString) {
        this.errorToast(
          this.$t('pageLanDestinations.toast.errorEmptyCommunityString'),
        );
        return;
      }
      if (
        (this.isSmtpProtocol || this.isSnmpV3Protocol) &&
        (!this.form.username || this.form.username === '--')
      ) {
        this.form.username = '--'; // Set to empty string if no valid username is selected
        this.errorToast(this.$t('global.form.usernameRequired'));
        return;
      }

      this.startLoader();
      try {
        const submitPayload = {
          ...this.form,
          destination: this.formatDestinationForSubmit(),
        };
        let message;
        if (this.isEditing) {
          message = await this.$store.dispatch(
            'lanDestinations/updateSubscription',
            {
              uri: this.currentItem.uri,
              data: submitPayload,
            },
          );
        } else {
          message = await this.$store.dispatch(
            'lanDestinations/createSubscription',
            {
              index: this.currentItem.index,
              data: submitPayload,
            },
          );
        }
        this.successToast(message);
        this.$bvModal.hide('subscription-modal');
      } catch (error) {
        this.form.username = '--';
        this.errorToast(error.message);
      } finally {
        this.endLoader();
      }
    },
    resetModal() {
      this.form = {
        name: '',
        destination: '',
        username: '',
        context: '',
        deliveryRetryPolicy: 'SuspendRetries',
        sendHeartbeat: false,
        heartbeatInterval: 30,
        communityString: '',
        protocol: 'SNMPv2c',
        ethernetInterface: '',
        destinationIndex: 0,
      };
      this.currentItem = null;
      this.showPassword = false;
    },
    getStatus(protocol, destination) {
      if (protocol !== 'SNMPv1' || destination != '--') {
        return true;
      } else {
        return false;
      }
    },
    validateDestinationAddress(destination = '') {
      const ipAddress = destination;
      if (!ipAddress) return false;

      return this.ipv4Regex(ipAddress) || this.ipv6Regex(ipAddress);
    },
    extractIpAddress(destination = '') {
      const withoutScheme = destination.replace(/^snmp:\/\//i, '');
      const withoutUser = withoutScheme.includes('@')
        ? withoutScheme.split('@').pop()
        : withoutScheme;

      // IPv6 with optional port: [fe80::1]:162
      const ipv6BracketMatch = withoutUser.match(/^\[([^\]]+)\](?::\d+)?$/);
      if (ipv6BracketMatch) {
        return ipv6BracketMatch[1];
      }

      // IPv4 with optional port: 192.168.1.10:162
      const ipv4WithPortMatch = withoutUser.match(
        /^(\d{1,3}(?:\.\d{1,3}){3})(?::\d+)?$/,
      );
      if (ipv4WithPortMatch) {
        return ipv4WithPortMatch[1];
      }

      // Raw IPv6 without brackets/port
      return withoutUser || '';
    },
    formatSnmpDestination(destination = '') {
      const ipAddress = this.extractIpAddress(destination).trim();
      if (!ipAddress) return '';
      return ipAddress.includes(':')
        ? `snmp://[${ipAddress}]`
        : `snmp://${ipAddress}`;
    },
    formatSnmpV3Destination(destination = '', username = '') {
      const ipAddress = this.extractIpAddress(destination).trim();
      const userName = username.trim();
      if (!ipAddress || !userName) return '';

      return ipAddress.includes(':')
        ? `snmp://${userName}@[${ipAddress}]`
        : `snmp://${userName}@${ipAddress}`;
    },
    formatDestinationForSubmit() {
      if (this.isSnmpV3Protocol) {
        return this.formatSnmpV3Destination(
          this.form.destination,
          this.form.username,
        );
      }

      if (this.isSnmpV1OrV2Protocol) {
        return this.formatSnmpDestination(this.form.destination);
      }

      return this.form.destination;
    },
  },
};
</script>

<style lang="scss" src="./LanDestinations.scss"></style>
