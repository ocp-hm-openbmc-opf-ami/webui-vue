<template>
  <b-container fluid="xl">
    <!-- Page Header -->
    <div class="alert-policy-header" data-test-id="alertPolicy-header-page">
      <h1 data-test-id="alertPolicy-title-page">
        {{ $t('appPageTitle.alertPolicy') }}
      </h1>
      <p
        class="header-description"
        data-test-id="alertPolicy-text-pageDescription"
      >
        {{ $t('pageAlertPolicy.pageDescription') }}
      </p>
    </div>

    <!-- Table Card -->
    <div
      class="alert-policy-card"
      data-test-id="alertPolicy-card-alertPolicies"
    >
      <div
        class="alert-policy-card-header"
        data-test-id="alertPolicy-header-alertPolicies"
      >
        <div class="header-title">
          <icon-policy data-test-id="alertPolicy-icon-alertPolicies" />
          <h3 data-test-id="alertPolicy-title-alertPolicies">
            {{ $t('pageAlertPolicy.alertPolicies') }}
          </h3>
        </div>
      </div>
      <div class="table-container-wrapper">
        <div class="table-scroll-container">
          <b-table
            data-test-id="alertPolicy-table-policies"
            responsive="md"
            hover
            show-empty
            :busy="loading"
            :fields="fields"
            :items="policies"
            :per-page="perPage"
            :current-page="currentPage"
            :empty-text="$t('global.table.emptyMessage')"
          >
            <template #table-busy>
              <div
                class="text-center my-2"
                data-test-id="alertPolicy-container-tableBusy"
              >
                <b-spinner
                  class="align-middle mr-2"
                  data-test-id="alertPolicy-icon-loadingSpinner"
                ></b-spinner>
                <strong data-test-id="alertPolicy-text-loading">
                  {{ $t('global.status.loading') }}
                </strong>
              </div>
            </template>

            <template #cell(alertPolicyGroupNum)="{ item, index }">
              <span
                :data-test-id="`alertPolicy-value-alertPolicyGroupNum-${index}`"
              >
                {{ item.alertPolicyGroupNum }}
              </span>
            </template>

            <template #cell(Id)="{ item, index }">
              <span :data-test-id="`alertPolicy-value-id-${index}`">
                {{ item.id }}
              </span>
            </template>

            <template #cell(enableAlert)="{ item, index }">
              <span
                class="status-badge"
                :class="
                  item.enableAlert === 1 ? 'badge-enabled' : 'badge-disabled'
                "
                :data-test-id="`alertPolicy-status-enableAlert-${index}`"
              >
                <span
                  class="dot"
                  :data-test-id="`alertPolicy-icon-enableAlertDot-${index}`"
                  >●</span
                >
                {{
                  item.enableAlert === 1
                    ? $t('global.status.enabled')
                    : $t('global.status.disabled')
                }}
              </span>
            </template>

            <template #cell(channelNo)="{ item, index }">
              <span :data-test-id="`alertPolicy-value-channelNo-${index}`">
                {{ getChannelName(item.channelNo) }}
              </span>
            </template>

            <template #cell(destinationSel)="{ item, index }">
              <span :data-test-id="`alertPolicy-value-destinationSel-${index}`">
                {{ item.destinationSel }}
              </span>
            </template>

            <template #cell(policyAction)="{ item, index }">
              <span :data-test-id="`alertPolicy-value-policyAction-${index}`">
                {{ getPolicyActionText(item.policyAction) }}
              </span>
            </template>

            <template #cell(actions)="{ item, index }">
              <div
                class="table-row-actions"
                :data-test-id="`alertPolicy-container-rowActions-${index}`"
              >
                <button
                  v-if="item.uri"
                  :data-test-id="`alertPolicy-button-onEditPolicy-${index}`"
                  class="action-btn action-edit"
                  :disabled="isButtonDisabled"
                  :title="$t('pageAlertPolicy.editPolicy')"
                  @click="onEditPolicy(item)"
                >
                  <icon-edit />
                </button>
                <button
                  v-if="item.uri"
                  :data-test-id="`alertPolicy-button-onDeletePolicy-${index}`"
                  class="action-btn action-delete"
                  :disabled="isButtonDisabled || item.enableAlert !== 1"
                  :title="$t('pageAlertPolicy.deletePolicy')"
                  @click="onDeletePolicy(item)"
                >
                  <icon-trashcan />
                </button>
              </div>
            </template>
          </b-table>
        </div>
      </div>
      <b-row v-if="!loading && policies.length" class="px-3 pb-2">
        <b-col>
          <b-pagination
            v-model="currentPage"
            data-test-id="alertPolicy-pagination"
            :total-rows="policies.length"
            :per-page="perPage"
            aria-controls="policies-table"
            first-number
            last-number
          >
            <template #first-text>
              <span data-test-id="alertPolicy-pagination-firstPage"
                >&laquo;</span
              >
            </template>
            <template #prev-text>
              <span data-test-id="alertPolicy-pagination-prevPage"
                >&lsaquo;</span
              >
            </template>
            <template #page="{ page }">
              <span :data-test-id="`alertPolicy-pagination-page-${page}`">{{
                page
              }}</span>
            </template>
            <template #ellipsis-text>
              <span data-test-id="alertPolicy-pagination-ellipsis"
                >&hellip;</span
              >
            </template>
            <template #next-text>
              <span data-test-id="alertPolicy-pagination-nextPage"
                >&rsaquo;</span
              >
            </template>
            <template #last-text>
              <span data-test-id="alertPolicy-pagination-lastPage"
                >&raquo;</span
              >
            </template>
          </b-pagination>
        </b-col>
      </b-row>
    </div>

    <!-- Edit Policy Modal -->
    <b-modal
      id="policy-modal"
      data-test-id="alertPolicy-modal-policy"
      :title="modalTitle"
      size="lg"
      @hidden="resetModal"
      @ok="handleModalOk"
    >
      <b-form data-test-id="alertPolicy-container-policyForm">
        <b-row>
          <b-form-group
            class="col-12 col-md-6"
            data-test-id="alertPolicy-label-alertPolicyGroupNum"
            :label="$t('pageAlertPolicy.alertPolicyGroupNum')"
            label-for="alert-group-num"
          >
            <b-form-input
              id="alert-group-num"
              v-model.number="form.alertPolicyGroupNum"
              data-test-id="alertPolicy-input-alertGroupNum"
              type="number"
              min="1"
              max="15"
              :state="getValidationState($v.form.alertPolicyGroupNum)"
              required
              @input="$v.form.alertPolicyGroupNum.$touch()"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="alertPolicy-text-alertGroupNumInvalid"
            >
              <template v-if="!$v.form.alertPolicyGroupNum.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
              <template v-else-if="!$v.form.alertPolicyGroupNum.pattern">
                {{ $t('global.form.valueMustBeBetween', { min: 1, max: 15 }) }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="alertPolicy-label-enableAlert"
            :label="$t('pageAlertPolicy.enableAlert')"
            label-for="enable-alert"
          >
            <b-form-select
              id="enable-alert"
              v-model.number="form.enableAlert"
              data-test-id="alertPolicy-select-enableAlert"
              :options="enableAlertOptions"
              required
            ></b-form-select>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="alertPolicy-label-channelNo"
            :label="$t('pageAlertPolicy.channelNo')"
            label-for="channel-no"
          >
            <b-form-select
              id="channel-no"
              v-model.number="form.channelNo"
              data-test-id="alertPolicy-select-channelNo"
              :options="channelOptions"
              :state="getValidationState($v.form.channelNo)"
              required
              @change="$v.form.channelNo.$touch()"
            ></b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="alertPolicy-text-channelNoInvalid"
            >
              <template v-if="!$v.form.channelNo.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12 col-md-6"
            data-test-id="alertPolicy-label-destinationSel"
            :label="$t('pageAlertPolicy.destinationSel')"
            label-for="destination-sel"
          >
            <b-form-input
              id="destination-sel"
              v-model.number="form.destinationSel"
              data-test-id="alertPolicy-input-destinationSel"
              type="number"
              min="0"
              max="15"
              :state="getValidationState($v.form.destinationSel)"
              required
              @input="$v.form.destinationSel.$touch()"
            ></b-form-input>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="alertPolicy-text-destinationSelInvalid"
            >
              <template v-if="!$v.form.destinationSel.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
              <template v-else-if="!$v.form.destinationSel.pattern">
                {{ $t('global.form.valueMustBeBetween', { min: 0, max: 14 }) }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>

          <b-form-group
            class="col-12"
            data-test-id="alertPolicy-label-policyAction"
            :label="$t('pageAlertPolicy.policyAction')"
            label-for="policy-action"
          >
            <b-form-select
              id="policy-action"
              v-model.number="form.policyAction"
              data-test-id="alertPolicy-select-policyAction"
              :options="policyActionOptions"
              required
            ></b-form-select>
          </b-form-group>
        </b-row>
      </b-form>

      <template #modal-footer="{ ok, cancel }">
        <b-button
          data-test-id="alertPolicy-button-cancel"
          variant="secondary"
          @click="cancel()"
        >
          {{ $t('global.action.cancel') }}
        </b-button>
        <b-button
          data-test-id="alertPolicy-button-ok"
          variant="primary"
          @click="ok()"
        >
          <icon-save class="mr-1" data-test-id="alertPolicy-icon-save" />
          {{ $t('global.action.save') }}
        </b-button>
      </template>
    </b-modal>
  </b-container>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { mapGetters, mapState } from 'vuex';
import { required } from 'vuelidate/lib/validators';
import IconEdit from '@carbon/icons-vue/es/edit/20';
import IconTrashcan from '@carbon/icons-vue/es/trash-can/20';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconPolicy from '@carbon/icons-vue/es/rule/20';
import { privilegesId } from '@/store/modules/GlobalStore';

export default {
  name: 'AlertPolicy',
  components: {
    IconEdit,
    IconTrashcan,
    IconSave,
    IconPolicy,
  },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  data() {
    return {
      currentPage: 1,
      perPage: 15,
      isEditing: false,
      modalTitle: '',
      form: {
        alertPolicyGroupNum: 1,
        channelNo: 1,
        destinationSel: 1,
        enableAlert: 1,
        policyAction: 1,
      },
      currentItem: null,
      enableAlertOptions: [
        { value: 0, text: 'Disabled' },
        { value: 1, text: 'Enabled' },
      ],
      policyActionOptions: [
        { value: 0, text: 'Always send alert to this destination' },
        {
          value: 1,
          text: 'If previous successful, skip this and continue (if configured)',
        },
        { value: 2, text: 'If previous successful, stop alerting further' },
        {
          value: 3,
          text: 'If previous successful, switch to another channel (if configured)',
        },
        {
          value: 4,
          text: 'If previous successful, switch to methods (if configured)',
        },
      ],
      fields: [
        {
          key: 'alertPolicyGroupNum',
          label: this.$t('pageAlertPolicy.alertPolicyGroupNum'),
          sortable: true,
        },
        {
          key: 'Id',
          label: this.$t('pageAlertPolicy.Id'),
          sortable: true,
        },
        {
          key: 'enableAlert',
          label: this.$t('pageAlertPolicy.enableAlert'),
          sortable: true,
        },
        {
          key: 'channelNo',
          label: this.$t('pageAlertPolicy.channel'),
          sortable: true,
        },
        {
          key: 'destinationSel',
          label: this.$t('pageAlertPolicy.destinationSel'),
          sortable: true,
        },
        {
          key: 'policyAction',
          label: this.$t('pageAlertPolicy.policyAction'),
          sortable: true,
        },
        {
          key: 'actions',
          label: this.$t('pageAlertPolicy.actions'),
          class: 'text-right',
        },
      ],
    };
  },
  computed: {
    ...mapState('alertPolicy', ['channelMappings', 'loading']),
    ...mapGetters('alertPolicy', ['policies']),
    ...mapGetters('global', ['userPrivilege']),
    channelOptions() {
      return this.channelMappings.map((mapping) => ({
        value: mapping.ChannelNo,
        text: `${mapping.ChannelName}`,
      }));
    },
    isButtonDisabled() {
      return this.userPrivilege !== privilegesId.admin;
    },
  },
  async created() {
    await this.loadData();
  },
  validations() {
    return {
      form: {
        channelNo: {
          required,
        },
        alertPolicyGroupNum: {
          required,
          pattern: function (value) {
            return this.validateRange(value, 1, 15);
          },
        },
        destinationSel: {
          required,
          pattern: function (value) {
            return this.validateRange(value, 0, 14);
          },
        },
        policyAction: {
          required,
          pattern: function (value) {
            return this.validateRange(value, 0, 4);
          },
        },
      },
    };
  },
  methods: {
    async loadData() {
      this.startLoader();
      try {
        await this.$store.dispatch('alertPolicy/getAllPolicies');
        if (!this.form.channelNo && this.channelOptions.length > 0) {
          this.form.channelNo = this.channelOptions[0].value;
        }
      } catch (error) {
        this.errorToast(this.$t('pageAlertPolicy.toast.errorLoadingData'));
      } finally {
        this.endLoader();
      }
    },
    onEditPolicy(item) {
      this.isEditing = true;
      this.currentItem = item;
      this.modalTitle = this.$t('pageAlertPolicy.editPolicy');
      this.form = {
        alertPolicyGroupNum: item.alertPolicyGroupNum,
        channelNo: item.channelNo,
        destinationSel: item.destinationSel,
        enableAlert: item.enableAlert,
        policyAction: item.policyAction,
      };
      this.$bvModal.show('policy-modal');
      this.$nextTick(() => {
        this.$v.$reset();
      });
    },
    async onDeletePolicy(item) {
      this.$bvModal
        .msgBoxConfirm(
          this.$t('pageAlertPolicy.modal.deleteConfirmMessage', {
            index: item.id || item.index,
          }),
          {
            title: this.$t('pageAlertPolicy.modal.deleteConfirmTitle'),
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
                'alertPolicy/deletePolicy',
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
    async handleModalOk(bvModalEvent) {
      bvModalEvent.preventDefault();

      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      }

      this.startLoader();
      try {
        const message = await this.$store.dispatch('alertPolicy/updatePolicy', {
          uri: this.currentItem.uri,
          data: this.form,
        });
        this.successToast(message);
        this.$bvModal.hide('policy-modal');
      } catch (error) {
        this.errorToast(error.message);
      } finally {
        this.endLoader();
      }
    },
    resetModal() {
      this.form = {
        alertPolicyGroupNum: 1,
        channelNo: 1,
        destinationSel: 1,
        enableAlert: 1,
        policyAction: 1,
      };
      this.currentItem = null;
      this.$nextTick(() => {
        this.$v.$reset();
      });
    },
    getChannelName(channelNo) {
      const mapping = this.channelMappings.find(
        (m) => m.ChannelNo === channelNo,
      );
      return mapping ? mapping.ChannelName : `Channel ${channelNo}`;
    },
    getPolicyActionText(policyAction) {
      const option = this.policyActionOptions.find(
        (item) => item.value === policyAction,
      );
      return option ? option.text : policyAction;
    },
  },
};
</script>

<style lang="scss" src="./AlertPolicy.scss"></style>
